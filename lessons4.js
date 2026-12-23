// Цикл 4/8: глава «Чтение и аудирование» + дополнительные упражнения к главам 8, 10, 11 (RU ex + ex_en)
(function(){
const L=window.LESSONS=window.LESSONS||[];
L.push({id:'L13', title:'13. Reading & listening practice', goal:'Train the Lesen and Hören parts of the Abschlusstest: short texts, announcements, messages.',
theory:`
<h3>Как решать Lesen (чтение)</h3>
<ol><li>Сначала прочитай <b>утверждения</b>, потом текст — так ты знаешь, что искать.</li>
<li>Ищи в тексте <b>ключевые слова</b> из утверждения: числа, время, дни, имена.</li>
<li>Осторожно с <b>nicht / kein / noch kein / nur</b>: «noch keinen Kühlschrank» = холодильника ещё <b>нет</b>.</li>
<li>Синонимы и перефразирование: <i>Student = studiert</i>; <i>krank</i> → <i>kommt nicht</i>.</li></ol>
<h3>Как решать Hören (аудирование)</h3>
<ol><li>До прослушивания прочитай вопрос и варианты: какие времена/числа там есть?</li>
<li>В вариантах обычно есть <b>ловушка</b>: число, которое тоже звучит, но не отвечает на вопрос (время встречи ≠ время фильма).</li>
<li>Обычно текст звучит 2 раза: первый — общий смысл, второй — проверка деталей.</li></ol>
<div class="tip">Слова-подсказки: <b>leider</b> (к сожалению → что-то не получается), <b>Verspätung</b> (опоздание), <b>erst</b> (только / не раньше чем: «erst um elf» = только в 11), <b>noch einmal</b> (ещё раз).</div>`,
theory_en:`
<h3>How to do Lesen (reading)</h3>
<ol><li>Read the <b>statements</b> first, then the text — so you know what to look for.</li>
<li>Look for <b>key words</b> from the statement in the text: numbers, times, days, names.</li>
<li>Watch out for <b>nicht / kein / noch kein / nur</b>: “noch keinen Kühlschrank” = <b>no</b> fridge yet.</li>
<li>Synonyms and paraphrase: <i>Student = studiert</i>; <i>krank</i> → <i>kommt nicht</i>.</li></ol>
<h3>How to do Hören (listening)</h3>
<ol><li>Before listening, read the question and the options: which times/numbers are there?</li>
<li>The options usually contain a <b>trap</b>: a number you also hear, but which doesn’t answer the question (meeting time ≠ film time).</li>
<li>Usually you hear it twice: first for the general idea, second to check details.</li></ol>
<div class="tip">Signal words: <b>leider</b> (unfortunately → something doesn’t work), <b>Verspätung</b> (delay), <b>erst</b> (not until: “erst um elf” = not until eleven), <b>noch einmal</b> (once more).</div>`,
items:[
 {t:'listen',q:'Wann fährt der Zug heute ab?',lines:[['D','Achtung am Gleis drei: Der Zug nach Wien, Abfahrt vierzehn Uhr zwanzig, hat heute zehn Minuten Verspätung. Wir bitten um Entschuldigung.']],
  o:['um 14:30','um 14:20','um 14:10','um 13:20'],a:0,ex:'Плановое время 14:20, но <b>zehn Minuten Verspätung</b> → поезд уйдёт в 14:30. 14:20 — ловушка.',ex_en:'The scheduled time is 14:20, but there is a <b>ten-minute delay</b> → the train leaves at 14:30. 14:20 is the trap.'},
 {t:'listen',q:'Richtig oder falsch?',lines:[['M','Hallo Mama, hier ist Lukas. Ich bin am Flughafen in Frankfurt. Mein Flug nach Graz hat leider Verspätung. Ich komme erst um elf Uhr abends an. Kannst du mich vom Flughafen abholen? Ich rufe dich später noch einmal an. Tschüss!']],
  rows:[['Lukas ist am Flughafen in Graz.',false],['Der Flug hat Verspätung.',true],['Lukas kommt um 23 Uhr an.',true],['Lukas ruft später noch einmal an.',true]],
  ex:'Он <b>во Франкфурте</b>, летит в Graz. «erst um elf Uhr abends» = 23:00. «Ich rufe dich später noch einmal an» — перезвонит.',ex_en:'He is <b>in Frankfurt</b>, flying to Graz. “erst um elf Uhr abends” = 23:00. “Ich rufe dich später noch einmal an” — he will call again.'},
 {t:'read',title:'Lesen: Anzeige',q:'Lesen Sie die Anzeige. Richtig oder falsch?',
  text:'Schöne 2-Zimmer-Wohnung in Klagenfurt-Zentrum\n55 m², Küche, Bad, Balkon\nMiete: 620 Euro im Monat\nFrei ab 1. Februar\nKeine Haustiere!\nTelefon: 0664 123 45 67 (ab 18 Uhr)',
  rows:[['Die Wohnung hat drei Zimmer.',false],['Die Wohnung hat einen Balkon.',true],['Man kann am Vormittag anrufen.',false],['Ein Hund ist kein Problem.',false]],
  ex:'2-Zimmer = две комнаты. Звонить <b>ab 18 Uhr</b> (с 18:00), утром нельзя. <b>Keine Haustiere</b> = без домашних животных → собака — проблема.',ex_en:'2-Zimmer = two rooms. Call <b>ab 18 Uhr</b> (from 6 pm), not in the morning. <b>Keine Haustiere</b> = no pets → a dog is a problem.'},
 {t:'read',title:'Lesen: Kursinfo',q:'Lesen Sie die Info. Richtig oder falsch?',
  text:'Deutschkurs A1\nMontag und Mittwoch, 17:00 – 19:30 Uhr, Raum V.1.08\nAchtung: Am Montag, 7. Dezember, ist der Kurs online!\nDer Abschlusstest ist am Montag, 25. Jänner.',
  rows:[['Am 7. Dezember ist der Kurs online.',true],['Der Kurs ist jeden Mittwoch online.',false],['Der Kurs beginnt um 19:30 Uhr.',false],['Der Abschlusstest ist im Jänner.',true]],
  ex:'Онлайн — только <b>7 декабря</b>. Курс идёт <b>с 17:00 до 19:30</b>. Jänner = январь (австр.).',ex_en:'Online only on <b>7 December</b>. The course runs <b>from 17:00 to 19:30</b>. Jänner = January (Austrian).'},
 {t:'listen',q:'Wie spät ist es?',lines:[['F','Entschuldigung, wie spät ist es?'],['M','Es ist Viertel vor neun.'],['F','Danke! Mein Bus fährt um neun.']],
  o:['8:45','9:15','8:15','9:00'],a:0,ex:'Viertel vor neun = 8:45. 9:00 — время автобуса, не ответ на вопрос.',ex_en:'Viertel vor neun = 8:45. 9:00 is the bus time, not the answer to the question.'},
 {t:'listen',q:'Wann fliegt das Flugzeug ab?',lines:[['M','Morgen stehe ich um sechs Uhr auf. Um sieben fahre ich mit der S-Bahn zum Flughafen. Mein Flugzeug fliegt um zehn Uhr ab.']],
  o:['um 10 Uhr','um 7 Uhr','um 6 Uhr','um 9 Uhr'],a:0,ex:'fliegt … <b>um zehn Uhr</b> ab. 6 — встаёт, 7 — едет в аэропорт.',ex_en:'fliegt … <b>um zehn Uhr</b> ab. 6 — he gets up, 7 — he goes to the airport.'},
 {t:'read',title:'Lesen: Nachricht',q:'Lesen Sie die Nachricht. Richtig oder falsch?',
  text:'Hi Anna, ich komme heute leider nicht zum Deutschkurs. Ich bin krank. Kannst du mir bitte die Hausaufgabe schicken? Danke! Tomás',
  rows:[['Tomás kommt heute zum Kurs.',false],['Tomás ist krank.',true],['Anna soll Tomás die Hausaufgabe schicken.',true]],
  ex:'«leider nicht» = к сожалению, не придёт. Просит прислать домашку.',ex_en:'“leider nicht” = unfortunately he won’t come. He asks her to send the homework.'},
 {t:'listen',q:'Wo steigt Petra um?',lines:[['M','Petra, wie kommst du nach Villach?'],['F','Ich nehme den Bus bis zum Hauptbahnhof. Dort steige ich in den Zug um. In Villach steige ich aus.']],
  o:['am Hauptbahnhof','in Villach','an der Haltestelle Uni','am Flughafen'],a:0,ex:'umsteigen = пересаживаться: «Dort (= am Hauptbahnhof) steige ich … um». В Villach она выходит (aussteigen).',ex_en:'umsteigen = to change: “Dort (= am Hauptbahnhof) steige ich … um”. In Villach she gets off (aussteigen).'},
 {t:'essay',q:'Schreiben: Sie kommen am Montag nicht zum Kurs. Schreiben Sie eine Nachricht an Ihre Kursleiterin (4–6 Sätze): Warum kommen Sie nicht? Was möchten Sie?',
  check:['обращение: Liebe Frau …, / Liebe Anna,','почему не придёшь: Ich bin krank. / Ich muss arbeiten.','просьба: Können Sie mir bitte die Hausaufgabe schicken?','прощание: Viele Grüße, …'],
  check_en:['greeting: Liebe Frau …, / Liebe Anna,','why you won’t come: Ich bin krank. / Ich muss arbeiten.','a request: Können Sie mir bitte die Hausaufgabe schicken?','closing: Viele Grüße, …'],
  model:'Liebe Frau Kerschhackl, ich komme am Montag leider nicht zum Deutschkurs. Ich bin krank. Können Sie mir bitte die Hausaufgabe schicken? Am Mittwoch komme ich wieder. Viele Grüße, Bulat'}
]});
const add={
L8:[
 {t:'fill',q:'83 in Worten:',a:['dreiundachtzig'],ex:'drei + und + achtzig.',ex_en:'drei + und + achtzig.'},
 {t:'mc',q:'19,99 € =',o:['neunzehn Euro neunundneunzig','neunzig Euro neunzehn','neunzehn Euro neunzig','neun Euro neunundneunzig'],a:0,ex:'19 евро + 99 центов.',ex_en:'19 euros + 99 cents.'},
 {t:'mc',q:'0,50 € =',o:['fünfzig Cent','fünf Cent','fünfzehn Cent','fünfzig Euro'],a:0,ex:'Меньше евро — говорим в центах: fünfzig Cent.',ex_en:'Less than a euro — say it in cents: fünfzig Cent.'},
 {t:'fill',q:'Jahreszahl 2007 in Worten:',a:['zweitausendsieben'],ex:'zweitausend + sieben.',ex_en:'zweitausend + sieben.'},
 {t:'mc',q:'Ich bin 33 ___ alt.',o:['Jahre','Jahr','Jahren','Jahres'],a:0,ex:'Мн. ч.: 33 Jahre alt.',ex_en:'Plural: 33 Jahre alt.'},
 {t:'mc',q:'Wie viel kostet die Lampe?',o:['Sie kostet 25 Euro.','Er kostet 25 Euro.','Sie macht 25 Euro.','Sie hat 25 Euro.'],a:0,ex:'die Lampe → sie; глагол kosten.',ex_en:'die Lampe → sie; verb kosten.'}
],
L10:[
 {t:'mc',q:'„Woher kommen Sie?“ – „___“',o:['Aus Russland.','In Russland.','Nach Russland.','Von Russland.'],a:0,ex:'Woher? → <b>aus</b> + страна.',ex_en:'Woher? → <b>aus</b> + country.'},
 {t:'mc',q:'„Was sind Sie von Beruf?“ – „___“',o:['Ich bin Student.','Ich habe Student.','Ich arbeite Student.','Mein Beruf bin Student.'],a:0,ex:'Профессия: Ich bin + профессия (без артикля).',ex_en:'Job: Ich bin + job (no article).'},
 {t:'sel',q:'du oder Sie?',rows:[['Ihr Freund Max','du'],['Ihre Ärztin','Sie'],['ein Kind (8 Jahre)','du'],['Ihr Professor','Sie']],c:['du','Sie'],ex:'Друзья, дети → du. Врач, профессор → Sie.',ex_en:'Friends, children → du. Doctor, professor → Sie.'},
 {t:'mc',q:'Formular: Bulat Miftakhov. Nachname: ___',o:['Miftakhov','Bulat','Bulat Miftakhov','Herr'],a:0,ex:'Nachname / Familienname = фамилия.',ex_en:'Nachname / Familienname = surname.'},
 {t:'mc',q:'„Grüß Gott, Frau Huber!“ – Was antworten Sie?',o:['Grüß Gott! Wie geht es Ihnen?','Servus! Wie geht’s dir?','Tschüss!','Gute Nacht!'],a:0,ex:'Вежливое приветствие → вежливый ответ на Sie.',ex_en:'A polite greeting → a polite answer with Sie.'},
 {t:'fill',q:'die Lehrerin ← der ___',a:['lehrer'],show:'Lehrer',ex:'Мужская форма без -in: der Lehrer.',ex_en:'Masculine form without -in: der Lehrer.'}
],
L11:[
 {t:'sel',q:'der, die oder das? (Geschirr)',rows:[['Teller','der'],['Gabel','die'],['Messer','das'],['Löffel','der'],['Tasse','die'],['Glas','das']],c:['der','die','das'],ex:'der Teller, die Gabel, das Messer, der Löffel, die Tasse, das Glas.',ex_en:'der Teller, die Gabel, das Messer, der Löffel, die Tasse, das Glas.'},
 {t:'mc',q:'Was ist Gemüse?',o:['die Gurke','der Apfel','der Käse','das Brot'],a:0,ex:'Gurke — огурец (овощ). Apfel — фрукт.',ex_en:'Gurke — cucumber (a vegetable). Apfel is fruit.'},
 {t:'mc',q:'Was ist ein Getränk?',o:['der Saft','die Suppe','die Wurst','das Brot'],a:0,ex:'Getränk = напиток → der Saft.',ex_en:'Getränk = a drink → der Saft.'},
 {t:'mc',q:'Das Gegenteil von „billig“ ist:',o:['teuer','klein','alt','schön'],a:0,ex:'billig — teuer.',ex_en:'billig — teuer.'},
 {t:'mc',q:'In Österreich ist der „Erdapfel“:',o:['die Kartoffel','der Apfel','die Tomate','die Erdbeere'],a:0,ex:'Erdapfel = Kartoffel (картофель).',ex_en:'Erdapfel = Kartoffel (potato).'},
 {t:'mc',q:'Sie sind im Café und möchten bestellen. Sie sagen:',o:['Ich nehme einen Tee, bitte.','Ich bezahle einen Tee, bitte.','Zahlen, bitte!','Was kostet der Tee?'],a:0,ex:'Заказ: Ich nehme … / Ich möchte …',ex_en:'Ordering: Ich nehme … / Ich möchte …'}
]};
L.forEach(l=>{if(add[l.id])l.items.push(...add[l.id])});
})();
