import http from 'node:http';
import {readFileSync,existsSync,statSync} from 'node:fs';
import {resolve,relative,extname,sep,join} from 'node:path';
const root=resolve('dist');
if(!existsSync(join(root,'index.html')))throw new Error('Missing dist/index.html. Run npm run build:web first.');
const port=Number(process.env.PORT||4173);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8',
 '.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.ico':'image/x-icon'};
http.createServer((req,res)=>{
 try {
  const requested=decodeURIComponent(new URL(req.url||'/', 'http://localhost').pathname);
  const candidate=resolve(root,'.'+requested),rel=relative(root,candidate);
  if(rel.startsWith('..'+sep)||rel==='..'){res.writeHead(403);res.end();return}
  const file=existsSync(candidate)&&statSync(candidate).isFile()?candidate:join(root,'index.html');
  res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');
  res.setHeader('Cache-Control','no-store');
  res.end(readFileSync(file));
 }catch(e){res.writeHead(500);res.end('Unable to load demo route');}
}).listen(port,'127.0.0.1',()=>console.log('Lab SPA at http://127.0.0.1:'+port));
