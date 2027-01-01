/* Makes the live site in dist/: switches the mode, and leaves every sample person, gym and review out of the files. */
import{cpSync,rmSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const D=new URL('./dist/',import.meta.url),P=new URL('./public/',import.meta.url),rd=f=>readFileSync(new URL(f,P),'utf8'),wr=(f,s)=>writeFileSync(new URL('public/'+f,D),s);
/* Change this when the site gets its own address: link previews need the full one. */
const SITE='https://gravmont.pages.dev';
rmSync(D,{recursive:true,force:true});mkdirSync(D);cpSync(P,new URL('public/',D),{recursive:true});
let h=rd('index.html').replace('name="gym-mode" content="preview"','name="gym-mode" content="live"').replace(/<meta name="claude:search"[^>]*>\n?/,`<meta name="description" content="Count calories, log your lifts and weight, find a gym in your budget and ask people who train. Free to join, made for India.">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="Gravmont">\n<meta property="og:title" content="Gravmont: everything gym, one place">\n<meta property="og:description" content="Count calories, log your lifts and weight, find a gym in your budget and ask people who train. Free to join.">\n<meta property="og:url" content="${SITE}/">\n<meta property="og:image" content="${SITE}/img/share.jpg?27">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="Gravmont, a marble figure holding up a mountain. Everything gym, one place.">\n<meta name="twitter:card" content="summary_large_image">\n<link rel="manifest" href="app.webmanifest">\n<link rel="apple-touch-icon" href="icon-apple.png">\n`);
if(!h.includes('content="live"')||h.includes('claude:'))throw Error('index.html changed, fix build.mjs');wr('index.html',h);
const d=rd('data.js').replace(/\/\*SAMPLE\*\/[\s\S]*?\/\*END SAMPLE\*\//,'');if(/SAMPLE|example\.com/.test(d))throw Error('Sample content left in data.js');wr('data.js',d);
/* The demo: the same pages with sample people, run only in the visitor's browser. It never touches the real members. */
wr('demo-data.js',rd('data.js'));wr('demo.html',h.replace('content="live"','content="demo"').replace('src="data.js"','src="demo-data.js"').replace('<title>Gravmont: everything gym, one place','<title>Gravmont demo: everything gym, one place').replace(/<link rel="manifest"[^>]*>\n?/,'').replace(`content="${SITE}/"`,`content="${SITE}/demo"`));
wr('app.webmanifest',JSON.stringify({name:'Gravmont',short_name:'Gravmont',start_url:'./',display:'standalone',background_color:'#121212',theme_color:'#161616',id:'/',scope:'/',description:'Log workouts, train with a group of 30 and find a gym.',icons:[{src:'icon-192.png',sizes:'192x192',type:'image/png'},{src:'icon-512.png',sizes:'512x512',type:'image/png'},{src:'icon-mask.png',sizes:'512x512',type:'image/png',purpose:'maskable'}],shortcuts:[['Log a workout','training'],['My group','programs'],['Rep counter','camera'],['Find a gym','gyms']].map(([name,h])=>({name,url:'./#'+h,icons:[{src:'icon-192.png',sizes:'192x192'}]}))}));
/* Remove the X-Robots-Tag line when the site has its name and may show up in search. */
wr('_headers',`/*
  Content-Security-Policy: default-src 'self'; script-src 'self' 'wasm-unsafe-eval' https://checkout.razorpay.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob: https://tile.openstreetmap.org https://lh3.googleusercontent.com; media-src 'self' blob:; frame-src https://www.youtube-nocookie.com https://api.razorpay.com https://checkout.razorpay.com; connect-src 'self' https://world.openfoodfacts.org https://fonts.googleapis.com https://fonts.gstatic.com https://api.razorpay.com https://lumberjack.razorpay.com; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Strict-Transport-Security: max-age=31536000
  Permissions-Policy: camera=(self), microphone=(), payment=(self "https://api.razorpay.com" "https://checkout.razorpay.com")
  X-Robots-Tag: noindex
/img/*
  Cache-Control: public, max-age=604800
/lib/*
  Cache-Control: public, max-age=604800
/gyms/*
  Cache-Control: public, max-age=3600
/food.json
  Cache-Control: public, max-age=3600
`);
/* On Cloudflare Pages only these paths run the server code; everything else is a plain file. */
wr('_routes.json',JSON.stringify({version:1,include:['/api/*','/photo/*','/app.webmanifest'],exclude:[]}));
/* The gym buddy knows the same exercises and plans as the pages. */
const sv=f=>readFileSync(new URL('./server/'+f,import.meta.url),'utf8'),GD=`globalThis.GymData=(()=>{${d}\nreturn{EX,SPLIT,EXTRA,DB}})();Know.addEx(GymData.EX);`;
/* one file for the server, the same code wrangler would bundle */
writeFileSync(new URL('worker.js',D),rd('core.js')+'\n'+rd('know.js')+'\n'+GD+'\n'+sv('buddy.js')+'\n'+sv('worker.js').replace(/^import '.*';$/gm,''));
