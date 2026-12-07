import test from 'node:test';
import assert from 'node:assert/strict';
import {personalLibraryPresentation,personalLibraryKindFromSlug,selectPersonalLibraryCategory} from '../../src/ui/personalLibraryCategory';
import type {PersonalLibraryListItem} from '../../src/ui/personalLibraryListing';

const items:PersonalLibraryListItem[]=[
 {id:'p2',kind:'Foods',name:'Banana',subtitle:'',updatedAt:8},
 {id:'p1',kind:'Foods',name:'Apple',subtitle:'',updatedAt:4},
 {id:'p3',kind:'Foods',name:'Apricot',subtitle:'',updatedAt:11},
 {id:'r1',kind:'Recipes',name:'Apple Pie',subtitle:'',updatedAt:12}
];
test('Library category searches within the requested kind and ignores case/edge whitespace',()=>{
 assert.deepEqual(selectPersonalLibraryCategory(items,'Foods','  AP  ','recent').map(x=>x.id),['p3','p1']);
 assert.deepEqual(selectPersonalLibraryCategory(items,'Recipes','app','recent').map(x=>x.id),['r1']);
 assert.deepEqual(selectPersonalLibraryCategory(items,'Meals','app','recent'),[]);
});
test('Library category sorts by recent edits or either name direction without mutating saved data',()=>{
 const original=items.map(x=>x.id);
 assert.deepEqual(selectPersonalLibraryCategory(items,'Foods','','recent').map(x=>x.id),['p3','p2','p1']);
 assert.deepEqual(selectPersonalLibraryCategory(items,'Foods','','name-asc').map(x=>x.id),['p1','p3','p2']);
 assert.deepEqual(selectPersonalLibraryCategory(items,'Foods','','name-desc').map(x=>x.id),['p2','p3','p1']);
 assert.deepEqual(items.map(x=>x.id),original);
});

test('canonical Library labels and new slugs keep legacy category identities and links',()=>{
 assert.deepEqual(Object.values(personalLibraryPresentation).map(item=>item.title),['Ingredients','Dishes','Meals']);
 assert.equal(personalLibraryPresentation.Foods.singular,'Ingredient');
 assert.equal(personalLibraryPresentation.Recipes.singular,'Dish');
 for(const [slug,kind] of [['ingredients','Foods'],['foods','Foods'],['dishes','Recipes'],['recipes','Recipes'],['meals','Meals'],['DISHES','Recipes']] as const)
  assert.equal(personalLibraryKindFromSlug(slug),kind);
 assert.equal(personalLibraryKindFromSlug('unknown'),null);
 assert.equal(personalLibraryKindFromSlug(['ingredients']),null);
 assert.equal(personalLibraryKindFromSlug(undefined),null);
 assert.deepEqual(selectPersonalLibraryCategory(items,personalLibraryKindFromSlug('ingredients')!,'app','recent').map(item=>item.id),['p1']);
 assert.deepEqual(selectPersonalLibraryCategory(items,personalLibraryKindFromSlug('dishes')!,'app','recent').map(item=>item.id),['r1']);
});
