/* Rep counter. The camera picture is read on this phone only and is never saved or sent anywhere. */
(function(root){
/* home and far are the two ends of a rep, as the angle of one joint in degrees. A rep counts at the end named in at. */
const MOVES={
Squat:{j:[[23,25,27],[24,26,28]],home:155,far:112,at:'home',depth:1,view:'Put the phone at hip height, two to three metres to your side.'},
'Push-up':{j:[[11,13,15],[12,14,16]],home:150,far:100,at:'home',view:'Put the phone on the floor, two metres to your side.'},
Deadlift:{j:[[11,23,25],[12,24,26]],home:125,far:160,at:'far',view:'Put the phone at hip height, two to three metres to your side.'},
'Overhead press':{j:[[11,13,15],[12,14,16]],home:95,far:152,at:'far',high:1,view:'Put the phone at chest height, two metres in front of you.'},
Curl:{j:[[11,13,15],[12,14,16]],home:145,far:65,at:'far',view:'Put the phone at chest height, two metres to your side.'}};
const BONES=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28],[27,31],[28,32]];
const angle=(a,b,c,r)=>{const x1=(a.x-b.x)*r,y1=a.y-b.y,x2=(c.x-b.x)*r,y2=c.y-b.y,k=(x1*x2+y1*y2)/(Math.hypot(x1,y1)*Math.hypot(x2,y2)||1);return Math.acos(Math.max(-1,Math.min(1,k)))*180/Math.PI};
/* feed(points, ms, width/height) returns the running count */
const counter=kind=>{const m=MOVES[kind],s={reps:0,short:0,deep:0,angle:null,seen:false};let sm=null,peak=0,armed=false,last=-1e9,low=-1,far=0;
 return{state:s,feed(p,t,ratio=1){const vis=j=>Math.min(...j.map(i=>p?.[i]?.visibility??0)),j=m.j.slice().sort((a,b)=>vis(b)-vis(a))[0];if(!p||vis(j)<.5){s.seen=false;return s}s.seen=true;
  const v=angle(p[j[0]],p[j[1]],p[j[2]],ratio);sm=sm==null?v:sm+(v-sm)*.5;s.angle=Math.round(sm);const u=(sm-m.home)/(m.far-m.home),up=!m.high||p[j[2]].y<p[0].y;
  if(m.depth){const thigh=Math.hypot((p[j[0]].x-p[j[1]].x)*ratio,p[j[0]].y-p[j[1]].y)||1;if(u>.8)low=Math.max(low,(p[j[0]].y-p[j[1]].y)/thigh)}
  peak=Math.max(peak,u);
  if(u<=.05){if(m.at=='home'&&armed&&peak>=1&&t-last>600){s.reps++;last=t;if(m.depth&&low>-.12)s.deep++}else if(armed&&peak>=.55&&peak<1&&t-far>400)s.short++;armed=true;peak=0;low=-1;far=t}
  else if(m.at=='far'&&armed&&u>=1&&up&&t-last>600){s.reps++;last=t;armed=false;peak=0}
  return s}}};
let lm,raf=0,stream=null,url='';
const load=async()=>{if(lm)return lm;const v=await import('./lib/pose/vision_bundle.mjs'),B=new URL('lib/pose/',document.baseURI).href;return lm=await v.PoseLandmarker.createFromOptions({wasmLoaderPath:B+'vision_wasm_internal.js',wasmBinaryPath:B+'vision_wasm_internal.wasm'},{baseOptions:{modelAssetPath:B+'pose.task',delegate:'CPU'},runningMode:'VIDEO',numPoses:1})};
const stop=()=>{cancelAnimationFrame(raf);raf=0;stream?.getTracks().forEach(t=>t.stop());stream=null;if(url){URL.revokeObjectURL(url);url=''}};
const start=async({video,canvas,kind,file,front,on,end})=>{stop();await load();const c=counter(kind),x=canvas.getContext('2d');video.muted=true;video.playsInline=true;
 if(file){video.srcObject=null;video.src=url=URL.createObjectURL(file)}else{stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:front?'user':'environment',width:{ideal:640},height:{ideal:480}}});video.src='';video.srcObject=stream}
 await new Promise((ok,no)=>{video.onloadeddata=ok;video.onerror=()=>no(new Error('video'))});await video.play();canvas.width=video.videoWidth;canvas.height=video.videoHeight;canvas.style.transform=front&&!file?'scaleX(-1)':'';let prev=-1;
 const f=()=>{if(!video.isConnected)return stop();if(video.ended){stop();return end?.(c.state)}if(video.currentTime!=prev){prev=video.currentTime;const t=performance.now(),r=lm.detectForVideo(video,t),p=r.landmarks?.[0],s=c.feed(p,file?video.currentTime*1000:t,canvas.width/canvas.height);
  x.drawImage(video,0,0,canvas.width,canvas.height);if(p){x.lineWidth=Math.max(3,canvas.width/150);x.strokeStyle='#fff';x.lineCap='round';x.shadowColor='#000';x.shadowBlur=4;for(const[a,b]of BONES)if(p[a].visibility>.5&&p[b].visibility>.5){x.beginPath();x.moveTo(p[a].x*canvas.width,p[a].y*canvas.height);x.lineTo(p[b].x*canvas.width,p[b].y*canvas.height);x.stroke()}x.shadowBlur=0}
  on?.(s)}raf=requestAnimationFrame(f)};f();return c.state};
root.Cam={MOVES,counter,angle,start,stop,load};
})(globalThis);
