// Переключатель языка интерфейса: исходный интерфейс на английском, русский — перевод текстовых узлов
(function(){
const EXACT={
 'Zwischentest A1 — textbook & trainer':'Zwischentest A1 — учебник и тренажёр',
 'TEXTBOOK · theory + exercises by topic':'УЧЕБНИК · теория + упражнения по темам',
 'FLASHCARDS · all vocabulary from lessons 1–9':'КАРТОЧКИ · вся лексика уроков 1–9',
 'FLASHCARDS · all vocabulary from the lessons':'КАРТОЧКИ · вся лексика уроков',
 'PRACTICE TESTS · exam simulation':'ПРОБНЫЕ ТЕСТЫ · симуляция экзамена',
 'Tests':'Тесты','Result':'Результат','Try again':'Ещё раз','Course scale: 86% sehr gut, 74% gut, 62% befriedigend, 50% genügend. The essay is not included in the percentage; the teacher grades it.':'Шкала курса: 86% sehr gut, 74% gut, 62% befriedigend, 50% genügend. Сочинение в процент не входит — его оценивает преподаватель.','All questions':'Все вопросы','Continue where you stopped:':'Продолжить с места остановки:','Continue exercises →':'Продолжить упражнения →',
 'Theory':'Теория','Exercises':'Упражнения','Exam':'Экзамен','Practice':'Учебный','Continue':'Продолжить','Review':'Разбор',
 'New mix':'Новый микс','Mix of all chapters':'Микс по всем главам','How to use':'Как пользоваться',
 'Exit':'Выйти','Next →':'Дальше →','← Back':'← Назад','Check':'Проверить','Finish':'Завершить','Copy for Claude':'Скопировать для Claude',
 'Next page →':'Следующая страница →','Submit':'Сдать','Reset':'Сбросить','Transcript':'Текст','Transcript:':'Текст:',
 'Practice mode':'Учебный режим','Exam · no going back':'Экзамен · назад нельзя','Chapter theory (open)':'Теория главы (открыть)',
 'Contents':'К оглавлению','All tests':'К списку тестов','Start over':'Пройти заново','Practise my mistakes':'Повторить только ошибки','Copy mistakes for Claude':'Скопировать ошибки для Claude',
 'Review':'Разбор','Correct':'Верно','Wrong':'Неверно','Checklist:':'Чек-лист:','Model answer:':'Образец:','Your answer:':'Твой ответ:','Correct answer:':'Правильно:',
 '— (no answer)':'— (нет ответа)','Check with the list or send it to Claude':'Проверь по списку или пришли Claude',
 'Tap the words in order':'Нажимайте на слова по порядку','Choose …':'Выбрать …','Answer':'Ответ','Listening':'Аудирование',
 'Unlimited plays':'Слушать можно сколько угодно','Speech synthesis is not available in this browser':'Синтез речи недоступен в этом браузере',
 'Pick a gap (red frame), then a word. Tap a filled gap again to clear it.':'Выберите пропуск (красная рамка), затем слово. Нажмите на заполненный пропуск ещё раз, чтобы очистить.',
 'Unfinished attempt':'Есть незаконченная попытка','Unfinished mix':'Есть незаконченный микс','Textbook':'Учебник','Goal:':'Цель:',
 'Flashcards':'Карточки','Type the answer (German with article)':'Вводить ответ (по-немецки, с артиклем)','Back':'Назад','✕ Don’t know':'✕ Не знаю','✓ Know':'✓ Знаю','Tap the card to flip':'Нажми на карточку, чтобы перевернуть',
 'Repeat the ones I didn’t know':'Повторить незнакомые','Whole deck again':'Всю колоду заново','All lesson words':'Все слова уроков',
 'Hard words (“don’t know”)':'Трудные слова («не знаю»)','Hard words':'Трудные слова','No words in this deck':'В этой колоде нет слов',
 'Copied — paste it into the Claude chat':'Скопировано — вставь в чат с Claude','Copied — paste it into the chat':'Скопировано — вставь в чат',
 'Could not copy':'Не удалось скопировать','Copy not available':'Копирование недоступно','Loading …':'Загрузка …','Last result:':'Последний результат:','Last mix:':'Последний микс:','Known:':'Знаю:','To repeat:':'Повторить:','Colours:':'Цвета:','masculine ·':'мужской род ·','feminine ·':'женский род ·','neuter. Keys: Space = flip, ← = don’t know, → = know.':'средний род. Клавиши: пробел — перевернуть, ← — не знаю, → — знаю.','neuter. ':'средний род. ','neuter.':'средний род.','Keys: Space = flip, ← = don’t know, → = know.':'Клавиши: пробел — перевернуть, ← — не знаю, → — знаю.',
 // главы
 '1. Verbs in the present tense (Präsens)':'1. Глаголы в настоящем времени (Präsens)','2. können, möchten, mögen + sentence bracket':'2. können, möchten, mögen + рамка предложения',
 '3. Word order and questions':'3. Порядок слов и вопросы','4. Articles: der / die / das, ein / kein, nicht':'4. Артикли: der / die / das, ein / kein, nicht',
 '5. Accusative (Akkusativ)':'5. Akkusativ','6. Possessives (mein, dein, sein, ihr …) and family':'6. Притяжательные (mein, dein, sein, ihr …) и семья',
 '7. Plural':'7. Множественное число (Plural)','8. Numbers, prices, age':'8. Числа, цены, возраст','9. Time, days of the week, am / um / im':'9. Время, дни недели, am / um / im',
 '10. Introductions, du / Sie, forms':'10. Знакомство, du / Sie, анкета','11. Vocabulary: food, flat, office':'11. Лексика: еда, квартира, офис',
 '★ Core verbs: separable / inseparable':'★ Основа: глаголы с приставками',
 '16. aus / in / nach, time prepositions, years':'16. aus / in / nach, предлоги времени, годы','Say where you go and come from (nach Graz, in die Türkei, aus der Ukraine), when something happens (im Juli, am Montag, ab 10 Uhr) and read years (1578, 2021). Perfekt review.':'Говорить, куда едешь и откуда ты (nach Graz, in die Türkei, aus der Ukraine), когда что-то происходит (im Juli, am Montag, ab 10 Uhr), и читать годы (1578, 2021). Повторение Perfekt.','Seasons, months, travel (lesson 12)':'Времена года, месяцы, поездки (урок 12)',
 '14. Perfekt with haben':'14. Perfekt с haben','Talk about the past: Ich habe gestern gearbeitet. Form the Partizip II of regular, irregular, separable and -ieren verbs.':'Рассказывать о прошлом: Ich habe gestern gearbeitet. Образовывать Partizip II правильных, неправильных, отделяемых глаголов и глаголов на -ieren.','15. Perfekt with sein':'15. Perfekt с sein','Choose haben or sein: Ich bin nach Hamburg gefahren, but Ich habe ein Buch gelesen.':'Выбирать haben или sein: Ich bin nach Hamburg gefahren, но Ich habe ein Buch gelesen.','Perfekt: haben verbs (lesson 11)':'Perfekt: глаголы с haben (урок 11)','Perfekt: sein verbs (lesson 12)':'Perfekt: глаголы с sein (урок 12)',
 '13. Reading & listening practice':'13. Чтение и аудирование','Train the Lesen and Hören parts of the Abschlusstest: short texts, announcements, messages.':'Тренировка частей Lesen и Hören итогового теста: короткие тексты, объявления, сообщения.','12. Separable and inseparable verbs':'12. Глаголы с отделяемыми и неотделяемыми приставками',
 // тесты
 'Moodle training test':'Тренировка из Moodle','Practice test A':'Вариант A','Practice test B':'Вариант B','Practice test C':'Вариант C',
 // колоды
 'Greetings & introductions':'Приветствие и знакомство','Countries & languages':'Страны и языки','Jobs':'Профессии','Numbers & personal data':'Числа и анкета',
 'Family':'Семья','Flat & rooms':'Квартира и комнаты','Furniture & appliances':'Мебель и техника','Things (Ist das ein …?)':'Предметы (Ist das ein …?)',
 'Office & appointments':'Офис и встречи','Free time & hobbies':'Свободное время и хобби','Time: days, times of day, months':'Время: дни, части дня, месяцы',
 'Food & drinks':'Еда и напитки','Restaurant & shopping':'Ресторан и покупки','Key verbs':'Главные глаголы','Question words & small words':'Вопросительные и служебные слова',
 'Transport (lesson 10)':'Транспорт и багаж (урок 10)','Separable verbs (lesson 10)':'Глаголы с приставками (урок 10)',
 'Picture cards: clothes ★':'Карточки Linie 1: одежда ★','Picture cards: body & health ★':'Карточки Linie 1: тело и здоровье ★','Picture cards: city & transport ★':'Карточки Linie 1: город и транспорт ★'
};
const pl=(n,a,b,c)=>{n=+n;const m=n%10,k=n%100;return n+' '+(m===1&&k!==11?a:m>=2&&m<=4&&(k<12||k>14)?b:c)};
const PART=[
 [/^Question (\d+)$/,'Вопрос $1'],[/^Play$/,'Слушать'],[/^Pronounce$/,'Произнести'],[/^Your answer$/,'Твой ответ'],
 [/^([\d,]+) of (\d+) points$/,'$1 из $2 баллов'],
 [/^(\d+) days to the exam$/,(_,n)=>'до экзамена '+pl(n,'день','дня','дней')],[/^(\d+) chapters$/,(_,n)=>pl(n,'глава','главы','глав')],[/^(\d+) words$/,(_,n)=>pl(n,'слово','слова','слов')],[/^(\d+) tests$/,(_,n)=>pl(n,'тест','теста','тестов')],
 [/^question (\d+) of (\d+)$/,'вопрос $1 из $2'],[/^All questions · correct (\d+) · wrong (\d+)$/,'Все вопросы · верно $1 · ошибок $2'],[/^Unfinished attempt · question (\d+) of (\d+)$/,'Не закончено · вопрос $1 из $2'],
 [/^Question (\d+) of (\d+)$/,'Вопрос $1 из $2'],[/^Unanswered: (\d+)\. Submit anyway$/,'Без ответа: $1. Всё равно сдать'],
 [/^Plays left: (\d+)$/,'Осталось прослушиваний: $1'],[/^Partly: (\d+)%$/,'Частично: $1%'],[/^Sentences: (\d+) of 6$/,'Предложений: $1 из 6'],
 [/^Last result: $/,'Последний результат: '],[/^Last mix: $/,'Последний микс: '],[/^Result · /,'Результат · '],
 [/^Exercises \((\d+)\) →$/,'Упражнения ($1) →'],[/^(\d+) exercises$/,(_,n)=>pl(n,'упражнение','упражнения','упражнений')],[/^(\d+) tasks$/,(_,n)=>pl(n,'задание','задания','заданий')],[/^time (.+)$/,'время $1'],[/^of (\d+) points$/,'из $1 баллов'],
 [/^(\d+) words · known (\d+)$/,(_,n,k)=>pl(n,'слово','слова','слов')+' · знаю '+k],[/^Card (\d+) of (\d+) · known (\d+) · to repeat (\d+)$/,'Карточка $1 из $2 · знаю $3 · повторить $4'],
 [/^ of (\d+) points/,' из $1 баллов'],[/ · time /,' · время '],[/^Known: $/,'Знаю: '],[/^ · To repeat: $/,' · Повторить: '],
 [/^25 random textbook exercises — a new set every time · (\d+) exercises in the bank$/,'25 случайных упражнений из учебника — каждый раз новый набор · $1 упражнений в банке']
];
const GOALS={
 'Conjugate any verb: endings, special stems, vowel change, sein and haben.':'Правильно спрягать любой глагол: окончания, особые основы, смена гласной, sein и haben.',
 'Conjugate modal verbs, put the infinitive at the end, tell möchte from mag.':'Спрягать модальные глаголы, ставить инфинитив в конец, различать möchte и mag.',
 'Verb in second position: statements, inversion, W-questions, yes/no questions, ja / nein / doch.':'Глагол всегда на своём месте: утверждение, инверсия, W-вопрос, вопрос да/нет, ja / nein / doch.',
 'Guess the gender from clues; choose ein/kein and nicht/kein correctly.':'Угадывать род по признакам, правильно выбирать ein/kein и nicht/kein.',
 'Tell Nominativ from Akkusativ and never forget -en with masculine nouns.':'Понимать, где Nominativ, где Akkusativ, и не забывать -en у мужского рода.',
 'Pick the possessive by owner and the ending by noun.':'Выбирать притяжательное по владельцу и окончание по слову.',
 'Know the main plural groups and learn every noun with its plural.':'Знать основные группы и учить слова сразу с формой множественного числа.',
 'Read and write numbers, years and prices without mistakes.':'Без ошибок читать и писать числа, годы и цены.',
 'Tell the time officially and informally (incl. Austrian) and use the right preposition.':'Называть время официально и разговорно (в том числе по-австрийски) и ставить нужный предлог.',
 'Greet, say goodbye, choose du or Sie, answer questions about yourself.':'Здороваться, прощаться, выбирать du или Sie, отвечать на вопросы о себе.',
 'Know the most frequent topic words with their articles.':'Знать самые частые слова тем с артиклями.',
 'Split the prefix off correctly: Ich stehe um 7 Uhr auf. Know which prefixes never separate.':'Правильно отделять приставку: Ich stehe um 7 Uhr auf. Знать, какие приставки не отделяются.',
 'The same questions as Zwischentest (Training)':'Те же вопросы, что в Zwischentest (Training)','Same format as the real Zwischentest':'Формат настоящего Zwischentest',
 'Zwischentest format, a bit harder':'Формат Zwischentest, чуть сложнее'
};
Object.assign(EXACT,GOALS);
const HTML={
 howto_en:null
};
let lang='en';try{lang=localStorage.getItem('zt-lang')||'en'}catch(e){}
window.ZT_LANG=()=>lang;
function tr(s){
 if(lang!=='ru'||!s)return s;
 const lead=s.match(/^\s*/)[0],trail=s.match(/\s*$/)[0],core=s.trim();
 if(!core)return s;
 const one=c=>{if(EXACT[c])return EXACT[c];for(const [re,rep] of PART){if(re.test(c))return c.replace(re,rep)}return c};
 let r=one(core);
 if(r===core&&core.includes(' · '))r=core.split(' · ').map(x=>one(x.trim())).join(' · ');
 return lead+r+trail;
}
const SEEN=new WeakMap();
function walk(root){
 if(lang!=='ru')return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){const p=n.parentElement;if(!p||p.closest('.theory,.fb p,.passage,.prompt,.word,.tr,.tr2,.pl,.text,.mrow span,.opt,.chipw,.gap,script,style'))continue;const t=tr(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t}
 root.querySelectorAll&&root.querySelectorAll('[placeholder],[aria-label]').forEach(e=>{['placeholder','aria-label'].forEach(a=>{const v=e.getAttribute(a);if(v){const t=tr(v);if(t!==v)e.setAttribute(a,t)}})});
}
// блок «Как пользоваться» — целиком
const HOWTO_RU=`<h2>Как пользоваться</h2>
 <p><b>Учебник</b>: прочитай теорию главы, потом сделай упражнения. Во время упражнений теорию можно открыть сверху. Главы 1–5 самые важные.</p>
 <p><b>Карточки</b>: вся лексика уроков — переворачивай, отмечай «знаю / не знаю», повторяй трудные.</p>
 <p><b>Пробные тесты</b>. Экзамен: 60 минут, случайный порядок, назад нельзя, аудио максимум 2 раза. Учебный режим: проверка и объяснение сразу.</p>
 <p class="note">Аудио озвучивает синтезатор речи браузера. Кнопки ä ö ü ß под полями ввода вставляют буквы. На компьютере: клавиши 1–4 выбирают вариант, Enter — проверить / дальше.</p>`;
function howto(){if(lang!=='ru')return;document.querySelectorAll('section.paper').forEach(s=>{const h=s.querySelector('h2');if(h&&h.textContent.trim()==='How to use')s.innerHTML=HOWTO_RU})}
function subtitle(){if(lang!=='ru')return;const p=document.querySelector('#app > p.sub');if(p&&/^Deutsch-Sprachkurs 1 · Momente A1/.test(p.textContent))p.textContent='Deutsch-Sprachkurs 1 · Momente A1, уроки 1–12. Итоговый тест (Abschlusstest): понедельник 25.01 — грамматика, аудирование, чтение, письмо.'}
const obs=new MutationObserver(()=>{obs.disconnect();howto();subtitle();walk(document.body);start()});
function start(){obs.observe(document.body,{childList:true,subtree:true,characterData:true})}
// переключатель
function toggle(){
 const b=document.createElement('div');b.className='langsw';
 b.innerHTML=`<button data-l="en" class="${lang==='en'?'on':''}">EN</button><button data-l="ru" class="${lang==='ru'?'on':''}">RU</button>`;
 b.querySelectorAll('button').forEach(x=>x.onclick=()=>{try{localStorage.setItem('zt-lang',x.dataset.l)}catch(e){};location.reload()});
 document.body.appendChild(b);document.body.classList.add('has-langsw');
 document.documentElement.lang=lang==='ru'?'ru':'en';
}
const st=document.createElement('style');st.textContent='.langsw{position:absolute;top:18px;right:max(4vw,14px);z-index:8;display:flex;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--paper);box-shadow:0 6px 18px -12px rgba(0,0,0,.4)}.has-langsw .wrap{padding-top:64px}.langsw button{min-height:34px;min-width:42px;border:0;background:transparent;color:var(--ink);font:700 13px Archivo,sans-serif;cursor:pointer}.langsw button.on{background:var(--ink);color:var(--paper)}';
document.head.appendChild(st);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{toggle();howto();subtitle();walk(document.body);start()});else{toggle();howto();subtitle();walk(document.body);start()}
// toast тоже переводится через observer (он в body)
})();
