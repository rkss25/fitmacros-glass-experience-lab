import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {pages} from './site-content.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const args = process.argv.slice(2);
const preview = args.includes('--preview');
const destinations = args.filter(arg => arg !== '--preview');
if (destinations.length !== 1) throw new Error('Usage: node build.mjs [--preview] <new-output-directory>');
const out = resolve(destinations[0]);
const home = await readFile(join(root,'index.html'),'utf8');
const slots = [...home.matchAll(/<div class="capture" data-missing-capture="([a-z-]+)">[^<]*<\/div>/g)];
const esc = value => String(value).replace(/[&<">']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const link = (page,key) => '<a href="' + key + '.html"' +
 (page === key ? ' aria-current="page"' : '') + '>' + esc(pages[key].title) + '</a>';
const brand = '<a class="brand" href="./" aria-label="FitMacros home">fitmacros<i>.</i></a>';
const header = page => '<header class="wrap mast">' + brand + '<nav aria-label="Main navigation">' +
 ['features','help','availability'].map(key=>link(page,key)).join('') + '</nav></header>';
const footer = page => '<footer class="wrap mast">' + brand + '<nav aria-label="Footer navigation">' +
 ['help','privacy','availability'].map(key=>link(page,key)).join('') + '</nav></footer>';
const manifest = preview ? null : await readFile(join(root,'captures.json'),'utf8').then(JSON.parse, error=>{
 if (error.code !== 'ENOENT') throw error;
 throw new Error('Release blocked: authentic iPhone captures and captures.json are required.');
});
let markup = home.replace('<!-- SITE HEADER -->',header('home')).replace('<!-- SITE FOOTER -->',footer('home'));
const assets = [];
if (manifest) {
 if (slots.length !== 4 || new Set(slots.map(([,key])=>key)).size !== 4) throw new Error('Expected four unique capture slots.');
 for (const [slot,key] of slots) {
  const item = manifest[key];
  if (!item || !/^[a-z0-9-]+\.webp$/.test(item.file) || !/^[a-f0-9]{40}$/.test(item.revision) ||
   !Number.isSafeInteger(item.width) || !Number.isSafeInteger(item.height) || item.width < 320 || item.height <= item.width ||
   typeof item.alt !== 'string' || !item.alt.trim() || !item.device || !item.appearance) throw new Error('Invalid or missing capture record: '+key);
  const file=join(root,'captures',item.file);
  const bytes=await readFile(file);
  if(bytes.length<5000 || bytes.length>550000 || bytes.toString('ascii',0,4)!=='RIFF' || bytes.toString('ascii',8,12)!=='WEBP') throw new Error('Invalid WebP or file size: '+key);
  assets.push({file,name:item.file});
  const img='<img class="native-capture" src="captures/'+item.file+'" width="'+item.width+'" height="'+item.height+'" alt="'+esc(item.alt)+'"'+
   (key==='logs'?' fetchpriority="high"':' loading="lazy"')+' decoding="async">';
  markup=markup.replace(slot,img);
 }
}
const render=(key,page)=>`<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(page.title)} | FitMacros</title><meta name="description" content="${esc(page.intro)}">
<link rel="stylesheet" href="site.css"></head><body>
<a class="skip" href="#main">Skip to content</a>${header(key)}
<main id="main"><div class="wrap page-head"><p class="eyebrow">${esc(page.title)}</p>
<h1>${esc(page.heading)}</h1><p class="lede">${esc(page.intro)}</p></div>
<div class="wrap readable">${page.sections.map(([title,copy])=>'<section><h2>'+esc(title)+'</h2><p>'+esc(copy)+'</p></section>').join('\n')}</div>
</main>${footer(key)}</body></html>`;
await mkdir(out);
await Promise.all([writeFile(join(out,'index.html'),markup),...Object.entries(pages).map(([key,p])=>writeFile(join(out,key+'.html'),render(key,p))),
 ...['site.css','site.js'].map(file=>copyFile(join(root,file),join(out,file)))]);
if(assets.length){
 await mkdir(join(out,'captures'));
 await Promise.all(assets.map(({file,name})=>copyFile(file,join(out,'captures',name))));
}
