import base64,json,html
from pathlib import Path as P
def b64(src):return base64.b64encode(src.read_bytes()).decode()
out=P('.')
src=P('node_modules')
def build():
 songs={}
 faces=[('DM','dm-sans',500),('DM','dm-sans',700),('Mono','space-mono',400)]
 css=''
 licenses=['WhiteSail Motion • WhiteSailLabs',P('LICENSE').read_text(),'mp4-muxer 5.2.2',(src/'mp4-muxer/LICENSE').read_text()]
 for face,name,w in faces:
  root=src/'@fontsource'/name
  fn=name+'-latin-'+str(w)+'-'+('italic' if face=='Slant' else 'normal')+'.woff2'
  css+='@font-face{font-family:'+face+';font-weight:'+str(w)+';src:url(data:font/woff2;base64,'+b64(root/'files'/fn)+') format("woff2")}\n'
  if name not in licenses:licenses+=[name,(root/'LICENSE').read_text()]
 tpl=P('layout.html').read_text()
 for key,txt in [('MODE','Free edition'),('LICENSES',html.escape('\n\n'.join(licenses))),('FONTS',css),('LIB',(src/'mp4-muxer/build/mp4-muxer.js').read_text()),('CONFIG','const songs='+json.dumps(songs)+';'),('SHARED',P('shared.js').read_text()),('STYLE',P('free.js').read_text()),('CONTROLS',P('controls.js').read_text())]:
  tpl=tpl.replace('__'+key+'__',txt)
 (out/('Free.html')).write_text(tpl)
build()

# Keep the free web demo in sync with the offline build.
if P('docs').is_dir():
 (P('docs') / 'index.html').write_bytes(P('Free.html').read_bytes())
