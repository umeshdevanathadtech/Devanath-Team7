import re,base64,urllib.request,os
h=open('executive-dashboard.html').read()
for tag in ['tailwind','react.min','react-dom.min','babel.min']:
    p=f'assets/vendor/{tag}.js'; js=open(p,encoding='utf-8').read().replace('</script','<\\/script')
    pat=f'<script src="{p}"></script>'; assert pat in h,p
    h=h.replace(pat,'<script>/* '+p+' */\n'+js+'\n</script>')
uri='data:image/svg+xml;base64,'+base64.b64encode(open('assets/adtech-logo.svg','rb').read()).decode()
h=h.replace('href="assets/adtech-logo.svg"',f'href="{uri}"').replace('src="assets/adtech-logo.svg"',f'src="{uri}"')
url=re.search(r'<link href="(https://fonts.googleapis.com/css2[^"]+)" rel="stylesheet" />',h)
if os.path.exists('fonts.css'): css=open('fonts.css').read()
else:
    req=urllib.request.Request(url.group(1),headers={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36'})
    css=urllib.request.urlopen(req,timeout=20).read().decode()
    css=re.sub(r'url\((https://[^)]+)\)',lambda m:'url(data:font/woff2;base64,'+base64.b64encode(urllib.request.urlopen(m.group(1),timeout=20).read()).decode()+')',css)
    open('fonts.css','w').write(css)
h=h.replace(url.group(0),'<style id="fonts">\n'+css+'\n</style>'); h=re.sub(r'\s*<link rel="preconnect"[^>]*>','',h)
open('executive-dashboard.html','w').write(h); print(len(h))
