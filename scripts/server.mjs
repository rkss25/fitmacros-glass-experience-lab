import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {join,extname,normalize} from 'node:path';
const dir=process.env.STATIC_DIR?join(process.cwd(),process.env.STATIC_DIR):process.cwd();
const mime={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.md':'text/plain'};
http.createServer(async(req,res)=>{const decoded=decodeURIComponent(new URL(req.url,'http://localhost').pathname);let file=normalize(join(dir,decoded.replace(/^\//,'')));if(!file.startsWith(dir)){res.writeHead(403);res.end();return;}try{let info=await stat(file);if(info.isDirectory())file=join(file,'index.html');const body=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(body);}catch{try{res.writeHead(200,{'Content-Type':'text/html'});res.end(await readFile(join(dir,'index.html')));}catch{res.writeHead(404);res.end();}}}).listen(Number(process.env.PORT||4173),'0.0.0.0',()=>console.log(`FitMacros Lab on http://localhost:${process.env.PORT||4173}`));
