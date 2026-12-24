// Что повторять и когда: ошибки (zt-err), карточки с интервалами (zt-srs), результаты глав (zt-stat), план дня (zt-plan).
// День — номер местного календарного дня: перевод часов на летнее время на него не влияет.
// Если часы ушли назад, сохранённые даты не переписываем: день «завтра» считаем сегодняшним, невозможно далёкий — ошибкой часов.
(function(root){
const STEPS=[1,3,7,14,30],NEW_PER_DAY=10,SESSION=30,KEEP=30;
const today=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const isObj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v),num=Number.isFinite;
const sameDay=(day,t)=>day===t||day===t+1;

/* ---------- хранилище: полное или испорченное не теряет того, что было ---------- */
const mem={}; // если место кончилось, новое значение живёт до закрытия страницы
function read(k){
 if(k in mem)return JSON.parse(mem[k]);
 let raw=null;try{raw=localStorage.getItem(k)}catch(e){}
 if(raw==null)return null;
 try{const v=JSON.parse(raw);if(isObj(v))return v}catch(e){}
 try{localStorage.setItem(k+'-bad',raw)}catch(e){} // нечитаемое откладываем в сторону
 return null;
}
function write(k,v){const s=JSON.stringify(v);try{localStorage.setItem(k,s);delete mem[k]}catch(e){mem[k]=s}}

/* ---------- ошибки: "L14:7" → {n: очередь, ok: день первого верного ответа или null} ---------- */
const mistake=e=>isObj(e)&&num(e.n)&&(e.ok==null||num(e.ok))?e:null;
function answer(id,i,right){
 const all=read('zt-err')||{},k=id+':'+i,e=mistake(all[k]),t=today();
 if(!right)all[k]={n:1+Object.values(all).reduce((m,x)=>mistake(x)?Math.max(m,x.n):m,0),ok:null};
 else if(!e)return;
 else if(e.ok!=null&&t>e.ok)delete all[k];          // второй верный день — задание уходит
 else if(e.ok==null||!sameDay(e.ok,t))e.ok=t;
 else return;
 write('zt-err',all);
}
// exists(id,i) отсеивает задания, которых больше нет
function mistakes(exists){
 const t=today(),all=Object.entries(read('zt-err')||{}).map(([k,e])=>{const c=k.lastIndexOf(':');return {ref:[k.slice(0,c),+k.slice(c+1)],e:mistake(e)}}).filter(x=>x.e&&exists(...x.ref)).sort((a,b)=>a.e.n-b.e.n);
 return {total:all.length,all:all.map(x=>x.ref),due:all.filter(({e})=>e.ok==null||!sameDay(e.ok,t)).map(x=>x.ref)};
}

/* ---------- результаты глав: последние 30 ответов, 0…1 ---------- */
function stat(id,g){const all=read('zt-stat')||{};all[id]=(Array.isArray(all[id])?all[id]:[]).concat(Math.round(g*100)/100).slice(-KEEP);write('zt-stat',all)}
function average(id){const l=(read('zt-stat')||{})[id],v=Array.isArray(l)?l.filter(num):[];return v.length<5?null:v.reduce((a,b)=>a+b,0)/v.length} // по 1–4 ответам не судим

/* ---------- карточки: слово → {s: ступень 0…4, d: день показа, l: день последнего ответа, n: день первого ответа} ---------- */
const card=e=>isObj(e)&&STEPS[e.s]&&num(e.d)?e:null;
const isDue=(e,t)=>e.d<=t||e.d>t+STEPS[4]+1;
const answeredToday=e=>!!e&&num(e.l)&&sameDay(e.l,today());
function mark(word,know){
 const all=read('zt-srs')||{},e=card(all[word]),t=today();
 if(know&&e&&(answeredToday(e)||!isDue(e,t)))return; // «знаю» раньше срока или второй раз за день ничего не меняет
 const s=know&&e?Math.min(e.s+1,STEPS.length-1):0;
 all[word]={s,d:t+STEPS[s],l:t};
 const first=e?e.n:t;if(num(first))all[word].n=first;
 write('zt-srs',all);
}
// слова на сегодня: сначала просроченные, потом новые в порядке колод
function todayWords(words){
 const all=read('zt-srs')||{},t=today(),due=[],fresh=[];
 words.forEach(w=>{const e=card(all[w]);if(!e)fresh.push(w);else if(isDue(e,t)&&!answeredToday(e))due.push([e.d>t?t:e.d,Math.random(),w])});
 const started=Object.values(all).filter(e=>card(e)&&num(e.n)&&sameDay(e.n,t)).length;
 return due.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]).concat(fresh.slice(0,Math.max(0,NEW_PER_DAY-started))).slice(0,SESSION);
}
const wordDone=w=>answeredToday(card((read('zt-srs')||{})[w]));

/* ---------- план дня: {day, step 0…3, topic, …} ---------- */
function plan(){
 const p=read('zt-plan'),t=today();
 if(p&&num(p.step)){if(p.day===t)return p;if(p.day===t+1){p.day=t;write('zt-plan',p);return p}}
 return {day:t,step:0};
}
// показанный план запоминаем, но не поверх плана «из будущего»: значит, сбились часы
const showPlan=p=>{const old=read('zt-plan');if(!(old&&num(old.day)&&old.day>today()))savePlan(p)};
const savePlan=p=>{if(p.day===today())write('zt-plan',p)}; // после полуночи вчерашний план не пишем

/* ---------- первый запуск: из старого прогресса ---------- */
function init(oldCards,chapters){
 const t=today();
 if(!read('zt-srs')){const all={};let k=0;Object.entries(oldCards).forEach(([w,v])=>{if(v<0)all[w]={s:0,d:t};else if(v>0)all[w]={s:1,d:t+1+k++%7}});write('zt-srs',all)}
 if(!read('zt-stat')){const all={};Object.entries(chapters()).forEach(([id,l])=>{if(l.length)all[id]=l.slice(-KEEP)});write('zt-stat',all)}
}
root.ZT_PROG={today,isObj,read,write,answer,mistakes,stat,average,mark,todayWords,wordDone,plan,savePlan,showPlan,init};
})(typeof window!=='undefined'?window:globalThis);
