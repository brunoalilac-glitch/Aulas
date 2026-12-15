import numpy as np
from PIL import Image
def load(f): return np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
def unmix(img, bg, fgs):
    bg=np.array(bg,np.float32); best_a=None; best_r=None; best_c=None
    for fg in fgs:
        fg=np.array(fg,np.float32); d=fg-bg; dd=(d*d).sum()
        t=((img-bg)*d).sum(-1)/dd; t=np.clip(t,0,1)
        res=((img-(bg+t[...,None]*d))**2).sum(-1)
        if best_a is None: best_a,best_r,best_c=t,res,np.broadcast_to(fg,img.shape).copy()
        else:
            m=res<best_r; best_a=np.where(m,t,best_a); best_r=np.where(m,res,best_r); best_c[m]=fg
    a=np.clip((best_a-0.04)/0.92,0,1)
    out=np.dstack([best_c,a*255]).astype(np.uint8); return Image.fromarray(out,'RGBA')
def crop(im,pad=24):
    bb=im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox(); x0,y0,x1,y1=bb
    return im.crop((max(0,x0-pad),max(0,y0-pad),min(im.width,x1+pad),min(im.height,y1+pad)))
TERRA=(180,83,42); CREAM=(251,246,240); ESP=(30,20,16)
# emblems
el=crop(unmix(load('emblem-light-src.png'),(253,248,237),[(193,95,46),(44,26,15)])); el.save('emblem-light.png')
ed=crop(unmix(load('emblem-dark-src.png'),(33,15,7),[(192,93,46),(245,231,215)])); ed.save('emblem-dark.png')
# symbol from the app icon: cream over terracotta, inside the rounded square
ic=load('icon-src.png'); a=np.clip((ic[...,1]-90)/(242-90),0,1); a[:, :150]=0; a[:, 1110:]=0; a[:130]=0; a[1100:]=0
sym=Image.fromarray((a*255).astype(np.uint8),'L'); bb=sym.point(lambda v:255 if v>30 else 0).getbbox(); sym=sym.crop(bb)
def colored(mask,col,size=None):
    im=Image.new('RGBA',mask.size,col+(0,)); im.putalpha(mask); return im
w,h=sym.size; print('symbol',w,h, 'emblems', el.size, ed.size)
s=512/max(w,h); symS=sym.resize((round(w*s),round(h*s)),Image.LANCZOS)
colored(symS,CREAM).save('symbol-cream.png'); colored(symS,TERRA).save('symbol-terra.png'); colored(symS,ESP).save('symbol-espresso.png')
# mask for CSS (white, small)
s2=160/max(w,h); colored(sym.resize((round(w*s2),round(h*s2)),Image.LANCZOS),(255,255,255)).save('symbol-mask-160.png')
def icon(size,scale,radius=0,bg=TERRA,fg=CREAM):
    base=Image.new('RGBA',(size,size),bg+(255,))
    k=size*scale/max(w,h); m=sym.resize((round(w*k),round(h*k)),Image.LANCZOS)
    g=colored(m,fg); base.alpha_composite(g,((size-m.width)//2,(size-m.height)//2+round(size*0.01)))
    if radius:
        r=Image.new('L',(size,size),0); from PIL import ImageDraw; ImageDraw.Draw(r).rounded_rectangle([0,0,size-1,size-1],radius,fill=255); base.putalpha(r)
    return base
icon(512,0.66).save('icon-512.png'); icon(192,0.66).save('icon-192.png'); icon(512,0.52).save('icon-maskable.png')
icon(180,0.66).save('apple-touch-icon.png'); icon(64,0.72,radius=14).save('favicon-64.png'); icon(32,0.74,radius=7).save('favicon-32.png')
