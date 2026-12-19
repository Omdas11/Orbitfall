import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync,readdirSync,cpSync,rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
mkdirSync('dist/server',{recursive:true});mkdirSync('dist/.openai',{recursive:true});
if(existsSync('.openai/hosting.json'))cpSync('.openai/hosting.json','dist/.openai/hosting.json');
cpSync('drizzle','dist/.openai/drizzle',{recursive:true});
const files={};
for(let name of readdirSync('public')){
 const type={js:'text/javascript',html:'text/html',css:'text/css',webp:'image/webp',woff2:'font/woff2',txt:'text/plain'}[name.split('.').pop()];
 files['/'+name]=[type,read('public/'+name).toString('base64')]
}
rmSync('orbitfall.zip',{force:true});
mkdirSync('dist/template',{recursive:true});
write('dist/template/wrangler.jsonc',read('wrangler.jsonc','utf8').replace(/"database_id"\s*:\s*"[^"]*"/,'"database_id":"REPLACE_WITH_D1_ID"'));
execFileSync('zip',['-qr','orbitfall.zip','.gitignore','public','drizzle','README.md','api.js','dev.js','test.js','build.js','package.json']);
execFileSync('zip',['-qj','orbitfall.zip','dist/template/wrangler.jsonc']);rmSync('dist/template',{recursive:true});
files['/orbitfall.zip']=['application/zip',read('orbitfall.zip').toString('base64')];
write('dist/server/index.js',read('api.js','utf8')+'\nconst files='+JSON.stringify(files)+`;
export default {async fetch(req,env){
 let path=new URL(req.url).pathname;
 if(path==='/api/scores')return scores(req,env.DB);
 let file=files[path==='/'?'/index.html':path];
 if(!file)return new Response('Not found',{status:404});
 return new Response(Uint8Array.from(atob(file[1]),c=>c.charCodeAt(0)),{headers:{'content-type':file[0],'cache-control':'private, max-age=60'}})
}}`);
