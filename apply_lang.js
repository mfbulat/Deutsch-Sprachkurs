// Switches the learning content to English when the interface language is EN
(function(){
let lang='en';try{lang=localStorage.getItem('zt-lang')||'en'}catch(e){}
if(lang!=='en')return;
const EX=window.EN_EX||{},XT=window.EN_EXTRA||{hint:{},check:{},opts:{}},TH=window.EN_THEORY||{};
const fix=c=>c==='— (без изменений)'?'— (no change)':c;
(window.TESTS||[]).concat(window.LESSONS||[]).forEach(t=>{
 if(TH[t.id])t.theory=TH[t.id];else if(t.theory_en)t.theory=t.theory_en;
 const ex=EX[t.id]||[];
 t.items.forEach((q,i)=>{
  if(ex[i])q.ex=ex[i];else if(q.ex_en)q.ex=q.ex_en;
  if(q.check_en)q.check=q.check_en;
  if(q.q)q.q=q.q.replace('(подчёркнутая часть)','(underlined part)').replace('(начни с „Am“)','(start with „Am“)').replace('(она)','(she)');
  const k=t.id+':'+i;
  if(XT.hint[k])q.hint=XT.hint[k];
  if(XT.check[k])q.check=XT.check[k];
  if(XT.opts[k]){q.o=XT.opts[k];q.optsTranslated=true} // these options are English, not German: never read them aloud
  if(q.c&&q.c.includes('— (без изменений)')){q.c=q.c.map(fix);q.rows=q.rows.map(r=>[r[0],fix(r[1])])}
 });
});
})();
