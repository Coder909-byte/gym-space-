import '../public/core.js';
const {Core}=globalThis.Gym;
const store=db=>({
 async get(c,id){const r=await db.prepare('SELECT j FROM docs WHERE c=? AND id=?').bind(c,id).first();return r?JSON.parse(r.j):null},
 async put(c,id,j,k=''){await db.prepare('INSERT INTO docs(c,id,k,j) VALUES(?,?,?,?) ON CONFLICT(c,id) DO UPDATE SET k=excluded.k,j=excluded.j').bind(c,id,String(k??''),JSON.stringify(j)).run()},
 async del(c,id){await db.prepare('DELETE FROM docs WHERE c=? AND id=?').bind(c,id).run()},
 async all(c,k){const q=k===undefined?db.prepare('SELECT j FROM docs WHERE c=?').bind(c):db.prepare('SELECT j FROM docs WHERE c=? AND k=?').bind(c,String(k));return(await q.all()).results.map(r=>JSON.parse(r.j))},
 async count(c,k){const q=k===undefined?db.prepare('SELECT count(*) n FROM docs WHERE c=?').bind(c):db.prepare('SELECT count(*) n FROM docs WHERE c=? AND k=?').bind(c,String(k));return(await q.first()).n}});
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const rnd=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
const pw=async(p,salt)=>{const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations:100000},k,256))};
const same=(a,b)=>{if(a.length!=b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d==0};
const out=(o,s=200,h={})=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json','cache-control':'no-store',...h}});
const bad=(m,s=400,code='input',field)=>out({error:m,code,field},s);
const cookie=(t,age)=>`sid=${t}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`;
async function limit(db,k,max,secs){const now=Date.now();const r=await db.prepare('INSERT INTO hits(k,n,until) VALUES(?1,1,?2) ON CONFLICT(k) DO UPDATE SET n=CASE WHEN until<?3 THEN 1 ELSE n+1 END,until=CASE WHEN until<?3 THEN ?2 ELSE until END RETURNING n').bind(k,now+secs*1000,now).first();return r.n<=max}
/* Email needs a provider. Until RESEND_KEY and MAIL_FROM are set, nothing is sent. */
async function mail(env,to,subject,text){if(!env.RESEND_KEY||!env.MAIL_FROM)return false;const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{authorization:'Bearer '+env.RESEND_KEY,'content-type':'application/json'},body:JSON.stringify({from:env.MAIL_FROM,to,subject,text})});return r.ok}
export default{
 async fetch(req,env){
  const url=new URL(req.url);if(!url.pathname.startsWith('/api/'))return env.ASSETS.fetch(req);
  const db=env.DB,core=Core(store(db)),what=url.pathname.slice(5),ip=req.headers.get('cf-connecting-ip')||'local';
  try{
   if(req.method!='POST')return bad('Use POST',405);
   const from=req.headers.get('origin');if(from&&from!=url.origin)return bad('Wrong origin',403,'denied');
   if(!(req.headers.get('content-type')||'').startsWith('application/json'))return bad('Send JSON',415);
   const raw=await req.text();if(raw.length>600000)return bad('That’s too large',413);let a;try{a=JSON.parse(raw||'{}')}catch{return bad('That request wasn’t readable')}if(!a||typeof a!='object')a={};
   if(!await limit(db,'all:'+ip,600,60))return bad('Too many requests. Wait a minute.',429,'slow');
   const sid=/(?:^|; )sid=([0-9a-f]{64})/.exec(req.headers.get('cookie')||'')?.[1],s=sid&&await db.prepare('SELECT uid FROM sessions WHERE token=? AND until>?').bind(await sha(sid),Date.now()).first(),uid=s?.uid||null;
   const login=async u=>{const t=rnd();await db.prepare('INSERT INTO sessions(token,uid,until) VALUES(?,?,?)').bind(await sha(t),u,Date.now()+60*864e5).run();return out({ok:await core.call(u,'me')},200,{'set-cookie':cookie(t,60*86400)})};
   if(what=='signup'){if(!await limit(db,'auth:'+ip,20,3600))return bad('Too many tries. Wait an hour.',429,'slow');if(String(a.password||'').length<10)return bad('Use at least 10 characters for your password',400,'input','password');if(String(a.password).length>200)return bad('Use a shorter password',400,'input','password');
    const u=await core.createUser(a),salt=rnd();await db.prepare('INSERT INTO auth(email,uid,salt,hash) VALUES(?,?,?,?)').bind(u.email,u.id,salt,await pw(a.password,salt)).run();return login(u.id)}
   if(what=='login'){const e=String(a.email||'').trim().toLowerCase();if(!await limit(db,'auth:'+ip,20,3600)||!await limit(db,'who:'+e,10,900))return bad('Too many tries. Wait a while.',429,'slow');const r=await db.prepare('SELECT * FROM auth WHERE email=?').bind(e).first(),h=await pw(String(a.password||'').slice(0,200),r?.salt||'none');if(!r||!same(h,r.hash))return bad('That email and password don’t match',401,'denied');return login(r.uid)}
   if(what=='logout'){if(sid)await db.prepare('DELETE FROM sessions WHERE token=?').bind(await sha(sid)).run();return out({ok:true},200,{'set-cookie':cookie('',0)})}
   if(what=='forgot'){const e=String(a.email||'').trim().toLowerCase();if(await limit(db,'forgot:'+e,3,3600)&&await db.prepare('SELECT 1 FROM auth WHERE email=?').bind(e).first()){const t=rnd();await db.prepare('INSERT INTO resets(token,email,until) VALUES(?,?,?)').bind(await sha(t),e,Date.now()+36e5).run();await mail(env,e,'Choose a new password',`Open this link within an hour: ${url.origin}/#reset-${t}`)}return out({ok:true})}
   if(what=='reset'){const t=await sha(String(a.token||'')),r=await db.prepare('DELETE FROM resets WHERE token=? AND until>? RETURNING email').bind(t,Date.now()).first();if(!r)return bad('That link has expired. Ask for a new one.');if(String(a.password||'').length<10||a.password.length>200)return bad('Use 10 to 200 characters',400,'input','password');const salt=rnd(),x=await db.prepare('UPDATE auth SET salt=?,hash=? WHERE email=? RETURNING uid').bind(salt,await pw(a.password,salt),r.email).first();await db.prepare('DELETE FROM sessions WHERE uid=?').bind(x.uid).run();return login(x.uid)}
   if(what=='subscribe'&&!await limit(db,'sub:'+ip,10,3600))return bad('Too many tries. Wait an hour.',429,'slow');
   if(what=='adEvent'&&!await limit(db,`ad:${ip}:${a.id}:${!!a.click}`,a.click?1:20,3600))return out({ok:false});
   if(!uid&&what!='me'){}else if(uid&&/^(post|comment|groupPost|nudge|send|report|ask|addGym|addPlace|createAd)$/.test(what)&&!await limit(db,'write:'+uid,60,3600))return bad('That’s a lot in one hour. Take a break and come back.',429,'slow');
   const r=await core.call(uid,what,a);
   if(what=='subscribe'){if(r.state=='wait')await mail(env,String(a.email).trim(),'Confirm your weekly email',`Confirm: ${url.origin}/#confirm-${r.token}\nNot you? Ignore this email.`);return out({ok:{state:'wait'}})}
   if(what=='deleteAccount'){await db.batch([db.prepare('DELETE FROM auth WHERE uid=?').bind(uid),db.prepare('DELETE FROM sessions WHERE uid=?').bind(uid)])}
   return out({ok:r},200,what=='deleteAccount'?{'set-cookie':cookie('',0)}:{});
  }catch(e){if(e instanceof globalThis.Gym.Fail)return bad(e.message,e.code=='join'?401:e.code=='denied'?403:e.code=='gone'?404:400,e.code,e.field);console.error(e);return bad('Something broke on our side. Try again.',500,'server')}
 }};
