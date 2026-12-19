import {db} from './dev.js';
import {scores} from './api.js';
import assert from 'node:assert/strict';
const url='https://example.org/api/scores';
async function add(name,score,id=score){return (await scores(new Request(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name,score,id:String(id).padStart(32,'0')})}),db)).status}
assert.equal(await add('<foo>',12),422);
assert.equal(await add('Om',-8),422);
assert.equal(await add('Om',13),422);
for(let i=1;i<=12;i++)assert.equal(await add('Om',i*4),200);
await add('dup',52,48);
let rows=await(await scores(new Request(url),db)).json();
assert.equal(rows.length,10);assert.equal(rows[0].score,48);assert.equal(rows[9].score,12);
console.log('Score API passed');

// Run the real fixed-step simulation against a minimal DOM.
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const noop=()=>{},elements=new Map();
function element(id){
 if(!elements.has(id))elements.set(id,{
  style:{},classList:{toggle:noop},close:noop,focus:noop,showModal:noop,
  setAttribute:noop,append:noop,querySelector:()=>({}),getContext:()=>({scale:noop,fillRect:noop,save:noop,translate:noop,rotate:noop,drawImage:noop,restore:noop})
 });
 return elements.get(id)
}
const context=vm.createContext({assert,console,crypto,setTimeout,clearTimeout,requestAnimationFrame:noop,
 window:{},localStorage:{},audio:{pause:noop,start:noop,play:noop},
 document:{getElementById:element,createElement:()=>element('canvas'),querySelector:element,querySelectorAll:()=>[]}
});
for(let f of ['matter','art','game'])vm.runInContext(readFileSync('public/'+f+'.js','utf8'),context);
vm.runInContext(`
 assert.equal(balls.size,0);
 assert.equal($('stage').textContent,'LEVEL 1');
 drop(210,200);
 for(let i=0;i<220;i++)tick();
 const pending=active;
 $('wild').onclick();drop(210,200);
 for(let i=0;i<180;i++)tick();
 assert.equal(active,pending);assert.equal(points,4);assert.equal(balls.size,1);
 assert.equal([...balls][0].t,1);assert.equal(charges.wild,0);
 ball(1,88,400);ball(2,320,410);$('clear').onclick();drop(88,400);
 assert.equal(balls.size,1);assert.equal([...balls][0].t,2);
 assert.equal(charges.clear,0);
 points=96;fuse(ball(0,200,300),ball(0,235,300));
 assert.equal(level,1);assert.equal(charges.clear,1);assert.equal(charges.wild,1);
 for(const [i,n] of goals.entries()){points=n;updateUI();assert.equal(level,i+1)}
 assert.equal($('stage').textContent,'ENDLESS');assert.equal(balls.size,2);
 fuse(ball(10,100,400),ball(10,315,400));assert.ok(points>12000);
 assert.ok([...balls].every(b=>b.t!==WILD));
 reset();assert.equal(balls.size,0);assert.equal(points,0);assert.equal(level,0)
`,context);
console.log('Empty jar, both powers, milestones, endless and restart passed');
