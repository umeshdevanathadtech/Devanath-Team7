h=open("src/head.html").read()
h=h.replace("<title>RABA 7 · ADTECH</title>","<title>RABA 7 · Page 1 · Smart Merge Dashboard</title>").replace("Loading RABA 7…","Loading the dashboard…")
css=open("exec/p1.css").read()
i=h.index("</style>\n  <script"); h=h[:i]+css+h[i:]
js=open("exec/page1.jsx").read(); assert "</script>" not in js
out=h.split('<script src="assets/vendor/babel.min.js"></script>')[0]+'<script src="assets/vendor/babel.min.js"></script>\n  <script type="text/babel" data-presets="react">\n'+js+"\n  </script>\n</body>\n</html>\n"
open("raba7-page1.html","w").write(out)
