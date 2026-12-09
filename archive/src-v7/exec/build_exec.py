import re
h=open("src/head.html").read()
h=h.replace("<title>RABA 7 · ADTECH</title>","<title>RABA 7 · Executive Dashboard · ADTECH</title>")
h=h.replace("Loading RABA 7…","Loading the Executive Dashboard…")
css=""".kpi-flash{animation:kpiflash 1.1s ease-out}@keyframes kpiflash{0%{box-shadow:0 0 0 0 rgba(242,101,34,.55)}100%{box-shadow:0 0 0 14px rgba(242,101,34,0)}}"""
h=h.replace("</style>\n  <script",css+"</style>\n  <script",1) if "</style>\n  <script" in h else h
js=open("exec/exec.jsx").read(); assert "</script>" not in js
out=h.split('<script src="assets/vendor/babel.min.js"></script>')[0]+'<script src="assets/vendor/babel.min.js"></script>\n  <script type="text/babel" data-presets="react">\n'+js+"\n  </script>\n</body>\n</html>\n"
open("executive-dashboard.html","w").write(out); print(len(out), css in out)
