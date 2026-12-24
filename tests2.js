// Итоговые пробные тесты (Abschlusstest, все 16 глав). Подключать после tests.js и до apply_lang.js.
// Поля ch (главы учебника) и part (G — грамматика и слова, S — письмо, H — аудирование, L — чтение) нужны только для проверки (check.js); движок их не читает.
(function(){
window.TESTS.push(
 {
  "id": "F1",
  "title": "Final practice test 1",
  "sub": "All 16 chapters: grammar, listening, reading, writing",
  "items": [
   {
    "t": "mc", "ch": "L1", "part": "G",
    "q": "Meine Kollegin ___ jeden Tag mit dem Bus ins Büro.",
    "o": ["fahrt", "fährt", "fährst", "fahren"],
    "a": 1,
    "ex": "Meine Kollegin = sie → окончание <b>-t</b>, и у fahren ещё <b>a → ä</b>: sie f<b>ä</b>hrt. «fahrt» — форма для ihr.",
    "ex_en": "Meine Kollegin = sie → ending <b>-t</b>, and fahren also changes <b>a → ä</b>: sie f<b>ä</b>hrt. “fahrt” is the ihr form."
   },
   {
    "t": "mc", "ch": "L2", "part": "G",
    "q": "Am Samstag ___ wir leider nicht kommen, wir haben Besuch.",
    "o": ["könnt", "kann", "können", "kannst"],
    "a": 2,
    "ex": "wir → <b>können</b> (как инфинитив). kann — ich/er, kannst — du, könnt — ihr. Второй глагол (kommen) стоит в конце.",
    "ex_en": "wir → <b>können</b> (same as the infinitive). kann — ich/er, kannst — du, könnt — ihr. The second verb (kommen) goes to the end."
   },
   {
    "t": "order", "ch": "L2,L12", "part": "G",
    "q": "Ordnen Sie den Satz.",
    "w": ["Kannst", "du", "heute Abend", "die Kinder", "abholen", "?"],
    "a": ["kannst du heute abend die kinder abholen", "kannst du die kinder heute abend abholen"],
    "show": "Kannst du heute Abend die Kinder abholen?",
    "ex": "Вопрос да/нет: модальный глагол на 1-м месте, потом подлежащее. С модальным глаголом приставка <b>не отделяется</b>: в конце целый инфинитив <b>abholen</b>.",
    "ex_en": "Yes/no question: the modal verb comes first, then the subject. With a modal verb the prefix <b>does not split off</b>: the whole infinitive <b>abholen</b> goes to the end."
   },
   {
    "t": "short", "ch": "L3,L1", "part": "G",
    "q": "Schreiben Sie den Satz richtig!\nwohin / ihr / im Sommer / fahren / ?",
    "a": ["wohin fahrt ihr im sommer"],
    "show": "Wohin fahrt ihr im Sommer?",
    "ex": "W-вопрос: W-слово (1) → <b>глагол (2)</b> → подлежащее. ihr → <b>fahrt</b>, без умлаута: a → ä только у du и er/sie/es (du fährst, er fährt).",
    "ex_en": "W-question: W-word (1) → <b>verb (2)</b> → subject. ihr → <b>fahrt</b>, no umlaut: a → ä only for du and er/sie/es (du fährst, er fährt)."
   },
   {
    "t": "tf", "ch": "L3", "part": "G",
    "q": "Ist der Satz richtig?\nAm Wochenende wir besuchen unsere Großeltern.",
    "a": false,
    "say": "Am Wochenende besuchen wir unsere Großeltern.",
    "ex": "Инверсия: на 1-м месте «Am Wochenende», значит <b>глагол на 2-м</b>, а подлежащее после него: Am Wochenende <b>besuchen wir</b> …",
    "ex_en": "Inversion: “Am Wochenende” is in position 1, so the <b>verb is in position 2</b> and the subject follows it: Am Wochenende <b>besuchen wir</b> …"
   },
   {
    "t": "mc", "ch": "L4,L5", "part": "G",
    "q": "Danke, ich möchte ___ Kaffee. Ich habe heute schon drei Tassen getrunken.",
    "o": ["kein", "keine", "nicht", "keinen"],
    "a": 3,
    "ex": "Существительное без артикля отрицаем через <b>kein</b>, не через nicht. der Kaffee + Akkusativ (möchten) → kein<b>en</b>.",
    "ex_en": "A noun without an article is negated with <b>kein</b>, not nicht. der Kaffee + Akkusativ (möchten) → kein<b>en</b>."
   },
   {
    "t": "sel", "ch": "L5", "part": "G",
    "q": "Nominativ oder Akkusativ? Ergänzen Sie: ein, eine oder einen.",
    "rows": [
     ["Das ist ___ Rucksack.", "ein"],
     ["Ich brauche ___ Rucksack.", "einen"],
     ["Hast du ___ Fahrkarte?", "eine"],
     ["Hier gibt es ___ Hotel.", "ein"]
    ],
    "c": ["ein", "eine", "einen"],
    "ex": "После <b>sein</b> — Nominativ: Das ist <b>ein</b> Rucksack. После brauchen, haben, es gibt — Akkusativ: меняется только мужской род (ein<b>en</b> Rucksack); die Fahrkarte → eine, das Hotel → ein.",
    "ex_en": "After <b>sein</b> — Nominativ: Das ist <b>ein</b> Rucksack. After brauchen, haben, es gibt — Akkusativ: only the masculine changes (ein<b>en</b> Rucksack); die Fahrkarte → eine, das Hotel → ein."
   },
   {
    "t": "fill", "ch": "L5,L6,L12", "part": "G",
    "q": "Wir laden ___ Chef zur Party ein. (unser)",
    "a": ["unseren", "unsern"],
    "ex": "einladen + Akkusativ. der Chef → мужской род в Akkusativ получает <b>-en</b>: unser<b>en</b> Chef. Приставка ein- стоит в конце.",
    "ex_en": "einladen + Akkusativ. der Chef → the masculine takes <b>-en</b> in the Akkusativ: unser<b>en</b> Chef. The prefix ein- is at the end."
   },
   {
    "t": "mc", "ch": "L6", "part": "G",
    "q": "Das sind Herr und Frau Gruber und das ist ___ Tochter Emma.",
    "o": ["ihr", "seine", "ihre", "ihren"],
    "a": 2,
    "ex": "Владельцы — двое (sie, они) → <b>ihr-</b>. die Tochter в Nominativ → окончание -e: <b>ihre</b> Tochter. seine — только если владелец один мужчина.",
    "ex_en": "Two owners (sie, they) → <b>ihr-</b>. die Tochter in the Nominativ → ending -e: <b>ihre</b> Tochter. seine would mean one male owner."
   },
   {
    "t": "mc", "ch": "L6,L10", "part": "G",
    "q": "Entschuldigung, Herr Wagner, Sie haben ___ Laptop vergessen!",
    "o": ["Ihren", "Ihr", "Ihre", "deinen"],
    "a": 0,
    "ex": "Обращение на Sie → <b>Ihr-</b> с большой буквы (не dein). der Laptop в Akkusativ (vergessen) → Ihr<b>en</b> Laptop.",
    "ex_en": "Formal address (Sie) → <b>Ihr-</b> with a capital letter (not dein). der Laptop in the Akkusativ (vergessen) → Ihr<b>en</b> Laptop."
   },
   {
    "t": "multi", "ch": "L7", "part": "G",
    "q": "Schreiben Sie den Plural: Im Wohnzimmer sind zwei ___ (das Fenster), drei ___ (die Lampe) und vier ___ (das Bild).",
    "show": ["Fenster", "Lampen", "Bilder"],
    "a": [["Fenster"], ["Lampen"], ["Bilder"]],
    "ex": "das Fenster → die Fenster (der- и das-слова на -er, -el, -chen не получают окончания; die-слова — получают: die Schwester → Schwestern); die Lampe → die Lampe<b>n</b> (die-слова на -e); das Bild → die Bild<b>er</b> (многие das-слова).",
    "ex_en": "das Fenster → die Fenster (der- and das-words in -er, -el, -chen take no ending; die-words do: die Schwester → Schwestern); die Lampe → die Lampe<b>n</b> (die-words in -e); das Bild → die Bild<b>er</b> (many das-words)."
   },
   {
    "t": "mc", "ch": "L8", "part": "G",
    "q": "Die Jacke kostet 79,90 €. Wie sagt man den Preis?",
    "o": ["siebenundneunzig Euro neunzig", "neunundsiebzig Euro neunzehn", "neunundsiebzig Euro neunzig", "neunundsechzig Euro neunzig"],
    "a": 2,
    "ex": "79 = neun<b>und</b>siebzig: сначала единицы, потом десятки. ,90 = neunzig (neunzehn = 19). sechzig = 60, siebzig = 70.",
    "ex_en": "79 = neun<b>und</b>siebzig: units first, then tens. ,90 = neunzig (neunzehn = 19). sechzig = 60, siebzig = 70."
   },
   {
    "t": "mc", "ch": "L9", "part": "G",
    "q": "Es ist 20:15 Uhr. Man sagt: Es ist ___.",
    "o": ["Viertel vor acht", "halb neun", "Viertel nach acht", "Viertel nach neun"],
    "a": 2,
    "ex": "20:15 = 8:15 вечера: 15 минут <b>после</b> восьми → <b>Viertel nach acht</b>. Viertel vor acht = 19:45, halb neun = 20:30.",
    "ex_en": "20:15 = 8:15 pm: 15 minutes <b>past</b> eight → <b>Viertel nach acht</b>. Viertel vor acht = 19:45, halb neun = 20:30."
   },
   {
    "t": "gap", "ch": "L9,L16", "part": "G",
    "q": "Meine Arbeit. Ergänzen Sie.",
    "parts": [
     "Ich arbeite in einer Bäckerei, immer ",
     " Samstag und Sonntag. Ich arbeite ",
     " 6 Uhr ",
     " 12 Uhr. Mein Bus fährt schon ",
     " halb sechs ab. ",
     " Sommer habe ich zwei Wochen Urlaub."
    ],
    "bank": ["am", "von", "bis", "um", "Im", "In", "an"],
    "a": ["am", "von", "bis", "um", "Im"],
    "ex": "<b>am</b> + день недели · <b>von … bis</b> — с … до · <b>um</b> + время на часах · <b>im</b> + время года или месяц (im Sommer, im Jänner).",
    "ex_en": "<b>am</b> + day of the week · <b>von … bis</b> — from … to · <b>um</b> + clock time · <b>im</b> + season or month (im Sommer, im Jänner)."
   },
   {
    "t": "mc", "ch": "L10", "part": "G",
    "q": "Sie schreiben eine E-Mail an Ihre Kursleiterin, Frau Novak. Wie beginnen Sie?",
    "o": ["Lieber Frau Novak,", "Liebe Frau Novak,", "Hallo Novak,", "Liebe Herr Novak,"],
    "a": 1,
    "ex": "Женщине — Lieb<b>e</b> Frau …, мужчине — Lieb<b>er</b> Herr … Фамилию без Frau/Herr не пишут.",
    "ex_en": "To a woman — Lieb<b>e</b> Frau …, to a man — Lieb<b>er</b> Herr … A surname is not used without Frau/Herr."
   },
   {
    "t": "sel", "ch": "L11", "part": "G",
    "q": "Welches Adjektiv passt?",
    "rows": [
     ["Die Miete ist 1400 Euro im Monat. Die Wohnung ist sehr ___.", "teuer"],
     ["Der Stuhl kostet nur 9 Euro. Er ist sehr ___.", "billig"],
     ["Mein Zimmer hat drei Fenster und viel Sonne. Es ist sehr ___.", "hell"],
     ["Das Bad hat nur 3 m². Es ist sehr ___.", "klein"]
    ],
    "c": ["teuer", "billig", "hell", "klein", "dunkel", "neu"],
    "ex": "teuer (дорогой) ↔ billig (дешёвый) · hell (светлый) ↔ dunkel (тёмный) · klein (маленький) ↔ groß.",
    "ex_en": "teuer (expensive) ↔ billig (cheap) · hell (bright) ↔ dunkel (dark) · klein (small) ↔ groß."
   },
   {
    "t": "order", "ch": "L12,L9", "part": "S",
    "q": "Ordnen Sie den Satz.",
    "w": ["Um wie viel Uhr", "stehst", "du", "am Sonntag", "auf", "?"],
    "a": ["um wie viel uhr stehst du am sonntag auf"],
    "show": "Um wie viel Uhr stehst du am Sonntag auf?",
    "ex": "aufstehen — отделяемый глагол: спрягаемая часть на 2-м месте (<b>stehst</b>), приставка <b>auf</b> — в самом конце.",
    "ex_en": "aufstehen is separable: the conjugated part is in position 2 (<b>stehst</b>), the prefix <b>auf</b> goes to the very end."
   },
   {
    "t": "multi", "ch": "L12,L1", "part": "G",
    "q": "Ergänzen Sie (zurückkommen): Wann ___ ihr aus dem Urlaub ___?",
    "a": [["kommt"], ["zurück"]],
    "ex": "zurückkommen — отделяемый: ihr <b>kommt</b> … <b>zurück</b>. Спрягается как kommen, приставка уходит в конец.",
    "ex_en": "zurückkommen is separable: ihr <b>kommt</b> … <b>zurück</b>. It is conjugated like kommen; the prefix goes to the end."
   },
   {
    "t": "mc", "ch": "L14", "part": "G",
    "q": "Gestern ___ wir im Restaurant Pizza gegessen.",
    "o": ["haben", "habt", "sind", "hat"],
    "a": 0,
    "ex": "essen — не движение, есть Akkusativ (Pizza) → Perfekt с <b>haben</b>. wir → hab<b>en</b>.",
    "ex_en": "essen is not movement and has an Akkusativ object (Pizza) → Perfekt with <b>haben</b>. wir → hab<b>en</b>."
   },
   {
    "t": "fill", "ch": "L14", "part": "G",
    "q": "Wir haben am Bahnhof ein Taxi ___. (nehmen)",
    "a": ["genommen"],
    "ex": "nehmen — неправильный глагол: ge-n<b>o</b>mm-en. Partizip II стоит в конце предложения.",
    "ex_en": "nehmen is irregular: ge-n<b>o</b>mm-en. The Partizip II stands at the end of the sentence."
   },
   {
    "t": "short", "ch": "L14,L12", "part": "S",
    "q": "Schreiben Sie im Perfekt:\nIch kaufe am Samstag im Supermarkt ein.",
    "a": [
     "ich habe am samstag im supermarkt eingekauft",
     "am samstag habe ich im supermarkt eingekauft",
     "im supermarkt habe ich am samstag eingekauft",
     "ich habe im supermarkt am samstag eingekauft"
    ],
    "show": "Ich habe am Samstag im Supermarkt eingekauft.",
    "ex": "Perfekt: haben на 2-м месте, Partizip II в конце. У отделяемых глаголов <b>ge</b> стоит между приставкой и корнем: ein-<b>ge</b>-kauft.",
    "ex_en": "Perfekt: haben in position 2, Partizip II at the end. Separable verbs put <b>ge</b> between prefix and stem: ein-<b>ge</b>-kauft."
   },
   {
    "t": "sel", "ch": "L15,L14", "part": "G",
    "q": "haben oder sein? Ergänzen Sie.",
    "rows": [
     ["Am Sonntag ___ wir lange geschlafen.", "haben"],
     ["Dann ___ wir mit dem Rad an den See gefahren.", "sind"],
     ["Ich ___ am See ein Buch gelesen.", "habe"],
     ["Am Abend ___ ich früh eingeschlafen.", "bin"],
     ["Mein Sohn ___ zu Hause geblieben.", "ist"],
     ["Er ___ den ganzen Tag gelernt.", "hat"]
    ],
    "c": ["habe", "bin", "hat", "ist", "haben", "sind", "seid"],
    "ex": "<b>sein</b>: движение из A в B (gefahren), смена состояния (eingeschlafen) и особые глаголы (geblieben). <b>haben</b>: большинство остальных глаголов — здесь geschlafen, gelesen, gelernt. seid — форма для ihr, здесь не нужна.",
    "ex_en": "<b>sein</b>: movement from A to B (gefahren), change of state (eingeschlafen) and special verbs (geblieben). <b>haben</b>: most other verbs — here geschlafen, gelesen, gelernt. seid is the ihr form and is not needed here."
   },
   {
    "t": "mc", "ch": "L15,L12", "part": "G",
    "q": "Der Zug nach Wien ist um 7:40 Uhr in Klagenfurt ___.",
    "o": ["abgefahrt", "geabfahren", "abfahren", "abgefahren"],
    "a": 3,
    "ex": "abfahren — отделяемый и неправильный: ab-<b>ge</b>-fahr-<b>en</b>. ge стоит после приставки, окончание -en. Движение → Perfekt с sein.",
    "ex_en": "abfahren is separable and irregular: ab-<b>ge</b>-fahr-<b>en</b>. ge comes after the prefix; the ending is -en. Movement → Perfekt with sein."
   },
   {
    "t": "tf", "ch": "L15,L3", "part": "G",
    "q": "Ist der Satz richtig?\nGestern sind wir zu Fuß in die Stadt gegangen.",
    "a": true,
    "ex": "Всё верно: gehen — движение → <b>sein</b>; после «Gestern» глагол на 2-м месте (sind wir); Partizip II (gegangen) в конце.",
    "ex_en": "All correct: gehen is movement → <b>sein</b>; after “Gestern” the verb is in position 2 (sind wir); the Partizip II (gegangen) is at the end."
   },
   {
    "t": "sel", "ch": "L16", "part": "G",
    "q": "aus der, in die, in der oder nach?",
    "rows": [
     ["Woher kommt Elif? – Sie kommt ___ Türkei.", "aus der"],
     ["Wohin fliegt sie im August? – Sie fliegt ___ Türkei.", "in die"],
     ["Wo wohnt ihr Bruder? – Er wohnt ___ Schweiz.", "in der"],
     ["Wohin fährt Elif am Wochenende? – Sie fährt ___ Wien.", "nach"],
     ["Wohin fährt ihr Bruder am Montag? – Er fährt wieder ___ Schweiz.", "in die"]
    ],
    "c": ["aus der", "in die", "in der", "nach"],
    "ex": "Woher? → <b>aus</b> (aus der Türkei). Wohin? → <b>nach</b> без артикля (nach Wien), но страна с артиклем → <b>in die</b> Türkei. Wo? → <b>in der</b> Schweiz.",
    "ex_en": "Woher? → <b>aus</b> (aus der Türkei). Wohin? → <b>nach</b> without an article (nach Wien), but a country with an article → <b>in die</b> Türkei. Wo? → <b>in der</b> Schweiz."
   },
   {
    "t": "fill", "ch": "L16,L8", "part": "G",
    "q": "Schreiben Sie die Jahreszahl in Worten!\nWir haben 2018 in Linz gewohnt.",
    "a": ["zweitausendachtzehn", "zweitausend achtzehn", "zweitausendundachtzehn"],
    "ex": "С 2000 года год читается как обычное число: <b>zweitausend</b> + achtzehn. Перед годом нет предлога.",
    "ex_en": "From 2000 on a year is read like an ordinary number: <b>zweitausend</b> + achtzehn. There is no preposition before the year."
   },
   {
    "t": "sel", "ch": "L10", "part": "S",
    "q": "Formular. Darko sagt: „Mein Familienname ist Petrović. Ich bin 1994 in Novi Sad geboren. Jetzt wohne ich in 9020 Klagenfurt, ich bin verheiratet und arbeite als Koch.“ Was passt?",
    "rows": [
     ["Vorname: ___", "Darko"],
     ["Geburtsjahr: ___", "1994"],
     ["Geburtsort: ___", "Novi Sad"],
     ["PLZ: ___", "9020"],
     ["Wohnort: ___", "Klagenfurt"],
     ["Familienstand: ___", "verheiratet"],
     ["Beruf: ___", "Koch"]
    ],
    "c": ["Darko", "Petrović", "1994", "Novi Sad", "9020", "Klagenfurt", "verheiratet", "Koch", "ledig"],
    "say": false,
    "ex": "Vorname — имя (Darko), Petrović — Familienname. Geburtsort — где родился (Novi Sad), Wohnort — где живёт сейчас (Klagenfurt). PLZ — индекс. verheiratet — женат.",
    "ex_en": "Vorname — first name (Darko); Petrović is the Familienname. Geburtsort — place of birth (Novi Sad), Wohnort — where he lives now (Klagenfurt). PLZ — postcode. verheiratet — married."
   },
   {
    "t": "listen", "ch": "L13,L12", "part": "H",
    "q": "Von welchem Gleis fährt der Zug nach Salzburg heute ab?",
    "lines": [
     ["D", "Achtung, bitte! Der Zug nach Salzburg, Abfahrt sechzehn Uhr zwölf, fährt heute nicht von Gleis vier ab. Der Zug fährt heute von Gleis sieben ab. Ich wiederhole: Der Zug nach Salzburg fährt heute von Gleis sieben ab."]
    ],
    "o": ["Gleis 4", "Gleis 12", "Gleis 16", "Gleis 7"],
    "a": 3,
    "ex": "das Gleis — путь (на вокзале). «<b>nicht</b> von Gleis vier» → сегодня с <b>Gleis sieben</b>. 16 и 12 — это время отправления (16:12), а не путь.",
    "ex_en": "das Gleis — the platform/track. “<b>nicht</b> von Gleis vier” → today from <b>Gleis sieben</b>. 16 and 12 are the departure time (16:12), not the platform."
   },
   {
    "t": "listen", "ch": "L13,L11", "part": "H",
    "q": "Was kauft der Mann?",
    "lines": [
     ["V", "Guten Morgen! Was darf es sein?"],
     ["M", "Guten Morgen! Ein Kilo Tomaten, bitte."],
     ["V", "Gern. Sonst noch etwas?"],
     ["M", "Ja. Haben Sie heute Erdbeeren?"],
     ["V", "Nein, Erdbeeren haben wir heute leider nicht. Aber die Kirschen sind sehr gut."],
     ["M", "Gut, dann nehme ich auch ein Kilo Kirschen."]
    ],
    "o": ["Tomaten und Erdbeeren", "Tomaten und Kirschen", "nur Tomaten", "Erdbeeren und Kirschen"],
    "a": 1,
    "ex": "Он спрашивает про Erdbeeren, но их <b>leider nicht</b>. Покупает Tomaten и Kirschen («dann nehme ich auch … Kirschen»).",
    "ex_en": "He asks for Erdbeeren, but there are none (<b>leider nicht</b>). He buys Tomaten and Kirschen (“dann nehme ich auch … Kirschen”)."
   },
   {
    "t": "listen", "ch": "L13", "part": "H",
    "q": "Was machen Eva und ihre Freunde heute Abend?",
    "lines": [
     ["F", "Hallo Tom, hier ist Eva. Wir gehen heute Abend nicht ins Kino, der Film kommt erst morgen. Heute essen wir Pizza im Restaurant am Neuen Platz. Wir sind ab halb acht dort. Kommst du auch? Kannst du mich bitte anrufen?"]
    ],
    "o": ["Sie sehen im Kino einen Film.", "Sie essen im Restaurant Pizza.", "Sie essen bei Eva zu Hause Pizza.", "Sie gehen ins Restaurant und dann ins Kino."],
    "a": 1,
    "ex": "«<b>nicht</b> ins Kino, der Film kommt <b>erst morgen</b>» → сегодня только пицца в ресторане am Neuen Platz.",
    "ex_en": "“<b>nicht</b> ins Kino, der Film kommt <b>erst morgen</b>” → tonight it is only pizza at the restaurant am Neuen Platz."
   },
   {
    "t": "listen", "ch": "L13,L16", "part": "H",
    "q": "Wann ist Milan nach Klagenfurt gekommen?",
    "lines": [
     ["M", "Ich heiße Milan und komme aus Serbien. Von 2012 bis 2015 habe ich in Graz studiert. 2016 bin ich nach Klagenfurt gekommen. Hier arbeite ich als Ingenieur.", "Ich heiße Milan und komme aus Serbien. Von zweitausendzwölf bis zweitausendfünfzehn habe ich in Graz studiert. Zweitausendsechzehn bin ich nach Klagenfurt gekommen. Hier arbeite ich als Ingenieur."]
    ],
    "o": ["2016", "2012", "2015", "2006"],
    "a": 0,
    "ex": "zweitausend<b>sechzehn</b> = 2016. 2012–2015 — учёба в Граце. sechzehn = 16, sechs = 6.",
    "ex_en": "zweitausend<b>sechzehn</b> = 2016. 2012–2015 are his studies in Graz. sechzehn = 16, sechs = 6."
   },
   {
    "t": "listen", "ch": "L13,L14,L15", "part": "H",
    "q": "Richtig oder falsch?",
    "lines": [
     ["F", "Gestern bin ich schon um halb sechs aufgestanden. Ich habe nur einen Kaffee getrunken und bin mit dem Bus zur Arbeit gefahren. Am Mittag habe ich eine Suppe gegessen. Nach der Arbeit habe ich meine Schwester besucht. Wir haben zusammen gekocht und einen Film gesehen. Um elf bin ich nach Hause gekommen."]
    ],
    "rows": [
     ["Die Frau ist um 6:30 Uhr aufgestanden.", false],
     ["Sie ist mit dem Bus zur Arbeit gefahren.", true],
     ["Sie hat mit ihrer Schwester gekocht.", true],
     ["Sie ist um 22 Uhr nach Hause gekommen.", false]
    ],
    "ex": "<b>halb sechs</b> = 5:30, не 6:30. «mit dem Bus zur Arbeit gefahren» — верно. «Wir haben zusammen gekocht» — с сестрой. Домой — <b>um elf</b> = 23:00.",
    "ex_en": "<b>halb sechs</b> = 5:30, not 6:30. “mit dem Bus zur Arbeit gefahren” — true. “Wir haben zusammen gekocht” — with her sister. Home <b>um elf</b> = 23:00."
   },
   {
    "t": "listen", "ch": "L13,L10", "part": "H",
    "q": "Richtig oder falsch?",
    "lines": [
     ["F", "Hallo, ich bin neu hier. Ich heiße Aylin."],
     ["M", "Hallo Aylin, ich bin Jakob. Woher kommst du?"],
     ["F", "Aus der Türkei, aus Izmir. Aber ich wohne schon drei Jahre in Österreich."],
     ["M", "Dein Deutsch ist sehr gut! Was machst du in Klagenfurt?"],
     ["F", "Ich studiere Informatik. Und am Wochenende arbeite ich in einem Café."],
     ["M", "Ich studiere auch, aber Musik."]
    ],
    "rows": [
     ["Aylin wohnt schon drei Monate in Österreich.", false],
     ["Aylin kommt aus der Türkei.", true],
     ["Jakob studiert Musik.", true],
     ["Aylin arbeitet am Wochenende.", true]
    ],
    "ex": "drei <b>Jahre</b>, не Monate. «Aus der Türkei, aus Izmir» — верно. Jakob: «Ich studiere auch, aber <b>Musik</b>» — верно. По выходным Aylin работает в кафе.",
    "ex_en": "drei <b>Jahre</b>, not Monate. “Aus der Türkei, aus Izmir” — true. Jakob: “Ich studiere auch, aber <b>Musik</b>” — true. At the weekend Aylin works in a café."
   },
   {
    "t": "read", "ch": "L13,L9", "part": "L",
    "title": "Lesen: Öffnungszeiten",
    "q": "Lesen Sie die Information. Richtig oder falsch?",
    "text": "HALLENBAD SEEPARK\n\nMontag bis Freitag: 9 bis 21 Uhr\nSamstag und Sonntag: 8 bis 20 Uhr\n\nEintritt: 6,50 €\nKinder und Studenten: 4 €\n\nAm 24. Dezember haben wir nicht geöffnet.",
    "rows": [
     ["Am Dienstag kann man um 8 Uhr schwimmen.", false],
     ["Am Samstag ist das Bad bis 20 Uhr offen.", true],
     ["Am 24. Dezember kann man hier nicht schwimmen.", true],
     ["Eine Studentin bezahlt 6,50 Euro.", false]
    ],
    "ex": "Вторник: <b>с 9</b> часов, в 8 ещё закрыто. Суббота: 8–20 — верно. 24 декабря «nicht geöffnet». der Eintritt — плата за вход: студенты платят <b>4 €</b>.",
    "ex_en": "Tuesday: <b>from 9</b>, at 8 it is still closed. Saturday: 8–20 — true. On 24 December “nicht geöffnet”. der Eintritt — admission: students pay <b>4 €</b>."
   },
   {
    "t": "read", "ch": "L13,L14,L15", "part": "L",
    "title": "Lesen: Nachricht aus Salzburg",
    "q": "Lesen Sie die Nachricht. Richtig oder falsch?",
    "text": "Hallo Mama!\n\nWir sind gut in Salzburg angekommen. Der Zug hatte leider 20 Minuten Verspätung, aber Jonas hat uns am Bahnhof abgeholt. Am Nachmittag haben wir einen Spaziergang gemacht und viel fotografiert. Jetzt sind wir im Hotel. Morgen fahren wir nach Hallstatt weiter.\n\nLiebe Grüße\nNina",
    "rows": [
     ["Der Zug ist pünktlich angekommen.", false],
     ["Jonas ist zum Bahnhof gekommen.", true],
     ["Nina bleibt morgen in Salzburg.", false]
    ],
    "ex": "«20 Minuten <b>Verspätung</b>» → не pünktlich. Jonas «hat uns am Bahnhof <b>abgeholt</b>» → он был на вокзале. Завтра они едут дальше в Hallstatt (weiterfahren).",
    "ex_en": "“20 Minuten <b>Verspätung</b>” → not pünktlich. Jonas “hat uns am Bahnhof <b>abgeholt</b>” → he was at the station. Tomorrow they travel on to Hallstatt (weiterfahren)."
   },
   {
    "t": "read", "ch": "L13,L8,L11", "part": "L",
    "title": "Lesen: Anzeige",
    "q": "Lesen Sie die Anzeige. Richtig oder falsch?",
    "text": "ZU VERKAUFEN\n\nFahrrad, rot, 3 Jahre alt: 120 Euro\nKinderbett mit Matratze: 40 Euro\nZwei Stühle: gratis!\n\nBitte nur am Abend anrufen: 0650 44 71 902\nOder schreiben Sie eine E-Mail: m.leitner@example.at",
    "rows": [
     ["Das Fahrrad ist rot.", true],
     ["Das Kinderbett kostet 40 Euro.", true],
     ["Für die Stühle bezahlt man 20 Euro.", false],
     ["Man kann auch eine E-Mail schreiben.", true]
    ],
    "ex": "Велосипед <b>rot</b> — верно. Kinderbett — 40 Euro. Стулья — <b>gratis</b> = бесплатно, платить не нужно. «Oder schreiben Sie eine E-Mail» — можно написать.",
    "ex_en": "The bicycle is <b>rot</b> — true. Kinderbett — 40 Euro. The chairs are <b>gratis</b> = free, you pay nothing. “Oder schreiben Sie eine E-Mail” — you can write."
   },
   {
    "t": "read", "ch": "L13,L9,L16", "part": "L",
    "title": "Lesen: Kochkurs",
    "q": "Lesen Sie die Information. Richtig oder falsch?",
    "text": "KOCHKURS „ÖSTERREICHISCHE KÜCHE“\n\nWann? Jeden Donnerstag im März, 18:00 bis 20:30 Uhr\nWo? Volkshochschule Klagenfurt, Küche im Keller\nPreis: 95 Euro für vier Abende\nAnmeldung: ab 10. Februar, nur online",
    "rows": [
     ["Der Kurs dauert bis halb neun.", true],
     ["Der Kurs ist am Wochenende.", false],
     ["Die Anmeldung beginnt im Jänner.", false],
     ["Ein Abend kostet 95 Euro.", false]
    ],
    "ex": "20:30 = <b>halb neun</b>. Курс по четвергам (Donnerstag), не в выходные. «<b>ab</b> 10. Februar» = начиная с 10 февраля, не в январе. 95 евро — за <b>четыре</b> вечера.",
    "ex_en": "20:30 = <b>halb neun</b>. The course is on Thursdays, not at the weekend. “<b>ab</b> 10. Februar” = from 10 February on, not in January. 95 euros is for <b>four</b> evenings."
   },
   {
    "t": "read", "ch": "L13,L2,L9", "part": "L",
    "title": "Lesen: E-Mail",
    "q": "Lesen Sie die E-Mail. Richtig oder falsch?",
    "text": "Liebe Frau Kogler,\n\nich kann am Dienstag leider nicht zum Termin kommen. Mein Sohn ist krank und ich bleibe zu Hause. Haben Sie am Donnerstag oder am Freitag Zeit? Am Donnerstag arbeite ich bis 15 Uhr, am Freitag habe ich frei. Sie können mich auch anrufen: 0660 318 25 47.\n\nVielen Dank und liebe Grüße\nAmir Hosseini",
    "rows": [
     ["Herr Hosseini möchte einen neuen Termin.", true],
     ["Am Freitag arbeitet Herr Hosseini nicht.", true],
     ["Herr Hosseini ist krank.", false],
     ["Am Donnerstag kann er um 13 Uhr kommen.", false]
    ],
    "ex": "Он спрашивает про четверг или пятницу → хочет новый Termin. «am Freitag habe ich <b>frei</b>» = не работает. Болен <b>сын</b>. В четверг он работает <b>до 15</b> часов, в 13 не может.",
    "ex_en": "He asks about Thursday or Friday → he wants a new Termin. “am Freitag habe ich <b>frei</b>” = he does not work. His <b>son</b> is ill. On Thursday he works <b>until 15:00</b>, so 13:00 is impossible."
   },
   {
    "t": "read", "ch": "L13,L15,L16", "part": "L",
    "title": "Lesen: Iryna",
    "q": "Lesen Sie den Text. Richtig oder falsch?",
    "text": "Ich heiße Iryna und komme aus der Ukraine. 2022 bin ich mit meiner Tochter nach Österreich gekommen. Zuerst haben wir ein Jahr in Wien gewohnt, jetzt leben wir in Klagenfurt. Ich bin Krankenschwester von Beruf, aber hier arbeite ich noch nicht. Am Vormittag lerne ich Deutsch. Meine Tochter geht in die Schule und spricht schon sehr gut Deutsch. Am Wochenende fahren wir oft mit dem Rad an den Wörthersee.",
    "rows": [
     ["Iryna und ihre Tochter haben zwei Jahre in Wien gewohnt.", false],
     ["Iryna ist 2022 nach Klagenfurt gekommen.", false],
     ["Iryna arbeitet in Klagenfurt als Krankenschwester.", false],
     ["Irynas Tochter spricht gut Deutsch.", true]
    ],
    "ex": "В Вене они жили <b>ein Jahr</b> (один год). В 2022 году она приехала в <b>Австрию</b>, в Клагенфурт — позже. «hier arbeite ich <b>noch nicht</b>» = пока не работает. Дочь «spricht schon sehr gut Deutsch».",
    "ex_en": "They lived in Vienna for <b>ein Jahr</b> (one year). In 2022 she came to <b>Austria</b>; Klagenfurt came later. “hier arbeite ich <b>noch nicht</b>” = she does not work yet. Her daughter “spricht schon sehr gut Deutsch”."
   },
   {
    "t": "essay", "ch": "L2,L9,L12", "part": "S",
    "q": "Thema: „Einladung zum Geburtstag“\nSie haben am Samstag Geburtstag und machen eine Party. Schreiben Sie Ihrer Freundin Anna eine Nachricht (5–6 Sätze): Wann ist die Party? Wo ist die Party? Was kann Anna mitbringen? Sie möchten bis Donnerstag eine Antwort.",
    "check": [
     "обращение и прощание: Liebe Anna, … Liebe Grüße, …",
     "когда: am Samstag, um 19 Uhr (am + день, um + время)",
     "где: bei mir zu Hause, in der Seegasse 8",
     "просьба с können, отделяемый глагол целиком в конце: Kannst du … mitbringen?",
     "ответ до четверга: Rufst du mich bis Donnerstag an?",
     "5–6 предложений; глагол на 2-м месте, в вопросе да/нет — на 1-м"
    ],
    "check_en": [
     "greeting and closing: Liebe Anna, … Liebe Grüße, …",
     "when: am Samstag, um 19 Uhr (am + day, um + clock time)",
     "where: bei mir zu Hause, in der Seegasse 8",
     "a request with können, the whole separable verb at the end: Kannst du … mitbringen?",
     "an answer by Thursday: Rufst du mich bis Donnerstag an?",
     "5–6 sentences; verb in position 2, in a yes/no question in position 1"
    ],
    "model": "Liebe Anna, am Samstag habe ich Geburtstag und ich mache eine Party. Ich lade dich ein! Die Party beginnt um 19 Uhr bei mir zu Hause, in der Seegasse 8. Kannst du bitte einen Salat mitbringen? Mein Bruder kommt auch und bringt seine Gitarre mit. Rufst du mich bis Donnerstag an? Liebe Grüße, Bulat"
   }
  ]
 },
 {
  "id": "F2",
  "title": "Final practice test 2",
  "sub": "All 16 chapters: grammar, listening, reading, writing",
  "items": [
   {
    "t": "multi", "ch": "L1", "part": "G",
    "q": "Ergänzen Sie (lesen): Ich ___ gern Bücher, aber mein Mann ___ nur die Zeitung.",
    "a": [["lese"], ["liest"]],
    "ex": "lesen: ich les<b>e</b>; у er/sie/es гласная меняется <b>e → ie</b>: er l<b>ie</b>st.",
    "ex_en": "lesen: ich les<b>e</b>; for er/sie/es the vowel changes <b>e → ie</b>: er l<b>ie</b>st."
   },
   {
    "t": "mc", "ch": "L1,L14", "part": "G",
    "q": "Wir ___ heute sehr müde, wir ___ nur fünf Stunden geschlafen.",
    "o": ["sind … haben", "haben … sind", "sind … sind", "seid … habt"],
    "a": 0,
    "ex": "müde — прилагательное → <b>sein</b>: wir sind müde. schlafen в Perfekt — с <b>haben</b> (нет движения): wir haben geschlafen.",
    "ex_en": "müde is an adjective → <b>sein</b>: wir sind müde. schlafen forms the Perfekt with <b>haben</b> (no movement): wir haben geschlafen."
   },
   {
    "t": "tf", "ch": "L2", "part": "G",
    "q": "Ist der Satz richtig?\nWir möchten am Samstag gehen ins Theater.",
    "a": false,
    "say": "Wir möchten am Samstag ins Theater gehen.",
    "ex": "Рамка: möchten на 2-м месте, а инфинитив — <b>в самом конце</b>: … ins Theater <b>gehen</b>.",
    "ex_en": "Sentence bracket: möchten in position 2 and the infinitive <b>at the very end</b>: … ins Theater <b>gehen</b>."
   },
   {
    "t": "order", "ch": "L3,L14,L12", "part": "G",
    "q": "Ordnen Sie die Frage.",
    "w": ["Hast", "du", "gestern", "deine Eltern", "angerufen", "?"],
    "a": ["hast du gestern deine eltern angerufen", "hast du deine eltern gestern angerufen"],
    "show": "Hast du gestern deine Eltern angerufen?",
    "ex": "Вопрос да/нет в Perfekt: <b>haben на 1-м месте</b>, потом подлежащее, Partizip II (an-ge-rufen) — в конце.",
    "ex_en": "Yes/no question in the Perfekt: <b>haben in position 1</b>, then the subject; the Partizip II (an-ge-rufen) goes to the end."
   },
   {
    "t": "mc", "ch": "L3,L4", "part": "G",
    "q": "Welche Antwort passt?\n„Hat das Hotel kein Restaurant?“",
    "o": ["Ja, es hat ein Restaurant.", "Nein, es hat ein Restaurant.", "Doch, es hat ein Restaurant.", "Doch, es hat kein Restaurant."],
    "a": 2,
    "ex": "Вопрос с отрицанием (kein) + ответ «нет, есть же!» → <b>Doch</b>. «Ja» после такого вопроса не говорят; «Nein» значит, что ресторана нет.",
    "ex_en": "A negative question (kein) + the answer “yes, it does!” → <b>Doch</b>. “Ja” is not used after such a question; “Nein” means there is no restaurant."
   },
   {
    "t": "sel", "ch": "L4,L5", "part": "G",
    "q": "Am Bahnhof. Ergänzen Sie: nicht, kein, keine oder keinen.",
    "rows": [
     ["Das ist ___ mein Koffer.", "nicht"],
     ["Ich habe ___ Rucksack, nur eine Tasche.", "keinen"],
     ["Oh nein, ich habe ___ Fahrkarte!", "keine"],
     ["Das ist ___ Problem, wir kaufen eine im Zug.", "kein"],
     ["Der Zug fährt heute leider ___.", "nicht"]
    ],
    "c": ["nicht", "kein", "keine", "keinen"],
    "ex": "Перед mein/der — <b>nicht</b>: nicht mein Koffer. Существительное с ein или без артикля — <b>kein</b>: keinen Rucksack (der, Akkusativ), keine Fahrkarte (die), kein Problem (das, после sein — Nominativ). Глагол отрицаем через <b>nicht</b>: fährt … nicht.",
    "ex_en": "Before mein/der — <b>nicht</b>: nicht mein Koffer. A noun with ein or without an article — <b>kein</b>: keinen Rucksack (der, Akkusativ), keine Fahrkarte (die), kein Problem (das, Nominativ after sein). A verb is negated with <b>nicht</b>: fährt … nicht."
   },
   {
    "t": "mc", "ch": "L5", "part": "G",
    "q": "Zum Frühstück esse ich ___ Semmel mit Butter und trinke ___ Kaffee.",
    "o": ["ein … einen", "eine … ein", "einen … eine", "eine … einen"],
    "a": 3,
    "ex": "essen и trinken + Akkusativ. die Semmel → <b>eine</b> (не меняется), der Kaffee → ein<b>en</b>.",
    "ex_en": "essen and trinken + Akkusativ. die Semmel → <b>eine</b> (no change), der Kaffee → ein<b>en</b>."
   },
   {
    "t": "fill", "ch": "L5,L6", "part": "G",
    "q": "Hast du ___ Reisepass? (dein)",
    "a": ["deinen"],
    "ex": "haben + Akkusativ; der Reisepass → мужской род получает <b>-en</b>: dein<b>en</b> Reisepass.",
    "ex_en": "haben + Akkusativ; der Reisepass → the masculine takes <b>-en</b>: dein<b>en</b> Reisepass."
   },
   {
    "t": "sel", "ch": "L6", "part": "G",
    "q": "Pauls Familie. Ergänzen Sie.",
    "rows": [
     ["Paul hat eine Schwester. ___ Schwester heißt Vera.", "seine"],
     ["Vera hat einen Mann. ___ Mann heißt Tim.", "ihr"],
     ["Vera und Tim sagen: „Das sind ___ Kinder Mia und Leo.“", "unsere"],
     ["Paul fragt: „Vera, wo ist ___ Mann heute?“", "dein"]
    ],
    "c": ["seine", "ihr", "unsere", "dein", "sein", "deine"],
    "ex": "Шаг 1 — чей? Paul (er) → sein-, Vera (sie) → ihr-, wir → unser-, du → dein-. Шаг 2 — окончание по существительному: die Schwester, die Kinder → <b>-e</b>; der Mann → без окончания.",
    "ex_en": "Step 1 — whose? Paul (er) → sein-, Vera (sie) → ihr-, wir → unser-, du → dein-. Step 2 — the ending follows the noun: die Schwester, die Kinder → <b>-e</b>; der Mann → no ending."
   },
   {
    "t": "mc", "ch": "L7", "part": "G",
    "q": "Hier gibt es zwei ___ und drei Cafés. (das Hotel)",
    "o": ["Hotels", "Hotele", "Hotelen", "Hotel"],
    "a": 0,
    "ex": "Иностранные слова обычно получают <b>-s</b>: das Hotel → die Hotel<b>s</b>, как das Café → die Cafés.",
    "ex_en": "Foreign words usually take <b>-s</b>: das Hotel → die Hotel<b>s</b>, like das Café → die Cafés."
   },
   {
    "t": "mc", "ch": "L8", "part": "G",
    "q": "Die Miete ist 835 Euro im Monat. Wie schreibt man die Zahl?",
    "o": ["achthundertdreiundfünfzig", "achthundertfünfzigdrei", "achtzigfünfunddreißig", "achthundertfünfunddreißig"],
    "a": 3,
    "ex": "835 = achthundert + <b>fünf</b>und<b>dreißig</b>: после сотен сначала единицы, потом десятки. dreiundfünfzig = 53.",
    "ex_en": "835 = achthundert + <b>fünf</b>und<b>dreißig</b>: after the hundreds the units come first, then the tens. dreiundfünfzig = 53."
   },
   {
    "t": "mc", "ch": "L9", "part": "G",
    "q": "Es ist zwanzig nach vier am Nachmittag. Wie spät ist es offiziell?",
    "o": ["4:20 Uhr", "16:40 Uhr", "15:40 Uhr", "16:20 Uhr"],
    "a": 3,
    "say": "Es ist sechzehn Uhr zwanzig.",
    "ex": "zwanzig <b>nach</b> vier = 4:20; после обеда официально считают до 24 → <b>16:20</b>. 15:40 = zwanzig <b>vor</b> vier.",
    "ex_en": "zwanzig <b>nach</b> vier = 4:20; in the afternoon the official time counts to 24 → <b>16:20</b>. 15:40 = zwanzig <b>vor</b> vier."
   },
   {
    "t": "fill", "ch": "L9", "part": "G",
    "q": "Schreiben Sie die Uhrzeit informell in Worten: 10:30",
    "a": ["halb elf", "es ist halb elf"],
    "show": "halb elf",
    "ex": "<b>halb</b> — всегда к следующему часу, как «половина одиннадцатого»: 10:30 = halb <b>elf</b>.",
    "ex_en": "<b>halb</b> always points to the next hour (“half to eleven”): 10:30 = halb <b>elf</b>."
   },
   {
    "t": "sel", "ch": "L9,L16", "part": "G",
    "q": "Lenas Geburtstag. Ergänzen Sie: am, um, im oder in.",
    "rows": [
     ["Lena hat ___ 12. Mai Geburtstag.", "am"],
     ["Die Party beginnt ___ 19 Uhr.", "um"],
     ["___ Mai kann man schon im Garten feiern.", "im"],
     ["Wir tanzen bis ein Uhr ___ der Nacht.", "in"],
     ["___ Abend kommen auch Lenas Eltern.", "am"]
    ],
    "c": ["am", "um", "im", "in"],
    "ex": "<b>am</b> + дата, день или часть дня (am 12. Mai, am Abend) · <b>um</b> + время на часах · <b>im</b> + месяц · исключение: <b>in der</b> Nacht.",
    "ex_en": "<b>am</b> + date, day or part of the day (am 12. Mai, am Abend) · <b>um</b> + clock time · <b>im</b> + month · the exception: <b>in der</b> Nacht."
   },
   {
    "t": "tf", "ch": "L10", "part": "G",
    "q": "Ist das richtig?\n„Grüß Gott, Herr Doktor! Wie geht es dir?“",
    "a": false,
    "say": "Grüß Gott, Herr Doktor! Wie geht es Ihnen?",
    "ex": "«Grüß Gott, Herr Doktor» — обращение на Sie → Wie geht es <b>Ihnen</b>? «dir» говорят друзьям и семье.",
    "ex_en": "“Grüß Gott, Herr Doktor” is formal (Sie) → Wie geht es <b>Ihnen</b>? “dir” is for friends and family."
   },
   {
    "t": "gap", "ch": "L11", "part": "G",
    "q": "Im Café. Ergänzen Sie.",
    "parts": [
     "Gast: Entschuldigung, die ",
     ", bitte! — Kellnerin: Hier, bitte. Was möchten Sie trinken? — Gast: Eine ",
     " Tee mit Zitrone. Und ich habe auch ",
     ". Was können Sie empfehlen? — Kellnerin: Die Gemüsesuppe ist heute sehr gut. — Gast: Gut, die nehme ich. … Zahlen, bitte! — Kellnerin: Das macht 9,80 Euro. — Gast: Hier sind 11 Euro. ",
     " so!"
    ],
    "bank": ["Speisekarte", "Tasse", "Hunger", "Stimmt", "Glas", "Löffel", "Teller"],
    "a": ["Speisekarte", "Tasse", "Hunger", "Stimmt"],
    "ex": "die Speisekarte — меню (сначала заказ, счёт потом). <b>Eine</b> Tasse Tee (das Glas было бы «ein Glas»). Hunger haben — быть голодным. <b>Stimmt so!</b> — сдачи не надо.",
    "ex_en": "die Speisekarte — the menu (you order first, the bill comes later). <b>Eine</b> Tasse Tee (das Glas would be “ein Glas”). Hunger haben — to be hungry. <b>Stimmt so!</b> — keep the change."
   },
   {
    "t": "mc", "ch": "L12,L3", "part": "G",
    "q": "Was ist richtig?",
    "o": ["Wo einkaufst du am Samstag?", "Wo kaufst du am Samstag ein?", "Wo kaufst ein du am Samstag?", "Wo du kaufst am Samstag ein?"],
    "a": 1,
    "ex": "einkaufen — отделяемый: после W-слова спрягаемая часть <b>kaufst</b> на 2-м месте, потом подлежащее, приставка <b>ein</b> — в самом конце.",
    "ex_en": "einkaufen is separable: after the W-word the conjugated part <b>kaufst</b> is in position 2, then the subject; the prefix <b>ein</b> goes to the very end."
   },
   {
    "t": "short", "ch": "L12", "part": "S",
    "q": "Schreiben Sie den Satz richtig!\nwir / am Hauptbahnhof / aussteigen / .",
    "a": ["wir steigen am hauptbahnhof aus", "am hauptbahnhof steigen wir aus", "steigen wir am hauptbahnhof aus"],
    "show": "Wir steigen am Hauptbahnhof aus.",
    "ex": "aussteigen — отделяемый: wir <b>steigen</b> … <b>aus</b>. Глагол на 2-м месте, приставка в конце.",
    "ex_en": "aussteigen is separable: wir <b>steigen</b> … <b>aus</b>. The verb is in position 2, the prefix at the end."
   },
   {
    "t": "tf", "ch": "L12,L2", "part": "G",
    "q": "Ist der Satz richtig?\nKannst du bitte das Fenster zumachen?",
    "a": true,
    "ex": "Верно: с модальным глаголом отделяемый глагол стоит в конце <b>целиком</b>, в инфинитиве: … zumachen. Без können: Machst du bitte das Fenster zu?",
    "ex_en": "Correct: with a modal verb the separable verb stays <b>in one piece</b> at the end, as an infinitive: … zumachen. Without können: Machst du bitte das Fenster zu?"
   },
   {
    "t": "multi", "ch": "L14", "part": "G",
    "q": "Ergänzen Sie im Perfekt: Am Vormittag habe ich E-Mails ___ (schreiben), mit dem Chef ___ (telefonieren) und das Büro ___ (aufräumen).",
    "a": [["geschrieben"], ["telefoniert"], ["aufgeräumt"]],
    "ex": "schreiben — неправильный: geschr<b>ie</b>ben. Глаголы на -ieren — <b>без ge-</b>: telefoniert. Отделяемые — ge в середине: auf<b>ge</b>räumt.",
    "ex_en": "schreiben is irregular: geschr<b>ie</b>ben. Verbs in -ieren take <b>no ge-</b>: telefoniert. Separable verbs put ge in the middle: auf<b>ge</b>räumt."
   },
   {
    "t": "mc", "ch": "L14,L12", "part": "G",
    "q": "Welche Antwort ist richtig?\nWas hast du am Wochenende gemacht?",
    "o": ["Ich bin meine Großeltern besucht.", "Ich habe meine Großeltern gebesucht.", "Ich habe meine Großeltern besucht.", "Ich habe besucht meine Großeltern."],
    "a": 2,
    "ex": "besuchen + Akkusativ → <b>haben</b>. Приставка be- не отделяется → Partizip <b>без ge-</b>: besucht. Partizip стоит в конце.",
    "ex_en": "besuchen + Akkusativ → <b>haben</b>. The prefix be- is inseparable → Partizip <b>without ge-</b>: besucht. The Partizip goes to the end."
   },
   {
    "t": "short", "ch": "L15,L12", "part": "S",
    "q": "Schreiben Sie im Perfekt:\nIch stehe um halb sieben auf.",
    "a": ["ich bin um halb sieben aufgestanden", "um halb sieben bin ich aufgestanden"],
    "show": "Ich bin um halb sieben aufgestanden.",
    "ex": "aufstehen — смена состояния → <b>sein</b>. Partizip II: auf-<b>ge</b>-stand-en, в конце предложения.",
    "ex_en": "aufstehen is a change of state → <b>sein</b>. Partizip II: auf-<b>ge</b>-stand-en, at the end of the sentence."
   },
   {
    "t": "mc", "ch": "L15", "part": "G",
    "q": "Am Sonntag ___ wir zu Hause ___.",
    "o": ["haben … geblieben", "sind … gebleibt", "sind … geblieben", "haben … gebleibt"],
    "a": 2,
    "ex": "bleiben — особый глагол: Perfekt с <b>sein</b>, хотя движения нет. Partizip II: gebl<b>ie</b>ben.",
    "ex_en": "bleiben is a special verb: Perfekt with <b>sein</b> although there is no movement. Partizip II: gebl<b>ie</b>ben."
   },
   {
    "t": "mc", "ch": "L16", "part": "G",
    "q": "Herr Rezaei kommt ___ Iran und wohnt jetzt ___ Schweiz.",
    "o": ["aus … in die", "aus der … in der", "aus dem … in die", "aus dem … in der"],
    "a": 3,
    "ex": "Страны с артиклем: <b>der</b> Iran → aus <b>dem</b> Iran; <b>die</b> Schweiz → где? in <b>der</b> Schweiz. «in die Schweiz» — это куда (fahren, fliegen).",
    "ex_en": "Countries with an article: <b>der</b> Iran → aus <b>dem</b> Iran; <b>die</b> Schweiz → where? in <b>der</b> Schweiz. “in die Schweiz” is direction (fahren, fliegen)."
   },
   {
    "t": "mc", "ch": "L16", "part": "G",
    "q": "Heute bleibe ich ___ Hause, aber morgen fahre ich ___ Graz.",
    "o": ["nach … nach", "zu … nach", "zu … in", "in … nach"],
    "a": 1,
    "ex": "<b>zu Hause</b> — дома (где?), nach Hause — домой (куда?). Город без артикля, куда? → <b>nach</b> Graz.",
    "ex_en": "<b>zu Hause</b> — at home (where?), nach Hause — home (where to?). A city without an article, where to? → <b>nach</b> Graz."
   },
   {
    "t": "fill", "ch": "L16,L8", "part": "G",
    "q": "Schreiben Sie die Jahreszahl in Worten!\nMein Bruder ist 1987 nach Wien gekommen.",
    "a": ["neunzehnhundertsiebenundachtzig", "neunzehnhundert siebenundachtzig"],
    "ex": "До 2000 года год читается <b>сотнями</b>: neunzehn<b>hundert</b> + siebenundachtzig (не «eintausendneunhundert…»).",
    "ex_en": "Before 2000 a year is read in <b>hundreds</b>: neunzehn<b>hundert</b> + siebenundachtzig (not “eintausendneunhundert…”)."
   },
   {
    "t": "multi", "ch": "L10", "part": "S",
    "q": "Yuki sagt: „Mein Familienname ist Tanaka. Ich komme aus Japan und bin Studentin. Ich wohne in 9020 Klagenfurt und bin ledig.“ Füllen Sie das Formular aus.\nVorname ___ · Familienname ___ · Land ___ · PLZ ___ · Wohnort ___ · Beruf ___ · Familienstand ___",
    "show": ["Yuki", "Tanaka", "Japan", "9020", "Klagenfurt", "Studentin", "ledig"],
    "a": [["Yuki"], ["Tanaka"], ["Japan"], ["9020"], ["Klagenfurt", "Klagenfurt am Wörthersee"], ["Studentin"], ["ledig"]],
    "say": false,
    "ex": "Vorname — имя (Yuki), Familienname — фамилия (Tanaka). PLZ — индекс (9020), Wohnort — город, где живёшь. Beruf: женская форма на <b>-in</b> (Studentin). ledig — не замужем.",
    "ex_en": "Vorname — first name (Yuki), Familienname — surname (Tanaka). PLZ — postcode (9020), Wohnort — the town you live in. Beruf: the feminine form in <b>-in</b> (Studentin). ledig — single."
   },
   {
    "t": "listen", "ch": "L13,L8", "part": "H",
    "q": "Wie viel bezahlt der Mann?",
    "lines": [
     ["M", "Guten Tag! Eine Fahrkarte nach Graz, bitte."],
     ["F", "Gern. Das kostet achtundzwanzig Euro sechzig."],
     ["M", "Oh, das ist teuer. Und für Studenten?"],
     ["F", "Für Studenten kostet die Fahrkarte neunzehn Euro neunzig."],
     ["M", "Sehr gut, ich bin Student. Hier ist meine Karte."]
    ],
    "o": ["28,60 €", "19,60 €", "19,90 €", "90,19 €"],
    "a": 2,
    "ex": "Обычный билет — 28,60, но он студент → <b>neunzehn Euro neunzig</b> = 19,90 €. sechzig (60) относится к первой цене.",
    "ex_en": "The normal ticket is 28,60, but he is a student → <b>neunzehn Euro neunzig</b> = 19,90 €. sechzig (60) belongs to the first price."
   },
   {
    "t": "listen", "ch": "L13,L9", "part": "H",
    "q": "Wann ist der Deutschkurs diese Woche?",
    "lines": [
     ["F", "Guten Tag, hier ist Frau Steiner vom Deutschkurs. Am Mittwoch ist leider kein Kurs, ich bin krank. Wir machen den Kurs diese Woche am Freitag, von siebzehn Uhr bis neunzehn Uhr dreißig, in Raum zwölf. Danke und bis Freitag!"]
    ],
    "o": ["am Mittwoch ab 17 Uhr", "am Freitag ab 12 Uhr", "am Mittwoch ab 19:30 Uhr", "am Freitag ab 17 Uhr"],
    "a": 3,
    "ex": "В среду курса <b>нет</b> (kein Kurs) → в пятницу, <b>von siebzehn Uhr</b>. 19:30 — конец занятия, zwölf — номер аудитории.",
    "ex_en": "There is <b>no</b> class on Wednesday (kein Kurs) → on Friday, <b>von siebzehn Uhr</b>. 19:30 is the end of the class; zwölf is the room number."
   },
   {
    "t": "listen", "ch": "L13,L15", "part": "H",
    "q": "Wie fährt der Mann jetzt zur Arbeit?",
    "lines": [
     ["F", "Fährst du mit dem Auto zur Arbeit?"],
     ["M", "Nein, das Auto braucht meine Frau. Letztes Jahr bin ich mit dem Bus gefahren, aber der Bus hat oft Verspätung. Jetzt fahre ich immer mit dem Rad."]
    ],
    "o": ["mit dem Rad", "mit dem Auto", "mit dem Bus", "mit dem Zug"],
    "a": 0,
    "ex": "Auto — у жены. На автобусе он ездил <b>в прошлом году</b> (bin … gefahren). <b>Jetzt</b> — mit dem Rad.",
    "ex_en": "His wife needs the car. He took the bus <b>last year</b> (bin … gefahren). <b>Jetzt</b> — mit dem Rad."
   },
   {
    "t": "listen", "ch": "L13,L6", "part": "H",
    "q": "Wie viele Geschwister hat Samira?",
    "lines": [
     ["F", "Ich heiße Samira. Meine Familie ist groß. Mein Bruder Karim ist dreißig und wohnt in Wien. Meine Schwestern Leila und Dina gehen noch in die Schule. Und meine Cousine Rana wohnt auch bei uns."]
    ],
    "o": ["zwei", "drei", "vier", "fünf"],
    "a": 1,
    "ex": "Geschwister = братья и сёстры: Karim + Leila + Dina = <b>drei</b>. Rana — Cousine (двоюродная сестра), она не считается.",
    "ex_en": "Geschwister = brothers and sisters: Karim + Leila + Dina = <b>drei</b>. Rana is a Cousine and does not count."
   },
   {
    "t": "listen", "ch": "L13,L8,L9", "part": "H",
    "q": "Richtig oder falsch?",
    "lines": [
     ["M", "Guten Abend! Haben Sie ein Zimmer frei?"],
     ["F", "Guten Abend! Für wie viele Nächte?"],
     ["M", "Für zwei Nächte, bis Sonntag."],
     ["F", "Ja, wir haben ein Zimmer mit Balkon. Es kostet neunundachtzig Euro für eine Nacht, mit Frühstück."],
     ["M", "Und wann gibt es Frühstück?"],
     ["F", "Von sieben bis zehn Uhr."],
     ["M", "Sehr gut, ich nehme das Zimmer."]
    ],
    "rows": [
     ["Das Zimmer hat einen Balkon.", true],
     ["Der Mann möchte drei Nächte bleiben.", false],
     ["Das Zimmer kostet 98 Euro für eine Nacht.", false],
     ["Frühstück gibt es ab 6 Uhr.", false]
    ],
    "ex": "«ein Zimmer mit Balkon» — верно. <b>Zwei</b> Nächte. neun<b>und</b>achtzig = 89, не 98. Завтрак «<b>von sieben</b> bis zehn Uhr» — с семи, не с шести.",
    "ex_en": "“ein Zimmer mit Balkon” — true. <b>Zwei</b> Nächte. neun<b>und</b>achtzig = 89, not 98. Breakfast “<b>von sieben</b> bis zehn Uhr” — from seven, not from six."
   },
   {
    "t": "listen", "ch": "L13,L15,L16", "part": "H",
    "q": "Richtig oder falsch?",
    "lines": [
     ["M", "Im August sind meine Frau und ich nach Kroatien gefahren. Wir sind mit dem Auto gefahren, das hat sechs Stunden gedauert. Wir haben zehn Tage in einem Hotel am Meer gewohnt. Am Abend haben wir oft Fisch gegessen. Ende August sind wir nach Hause gekommen."]
    ],
    "rows": [
     ["Der Mann ist im Juli nach Kroatien gefahren.", false],
     ["Er ist mit dem Auto gefahren.", true],
     ["Die Fahrt hat sechs Stunden gedauert.", true],
     ["Er hat zwei Wochen am Meer gewohnt.", false]
    ],
    "ex": "Поехали <b>im August</b>. «mit dem Auto», дорога — <b>sechs Stunden</b>. На море жили <b>zehn Tage</b>, а не две недели.",
    "ex_en": "They went <b>im August</b>. “mit dem Auto”, the drive took <b>sechs Stunden</b>. They stayed by the sea for <b>zehn Tage</b>, not two weeks."
   },
   {
    "t": "read", "ch": "L13,L9,L8", "part": "L",
    "title": "Lesen: Fahrplan",
    "q": "Lesen Sie den Fahrplan. Richtig oder falsch?",
    "text": "BUS 40: Bahnhof → Seebad\n\nMontag bis Freitag: 6:00 bis 20:00 Uhr, alle 15 Minuten\nSamstag: 7:00 bis 18:00 Uhr, alle 30 Minuten\nSonntag: kein Bus\n\nFahrzeit: 20 Minuten\nFahrkarte: 2,60 € im Bus · 2,10 € online",
    "rows": [
     ["Am Montag fährt um 19 Uhr ein Bus.", true],
     ["Am Sonntag fährt der Bus alle 30 Minuten.", false],
     ["Im Bus kostet die Fahrkarte 2,60 Euro.", true],
     ["Die Fahrt dauert 20 Minuten.", true]
    ],
    "ex": "<b>alle 15 Minuten</b> = каждые 15 минут. В понедельник автобус ходит с 6:00 до 20:00 → в 19 часов есть. Sonntag: <b>kein Bus</b>. В автобусе билет 2,60 €. Fahrzeit (время в пути) — 20 Minuten.",
    "ex_en": "<b>alle 15 Minuten</b> = every 15 minutes. On Monday the bus runs from 6:00 to 20:00 → there is one at 19:00. Sonntag: <b>kein Bus</b>. On the bus the ticket costs 2,60 €. Fahrzeit (journey time) — 20 Minuten."
   },
   {
    "t": "read", "ch": "L13,L14,L12", "part": "L",
    "title": "Lesen: Zettel",
    "q": "Lesen Sie den Zettel. Richtig oder falsch?",
    "text": "Hallo Felix!\n\nIch bin schon ins Büro gefahren und arbeite heute bis sechs Uhr am Abend. Kannst du bitte einkaufen? Wir brauchen Milch, Eier und einen Salat. Brot habe ich gestern gekauft. Und kannst du Leni um vier vom Kindergarten abholen?\n\nDanke!\nHanna",
    "rows": [
     ["Leni ist bis 16 Uhr im Kindergarten.", true],
     ["Hanna ist jetzt zu Hause.", false],
     ["Hanna arbeitet heute bis 18 Uhr.", true],
     ["Hanna und Felix brauchen Brot.", false]
    ],
    "ex": "Leni нужно забрать из детского сада (Kindergarten) <b>um vier</b> = 16:00. Hanna «schon ins Büro gefahren» — она на работе, до <b>sechs Uhr am Abend</b> = 18:00. Хлеб она купила вчера (gestern gekauft).",
    "ex_en": "Leni is to be picked up from the Kindergarten (nursery school) <b>um vier</b> = 16:00. Hanna “schon ins Büro gefahren” — she is at work, until <b>sechs Uhr am Abend</b> = 18:00. She bought bread yesterday (gestern gekauft)."
   },
   {
    "t": "read", "ch": "L13,L9,L16", "part": "L",
    "title": "Lesen: Programm",
    "q": "Lesen Sie das Programm. Richtig oder falsch?",
    "text": "STADTFEST KLAGENFURT\nSamstag, 10. Juli\n\n10:00 Uhr: Markt am Neuen Platz (Obst, Gemüse, Käse)\n14:00 Uhr: Kinderprogramm im Park\n18:30 Uhr: Konzert mit der Band „Seewind“\n22:00 Uhr: Disco im Rathaus\n\nAlles gratis!",
    "rows": [
     ["Am Vormittag kann man Käse kaufen.", true],
     ["Das Konzert beginnt um halb sechs.", false],
     ["Die Disco kostet 10 Euro.", false],
     ["Das Stadtfest ist im Sommer.", true]
    ],
    "ex": "Markt в 10:00 — это Vormittag, там есть Käse. 18:30 = halb <b>sieben</b>, не halb sechs. «Alles <b>gratis</b>» = всё бесплатно. Juli — летний месяц.",
    "ex_en": "The Markt at 10:00 is in the Vormittag and sells Käse. 18:30 = halb <b>sieben</b>, not halb sechs. “Alles <b>gratis</b>” = everything is free. Juli is a summer month."
   },
   {
    "t": "read", "ch": "L13,L9,L10", "part": "L",
    "title": "Lesen: Stellenanzeige",
    "q": "Lesen Sie die Anzeige. Richtig oder falsch?",
    "text": "WIR SUCHEN: Kellner / Kellnerin\nfür unser Café am Wörthersee\n\nArbeitszeit: Freitag bis Sonntag, 10 bis 18 Uhr\nVon Mai bis September\nSie sprechen gut Deutsch und ein bisschen Englisch.\nWir bezahlen 13 Euro für eine Stunde.\n\nTelefon: 0463 21 90 55 (Frau Wieser, Montag bis Freitag ab 9 Uhr)",
    "rows": [
     ["Im Winter gibt es die Arbeit nicht.", true],
     ["Man arbeitet acht Stunden am Tag.", true],
     ["Die Arbeit ist von Montag bis Freitag.", false],
     ["Man kann Frau Wieser am Dienstag um 8 Uhr anrufen.", false]
    ],
    "ex": "Работа только <b>von Mai bis September</b>. 10–18 Uhr = восемь часов. Рабочие дни — Freitag bis Sonntag; с понедельника по пятницу — это время для звонков, и только <b>ab 9 Uhr</b>.",
    "ex_en": "The job is only <b>von Mai bis September</b>. 10–18 Uhr = eight hours. The working days are Freitag bis Sonntag; Monday to Friday is when you can phone, and only <b>ab 9 Uhr</b>."
   },
   {
    "t": "read", "ch": "L13,L2,L12", "part": "L",
    "title": "Lesen: Chat",
    "q": "Lesen Sie den Chat. Richtig oder falsch?",
    "text": "Tim: Hallo Lara! Hast du am Samstag Zeit? Wir können Tennis spielen.\nLara: Am Samstag besuche ich meine Oma in Villach. Ich komme erst am Abend zurück. Geht es am Sonntag?\nTim: Am Sonntag schlafe ich am Vormittag lange. Aber ab zwei Uhr habe ich Zeit.\nLara: Super! Dann spielen wir um drei. Ich bringe die Bälle mit.",
    "rows": [
     ["Tim möchte Tennis spielen.", true],
     ["Lara ist am Samstag in Villach.", true],
     ["Tim hat am Sonntag um zehn Uhr Zeit.", false],
     ["Tim und Lara spielen am Sonntag am Nachmittag.", true]
    ],
    "ex": "Tim: «Wir können Tennis spielen» — он хочет играть. В субботу Lara у бабушки <b>in Villach</b> и вернётся только вечером. Утром в воскресенье Tim спит, время есть <b>ab zwei Uhr</b>. Играют в воскресенье <b>um drei</b> — это Nachmittag.",
    "ex_en": "Tim: “Wir können Tennis spielen” — he wants to play. On Saturday Lara is at her grandmother’s <b>in Villach</b> and comes back only in the evening. On Sunday morning Tim sleeps; he is free <b>ab zwei Uhr</b>. They play on Sunday <b>um drei</b> — that is the Nachmittag."
   },
   {
    "t": "read", "ch": "L13,L12,L9", "part": "L",
    "title": "Lesen: Mein Tag",
    "q": "Lesen Sie den Text. Richtig oder falsch?",
    "text": "Ich heiße Markus und bin Koch in einem Hotel in Velden. Mein Tag beginnt früh: Ich stehe um halb fünf auf und fahre um fünf mit dem Auto zur Arbeit. Von sechs bis zehn mache ich das Frühstück für die Gäste. Am Nachmittag habe ich frei. Dann schlafe ich eine Stunde oder ich gehe schwimmen. Am Abend arbeite ich noch einmal von sechs bis neun. Am Montag und am Dienstag habe ich frei.",
    "rows": [
     ["Markus steht um 5:30 Uhr auf.", false],
     ["Am Nachmittag arbeitet Markus im Hotel.", false],
     ["Markus fährt mit dem Bus zur Arbeit.", false],
     ["Markus arbeitet fünf Tage in der Woche.", true]
    ],
    "ex": "<b>halb fünf</b> = 4:30, не 5:30. «Am Nachmittag habe ich <b>frei</b>» — днём он не работает. На работу — mit dem <b>Auto</b>. Понедельник и вторник свободны → работает 5 дней из 7.",
    "ex_en": "<b>halb fünf</b> = 4:30, not 5:30. “Am Nachmittag habe ich <b>frei</b>” — he does not work then. He goes to work mit dem <b>Auto</b>. Monday and Tuesday are free → he works 5 days out of 7."
   },
   {
    "t": "essay", "ch": "L14,L15,L2", "part": "S",
    "q": "Thema: „Neu in Klagenfurt“\nSie wohnen jetzt in Klagenfurt. Schreiben Sie Ihrem Freund Alex eine Nachricht (5–6 Sätze): Wann sind Sie angekommen? Wie ist Ihre Wohnung? Was haben Sie schon gemacht? Was möchten Sie am Wochenende machen?",
    "check": [
     "обращение и прощание: Hallo Alex, … Liebe Grüße, …",
     "приезд — Perfekt с sein: Ich bin am Montag in Klagenfurt angekommen.",
     "квартира — Präsens: Meine Wohnung ist … Sie hat einen/eine/ein …",
     "что уже сделал — Perfekt: Ich habe … gekauft. Ich bin … gefahren.",
     "планы — möchten + инфинитив в конце: Am Wochenende möchte ich ins Kino gehen.",
     "5–6 предложений; Partizip II в конце предложения"
    ],
    "check_en": [
     "greeting and closing: Hallo Alex, … Liebe Grüße, …",
     "arrival — Perfekt with sein: Ich bin am Montag in Klagenfurt angekommen.",
     "the flat — Präsens: Meine Wohnung ist … Sie hat einen/eine/ein …",
     "what you have done — Perfekt: Ich habe … gekauft. Ich bin … gefahren.",
     "plans — möchten + infinitive at the end: Am Wochenende möchte ich ins Kino gehen.",
     "5–6 sentences; the Partizip II at the end of the sentence"
    ],
    "model": "Hallo Alex, ich bin am Montag in Klagenfurt angekommen. Meine Wohnung ist klein, aber hell und sie hat einen Balkon. Ich habe schon einen Tisch und zwei Stühle gekauft. Gestern bin ich mit dem Rad an den Wörthersee gefahren. Am Wochenende möchte ich ins Kino gehen. Kommst du mich bald besuchen? Liebe Grüße, Bulat"
   }
  ]
 }
);
})();
