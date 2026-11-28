// Consolidated clean-library expansion. This is a reviewable editorial policy, not
// a blanket import or a live external search. Exact selected IDs/portions are emitted
// in the release evidence. Source observations remain immutable.
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {normalizeText,tokens} from './runtime-query.mjs';
import {sourceKey} from './curate-foods.mjs';

const strip=s=>String(s??'').replace(/\s*\(includes foods for usda.s food distribution program\)/gi,'').replace(/\s+/g,' ').trim();
const key=s=>normalizeText(strip(s));
const code=s=>String(s??'').replace(/^0+/,'');
const positive=x=>Number.isFinite(x)&&x>0;
const title=s=>strip(s).toLowerCase().replace(/(^|[\s(/-])(\p{L})/gu,(_,a,b)=>a+b.toUpperCase()).replace(/\b(And|Or|With|Without|Of|In|To|From|For)\b/g,x=>x.toLowerCase()).replace(/^(.)/,x=>x.toUpperCase());
const hash=s=>createHash('sha256').update(s).digest('hex').slice(0,24);
// Frozen selection eligibility is independent of runtime search inflection.
const nameValid=s=>!!s&&s.length<=110&&normalizeText(s).length<=160&&tokens(s).length<=12;
const invalid=/\b(?:nfs|ns as to|not specified|unspecified|baby|toddler|infant|formula|supplement|industrial|institutional|school|survey|composite|sample|brand unknown|not further specified|not applicable|dry, yields|quantity not|amount not|restaurant|fast food|frozen dinner|frozen meal|diet frozen|meal replacement|meal kit)\b/i;
const clutter=/\b(?:artificial flavor|with added ascorbic acid|fortified with vitamin|fortified with calcium|with added vitamins|with added calcium|vitamin [a-z] added|reconstituted|not reconstituted|dehydrated, prepared|as purchased|as packaged|from frozen, ready|ready-to-heat|ready to heat|from mix|from refrigerated dough|cooked, ns|fat added, ns|dry, yields|part not specified)\b/i;
const brandNoise=/\b(?:kraft|oscar mayer|hormel|pillsbury|nestle|nestlé|quaker|nabisco|campbell|pepperidge farm|uncle ben|general mills|kellogg|cheerios|vitasoy|mori-nu|nasoya|dole|del monte|kroger|walmart|trader joe|mcdonald|burger king|tyson|perdue|jimmy dean|hillshire|boar.s head|goldfish|nature valley|goya|glutino|bolthouse|naked juice|ocean spray|minute maid|tropicana|yoplait|stonyfield|chobani|fage|oatly|alpro|starbucks|red bull|coca cola|pepsi|weight watchers|lean cuisine|healthy choice|smart ones|unilever|kashi|schiff)\b/i;
const gradeNoise=/\b(?:select|choice|prime grade|all grades|retail cuts|trimmed to|yield grade|separable|lip off|for stew|as to|carcass|mechanically separated|by-products|frozen mixture)\b/i;
const prepPattern=/\b(?:raw|fresh|dried|dry|frozen|canned|pickled|salted|unsalted|roasted|smoked|boiled|steamed|cooked|toasted|fermented|whole|ground|flour|meal|bran|kernels|seeds|oil|butter|paste|powder|bread|roll|cheese|yogurt|yoghurt|milk|fluid|cream|kefir|buttermilk|coffee|tea|water|juice|drink|syrup|honey|vinegar|sauce|salt|jam|jelly)\b/i;
const mixed=/\b(?:salad|casserole|stew|soup|pie|sandwich|burrito|taco|pudding|cake|cookie|pizza|meal|curry|breaded|battered|with gravy|with cream sauce|with meat|with vegetables|with rice|with noodles|with pasta|prepared with|pan-fried|fried in|fried with|in batter|home recipe|restaurant|commercially prepared)\b/i;
const liquid=/\b(?:milk|drink|beverage|juice|nectar|water|coffee|tea|broth|vinegar|oil|syrup|sauce|cream|kefir|buttermilk|laban)\b/i;
const solidExceptions=/\b(?:milk powder|dry milk|milk, dry|condensed milk, sweetened|milk chocolate|milkfish|milk fish|milk solids|milk protein|tea leaves|coffee beans|instant coffee|coffee powder|tea, dry|tea powder|cream cheese|sour cream|ice cream|coconut cream, canned|cream powder|powdered|dry mix|oil-roasted|oil roasted|oil packed|in oil|oil added|sauce mix|sauce, dry|soy sauce powder|cream substitute, powdered|coconut meat)\b/i;
const rawLike=/\b(?:raw|fresh|dried|dry|frozen|canned|pickled|fermented|smoked|boiled|steamed|roasted|toasted|salted|unsalted|cooked)\b/i;
const cats=[
 [/^fruits and fruit juices$/i,'fruits/other',/^(?:apricots?|peaches?|cherr(?:y|ies)|pears?|apples?|grapefruit|plums?|oranges?|mandarins?|tangerines?|pineapples?|plantains?|blueberr(?:y|ies)|raspberr(?:y|ies)|strawberr(?:y|ies)|blackberr(?:y|ies)|cranberr(?:y|ies)|figs?|grapes?|prunes?|bananas?|mango(?:s|es)?|guavas?|papayas?|kiwifruit|kiwi|avocados?|rhubarb|olives?|abiyuch|rowal|nance|horned melon|kiwano|currants?|gooseberr(?:y|ies)|elderberr(?:y|ies)|mulberr(?:y|ies)|persimmon|pomegranate|tamarind|sapodilla|cherimoya|longan|loquat|lychee|litchi|durian|jackfruit|rambutan|mangosteen|soursop|custard apple|passion fruit|quince|breadfruit|carambola|starfruit|dragon fruit|dates?|melons?|cantaloupe|honeydew|watermelon|lemons?|limes?)\b/i],
 [/^vegetables and vegetable products$/i,'vegetables/other',/^(?:potatoes?|sweet potatoes?|yams?|taro|cassava|yucca|yuca|squash|pumpkins?|corn|beans?|green beans?|snap beans?|lima beans?|peppers?|cabbage|peas?|snowpeas?|onions?|leeks?|garlic|shallots?|tomatoes?|broccoli|spinach|chard|mushrooms?|asparagus|beets?|carrots?|cauliflower|pickles?|kale|collards?|mustard greens|turnips?|turnip greens|radishes?|seaweed|artichokes?|balsam-pear|bitter gourd|cowpeas?|gourds?|brussels sprouts|okra|eggplant|aubergine|celery|celeriac|lettuce|endive|escarole|arugula|watercress|cress|chicory|dandelion|fennel|lotus root|bamboo shoots|chayote|jicama|kohlrabi|parsnip|rutabaga|drumstick leaves|moringa|jute|water spinach|pepeao|towelgourd|nopales|burdock|daikon|salsify|sorrel|amaranth|purslane|zucchini|cucumbers?|edamame|soybeans?|bok choy|pak choi|chinese cabbage)\b/i],
 [/^cereal grains and pasta$/i,'grains_staples/other',/^(?:rice|wild rice|pasta|noodles?|cornmeal|flour|spaghetti|macaroni|oats?|oat bran|einkorn|farro|khorasan|corn flour|sorghum|millet|rice noodles|quinoa|teff|couscous|wheat|spelt|barley|bulgur|amaranth|buckwheat|rye|triticale|fonio)\b/i],
 [/^legumes and legume products$/i,'legumes/other',/^(?:beans?|peanuts?|chickpeas?|cowpeas?|lima beans?|soybeans?|tofu|tempeh|lentils?|broadbeans?|broad beans?|fava beans?|blackeye peas?|lupins?|mothbeans?|mung beans?|mungo beans?|peas?|pigeon peas?|winged beans?|yardlong beans?|hyacinth beans?|soybean curd|soy protein|peanut butter|peanut spread|refried beans?)\b/i],
 [/^nut(?:s)? and seed products$/i,'nuts_seeds/products',/^(?:nuts?|seeds?|almonds?|cashews?|walnuts?|pecans?|pistachios?|hazelnuts?|chestnuts?|coconuts?|macadamia|sesame|sunflower|pumpkin seeds?|pine nuts?|flax|chia|hemp|brazil nuts?|tahini)\b/i],
 [/^finfish and shellfish products$/i,'fish_seafood/other',/^(?:fish|mollusks?|crustaceans?|jellyfish|salmon|tuna|cod|herring|mackerel|sardines?|anchov(?:y|ies)|trout|carp|catfish|tilapia|shrimp|prawns?|crab|lobster|scallops?|clams?|mussels?|oysters?|squid|octopus|cuttlefish|eel|snapper|grouper|milkfish|pollock|hake|haddock|halibut|flounder|bass|perch|pike|sole|swordfish|monkfish|mahimahi|sablefish|smelt|whelk|abalone|conch)\b/i],
 [/^beef products$/i,'meat_poultry/beef',/^beef\b/i],
 [/^pork products$/i,'meat_poultry/pork',/^(?:pork|ham|bacon|canadian bacon)\b/i],
 [/^lamb,? veal,? and game products$|^lamb, veal and game$/i,'meat_poultry/other',/^(?:lamb|veal|game meat|bison|venison|deer|goat|rabbit|elk)\b/i],
 [/^poultry products$/i,'meat_poultry/other',/^(?:chicken|turkey|duck|goose|quail|pheasant|squab|guinea hen|ostrich|emu|dove)\b/i],
 [/^dairy and egg products$/i,'dairy_alternatives/other',/^(?:cheese|milk|yogurt|yoghurt|kefir|buttermilk|cream|sour cream|whey|egg|eggs|butter|quark|cottage cheese|ricotta|paneer|labneh|dulce de leche)\b/i],
 [/^fats and oils$/i,'oils_fats/other',/^(?:oil|olive oil|vegetable oil|coconut oil|butter|ghee|lard|margarine|shortening|mayonnaise|fat|fish oil|animal fat)\b/i],
 [/^spices and herbs$/i,'herbs_spices/spices',/^(?:spices?|herbs?|vanilla extract|seasoning mix|basil|thyme|oregano|mint|parsley|coriander|cilantro|turmeric|cumin|paprika|pepper|cinnamon|cardamom|clove|nutmeg|allspice|anise|fennel|dill|saffron|mustard|ginger|garlic|curry leaves|bay leaf)\b/i],
 [/^soups,? sauces,? and gravies$|^soups, sauces and gravies$/i,'condiments/sauces',/^(?:sauce|soy sauce|fish sauce|oyster sauce|hot sauce|chili sauce|chilli sauce|tomato sauce|tomato paste|wasabi|mustard|ketchup|vinegar|gravy|dip|salsa)\b/i],
 [/^sweets$/i,'sweeteners/other',/^(?:sugars?|sweeteners?|honey|syrups?|jams?|jellies|jam|jelly|marmalade|baking chocolate|cocoa|pectin|molasses|fruit butters|fruit syrup)\b/i],
 [/^baked products$/i,'grains_staples/bread',/^(?:bread|rolls?|bagels?|tortillas?|pita|naan|roti|chapati|english muffins?|crackers?|taco shells?|tostada shells?|leavening agents|pie crust|croutons?)\b/i],
 [/^breakfast cereals$/i,'grains_staples/oats',/^(?:oatmeal|oats?|cereals?|cereal|bran|muesli|granola)\b/i],
 [/^sausages and luncheon meats$/i,'meat_poultry/other',/^(?:sausage|salami|ham|bacon|pastrami|bologna|bratwurst|kielbasa|frankfurter|chorizo|mortadella|turkey breast|chicken breast|beef jerky|pork sausage)\b/i],
 [/^beverages$/i,'beverages/other',/^(?:water|coffee|tea|lemonade|limeade|cranberry juice cocktail|cocoa mix|carbonated beverage|beverages?, (?:coffee|tea|water|cocoa|chocolate|fruit|vegetable))\b/i]
];
function categoryFor(category,d){
 let c=cats.find(([p,_,a])=>p.test(category??'')&&a.test(d))?.[1];
 if(!c)return null;
 const x=key(d);
 const [family]=c.split('/');
 const sub=(a,b)=>a.test(x)?family+'/'+b:null;
 const rules={
 fruits:[[/\b(orange|lemon|lime|mandarin|grapefruit|tangerine)s?\b/,'citrus'],[/\b(apple|pear|quince)s?\b/,'pome'],[/\b(berry|berries|currants?)\b|berry\b/,'berries'],[/\b(peach|plum|cherry|apricot|nectarine)s?\b/,'stone_fruits'],[/\b(melon|watermelon|cantaloupe|honeydew)\b/,'melons'],[/\b(dried|prune|raisin)s?\b/,'dried'],[/\b(banana|mango|papaya|pineapple|guava|avocado|kiwi|plantain|durian|jackfruit|rambutan|mangosteen|tamarind|passion fruit|soursop|lychee|longan)\b/,'tropical']],
 vegetables:[[/\b(leaf|leaves|greens|lettuce|spinach|chard|cress|endive|collards|arugula|escarole|kale|moringa|jute)\b/,'leafy'],[/\b(potato|potatoes|yam|yams|taro|cassava|yuca|yucca)\b/,'tubers'],[/\b(carrot|beet|radish|turnip|parsnip|rutabaga|celeriac|lotus root|burdock|jicama|salsify)s?\b/,'roots'],[/\b(broccoli|cauliflower|cabbage|brussels sprouts|kohlrabi|bok choy)\b/,'cruciferous'],[/\b(onion|garlic|leek|shallot)s?\b/,'alliums'],[/\b(squash|pumpkin|gourd|zucchini|chayote|cucumber)\b/,'gourds'],[/\bpepper(s)?\b/,'peppers'],[/\bmushroom(s)?\b/,'mushrooms'],[/\b(seaweed|kelp|nori)\b/,'sea_vegetables']],
 grains_staples:[[/\brice\b/,'rice'],[/\boat(s|meal)?\b/,'oats'],[/\bbarley\b/,'barley'],[/\b(corn|maize|cornmeal)\b/,'maize'],[/\b(millet|sorghum|teff)\b/,'millets'],[/\bquinoa\b/,'quinoa'],[/\bflour\b/,'flour'],[/\b(wheat|spelt|einkorn|farro|khorasan|bulgur)\b/,'wheat']],
 legumes:[[/\b(chickpea|garbanzo)s?\b/,'chickpeas'],[/\blentil(s)?\b/,'lentils'],[/\b(soy|soybean|soybeans|tofu|tempeh)\b/,'soy'],[/\bpea(s)?\b/,'peas'],[/\bbean(s)?\b/,'beans']],
 nuts_seeds:[[/\b(butter|paste|tahini|milk|cream|flour)\b/,'products'],[/\bseed(s)?\b/,'seeds'],[/\bnut(s)?\b/,'nuts']],
 fish_seafood:[[/\b(crustaceans?|shrimp|prawn|crab|lobster)s?\b/,'crustaceans'],[/\b(mollusks?|clam|oyster|mussel|scallop|octopus|squid|cuttlefish|whelk|abalone|conch)s?\b/,'mollusks'],[/\b(freshwater|catfish|carp|tilapia|perch|pike)\b/,'freshwater'],[/\b(marine|cod|salmon|tuna|herring|mackerel|sardine|snapper|grouper|haddock|halibut|swordfish)\b/,'marine']],
 meat_poultry:[[/^beef\b/,'beef'],[/^(pork|ham|bacon|canadian bacon)\b/,'pork'],[/^lamb\b/,'lamb'],[/^goat\b/,'goat'],[/^chicken\b/,'chicken'],[/^turkey\b/,'turkey'],[/^duck\b/,'duck']],
 dairy_alternatives:[[/^cheese|^cottage cheese|^ricotta|^paneer|^quark|^labneh/,'cheese'],[/^(yogurt|yoghurt|kefir)\b/,'yogurt'],[/^(milk|buttermilk|whey)\b/,'milk'],[/^(cream|sour cream)\b/,'cream']],
 oils_fats:[[/\b(lard|animal fat|fish oil|butter|ghee)\b/,'animal'],[/\b(olive|coconut|vegetable|canola|soybean|sunflower|sesame|peanut)\b/,'plant']],
 sweeteners:[[/^sugar(s)?\b/,'sugar'],[/^honey\b/,'honey'],[/^syrup(s)?\b|^molasses\b/,'syrup']],
 beverages:[[/\bwater\b/,'water'],[/\bcoffee\b/,'coffee'],[/\btea\b/,'tea'],[/\bjuice\b/,'juice']]
 };
 if(family==='dairy_alternatives'&&/^eggs?\b/.test(x))return /white/.test(x)?'eggs/white':/yolk/.test(x)?'eggs/yolk':'eggs/whole';
 return (rules[family]??[]).map(([a,b])=>sub(a,b)).find(Boolean)??c;
}
function cleanName(desc){
 const parts=strip(desc).split(/,\s*/).filter(Boolean);
 if(/^(?:fish|mollusks?|crustaceans?|nuts?|seeds?|spices?|herbs?|oil|cheese)$/i.test(parts[0])&&parts.length>1){
  const group=parts.shift(),main=parts.shift();
  return title(main+(group.toLowerCase()==='cheese'&&!/\bcheese\b/i.test(main)?' Cheese':group.toLowerCase()==='oil'&&!/\boil\b/i.test(main)?' Oil':'')+(parts.length?' ('+parts.join(', ')+')':''));
 }
 return title(parts[0]+(parts.length?' ('+parts.slice(1).join(', ')+')':''));
}
const label=p=>[p.modifier,p.description,p.measureUnit].find(x=>typeof x==='string'&&x.trim()&&!/^(?:undetermined|unknown|\d+)$/.test(x.trim()));
const portionScore=p=>{
 const l=[p.description,p.modifier,p.measureUnit].filter(Boolean).join(' ');
 return (/^\d+(?:\.\d+)?\s*(?:cup|slice|piece|fillet|patty|serving|egg|roll|medium|small)\b/i.test(l)?-20:0)+(/(?:medium|slice|piece|cup|fillet|serving)/i.test(l)?-10:0)+Math.abs(Math.log(p.gramWeight/100));
};
function massPortion(row,recipe=false){
 const candidates=row.portionCandidates.filter(p=>Number.isSafeInteger(p.sourcePortionId)&&p.sourcePortionId>0&&positive(p.gramWeight)&&p.gramWeight<=650&&(!recipe?positive(p.amount):true)&&label(p)&&!/(?:not specified|quantity not|amount not|dry, yields|as purchased|bone only|inedible|package|container|recipe yield|whole recipe)/i.test([p.description,p.modifier,p.measureUnit].filter(Boolean).join(' ')));
 return [...candidates].sort((a,b)=>portionScore(a)-portionScore(b)||a.sourcePortionId-b.sourcePortionId)[0]??null;
}
function portionFor(row,isLiquid){
 if(isLiquid){
  const units={ml:['ml','milliliter','millilitre'],liter:['liter','litre'],fl_oz_us:['fl oz'],tsp_us:['tsp','teaspoon'],tbsp_us:['tbsp','tablespoon','serving 1 tbsp']};
  for(const p of row.portionCandidates.filter(p=>Number.isSafeInteger(p.sourcePortionId)&&p.sourcePortionId>0&&positive(p.amount)&&positive(p.gramWeight))){
   for(const [unit,labels] of Object.entries(units)){
    const l=[p.modifier,p.description,p.measureUnit].find(v=>typeof v==='string'&&labels.includes(v.trim().toLowerCase()));
    if(!l||l.toLowerCase()==='serving 1 tbsp'&&p.amount!==1)continue;
    return {unit:'mL',factor:1,labels:[l],sourcePortionId:p.sourcePortionId,sourceAmount:p.amount,expectedGrams:p.gramWeight,volumeUnit:unit,defaultMl:/\b(?:oil|syrup|sauce|vinegar)\b/i.test(row.description)?15:250};
   }
  }
  return null;
 }
 const p=massPortion(row);return p?{unit:'g',factor:1,labels:[label(p)],sourcePortionId:p.sourcePortionId,sourceAmount:p.amount,expectedGrams:p.gramWeight}:null;
}
const sourceRank={'usda-foundation-2026-10':0,'usda-sr-2018-04':1,'ca-cnf-2026':2};
const sorted=rows=>[...rows].sort((a,b)=>(sourceRank[a.datasetId]??99)-(sourceRank[b.datasetId]??99)||Number(a.recordId)-Number(b.recordId));
const identity=(kind,meaning)=>{const k=kind+'-cohort-v1-'+hash(meaning);return {id:'fm_'+kind+'_x_'+hash(meaning),identityKey:k};};
const reserve=(registry,item,kind)=>{if(registry.identities.some(x=>x.id===item.id||x.identityKey===item.identityKey))throw Error('Expansion identity collision '+item.id);registry.identities.push({id:item.id,identityKey:item.identityKey,kind,status:'reserved',note:'Explicit clean-library editorial cohort v1; exact source and portion verified on compilation'});};
const bump=(counts,reason)=>{counts[reason]=(counts[reason]??0)+1;};
const descriptiveKey=s=>key(s).replace(/\b(?:all varieties|all commercial varieties|mixed species|includes foods for usda s food distribution program)\b/g,'').replace(/\s+/g,' ').trim();

export function foodExpansion(rows,inventory,baseline,registry,taxonomy){
 const sourceRows=new Map(rows.map(r=>[sourceKey(r.datasetId,r.recordId),r]));
 const used=new Set(baseline.map(f=>sourceKey(f.source.datasetId,f.source.recordId))),ndbs=new Set(baseline.map(f=>code(f.source.ndbNumber)).filter(Boolean));
 const meanings=new Set(baseline.map(f=>descriptiveKey(f.source.description)));
 const names=new Set(baseline.map(f=>key([f.name,f.variety,f.preparation,f.component,f.fatContent].filter(Boolean).join(' '))));
 const items=[],counts={};
 for(const v of sorted(inventory)){
  if(!(v.datasetId in sourceRank))continue;
  const r=sourceRows.get(sourceKey(v.datasetId,v.recordId));if(!r)throw Error('Expansion source inventory mismatch');
  const d=strip(r.description),meaning=descriptiveKey(d),ndb=code(r.ndbNumber);
  if(used.has(sourceKey(r.datasetId,r.recordId))||meanings.has(meaning)||ndb&&ndbs.has(ndb)){bump(counts,'existing-or-exact-source-overlap');continue;}
  const category=categoryFor(v.sourceCategory,d);
  if(!category||!prepPattern.test(d)&&!rawLike.test(d)){bump(counts,'outside-reviewed-food-families');continue;}
  const meaningfulMeat=category.startsWith('meat_poultry/')&&!/\b(?:select|choice|prime grade|retail cuts|yield grade|lip off|carcass|mechanically separated|by-products|as to)\b/i.test(d)&&(!/trimmed to/i.test(d)||/trimmed to (?:0|1\/8)" fat/i.test(d));
  if(invalid.test(d)||clutter.test(d)||brandNoise.test(d)||gradeNoise.test(d)&&!meaningfulMeat||mixed.test(d)&&!/\b(?:cornmeal|meal,|meal flour|fish meal|oatmeal)\b/i.test(d)||/\b(?:with added fat|with margarine|with butter|with oil|with sauce|with dressing|with cheese|with sugar and|with cream|in cream|in gravy|home made|homemade|marinated|stuffed|flavored, unspecified)\b/i.test(d)){bump(counts,'ambiguous-prepared-commercial-or-overgranular');continue;}
  if(r.missingCore.length){bump(counts,'missing-core');continue;}
  if(/\b(?:juice|nectar)\b/i.test(d)&&category.startsWith('fruits/')){bump(counts,'juice-specific-review');continue;}
  const isLiquid=/\b(?:drink|beverage|liquid)\b/i.test(d)&&!/\b(?:powder|dry|mix)\b/i.test(d)||liquid.test(d)&&!solidExceptions.test(d)&&!/\b(?:cheese|yogurt|yoghurt|butter|jam|jelly|seeds|kernels|nuts|fish|canned fish|canned tuna)\b/i.test(d);
  const portion=portionFor(r,isLiquid);if(!portion){bump(counts,isLiquid?'unresolved-liquid-density':'unresolved-source-portion');continue;}
  const name=cleanName(category.startsWith('meat_poultry/')?d.replace(/,\s*all grades\b/gi,'').replace(/separable lean only/gi,'lean only').replace(/separable lean and fat/gi,'lean and fat').replace(/trimmed to (0|1\/8)" fat/gi,'$1-inch trim'):d);if(!nameValid(name)||names.has(key(name))){bump(counts,'duplicate-or-unclean-display-name');continue;}
  const item={...identity('food',category+'|'+meaning),name,category,preparation:/\braw\b/i.test(d)&&!/\b(?:cooked|boiled|steamed|roasted|fried)\b/i.test(d)?'raw':/\b(?:cooked|boiled|steamed|roasted)\b/i.test(d)?'cooked':null,variety:null,component:null,fatContent:null,aliases:[],source:{datasetId:r.datasetId,recordId:r.recordId,description:r.description},portion};
  const [f,s]=category.split('/');if(!taxonomy.families[f]?.includes(s))throw Error('Unregistered expansion taxonomy '+category);
  reserve(registry,item,'food');items.push(item);used.add(sourceKey(r.datasetId,r.recordId));meanings.add(meaning);if(ndb)ndbs.add(ndb);names.add(key(name));bump(counts,'selected');
 }
 return {items,counts};
}

const recipePatterns=[
 ['recipes/eggs',/^(?:egg(?:s)?|huevos rancheros|quiche|frittata|omelet|omelette)\b/i,/\b(?:baked|fried|scrambled|omelet|omelette|benedict|deviled|salad|casserole|quiche|frittata|creamed|foo yung|rancheros)\b/i],
 ['recipes/poultry',/^(?:chicken|turkey|duck|goose|poultry)\b/i,/\b(?:baked|broiled|roasted|grilled|rotisserie|stewed|braised|fried|steamed|cacciatore|fricassee|with sauce|with gravy|with mushroom|with tomato|with cream|parmesan|parmi[gj]iana|cordon bleu|tenders|nuggets|kebab|satay|teriyaki)\b/i],
 ['recipes/fish_seafood',/^(?:fish|salmon|tuna|cod|shrimp|prawn|crab|lobster|scallop|clam|mussel|oyster|squid|octopus|shellfish|seafood|catfish|tilapia|trout|sardine|mackerel|herring|flounder|halibut|haddock|bass|perch|pompano|snapper|eel|swordfish|whitefish|mahimahi|grouper)\b/i,/\b(?:baked|broiled|roasted|grilled|steamed|fried|braised|stewed|salad|cake|cakes|with sauce|with garlic|with butter|with tomato|teriyaki|curry|ceviche|kung pao|chow mein)\b/i],
 ['recipes/soups_stews',/^(?:soup|stew|chili|gumbo|chowder|bisque|borscht|minestrone|gazpacho|consomm[eé]|guisada|sinigang|tinola|nilaga|sambar|pho)\b/i,/./],
 ['recipes/salads',/\b(?:salad|coleslaw|tabbouleh|fattoush|pico de gallo)\b/i,/./],
 ['recipes/legumes',/^(?:beans?|lentils?|chickpeas?|peas?|dal|dahl|dhal|hummus|falafel|refried beans?|tofu|tempeh|black beans?|white beans?|pinto beans?|red beans?|kidney beans?|soybeans?)\b/i,/\b(?:cooked|from dried|from canned|fried|baked|stewed|with |curry|salad|dal|dahl|dhal|hummus|falafel|refried|roasted|tofu)\b/i],
 ['recipes/breads_breakfast',/^(?:pancakes?|waffles?|french toast|crepes?|crêpes?|scones?|biscuits?|cornbread|muffins?|popover|hush puppy|johnnycake|spoonbread|focaccia|bruschetta|garlic bread|brioche|challah|corn pone|oatmeal|grits|porridge|cream of wheat|cream of rice|granola)\b/i,/./],
 ['recipes/grains',/^(?:rice|yellow rice|fried rice|pasta|noodles?|spaghetti|macaroni|couscous|quinoa|bulgur|barley|buckwheat|millet|polenta|cornmeal|risotto|gnocchi|ravioli|tortellini|lasagna|pilaf|congee)\b/i,/\b(?:cooked|fried|baked|with |pilaf|risotto|gnocchi|ravioli|tortellini|lasagna|congee|polenta|no added fat)\b/i],
 ['recipes/vegetables',/^(?:potatoes?|sweet potatoes?|carrots?|beets?|broccoli|cauliflower|cabbage|collards?|chard|spinach|kale|squash|pumpkins?|tomatoes?|green beans?|peas?|asparagus|artichokes?|eggplant|okra|corn|mushrooms?|onions?|peppers?|zucchini|turnips?|brussels sprouts|mixed vegetables|vegetables?|plantain|cassava|yam)\b/i,/\b(?:baked|boiled|roasted|grilled|steamed|mashed|fried|sauteed|sautéed|cooked with|made with|scalloped|au gratin|creamed|stuffed|casserole|curry|salad|no added fat)\b/i],
 ['recipes/regional_dishes',/^(?:beef|steak|pork|ham|lamb|mutton|veal|goat|venison|meatballs?|meatloaf|sausage|liver|tripe|tongue|rabbit|bison)\b/i,/\b(?:curry|stroganoff|teriyaki|stew|guisada|burgundy|with gravy|with sauce|with tomato|with mushroom|with cream|with soy|sweet and sour|scallopini|marsala|parmi[gj]iana|cordon bleu|barbecue|baked|grilled|braised|roasted|broiled|fried|pot roast|carnitas|meatloaf|meatballs|tartare)\b/i],
 ['recipes/regional_dishes',/\b(?:taco|tacos|burrito|burritos|enchilada|enchiladas|tamale|tamales|quesadilla|quesadillas|nachos|gordita|chimichanga|tostada|chilaquiles|fajita|fajitas|pozole|menudo|empanada|empanadas|pastel|pasteles|arepa|arepas|pupusa|pupusas|ceviche|paella|jambalaya|risotto|pizza|calzone|lasagna|ravioli|gnocchi|pierogi|stroganoff|kebab|kabob|kofta|shawarma|falafel|hummus|tabbouleh|biryani|samosa|dosa|idli|uttapam|pakora|paratha|chapati|roti|naan|korma|tikka|vindaloo|tandoori|curry|dal|sambar|bibimbap|bulgogi|kimchi|sushi|sashimi|tempura|teriyaki|ramen|udon|soba|wonton|dumpling|dumplings|pot sticker|egg roll|spring roll|chow mein|chop suey|fried rice|lo mein|pad thai|satay|adobo|pancit|lumpia|congee|pho|fufu|injera|moussaka|dolma|stuffed cabbage|stuffed pepper|stuffed peppers|goulash|schnitzel|pot pie|shepherd.s pie|casserole|sandwich|wrap|burger|hot dog|sloppy joe|meat pie|quiche)\b/i,/./],
 ['recipes/breads_breakfast',/^(?:cake|cheesecake|cookie|brownie|pie|tart|pastry|pudding|flan|custard|doughnut|donut|ice cream cake|bread pudding|rice pudding|fruit crisp|fruit cobbler|fruit crumble|churro|churros|baklava|halva|tiramisu|gelatin dessert|mousse|parfait)\b/i,/./]
];
export function recipeExpansion(rows,baselineFoods,baselineRecipes,recipeSelection,registry,ingredientRows){
 const used=new Set(recipeSelection.items.map(x=>x.source.recordId));
 const names=new Set([...baselineFoods,...baselineRecipes].flatMap(f=>[key(f.name),key(f.source.description),...(f.aliases??[]).map(key)]));
 const groups=new Map();for(const i of ingredientRows){const list=groups.get(String(i.foodCode))??[];list.push(i);groups.set(String(i.foodCode),list);}
 const items=[],counts={};
 for(const r of rows.filter(r=>r.datasetId==='usda-fndds-2021-2023').sort((a,b)=>Number(a.recordId)-Number(b.recordId))){
  if(used.has(r.recordId)){bump(counts,'existing');continue;}
  const d=strip(r.description),match=recipePatterns.find(([_,a,b])=>a.test(d)&&b.test(d));
  if(!match||invalid.test(d)||clutter.test(d)||brandNoise.test(d)||/\b(?:raw|unprepared|dry mix|batter or dough|from restaurant|fat type|other than|type of|and\/or|cooking spray|animal fat or meat drippings|frozen,|from frozen|frozen$|school|from fast food)\b/i.test(d)&&!/\bfrom raw\b/i.test(d)||/\b(?:no filling|plain, dry|uncooked|not cooked)\b/i.test(d)){bump(counts,'outside-reviewed-preparations-or-ambiguous');continue;}
  if(!r.foodCode||String(r.foodCode).startsWith('9999')||r.missingCore.length){bump(counts,'source-or-core-blocked');continue;}
  const raw=groups.get(String(r.foodCode))??[];
  if(!raw.length||!raw.some(i=>positive(i.grams))||raw.some(i=>!Number.isFinite(i.grams)||i.grams<0||key(i.description)!==key(r.description))){bump(counts,'ingredient-model-unresolved');continue;}
  const yieldValues=new Set(raw.map(i=>i.moistureChange));const moisture=[...yieldValues][0];
  if(yieldValues.size!==1||!Number.isFinite(moisture)||moisture<=-100){bump(counts,'finished-model-mass-unresolved');continue;}
  const p=massPortion(r,true);if(!p||!p.description||/not specified|quantity not|amount not|dry, yields/i.test(p.description)){bump(counts,'portion-unresolved');continue;}
  const name=cleanName(d),nk=key(name);
  if(!nameValid(name)||names.has(nk)||names.has(key(d))){bump(counts,'duplicate-or-unclean-display-name');continue;}
  const item={...identity('recipe',match[0]+'|'+key(d)),category:match[0],source:{datasetId:r.datasetId,recordId:r.recordId},portion:{sourcePortionId:p.sourcePortionId,expectedGrams:p.gramWeight},name,aliases:[]};
  reserve(registry,item,'recipe');items.push(item);names.add(nk);names.add(key(d));used.add(r.recordId);bump(counts,'selected');
 }
 return {items,counts};
}
const commercialFamilies={
 'cheerios cereal':['Cheerios','grains_staples/oats'],'quaker oats':['Quaker','grains_staples/oats'],'barilla pasta':['Barilla','grains_staples/wheat'],'heinz ketchup':['Heinz','condiments/sauces'],'kikkoman soy sauce':['Kikkoman','condiments/sauces'],'nutella hazelnut spread':['Nutella','nuts_seeds/products'],'fage yogurt':['Fage','dairy_alternatives/yogurt'],'chobani yogurt':['Chobani','dairy_alternatives/yogurt'],'oatly oat drink':['Oatly','dairy_alternatives/plant_alternatives'],'alpro plant drink':['Alpro','dairy_alternatives/plant_alternatives'],'almarai milk or yogurt':['Almarai','dairy_alternatives/milk'],'lurpak butter':['Lurpak','oils_fats/animal'],'yakult cultured drink':['Yakult','dairy_alternatives/yogurt'],'indomie noodles':['Indomie','grains_staples/wheat'],'lucky me noodles':['Lucky Me','grains_staples/wheat'],'maggi noodles':['Maggi','grains_staples/wheat'],'mama sita sauce':["Mama Sita",'condiments/sauces'],'san remo pasta':['San Remo','grains_staples/wheat'],'skippy peanut butter':['Skippy','nuts_seeds/products'],'kraft cheese':['Kraft','dairy_alternatives/cheese'],'del monte canned fruit':['Del Monte','fruits/other'],'dole canned pineapple':['Dole','fruits/tropical'],'bumble bee tuna':['Bumble Bee','fish_seafood/marine'],'starkist tuna':['StarKist','fish_seafood/marine'],'coca cola soft drink':['Coca Cola','beverages/other'],'pepsi soft drink':['Pepsi','beverages/other'],'red bull energy drink':['Red Bull','beverages/other'],
"kellogg breakfast cereal":["Kellogg","grains_staples/oats"],
"post breakfast cereal":["Post","grains_staples/oats"],
"nestle breakfast cereal":["Nestle","grains_staples/oats"],
"nature valley snack bar":["Nature Valley","grains_staples/oats"],
"kind snack bar":["Kind","nuts_seeds/products"],
"clif snack bar":["Clif","grains_staples/oats"],
"oikos yogurt":["Oikos","dairy_alternatives/yogurt"],
"dannon yogurt":["Dannon","dairy_alternatives/yogurt"],
"yoplait yogurt":["Yoplait","dairy_alternatives/yogurt"],
"stonyfield yogurt":["Stonyfield","dairy_alternatives/yogurt"],
"siggis yogurt":["Siggi","dairy_alternatives/yogurt"],
"philadelphia cheese":["Philadelphia","dairy_alternatives/cheese"],
"babybel cheese":["Babybel","dairy_alternatives/cheese"],
"sargento cheese":["Sargento","dairy_alternatives/cheese"],
"laughing cow cheese":["Laughing Cow","dairy_alternatives/cheese"],
"land o lakes butter":["Land O Lakes","oils_fats/animal"],
"jif peanut butter":["Jif","nuts_seeds/products"],
"smuckers jam":["Smucker","sweeteners/other"],
"bonne maman preserves":["Bonne Maman","sweeteners/other"],
"hellmanns mayonnaise":["Hellmann","condiments/sauces"],
"lee kum kee sauce":["Lee Kum Kee","condiments/sauces"],
"la choy sauce":["La Choy","condiments/sauces"],
"tabasco sauce":["Tabasco","condiments/sauces"],
"sriracha sauce":["Huy Fong","condiments/sauces"],
"old el paso pantry":["Old El Paso","grains_staples/bread"],
"mission tortilla":["Mission","grains_staples/bread"],
"la banderita tortilla":["La Banderita","grains_staples/bread"],
"tilda rice":["Tilda","grains_staples/rice"],
"lundberg rice":["Lundberg","grains_staples/rice"],
"mahatma rice":["Mahatma","grains_staples/rice"],
"bobs red mill grains":["Bob's Red Mill","grains_staples/other"],
"de cecco pasta":["De Cecco","grains_staples/wheat"],
"ronzoni pasta":["Ronzoni","grains_staples/wheat"],
"maruchan noodles":["Maruchan","grains_staples/wheat"],
"nissin noodles":["Nissin","grains_staples/wheat"],
"nongshim noodles":["Nongshim","grains_staples/wheat"],
"samyang noodles":["Samyang","grains_staples/wheat"],
"bush beans":["Bush","legumes/beans"],
"goya beans":["Goya","legumes/beans"],
"eden beans":["Eden","legumes/beans"],
"sabra hummus":["Sabra","legumes/chickpeas"],
"house foods tofu":["House Foods","legumes/soy"],
"nasoya tofu":["Nasoya","legumes/soy"],
"green giant vegetables":["Green Giant","vegetables/other"],
"birds eye vegetables":["Birds Eye","vegetables/other"],
"century tuna":["Century","fish_seafood/marine"],
"wild planet fish":["Wild Planet","fish_seafood/marine"],
"chicken of the sea tuna":["Chicken of the Sea","fish_seafood/marine"],
"king oscar sardines":["King Oscar","fish_seafood/marine"],
"ritz crackers":["Ritz","grains_staples/bread"],
"triscuit crackers":["Triscuit","grains_staples/bread"],
"wasa crispbread":["Wasa","grains_staples/bread"],
"ryvita crispbread":["Ryvita","grains_staples/bread"],
"oreo cookies":["Oreo","other_products/other"],
"lotus biscoff":["Lotus","other_products/other"],
"lindt chocolate":["Lindt","other_products/other"],
"cadbury chocolate":["Cadbury","other_products/other"],
"hershey chocolate":["Hershey","other_products/other"],
"ghirardelli chocolate":["Ghirardelli","other_products/other"]
};
export function commercialExpansion(staging,selection,registry){
 const rows=JSON.parse(readFileSync(resolve(staging,'evidence/branded-review/branded-candidate-inventory.json'),'utf8'));
 const byId=new Map(rows.map(r=>[String(r.fdcId),r]));
 const used=new Set(selection.items.map(x=>x.recordId)),keys=new Set(),names=new Set(selection.items.map(x=>key(x.name)));
 const productKey=(brand,market,desc)=>key(brand)+'|'+market+'|'+key(desc).replace(/\b(?:family size|family sz|value pack|multipack|pack of \d+|\d+ oz|\d+ g|\d+ lb|pouch|packaging)\b/g,'').replace(/\s+/g,' ').trim();
 for(const x of selection.items){const r=byId.get(x.recordId);if(r)keys.add(productKey(x.brand,x.market,r.description));}
 const items=[],counts={};
 for(const r of [...rows].sort((a,b)=>(Date.parse(b.publicationDate)||0)-(Date.parse(a.publicationDate)||0)||a.fdcId-b.fdcId)){
  const rid=String(r.fdcId);
  if(used.has(rid)){bump(counts,'existing');continue;}
  if(r.status!=='structural-gates-pass-semantic-review-required'||r.reviewReasons.length||r.sourceGtinRecordCount!==1||!r.marketCountry||!r.ingredients||!r.brandedFoodCategory){bump(counts,'source-eligibility-or-label-blocked');continue;}
  const family=r.targetFamilies?.map(k=>commercialFamilies[k]).find(Boolean);if(!family){bump(counts,'outside-reviewed-product-family');continue;}
  const [brand,baseCategory]=family,d=strip(r.description),brandText=key([r.brandName||r.brandOwner,d].filter(Boolean).join(' '));
  const category=baseCategory==='grains_staples/bread'&&/\b(?:seasoning|salsa)\b/i.test(d)?(/\bseasoning\b/i.test(d)?'herbs_spices/blends':'condiments/sauces'):baseCategory==='legumes/beans'&&/\b(?:chickpeas?|garbanzo)\b/i.test(d)?'legumes/chickpeas':baseCategory==='legumes/beans'&&/\blentils?\b/i.test(d)?'legumes/lentils':baseCategory;
  if(!(' '+brandText+' ').includes(' '+key(brand)+' ')||!d||/\b(?:gmi?lls|whl|grn|crn|strwbry|rte|assorted|variety pack|sample|display|club pack|family sz|food service|foodservice|not for retail|discontinued)\b/i.test(d)||/\b(?:beverage|drink|liquid|milk|juice)\b/i.test(d)&&!/\b(?:powder|dry|mix|milk chocolate)\b/i.test(d)){bump(counts,'unclear-name-brand-or-liquid-form');continue;}
  // Source labels identify actual product and flavor, not merely a category.
  const clean=title(d.replace(/\s*,\s*/g,' ').replace(/\b(?:\d+(?:\.\d+)?\s*(?:oz|ounce|g|gram|lb|pound)s?|family size|value pack|multipack)\b/gi,'').replace(/\s+/g,' ').trim());
  const name=key(clean).includes(key(brand))?clean:brand+' '+clean;
  const k=productKey(brand,r.marketCountry,d);
  if(!nameValid(name)||keys.has(k)||names.has(key(name))||key(clean)===key(brand)){bump(counts,'duplicate-packaging-or-unclear-name');continue;}
  const item={...identity('food','commercial|'+k+'|'+r.normalizedGtin),recordId:rid,brand,category,name,market:r.marketCountry};
  reserve(registry,item,'food');items.push(item);keys.add(k);names.add(key(name));used.add(rid);bump(counts,'selected');
 }
 return {items,counts};
}

// Each row is an authored food/recipe + compatible side, never a Cartesian product.
// Masses are explicitly curator-selected edible grams for a representative meal.
export function mealExpansion(selection,foods,recipes,registry){
 const f=n=>'fm_food_'+String(n).padStart(6,'0'),r=n=>'fm_recipe_'+String(n).padStart(6,'0');
 const rows=[
 ['breakfast','Boiled Egg with Apple and Greek Yogurt',[[r(1),100],[f(5),182],[f(62),170]]],
 ['breakfast','Cheese Omelet with Tomato and Cucumber',[[r(10),135],[f(43),123],[f(41),104]]],
 ['breakfast','Oatmeal with Pear and Walnuts',[[r(63),240],[f(23),90],[f(83),14]]],
 ['breakfast','Oatmeal with Peach and Almonds',[[r(63),240],[f(24),150],[f(3),14]]],
 ['breakfast','Milk Oatmeal with Mango and Cashews',[[r(64),240],[f(11),100],[f(84),14]]],
 ['breakfast','Fried Egg with Avocado and Tomato',[[r(3),110],[f(15),75],[f(43),123]]],
 ['breakfast','Cottage Cheese with Banana and Walnuts',[[f(66),150],[f(1),118],[f(83),14]]],
 ['snacks','Greek Yogurt with Peach and Cashews',[[f(62),170],[f(24),150],[f(84),14]]],
 ['snacks','Greek Yogurt with Kiwi and Almonds',[[f(62),170],[f(14),69],[f(3),14]]],
 ['snacks','Greek Yogurt with Papaya and Walnuts',[[f(62),170],[f(12),145],[f(83),14]]],
 ['snacks','Cottage Cheese with Blueberries and Almonds',[[f(66),150],[f(17),74],[f(3),14]]],
 ['snacks','Cottage Cheese with Pineapple and Cashews',[[f(66),150],[f(13),83],[f(84),14]]],
 ['snacks','Apple, Almonds and Feta',[[f(5),182],[f(3),28],[f(65),28]]],
 ['snacks','Pear, Walnuts and Feta',[[f(23),178],[f(83),28],[f(65),28]]],
 ['snacks','Orange and Cashew Snack',[[f(6),131],[f(84),28]]],
 ['snacks','Banana and Walnut Snack',[[f(1),118],[f(83),28]]],
 ['snacks','Pineapple and Cottage Cheese',[[f(13),165],[f(66),150]]],
 ['snacks','Cucumber, Tomato and Hummus',[[f(41),104],[f(43),123],[r(111),60]]],
 ['snacks','Carrot and Falafel Snack',[[f(28),61],[r(113),60]]],
 ['snacks','Samosa with Cucumber and Yogurt',[[r(228),100],[f(41),104],[f(61),100]]],
 ['snacks','Empanada with Tomato and Avocado',[[r(223),100],[f(43),123],[f(15),75]]],
 ['grain_plates','Grilled Chicken Breast with Couscous and Tomato',[[r(22),150],[r(77),157],[f(43),123]]],
 ['grain_plates','Grilled Chicken Breast with Wild Rice and Cucumber',[[r(22),150],[r(75),164],[f(41),104]]],
 ['grain_plates','Roasted Turkey with Brown Rice and Tomato',[[r(31),150],[r(73),195],[f(43),123]]],
 ['grain_plates','Roasted Turkey with Couscous and Cucumber',[[r(31),150],[r(77),157],[f(41),104]]],
 ['grain_plates','Grilled Cod with Brown Rice and Avocado',[[r(40),150],[r(73),195],[f(15),75]]],
 ['grain_plates','Grilled Catfish with White Rice and Tomato',[[r(38),150],[r(70),158],[f(43),123]]],
 ['grain_plates','Grilled Cod with Lentils and Cucumber',[[r(40),150],[r(105),150],[f(41),104]]],
 ['grain_plates','Cooked Lentils with Couscous and Tomato',[[r(105),150],[r(77),157],[f(43),123]]],
 ['grain_plates','Rice Pilaf with Grilled Chicken and Avocado',[[r(78),180],[r(22),150],[f(15),75]]],
 ['soups_stews','Lentil Soup with Boiled Egg and Tomato',[[r(126),245],[r(1),50],[f(43),123]]],
 ['soups_stews','Tomato Soup with Feta and Cucumber',[[r(131),245],[f(65),28],[f(41),104]]],
 ['soups_stews','Beef Stew with Brown Rice and Cucumber',[[r(120),245],[r(73),195],[f(41),104]]],
 ['soups_stews','Lamb Stew with Couscous and Tomato',[[r(121),245],[r(77),157],[f(43),123]]],
 ['soups_stews','Pork Stew with White Rice and Cucumber',[[r(119),245],[r(70),158],[f(41),104]]],
 ['soups_stews','Fish Stew with Couscous and Tomato',[[r(118),245],[r(77),157],[f(43),123]]],
 ['salad_plates','Tuna Pasta Salad with Tomato and Orange',[[r(161),200],[f(43),123],[f(6),131]]],
 ['salad_plates','Chicken Pasta Salad with Avocado',[[r(162),200],[f(15),75]]],
 ['salad_plates','German Potato Salad with Boiled Egg and Cucumber',[[r(163),180],[r(1),100],[f(41),104]]],
 ['salad_plates','Egg Salad with Tomato and Cucumber',[[r(16),150],[f(43),123],[f(41),104]]],
 ['salad_plates','Shrimp Salad with Avocado and Mango',[[r(156),180],[f(15),75],[f(11),83]]],
 ['salad_plates','Tabbouleh with Grilled Chicken and Cucumber',[[r(167),150],[r(22),150],[f(41),104]]],
 ['south_asian','Chicken Curry with Brown Rice and Cucumber',[[r(171),200],[r(73),195],[f(41),104]]],
 ['south_asian','Fish Curry with White Rice and Tomato',[[r(172),200],[r(70),158],[f(43),123]]],
 ['south_asian','Beef Curry with Brown Rice and Yogurt',[[r(169),200],[r(73),195],[f(61),100]]],
 ['south_asian','Vegetable Curry with Dal and White Rice',[[r(262),180],[r(108),150],[r(70),158]]],
 ['south_asian','Sambar with Cooked Brown Rice and Yogurt',[[r(110),200],[r(73),195],[f(61),100]]],
 ['south_asian','Vegetable Biryani with Boiled Egg and Cucumber',[[r(255),250],[r(1),50],[f(41),104]]],
 ['south_asian','Meat Biryani with Tomato and Yogurt',[[r(175),250],[f(43),123],[f(61),100]]],
 ['south_asian','Dosa with Sambar and Yogurt',[[r(256),150],[r(110),180],[f(61),100]]],
 ['east_southeast_asian','Chicken Teriyaki with Brown Rice and Cucumber',[[r(170),180],[r(73),195],[f(41),104]]],
 ['east_southeast_asian','Shrimp Teriyaki with White Rice and Tomato',[[r(173),180],[r(70),158],[f(43),123]]],
 ['east_southeast_asian','Steak Teriyaki with Brown Rice and Kimchi',[[r(168),180],[r(73),195],[r(263),50]]],
 ['east_southeast_asian','Chicken Pad Thai with Cucumber and Orange',[[r(235),250],[f(41),104],[f(6),131]]],
 ['east_southeast_asian','Seafood Pad Thai with Mango',[[r(236),250],[f(11),100]]],
 ['east_southeast_asian','Meatless Pad Thai with Boiled Egg and Cucumber',[[r(234),250],[r(1),50],[f(41),104]]],
 ['east_southeast_asian','Adobo with Noodles and Cucumber',[[r(238),250],[f(41),104]]],
 ['east_southeast_asian','Adobo with Rice and Tomato',[[r(241),250],[f(43),123]]],
 ['east_southeast_asian','Shrimp Fried Rice with Cucumber and Boiled Egg',[[r(240),250],[f(41),104],[r(1),50]]],
 ['east_southeast_asian','Bibimbap with Kimchi and Miso Soup',[[r(239),250],[r(263),50],[r(185),180]]],
 ['east_southeast_asian','Beef Ramen with Kimchi and Boiled Egg',[[r(257),300],[r(263),50],[r(1),50]]],
 ['east_southeast_asian','Chicken Ramen with Cucumber and Egg',[[r(258),300],[f(41),104],[r(1),50]]],
 ['east_southeast_asian','Vegetarian Ramen with Kimchi and Egg',[[r(260),300],[r(263),50],[r(1),50]]],
 ['east_southeast_asian','Steamed Dumplings with Miso Soup and Cucumber',[[r(221),150],[r(185),180],[f(41),104]]],
 ['east_southeast_asian','Salmon Sushi Roll with Miso Soup and Cucumber',[[r(245),150],[r(185),180],[f(41),104]]],
 ['east_southeast_asian','Tuna Sushi Roll with Miso Soup and Kimchi',[[r(247),150],[r(185),180],[r(263),50]]],
 ['east_southeast_asian','Kung Pao Shrimp with Brown Rice and Cucumber',[[r(267),180],[r(73),195],[f(41),104]]],
 ['east_southeast_asian','Shrimp Chow Mein with Cucumber and Mango',[[r(268),250],[f(41),104],[f(11),83]]],
 ['middle_eastern_mediterranean','Falafel with Tabbouleh and Tomato',[[r(113),100],[r(167),150],[f(43),123]]],
 ['middle_eastern_mediterranean','Falafel with Couscous and Cucumber',[[r(113),100],[r(77),157],[f(41),104]]],
 ['middle_eastern_mediterranean','Lentil Soup with Tabbouleh and Yogurt',[[r(126),245],[r(167),150],[f(61),100]]],
 ['middle_eastern_mediterranean','Grilled Chicken with Tabbouleh and Feta',[[r(22),150],[r(167),150],[f(65),28]]],
 ['middle_eastern_mediterranean','Seafood Paella with Cucumber and Orange',[[r(178),250],[f(41),104],[f(6),131]]],
 ['middle_eastern_mediterranean','Lasagna with Spinach and Tomato',[[r(230),250],[f(43),123]]],
 ['african_latin_american','Fufu with Chicken Stew and Tomato',[[r(261),180],[r(122),200],[f(43),123]]],
 ['african_latin_american','Fufu with Fish Stew and Cucumber',[[r(261),180],[r(118),200],[f(41),104]]],
 ['african_latin_american','Beef Taco with Avocado and Tomato',[[r(187),160],[f(15),75],[f(43),123]]],
 ['african_latin_american','Chicken Taco with Cucumber and Mango',[[r(189),160],[f(41),104],[f(11),83]]],
 ['african_latin_american','Pork Enchilada with Brown Rice and Tomato',[[r(203),180],[r(73),158],[f(43),123]]],
 ['african_latin_american','Chicken Enchilada with Cooked Lentils and Avocado',[[r(204),180],[r(105),120],[f(15),75]]],
 ['african_latin_american','Chicken Tamale with Tomato and Avocado',[[r(208),150],[f(43),123],[f(15),75]]],
 ['african_latin_american','Meatless Tamale with Lentils and Cucumber',[[r(209),150],[r(105),120],[f(41),104]]],
 ['african_latin_american','Cheese Quesadilla with Tomato and Avocado',[[r(210),160],[f(43),123],[f(15),75]]],
 ['african_latin_american','Chicken Quesadilla with Cucumber and Orange',[[r(212),160],[f(41),104],[f(6),131]]],
 ['african_latin_american','Ceviche with Rice and Avocado',[[r(174),180],[r(70),158],[f(15),75]]],
 ['african_latin_american','Jambalaya with Cucumber and Orange',[[r(179),250],[f(41),104],[f(6),131]]],
 ['african_latin_american','Shrimp Gumbo with Brown Rice and Tomato',[[r(184),220],[r(73),158],[f(43),123]]],
 ];
 const allowed=new Map([...foods,...recipes].map(x=>[x.id,x]));
 const signatures=new Set(selection.items.map(m=>m.components.map(c=>c.id).sort().join('|'))),names=new Set(selection.items.map(m=>key(m.name)));
 const items=[],counts={};
 for(const [category,name,parts] of rows){
  const signature=parts.map(p=>p[0]).sort().join('|');
  if(names.has(key(name))||signatures.has(signature)){bump(counts,'existing-constituents');continue;}
  if(parts.some(([id,grams])=>!allowed.has(id)||!positive(grams)))throw Error('Authored meal missing source '+name);
  const item={...identity('meal',key(name)),category:'meals/'+category,name,aliases:[],components:parts.map(([id,amount])=>({id,amount,unit:'g'}))};
  reserve(registry,item,'meal');items.push(item);names.add(key(name));signatures.add(signature);bump(counts,'selected');
 }
 return {items,counts};
}
