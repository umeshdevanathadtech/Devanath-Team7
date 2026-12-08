"""RABA 7 — ADTECH AI chat space: static file server + streaming Claude chat endpoint.

Run:  .venv/bin/python server.py   then open http://localhost:8000
Credentials: set ANTHROPIC_API_KEY (or sign in with `ant auth login`).
"""
import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

import anthropic

PORT = int(os.environ.get("PORT", "8000"))
MODEL = "claude-opus-5-5"
ROOT = os.path.dirname(os.path.abspath(__file__))

SYSTEM_PROMPT = """You are RABA 7, the AI assistant of ADTECH, an expert for advertising technology (adtech) professionals.

You help with:
- Programmatic buying and selling: RTB, OpenRTB, header bidding (Prebid), PMPs, programmatic guaranteed, SSPs, DSPs, ad exchanges, ad servers.
- Campaign planning and optimization: CPM, CPC, CPA, CTR, CVR, ROAS, eCPM, fill rate, win rate, viewability, frequency capping, pacing, bid strategy.
- Measurement and attribution: MTA, MMM, incrementality and lift tests, conversion APIs, clean rooms.
- Identity and privacy: cookies deprecation, UID2, contextual targeting, first-party data, GDPR, CCPA/CPRA, TCF, GPP, consent management.
- Ad quality and brand safety: IVT/fraud, ads.txt, sellers.json, supply chain objects, verification vendors.
- Formats and channels: display, video (VAST/VPAID), CTV, audio, DOOH, retail media, native.

How to answer:
- Be practical and concise. Lead with the answer, then the reasoning.
- When asked for a calculation, show the formula and the worked numbers.
- Use short bullet points or small tables when they make things clearer.
- If a question depends on platform specifics or regulations that may have changed, say so and suggest what to verify.
- Never invent benchmark numbers as facts; label ranges as typical or illustrative."""

client = anthropic.Anthropic()


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        # Always serve fresh files so edits show up on a normal reload.
        if self.command == "GET":
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        if self.path == "/api/status":
            ok = bool(os.environ.get("ANTHROPIC_API_KEY") or os.environ.get("ANTHROPIC_AUTH_TOKEN"))
            body = json.dumps({"live": ok}).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        # Don't serve the virtualenv or server source.
        if self.path.startswith("/.venv") or self.path.startswith("/server.py"):
            self.send_error(404)
            return
        super().do_GET()

    def do_POST(self):
        if self.path != "/api/chat":
            self.send_error(404)
            return
        try:
            length = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(length) or b"{}")
            messages = [
                {"role": m["role"], "content": str(m["content"])}
                for m in body.get("messages", [])
                if m.get("role") in ("user", "assistant") and m.get("content")
            ]
            ctx = str(body.get("context", ""))[:4000]
            system = SYSTEM_PROMPT + ("\n\nContext from the app the user is looking at:\n" + ctx if ctx else "")
            if not messages or messages[-1]["role"] != "user":
                raise ValueError("last message must be from the user")
        except (ValueError, KeyError, TypeError) as e:
            self.send_error(400, str(e))
            return

        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()

        def send(event, data):
            self.wfile.write(f"event: {event}\ndata: {json.dumps(data)}\n\n".encode())
            self.wfile.flush()

        try:
            with client.beta.messages.stream(
                model=MODEL,
                max_tokens=64000,
                system=system,
                messages=messages,
                output_config={"effort": "low"},
                betas=["server-side-fallback-2026-07-01"],
                fallbacks="default",
            ) as stream:
                for text in stream.text_stream:
                    send("delta", {"text": text})
                final = stream.get_final_message()
            if final.stop_reason == "refusal":
                send("error", {"message": "The model declined this request."})
            send("done", {"stop_reason": final.stop_reason})
        except anthropic.AuthenticationError:
            send("error", {"message": "No valid Anthropic credentials. Set ANTHROPIC_API_KEY and restart the server."})
        except anthropic.RateLimitError:
            send("error", {"message": "Rate limited. Please wait a moment and try again."})
        except anthropic.APIStatusError as e:
            send("error", {"message": f"API error {e.status_code}: {e.message}"})
        except anthropic.APIConnectionError:
            send("error", {"message": "Could not reach the Anthropic API."})
        except TypeError:
            # Raised by the SDK when no credentials can be resolved at all.
            send("error", {"message": "No Anthropic credentials found. Set ANTHROPIC_API_KEY (or run `ant auth login`) and restart the server."})
        except (BrokenPipeError, ConnectionResetError):
            pass  # browser closed the stream


if __name__ == "__main__":
    print(f"AdTech AI chat space running at http://localhost:{PORT}")
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
