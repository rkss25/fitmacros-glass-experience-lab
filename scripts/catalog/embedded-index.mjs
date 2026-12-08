import {discoveryKey} from './discovery-query.mjs';
import {deletionKeys} from './runtime-query.mjs';
// Same discovery tokenization used by the verified v5 overlay compiler.
export function buildEmbeddedIndex(entries){
 const posts=new Map(),vocab=new Set(),deletions=new Map();
 for(const [i,r] of entries.entries()){
  const fields=[r.name+' '+r.family,r.aliases.join(' '),r.attributes,r.related.join(' '),r.ingredients.flatMap(x=>x.terms).join(' ')].map(discoveryKey);
  fields[2]+=' '+Object.keys(r.priority).join(' ');
  for(const term of new Set(fields.join(' ').split(' ').filter(Boolean))){if(!posts.has(term))posts.set(term,[]);posts.get(term).push(i);}
  for(const term of discoveryKey([r.name,r.family,...r.aliases,r.attributes,...r.related].join(' ')).split(' ').filter(Boolean))vocab.add(term);
 }
 for(const term of [...vocab].sort())for(const signature of deletionKeys(term)){if(!deletions.has(signature))deletions.set(signature,[]);deletions.get(signature).push(term);}
 const ordered=m=>[...m].sort(([a],[b])=>a<b?-1:a>b?1:0);
 return {postings:ordered(posts),deletions:ordered(deletions)};
}
