// Банк заданий пробных тестов
window.TESTS = [
 {
  "id": "orig",
  "title": "Moodle training test",
  "sub": "The same questions as Zwischentest (Training)",
  "items": [
   {
    "t": "mc",
    "q": "Tina ___ in Österreich.",
    "o": [
     "lebt",
     "lebst",
     "lebe",
     "leben"
    ],
    "a": 0,
    "ex": "Tina = sie (3-е лицо ед. ч.) → окончание <b>-t</b>: sie leb<b>t</b>. Для сравнения: ich leb<b>e</b>, du leb<b>st</b>, wir/sie leb<b>en</b>."
   },
   {
    "t": "fill",
    "q": "Finden Sie fünf Nomen und schreiben Sie sie mit Artikeln!",
    "grid": "GRAMUSEUMILUPITHEATERDRAKISCHWIMMBADPLORBARIZAUSSTELLUNGSUNG",
    "set": [
     "das museum",
     "das theater",
     "das schwimmbad",
     "die bar",
     "die ausstellung"
    ],
    "hint": "Через запятую: das Haus, die Tür, …",
    "show": "das Museum, das Theater, das Schwimmbad, die Bar, die Ausstellung",
    "ex": "gra<b>MUSEUM</b>ilupi<b>THEATER</b>draki<b>SCHWIMMBAD</b>plor<b>BAR</b>iz<b>AUSSTELLUNG</b>sung. Слова на <b>-um</b> → das; <b>-ung</b> → die; das Schwimmbad — сложное слово, артикль от последней части (das Bad). («das Bad» тоже есть в сетке, но целое слово — das Schwimmbad.)"
   },
   {
    "t": "multi",
    "q": "Konjugieren Sie „helfen“: ich ___, du ___, er/sie/es ___, wir ___, ihr ___, sie/Sie ___",
    "a": [
     [
      "helfe",
      "ich helfe"
     ],
     [
      "hilfst",
      "du hilfst"
     ],
     [
      "hilft",
      "er hilft",
      "sie hilft",
      "es hilft"
     ],
     [
      "helfen",
      "wir helfen"
     ],
     [
      "helft",
      "ihr helft"
     ],
     [
      "helfen",
      "sie helfen",
      "sie helfen"
     ]
    ],
    "ex": "helfen меняет гласную <b>e → i</b> только у <b>du и er/sie/es</b>: du h<b>i</b>lfst, er h<b>i</b>lft. Остальные формы с «e»."
   },
   {
    "t": "sel",
    "q": "Welcher Negativartikel passt?",
    "rows": [
     [
      "Ich kaufe ___ Schreibtischlampe.",
      "keine"
     ],
     [
      "Katja braucht ___ Wörterbuch.",
      "kein"
     ],
     [
      "Paul hat ___ Kühlschrank.",
      "keinen"
     ]
    ],
    "c": [
     "kein",
     "keinen",
     "keine"
    ],
    "ex": "После kaufen/brauchen/haben стоит Akkusativ. die Lampe → keine; das Wörterbuch → kein; der Kühlschrank → kein<b>en</b> (меняется только мужской род)."
   },
   {
    "t": "short",
    "q": "Schreiben Sie den Satz richtig!\nnach Portugal / du / kommen / Wann / ?",
    "a": [
     "wann kommst du nach portugal"
    ],
    "show": "Wann kommst du nach Portugal?",
    "ex": "W-Frage: W-слово (1) → <b>глагол (2)</b> → подлежащее. Глагол спрягаем: du komm<b>st</b>."
   },
   {
    "t": "gap",
    "q": "Ergänzen Sie den Text.",
    "parts": [
     "Katharina ist mein ",
     ". Vargas ist mein ",
     ". Ich spreche drei ",
     ". Ich komme aus Spanien, meine ",
     " ist Spanisch. Meine ",
     " kommt aus Kuba, mein Vater aus der Schweiz. Er ist ",
     " von Beruf. Ich bin ",
     " und möchte als Ärztin arbeiten. Ich habe zwei ",
     " : Mein ",
     " Felix ist 20 und meine ",
     " Hannah ist 22 Jahre alt."
    ],
    "bank": [
     "Vorname",
     "Familienname",
     "Sprachen",
     "Muttersprache",
     "Mutter",
     "Lehrer",
     "Studentin",
     "Geschwister",
     "Bruder",
     "Schwester"
    ],
    "a": [
     "Vorname",
     "Familienname",
     "Sprachen",
     "Muttersprache",
     "Mutter",
     "Lehrer",
     "Studentin",
     "Geschwister",
     "Bruder",
     "Schwester"
    ],
    "ex": "mein + der-слово (Vorname, Familienname, Bruder); meine + die-слово (Muttersprache, Mutter, Schwester). «drei/zwei ___» → мн. ч. (Sprachen, Geschwister). Er ist → Lehrer; Ich bin … als Ärztin → Studentin."
   },
   {
    "t": "short",
    "q": "Schreiben Sie den Satz richtig!\nparken / können / Hier / du / nicht / !",
    "a": [
     "hier kannst du nicht parken",
     "du kannst hier nicht parken"
    ],
    "show": "Hier kannst du nicht parken!",
    "ex": "Модальный глагол спрягается (du <b>kannst</b>) и стоит на 2-м месте, инфинитив (parken) — в конце. Hier с большой буквы → оно первое."
   },
   {
    "t": "tf",
    "q": "Ist das richtig?\nIch fahre. Du fliegst. Er geht.",
    "a": true,
    "ex": "Все формы верны. У fahren a→ä только du/er (du fährst), у ich — fahre."
   },
   {
    "t": "mc",
    "q": "Guten Tag, wie geht es ___? – Danke, Frau Müller, es geht mir heute sehr gut.",
    "o": [
     "Ihnen",
     "Sie",
     "dir",
     "sie"
    ],
    "a": 0,
    "ex": "Обращение на Sie (Guten Tag, Frau Müller) → Wie geht es <b>Ihnen</b>? На du → dir."
   },
   {
    "t": "mc",
    "q": "Du ___ Anna.",
    "o": [
     "heißt",
     "heißst",
     "heißeset",
     "heißen"
    ],
    "a": 0,
    "ex": "Основа на -ß/-s/-z → у du только <b>-t</b>: du heißt, du tanzt."
   },
   {
    "t": "essay",
    "q": "Thema: „Das bin ich“\nSchreiben Sie 6 Sätze! „Ich …“",
    "check": [
     "6 предложений, глагол на 2-м месте",
     "имя, страна, город, языки, учёба/работа, хобби",
     "существительные с большой буквы"
    ],
    "model": "Ich heiße Bulat. Ich komme aus Russland. Ich wohne in Klagenfurt. Ich spreche Russisch und Englisch. Ich bin Student und studiere Robotik. Ich lerne Deutsch."
   },
   {
    "t": "mc",
    "q": "Wie heißt der Artikel?\n___ Nichte",
    "o": [
     "der",
     "die",
     "das"
    ],
    "a": 1,
    "ex": "die Nichte — племянница (женщина → die). der Neffe — племянник."
   }
  ]
 },
 {
  "id": "A",
  "title": "Practice test A",
  "sub": "Grammar, words, listening, reading, writing",
  "items": [
   {
    "t": "mc",
    "q": "Woher ___ du? – Ich komme aus Russland.",
    "o": [
     "kommst",
     "kommt",
     "komme",
     "kommen"
    ],
    "a": 0,
    "ex": "du → окончание <b>-st</b>: du komm<b>st</b>."
   },
   {
    "t": "mc",
    "q": "Wir ___ in Klagenfurt.",
    "o": [
     "wohnen",
     "wohnt",
     "wohnst",
     "wohne"
    ],
    "a": 0,
    "ex": "wir → <b>-en</b> (как инфинитив): wir wohn<b>en</b>."
   },
   {
    "t": "multi",
    "q": "Konjugieren Sie „sprechen“: ich ___, du ___, er/sie/es ___, wir ___, ihr ___, sie/Sie ___",
    "a": [
     [
      "spreche",
      "ich spreche"
     ],
     [
      "sprichst",
      "du sprichst"
     ],
     [
      "spricht",
      "er spricht",
      "sie spricht",
      "es spricht"
     ],
     [
      "sprechen",
      "wir sprechen"
     ],
     [
      "sprecht",
      "ihr sprecht"
     ],
     [
      "sprechen",
      "sie sprechen",
      "sie sprechen"
     ]
    ],
    "ex": "sprechen: e → i только у du и er/sie/es (du spr<b>i</b>chst, er spr<b>i</b>cht). ihr sprecht — без смены гласной."
   },
   {
    "t": "mc",
    "q": "Er ___ jeden Tag acht Stunden. (arbeiten)",
    "o": [
     "arbeitet",
     "arbeit",
     "arbeitst",
     "arbeiten"
    ],
    "a": 0,
    "ex": "Основа на <b>-t/-d</b> (arbeit-) → вставляем <b>e</b> перед окончанием: du arbeit<b>est</b>, er arbeit<b>et</b>, ihr arbeit<b>et</b>."
   },
   {
    "t": "fill",
    "q": "Was ___ du gern? (lesen)",
    "a": [
     "liest"
    ],
    "ex": "lesen меняет гласную <b>e → ie</b> у du/er: du l<b>ie</b>st, er l<b>ie</b>st. Основа на -s, поэтому у du только <b>-t</b> (не «liesst»)."
   },
   {
    "t": "mc",
    "q": "Ihr ___ sehr nett! (sein)",
    "o": [
     "seid",
     "sind",
     "seit",
     "bist"
    ],
    "a": 0,
    "ex": "sein: ich bin, du bist, er ist, wir sind, <b>ihr seid</b>, sie/Sie sind. Не путай с «seit» (предлог «с, начиная с»)."
   },
   {
    "t": "mc",
    "q": "___ du Kinder? – Ja, zwei Töchter.",
    "o": [
     "Hast",
     "Habst",
     "Hat",
     "Haben"
    ],
    "a": 0,
    "ex": "haben: ich habe, <b>du hast</b>, er hat, wir haben, ihr habt, sie haben. Форма «habst» не существует."
   },
   {
    "t": "sel",
    "q": "Ergänzen Sie „mögen“.",
    "rows": [
     [
      "Ich ___ Kaffee.",
      "mag"
     ],
     [
      "Du ___ keine Milch, oder?",
      "magst"
     ],
     [
      "Wir ___ Pizza.",
      "mögen"
     ],
     [
      "___ ihr Fisch?",
      "mögt"
     ]
    ],
    "c": [
     "mag",
     "magst",
     "mögen",
     "mögt"
    ],
    "ex": "mögen: ich <b>mag</b>, du <b>magst</b>, er <b>mag</b> (ich и er одинаковые, без окончания!), wir <b>mögen</b>, ihr <b>mögt</b>, sie <b>mögen</b>."
   },
   {
    "t": "mc",
    "q": "Ich habe Hunger. Ich ___ eine Pizza, bitte.",
    "o": [
     "möchte",
     "magst",
     "möchtest",
     "mögen"
    ],
    "a": 0,
    "ex": "<b>möchten</b> = «хотел бы» — заказ, желание сейчас. <b>mögen</b> = «люблю, нравится» вообще. В кафе/ресторане — möchte."
   },
   {
    "t": "mc",
    "q": "___ du schwimmen? – Ja, aber nicht so gut.",
    "o": [
     "Kannst",
     "Kann",
     "Könnt",
     "Können"
    ],
    "a": 0,
    "ex": "können: ich kann, <b>du kannst</b>, er kann, wir können, ihr könnt, sie können. В вопросе да/нет глагол на 1-м месте."
   },
   {
    "t": "order",
    "q": "Ordnen Sie den Satz.",
    "w": [
     "du",
     "Wo",
     "wohnst",
     "?"
    ],
    "a": [
     "wo wohnst du"
    ],
    "show": "Wo wohnst du?",
    "ex": "W-Frage: W-слово → глагол → подлежащее."
   },
   {
    "t": "order",
    "q": "Ordnen Sie den Satz.",
    "w": [
     "kann",
     "heute",
     "Ich",
     "kommen",
     "nicht",
     "."
    ],
    "a": [
     "ich kann heute nicht kommen",
     "heute kann ich nicht kommen"
    ],
    "show": "Ich kann heute nicht kommen.",
    "ex": "Рамка (Satzklammer): <b>kann</b> на 2-м месте, <b>kommen</b> в конце. Если первым поставить heute — подлежащее переходит за глагол: Heute kann ich nicht kommen."
   },
   {
    "t": "order",
    "q": "Ordnen Sie den Satz.",
    "w": [
     "aus",
     "Sie",
     "Kommen",
     "Österreich",
     "?"
    ],
    "a": [
     "kommen sie aus österreich"
    ],
    "show": "Kommen Sie aus Österreich?",
    "ex": "Вопрос да/нет (Ja/Nein-Frage): глагол на <b>1-м месте</b>, потом подлежащее."
   },
   {
    "t": "short",
    "q": "Schreiben Sie den Satz richtig!\nam Wochenende / möchten / ich / ins Kino / gehen",
    "a": [
     "ich möchte am wochenende ins kino gehen",
     "am wochenende möchte ich ins kino gehen",
     "ins kino möchte ich am wochenende gehen"
    ],
    "show": "Ich möchte am Wochenende ins Kino gehen.",
    "ex": "1) Спрягаем: ich <b>möchte</b>. 2) möchte — на 2-м месте, <b>gehen</b> — в конец. Можно начать с «Am Wochenende», тогда: Am Wochenende möchte ich ins Kino gehen."
   },
   {
    "t": "short",
    "q": "Schreiben Sie den Satz richtig! (Ja/Nein-Frage)\nPeter / Deutsch / sprechen / gut / ?",
    "a": [
     "spricht peter gut deutsch",
     "spricht peter deutsch gut"
    ],
    "show": "Spricht Peter gut Deutsch?",
    "ex": "Вопрос да/нет → глагол первым. Peter = er → spr<b>i</b>cht (e→i). → Spricht Peter gut Deutsch?"
   },
   {
    "t": "mc",
    "q": "Wie ___ Sie? – Mein Name ist Weber.",
    "o": [
     "heißen",
     "heißt",
     "heiße",
     "heißst"
    ],
    "a": 0,
    "ex": "Sie (вежливое) → форма как у wir/sie: Sie heiß<b>en</b>."
   },
   {
    "t": "mc",
    "q": "Hallo Lisa! Wie geht es ___?",
    "o": [
     "dir",
     "Ihnen",
     "du",
     "Sie"
    ],
    "a": 0,
    "ex": "Hallo + имя → на «du» → Wie geht es <b>dir</b>? (На «Sie» — Ihnen.)"
   },
   {
    "t": "mc",
    "q": "„Kommst du heute nicht?“ – „___, ich komme.“",
    "o": [
     "Doch",
     "Ja",
     "Nein",
     "Nicht"
    ],
    "a": 0,
    "ex": "На вопрос с отрицанием (nicht/kein) положительный ответ — <b>doch</b>: «Doch, ich komme» = «Да нет, приду!»."
   },
   {
    "t": "sel",
    "q": "Sortieren Sie: der, die oder das?",
    "rows": [
     [
      "Wohnung",
      "die"
     ],
     [
      "Tisch",
      "der"
     ],
     [
      "Bett",
      "das"
     ],
     [
      "Lampe",
      "die"
     ],
     [
      "Stuhl",
      "der"
     ],
     [
      "Sofa",
      "das"
     ]
    ],
    "c": [
     "der",
     "die",
     "das"
    ],
    "ex": "die Wohnung (-ung всегда die), der Tisch, das Bett, die Lampe, der Stuhl, das Sofa. Артикли учим вместе со словом!"
   },
   {
    "t": "mc",
    "q": "Wie heißt der Artikel?\n___ Kühlschrank",
    "o": [
     "der",
     "die",
     "das"
    ],
    "a": 0,
    "ex": "kühl + <b>der</b> Schrank → <b>der</b> Kühlschrank. В сложном слове артикль от последнего слова."
   },
   {
    "t": "mc",
    "q": "Wie heißt der Artikel?\n___ Haustür",
    "o": [
     "die",
     "der",
     "das"
    ],
    "a": 0,
    "ex": "das Haus + <b>die</b> Tür → <b>die</b> Haustür."
   },
   {
    "t": "multi",
    "q": "Ergänzen Sie (ein/das): Das ist ___ Handy. ___ Handy ist sehr teuer.",
    "a": [
     [
      "ein"
     ],
     [
      "das"
     ]
    ],
    "ex": "Первое упоминание — неопределённый артикль (<b>ein</b> Handy). Дальше говорим о конкретном → определённый (<b>Das</b> Handy)."
   },
   {
    "t": "sel",
    "q": "kein, keine oder keinen?",
    "rows": [
     [
      "Ich habe ___ Auto.",
      "kein"
     ],
     [
      "Er hat heute ___ Zeit.",
      "keine"
     ],
     [
      "Wir haben ___ Kinder.",
      "keine"
     ],
     [
      "Sie hat ___ Computer.",
      "keinen"
     ]
    ],
    "c": [
     "kein",
     "keine",
     "keinen"
    ],
    "ex": "После haben — Akkusativ. das Auto → kein; die Zeit → keine; мн. ч. → keine; der Computer → kein<b>en</b>."
   },
   {
    "t": "mc",
    "q": "Ich brauche ___ Computer.",
    "o": [
     "einen",
     "ein",
     "eine",
     "einem"
    ],
    "a": 0,
    "ex": "der Computer, brauchen + Akkusativ → <b>einen</b>. В Akkusativ меняется только мужской род: der→den, ein→einen."
   },
   {
    "t": "mc",
    "q": "Siehst du ___ Tisch?",
    "o": [
     "den",
     "der",
     "die",
     "das"
    ],
    "a": 0,
    "ex": "der Tisch, sehen + Akkusativ → <b>den</b> Tisch."
   },
   {
    "t": "sel",
    "q": "Nominativ oder Akkusativ? (подчёркнутая часть)",
    "rows": [
     [
      "<u>Der Mann</u> kauft einen Tisch.",
      "Nominativ"
     ],
     [
      "Der Mann kauft <u>einen Tisch</u>.",
      "Akkusativ"
     ],
     [
      "Die Kinder essen <u>den Apfel</u>.",
      "Akkusativ"
     ],
     [
      "<u>Das Buch</u> ist gut.",
      "Nominativ"
     ]
    ],
    "c": [
     "Nominativ",
     "Akkusativ"
    ],
    "ex": "<b>Nominativ</b> — кто/что делает (Wer? Was?). <b>Akkusativ</b> — объект действия (Wen? Was?). После <b>sein</b> всегда Nominativ."
   },
   {
    "t": "fill",
    "q": "Wir suchen ___ Wohnung. (ein/eine/einen)",
    "a": [
     "eine"
    ],
    "ex": "die Wohnung → в Akkusativ женский род не меняется: <b>eine</b> Wohnung."
   },
   {
    "t": "mc",
    "q": "Das ist Anna und das ist ___ Bruder Tom.",
    "o": [
     "ihr",
     "sein",
     "ihre",
     "seine"
    ],
    "a": 0,
    "ex": "Брат <b>Анны</b> (она) → <b>ihr</b>. Bruder — der → без окончания: ihr Bruder."
   },
   {
    "t": "mc",
    "q": "Das ist Paul und das ist ___ Frau Maria.",
    "o": [
     "seine",
     "sein",
     "ihre",
     "ihr"
    ],
    "a": 0,
    "ex": "Жена <b>Пауля</b> (он) → <b>sein</b>; Frau — die → sein<b>e</b> Frau."
   },
   {
    "t": "mc",
    "q": "Herr Müller, ist das ___ Tasche?",
    "o": [
     "Ihre",
     "Ihr",
     "deine",
     "Ihren"
    ],
    "a": 0,
    "ex": "Обращение на Sie → притяжательное <b>Ihr</b> (с большой буквы). die Tasche → Ihr<b>e</b>."
   },
   {
    "t": "mc",
    "q": "Ich suche ___ Kuli.",
    "o": [
     "meinen",
     "mein",
     "meine",
     "meiner"
    ],
    "a": 0,
    "ex": "der Kuli, suchen + Akkusativ → mein<b>en</b> (как einen)."
   },
   {
    "t": "mc",
    "q": "Die Mutter von meiner Mutter ist meine ___.",
    "o": [
     "Großmutter",
     "Tante",
     "Schwester",
     "Nichte"
    ],
    "a": 0,
    "ex": "Мать матери — <b>die Großmutter</b> (die Oma). die Tante — тётя, die Nichte — племянница."
   },
   {
    "t": "multi",
    "q": "Wie heißt der Plural? das Kind → die ___ · die Frau → die ___ · das Foto → die ___ · der Stuhl → die ___",
    "show": ["Kinder", "Frauen", "Fotos", "Stühle"],
    "a": [
     [
      "kinder",
      "die kinder"
     ],
     [
      "frauen",
      "die frauen"
     ],
     [
      "fotos",
      "die fotos"
     ],
     [
      "stühle",
      "die stühle"
     ]
    ],
    "ex": "das Kind → Kind<b>er</b>; die Frau → Frau<b>en</b> (большинство die-слов: -en/-n); das Foto → Foto<b>s</b> (часто у слов на -o, -a, -i); der Stuhl → St<b>ü</b>hl<b>e</b>."
   },
   {
    "t": "mc",
    "q": "Ich habe zwei ___.",
    "o": [
     "Brüder",
     "Bruders",
     "Bruderen",
     "Brudern"
    ],
    "a": 0,
    "ex": "der Bruder → die Br<b>ü</b>der (только умлаут, как der Vater → die Väter, die Mutter → die Mütter)."
   },
   {
    "t": "mc",
    "q": "47 =",
    "o": [
     "siebenundvierzig",
     "vierundsiebzig",
     "vierzigsieben",
     "siebzigvier"
    ],
    "a": 0,
    "ex": "В немецком <b>сначала единицы, потом десятки</b>: 47 = sieben-und-vierzig."
   },
   {
    "t": "fill",
    "q": "Schreiben Sie die Zahl in Worten: 365",
    "a": [
     "dreihundertfünfundsechzig"
    ],
    "ex": "300 = dreihundert, 65 = fünfundsechzig → <b>dreihundertfünfundsechzig</b> (одним словом)."
   },
   {
    "t": "mc",
    "q": "Was kostet der Tisch? – 129 €",
    "o": [
     "hundertneunundzwanzig Euro",
     "hundertzweiundneunzig Euro",
     "einhundertzwanzigneun Euro",
     "neunhundertzwölf Euro"
    ],
    "a": 0,
    "ex": "129 = (ein)hundert + neunundzwanzig."
   },
   {
    "t": "mc",
    "q": "Wie spät ist es? (informell) – 14:30",
    "o": [
     "halb drei",
     "halb zwei",
     "Viertel nach zwei",
     "zwei Uhr halb"
    ],
    "a": 0,
    "ex": "<b>halb</b> = половина <b>до следующего</b> часа: 14:30 = halb <b>drei</b> (как по-русски «половина третьего»)."
   },
   {
    "t": "mc",
    "q": "Wie spät ist es? (informell) – 9:45",
    "o": [
     "Viertel vor zehn",
     "Viertel nach neun",
     "Viertel vor neun",
     "halb zehn"
    ],
    "a": 0,
    "ex": "9:45 = Viertel vor zehn. В Австрии говорят также <b>dreiviertel zehn</b> (как на слайде с часами)."
   },
   {
    "t": "mc",
    "q": "Wie spät ist es? (offiziell) – 20:15",
    "o": [
     "zwanzig Uhr fünfzehn",
     "acht Uhr fünfzehn",
     "Viertel nach zwanzig",
     "zwanzig Uhr Viertel"
    ],
    "a": 0,
    "ex": "Официально (радио, вокзал): часы + <b>Uhr</b> + минуты, 24 часа: zwanzig Uhr fünfzehn. Неофициально: Viertel nach acht."
   },
   {
    "t": "sel",
    "q": "am, um oder im?",
    "rows": [
     [
      "___ Montag",
      "am"
     ],
     [
      "___ 8 Uhr",
      "um"
     ],
     [
      "___ Abend",
      "am"
     ],
     [
      "___ Juli",
      "im"
     ]
    ],
    "c": [
     "am",
     "um",
     "im"
    ],
    "ex": "<b>am</b> + день/часть дня (am Montag, am Abend; но <b>in der</b> Nacht); <b>um</b> + время на часах; <b>im</b> + месяц/время года."
   },
   {
    "t": "mc",
    "q": "Der Kurs ist ___ 17 ___ 19:30 Uhr.",
    "o": [
     "von … bis",
     "um … bis",
     "am … bis",
     "von … um"
    ],
    "a": 0,
    "ex": "Промежуток времени: <b>von</b> … <b>bis</b> («с … до»)."
   },
   {
    "t": "mc",
    "q": "___ kostet die Lampe? – 30 Euro.",
    "o": [
     "Wie viel",
     "Wie",
     "Was viel",
     "Wann"
    ],
    "a": 0,
    "ex": "Цена: <b>Wie viel</b> kostet …? (также: Was kostet …?)"
   },
   {
    "t": "read",
    "title": "Lesen",
    "q": "Lesen Sie den Text. Richtig oder falsch?",
    "text": "Hallo, ich heiße Lena Berger. Ich bin 24 Jahre alt und komme aus Graz. Jetzt wohne ich in Klagenfurt. Ich studiere Informatik an der Universität. Am Vormittag habe ich Vorlesungen, am Nachmittag arbeite ich in einem Café. Ich spreche Deutsch, Englisch und Italienisch. Am Wochenende spiele ich gern Tennis oder ich fahre an den Wörthersee. Ich habe einen Bruder, er heißt Jakob. Er ist Koch von Beruf und wohnt in Wien.",
    "rows": [
     [
      "Lena kommt aus Klagenfurt.",
      false
     ],
     [
      "Lena ist Studentin.",
      true
     ],
     [
      "Am Nachmittag hat Lena Vorlesungen.",
      false
     ],
     [
      "Lena spricht drei Sprachen.",
      true
     ],
     [
      "Jakob wohnt in Graz.",
      false
     ]
    ],
    "ex": "Lena kommt aus <b>Graz</b>, wohnt jetzt in Klagenfurt. Studiert → Studentin. Vorlesungen am <b>Vormittag</b>, am Nachmittag arbeitet <b>sie</b> im Café. Deutsch, Englisch, Italienisch = 3. Jakob ist Koch und wohnt in <b>Wien</b>."
   },
   {
    "t": "listen",
    "q": "Was bestellt die Frau?",
    "lines": [
     [
      "K",
      "Guten Tag! Was möchten Sie trinken?"
     ],
     [
      "F",
      "Ich nehme einen Tee mit Zitrone, bitte."
     ],
     [
      "K",
      "Möchten Sie auch etwas essen?"
     ],
     [
      "F",
      "Ja, ein Stück Apfelstrudel, bitte."
     ],
     [
      "K",
      "Gerne. Sonst noch etwas?"
     ],
     [
      "F",
      "Nein, danke. Das ist alles."
     ]
    ],
    "o": [
     "einen Tee und einen Apfelstrudel",
     "einen Kaffee und einen Apfelstrudel",
     "einen Tee mit Milch und eine Suppe",
     "ein Wasser und einen Apfelstrudel"
    ],
    "a": 0,
    "ex": "«Ich nehme einen Tee mit Zitrone» + «ein Stück Apfelstrudel»."
   },
   {
    "t": "listen",
    "q": "Wann sehen die zwei den Film?",
    "lines": [
     [
      "M",
      "Hallo Sabine, hast du am Freitag Zeit? Ich möchte ins Kino gehen."
     ],
     [
      "F",
      "Am Freitag? Nein, da kann ich leider nicht. Ich arbeite bis acht Uhr. Aber am Samstag habe ich Zeit."
     ],
     [
      "M",
      "Super! Der Film beginnt um Viertel nach sieben."
     ],
     [
      "F",
      "Gut, dann sehen wir uns um sieben vor dem Kino."
     ]
    ],
    "o": [
     "am Samstag um 19:15",
     "am Freitag um 19:15",
     "am Samstag um 20:00",
     "am Freitag um 20:00"
    ],
    "a": 0,
    "ex": "Freitag — sie arbeitet. Samstag hat sie Zeit. Film: <b>Viertel nach sieben</b> = 19:15 (встреча в 19:00 — ловушка)."
   },
   {
    "t": "listen",
    "q": "Richtig oder falsch?",
    "lines": [
     [
      "M",
      "Guten Tag! Mein Name ist Marco Rossi. Ich komme aus Italien, aus Rom. Ich bin Ingenieur von Beruf und arbeite jetzt in Villach. Ich bin verheiratet und habe zwei Kinder, eine Tochter und einen Sohn. Meine Frau ist Lehrerin. In meiner Freizeit koche ich gern und ich höre Musik."
     ]
    ],
    "rows": [
     [
      "Marco kommt aus Rom.",
      true
     ],
     [
      "Marco ist Lehrer von Beruf.",
      false
     ],
     [
      "Marco hat zwei Töchter.",
      false
     ],
     [
      "Marco kocht gern.",
      true
     ]
    ],
    "ex": "Lehrerin — его жена, он Ingenieur. Дети: eine Tochter und einen Sohn."
   },
   {
    "t": "gap",
    "q": "Im Restaurant. Ergänzen Sie.",
    "parts": [
     "Kellner: Guten Abend! Was ",
     " Sie trinken? — Gast: Ich ",
     " ein Mineralwasser. Und meine Frau ",
     " einen Orangensaft. — Kellner: Und was möchten Sie essen? — Gast: Ich nehme die Gemüsesuppe. Meine Frau ",
     " kein Fleisch, sie nimmt den Salat. … Gast: Wir möchten bitte zahlen. — Kellner: Das ",
     " 23 Euro 50."
    ],
    "bank": [
     "möchten",
     "nehme",
     "trinkt",
     "mag",
     "macht",
     "möchtest",
     "magst",
     "trinken"
    ],
    "a": [
     "möchten",
     "nehme",
     "trinkt",
     "mag",
     "macht"
    ],
    "ex": "Sie <b>möchten</b>; ich <b>nehme</b>; meine Frau (sie) <b>trinkt</b>; sie <b>mag</b> kein Fleisch (вообще не любит → mögen); «Das <b>macht</b> 23,50» — так говорят, называя сумму."
   },
   {
    "t": "sel",
    "q": "Anmeldung zum Deutschkurs. Was passt?",
    "rows": [
     [
      "Vorname: ___",
      "Lena"
     ],
     [
      "Familienname: ___",
      "Berger"
     ],
     [
      "Wohnort: ___",
      "Klagenfurt"
     ],
     [
      "PLZ: ___",
      "9020"
     ],
     [
      "Familienstand: ___",
      "ledig"
     ]
    ],
    "c": [
     "9020",
     "ledig",
     "Berger",
     "Klagenfurt",
     "Lena"
    ],
    "ex": "Vorname — имя, Familienname — фамилия, Wohnort — город, где живёшь, PLZ (Postleitzahl) — почтовый индекс (Klagenfurt 9020), Familienstand — семейное положение (ledig / verheiratet)."
   },
   {
    "t": "essay",
    "q": "Thema: „Meine Familie“\nSchreiben Sie 6 Sätze.",
    "check": [
     "6 предложений",
     "mein/meine правильно (mein Vater, meine Mutter, meine Eltern)",
     "глагол на 2-м месте, правильное окончание",
     "профессии и возраст: Er ist … von Beruf. Sie ist … Jahre alt."
    ],
    "model": "Meine Familie ist nicht groß. Mein Vater heißt Ivan und ist Ingenieur von Beruf. Meine Mutter ist Lehrerin. Ich habe eine Schwester. Sie ist 30 Jahre alt und wohnt in Moskau. Meine Eltern wohnen auch in Moskau."
   }
  ]
 },
 {
  "id": "B",
  "title": "Practice test B",
  "sub": "Grammar, words, listening, reading, writing",
  "items": [
   {
    "t": "mc",
    "q": "Was ___ ihr am Wochenende? (machen)",
    "o": [
     "macht",
     "machen",
     "machst",
     "mache"
    ],
    "a": 0,
    "ex": "ihr → <b>-t</b>: ihr mach<b>t</b>. Не путай: er macht и ihr macht одинаковые."
   },
   {
    "t": "mc",
    "q": "Tom ___ gern Pizza. (essen)",
    "o": [
     "isst",
     "esst",
     "esse",
     "essen"
    ],
    "a": 0,
    "ex": "essen: e → i у du/er: du <b>isst</b>, er <b>isst</b>. ihr esst — без смены."
   },
   {
    "t": "multi",
    "q": "Konjugieren Sie „fahren“: ich ___, du ___, er/sie/es ___, wir ___",
    "a": [
     [
      "fahre",
      "ich fahre"
     ],
     [
      "fährst",
      "du fährst"
     ],
     [
      "fährt",
      "er fährt",
      "sie fährt",
      "es fährt"
     ],
     [
      "fahren",
      "wir fahren"
     ]
    ],
    "ex": "fahren: <b>a → ä</b> только у du и er: du f<b>ä</b>hrst, er f<b>ä</b>hrt. Так же schlafen (du schläfst)."
   },
   {
    "t": "mc",
    "q": "Du ___ sehr gut! (tanzen)",
    "o": [
     "tanzt",
     "tanzst",
     "tanzest",
     "tanzen"
    ],
    "a": 0,
    "ex": "Основа на <b>-z</b> → у du только <b>-t</b>: du tanz<b>t</b> (как du heißt)."
   },
   {
    "t": "fill",
    "q": "Wie ___ du die Wohnung? (finden)",
    "a": [
     "findest"
    ],
    "ex": "Основа на <b>-d</b> → вставляем e: du find<b>est</b>, er find<b>et</b>."
   },
   {
    "t": "mc",
    "q": "Was ___ Sie von Beruf? (sein)",
    "o": [
     "sind",
     "ist",
     "seid",
     "bist"
    ],
    "a": 0,
    "ex": "Sie (вежл.) → <b>sind</b>. Was sind Sie von Beruf? – Ich bin Ingenieur."
   },
   {
    "t": "mc",
    "q": "Anna ___ heute keine Zeit. (haben)",
    "o": [
     "hat",
     "habt",
     "hast",
     "haben"
    ],
    "a": 0,
    "ex": "er/sie/es <b>hat</b> (не «habt» — это ihr)."
   },
   {
    "t": "mc",
    "q": "___ ihr Fisch? – Nein, wir ___ keinen Fisch.",
    "o": [
     "Mögt … mögen",
     "Mögen … mögt",
     "Magt … mögen",
     "Möchtet … mag"
    ],
    "a": 0,
    "ex": "ihr <b>mögt</b>, wir <b>mögen</b>. «Magt» не существует: у mögen «a» только в ед. ч. (ich mag, du magst, er mag)."
   },
   {
    "t": "mc",
    "q": "Was ___ du trinken? – Einen Kaffee, bitte.",
    "o": [
     "möchtest",
     "mag",
     "möchte",
     "möchtet"
    ],
    "a": 0,
    "ex": "Предложение/заказ → möchten; du <b>möchtest</b>. (В Австрии разговорно говорят и «Was magst du trinken?», но в тесте нужен möchtest.)"
   },
   {
    "t": "sel",
    "q": "Ergänzen Sie „können“.",
    "rows": [
     [
      "Ich ___ Gitarre spielen.",
      "kann"
     ],
     [
      "Paul ___ gut kochen.",
      "kann"
     ],
     [
      "___ ihr Englisch sprechen?",
      "könnt"
     ],
     [
      "Wir ___ heute nicht kommen.",
      "können"
     ]
    ],
    "c": [
     "kann",
     "kannst",
     "können",
     "könnt"
    ],
    "ex": "können: ich <b>kann</b>, du kannst, er <b>kann</b> (ich = er, без окончания), wir <b>können</b>, ihr <b>könnt</b>, sie können."
   },
   {
    "t": "order",
    "q": "Ordnen Sie den Satz.",
    "w": [
     "spielst",
     "du",
     "Wann",
     "Tennis",
     "?"
    ],
    "a": [
     "wann spielst du tennis"
    ],
    "show": "Wann spielst du Tennis?",
    "ex": "W-слово → глагол → подлежащее → остальное."
   },
   {
    "t": "order",
    "q": "Ordnen Sie den Satz.",
    "w": [
     "möchten",
     "Wir",
     "morgen",
     "ins",
     "Kino",
     "gehen",
     "."
    ],
    "a": [
     "wir möchten morgen ins kino gehen",
     "morgen möchten wir ins kino gehen",
     "ins kino möchten wir morgen gehen"
    ],
    "show": "Wir möchten morgen ins Kino gehen.",
    "ex": "möchten на 2-м месте, gehen — в конце (рамка)."
   },
   {
    "t": "short",
    "q": "Schreiben Sie den Satz richtig! (Ja/Nein-Frage)\ndu / am Sonntag / arbeiten / ?",
    "a": [
     "arbeitest du am sonntag"
    ],
    "show": "Arbeitest du am Sonntag?",
    "ex": "Глагол первым; du + основа на -t → arbeit<b>est</b>."
   },
   {
    "t": "short",
    "q": "Schreiben Sie den Satz richtig!\nmeine Schwester / gut / Englisch / sprechen / können",
    "a": [
     "meine schwester kann gut englisch sprechen",
     "meine schwester kann englisch gut sprechen",
     "englisch kann meine schwester gut sprechen"
    ],
    "show": "Meine Schwester kann gut Englisch sprechen.",
    "ex": "Meine Schwester = sie → <b>kann</b> (2-е место); sprechen — в конец, в инфинитиве."
   },
   {
    "t": "mc",
    "q": "Es ist 20 Uhr. Sie treffen Frau Schmid. Was sagen Sie?",
    "o": [
     "Guten Abend!",
     "Guten Morgen!",
     "Gute Nacht!",
     "Tschüss!"
    ],
    "a": 0,
    "ex": "Вечером при встрече — <b>Guten Abend</b>. «Gute Nacht» — только когда прощаются перед сном."
   },
   {
    "t": "mc",
    "q": "In Österreich sagt man oft „Baba!“. Das bedeutet:",
    "o": [
     "Tschüss!",
     "Hallo!",
     "Danke!",
     "Bitte!"
    ],
    "a": 0,
    "ex": "Baba (австр., неформально) = <b>Tschüss</b>. Из вашего слайда: begrüßen — Servus, Grüß Gott; verabschieden — Baba, Ciao, Bis bald."
   },
   {
    "t": "mc",
    "q": "„Hast du keinen Hunger?“ – „___, ich habe Hunger.“",
    "o": [
     "Doch",
     "Ja",
     "Nein",
     "Kein"
    ],
    "a": 0,
    "ex": "Вопрос с отрицанием (keinen) + положительный ответ → <b>doch</b>."
   },
   {
    "t": "sel",
    "q": "Sortieren Sie: der, die oder das?",
    "rows": [
     [
      "Küche",
      "die"
     ],
     [
      "Zimmer",
      "das"
     ],
     [
      "Schrank",
      "der"
     ],
     [
      "Dusche",
      "die"
     ],
     [
      "Bad",
      "das"
     ],
     [
      "Teppich",
      "der"
     ]
    ],
    "c": [
     "der",
     "die",
     "das"
    ],
    "ex": "die Küche, das Zimmer, der Schrank, die Dusche, das Bad, der Teppich."
   },
   {
    "t": "mc",
    "q": "Wie heißt der Artikel?\n___ Schreibtisch",
    "o": [
     "der",
     "die",
     "das"
    ],
    "a": 0,
    "ex": "schreiben + <b>der</b> Tisch → der Schreibtisch."
   },
   {
    "t": "mc",
    "q": "Wie heißt der Artikel?\n___ Kinderzimmer",
    "o": [
     "das",
     "der",
     "die"
    ],
    "a": 0,
    "ex": "die Kinder + <b>das</b> Zimmer → <b>das</b> Kinderzimmer (по последнему слову!)."
   },
   {
    "t": "multi",
    "q": "Ergänzen Sie (ein/der): Das ist ___ Lampe. ___ Lampe ist sehr modern.",
    "a": [
     [
      "eine"
     ],
     [
      "die"
     ]
    ],
    "ex": "Первое упоминание — <b>eine</b> Lampe, потом конкретная — <b>Die</b> Lampe."
   },
   {
    "t": "sel",
    "q": "kein, keine oder keinen?",
    "rows": [
     [
      "Ich habe ___ Bruder.",
      "keinen"
     ],
     [
      "Das ist ___ Tisch, das ist ein Stuhl.",
      "kein"
     ],
     [
      "Wir haben ___ Milch.",
      "keine"
     ]
    ],
    "c": [
     "kein",
     "keine",
     "keinen"
    ],
    "ex": "haben + Akk.: der Bruder → kein<b>en</b>. Но после <b>sein</b> (Das ist …) — Nominativ: <b>kein</b> Tisch! die Milch → keine."
   },
   {
    "t": "mc",
    "q": "Herr Braun braucht ___ Drucker.",
    "o": [
     "einen",
     "ein",
     "eine",
     "der"
    ],
    "a": 0,
    "ex": "der Drucker, brauchen + Akkusativ → <b>einen</b>."
   },
   {
    "t": "mc",
    "q": "Ich sehe ___ Hund nicht.",
    "o": [
     "den",
     "der",
     "dem",
     "das"
    ],
    "a": 0,
    "ex": "der Hund → в Akkusativ <b>den</b>."
   },
   {
    "t": "sel",
    "q": "Nominativ oder Akkusativ? (подчёркнутая часть)",
    "rows": [
     [
      "<u>Der Lehrer</u> liest das Buch.",
      "Nominativ"
     ],
     [
      "Wir besuchen <u>unseren Opa</u>.",
      "Akkusativ"
     ],
     [
      "<u>Der Kaffee</u> ist kalt.",
      "Nominativ"
     ],
     [
      "Ich esse <u>einen Apfel</u>.",
      "Akkusativ"
     ]
    ],
    "c": [
     "Nominativ",
     "Akkusativ"
    ],
    "ex": "Кто делает → Nominativ. Кого/что → Akkusativ (unser<b>en</b> Opa, ein<b>en</b> Apfel — окончание -en у мужского рода)."
   },
   {
    "t": "fill",
    "q": "Ich kaufe ___ Tisch. (ein/eine/einen)",
    "a": [
     "einen"
    ],
    "ex": "der Tisch → kaufen + Akk. → <b>einen</b> Tisch."
   },
   {
    "t": "mc",
    "q": "Wir wohnen in Wien. ___ Wohnung ist klein.",
    "o": [
     "Unsere",
     "Unser",
     "Eure",
     "Unseren"
    ],
    "a": 0,
    "ex": "wir → <b>unser</b>; die Wohnung → unser<b>e</b>."
   },
   {
    "t": "mc",
    "q": "Kinder, ist das ___ Ball?",
    "o": [
     "euer",
     "eure",
     "euren",
     "dein"
    ],
    "a": 0,
    "ex": "Обращаемся к нескольким детям (ihr) → <b>euer</b>; der Ball → без окончания: euer Ball."
   },
   {
    "t": "mc",
    "q": "Maria sucht ___ Handy.",
    "o": [
     "ihr",
     "ihre",
     "seinen",
     "ihren"
    ],
    "a": 0,
    "ex": "Maria (она) → ihr; das Handy в Akk. не меняется → <b>ihr</b> Handy."
   },
   {
    "t": "mc",
    "q": "Hast du ___ Telefonnummer? (ich)",
    "o": [
     "meine",
     "mein",
     "meinen",
     "meiner"
    ],
    "a": 0,
    "ex": "die Telefonnummer → <b>meine</b>."
   },
   {
    "t": "mc",
    "q": "Der Bruder von meinem Vater ist mein ___.",
    "o": [
     "Onkel",
     "Opa",
     "Cousin",
     "Neffe"
    ],
    "a": 0,
    "ex": "Брат отца — <b>der Onkel</b>. der Neffe — племянник, der Cousin — двоюродный брат."
   },
   {
    "t": "multi",
    "q": "Wie heißt der Plural? das Buch → die ___ · der Apfel → die ___ · die Tomate → die ___ · das Auto → die ___",
    "show": ["Bücher", "Äpfel", "Tomaten", "Autos"],
    "a": [
     [
      "bücher",
      "die bücher"
     ],
     [
      "äpfel",
      "die äpfel"
     ],
     [
      "tomaten",
      "die tomaten"
     ],
     [
      "autos",
      "die autos"
     ]
    ],
    "ex": "das Buch → B<b>ü</b>ch<b>er</b>; der Apfel → <b>Ä</b>pfel (только умлаут); die Tomate → Tomate<b>n</b>; das Auto → Auto<b>s</b>."
   },
   {
    "t": "mc",
    "q": "Wie viele ___ hast du? (die Nachricht)",
    "o": [
     "Nachrichten",
     "Nachrichte",
     "Nachrichts",
     "Nachricht"
    ],
    "a": 0,
    "ex": "Большинство слов женского рода → <b>-en</b>: die Nachricht → die Nachricht<b>en</b>."
   },
   {
    "t": "mc",
    "q": "89 =",
    "o": [
     "neunundachtzig",
     "achtundneunzig",
     "achtzigneun",
     "neunzigacht"
    ],
    "a": 0,
    "ex": "Единицы + und + десятки: neun-und-achtzig."
   },
   {
    "t": "fill",
    "q": "Schreiben Sie die Jahreszahl in Worten: 1998",
    "a": [
     "neunzehnhundertachtundneunzig"
    ],
    "ex": "Годы до 2000 читаются сотнями: <b>neunzehnhundert</b>achtundneunzig (как на листе «Zahlen ab 100»: 1975 = neunzehnhundertfünfundsiebzig)."
   },
   {
    "t": "mc",
    "q": "Was kostet das Sofa? – 450 €",
    "o": [
     "vierhundertfünfzig Euro",
     "vierhundertfünfzehn Euro",
     "fünfhundertvierzig Euro",
     "vierzigfünfhundert Euro"
    ],
    "a": 0,
    "ex": "450 = vierhundert + fünfzig."
   },
   {
    "t": "mc",
    "q": "Wie spät ist es? (informell) – 7:30",
    "o": [
     "halb acht",
     "halb sieben",
     "sieben Uhr halb",
     "Viertel nach sieben"
    ],
    "a": 0,
    "ex": "halb + <b>следующий</b> час: 7:30 = halb acht."
   },
   {
    "t": "mc",
    "q": "Wie spät ist es? (informell) – 11:15",
    "o": [
     "Viertel nach elf",
     "Viertel vor elf",
     "Viertel nach zwölf",
     "halb zwölf"
    ],
    "a": 0,
    "ex": "11:15 = Viertel nach elf. По-австрийски также <b>viertel zwölf</b>."
   },
   {
    "t": "mc",
    "q": "Wie spät ist es? (offiziell) – 18:40",
    "o": [
     "achtzehn Uhr vierzig",
     "zwanzig vor sechs",
     "sechs Uhr vierzig",
     "achtzehn Uhr vierzehn"
    ],
    "a": 0,
    "ex": "Официально: achtzehn Uhr vierzig. Неофициально: zwanzig vor <b>sieben</b>."
   },
   {
    "t": "sel",
    "q": "am, um, im oder in?",
    "rows": [
     [
      "Ich gehe ___ Freitag ins Kino.",
      "am"
     ],
     [
      "Der Film beginnt ___ 20 Uhr.",
      "um"
     ],
     [
      "___ Nachmittag lerne ich Deutsch.",
      "am"
     ],
     [
      "___ der Nacht schlafe ich.",
      "in"
     ]
    ],
    "c": [
     "am",
     "um",
     "im",
     "in"
    ],
    "ex": "am Freitag, um 20 Uhr, am Nachmittag — но <b>in der Nacht</b> (исключение!)."
   },
   {
    "t": "mc",
    "q": "Welcher Tag kommt nach Mittwoch?",
    "o": [
     "Donnerstag",
     "Dienstag",
     "Freitag",
     "Montag"
    ],
    "a": 0,
    "ex": "Montag, Dienstag, Mittwoch, <b>Donnerstag</b>, Freitag, Samstag, Sonntag."
   },
   {
    "t": "mc",
    "q": "___ wohnst du? – In Villach.",
    "o": [
     "Wo",
     "Woher",
     "Wohin",
     "Wie"
    ],
    "a": 0,
    "ex": "Wo? — где (место). Woher? — откуда. Wohin? — куда."
   },
   {
    "t": "mc",
    "q": "___ hast du Geburtstag? – Im Mai.",
    "o": [
     "Wann",
     "Wo",
     "Was",
     "Wie viel"
    ],
    "a": 0,
    "ex": "Время → <b>Wann</b>?"
   },
   {
    "t": "read",
    "title": "Lesen: Speisekarte",
    "q": "Lesen Sie die Speisekarte. Richtig oder falsch?",
    "text": "CAFÉ SONNE\n\nFrühstück (bis 11 Uhr)\nWiener Frühstück: Semmel, Butter, Marmelade, Kaffee … 6,90 €\nMüsli mit Joghurt … 4,50 €\n\nSuppen\nTomatensuppe … 4,20 €\nGemüsesuppe … 4,80 €\n\nHauptspeisen\nSpaghetti mit Tomatensoße … 9,50 €\nKäsespätzle mit Salat … 11,20 €\n\nGetränke\nKaffee … 3,20 € · Tee … 2,80 € · Orangensaft … 3,50 € · Mineralwasser … 2,60 €",
    "rows": [
     [
      "Das Müsli kostet 4,50 Euro.",
      true
     ],
     [
      "Frühstück gibt es den ganzen Tag.",
      false
     ],
     [
      "Die Gemüsesuppe kostet 4,20 Euro.",
      false
     ],
     [
      "Im Café Sonne gibt es Spaghetti.",
      true
     ],
     [
      "Ein Tee kostet 2,80 Euro.",
      true
     ]
    ],
    "ex": "Frühstück — только <b>bis 11 Uhr</b>. 4,20 € — это Tomatensuppe, Gemüsesuppe стоит 4,80 €."
   },
   {
    "t": "listen",
    "q": "Was kostet das alles zusammen?",
    "lines": [
     [
      "V",
      "Guten Morgen! Was darf es sein?"
     ],
     [
      "M",
      "Guten Morgen! Ich brauche sechs Semmeln und ein Kilo Äpfel, bitte."
     ],
     [
      "V",
      "Sonst noch etwas?"
     ],
     [
      "M",
      "Ja, haben Sie Milch?"
     ],
     [
      "V",
      "Ja, natürlich."
     ],
     [
      "M",
      "Dann nehme ich noch einen Liter Milch. Was kostet das?"
     ],
     [
      "V",
      "Das macht acht Euro vierzig."
     ]
    ],
    "o": [
     "8,40 €",
     "4,80 €",
     "8,14 €",
     "18,40 €"
    ],
    "a": 0,
    "ex": "«acht Euro vierzig» = 8,40 €."
   },
   {
    "t": "listen",
    "q": "Wie ist die Telefonnummer?",
    "lines": [
     [
      "F",
      "Sprachschule Klagenfurt, guten Tag!"
     ],
     [
      "M",
      "Guten Tag, ich möchte einen Deutschkurs machen."
     ],
     [
      "F",
      "Gern. Wie ist Ihre Telefonnummer, bitte?"
     ],
     [
      "M",
      "Meine Nummer ist 0664 38 15 72.",
      "Meine Nummer ist null sechs sechs vier, achtunddreißig, fünfzehn, zweiundsiebzig."
     ],
     [
      "F",
      "Ich wiederhole: 0664 38 15 72?",
      "Ich wiederhole: null sechs sechs vier, achtunddreißig, fünfzehn, zweiundsiebzig?"
     ],
     [
      "M",
      "Ja, richtig. Danke!"
     ]
    ],
    "o": [
     "0664 381572",
     "0664 831572",
     "0664 381527",
     "0646 381572"
    ],
    "a": 0,
    "ex": "achtunddreißig = 3<b>8</b> (сначала единицы!), fünfzehn = 15, zweiundsiebzig = 72. Ловушки: 83 и 27 — перевёрнутые числа."
   },
   {
    "t": "listen",
    "q": "Richtig oder falsch?",
    "lines": [
     [
      "F",
      "Hallo Jonas, hier ist Mia. Hast du morgen Zeit? Ich möchte am Nachmittag schwimmen gehen. Das Schwimmbad ist von neun bis zwanzig Uhr offen. Kommst du mit? Ich kann um drei Uhr bei dir sein. Bis morgen, tschüss!"
     ]
    ],
    "rows": [
     [
      "Mia möchte am Vormittag schwimmen gehen.",
      false
     ],
     [
      "Das Schwimmbad ist bis 20 Uhr offen.",
      true
     ],
     [
      "Mia kommt um 15 Uhr zu Jonas.",
      true
     ]
    ],
    "ex": "am <b>Nachmittag</b>; «von neun bis zwanzig Uhr»; «um drei Uhr» днём = 15 Uhr."
   },
   {
    "t": "gap",
    "q": "Ergänzen Sie die Verben.",
    "parts": [
     "Am Samstag ",
     " ich lange. Mein Bruder ",
     " gern Bücher. Am Abend ",
     " wir zusammen Spaghetti. Und du? Wann ",
     " du Fußball? Was ",
     " ihr am Sonntag?"
    ],
    "bank": [
     "schlafe",
     "liest",
     "kochen",
     "spielst",
     "macht",
     "schläft",
     "spielen",
     "isst"
    ],
    "a": [
     "schlafe",
     "liest",
     "kochen",
     "spielst",
     "macht"
    ],
    "ex": "Смотри на подлежащее: ich <b>schlafe</b>, mein Bruder (er) <b>liest</b>, wir <b>kochen</b>, du → <b>spielst</b>, ihr <b>macht</b>."
   },
   {
    "t": "mc",
    "q": "Was passt nicht?",
    "o": [
     "Juli",
     "Montag",
     "Freitag",
     "Sonntag"
    ],
    "a": 0,
    "ex": "Montag, Freitag, Sonntag — дни недели. <b>Juli</b> — месяц."
   },
   {
    "t": "essay",
    "q": "Thema: „Meine Freizeit“\nSchreiben Sie 6 Sätze. Was machen Sie gern? Was können Sie gut?",
    "check": [
     "6 предложений",
     "gern после глагола: Ich koche gern.",
     "können + инфинитив в конце: Ich kann gut schwimmen.",
     "am Wochenende / am Abend — после них глагол сразу (инверсия)"
    ],
    "model": "In meiner Freizeit mache ich gern Sport. Ich fahre gern Rad. Am Wochenende gehe ich oft an den Wörthersee. Ich kann gut schwimmen. Ich kann nicht gut tanzen. Am Abend lese ich Bücher."
   }
  ]
 },
 {
  "id": "C",
  "title": "Practice test C",
  "sub": "The same parts, a bit harder",
  "items": [
   {
    "t": "mc",
    "q": "Die Kinder ___ im Garten. (spielen)",
    "o": [
     "spielen",
     "spielt",
     "spielst",
     "spiele"
    ],
    "a": 0,
    "ex": "die Kinder = sie (мн. ч.) → <b>-en</b>."
   },
   {
    "t": "mc",
    "q": "Er ___ sehr lange. (schlafen)",
    "o": [
     "schläft",
     "schlaft",
     "schlafst",
     "schlafe"
    ],
    "a": 0,
    "ex": "schlafen: a → ä у du/er: du schl<b>ä</b>fst, er schl<b>ä</b>ft."
   },
   {
    "t": "multi",
    "q": "Konjugieren Sie „nehmen“: ich ___, du ___, er/sie/es ___, ihr ___",
    "a": [
     [
      "nehme",
      "ich nehme"
     ],
     [
      "nimmst",
      "du nimmst"
     ],
     [
      "nimmt",
      "er nimmt",
      "sie nimmt",
      "es nimmt"
     ],
     [
      "nehmt",
      "ihr nehmt"
     ]
    ],
    "ex": "nehmen — неправильный: du <b>nimmst</b>, er <b>nimmt</b> (e→i, h выпадает, m удваивается: nehm- → nimm-). ihr nehmt — обычно."
   },
   {
    "t": "mc",
    "q": "Du ___ in Wien. (arbeiten)",
    "o": [
     "arbeitest",
     "arbeitst",
     "arbeitet",
     "arbeiten"
    ],
    "a": 0,
    "ex": "Основа на -t → du arbeit<b>est</b>."
   },
   {
    "t": "fill",
    "q": "___ du das Haus dort? (sehen)",
    "a": [
     "siehst"
    ],
    "ex": "sehen: e → ie у du/er: du s<b>ie</b>hst, er s<b>ie</b>ht. В вопросе да/нет глагол первым."
   },
   {
    "t": "mc",
    "q": "Ich ___ Student und ___ 25 Jahre alt.",
    "o": [
     "bin … bin",
     "bin … habe",
     "habe … bin",
     "ist … ist"
    ],
    "a": 0,
    "ex": "Возраст в немецком — через <b>sein</b>: Ich bin 25 (Jahre alt). «Ich habe 25» — ошибка (калька)."
   },
   {
    "t": "mc",
    "q": "Wir ___ ein Auto, aber ihr ___ kein Auto.",
    "o": [
     "haben … habt",
     "habt … haben",
     "haben … haben",
     "hat … habt"
    ],
    "a": 0,
    "ex": "wir <b>haben</b>, ihr <b>habt</b>."
   },
   {
    "t": "mc",
    "q": "Meine Schwester ___ keinen Kaffee.",
    "o": [
     "mag",
     "mögt",
     "magt",
     "mögen"
    ],
    "a": 0,
    "ex": "sie (er/sie/es) → <b>mag</b> (без окончания, как ich mag)."
   },
   {
    "t": "sel",
    "q": "mögen oder möchten?",
    "rows": [
     [
      "Ich ___ bitte ein Glas Wein bestellen.",
      "möchte"
     ],
     [
      "Er ___ Hunde, er hat drei.",
      "mag"
     ],
     [
      "Wir ___ bitte zahlen.",
      "möchten"
     ],
     [
      "Wir ___ Schokolade sehr.",
      "mögen"
     ]
    ],
    "c": [
     "mag",
     "mögen",
     "möchte",
     "möchten"
    ],
    "ex": "Заказ / вежливая просьба, желание → möchte(n). Любить что-то вообще → mag / mögen."
   },
   {
    "t": "mc",
    "q": "___ ihr gut Ski fahren?",
    "o": [
     "Könnt",
     "Können",
     "Kannt",
     "Kann"
    ],
    "a": 0,
    "ex": "ihr <b>könnt</b>."
   },
   {
    "t": "order",
    "q": "Ordnen Sie den Satz.",
    "w": [
     "nicht",
     "Hier",
     "rauchen",
     "man",
     "kann",
     "."
    ],
    "a": [
     "hier kann man nicht rauchen",
     "man kann hier nicht rauchen"
    ],
    "show": "Hier kann man nicht rauchen.",
    "ex": "kann — 2-е место, rauchen — конец. man = «люди вообще» (неопределённо-личное: «здесь нельзя курить»), глагол как у er: man kann."
   },
   {
    "t": "order",
    "q": "Ordnen Sie den Satz.",
    "w": [
     "Bruder",
     "Wie",
     "heißt",
     "dein",
     "?"
    ],
    "a": [
     "wie heißt dein bruder"
    ],
    "show": "Wie heißt dein Bruder?",
    "ex": "W-слово → глагол → подлежащее (dein Bruder)."
   },
   {
    "t": "short",
    "q": "Schreiben Sie den Satz richtig!\nam Montag / wir / bis 19 Uhr / arbeiten",
    "a": [
     "wir arbeiten am montag bis 19 uhr",
     "am montag arbeiten wir bis 19 uhr",
     "wir arbeiten am montag bis neunzehn uhr",
     "am montag arbeiten wir bis neunzehn uhr",
     "bis 19 uhr arbeiten wir am montag",
     "bis neunzehn uhr arbeiten wir am montag",
     "wir arbeiten am montag bis 19 00 uhr",
     "am montag arbeiten wir bis 19 00 uhr"
    ],
    "show": "Wir arbeiten am Montag bis 19 Uhr.",
    "ex": "wir arbeit<b>en</b>; глагол на 2-м месте. С «Am Montag» в начале — инверсия: Am Montag arbeiten wir …"
   },
   {
    "t": "short",
    "q": "Schreiben Sie den Satz richtig! (Ja/Nein-Frage)\ndu / möchten / einen Tee / trinken / ?",
    "a": [
     "möchtest du einen tee trinken"
    ],
    "show": "Möchtest du einen Tee trinken?",
    "ex": "Глагол первым (du möcht<b>est</b>), trinken — в конце."
   },
   {
    "t": "mc",
    "q": "Sie sprechen mit Ihrem Professor. Was ist richtig?",
    "o": [
     "Können Sie das bitte wiederholen?",
     "Kannst du das bitte wiederholen?",
     "Könnt ihr das bitte wiederholen?",
     "Kann du das bitte wiederholen?"
    ],
    "a": 0,
    "ex": "С преподавателем — на <b>Sie</b>: Können Sie …?"
   },
   {
    "t": "mc",
    "q": "„Wie geht’s?“ – „___“",
    "o": [
     "Danke, gut. Und dir?",
     "Ich heiße Max.",
     "Aus Österreich.",
     "Ich bin 30."
    ],
    "a": 0,
    "ex": "Ответ на «Как дела?»: Danke, gut. Und dir? / Es geht. / Nicht so gut."
   },
   {
    "t": "mc",
    "q": "„Ist das dein Handy?“ – „Nein, ___“",
    "o": [
     "das ist nicht mein Handy.",
     "das ist kein mein Handy.",
     "das ist mein Handy nicht?",
     "doch, das ist mein Handy."
    ],
    "a": 0,
    "ex": "Перед притяжательным (mein) отрицание — <b>nicht</b>, а не kein. «kein mein» — так нельзя."
   },
   {
    "t": "sel",
    "q": "Sortieren Sie: der, die oder das?",
    "rows": [
     [
      "Tasche",
      "die"
     ],
     [
      "Kalender",
      "der"
     ],
     [
      "Wörterbuch",
      "das"
     ],
     [
      "Brille",
      "die"
     ],
     [
      "Stift",
      "der"
     ],
     [
      "Foto",
      "das"
     ]
    ],
    "c": [
     "der",
     "die",
     "das"
    ],
    "ex": "die Tasche, der Kalender, das Wörterbuch (das Buch!), die Brille, der Stift, das Foto."
   },
   {
    "t": "mc",
    "q": "Wie heißt der Artikel?\n___ Apfelsaft",
    "o": [
     "der",
     "die",
     "das"
    ],
    "a": 0,
    "ex": "der Apfel + <b>der</b> Saft → der Apfelsaft."
   },
   {
    "t": "mc",
    "q": "Wie heißt der Artikel?\n___ Tomatensuppe",
    "o": [
     "die",
     "der",
     "das"
    ],
    "a": 0,
    "ex": "die Tomate + <b>die</b> Suppe → die Tomatensuppe."
   },
   {
    "t": "multi",
    "q": "Ergänzen Sie (ein/kein): Ist das ___ Kuli? – Nein, das ist ___ Kuli. Das ist ein Bleistift.",
    "a": [
     [
      "ein"
     ],
     [
      "kein"
     ]
    ],
    "ex": "Вопрос «это ручка?» → <b>ein</b> Kuli; отрицание существительного → <b>kein</b> Kuli (после sein — Nominativ)."
   },
   {
    "t": "mc",
    "q": "Hast du einen Bruder? – Nein, ich habe ___ Bruder, aber eine Schwester.",
    "o": [
     "keinen",
     "kein",
     "keine",
     "nicht"
    ],
    "a": 0,
    "ex": "haben + Akk., der Bruder → <b>keinen</b>."
   },
   {
    "t": "mc",
    "q": "Wir brauchen ___ Kühlschrank.",
    "o": [
     "einen",
     "ein",
     "eine",
     "einer"
    ],
    "a": 0,
    "ex": "der Kühlschrank → einen."
   },
   {
    "t": "mc",
    "q": "Wie findest du den Tisch? – ___ ist sehr praktisch.",
    "o": [
     "Er",
     "Es",
     "Sie",
     "Ihn"
    ],
    "a": 0,
    "ex": "der Tisch → местоимение <b>er</b> (по роду слова, не «оно»!). das Bett → es, die Lampe → sie."
   },
   {
    "t": "sel",
    "q": "Nominativ oder Akkusativ? (подчёркнутая часть)",
    "rows": [
     [
      "<u>Meine Mutter</u> kocht eine Suppe.",
      "Nominativ"
     ],
     [
      "Meine Mutter kocht <u>eine Suppe</u>.",
      "Akkusativ"
     ],
     [
      "Hast du <u>einen Kuli</u>?",
      "Akkusativ"
     ],
     [
      "Wo ist <u>mein Kuli</u>?",
      "Nominativ"
     ]
    ],
    "c": [
     "Nominativ",
     "Akkusativ"
    ],
    "ex": "«Wo ist …?» — mein Kuli подлежащее → Nominativ. «Hast du …?» — объект → Akkusativ (einen)."
   },
   {
    "t": "fill",
    "q": "Ich suche ___ Pass. (mein)",
    "a": [
     "meinen"
    ],
    "ex": "der Pass → Akk. mein<b>en</b>."
   },
   {
    "t": "mc",
    "q": "Das ist Lisa. ___ Eltern wohnen in Linz.",
    "o": [
     "Ihre",
     "Seine",
     "Ihr",
     "Sein"
    ],
    "a": 0,
    "ex": "Lisa (она) → ihr; die Eltern (мн. ч.) → ihr<b>e</b>."
   },
   {
    "t": "mc",
    "q": "Jonas, wo ist ___ Mutter?",
    "o": [
     "deine",
     "dein",
     "deinen",
     "Ihre"
    ],
    "a": 0,
    "ex": "К Jonas на du → dein; die Mutter → dein<b>e</b>."
   },
   {
    "t": "mc",
    "q": "Wir lieben ___ Hund.",
    "o": [
     "unseren",
     "unser",
     "unsere",
     "unserem"
    ],
    "a": 0,
    "ex": "der Hund, lieben + Akk. → unser<b>en</b>."
   },
   {
    "t": "mc",
    "q": "Die Tochter von meiner Schwester ist meine ___.",
    "o": [
     "Nichte",
     "Tante",
     "Cousine",
     "Enkelin"
    ],
    "a": 0,
    "ex": "Дочь сестры — <b>die Nichte</b>."
   },
   {
    "t": "mc",
    "q": "Ich habe zwei Brüder und eine Schwester. Ich habe drei ___.",
    "o": [
     "Geschwister",
     "Eltern",
     "Großeltern",
     "Kinder"
    ],
    "a": 0,
    "ex": "Братья и сёстры вместе — <b>die Geschwister</b>."
   },
   {
    "t": "multi",
    "q": "Wie heißt der Plural? der Stuhl → die ___ · das Zimmer → die ___ · die Wohnung → die ___ · der Computer → die ___",
    "show": ["Stühle", "Zimmer", "Wohnungen", "Computer"],
    "a": [
     [
      "stühle",
      "die stühle"
     ],
     [
      "zimmer",
      "die zimmer"
     ],
     [
      "wohnungen",
      "die wohnungen"
     ],
     [
      "computer",
      "die computer"
     ]
    ],
    "ex": "Stühle (умлаут + e); Zimmer и Computer — <b>без изменений</b> (многие слова der/das на -er/-el не меняются; иногда только умлаут: der Bruder → die Brüder); Wohnung<b>en</b>."
   },
   {
    "t": "mc",
    "q": "Ich habe heute zwei ___. (der Termin)",
    "o": [
     "Termine",
     "Terminen",
     "Termins",
     "Termin"
    ],
    "a": 0,
    "ex": "Многие слова мужского рода → <b>-e</b>: der Termin → die Termine."
   },
   {
    "t": "mc",
    "q": "76 =",
    "o": [
     "sechsundsiebzig",
     "siebenundsechzig",
     "siebzigsechs",
     "sechzigsieben"
    ],
    "a": 0,
    "ex": "6 + und + 70 = sechsundsiebzig."
   },
   {
    "t": "fill",
    "q": "Schreiben Sie die Zahl in Worten: 1250",
    "a": [
     "tausendzweihundertfünfzig",
     "eintausendzweihundertfünfzig",
     "zwölfhundertfünfzig"
    ],
    "ex": "(ein)tausend + zweihundert + fünfzig — одним словом."
   },
   {
    "t": "mc",
    "q": "Jahreszahl: 2026 =",
    "o": [
     "zweitausendsechsundzwanzig",
     "zwanzigsechsundzwanzig",
     "zweitausendzweiundsechzig",
     "zwanzighundertsechsundzwanzig"
    ],
    "a": 0,
    "ex": "С 2000 года — через tausend: zweitausend + sechsundzwanzig."
   },
   {
    "t": "mc",
    "q": "Wie spät ist es? (informell) – 16:50",
    "o": [
     "zehn vor fünf",
     "zehn nach fünf",
     "zehn vor vier",
     "fünf vor zehn"
    ],
    "a": 0,
    "ex": "Без 10 пять → zehn <b>vor</b> fünf."
   },
   {
    "t": "mc",
    "q": "Wie spät ist es? (informell) – 13:25",
    "o": [
     "fünf vor halb zwei",
     "fünf nach halb zwei",
     "fünf vor halb drei",
     "fünf nach eins"
    ],
    "a": 0,
    "ex": "13:30 = halb zwei → 13:25 на 5 минут раньше = fünf <b>vor halb</b> zwei (как на вашем слайде с часами)."
   },
   {
    "t": "mc",
    "q": "Österreichisch: „dreiviertel acht“ =",
    "o": [
     "7:45",
     "8:45",
     "7:15",
     "8:15"
    ],
    "a": 0,
    "ex": "Австрийский счёт — к <b>следующему</b> часу: viertel acht = 7:15, halb acht = 7:30, <b>dreiviertel acht = 7:45</b>."
   },
   {
    "t": "sel",
    "q": "am, um oder im?",
    "rows": [
     [
      "___ Wochenende",
      "am"
     ],
     [
      "___ halb neun",
      "um"
     ],
     [
      "___ Januar",
      "im"
     ],
     [
      "___ Dienstag",
      "am"
     ]
    ],
    "c": [
     "am",
     "um",
     "im"
    ],
    "ex": "am Wochenende / am Dienstag; um + время; im + месяц."
   },
   {
    "t": "mc",
    "q": "Der Supermarkt ist ___ Montag ___ Samstag offen.",
    "o": [
     "von … bis",
     "am … um",
     "um … bis",
     "im … bis"
    ],
    "a": 0,
    "ex": "Промежуток: von … bis."
   },
   {
    "t": "mc",
    "q": "___ Sprachen sprichst du? – Deutsch und Russisch.",
    "o": [
     "Welche",
     "Was",
     "Wie",
     "Wer"
    ],
    "a": 0,
    "ex": "Выбор из нескольких → <b>Welche</b> Sprachen?"
   },
   {
    "t": "mc",
    "q": "___ kommst du? – Aus der Ukraine.",
    "o": [
     "Woher",
     "Wo",
     "Wohin",
     "Wann"
    ],
    "a": 0,
    "ex": "Ответ «aus …» → вопрос <b>Woher</b>?"
   },
   {
    "t": "read",
    "title": "Lesen: E-Mail",
    "q": "Lesen Sie die E-Mail. Richtig oder falsch?",
    "text": "Liebe Oma,\n\nwie geht es dir? Ich wohne jetzt in Klagenfurt. Meine Wohnung ist klein, aber schön. Sie hat zwei Zimmer, eine Küche und ein Bad. Das Wohnzimmer ist hell und hat einen Balkon. Leider habe ich noch keinen Kühlschrank und kein Sofa. Am Samstag kaufe ich ein Sofa. Die Miete kostet 550 Euro im Monat. Das ist nicht billig! Kommst du mich im Dezember besuchen?\n\nLiebe Grüße\ndeine Sophie",
    "rows": [
     [
      "Sophie hat eine große Wohnung.",
      false
     ],
     [
      "Das Wohnzimmer hat einen Balkon.",
      true
     ],
     [
      "Sophie hat schon einen Kühlschrank.",
      false
     ],
     [
      "Die Miete kostet 550 Euro.",
      true
     ],
     [
      "Sophie kauft am Sonntag ein Sofa.",
      false
     ]
    ],
    "ex": "Wohnung ist <b>klein</b>. «noch keinen Kühlschrank» = ещё нет. Sofa — am <b>Samstag</b>."
   },
   {
    "t": "listen",
    "q": "Wann hat Herr Novak den Termin?",
    "lines": [
     [
      "F",
      "Praxis Doktor Lang, guten Tag."
     ],
     [
      "M",
      "Guten Tag, hier ist Peter Novak. Ich möchte bitte einen Termin."
     ],
     [
      "F",
      "Geht es am Donnerstag um zehn Uhr?"
     ],
     [
      "M",
      "Nein, am Vormittag arbeite ich. Geht es am Nachmittag?"
     ],
     [
      "F",
      "Ja, am Donnerstag um halb vier."
     ],
     [
      "M",
      "Super, das passt. Danke!"
     ]
    ],
    "o": [
     "Donnerstag, 15:30",
     "Donnerstag, 10:00",
     "Dienstag, 15:30",
     "Donnerstag, 14:30"
    ],
    "a": 0,
    "ex": "10 Uhr не подходит (он работает утром). halb vier = 15:30."
   },
   {
    "t": "listen",
    "q": "Wie schreibt man den Namen?",
    "lines": [
     [
      "F",
      "Wie ist Ihr Familienname, bitte?"
     ],
     [
      "M",
      "Novak."
     ],
     [
      "F",
      "Wie schreibt man das?"
     ],
     [
      "M",
      "N – O – V – A – K.",
      "Enn. Oh. Fau. Ah. Kah."
     ]
    ],
    "o": [
     "Novak",
     "Nowak",
     "Nowack",
     "Novack"
    ],
    "a": 0,
    "ex": "Немецкий алфавит: V = «фау», W = «ве». Слышим «фау» → V."
   },
   {
    "t": "listen",
    "q": "Richtig oder falsch?",
    "lines": [
     [
      "F",
      "Ich heiße Sara und ich bin neunzehn Jahre alt. In meiner Freizeit mache ich viel Sport. Am Montag und am Mittwoch spiele ich Volleyball. Am Freitag gehe ich schwimmen. Ich kann gut Gitarre spielen, aber ich kann nicht singen. Am Wochenende treffe ich meine Freunde."
     ]
    ],
    "rows": [
     [
      "Sara spielt am Montag Volleyball.",
      true
     ],
     [
      "Sara geht am Donnerstag schwimmen.",
      false
     ],
     [
      "Sara kann gut singen.",
      false
     ],
     [
      "Sara kann Gitarre spielen.",
      true
     ]
    ],
    "ex": "Schwimmen — am <b>Freitag</b>. «ich kann <b>nicht</b> singen»."
   },
   {
    "t": "gap",
    "q": "Pauls Wohnung. Ergänzen Sie.",
    "parts": [
     "Paul hat eine Wohnung, aber leider hat er ",
     " Waschmaschine. Er braucht dringend ",
     " Tisch und ",
     " Bett. Er hat ",
     " Lampe, sie ist sehr modern. Er hat ",
     " Fernseher, er schaut alles auf dem Handy."
    ],
    "bank": [
     "keine",
     "einen",
     "ein",
     "eine",
     "keinen",
     "der",
     "einer",
     "keiner"
    ],
    "a": [
     "keine",
     "einen",
     "ein",
     "eine",
     "keinen"
    ],
    "ex": "die Waschmaschine → keine (leider → к сожалению, её нет); der Tisch → einen; das Bett → ein; die Lampe → eine; der Fernseher → keinen (всё смотрит на телефоне)."
   },
   {
    "t": "mc",
    "q": "Was passt nicht?",
    "o": [
     "das Wochenende",
     "das Frühstück",
     "das Mittagessen",
     "das Abendessen"
    ],
    "a": 0,
    "ex": "Frühstück, Mittagessen, Abendessen — приёмы пищи. Wochenende — выходные."
   },
   {
    "t": "essay",
    "q": "Thema: „Meine Wohnung“\nSchreiben Sie 6 Sätze. Was haben Sie? Was haben Sie nicht?",
    "check": [
     "6 предложений",
     "Ich habe einen/eine/ein … (Akkusativ!)",
     "Ich habe keinen/keine/kein …",
     "прилагательные: groß, klein, hell, modern, teuer, günstig"
    ],
    "model": "Ich wohne in Klagenfurt. Meine Wohnung ist nicht groß, aber hell. Sie hat zwei Zimmer, eine Küche und ein Bad. Ich habe einen Balkon. Ich habe keinen Fernseher. Die Miete ist leider teuer."
   }
  ]
 }
];
