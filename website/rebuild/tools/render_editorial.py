"""Render original, topic-specific editorial illustrations; no data claims or external art."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import json,hashlib,math,random
R=Path(__file__).resolve().parent.parent;O=R/'assets/editorial';O.mkdir(parents=True,exist_ok=True)
briefs=[('Energy expenditure','Energy estimate components shown in a ring','energy'),('Daily protein','Protein portions on an illustrated plate','plate'),('Choose a phase','Three illustrative cut, maintain and build paths','paths'),('Keep showing up','Three weeks on a tracking calendar','calendar'),('Meal prep','Three meal prep containers','prep'),('Hold or adjust','Two paths after evidence review','decision'),('Plan and execution','Target and recorded intake traces','compare'),('Missing is unknown','Calendar with missing observations','missing'),('Read the trend','Noisy observations and a trend line','trend'),('Manual or calculator','Two adjacent planning input cards','manual'),('Observed energy needs','Highlighted observation window','window'),('Historical context','Two periods with different target lines','historical'),('Separate the signals','Variable observations against a trend','noise'),('Macro balance','Illustrative nutrient sectors on a plate','balance'),('Modular meals','Ingredients arranged into meal combinations','modules'),('Thirty-day review','Thirty-day calendar and summary chart','review')]
palettes=[('#e9d6a5','#594c32','#c6893e'),('#d5e5cd','#254d40','#dc9b58'),('#dbe5f1','#294960','#c16d53'),('#f5d4b7','#633829','#c5784b'),('#d7e7cd','#314d39','#d38a50'),('#e3dbe9','#584264','#b086c5'),('#d6e7e7','#24595a','#cf9151'),('#f1e5ca','#695736','#bd8755'),('#d7e3f0','#2a4e70','#da9361'),('#eadad1','#673e39','#bd8c60'),('#d5e8e2','#285f54','#caa158'),('#eddfc5','#6b4e33','#bd7d53'),('#dce7ed','#335e71','#d29d6c'),('#f3ddc7','#75402e','#c2835f'),('#d6e6d2','#315a46','#cf9252'),('#e5dcef','#514666','#b992ba')]
W,H=1200,760;cream='#fffaf1';F='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';records=[]
def f(s,b=False):return ImageFont.truetype(B if b else F,s)
for i,((title,alt,kind),(bg,ink,a)) in enumerate(zip(briefs,palettes),1):
 im=Image.new('RGB',(W,H),bg);d=ImageDraw.Draw(im);d.ellipse((540,-340,1450,570),fill=cream);d.ellipse((-380,390,400,1170),outline=ink,width=3)
 def tx(x,y,s,size=25,b=False,col=ink,anchor='la'):d.text((x,y),s,font=f(size,b),fill=col,anchor=anchor)
 def box(b,fill=cream,r=24):x,y,x2,y2=b;d.rounded_rectangle((x+7,y+9,x2+7,y2+9),r,fill='#9b9a88');d.rounded_rectangle(b,r,fill=fill)
 def cir(x,y,r,fill):d.ellipse((x-r,y-r,x+r,y+r),fill=fill)
 def line(ps,col=ink,w=8):d.line(ps,fill=col,width=w,joint='curve')
 def chart(b,seqs,labels='Illustrative, not measured data'):
  x,y,x2,y2=b;box(b);l=x+36;r=x2-32;t=y+40;bot=y2-50
  for k in range(4):line([(l,t+k*(bot-t)/3),(r,t+k*(bot-t)/3)],'#deddd3',2)
  for j,s in enumerate(seqs):
   pts=[(l+k*(r-l)/(len(s)-1),bot-v*(bot-t)) for k,v in enumerate(s)];col=ink if j==0 else a;line(pts,col,8);[cir(xx,yy,5,col) for xx,yy in pts]
  tx(l,bot+18,labels,17)
 def food(x,y,r,col,k):
  cir(x+4,y+7,r,'#b8af95');cir(x,y,r,col)
  for j in range(4):
   t=j*math.pi/2;cir(x+r*.48*math.cos(t),y+r*.48*math.sin(t),r*.10,cream if k%2==0 else ink)
 d.rounded_rectangle((28,28,W-28,H-28),35,outline=ink,width=2);tx(64,55,'FITMACROS / FIELD NOTES',18,True);tx(1135,55,f'{i:02}',23,True,anchor='ra');tx(64,111,title,53,True)
 if kind in ['energy','balance']:
  cx,cy,r=460 if kind=='energy' else 600,455,205;start=-90
  for n,col in [(175,ink),(110,a),(75,'#88ab80')]:d.pieslice((cx-r,cy-r,cx+r,cy+r),start,start+n,fill=col,outline=cream,width=4);start+=n
  cir(cx,cy,105 if kind=='energy' else 42,cream);tx(cx,cy,'TDEE' if kind=='energy' else 'M',35,True,anchor='mm')
  if kind=='energy':
   for j,(s,col) in enumerate([('Resting needs',ink),('Activity',a),('Other expenditure','#88ab80')]):cir(760,330+j*88,15,col);tx(790,330+j*88,s,26,True,anchor='lm')
 elif kind=='plate':
  cir(608,470,230,cream);cir(608,470,184,'#eae5d7');colors=['#ba805d','#e6ad56','#88aa68','#d6c69b','#b56d54']
  for j,(x,y,r) in enumerate([(530,360,68),(690,375,78),(710,510,62),(530,520,73),(620,460,43)]):food(x,y,r,colors[j],j)
 elif kind=='paths':
  for j,(s,vals) in enumerate([('Cut',[.8,.65,.48,.30]),('Maintain',[.45,.52,.48,.49]),('Build',[.30,.48,.65,.82])]):x=85+j*350;tx(x,220,s,29,True);chart((x,268,x+330,650),[vals],'Illustrative path')
 elif kind in ('calendar','missing','review'):
  rows=5 if kind=='review' else 3;cols=6 if kind=='review' else 7;step=77;xx=115 if rows==5 else 280;yy=240 if rows==5 else 300;box((xx-22,yy-25,xx+cols*step,yy+rows*step+5));
  for k in range(rows*cols):
   x=xx+k%cols*step;y=yy+k//cols*step;on=(k not in (3,8,13,17,23,26) if kind!='calendar' else k<17);d.rounded_rectangle((x,y,x+61,y+61),11,fill=ink if on else '#e4dbcb');tx(x+30,y+30,str(k+1),18,True,cream if on else ink,'mm')
  if rows==5:chart((650,275,1110,615),[[.2,.3,.5,.39,.7,.62,.8]],'Review window')
  else:tx(600,630,'A blank is not zero' if kind=='missing' else 'One day at a time',25,True,anchor='mm')
 elif kind in ('prep','modules'):
  for k in range(3):
   x=100+k*350;box((x,260,x+300,645),r=42);d.rounded_rectangle((x+12,272,x+288,633),32,outline='#d6cbb8',width=3)
   for j,(dx,dy,r) in enumerate([(78,95,49),(206,85,50),(90,239,58),(207,239,51),(151,162,40)]):food(x+dx,260+dy,r,['#cb925d','#81a775','#e9bd68','#bb7762','#9fae8c'][(j+k)%5],j+k)
 elif kind=='decision':
  box((410,240,790,365),ink);tx(600,302,'Review evidence',28,True,cream,'mm');line([(600,365),(600,438),(315,438),(315,503)]);line([(600,438),(880,438),(880,503)]);box((135,503,495,650));box((700,503,1060,650),a);tx(315,575,'Hold',38,True,anchor='mm');tx(880,575,'Adjust',38,True,anchor='mm')
 elif kind=='compare':chart((115,240,1085,655),[[.62]*7,[.43,.72,.54,.37,.65,.81,.55]],'Illustrative target and recorded intake')
 elif kind in ('trend','noise'):
  v=[.68,.52,.71,.54,.62,.43,.57,.44,.56,.35,.48,.32,.40,.24];chart((115,235,1085,655),[[.63-j*.026 for j in range(len(v))],v], 'Illustrative observations and trend')
 elif kind=='manual':
  for j,s in enumerate(['Calculator','Manual target']):
   x=155+j*465;box((x,245,x+420,650));tx(x+35,285,s,29,True)
   for k in range(3):d.rounded_rectangle((x+40,375+k*74,x+380,427+k*74),14,fill='#eae7dc');d.rounded_rectangle((x+40,375+k*74,x+130+j*k*42,427+k*74),14,fill=ink if j==0 else a)
 elif kind=='window':
  box((115,245,1085,655));d.rounded_rectangle((440,300,1000,580),20,fill='#dceadf');line([(170,580),(1030,580)],ink,3)
  for k in range(14):x=190+k*61;y=400+int(math.sin(k*1.7)*58)-k*5;line([(x,y),(x,580)],'#a1b2a5',3);cir(x,y,12,ink if k>3 else '#b9b4a3')
  tx(720,318,'Observation window',23,True,anchor='mm')
 elif kind=='historical':chart((90,255,575,650),[[.58]*5,[.56,.52,.62,.57,.60]],'Earlier target');chart((625,255,1110,650),[[.77]*5,[.69,.74,.81,.70,.77]],'Later target')
 tx(1135,702,'EDITORIAL ILLUSTRATION',15,True,anchor='ra');variants=[]
 for width in (1200,600):
  path=O/f'art-{i:02d}{"-600" if width==600 else ""}.webp';im.resize((width,round(H*width/W)),Image.Resampling.LANCZOS).save(path,'WEBP',quality=84,method=4)
  with Image.open(path) as read:read.load();ww,hh=read.size
  variants.append({'file':str(path.relative_to(R)),'width':ww,'height':hh,'decodeEvidence':{'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'width':ww,'height':hh,'decoder':'Pillow actual WebP decode'}})
 records.append({'id':f'ART-{i:02d}','kind':'editorial','section':title,'rights':'Original fitmacros editorial illustration; no third-party imagery','alt':alt,**variants[0],'variants':[variants[1]]})
(R/'editorial-media.json').write_text(json.dumps(records,indent=2)+'\n')
