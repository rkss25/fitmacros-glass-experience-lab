import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildSearchResults,createFoodSearchIndex,hydrateSearchWindow,searchTabCounts,SEARCH_TABS,SEARCH_PAGE_SIZE} from '../src/domain/searchResults.mjs';
const food=(id,name,subtitle='')=>({id,name,subtitle,calories:100});
test('one query, independent saved membership, complete counts and canonical identities',()=>{
 const foods=Array.from({length:650},(_,i)=>food('f'+i,'Chicken '+i));
 const base=createFoodSearchIndex(foods);let searches=0;
 const index={...base,matches:q=>{searches++;return base.matches(q);}};
 const recent={food:foods[649],loggedEntry:{id:'latest',createdAt:9,grams:123}};
 const fav={food:foods[648]};
 const personal=food('personal','Chicken 1');
 const result=buildSearchResults('Chicken',[personal],[recent],[fav],index);
 assert.equal(searches,1);assert.deepEqual(SEARCH_TABS,['All','Recents','Favorites']);
 assert.deepEqual(searchTabCounts(result),[651,1,1]);
 assert.equal(result.Recents[0].loggedEntry,recent.loggedEntry);
 assert.equal(result.Favorites[0].food,fav.food);
 assert.equal(hydrateSearchWindow(index,result.All,SEARCH_PAGE_SIZE,new Map()).length,SEARCH_PAGE_SIZE);
 assert.equal(result.All.filter(r=>r.hit.name==='Chicken 1').length,2);
 assert.deepEqual(searchTabCounts(buildSearchResults('Chicken',[],[recent],[],index)),[650,1,0]);
});
test('exact preparation dominates frequency; saved-only queries and removal are independent',()=>{
 const raw=food('raw','Egg','raw fried egg ingredient'),fried=food('fried','Fried Egg');
 const recent={food:raw,loggedEntry:{createdAt:50,grams:75}};
 const index=createFoodSearchIndex([raw,fried]);
 const r=buildSearchResults('Fried Egg',[],[recent],[],index,new Map([['raw',1000]]));
 assert.equal(r.All[0].hit.id,'fried');
 const only=food('custom','Unique snack');
 assert.deepEqual(searchTabCounts(buildSearchResults('Unique snack',[],[{food:only}],[],index)),[1,1,0]);
 assert.deepEqual(searchTabCounts(buildSearchResults('Unique snack',[],[],[{food:only}],index)),[1,0,1]);
 assert.deepEqual(searchTabCounts(buildSearchResults('Unique snack',[],[],[],index)),[0,0,0]);
});
test('verified equivalence groups collapse but distinct same-name variants survive',()=>{
 const a={id:'a',name:'Egg',group:'same',rank:[0]},b={id:'b',name:'Egg',group:'same',rank:[1]},c={id:'c',name:'Egg',rank:[2]};
 const index={matches:()=>[a,b,c],matchSaved:()=>[],hydrate:hs=>hs.map(h=>food(h.id,h.name))};
 const r=buildSearchResults('Egg',[],[],[{food:food('b','Egg')}],index);
 assert.deepEqual(searchTabCounts(r),[2,0,1]);
 assert.equal(r.Favorites[0].hit.id,'b');
 assert.equal(r.All[0].hit.id,'b');
});
test('ingredient context excludes recipes and unverified foods before counts and hydration',()=>{
 const egg={id:'egg',name:'Egg',subtitle:'Raw',preparation:'raw',source:'USDA',sourceUrl:'https://example.com',per100:{calories:140,protein:12,carbohydrates:1,total_fat:10},defaultLogAmount:50};
 const dish={...egg,id:'dish',name:'Egg dish',catalogKind:'recipe'};
 const meal={...egg,id:'meal',name:'Egg meal',catalogKind:'meal'};
 const invalid={...egg,id:'invalid',name:'Egg unknown',sourceUrl:''};
 const liquid={...egg,id:'liquid',name:'Egg liquid',measureUnit:'mL',gramsPerMl:undefined};
 const foods=[egg,dish,meal,invalid,liquid],idx=createFoodSearchIndex(foods);
 const recent=foods.map(food=>({food,loggedEntry:{createdAt:1}})),fav=foods.map(food=>({food}));
 const result=buildSearchResults('Egg',foods,recent,fav,idx,new Map(),'ingredient');
 assert.deepEqual(searchTabCounts(result),[1,1,1]);
 assert.deepEqual(searchTabCounts(buildSearchResults('Egg',foods,recent,fav,idx)),[5,5,5]);
 assert.equal(hydrateSearchWindow(idx,result.All,20,new Map())[0].food.id,'egg');
});
test('Plus and Add Ingredient share the virtualized results and QuickSearch owner',()=>{
 const page=readFileSync('src/ui/LoggingModal.tsx','utf8');
 const add=readFileSync('src/ui/AddIngredientSearch.tsx','utf8');
 const shared=readFileSync('src/ui/FoodSearchResults.tsx','utf8');
 for(const source of [page,add]){
  assert.equal((source.match(/<QuickSearch /g)||[]).length,1);
  assert.equal((source.match(/<FoodSearchResults /g)||[]).length,1);
  assert.doesNotMatch(source,/<SegmentedTabs |<FlatList /);
 }
 assert.equal((shared.match(/<SegmentedTabs /g)||[]).length,1);
 assert.match(shared,/items=\{SEARCH_TABS\} counts=\{resultCounts\}/);
 assert.match(shared,/<FlatList ref=\{searchList\}/);
 assert.match(add,/context:'ingredient'/);
 assert.match(add,/context="ingredient"/);
 assert.doesNotMatch(page,/Previously Logged|Top Results|Show More|Show Less|logFoodSearchSections\(/);
});
