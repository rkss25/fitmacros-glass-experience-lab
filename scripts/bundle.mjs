import {readFile,writeFile} from 'node:fs/promises';
import {resolve,relative,dirname,join,sep} from 'node:path';
const root=process.cwd(),modules=new Map();
function pathKey(file){return relative(root,file).split(sep).join('/')}
async function visit(file){if(modules.has(file))return;let code=await readFile(file,'utf8');let deps=[];let exports=[];
 code=code.replace(/^import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"];?/gm,(_,names,dep)=>{deps.push(resolve(dirname(file),dep));return `const {${names}}=__require('${dep}');`});
 code=code.replace(/^export\s*\{([^}]+)\};?/gm,(_,names)=>{exports.push(...names.split(',').map(x=>x.trim()));return ''});
 code=code.replace(/\bexport\s+(?=(?:async\s+)?function\s+|const\s+|let\s+|class\s+)/g,'EXPORT_MARK ');
 code=code.replace(/EXPORT_MARK\s+((?:async\s+)?function|const|let|class)\s+(\w+)/g,(_,kind,name)=>{exports.push(name);return `${kind} ${name}`});
 for(const dep of deps)await visit(dep);
 const footer=`\nObject.assign(__exports,{${[...new Set(exports)].join(',')}});`;
 modules.set(file,code+footer);
}
await visit(resolve(root,'src/app.js'));
const script=`/* FitMacros offline-compatible production bundle. Generated from local source. */\n(()=>{\nconst __modules={${[...modules.entries()].map(([file,code])=>`${JSON.stringify(pathKey(file))}:function(__require,__module,__exports){\n${code}\n}`).join(',\n')}},__cache={};\nfunction __path(base,dep){let parts=base.split('/');parts.pop();for(const segment of dep.split('/')){if(segment==='.'||segment==='')continue;if(segment==='..')parts.pop();else parts.push(segment);}return parts.join('/')}\nfunction __load(key){if(__cache[key])return __cache[key].exports;const fn=__modules[key];if(!fn)throw Error('Missing bundled module '+key);const mod={exports:{}};__cache[key]=mod;fn(dep=>__load(__path(key,dep)),mod,mod.exports);return mod.exports;}\n__load('src/app.js');\n})();\n`;
await writeFile('dist/bundle.js',script);console.log(`Bundled ${modules.size} self-contained modules (${Math.round(script.length/1024)} KiB).`);
