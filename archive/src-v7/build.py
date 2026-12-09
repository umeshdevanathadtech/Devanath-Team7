parts=["data","core","chat","pages","stages","stages2","meeting","library","risks","policy","engine","suite","report","extras","app"]
import os
js="\n".join(open(f"src/{p}.jsx").read() for p in parts if os.path.exists(f"src/{p}.jsx"))
assert "</script>" not in js
h=open("src/head.html").read()+'\n  <script type="text/babel" data-presets="react">\n'+js+"\n  </script>\n</body>\n</html>\n"
open("index.html","w").write(h); print(len(h))
