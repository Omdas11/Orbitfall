export async function scores(req,db){
 const reply=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'no-store'}});
 if(req.method==='GET')return reply((await db.prepare('SELECT name,score FROM scores ORDER BY score DESC,created ASC LIMIT 10').all()).results);
 if(req.method!=='POST')return reply({},405);
 if(req.headers.get('content-type')!=='application/json'||Number(req.headers.get('content-length'))>400)return reply({},400);
 const {name,score,id}=await req.json().catch(()=>null)||{};
 if(typeof name!=='string'||!/^[A-Za-z0-9_]{1,15}$/.test(name)||typeof id!=='string'||!/^[0-9a-f]{32}$/.test(id)||!Number.isSafeInteger(score)||score<4||score>10000000||score%4)return reply({},422);
 await db.prepare('INSERT OR IGNORE INTO scores (id,name,score,created) VALUES (?,?,?,?)').bind(id,name,score,Date.now()).run();
 return reply({ok:true})
}
