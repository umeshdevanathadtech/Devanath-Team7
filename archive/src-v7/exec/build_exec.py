h=open("src/head.html").read()
h=h.replace("<title>RABA 7 · ADTECH</title>","<title>RABA 7 · Page 2 · Executive Review</title>").replace("Loading RABA 7…","Loading the executive review…")
css=open("exec/p1.css").read()+open("exec/theme.css").read()
h=h.replace('ink: "#0B0B0C", slate2: "#55555A", silver: "#8E8E8A", canvas: "#F4F4F2",','ink: "#111111", slate2: "#57534E", silver: "#857F78", canvas: "#F7F6F2", stone: "#F1EFEA", line: "#E4E2DD",')
h=h.replace('borderRadius: { squircle','boxShadow: { card: "0 1px 2px rgba(17,17,17,0.04), 0 8px 24px -12px rgba(17,17,17,0.08)" }, borderRadius: { squircle')
h=h.replace("leading-relaxed","leading-normal")
i=h.index("</style>\n  <script"); h=h[:i]+css+h[i:]
js=open("exec/exec.jsx").read(); assert "</script>" not in js
out=h.split('<script src="assets/vendor/babel.min.js"></script>')[0]+'<script src="assets/vendor/babel.min.js"></script>\n  <script type="text/babel" data-presets="react">\n'+js+"\n  </script>\n</body>\n</html>\n"
open("executive-dashboard.html","w").write(out)
