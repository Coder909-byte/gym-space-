import test from'node:test';import assert from'node:assert/strict';import'../public/cam.js';
/* a stick figure whose joint bends to the given angle */
const fig=(kind,deg)=>{const p=Array.from({length:33},()=>({x:.5,y:.2,visibility:.9})),r=deg*Math.PI/180;const set=(i,x,y)=>p[i]={x,y,visibility:.9};
 if(kind=='Squat'){set(25,.5,.6);set(27,.5,.85);set(23,.5+.25*Math.sin(Math.PI-r+Math.PI)*-1*-1,.6+.25*Math.cos(r))}
 else if(kind=='Deadlift'){set(23,.5,.5);set(25,.5,.75);set(11,.5+.25*Math.sin(r),.5+.25*Math.cos(r))}
 else{set(13,.5,.4);set(11,.5,.6);set(15,.5+.2*Math.sin(r),.4+.2*Math.cos(r));p[0]={x:.5,y:.5,visibility:.9}}
 for(const[a,b]of[[23,24],[25,26],[27,28],[11,12],[13,14],[15,16]])p[b]={...p[a],visibility:.6};return p};
const play=(kind,seq)=>{const c=Cam.counter(kind);let t=0;for(let i=1;i<seq.length;i++)for(let k=0;k<30;k++){t+=33;c.feed(fig(kind,seq[i-1]+(seq[i]-seq[i-1])*k/30),t)}return c.state};
test('counts full squats, tells depth, leaves out half reps',()=>{let s=play('Squat',[175,80,175,80,175,175]);assert.deepEqual([s.reps,s.deep,s.short],[2,2,0]);s=play('Squat',[175,125,175,125,175,175]);assert.deepEqual([s.reps,s.short],[0,2]);s=play('Squat',[175,103,175,175]);assert.deepEqual([s.reps,s.deep],[1,0])});
test('counts the other moves at the right end',()=>{assert.equal(play('Push-up',[170,75,170,75,170,170]).reps,2);assert.equal(play('Deadlift',[95,175,95,175,95,175,175]).reps,3);assert.equal(play('Curl',[165,45,165,45,165]).reps,2);assert.equal(play('Overhead press',[75,170,75,170]).reps,2)});
test('ignores small shakes and a missing person',()=>{assert.equal(play('Squat',[175,165,175,160,175]).reps,0);const c=Cam.counter('Squat');c.feed(null,1);assert.equal(c.state.seen,false)});
