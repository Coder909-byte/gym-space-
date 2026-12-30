/* Makes the live site in dist/: switches the mode, and leaves every sample person, gym and review out of the files. */
import{cpSync,rmSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const D=new URL('./dist/',import.meta.url),P=new URL('./public/',import.meta.url),rd=f=>readFileSync(new URL(f,P),'utf8'),wr=(f,s)=>writeFileSync(new URL('public/'+f,D),s);
rmSync(D,{recursive:true,force:true});mkdirSync(D);cpSync(P,new URL('public/',D),{recursive:true});
let h=rd('index.html').replace('name="gym-mode" content="preview"','name="gym-mode" content="live"').replace(/<meta name="claude:search"[^>]*>\n?/,'<meta name="description" content="A free community for people who train in India. Log workouts, join a group of 30, compare gym prices and ask lifters for advice.">\n<link rel="manifest" href="app.webmanifest">\n');
if(!h.includes('content="live"')||h.includes('claude:'))throw Error('index.html changed, fix build.mjs');wr('index.html',h);
const d=rd('data.js').replace(/\/\*SAMPLE\*\/[\s\S]*?\/\*END SAMPLE\*\//,'');if(/SAMPLE|example\.com/.test(d))throw Error('Sample content left in data.js');wr('data.js',d);
wr('app.webmanifest',JSON.stringify({name:'Gym community',short_name:'Gym',start_url:'./',display:'standalone',background_color:'#121212',theme_color:'#1f1f1f',icons:[{src:'favicon.svg',sizes:'any',type:'image/svg+xml'}]}));
/* Remove the X-Robots-Tag line when the site has its name and may show up in search. */
wr('_headers',`/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Strict-Transport-Security: max-age=31536000
  Permissions-Policy: camera=(), microphone=(), payment=()
  X-Robots-Tag: noindex
/img/*
  Cache-Control: public, max-age=604800
`);
/* one file for the server, the same code wrangler would bundle */
writeFileSync(new URL('worker.js',D),rd('core.js')+'\n'+readFileSync(new URL('./server/worker.js',import.meta.url),'utf8').replace("import '../public/core.js';",''));
