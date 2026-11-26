import {readdirSync,readFileSync} from 'node:fs';
import {searchRequest} from './runtime-query.mjs';
const dir='catalog/curation';
let count=0;
for(const file of readdirSync(dir).filter(n=>/^(foods|recipes|meals)-.*\.json$/.test(n)).sort()){
 const batch=JSON.parse(readFileSync(dir+'/'+file,'utf8'));
 for(const item of batch.items)for(const alias of item.aliases){
  try{searchRequest(alias,{limit:100});count++;}catch(e){throw Error(file+' '+item.id+' '+JSON.stringify(alias)+': '+e.message);}
 }
}
console.log('PASS '+count+' authored aliases fit the bounded runtime query contract');
