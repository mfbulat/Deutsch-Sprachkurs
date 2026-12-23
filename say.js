// Что тренажёр читает вслух после проверки: только правильный немецкий, без русского текста и ярлыков.
// ZT_SAY.lines(q)   — все строки задания (для кнопки «послушать»), [] = молчать
// ZT_SAY.auto(q, a) — что звучит само сразу после ответа a
(function(root){
const CYR=/[а-яё]/i, AUTO_MAX=140, AUTO_ROWS=3;
const isGerman=s=>/[a-zäöüß]{2}/i.test(s)&&!CYR.test(s);
const upFirst=s=>s.charAt(0).toUpperCase()+s.slice(1);
const quoted=s=>{const m=s.match(/„([^“]+)“/);return m&&isGerman(m[1])?[m[1]]:[]};

// Слово в пропуске пишется с большой буквы, если пропуск начинает предложение («___ du nach Wien?»)
function atStart(before,after){return /[.!?]/.test(after)&&/(^|[.!?]\s+)(–\s*)?„?$/.test(before)}
function fill(text,words){
 const p=text.split('___');let s=p[0];
 for(let i=1;i<p.length;i++){const w=words[i-1]||'';s+=(atStart(s,p.slice(i).join(''))?upFirst(w):w)+p[i]}
 return s;
}
// Варианты вида «von … bis» закрывают несколько пропусков
function splitOption(o,gaps){const p=o.split(' … ');return gaps>1&&p.length===gaps?p:[o]}

const clean=s=>s.replace(/<[^>]+>/g,'').replace(/\s*\([^)]*\)/g,'').replace(/\s*[→←]\s*/g,', ').replace(/ — /g,' ').replace(/\s+([.,!?:])/g,'$1').replace(/\s+/g,' ').trim();
// Строка задания с пропуском, без инструкции «Ergänzen Sie …:»
function stem(q){
 const l=(q.q||'').split('\n').filter(x=>x.includes('___')).pop();if(!l)return null;
 const c=l.indexOf(': ');
 return (c>=0&&!l.slice(0,c).includes('___')?l.slice(c+2):l).replace(/^Wie heißt der Plural\?\s*/,'');
}
const german=list=>[...new Set(list.map(clean).filter(isGerman))];

function rowLine([text,right]){
 if(text.includes('___'))return fill(text,[right]);
 if(/^(der|die|das)$/.test(right)&&!/\s/.test(text))return right+' '+text;
 if(/^(Nominativ|Akkusativ|Dativ)$/.test(right))return text;
 return ''; // ответ — грамматический ярлык (trennbar, -en, mit ge-)
}
function lines(q){
 if(q.say===false)return [];
 if(q.say)return [].concat(q.say);
 const s=stem(q);
 switch(q.t){
  case 'mc':{
   if(/passt nicht/.test(q.q))return [];
   if(q.optsTranslated||CYR.test(q.o[q.a]))return quoted(q.q);
   if(s)return german([fill(s,splitOption(q.o[q.a],s.split('___').length-1))]);
   return isGerman(q.o[q.a])?german([q.o[q.a]]):quoted(q.q)}
  case 'tf':{if(!q.a)return [];const l=q.q.split('\n');return l.length>1?german([l.slice(1).join(' ')]):quoted(q.q)}
  case 'fill':{const r=q.show||q.a[0];return german([s?fill(s,[r]):r])}
  case 'short':case 'order':return [q.show];
  case 'multi':return german([fill(s,q.a.map((x,k)=>q.show?q.show[k]:x[0])).replace(/er\/sie\/es/g,'er').replace(/sie\/Sie/g,'sie').replace(/(→ [^,]+), /g,'$1 · ')])
    .flatMap(x=>x.split(/\s*·\s*/)).filter(Boolean);
  case 'sel':return german(q.rows.map(rowLine));
  case 'gap':return german([q.parts.map((p,k)=>p+(q.a[k]||'')).join('')]);
  case 'read':return german(q.rows.filter(r=>r[1]).map(r=>r[0]));
  case 'essay':return [q.model];
 }
 return []; // listen: у задания свой плеер
}
function auto(q,a){
 if(['gap','read','essay','listen'].includes(q.t))return []; // длинное — только по кнопке
 if(q.t==='sel'&&q.say===undefined){
  const wrong=q.rows.filter((r,k)=>!a||a[k]!==r[1]);
  return german((wrong.length?wrong:q.rows).map(rowLine)).slice(0,AUTO_ROWS);
 }
 const l=lines(q);
 return l.join(' ').length<=AUTO_MAX?l:[];
}
root.ZT_SAY={lines,auto,fill,atStart,splitOption,upFirst};
})(typeof window!=='undefined'?window:globalThis);
