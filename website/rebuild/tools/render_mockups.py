"""Render static, source-informed product illustrations, never native screenshots.
Requires Pillow, uses system rendering fonts only, does not distribute font files.
Synthetic data are authored for illustration, not exported from the app/catalog.
"""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import math,json,hashlib
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'assets/product'; OUT.mkdir(parents=True,exist_ok=True)
S=2; W,H=390,760
F='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'; B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
INK='#17171A'; MUT='#727278'; BLUE='#007AFF'; BG='#F2F2F6'; WHITE='#FFFFFF'
COL=['#FB3C43','#FF8725','#1BC65D','#E8B917']; TRACK=['#FDE4E5','#FFE9D5','#DCF8E8','#FAF0C6']
records=[]
def box(coords,fill,rad=0,outline=None,width=1):
    xy=tuple(round(v*S) for v in coords); d.rounded_rectangle(xy,radius=round(rad*S),fill=fill,outline=outline,width=round(width*S))
def text(x,y,s,size=14,fill=INK,bold=False,anchor=None):
    d.text((round(x*S),round(y*S)),str(s),font=ImageFont.truetype(B if bold else F,round(size*S)),fill=fill,anchor=anchor)
def line(coords,fill='#E5E5E9',width=1): d.line(tuple(round(v*S) for v in coords),fill=fill,width=round(width*S))
def init(title,sub='',action=None,modal=False):
    global im,d
    im=Image.new('RGB',(W*S,H*S),BG); d=ImageDraw.Draw(im)
    text(25,19,'9:41',12,bold=True);box((154,11,236,32),'#18181B',12)
    text(365,20,'▮▮▮  ▰',11,anchor='ra');text(18,59,title,29,bold=True)
    if sub:text(19,98,sub,12,MUT)
    if action:box((333,53,373,93),WHITE,20);text(353,73,action,19,BLUE,True,'mm')
    if modal:box((16,53,56,93),WHITE,20); # modal title uses centered header below
    return 121
def nav(active='Logs'):
    box((17,686,314,738),WHITE,26);box((325,686,373,738),WHITE,25)
    for i,(label,glyph) in enumerate([('Logs','▤'),('Insights','▥'),('Outlook','↗'),('Library','▣')]):
        x=53+i*75
        if label==active:box((22+i*74,690,84+i*74,734),'#E9F2FF',22)
        color=BLUE if label==active else INK;text(x,704,glyph,17,color,True,'mm');text(x,724,label,10,color,False,'mm')
    text(349,712,'+',25,BLUE,True,'mm');box((130,749,260,753),'#222222',2)
def metric(x,y,i,val,goal,unit):
    box((x,y,x+173,y+82),WHITE,22);cx=x+27;cy=y+41
    d.arc(tuple(round(v*S) for v in (cx-19,cy-19,cx+19,cy+19)),0,359,fill=TRACK[i],width=6*S)
    d.arc(tuple(round(v*S) for v in (cx-19,cy-19,cx+19,cy+19)),-90,-90+min(1,val/goal)*360,fill=COL[i],width=6*S)
    text(cx,cy,['C','P','C','F'][i],12,COL[i],True,'mm');text(x+53,y+13,['Calories','Protein','Carbs','Fat'][i],11,bold=True)
    text(x+53,y+32,f'{val:g}',18,COL[i],True);text(x+53,y+56,f'{goal-val:g} {unit} remaining',10,MUT)
def entry(y,name,weight,vals):
    box((17,y,373,y+98),WHITE,20);text(30,y+14,name,15,bold=True);text(354,y+13,'···',19,MUT,True,'ra')
    text(30,y+36,weight+'  ·  1 serving',12,MUT)
    for i,(value,unit) in enumerate(zip(vals,['kcal','g','g','g'])):
        x=30+i*83;box((x,y+60,x+13,y+73),TRACK[i],7);text(x+18,y+59,f'{value:g} {unit}',11,INK)
def logs(saved):
    init('Logs','Wed, Dec 9', '···');
    for i,l in enumerate('MTWTFSS'):
        x=39+i*52;text(x,127,l,10,MUT,True,'mm')
        if i==2:box((x-19,137,x+19,175),BLUE,19)
        text(x,156,str(7+i),13,WHITE if i==2 else INK,True,'mm')
    text(17,193,'Goals',18,bold=True);text(367,195,'Edit',13,BLUE,anchor='ra')
    vals=[955,49,133,23.5] if saved else [760,45,91,23]
    for i,v in enumerate(vals):metric(17+(i%2)*183,223+(i//2)*91,i,v,[2000,130,240,65][i],['kcal','g','g','g'][i])
    box((17,409,373,452),'#E4EFFF',15);text(195,430,'Nutrient Totals',14,BLUE,True,'mm')
    text(17,474,'Lunch',19,bold=True);text(369,474,'+',21,BLUE,True,'ra')
    if saved:entry(506,'Cooked rice','150 g',[195,4,42,.5])
    else:box((17,506,373,570),WHITE,20);text(195,538,'Add Food',14,BLUE,True,'mm')
    text(17,626,'Dinner',18,bold=True);text(369,626,'+',21,BLUE,True,'ra');nav()
def search():
    init('Search or Ask','','×');box((17,130,373,174),'#E7E7EB',16);box((20,133,136,171),WHITE,13)
    for x,l in [(78,'All  3'),(195,'Recents  1'),(312,'Favorites  0')]:text(x,152,l,12,INK,True,'mm')
    entry(193,'Cooked rice','150 g',[195,4,42,.5]);entry(300,'Brown rice','100 g',[123,2.7,25.6,1]);entry(407,'Rice bowl','250 g',[360,20,49,9]);
    box((17,684,320,736),WHITE,26);text(35,710,'⌕   rice',16,INK,False,'lm');text(304,710,'×',18,MUT,True,'rm');box((328,684,373,736),WHITE,25);text(350,710,'×',20,INK,True,'mm')
def confirmation():
    init('Confirm Food','','✓');text(17,139,'Total',18,bold=True);box((17,170,373,232),WHITE,20)
    for i,(v,u) in enumerate(zip([195,4,42,.5],['kcal','g','g','g'])):text(31+83*i,184,str(v),19,COL[i],True);text(31+83*i,207,u,10,MUT)
    entry(244,'Cooked rice','150 g',[195,4,42,.5]);box((17,360,373,466),WHITE,20);text(30,377,'Date',15);text(355,377,'9 Dec 2026',13,BLUE,anchor='ra');line((30,410,360,410));text(30,427,'Category',15);text(355,427,'Lunch',14,BLUE,anchor='ra')
    text(18,487,'Review the portion before saving.',13,MUT);box((130,749,260,753),'#222222',2)
def insight(partial=False,targets=False):
    init('Insights','Analytics','···')
    names=['Calories','Protein','Carbs','Fat']; histories=[[1840,1980,955,None,None,None,None],[100,130,49,None,None,None,None],[205,230,133,None,None,None,None],[55,62,23.5,None,None,None,None]]
    if partial: histories[0]=[1840,None,955,None,None,None,None]; histories[3]=[None]*7
    for i in range(4):
        x=17+(i%2)*183;y=130+(i//2)*203;box((x,y,x+173,y+190),WHITE,22);text(x+12,y+15,names[i],13,bold=True)
        hist=histories[i];known=[v for v in hist if v is not None];v=round(sum(known)/len(known),1) if known else None;text(x+12,y+43,'—' if v is None else f'{v:g}',26,COL[i],True);text(x+12,y+82,'avg. '+('kcal' if i==0 else 'g'),11,MUT)
        for j,p in enumerate(hist):
            z=x+12+j*22;h=(3 if p is None else max(3,51*p/max(known or [1])));box((z,y+150-h,z+15,y+150),COL[i] if p is not None else '#CBD2DA',4);text(z+7,y+160,'MTWTFSS'[j],10,MUT,False,'mm')
        if partial and i in (0,3):text(x+12,y+176,'Reported data only',10,MUT)
    if targets:box((17,545,373,645),WHITE,22);text(31,561,'Protein  ·  Carbs  ·  Fat',13,bold=True);
    if targets:
        for j,parts in enumerate(zip(histories[1],histories[2],histories[3])):
            x=40+j*45; y=632
            if parts[0] is None:box((x,y-3,x+25,y),'#CBD2DA',2);continue
            for i,v in enumerate(parts):
                h=v*(9 if i==2 else 4)/40;box((x,y-h,x+25,y),COL[i+1],2);y-=h
    nav('Insights')
def library_search():
    init('Ingredients','Library','+');entry(132,'Cooked rice','150 g',[195,4,42,.5]);entry(239,'Brown rice','100 g',[123,2.7,25.6,1]);box((17,686,320,738),WHITE,26);text(35,712,'⌕   rice',16,INK,False,'lm');box((328,686,373,738),WHITE,24);text(350,712,'×',20,INK,True,'mm')
def dish(derived=False):
    init('Edit Dish','Personal library','✓');box((17,130,373,197),WHITE,20);text(30,141,'Dish name',11,MUT);text(30,166,'Chicken rice bowl',17,bold=True)
    text(18,225,'Ingredients',17,bold=True);text(368,225,'+ Add Ingredient',12,BLUE,True,'ra')
    box((17,260,373,389),WHITE,20)
    for j,(n,g) in enumerate([('Cooked rice','150'),('Chicken breast','100')]):
        y=275+j*57;text(30,y,n,14,bold=True);text(30,y+23,'Weight (g)',11,MUT);box((280,y,353,y+40),'#F2F2F6',10);text(316,y+20,g,15,INK,True,'mm')
    line((30,323,360,323))
    box((17,409,373,546),WHITE,20);text(30,425,'Derived nutrition',16,bold=True);text(30,451,'Based on 2 ingredients · 250 g total',12,MUT);text(30,475,'Calories: 360 kcal',14);text(30,500,'Protein: 35 g',14)
    text(17,572,'Missing source nutrients remain unknown.',11,MUT)
    if derived:box((17,610,373,658),'#F9ECEB',15);text(195,634,'Delete Dish',14,'#C12B38',False,'mm')
    box((130,749,260,753),'#222222',2)
def save(id,alt,section,kind='mockup'):
    name=id.lower(); variants=[]
    for width in (390,780):
        img=im if width==780 else im.resize((390,760),Image.Resampling.LANCZOS)
        file=OUT/(name+('-390' if width==390 else '')+'.webp');img.save(file,'WEBP',quality=92,method=6)
        with Image.open(file) as read:read.load();w,h=read.size
        v={'file':str(file.relative_to(ROOT)),'width':w,'height':h,'decodeEvidence':{'sha256':hashlib.sha256(file.read_bytes()).hexdigest(),'width':w,'height':h,'decoder':'Pillow actual WebP decode'}}
        if width==390:variants.append(v)
        else:primary=v
    records.append({'id':id,'kind':kind,'section':section,'rights':'Original static website illustration; synthetic data, no native capture or external catalog export','alt':alt,**primary,'platform':'ios','sourceRevision':'350765179cdf547f05278cd12f818d02dd2646c0','sourceState':'Source-informed illustrative draft, not native runtime evidence','variants':variants})
for id,func,alt,section in [
('CAP-01',lambda:logs(False),'Illustrated Logs screen with daily goal rings and an empty Lunch section.','Home hero'),
('CAP-02',search,'Illustrated Log Food search with All, Recents and Favorites and synthetic rice results.','Food logging search'),
('CAP-03',confirmation,'Illustrated Confirm Food with 150 grams of cooked rice, totals, date and Lunch category.','Food logging confirmation'),
('CAP-04',lambda:logs(True),'Illustrated Logs showing the same cooked rice saved to Lunch.','Food logging result'),
('CAP-05',insight,'Illustrated Insights weekly nutrient cards with synthetic averages.','Nutrition & Insights'),
('CAP-06',lambda:insight(targets=True),'Illustrated Insights weekly bars and calorie average.','Nutrition weekly trend'),
('CAP-07',lambda:insight(partial=True),'Illustrated Insights with not-reported values and neutral unknown-day markers.','Unknown nutrient data'),
('CAP-08',library_search,'Illustrated personal Ingredients category search showing synthetic rice records.','Food library search'),
('CAP-09',dish,'Illustrated Edit Dish showing chicken and rice ingredient weights.','Dish ingredients'),
('CAP-10',lambda:dish(True),'Illustrated Edit Dish showing derived nutrition for the 250 gram synthetic dish.','Dish nutrition')]:
    func();save(id,alt,section)
(ROOT/'product-media.json').write_text(json.dumps(records,indent=2)+'\n')
