import {readFile,writeFile,mkdir,copyFile,lstat,rm} from 'node:fs/promises';
import {resolve,join,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {content} from './site-content.mjs';
import {validateMedia,readLocalAsset} from './captures.mjs';
import {layout,renderRoute,escapeHtml} from './templates/layout.mjs';
import {foundation} from './templates/foundation.mjs';
import {rankSearch} from './search.mjs';
import {validateFonts} from './fonts.mjs';
const root=fileURLToPath(new URL('.',import.meta.url));
const validPath=p=>typeof p==='string'&&(p==='/'||/^\/[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*$/.test(p));
const nonempty=s=>typeof s==='string'&&s.trim().length>0;
const validDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s??'')&&!Number.isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
function unique(records,key){const map=new Map();for(const r of records){const k=key(r);if(map.has(k))throw new Error('Duplicate record: '+k);map.set(k,r);}return map;}
export function validateModel(model,mode){
 if(!['preview','review','full'].includes(mode))throw new Error('Invalid mode');
 for(const name of ['routes','claims','assets','articles','guides','externalRoutes','redirects'])if(!Array.isArray(model[name]))throw new Error('Missing registry: '+name);
 const routes=unique(model.routes,r=>r.path),claims=unique(model.claims,c=>c.id+':'+c.platform),assets=unique(model.assets,a=>a.id);
 const external=unique(model.externalRoutes,r=>r.path);
 const slots=unique(model.assetSlots??[],a=>a.id);
 for(const slot of slots.values())if(!nonempty(slot.id)||!['mockup','editorial','marketing','decorative'].includes(slot.kind)||!['planned','ready'].includes(slot.status)||!nonempty(slot.section))throw new Error('Invalid asset slot: '+slot.id);
 for(const a of assets.values())if(slots.has(a.id)&&slots.get(a.id).kind!==a.kind)throw new Error('Asset kind mismatch: '+a.id);
 for(const [path] of external)if(!validPath(path)||routes.has(path))throw new Error('Invalid external route: '+path);
 for(const c of claims.values()){
  if(!/^CL-\d{2}$/.test(c.id)||!['ios','android'].includes(c.platform)||!['planned','source-only','verified','unavailable'].includes(c.status)||typeof c.required!=='boolean'||!Array.isArray(c.evidence)||typeof c.allowedCopy!=='string')throw new Error('Invalid claim: '+c.id);
  if(c.status==='source-only'&&!/^[a-f0-9]{40}$/.test(c.revision??''))throw new Error('Source-only claim lacks source revision: '+c.id);
  if(c.status==='verified'&&(!nonempty(c.allowedCopy)||!nonempty(c.revision)||!c.evidence.length||c.evidence.some(e=>!nonempty(e))))throw new Error('Verified claim lacks evidence: '+c.id);
  if(mode==='full'&&c.required&&c.status!=='verified')throw new Error('Mandatory launch claim unresolved: '+c.id+':'+c.platform);
 }
 const ready=new Map([...routes].filter(([,r])=>r.status==='ready'));
 const links=ls=>{for(const l of ls??[])if(!l||!nonempty(l.label)||!(l.external===true?(model.allowedExternalLinks??[]).includes(l.path)&&/^https:\/\/fitmacros\.app\/contact$/.test(l.path)&&mode!=='full':ready.has(l.path)))throw new Error('Dangling, unready or unapproved link: '+l?.path);};
 const titles=new Set(),descriptions=new Set();
 for(const r of routes.values()){
  if(!validPath(r.path)||r.path==='/login'||r.path==='/404'||!['planned','ready'].includes(r.status)||!/^P0[2-7]$/.test(r.phase)||!['home','hub','feature','integration','article','guide','utility'].includes(r.template)||typeof r.indexable!=='boolean'||typeof r.required!=='boolean')throw new Error('Invalid route: '+r.path);
  if(r.status!=='ready'){if(mode!=='preview'&&r.required)throw new Error('Required route unfinished: '+r.path);continue;}
  if(!nonempty(r.title)||!nonempty(r.description)||!Array.isArray(r.sections)||titles.has(r.title)||descriptions.has(r.description))throw new Error('Invalid or duplicate metadata: '+r.path);
  titles.add(r.title);descriptions.add(r.description);
  for(const id of r.claims??[]){const c=claims.get(id);if(!c)throw new Error('Unknown claim: '+id);if(c.status!=='verified'&&!(mode!=='full'&&(r.evidenceStates?.[id]??r.evidenceState)===c.status))throw new Error('Unqualified claim: '+id);}
  for(const id of [...(r.requiredAssets??[]),...(r.heroAsset?[r.heroAsset]:[])])if(!assets.has(id))throw new Error('Required media missing: '+id);
  if(r.articleMeta){const m=r.articleMeta;if(m.publisher!=='fitmacros'||!validDate(m.publishedAt)||!validDate(m.updatedAt)||!Array.isArray(m.sourceReferences)||m.sourceReferences.some(ref=>!nonempty(ref.title)||!nonempty(ref.supports)||!/^https:\/\//.test(ref.url??'')||!nonempty(ref.publisher)||!nonempty(ref.year)))throw new Error('Invalid editorial provenance: '+r.path);}
  for(const s of r.sections){if((s.bullets!==undefined&&(!Array.isArray(s.bullets)||s.bullets.some(x=>!nonempty(x))))||!nonempty(s.heading)||!Array.isArray(s.paragraphs)||s.paragraphs.some(p=>!nonempty(p))||(s.steps!==undefined&&(!Array.isArray(s.steps)||!s.steps.length||s.steps.some(p=>s.style==='reel'?(!nonempty(p?.label)||!nonempty(p?.copy)):!nonempty(p)))))throw new Error('Invalid section: '+r.path);links(s.links);for(const id of s.assets??[])if(!assets.has(id))throw new Error('Unknown asset: '+id);}
 }
 if(mode!=='preview'&&!ready.has('/'))throw new Error('Home not ready');
 if(mode!=='preview'&&[...ready.values()].some(r=>r.editorialMigrationPending))throw new Error('Editorial migration unfinished');
 const makeIndex=(records,kind)=>{
  const prefix=kind==='articles'?'/articles/':'/support/';const index=unique(records,r=>r.slug);
  for(const r of index.values()){
   if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.slug)||!['ready','planned'].includes(r.status)||!routes.has(prefix+r.slug))throw new Error('Invalid index record: '+r.slug);
   if(r.status==='ready'&&(!ready.has(prefix+r.slug)||!nonempty(r.title)||!nonempty(r.category)||!nonempty(r.description??r.excerpt)||(kind==='articles'&&!validDate(r.publishedAt))||(kind==='support'&&(!nonempty(r.platform)||!nonempty(r.version)||!nonempty(r.expectedResult)||!nonempty(r.recovery)||!nonempty(r.proofOwner)||!Array.isArray(r.sourceRefs)||!r.sourceRefs.length||r.sourceRefs.some(x=>!nonempty(x.path)||!(/^[a-f0-9]{40}$/.test(x.revision??'')))))))throw new Error('Invalid ready index record: '+r.slug);
  }
  for(const r of ready.values())if(r.template===(kind==='articles'?'article':'guide')&&index.get(r.path.slice(prefix.length))?.status!=='ready')throw new Error('Missing ready index record: '+r.path);
  return rankSearch([...index.values()],{kind}).map(({slug,title,category,aliases=[],description,excerpt,headings=[],publishedAt})=>({slug,title,category,aliases,description:description??excerpt,headings,...(publishedAt?{publishedAt}:{}),status:'ready'}));
 };
 const indexes={articles:makeIndex(model.articles,'articles'),support:makeIndex(model.guides,'support')};
 const redirects=unique(model.redirects,r=>r.from);
 for(const r of redirects.values())if(!validPath(r.from)||routes.has(r.from)||external.has(r.from)||!ready.has(r.to)||r.status!==301||r.approved!==true)throw new Error('Invalid redirect: '+r.from);
 const publicMode=mode==='full'&&model.release?.publicApproved===true;
 if(publicMode&&(model.release.origin!=='https://fitmacros.app'||!nonempty(model.release.approvalEvidence)))throw new Error('Public origin/approval missing');
 return {ready,assets,indexes,publicMode,redirects:[...redirects.values()]};
}
export async function buildSite({model=content,mode='full',destination,sourceRoot=root}){
 if(!destination)throw new Error('Output directory required');const out=resolve(destination);
 try{await lstat(out);throw new Error('Output directory already exists: '+out);}catch(e){if(e.code!=='ENOENT')throw e;}
 const {ready,assets,indexes,publicMode,redirects}=validateModel(model,mode);
 const media=await validateMedia([...assets.values()],file=>readLocalAsset(sourceRoot,file),{requireDecode:mode!=='preview'});
 // Read all source files before reserving the output directory. Never delete an existing destination.
 const font=await validateFonts(model.fonts??[],model.requiredFontFamilies??[],sourceRoot,mode);
 const css=await readFile(join(sourceRoot,'site.css'),'utf8');const search=await readFile(join(sourceRoot,'search.mjs'));
 const client=await readFile(join(root,'site.mjs'));const interactions=await readFile(join(root,'interaction.mjs'));
 const files=new Map([['site.css',css+'\n'+font.css],['search.mjs',search],['site.mjs',client],['interaction.mjs',interactions],...font.files]);
 const add=(file,data)=>{if(files.has(file))throw new Error('Output collision: '+file);files.set(file,data);};
 const seo=r=>publicMode?{robots:r.indexable?'index, follow':'noindex, follow',canonical:model.release.origin+r.path}:{};
 for(const r of ready.values()){
  const file=r.path==='/'?'index.html':r.path.slice(1)+'/index.html';
  add(file,layout({title:r.title,description:r.description,body:renderRoute(r,media,model.claims,model,ready),ready,current:r.path,preview:mode==='preview',...seo(r)}));
 }
 if(mode==='preview'&&!ready.has('/'))add('index.html',layout({title:'Foundation sample — local only',description:'Local development token sample, not a complete website.',body:foundation}));
 add('404.html',layout({title:'Page not found',description:'This page is not available.',body:'<section class="rail section"><p class="eyebrow">404</p><h1>Page not found</h1><p>Return to the website to find what you need.</p><a class="text-link" href="/">Back to Home</a>'+ (ready.has('/support')?'<a class="text-link" href="/support">Support Center</a>':'') +'</section>',ready,current:'/404',preview:mode==='preview'}));
 for(const a of media.values()){add(a.file,a.bytes);for(const variant of a.variants)add(variant.file,variant.bytes);}
 for(const [kind,records] of Object.entries(indexes))add(`indexes/${kind}.json`,JSON.stringify(records));
 add('route-manifest.json',JSON.stringify([...ready.values()].map(r=>({path:r.path,template:r.template,indexable:publicMode&&r.indexable}))));
 add('asset-manifest.json',JSON.stringify([...media.values()].map(({id,file,width,height,alt,hash,variants})=>({id,file,width,height,alt,hash,variants:variants.map(({file,width,height,hash})=>({file,width,height,hash}))}))));
 add('redirect-manifest.json',JSON.stringify(publicMode?redirects:[]));
 add('robots.txt',publicMode?'User-agent: *\nAllow: /\nSitemap: '+model.release.origin+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n');
 if(publicMode)add('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...ready.values()].filter(r=>r.indexable).map(r=>'<url><loc>'+escapeHtml(model.release.origin+r.path)+'</loc></url>').join('')+'</urlset>');
 await mkdir(out); // fails atomically if another process created it after lstat
 try{for(const [file,data] of files){const path=join(out,file);await mkdir(dirname(path),{recursive:true});await writeFile(path,data,{flag:'wx'});}}catch(error){await rm(out,{recursive:true,force:true});throw error;}
 return {mode,files:[...files.keys()],routes:ready.size,publicMode};
}
export function parseArgs(args){const flags=args.filter(x=>x.startsWith('--')),dest=args.filter(x=>!x.startsWith('--'));if(flags.length>1||flags.some(x=>!['--preview','--review'].includes(x))||dest.length!==1)throw new Error('Usage: node build.mjs [--preview|--review] <new-output-directory>');return {mode:flags[0]?.slice(2)??'full',destination:dest[0]};}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){try{const result=await buildSite(parseArgs(process.argv.slice(2)));console.log(JSON.stringify(result));}catch(e){console.error(e.message);process.exitCode=1;}}
