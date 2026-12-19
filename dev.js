import {DatabaseSync} from 'node:sqlite';
import {readFileSync,existsSync} from 'node:fs';
import http from 'node:http';
import {scores} from './api.js';
const sql=new DatabaseSync(':memory:');sql.exec(readFileSync('drizzle/0001_scores.sql','utf8'));
export const db={prepare(q){let s=sql.prepare(q);return {all:()=>({results:s.all()}),bind:(...p)=>({run:()=>s.run(...p)})}}}
if(process.argv[1]?.endsWith('dev.js'))http.createServer(async(r,w)=>{
let path=r.url.split('?')[0];
if(path==='/api/scores'){
 let data='';for await(let part of r)data+=part;
 let resp=await scores(new Request('http://localhost'+path,{method:r.method,headers:r.headers,body:data||undefined}),db);w.writeHead(resp.status,Object.fromEntries(resp.headers));w.end(await resp.text());return
}
if(path==='/')path='/index.html';
let file=path==='/orbitfall.zip'?'orbitfall.zip':'public'+path;
if(!/^\/[\w.-]+$/.test(path)||!existsSync(file)||path.includes('..')){w.writeHead(404);w.end();return}
w.setHeader('Content-Type',({js:'text/javascript',html:'text/html',css:'text/css',webp:'image/webp',woff2:'font/woff2',zip:'application/zip'})[path.split('.').pop()]||'text/plain');w.end(readFileSync(file))
}).listen(Number(process.argv.includes('--port')?process.argv[process.argv.indexOf('--port')+1]:process.env.PORT||5173),'127.0.0.1')
