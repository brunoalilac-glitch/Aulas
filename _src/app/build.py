# Rebuild the student app from the extracted bundle + the Terra theme layer.
import os, re, sys, colorsys
D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D)
from terra_map import MAP
r=lambda f:open(os.path.join(D,f)).read()
def warm(h):
    u=h.upper()
    if u in MAP: return MAP[u]
    R,G,B=(int(u[i:i+2],16)/255 for i in (1,3,5)); hh,l,ss=colorsys.rgb_to_hls(R,G,B)
    if 195/360<=hh<=255/360 and ss>0.08:
        R,G,B=colorsys.hls_to_rgb(24/360,l,min(ss,0.32 if l<0.35 else 0.45)); return '#%02X%02X%02X'%(round(R*255),round(G*255),round(B*255))
    if 32/360<=hh<=56/360 and ss>0.6 and l>0.5:
        R,G,B=colorsys.hls_to_rgb(30/360,min(l,0.74),0.6); return '#%02X%02X%02X'%(round(R*255),round(G*255),round(B*255))
    return h
def rgbwarm(m):
    w=warm('#%02X%02X%02X'%(int(m.group(1)),int(m.group(2)),int(m.group(3))))
    return 'rgba(%d, %d, %d,'%(int(w[1:3],16),int(w[3:5],16),int(w[5:7],16))
head=r("head.html").replace("theme-color\" content=\"#1F4FA3\"","theme-color\" content=\"#B4532A\"")
head=re.sub(r'#[0-9a-fA-F]{6}\b', lambda m: warm(m.group(0)), head)
head=re.sub(r'rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,', rgbwarm, head)
head=head.replace('Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&','').replace('Figtree:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400','Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Fraunces:opsz,wght@9..144,500..800')
head=head.replace('"Bricolage Grotesque"','Fraunces').replace('"Figtree"','Inter').replace('Bricolage Grotesque','Fraunces').replace('Figtree','Inter')
head=head.replace('</head>','<style id="terra">\n'+r('terra.css')+'\n'+r('kit.css')+'\n'+r('appkit.css')+'\n</style></head>') if '</head>' in head else head+'<style id="terra">\n'+r('terra.css')+'\n</style>'
from patches import apply
FAV=open(os.path.join(D,'favicon.uri')).read()
head=re.sub(r'<link rel="(?:shortcut )?icon"[^>]*>','',head).replace('</head>','<link rel="icon" type="image/png" id="brand-favicon" href="'+FAV+'"></head>',1)
out=head+'<script>'+r('icons.js')+'\n'+r('kit-data.js')+'\n'+r('kit.js')+'\n'+r('appkit.js')+'\nconst exShortA = id => { try { const c = exCode(id); return LVPT[NODE[id].lv] ? `${NODE[id].lv} · Lição ${c.mod}${c.letter}` : `Lição ${c.mod}${c.letter}`; } catch (e) { return id; } };\n'+apply(r('bundle.js'))+'</script>'+r('tail.html')
open(os.path.join(D,'dist','index.html'),'w').write(out); print(len(out))
