# Rebuild the teacher hub from the extracted bundle + the Terra theme layer.
import os
D=os.path.dirname(os.path.abspath(__file__))
r=lambda f:open(os.path.join(D,f)).read()
head=r('head.html')
import re, sys; sys.path.insert(0,D); from terra_map import MAP
import colorsys
def warm(h):
    u=h.upper()
    if u in MAP: return MAP[u]
    r,g,b=(int(u[i:i+2],16)/255 for i in (1,3,5)); hh,l,ss=colorsys.rgb_to_hls(r,g,b)
    if 195/360<=hh<=255/360 and ss>0.08:
        ns=min(ss, 0.32 if l<0.35 else 0.45); r,g,b=colorsys.hls_to_rgb(24/360,l,ns)
        return '#%02X%02X%02X'%(round(r*255),round(g*255),round(b*255))
    if 32/360<=hh<=56/360 and ss>0.6 and l>0.5:
        r,g,b=colorsys.hls_to_rgb(22/360,min(l,0.72),0.62)
        return '#%02X%02X%02X'%(round(r*255),round(g*255),round(b*255))
    return h
head=re.sub(r'#[0-9a-fA-F]{6}\b', lambda m: warm(m.group(0)), head)
def rgbwarm(m):
    r,g,b=int(m.group(1)),int(m.group(2)),int(m.group(3)); w=warm('#%02X%02X%02X'%(r,g,b))
    return 'rgba(%d, %d, %d,'%(int(w[1:3],16),int(w[3:5],16),int(w[5:7],16))
head=re.sub(r'rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,', rgbwarm, head)
head=head.replace('Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&','').replace('Figtree:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400','Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Fraunces:opsz,wght@9..144,500..800')
head=head.replace('Bricolage Grotesque','Fraunces').replace('Figtree','Inter')
theme=r('terra.css')+'\n'+r('kit.css')+'\n'+r('sala.css')
fonts='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500..800&family=Inter:wght@400;500;600;700;800&display=swap">'
if theme: head=head.replace('</head>', '<style id="terra">\n'+theme+'\n</style></head>') if '</head>' in head else head+'<style id="terra">\n'+theme+'\n</style>'
from patches import apply
FAV=open(os.path.join(D,'favicon.uri')).read()
head=re.sub(r'<link rel="(?:shortcut )?icon"[^>]*>','',head).replace('</head>','<link rel="icon" type="image/png" id="brand-favicon" href="'+FAV+'"></head>',1)
B=apply(r('bundle.js'))
KIT='\n'+r('icons.js')+'\n'+r('kit-data.js')+'\n'+r('kit.js')+'\n'+r('hooks.js')+'\n'+r('sala.js')
out=head+'<script>'+B+'\n'+r('agenda.js')+'\n'+r('nextlesson.js')+KIT+'</script>'+r('tail.html')
# student page: same lessons, no RPG art, no agenda
SB='\n'.join(('const '+l.split(' = ',1)[0].split('const ',1)[1]+' = {};') if (l.startswith('const RPGART = ') or l.startswith('const HEROART = ') or l.startswith('const MONPIC = ')) else l for l in B.split('\n'))
shead=head.replace('<title>','<title>',1)
sala=shead+'<script>var SALA_BUILD=1, SALA_HASH=location.hash;\n'+SB+KIT+'</script>'+r('tail.html')
sala=re.sub(r'<title>[^<]*</title>','<title>Start it · Class</title>',sala,1)
open(os.path.join(D,'dist','sala.html'),'w').write(sala); print('sala',len(sala))
os.makedirs(os.path.join(D,'dist'),exist_ok=True); open(os.path.join(D,'dist','index.html'),'w').write(out); print(len(out))
