// Local/offline actual decode; run when introducing or replacing media, not on Vercel.
// FFmpeg is an external development validator, not a website/runtime dependency.
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {readLocalAsset,webpDimensions} from './captures.mjs';
const root=fileURLToPath(new URL('.',import.meta.url));
const files=process.argv.slice(2);
if(!files.length){console.error('Usage: node verify-media.mjs assets/example.webp [...]');process.exit(1);}
const version=spawnSync('ffmpeg',['-version'],{encoding:'utf8'});
if(version.error||version.status!==0){console.error('FFmpeg decode validator unavailable');process.exit(1);}
const decoder=version.stdout.split('\n')[0];
const receipts=[];
for(const file of files){
 const bytes=await readLocalAsset(root,file),[width,height]=webpDimensions(bytes);
 const run=spawnSync('ffmpeg',['-v','error','-xerror','-f','webp_pipe','-i','pipe:0','-f','null','-'],{input:bytes,timeout:30_000});
 if(run.error||run.status!==0)throw new Error('Decode failed: '+file+' '+String(run.stderr??run.error));
 receipts.push({file,decodeEvidence:{sha256:createHash('sha256').update(bytes).digest('hex'),width,height,decoder}});
}
console.log(JSON.stringify(receipts,null,2));
