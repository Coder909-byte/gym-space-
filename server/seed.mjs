/* Prints the SQL for what a new live site starts with: three news stories with real sources, and one challenge. No people, gyms or reviews. */
import{readFileSync}from'node:fs';
const g=await import('../public/core.js').then(()=>globalThis);new Function('globalThis','Gym',readFileSync(new URL('../public/data.js',import.meta.url),'utf8')+';globalThis.NEWS=SAMPLE.NEWS')(g,g.Gym);
const q=s=>`'${s.replace(/'/g,"''")}'`,row=(c,o)=>`INSERT OR IGNORE INTO docs(c,id,k,j) VALUES('${c}',${q(o.id)},'',${q(JSON.stringify(o))});`,T=Date.now();
g.NEWS.filter(x=>['rest','protein','sets'].includes(x.id)).forEach((x,i)=>console.log(row('news',{id:x.id,topic:x.k,title:x.t,sum:x.s,body:x.b,means:x.m,src:x.src,t:T-i*6e4})));
console.log(row('challenges',{id:'jan2027',name:'Twelve days in January',text:'Train on twelve different days this month. Short sessions count.',kind:'days',match:[],goal:12,t:Date.parse('2027-01-01T00:00:00+05:30'),end:Date.parse('2027-02-01T00:00:00+05:30')}));
