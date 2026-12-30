/* Run `wrangler dev --port 8799` in server/ first. */
import test from 'node:test';import assert from 'node:assert/strict';
const B=process.env.URL||'http://localhost:8799';const mk=()=>{let c='';return async(a,b={},h={})=>{const r=await fetch(B+'/api/'+a,{method:'POST',headers:{'content-type':'application/json',cookie:c,...h},body:JSON.stringify(b)});const s=r.headers.get('set-cookie');if(s)c=s.split(';')[0];return{s:r.status,h:s,...await r.json()}}};
const n=Date.now(),em=x=>`${x}${n}@example.com`,P='a'.repeat(64);
test('accounts, sessions and rules over HTTP',async()=>{const a=mk(),v=mk();
 assert.equal((await v('post',{text:'x'})).s,401);assert.equal((await a('signup',{name:'A',email:em('a'),city:'Pune',adult:true,password:'short'})).field,'password');
 const s=await a('signup',{name:'A',email:em('a'),city:'Pune',adult:true,password:P,roles:['admin'],id:'x'});assert.equal(s.s,200);assert.match(s.h,/HttpOnly; Secure; SameSite=Lax/);assert.deepEqual(s.ok.roles,[]);assert.ok(!JSON.stringify(s.ok).includes('hash'));
 assert.equal((await a('post',{text:'hello'})).s,200);assert.equal((await a('admin')).s,403);assert.equal((await a('createUser',{})).s,400);
 assert.equal((await a('me',{},{origin:'https://evil.example'})).s,403);
 assert.equal((await v('login',{email:em('a'),password:'b'.repeat(64)})).s,401);assert.equal((await v('login',{email:em('a'),password:P})).s,200);
 await v('logout');assert.equal((await v('me')).ok,null);assert.equal((await v('forgot',{email:em('a')})).s,200);assert.equal((await v('reset',{token:'x',password:P})).s,400);
 const n1=await v('subscribe',{email:em('n')});assert.equal(n1.ok.token,undefined);
 await a('deleteAccount');assert.equal((await a('me')).ok,null);assert.equal((await v('login',{email:em('a'),password:P})).s,401)});
test('group programs and advice over HTTP',async()=>{const m=[];for(let i=0;i<5;i++){const x=mk();assert.equal((await x('signup',{name:'M'+i,email:em('m'+i),city:'Pune',adult:true,password:P})).s,200);m.push(x)}
 let g;for(const x of m){const r=await x('joinGroup',{prog:'strong',ok:true});assert.equal(r.s,200);g=r.ok}const G=await m[0]('group',{id:g});assert.ok(G.ok.in&&G.ok.start>0);assert.equal((await m[1]('groupPost',{id:g,text:'hello'})).s,200);assert.equal((await m[0]('group',{id:g})).ok.talk.length,1);const v=await mk()('group',{id:g});assert.equal(v.ok.talk,undefined);assert.equal((await m[0]('startPro',{plan:'month'})).s,400);
 const q=await m[0]('post',{type:'Question',text:'Why?',topic:'Food'});assert.equal(q.s,200);assert.equal((await m[1]('comment',{id:q.ok.id,text:'Because'})).s,200);for(const x of m)assert.equal((await x('deleteAccount')).s,200)});

test('a busy group fits in the free plan, photos are separate',async()=>{const m=[];for(let i=0;i<30;i++){const x=mk();const r=await x('signup',{name:'G'+i,email:em('g'+i),city:'pune',adult:true,password:P});assert.equal(r.s,200,JSON.stringify(r));assert.equal(r.ok.city,'Pune');m.push(x)}
 let g;for(const x of m){g=(await x('joinGroup',{prog:'muscle',ok:true})).ok;await x('saveWorkout',{name:'W',sets:[{n:'Squat',part:'Legs',kg:60,r:5}]})}
 const G=await m[0]('group',{id:g});assert.equal(G.s,200);assert.ok(G.ok.rows.length>1);
 const px='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
 const p=await m[0]('post',{text:'pic',photo:px});assert.match(p.ok.photo,/^\/photo\/posts\./);const r=await fetch(B+p.ok.photo);assert.equal(r.headers.get('content-type'),'image/png');assert.equal((await r.arrayBuffer()).byteLength,70);
 assert.equal((await m[0]('removePost',{id:p.ok.id})).s,200);assert.equal((await fetch(B+p.ok.photo)).status,404);
 assert.equal((await m[1]('resetLink',{email:em('g0')})).s,403);assert.equal((await m[1]('owner',{key:'nope'})).s,404);assert.equal((await m[1]('addProduct',{})).s,403);
 for(const x of m)assert.equal((await x('deleteAccount')).s,200)});
