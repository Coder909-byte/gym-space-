import '../public/core.js';
const {Core}=globalThis.Gym;
const PH=new Set(['posts','gyms','ads','products']);
/* One request, few trips. Everything asked for in the same moment goes to D1 as one batch, which counts as a
   single query against the free plan's limit of 50. Writes wait in the same line, so order is kept.
   Pictures live in their own rows and are served from /photo/, so lists stay small. */
const store=db=>{
 let memo=new Map,line=[],timer=null,last=Promise.resolve(),failed=null;const rows=new Map;
 const go=()=>{timer=null;const l=line;line=[];if(!l.length)return last;return last=last.then(async()=>{try{const r=await db.batch(l.map(x=>x.s));l.forEach((x,i)=>x.ok?.(r[i].results))}catch(e){failed??=e;l.forEach(x=>x.no?.(e))}})};
 const soon=()=>{timer??=setTimeout(go,0)};
 const ask=(key,s)=>{if(!memo.has(key)){const p=new Promise((ok,no)=>line.push({s,ok,no}));p.catch(()=>{});memo.set(key,p);soon()}return memo.get(key)};
 const write=s=>{memo=new Map;line.push({s});soon();S.wrote=true};
 const list=(key,s)=>ask(key,s).then(r=>r.map(x=>JSON.parse(x.j)));
 const S={wrote:false,raw:write,
 async get(c,id){return(await list(`g|${c}|${id}`,db.prepare('SELECT j FROM docs WHERE c=? AND id=?').bind(c,String(id??''))))[0]??null},
 async put(c,id,j,k=''){if(PH.has(c)&&/^data:/.test(j.photo||'')){const i=`${c}.${id}`;write(db.prepare('INSERT INTO docs(c,id,k,j) VALUES(\'photos\',?1,\'\',?2) ON CONFLICT(c,id) DO UPDATE SET j=excluded.j').bind(i,JSON.stringify(j.photo)));j.photo=`/photo/${i}?${Date.now().toString(36)}`}
  write(db.prepare('INSERT INTO docs(c,id,k,j) VALUES(?,?,?,?) ON CONFLICT(c,id) DO UPDATE SET k=excluded.k,j=excluded.j').bind(c,id,String(k??''),JSON.stringify(j)))},
 async del(c,id){write(db.prepare('DELETE FROM docs WHERE c=? AND id=?').bind(c,String(id??'')));if(PH.has(c))write(db.prepare("DELETE FROM docs WHERE c='photos' AND id=?").bind(`${c}.${id}`))},
 async all(c,k){return k===undefined?list(`a|${c}`,db.prepare('SELECT j FROM docs WHERE c=?').bind(c)):list(`a|${c}|${k}`,db.prepare('SELECT j FROM docs WHERE c=? AND k=?').bind(c,String(k)))},
 async recent(c,n){return list(`r|${c}|${n}`,db.prepare("SELECT j FROM docs WHERE c=? AND k='' ORDER BY rowid DESC LIMIT ?").bind(c,n))},
 async count(c,k){const r=await(k===undefined?ask(`c|${c}`,db.prepare('SELECT count(*) n FROM docs WHERE c=?').bind(c)):ask(`c|${c}|${k}`,db.prepare('SELECT count(*) n FROM docs WHERE c=? AND k=?').bind(c,String(k))));return r[0].n},
 async flush(){clearTimeout(timer);await go();while(line.length)await go();if(failed)throw failed}};
 return S};
/* What a visitor without an account sees can be up to 20 seconds old. */
const PUB=new Set(['feed','board','gyms','gym','coaches','coach','news','challenges','questions','progs','prog','thread','places','shop','product','member']),seen=new Map;
const near=new Map,burst=(k,max)=>{const t=Math.floor(Date.now()/6e4),x=near.get(k);if(near.size>5000)near.clear();if(!x||x.t!=t){near.set(k,{t,n:1});return true}return++x.n<=max};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const rnd=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
/* The browser sends a slow hash of the password (see secret() in app.js), so a salted fast hash is enough here. */
const pw=(p,salt)=>sha(salt+'|'+p),PW=/^[0-9a-f]{64}$/;
const same=(a,b)=>{if(a.length!=b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d==0};
const out=(o,s=200,h={})=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json','cache-control':'no-store',...h}});
const bad=(m,s=400,code='input',field)=>out({error:m,code,field},s);
const cookie=(t,age)=>`sid=${t}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`;
async function limit(db,k,max,secs){const now=Date.now();const r=await db.prepare('INSERT INTO hits(k,n,until) VALUES(?1,1,?2) ON CONFLICT(k) DO UPDATE SET n=CASE WHEN until<?3 THEN 1 ELSE n+1 END,until=CASE WHEN until<?3 THEN ?2 ELSE until END RETURNING n').bind(k,now+secs*1000,now).first();return r.n<=max}
/* Email needs a provider. Until RESEND_KEY and MAIL_FROM are set, nothing is sent. */
async function mail(env,to,subject,text){if(!env.RESEND_KEY||!env.MAIL_FROM)return false;const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{authorization:'Bearer '+env.RESEND_KEY,'content-type':'application/json'},body:JSON.stringify({from:env.MAIL_FROM,to,subject,text})});return r.ok}
export default{
 async fetch(req,env){
  const url=new URL(req.url),db=env.DB;
  if(url.pathname.startsWith('/photo/')){const r=await db.prepare("SELECT j FROM docs WHERE c='photos' AND id=?").bind(url.pathname.slice(7)).first(),m=r&&/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(JSON.parse(r.j));if(!m)return new Response('Not found',{status:404});return new Response(Uint8Array.from(atob(m[2]),c=>c.charCodeAt(0)),{headers:{'content-type':m[1],'cache-control':'public, max-age=86400','x-content-type-options':'nosniff','content-security-policy':"default-src 'none'"}})}
  if(!url.pathname.startsWith('/api/'))return env.ASSETS.fetch(req);
  const S=store(db),core=Core(S),what=url.pathname.slice(5),ip=req.headers.get('cf-connecting-ip')||'local';
  try{
   if(req.method!='POST')return bad('Use POST',405);
   const from=req.headers.get('origin');if(from&&from!=url.origin)return bad('Wrong origin',403,'denied');
   if(!(req.headers.get('content-type')||'').startsWith('application/json'))return bad('Send JSON',415);
   const raw=await req.text();if(raw.length>600000)return bad('That’s too large',413);let a;try{a=JSON.parse(raw||'{}')}catch{return bad('That request wasn’t readable')}if(!a||typeof a!='object')a={};
   if(!burst(ip,600))return bad('Too many requests. Wait a minute.',429,'slow');
   const sid=/(?:^|; )sid=([0-9a-f]{64})/.exec(req.headers.get('cookie')||'')?.[1],s=sid&&await db.prepare('SELECT uid FROM sessions WHERE token=? AND until>?').bind(await sha(sid),Date.now()).first(),uid=s?.uid||null;
   const key=!uid&&PUB.has(what)&&what+raw,hit=key&&seen.get(key);if(hit&&hit.t>Date.now()-2e4)return out({ok:hit.r});
   if(what=='site')return out({ok:{mail:!!(env.RESEND_KEY&&env.MAIL_FROM)}});
   const login=async u=>{const t=rnd();if(Math.random()<.05){const n=Date.now();await db.batch(['hits','sessions','resets'].map(x=>db.prepare(`DELETE FROM ${x} WHERE until<?`).bind(n)))}await db.prepare('INSERT INTO sessions(token,uid,until) VALUES(?,?,?)').bind(await sha(t),u,Date.now()+60*864e5).run();return out({ok:await core.call(u,'me')},200,{'set-cookie':cookie(t,60*86400)})};
   if(what=='signup'){if(!await limit(db,'auth:'+ip,100,3600))return bad('Too many tries. Wait an hour.',429,'slow');if(!PW.test(a.password||''))return bad('Use at least 10 characters for your password',400,'input','password');
    const u=await core.createUser(a),salt=rnd();S.raw(db.prepare('INSERT INTO auth(email,uid,salt,hash) VALUES(?,?,?,?)').bind(u.email,u.id,salt,await pw(a.password,salt)));try{await S.flush()}catch(e){if(/UNIQUE/.test(e.message))return bad('That email already has an account. Log in instead.',400,'input','email');throw e}return login(u.id)}
   if(what=='login'){const e=String(a.email||'').trim().toLowerCase();if(!await limit(db,'auth:'+ip,100,3600)||!await limit(db,'who:'+e,10,900))return bad('Too many tries. Wait a while.',429,'slow');const r=await db.prepare('SELECT * FROM auth WHERE email=?').bind(e).first(),h=await pw(String(a.password||'').slice(0,64),r?.salt||'none');if(!r||!same(h,r.hash))return bad('That email and password don’t match',401,'denied');return login(r.uid)}
   if(what=='logout'){if(sid)await db.prepare('DELETE FROM sessions WHERE token=?').bind(await sha(sid)).run();return out({ok:true},200,{'set-cookie':cookie('',0)})}
   if(what=='forgot'){if(!env.RESEND_KEY||!env.MAIL_FROM)return out({ok:{sent:false}});const e=String(a.email||'').trim().toLowerCase();if(await limit(db,'forgot:'+e,3,3600)&&await db.prepare('SELECT 1 FROM auth WHERE email=?').bind(e).first()){const t=rnd();await db.prepare('INSERT INTO resets(token,email,until) VALUES(?,?,?)').bind(await sha(t),e,Date.now()+36e5).run();await mail(env,e,'Choose a new password',`Open this link within an hour: ${url.origin}/#reset-${t}`)}return out({ok:{sent:true}})}
   /* the team can make a link by hand while there is no email service, but never for another team account */
   if(what=='resetLink'){const u=uid&&await S.get('users',uid);if(!u?.roles?.includes('admin')||u.suspended)return bad('Only the team can do this',403,'denied');const e=String(a.email||'').trim().toLowerCase(),r=await db.prepare('SELECT uid FROM auth WHERE email=?').bind(e).first();if(!r)return bad('No account uses that email');if((await S.get('users',r.uid))?.roles?.includes('admin'))return bad('Team accounts can’t be reset from here',403,'denied');const t=rnd();await db.prepare('INSERT INTO resets(token,email,until) VALUES(?,?,?)').bind(await sha(t),e,Date.now()+36e5).run();return out({ok:{token:t}})}
   /* one-time link that makes the owner's own account the first team account */
   if(what=='owner'){if(!uid)return bad('community',401,'join');if(!await limit(db,'owner:'+ip,10,3600))return bad('Too many tries. Wait an hour.',429,'slow');const r=await db.prepare("DELETE FROM resets WHERE token=? AND email='*owner*' AND until>? RETURNING email").bind(await sha(String(a.key||'')),Date.now()).first();if(!r)return bad('That link has already been used, or it has expired.',404,'gone');const u=await S.get('users',uid);await S.put('users',uid,{...u,roles:[...new Set([...u.roles,'admin'])]},u.gym);await S.flush();return out({ok:true})}
   if(what=='reset'){if(!await limit(db,'auth:'+ip,100,3600))return bad('Too many tries. Wait an hour.',429,'slow');if(!PW.test(a.password||''))return bad('Use 10 to 200 characters',400,'input','password');const t=await sha(String(a.token||'')),r=await db.prepare('DELETE FROM resets WHERE token=? AND email=? AND until>? RETURNING email').bind(t,String(a.email||'').trim().toLowerCase(),Date.now()).first();if(!r)return bad('That link has expired, or the email is different. Ask for a new one.');const salt=rnd(),x=await db.prepare('UPDATE auth SET salt=?,hash=? WHERE email=? RETURNING uid').bind(salt,await pw(a.password,salt),r.email).first();await db.prepare('DELETE FROM sessions WHERE uid=?').bind(x.uid).run();return login(x.uid)}
   if(what=='subscribe'&&!await limit(db,'sub:'+ip,10,3600))return bad('Too many tries. Wait an hour.',429,'slow');
   if(what=='adEvent'&&!await limit(db,`ad:${ip}:${a.id}:${!!a.click}`,a.click?1:20,3600))return out({ok:false});
   if(!uid&&what!='me'){}else if(uid&&/^(post|comment|groupPost|nudge|send|report|ask|addGym|addPlace|createAd|addLift|review|order|voteReply|like|crowd|applyCoach|claimGym|fixGym)$/.test(what)&&!await limit(db,'write:'+uid,150,3600))return bad('That’s a lot in one hour. Take a break and come back.',429,'slow');
   const r=await core.call(uid,what,a);await S.flush();if(S.wrote)seen.clear();else if(key){if(seen.size>200)seen.clear();seen.set(key,{t:Date.now(),r})}
   if(what=='subscribe'){let sent=false;if(r.state=='wait')sent=await mail(env,String(a.email).trim(),'Confirm your weekly email',`Confirm: ${url.origin}/#confirm-${r.token}\nNot you? Ignore this email.`);return out({ok:{state:'wait',sent}})}
   if(what=='deleteAccount'){await db.batch([db.prepare('DELETE FROM auth WHERE uid=?').bind(uid),db.prepare('DELETE FROM sessions WHERE uid=?').bind(uid)])}
   return out({ok:r},200,what=='deleteAccount'?{'set-cookie':cookie('',0)}:{});
  }catch(e){if(e instanceof globalThis.Gym.Fail)return bad(e.message,e.code=='join'?401:e.code=='denied'?403:e.code=='gone'?404:400,e.code,e.field);console.error(e);return bad('Something broke on our side. Try again.',500,'server')}
 }};
