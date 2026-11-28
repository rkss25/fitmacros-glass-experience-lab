// Canonical publication is distinct from immutable source observations and identity keys.
// No source nutrient, serving, component relationship or barcode is changed here.
import {normalizeText,searchKey,searchTokens} from './runtime-query.mjs';
const compact=x=>String(x??'').replace(/\(\s*\)/g,'').replace(/\s+/g,' ').trim().replace(/[,;]\s*$/,'');
const title=x=>compact(x).replace(/(^|[\s/-])(\p{L})/gu,(_,a,b)=>a+b.toUpperCase()).replace(/\b(And|Or|With|Without|Of|In|To|From|For)\b/g,w=>w.toLowerCase());
const join=(...values)=>[...new Map(values.flatMap(v=>String(v??'').split(' · ')).map(compact).filter(Boolean).map(v=>[normalizeText(v),v])).values()].join(' · ')||null;
const cook=/^(?:boiled|baked|grilled|roasted|fried|steamed|cooked|mashed|poached|scrambled|broiled|braised|microwaved|sauteed|stewed|toasted)$/i;
const preserve=/^(?:frozen|canned|dried|dehydrated|pickled|smoked|fermented|salted|roasted|toasted|sprouted)$/i;
const raw=/^(?:raw|fresh|uncooked|unprepared)$/i;
const part=/^(?:whole|flesh and skin|with skin|skin on|without skin|skinless|peeled|unpeeled|skin|skin only|peel|flesh|flesh only|boneless|bone in|bone-in|meat only|meat and skin|boneless lean only|lean only|lean and fat|with bone|without bone|pulp|seeds only|kernels only|external fat|seam fat)$/i;
const fat=/^(?:\d+(?:\.\d+)?% (?:milkfat|fat|lean)|\d+% lean.*fat|nonfat|fat free|fat-free|low fat|low-fat|reduced fat|reduced-fat|full fat|full-fat)$/i;
const singularWords=new Set(['potatoes','tomatoes','eggs','apples','bananas','carrots','onions','oranges','lemons','limes','pears','peaches','plums','cherries','strawberries','blueberries','blackberries','raspberries','cranberries','grapes','mangoes','mangos','avocados','pineapples','papayas','melons','watermelons','apricots','figs','dates','raisins','almonds','walnuts','cashews','pistachios','hazelnuts','pecans','beans','chickpeas','peas','lentils','peppers','cucumbers','mushrooms','cabbages','squashes','pumpkins','turnips','radishes','beets','leeks','shallots','artichokes','yams','olives','oysters','clams','mussels','scallops','prawns','shrimps','crabs','lobsters','sardines','anchovies','chickens','breasts','drumsticks','thighs','wings','steaks','chops','fillets']);
const singularName=s=>compact(s).split(' ').map((w,i,a)=>i===a.length-1&&singularWords.has(w.toLowerCase())?title(searchKey(w)):w).join(' ');
const split=(s)=>{
 const parts=[];let depth=0,start=0;
 for(let i=0;i<s.length;i++){const c=s[i];if(c==='(')depth++;else if(c===')')depth=Math.max(0,depth-1);else if(c===','&&!depth){parts.push(compact(s.slice(start,i)));start=i+1;}}
 parts.push(compact(s.slice(start)));return parts.filter(Boolean);
};
// The expansion's outer parentheses enclose source qualifiers, not a product name.
function unpack(name){
 const s=compact(name),at=s.indexOf(' (');
 if(at>=0&&s.endsWith(')'))return [s.slice(0,at),...split(s.slice(at+2,-1))];
 return split(s);
}
const wholeEvidence=/\b(?:flesh and skin|with skin|skin on|unpeeled|whole)\b/i;
const partOnly=/^(?:skin|skin only|peel|flesh|flesh only|external fat|seam fat|fat|seeds only|kernels only|yolk|white|pulp)$/i;
const altered=/\b(?:frozen|canned|dried|dehydrated|pickled|smoked|fermented|parboiled|instant|roasted|toasted|salted|sprouted|blanched|boiled|baked|fried|steamed|grilled|cooked|mashed|poached|braised|stewed|microwaved|cured)\b/i;
const partWords=/\b(?:skin only|peel only|external fat|seam fat|intermuscular fat|fat only|separable fat|subcutaneous fat|backfat|brains?|lungs?|kidneys?|liver|tongue|tripe|heart|giblets?|gizzards?|feet|heads?|bones|skin, raw|spleen|pancreas|intestines?|chitterlings|sweetbreads?|mechanically deboned)\b/i;
const standard=/^(?:whole|flesh and skin|with skin|skin on|unpeeled|boneless skinless|skinless boneless|boneless|red ripe|plain|regular)$/;
const standardQualifier=x=>standard.test(normalizeText(x));
const rawFamily=/^(?:fruits|vegetables|meat_poultry|fish_seafood|eggs|grains_staples|legumes|nuts_seeds)(?:\/|$)/;
const alias=(r,s)=>{if(!s||searchKey(s)===searchKey(r.name)||s.length>160||searchTokens(s).length>12)return;const k=searchKey(s);if(!r.aliases.some(a=>searchKey(a.alias)===k))r.aliases.push({alias:s,locale:'en'});};
export function canonicalPresentation(input){
 const r={...input,aliases:[...(input.aliases??[])]},old=compact(r.name);
 r.name=old;
 if(r.kind==='food'&&!r.brand){
  let [base,...q]=unpack(old);
  // Existing curated names such as Whole Wheat Bread or Potato Flour are real
  // food identities. Only isolated qualifiers are removed, never embedded words.
  if(/^(?:raw|fresh|uncooked)\s+/i.test(base)){q.unshift(base.match(/^\w+/)[0]);base=base.replace(/^(?:raw|fresh|uncooked)\s+/i,'');}
  if(/^whole (?:egg|potato|apple|chicken|turkey|fish|carrot|tomato|onion|banana|pear|orange)$/i.test(base)){q.unshift('Whole');base=base.replace(/^whole /i,'');}
  if(/\s+(?:raw|uncooked)$/i.test(base)){q.unshift(base.match(/\w+$/)[0]);base=base.replace(/\s+(?:raw|uncooked)$/i,'');}
  r.name=singularName(title(base));
  let p=r.preparation??null;
  const vs=[],cs=[],fs=[];
  for(const x of q){
   if(raw.test(x)){
    if(/^(raw|uncooked)$/i.test(x))p=p&&p!=='raw'?p:'raw';
    else if(/^fresh$/i.test(x)&&!p)p='fresh';
    else if(/^unprepared$/i.test(x)&&!p)p='unprepared';
    else if(!raw.test(p??''))vs.push(x);
   }else if(cook.test(x)||preserve.test(x)){
    // Frozen/canned ready-to-prepare items retain their actual preservation state.
    if(!p||p==='cooked'||p==='unprepared'||p==='fresh')p=normalizeText(x);
    else if(normalizeText(x)!==normalizeText(p))vs.push(x);
   }else if(part.test(x))cs.push(x);
   else if(fat.test(x))fs.push(x);
   else vs.push(x);
  }
  r.preparation=p;
  r.variety=join(r.variety,...vs);
  r.component=join(r.component,...cs);
  r.fatContent=join(r.fatContent,...fs);
  // Existing explicitly curated component/variety values can include several
  // descriptors. Expose 'whole' only when the edible whole is supported by data.
  const attrs=[r.variety,r.component].filter(Boolean).join(' · ');
  const whole=wholeEvidence.test(attrs)&&!/\b(?:without skin|skinless|peeled|skin only|whole milk|whole wheat|whole grain|whole kernel|whole seed|whole leaf|whole leaves)\b/i.test(attrs);
  if(whole&&!/\bwhole\b/i.test(r.component??'')&&!/\bwhole\b/i.test(r.variety??'')){
   r.component=join(r.component,'Whole');
  }
  if(whole){alias(r,r.name+' whole');alias(r,'whole '+r.name);}
  if(r.preparation==='raw'){alias(r,r.name+' raw');alias(r,'raw '+r.name);alias(r,r.name+' uncooked');}
  for(const descriptor of [r.variety,r.component].flatMap(v=>String(v??'').split(/[,·]/)).map(compact)){
   if(/^(?:skin|skin only|peel|yolk|white|liver|heart|kidney|gizzard|spleen|pancreas|tripe|tongue|brain)$/i.test(descriptor)){
    if(/^white$/i.test(descriptor)&&!/^eggs(?:\/|$)/.test(r.category??''))continue;
    const term=descriptor.replace(/ only$/i,'');alias(r,r.name+' '+term);alias(r,term+' '+r.name);
   }
  }
  if(/\b(?:without skin|skinless|peeled)\b/i.test(attrs)&&/^(?:fruits|vegetables)\//.test(r.category??'')){alias(r,r.name+' peeled');alias(r,'peeled '+r.name);}
 }else if(r.kind==='recipe'){
  let [base,...q]=unpack(old);
  // Source forms "Fish, cod, grilled" and "Soup, potato" identify a dish.
  if(/^(?:fish|soup|pie|gnocchi)$/i.test(base)&&q.length&&!cook.test(q[0])&&!/^made with|^with |^no |^from /i.test(q[0])){
   const first=q.shift();
   base=/^fish$/i.test(base)?first:/^gnocchi$/i.test(base)?first+' Gnocchi':first+' '+base;
  }
  const method=q.find(x=>cook.test(x));
  if(method){r.preparation=normalizeText(method);base=title(method)+' '+base;q=q.filter(x=>x!==method);}
  r.name=title(base);
  r.variety=join(r.variety,...q);
  // Preparation intrinsic to a recipe name remains there; do not fabricate a
  // different recipe or imply one of several source cooking methods was used.
 }else if(r.brand){
  // Remove empty delimiters only. Do not rewrite a verified brand formulation
  // or drop flavor, market, package or serving distinctions without review.
  r.name=old;
 }
 if(!r.name||!searchKey(r.name))throw Error('Empty canonical display name '+r.id);
 // Search preserves original source-facing label without exposing it as title.
 if(old!==r.name)alias(r,old);
 return r;
}
export function foodRank(r){
 if(r.kind!=='food'||r.brand)return [4,0];
 const p=normalizeText(r.preparation),a=[r.variety,r.component,r.fatContent].filter(Boolean).join(' · ');
 const combined=[p,a].join(' ');
 let form=0;
 if(altered.test(combined))form=2;
 if(/^(?:cooked|boiled|baked|fried|steamed|grilled|mashed|poached|braised|stewed|microwaved|broiled|scrambled|sauteed)$/.test(p))form=3;
 if(p==='raw'&&!altered.test(a))form=0;
 if(/\b(?:dry|powdered|powder|condensed|evaporated|cultured|buttermilk|sweetened|chocolate)\b/i.test(a)&&/^(?:milk|cream)$/i.test(r.name))form=Math.max(form,2);
 // No raw label is inferred for cheese, bread, yogurt, oil, etc. Their
 // ordinary consumable form is basic. Unknown raw-capable forms rank below
 // explicit raw, except ordinary plain ingredient identities.
 if(!p&&rawFamily.test(r.category??'')&&altered.test(a))form=2;
 if(!p&&rawFamily.test(r.category??'')&&!altered.test(a)&&!/^(?:bread|flour|oil|butter|paste|sauce|powder|bran|meal|noodle|pasta|cheese|yogurt)$/i.test(r.name.split(' ').at(-1)??''))form=Math.max(form,1);
 const descriptors=[r.variety,r.component,r.fatContent].flatMap(v=>String(v??'').split(/[,·]/)).map(compact).filter(Boolean);
 let variant=descriptors.filter(x=>!standardQualifier(x)).length;
 if(descriptors.some(x=>partOnly.test(x)&&(!/^(?:white|yolk)$/i.test(x)||/^eggs(?:\/|$)/.test(r.category??'')))||partWords.test(a))variant+=20;
 if(/^vegetables\//.test(r.category??'')&&/\bred\s*[,·]?\s*ripe\b/i.test(a))variant=Math.max(0,variant-2);
 if(/^meat_poultry\//.test(r.category??'')){
  if(descriptors.some(x=>/^skin(?:\s*\(|\s+from\b|$)/i.test(x)))variant+=20;
  if(/\b(?:added solution|stewing|capons?|cornish game hens|wild|light meat|dark meat)\b/i.test(a))variant+=4;
  if(/\bwhole\b/i.test(a)&&/\bmeat and skin\b/i.test(a)&&!partWords.test(a))variant=Math.max(0,variant-1);
 }
 if(/^(?:bread|yogurt)$/i.test(r.name)&&/^(?:white wheat|plain)$/i.test(r.variety??'')&&!/\b(?:nonfat|skim|low fat)\b/i.test(a))variant=Math.max(0,variant-1);
 if(/\b(?:peeled|without skin|skinless|blanched)\b/i.test(a)&&/^(?:fruits|vegetables)\//.test(r.category??''))variant+=5;
 if(/\b(?:overripe|immature|green unripe|unripe|sprouted|imported|marble score|trim)\b/i.test(a))variant+=4;
 if(/(?:^|,|\s)raw(?:$|,|\s)/i.test(r.name)&&p!=='raw')variant+=1;
 return [form,variant];
}
export function publishCanonicalPresentation(db,records){
 const corrected=records.map(canonicalPresentation);
 const update=db.prepare('update entities set name=?,preparation=?,variety=?,component=? where id=?');
 const fatUpdate=db.prepare('update entity_publication set fat_content=? where entity_id=?');
 const aliasInsert=db.prepare('insert or ignore into aliases values (?,?,?)');
 db.exec('begin');
 try{
  for(const r of corrected){
   update.run(r.name,r.preparation??null,r.variety??null,r.component??null,r.id);
   fatUpdate.run(r.fatContent??null,r.id);
   for(const a of r.aliases)aliasInsert.run(r.id,a.alias,a.locale??'en');
  }
  db.exec('commit');
 }catch(e){db.exec('rollback');throw e;}
 return corrected;
}
