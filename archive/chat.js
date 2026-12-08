// RABA 7 — ADTECH AI chat space (front end).
// Talks to server.py at POST /api/chat, which streams Server-Sent Events.

const STORE_KEY = "raba7.conversations";

const STARTERS = [
  { tag: "Metrics", text: "My campaign spent $12,400 for 3.1M impressions, 9,300 clicks and 410 conversions. Calculate CPM, CTR, CPC, CVR and CPA." },
  { tag: "Programmatic", text: "Explain the difference between open auction, PMP and programmatic guaranteed, and when to use each." },
  { tag: "Header bidding", text: "How does Prebid.js header bidding work, and what timeout settings should I start with?" },
  { tag: "Privacy", text: "What are my best options for targeting and measurement without third-party cookies?" },
  { tag: "CTV", text: "Give me a checklist for launching a first CTV campaign, including measurement and fraud prevention." },
  { tag: "Supply chain", text: "What do ads.txt, sellers.json and the SupplyChain object each protect against?" },
];

const TOPICS = ["RTB", "OpenRTB", "DSP vs SSP", "Viewability", "Frequency capping", "Attribution", "MMM", "Incrementality", "UID2", "Clean rooms", "Retail media", "VAST", "IVT & fraud", "Bid shading", "Pacing"];

const $ = (id) => document.getElementById(id);
const messagesEl = $("messages");
const emptyEl = $("empty");
const chatInput = $("input");
const sendBtn = $("send");
const composer = $("composer");

let conversations = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
let current = null;
let busy = false;


// ---------- Tiny, safe Markdown renderer ----------
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function inline(s) {
  return escapeHtml(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
}
function renderMarkdown(src) {
  const lines = src.split("\n");
  let html = "";
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("```")) {
      const code = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++;
      html += `<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`;
      continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)/);
    if (h) { const lvl = Math.min(h[1].length + 1, 4); html += `<h${lvl}>${inline(h[2])}</h${lvl}>`; i++; continue; }
    if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const cells = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim()));
      html += "<table><thead><tr>" + cells(line).map((c) => `<th>${c}</th>`).join("") + "</tr></thead><tbody>";
      i += 2;
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
        html += "<tr>" + cells(lines[i]).map((c) => `<td>${c}</td>`).join("") + "</tr>";
        i++;
      }
      html += "</tbody></table>";
      continue;
    }
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      html += ordered ? "<ol>" : "<ul>";
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        html += `<li>${inline(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ""))}</li>`;
        i++;
      }
      html += ordered ? "</ol>" : "</ul>";
      continue;
    }
    if (!line.trim()) { i++; continue; }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(```|#{1,4}\s|\s*([-*]|\d+\.)\s+|\s*\|)/.test(lines[i])) para.push(lines[i++]);
    if (para.length) html += `<p>${para.map(inline).join("<br>")}</p>`;
    else { html += `<p>${inline(line)}</p>`; i++; }
  }
  return html;
}

// ---------- Persistence ----------
function save() { localStorage.setItem(STORE_KEY, JSON.stringify(conversations)); }

function renderSidebar() {
  const list = $("convo-list");
  list.innerHTML = "";
  if (!conversations.length) {
    list.innerHTML = '<li class="none">No conversations yet</li>';
    return;
  }
  for (const c of conversations) {
    const li = document.createElement("li");
    if (current && c.id === current.id) li.classList.add("active");
    const title = document.createElement("span");
    title.textContent = c.title;
    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "✕";
    del.title = "Delete conversation";
    del.onclick = (e) => {
      e.stopPropagation();
      conversations = conversations.filter((x) => x.id !== c.id);
      save();
      if (current && current.id === c.id) newChat(); else renderSidebar();
    };
    li.append(title, del);
    li.onclick = () => openChat(c.id);
    list.append(li);
  }
}

// ---------- Messages ----------
function addMessage(role, text) {
  emptyEl.style.display = "none";
  const wrap = document.createElement("div");
  wrap.className = `msg ${role}`;
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "You" : "R7";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  if (role === "user") bubble.textContent = text;
  else bubble.innerHTML = renderMarkdown(text);
  wrap.append(avatar, bubble);
  messagesEl.append(wrap);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  return bubble;
}

function renderChat() {
  messagesEl.querySelectorAll(".msg").forEach((n) => n.remove());
  emptyEl.style.display = current && current.messages.length ? "none" : "";
  $("chat-title").textContent = current ? current.title : "New chat";
  if (current) current.messages.forEach((m) => addMessage(m.role, m.content));
  renderSidebar();
}

function newChat() {
  current = null;
  renderChat();
  chatInput.focus();
}

function openChat(id) {
  current = conversations.find((c) => c.id === id) || null;
  renderChat();
  $("sidebar").classList.remove("open");
}

async function send(text) {
  text = text.trim();
  if (!text || busy) return;
  busy = true;
  sendBtn.disabled = true;

  if (!current) {
    current = { id: Date.now().toString(36), title: text.slice(0, 48), messages: [] };
    conversations.unshift(current);
    $("chat-title").textContent = current.title;
  }
  current.messages.push({ role: "user", content: text });
  save();
  renderSidebar();
  const userBubble = addMessage("user", text);
  chatInput.value = "";
  autoGrow();

  const bubble = addMessage("assistant", "");
  bubble.classList.add("typing");
  let reply = "";
  let error = null;

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: current.messages }),
    });
    if (!res.ok || !res.body) throw new Error(`Server returned ${res.status}`);

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const events = buffer.split("\n\n");
      buffer = events.pop();
      for (const evt of events) {
        const type = (evt.match(/^event: (.*)$/m) || [])[1];
        const dataLine = (evt.match(/^data: (.*)$/m) || [])[1];
        if (!dataLine) continue;
        const data = JSON.parse(dataLine);
        if (type === "delta") {
          reply += data.text;
          bubble.innerHTML = renderMarkdown(reply);
          messagesEl.scrollTop = messagesEl.scrollHeight;
        } else if (type === "error") {
          error = data.message;
        }
      }
    }
  } catch (e) {
    error = location.protocol === "file:"
      ? "Open this app through the server (python server.py → http://localhost:8000), not as a file."
      : `Could not reach the chat server: ${e.message}`;
  }

  bubble.classList.remove("typing");
  if (reply) {
    current.messages.push({ role: "assistant", content: reply });
  } else {
    // Drop the unanswered turn so the conversation stays valid; put the text back for retry.
    current.messages.pop();
    bubble.parentElement.remove();
    userBubble.parentElement.remove();
    chatInput.value = text;
    autoGrow();
  }
  if (error) {
    const err = addMessage("assistant", "");
    err.classList.add("error");
    err.textContent = error;
  }
  if (!current.messages.length) {
    conversations = conversations.filter((c) => c.id !== current.id);
    current = null;
    $("chat-title").textContent = "New chat";
  }
  save();
  renderSidebar();
  busy = false;
  sendBtn.disabled = false;
  chatInput.focus();
}

// ---------- Wiring ----------
function autoGrow() {
  chatInput.style.height = "auto";
  chatInput.style.height = Math.min(chatInput.scrollHeight, 200) + "px";
}

const starters = $("starters");
for (const s of STARTERS) {
  const b = document.createElement("button");
  b.type = "button";
  b.innerHTML = `<strong>${escapeHtml(s.tag)}</strong>${escapeHtml(s.text)}`;
  b.onclick = () => send(s.text);
  starters.append(b);
}

const topics = $("topics");
for (const t of TOPICS) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = t;
  b.onclick = () => { chatInput.value = `Explain ${t} in adtech: how it works, key metrics, and common pitfalls.`; autoGrow(); chatInput.focus(); };
  topics.append(b);
}

composer.addEventListener("submit", (e) => { e.preventDefault(); send(chatInput.value); });
chatInput.addEventListener("input", autoGrow);
chatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(chatInput.value); }
});
$("new-chat").onclick = newChat;
$("menu-btn").onclick = () => $("sidebar").classList.toggle("open");

renderChat();
chatInput.focus();
