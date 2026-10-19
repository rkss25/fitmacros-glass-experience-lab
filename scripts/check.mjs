import {readdir,readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
async function scan(root){for(const ent of await readdir(root,{withFileTypes:true})){const p=join(root,ent.name);if(ent.isDirectory())await scan(p);else if(p.endsWith('.js')||p.endsWith('.mjs')){execFileSync('node',['--check',p],{stdio:'pipe'});const code=await readFile(p,'utf8');if(/firebase\.initializeApp|api\.openai\.com|stripe\.com\/v1|paddle\.com\/api/.test(code))throw Error(`Forbidden live provider invocation: ${p}`);}}}
await scan('src');await scan('scripts');await scan('tests');console.log('Syntax and live-provider isolation checks passed.');
