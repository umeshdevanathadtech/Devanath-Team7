# Build

The pages are single HTML files generated from React sources.

## Sources
- `archive/src-v7/page1/page1.jsx` → `raba7-page1.html`
- `archive/src-v7/exec/` → `executive-dashboard.html`
  - `exec_app.jsx` (Page 2 app), `proto.jsx` (prototype simulator), `viz.jsx` (graphics)
  - `exec.jsx` = the shared head of `page1.jsx` (everything before `function CopyRow`) + `proto.jsx` + `viz.jsx` + `exec_app.jsx`
  - `theme.css` (shared styles and motion), `build_exec.py`, `inline_exec.py`
- `archive/src-v7/page1/build_p1.py`, `inline_p1.py`

## Steps
1. Make a work folder containing `src/head.html`, `assets/` (vendor scripts and ADTECH logo, from git history), the `exec/` sources and `p1.css`.
2. Assemble `exec.jsx`:
   ```bash
   python3 - <<'PY'
   t=open("exec/page1.jsx").read(); h=t[:t.index("function CopyRow")]
   open("exec/exec.jsx","w").write(h+open("exec/proto.jsx").read()+open("exec/viz.jsx").read()+open("exec/exec_app.jsx").read())
   PY
   ```
3. Build and inline (embeds scripts, fonts and logo):
   ```bash
   python3 build_p1.py && python3 inline_p1.py
   python3 build_exec.py && python3 inline_exec.py
   ```
4. Serve and test: `python3 -m http.server 8130`, open both pages, check the console and overflow.
5. Copy the two HTML files to the repo root and the changed sources to `archive/src-v7/`.

## Notes
- The build scripts set the Tailwind colour tokens (`ink` is replaced by `#44403C`). Change tokens there, not in the generated HTML.
- Do not put `</script>` inside a source file.
