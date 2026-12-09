"""Original abstract editorial art for planned feature states (not app UI)."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import math,json,hashlib
R=Path(__file__).resolve().parent.parent;O=R/'assets/product';P=R/'product-media.json'
records=[x for x in json.loads(P.read_text()) if x['kind']=='mockup']
# Each composition is intentionally non-interactive and free of platform marks.
for id,section,bg,ink,accent,shape in [
('ART-AUTO','Auto-Log planned scope','#F9DB85','#5D3812','#FCF6E8','cycle'),
('ART-APPLE','Apple Health planned scope','#FFD7CE','#A33447','#FFF8F2','orbit'),
('ART-CONNECT','Health Connect planned scope','#BDE7C6','#175747','#F6FFF3','overlap')]:
 w,h=1200,800;im=Image.new('RGB',(w,h),bg);d=ImageDraw.Draw(im)
 d.ellipse((80,50,900,870),fill=accent);d.ellipse((470,-180,1320,670),outline=ink,width=4)
 if shape=='cycle':
  for i in range(3):
   off=i*72;d.arc((326+off,150+off,846-off,670-off),32,310,fill=ink,width=38-i*8)
  for x,y,r in [(835,270,44),(345,575,36),(640,120,19)]:d.ellipse((x-r,y-r,x+r,y+r),fill=ink)
 elif shape=='orbit':
  for i in range(5):
   t=i*0.42;x=600+int(math.cos(t+1.7)*220);y=410+int(math.sin(t+1.7)*220)
   d.ellipse((x-95,y-95,x+95,y+95),fill=ink if i%2==0 else bg,outline=ink,width=5)
  d.ellipse((520,290,680,450),fill=accent,outline=ink,width=10)
 else:
  d.rounded_rectangle((295,195,700,600),radius=202,fill=ink)
  d.rounded_rectangle((540,195,945,600),radius=202,outline=ink,width=13)
  d.ellipse((580,310,750,480),fill=accent)
 for x,y in [(160,150),(1040,650),(1030,120)]:
  d.line((x-20,y,x+20,y),fill=ink,width=4);d.line((x,y-20,x,y+20),fill=ink,width=4)
 file=O/(id.lower()+'.webp');im.save(file,'WEBP',quality=89,method=6)
 with Image.open(file) as r:r.load();ww,hh=r.size
 records.append({'id':id,'kind':'decorative','section':section,'rights':'Original website-only abstract illustration; no platform mark or app screen','alt':'Abstract '+shape+' illustration for a planned feature; not an app screen.','file':str(file.relative_to(R)),'width':ww,'height':hh,'decodeEvidence':{'sha256':hashlib.sha256(file.read_bytes()).hexdigest(),'width':ww,'height':hh,'decoder':'Pillow actual WebP decode'}})
P.write_text(json.dumps(records,indent=2)+'\n')
