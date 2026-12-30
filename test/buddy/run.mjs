/* The buddy's exam. Step 1 writes the exact prompts the live server would send: node test/buddy/run.mjs prompts out.json
   Step 2 puts the model's replies ({i,a}) through the same clean-up a member would get: node test/buddy/run.mjs clean replies.json out.txt */
import{readFileSync,writeFileSync}from'node:fs';import{DatabaseSync}from'node:sqlite';
const{default:W}=await import('../../server/worker.js');const rd=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const d=rd('../../public/data.js').replace(/\/\*SAMPLE\*\/[\s\S]*?\/\*END SAMPLE\*\//,'');globalThis.GymData=new Function(d+';return{EX,SPLIT,EXTRA,DB}')();Know.addEx(GymData.EX);
export const Q=rd(process.env.EXAM||'questions.txt').split('\n').filter(l=>l&&l[0]!='#').map((l,i)=>{const[q,want]=l.split(' | ');return{i,q,want,held:i%3==2}});
const db=new DatabaseSync(':memory:');db.exec(rd('../../server/schema.sql'));
const st=(q,v=[])=>{const run=()=>{const s=db.prepare(q);return/^\s*(select)|returning/i.test(q)?s.all(...v):(s.run(...v),[])};return{bind:(...x)=>st(q,x),first:async()=>run()[0]??null,all:async()=>({results:run()}),run:async()=>({results:run()}),run_:run}};
let say='x',sent=null;const env={DB:{prepare:q=>st(q),batch:async l=>l.map(s=>({results:s.run_()}))},ASSETS:{fetch:async()=>new Response('')},AI:{run:async(m,o)=>{sent={m,o};return{choices:[{message:{content:say}}],usage:{neurons:1}}}}};
let c='';const api=async(a,b={})=>{const late=[],r=await W.fetch(new Request('https://gym.test/api/'+a,{method:'POST',headers:{'content-type':'application/json',cookie:c,'x-fresh':'1'},body:JSON.stringify(b)}),env,{waitUntil:p=>late.push(p)}),s=r.headers.get('set-cookie');if(s)c=s.split(';')[0];await Promise.all(late);const j=await r.json();if(j.error)throw Error(a+': '+j.error);return j.ok};
/* a made-up member with eight weeks of training: bench stuck, squat going up, protein low */
const D=864e5,now=Date.now(),shift=(col,t)=>{const r=db.prepare("SELECT id,j FROM docs WHERE c=? ORDER BY rowid DESC LIMIT 1").get(col);db.prepare('UPDATE docs SET j=? WHERE c=? AND id=?').run(JSON.stringify({...JSON.parse(r.j),t}),col,r.id)};
const me=await api('signup',{name:'Rohan',email:'r@example.com',city:'Pune',adult:true,password:'a'.repeat(64)});const u=db.prepare("SELECT j FROM docs WHERE c='users' AND id=?").get(me.id);db.prepare("UPDATE docs SET j=? WHERE c='users' AND id=?").run(JSON.stringify({...JSON.parse(u.j),plus:'month',plusUntil:now+30*D}),me.id);
await api('savePlan',{goal:'muscle',exp:'mid',days:4,eq:'gym',mins:60,w:74,tw:78,wk:20});
const S=(n,part,kg,...r)=>r.map(r=>({n,part,kg,r}));
for(let w=7;w>=0;w--)for(const[off,name,sets]of[[3,'Upper A',[...S('Bench press','Chest',60,8,8,7),...S('Barbell row','Back',50+Math.floor((7-w)/2)*2.5,10,10,9)]],[1,'Lower A',[...S('Squat','Legs',80+(7-w)*2.5,6,6,6),...S('Romanian deadlift','Legs',60+(7-w)*2.5,8,8,8)]]]){await api('saveWorkout',{name,sets});shift('workouts',now-(w*7+off)*D)}
for(const[a,k]of[[30,73.1],[23,73.3],[5,73.9],[1,74]])await api('addWeight',{kg:k,d:new Date(now+198e5-a*D).toISOString().slice(0,10)});
for(const[a,n,kc,p]of[[1,'Mess lunch',900,28],[1,'Paneer roti',800,32],[1,'Milk and banana',350,14],[2,'Dal rice',850,24],[2,'Eggs and toast',500,26],[2,'Dinner',700,30],[4,'Whole day',2150,82]]){await api('addMeal',{d:new Date(now+198e5-a*D).toISOString().slice(0,10),m:1,items:[{n,kcal:kc,p,q:1}]})}
await api('buddySet',{ok:1});
const one=async q=>{sent=null;db.exec("DELETE FROM docs WHERE c='budmsgs';DELETE FROM hits");await api('buddySet',{ok:1});const r=await api('buddySay',{text:q});if(r.mem)await api('buddyForget',{});return r.it};
const[,,mode,a,b]=process.argv;
if(mode=='prompts'){const o=[];for(const x of Q){const it=await one(x.q);o.push({i:x.i,p:sent&&{messages:sent.o.messages,max_tokens:sent.o.max_tokens},fixed:sent?null:it.x,notes:Know.find(x.q,4).map(k=>k.id+':'+k.score.toFixed(1))})}writeFileSync(a,JSON.stringify(o));console.log(o.length,'prompts, one is',JSON.stringify(o[0].p).length,'characters');if(process.env.SHOW)console.log(o[+process.env.SHOW].p.messages[0].content.split('<member>')[1])}
if(mode=='clean'){const R=JSON.parse(readFileSync(a,'utf8')),l=[];for(const x of Q){const r=R.find(r=>r.i==x.i);if(!r)continue;say=r.a||'';const it=await one(x.q);l.push(`#${x.i}${x.held?' HELD':''} ${x.q}\n  want: ${x.want}\n  ${it.x.replace(/\n/g,'\n  ')}\n  [src ${(it.src||[]).join(',')}${it.off?' OFF':''}${it.red?' RED':''}]`)}writeFileSync(b,l.join('\n\n'))}
