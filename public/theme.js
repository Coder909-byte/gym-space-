/* Runs before the page draws, so the wrong colours never flash. */
(()=>{const r=document.documentElement,m=matchMedia('(prefers-color-scheme:dark)'),K='gym-theme',get=()=>{try{return localStorage.getItem(K)}catch{return null}};
const set=()=>{const d=(get()||(m.matches?'dark':'light'))=='dark';r.dataset.mode=d?'dark':'light';document.querySelector('meta[name=theme-color]').content=d?'#161616':'#ffffff'};
globalThis.Theme={dark:()=>r.dataset.mode=='dark',flip(){const v=this.dark()?'light':'dark';try{localStorage.setItem(K,v)}catch{}r.dataset.mode=v;document.querySelector('meta[name=theme-color]').content=v=='dark'?'#161616':'#ffffff'}};
set();m.addEventListener('change',set)})();
