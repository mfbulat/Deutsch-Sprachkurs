// Язык интерфейса: в коде английские строки, ZT_TR переводит их на русский — точно или по образцу с числами
(function(){
let lang='en';try{lang=localStorage.getItem('zt-lang')||'en'}catch(e){}
const EXACT={
 // общее
 'Deutsch A1 — textbook and trainer':'Deutsch A1 — учебник и тренажёр','Close':'Закрыть','Back':'Назад','Menu':'Меню','Done':'Готово','Cancel':'Отмена','on':'вкл.','off':'выкл.',
 'Copied — paste it into the Claude chat':'Скопировано — вставь в чат с Claude','Could not copy':'Не удалось скопировать','Copy not available':'Копирование недоступно',
 // главная
 'The exam is today':'Экзамен сегодня','Continue':'Продолжить','Start':'Начать','Next chapter':'Следующая глава','Worth repeating':'Стоит повторить',
 'Textbook':'Учебник','Flashcards':'Карточки','Tests':'Тесты','Language':'Язык','How to use':'Как пользоваться',
 'Textbook: read the chapter theory, then do the exercises. While you practise, the theory is in the menu at the top right.':'Учебник: прочитай теорию главы, потом сделай упражнения. Во время упражнений теория лежит в меню справа вверху.',
 'Practice: tap an answer and it is checked at once; the correct sentence is read aloud. Tap the text or the button to go on.':'Учебный режим: нажми на вариант — он сразу проверяется, правильное предложение звучит вслух. Дальше — нажми на текст или на кнопку.',
 'Exam: 60 minutes, random order, no going back, audio at most twice. The clock stops when you leave.':'Экзамен: 60 минут, случайный порядок, назад нельзя, аудио максимум 2 раза. Если выйти, время останавливается.',
 'Flashcards: tap the card to see the translation. The menu switches the direction and typing the answer.':'Карточки: нажми на карточку, чтобы увидеть перевод. В меню можно сменить направление и включить ввод ответа.',
 'On a computer: keys 1–4 pick an answer, Enter checks and goes on. For cards: Space opens, ← don’t know, → know.':'На компьютере: клавиши 1–4 выбирают вариант, Enter проверяет и ведёт дальше. В карточках: пробел открывает, ← не знаю, → знаю.',
 'The voice is the browser’s speech synthesis. Final test (Abschlusstest): Monday 25.01 — grammar, listening, reading, writing.':'Голос — синтезатор речи браузера. Итоговый тест (Abschlusstest): понедельник 25.01 — грамматика, аудирование, чтение, письмо.',
 // оформление
 'Appearance':'Оформление','Theme':'Тема','Palette':'Палитра','Auto':'Авто','Light':'Светлая','Dark':'Тёмная',
 // главы и тесты
 'Continue exercises':'Продолжить','Start over':'Начать заново','Start over?':'Начать заново?','The unfinished attempt will be deleted.':'Незаконченная попытка будет удалена.','Last result':'Последний результат',
 'Mix of all chapters':'Микс по всем главам','25 random textbook exercises — a new set every time':'25 случайных упражнений из учебника — каждый раз новый набор','New mix':'Новый микс','Exam':'Экзамен','Practice':'Учебный режим',
 'Exam: 60 minutes, no going back, audio at most twice. Practice: every answer is checked at once.':'Экзамен: 60 минут, назад нельзя, аудио максимум 2 раза. Учебный режим: каждый ответ проверяется сразу.',
 // вопрос
 'Listen to the sentence':'Послушать предложение','Listen slowly':'Послушать медленно','Sound after an answer':'Звук после ответа','Sound after an answer: on':'Звук после ответа включён','Sound after an answer: off':'Звук после ответа выключен',
 'Check':'Проверить','Next':'Дальше','Finish':'Завершить','Submit':'Сдать','Skip':'Пропустить','Answer':'Ответ','Choose':'Выбрать','Gap':'Пропуск','Fill in':'Впиши ответы',
 'Correct':'Верно','Not quite':'Не совсем','Check yourself:':'Проверь себя:','Model answer:':'Образец:',
 'Tap the words in order':'Нажимай на слова по порядку','Pick a gap, then a word. Tap a filled gap twice to clear it.':'Выбери пропуск, потом слово. Чтобы очистить пропуск, нажми на него дважды.',
 'Play':'Слушать','Stop':'Остановить','Transcript':'Текст','The sound did not start':'Звук не включился',
 'Theory':'Теория','Show the answer':'Показать ответ','Try again':'Ещё раз','Previous question':'Предыдущий вопрос','All questions':'Все вопросы','Copy for Claude':'Скопировать для Claude',
 'correct':'верно','wrong':'ошибка','answered':'есть ответ','no answer':'нет ответа',
 'Skip this question?':'Пропустить вопрос?','Go on? Not everything is filled in.':'Идти дальше? Заполнено не всё.','You cannot come back to it in the exam.':'Вернуться к нему на экзамене нельзя.','Stay':'Остаться',
 'You cannot change your answers after this.':'После этого ответы уже не изменить.','Go to them':'К ним',
 'Leave the exam?':'Выйти из экзамена?','Leave the exam':'Выйти из экзамена','Leave':'Выйти','The clock stops and your answers are kept. You can continue later.':'Время остановится, ответы сохранятся. Продолжить можно позже.',
 'Question from the trainer':'Вопрос из тренажёра','Text:':'Текст:','My answer:':'Мой ответ:','My text:':'Мой текст:','Please explain:':'Объясни, пожалуйста:','— (no answer)':'— (нет ответа)',
 // результат
 'Result':'Результат','Review':'Разбор','Text':'Текст','mistakes':'работа над ошибками','Practise my mistakes':'Повторить ошибки','Copy mistakes for Claude':'Скопировать ошибки для Claude','Please go through my mistakes with me:':'Разбери со мной ошибки:',
 'Course scale: 86% sehr gut, 74% gut, 62% befriedigend, 50% genügend. The essay is not included in the percentage; the teacher grades it.':'Шкала курса: 86% sehr gut, 74% gut, 62% befriedigend, 50% genügend. Сочинение в процент не входит — его оценивает преподаватель.',
 // карточки
 'All lesson words':'Все слова уроков','Hard words':'Трудные слова','Know':'Знаю','Don’t know':'Не знаю','Tap to see the answer':'Нажми, чтобы увидеть ответ','Pronounce':'Послушать',
 'Direction':'Направление','Type the answer':'Вводить ответ','German, with the article':'По-немецки, с артиклем','words you know':'слов ты знаешь','To repeat':'Повторить','Repeat these words':'Повторить эти слова','Whole deck again':'Всю колоду заново',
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
 'Picture cards: clothes ★':'Карточки Linie 1: одежда ★','Picture cards: body & health ★':'Карточки Linie 1: тело и здоровье ★','Picture cards: city & transport ★':'Карточки Linie 1: город и транспорт ★',
 // цели глав и описания тестов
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
 'The same questions as Zwischentest (Training)':'Те же вопросы, что в Zwischentest (Training)','Grammar, words, listening, reading, writing':'Грамматика, слова, аудирование, чтение, письмо',
 'The same parts, a bit harder':'Те же части, чуть сложнее'
};
const pl=(n,a,b,c)=>{n=+n;const m=n%10,k=n%100;return n+' '+(m===1&&k!==11?a:m>=2&&m<=4&&(k<12||k>14)?b:c)};
const PART=[
 [/^(\d+) days to the exam$/,(_,n)=>pl(n,'день','дня','дней')+' до экзамена'],
 [/^(\d+) chapters$/,(_,n)=>pl(n,'глава','главы','глав')],[/^(\d+) words$/,(_,n)=>pl(n,'слово','слова','слов')],[/^(\d+) tests$/,(_,n)=>pl(n,'тест','теста','тестов')],[/^(\d+) tasks$/,(_,n)=>pl(n,'задание','задания','заданий')],
 [/^question (\d+) of (\d+)$/,'вопрос $1 из $2'],[/^Question (\d+) of (\d+)$/,'Вопрос $1 из $2'],[/^Question (\d+)$/,'Вопрос $1'],[/^(\d+) of (\d+)$/,'$1 из $2'],
 [/^Exercises \((\d+)\)$/,'Упражнения ($1)'],[/^Correct: (\d+) of (\d+)$/,'Верно: $1 из $2'],[/^Sentences: (\d+) of 6$/,'Предложений: $1 из 6'],[/^Plays left: (\d+)$/,'Осталось прослушиваний: $1'],
 [/^Unanswered: (\d+)$/,'Без ответа: $1'],[/^correct (\d+) · wrong (\d+)$/,'верно $1 · ошибок $2'],[/^answered (\d+) of (\d+)$/,'с ответом $1 из $2'],
 [/^([\d.,]+) of (\d+) points$/,'$1 из $2 баллов'],[/^time (.+)$/,'время $1']
];
window.ZT_LANG=()=>lang;
window.ZT_TR=s=>{
 if(lang!=='ru'||!s)return s;
 if(EXACT[s])return EXACT[s];
 for(const [re,to] of PART)if(re.test(s))return s.replace(re,to);
 return s;
};
document.documentElement.lang=lang==='ru'?'ru':'en';
})();
