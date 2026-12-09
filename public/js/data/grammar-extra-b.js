/* Další gramatická témata B1 a B2 */
LF.grammar.push(
{ level:'B1', id:'neprime-otazky', title:'Nepřímé otázky', summary:'Weißt du, wann der Zug fährt? Ich frage, ob…',
html:`<p>Nepřímá otázka je vedlejší věta, proto je <b>sloveso na konci</b>. Často je to zdvořilejší způsob, jak se na něco zeptat.</p>
<table><tr><th>přímá otázka</th><th>nepřímá otázka</th></tr>
<tr><td>Wann <b>fährt</b> der Zug?</td><td>Können Sie mir sagen, wann der Zug <b>fährt</b>?</td></tr>
<tr><td>Wo <b>ist</b> die Post?</td><td>Wissen Sie, wo die Post <b>ist</b>?</td></tr>
<tr><td><b>Kommst</b> du morgen?</td><td>Ich möchte wissen, <b>ob</b> du morgen <b>kommst</b>.</td></tr>
<tr><td><b>Hat</b> er angerufen?</td><td>Weißt du, <b>ob</b> er angerufen <b>hat</b>?</td></tr></table>
<div class="tip">Otázky bez tázacího slova (odpověď ano/ne) se uvozují spojkou <b>ob</b> (zda, jestli). Pozor: <b>ob</b> × <b>wenn</b>: „Nevím, jestli přijde“ = <i>Ich weiß nicht, ob er kommt.</i> (nikdy wenn!)</div>
<p>Typické úvody: Können Sie mir sagen, …? Wissen Sie, …? Ich frage mich, … Ich weiß nicht, … Darf ich fragen, …?</p>`,
exercises:[
 C('Weißt du, wann der Film ___?',['beginnt','beginnt er','er beginnt']), C('Ich weiß nicht, ___ er heute kommt.',['ob','wenn','dass']), C('Können Sie mir sagen, wo ___?',['der Bahnhof ist','ist der Bahnhof','der Bahnhof sein']),
 C('Sie fragt, ___ ich Hunger habe.',['ob','wenn','was']), C('Ich frage mich, warum er nicht ___.',['angerufen hat','hat angerufen','anruft hat']),
 I('„Wie viel kostet das?“ → Können Sie mir sagen, wie viel das ___?','kostet'), I('„Hast du Zeit?“ → Er fragt, ___ ich Zeit habe.','ob'),
 O('Wissen Sie, wo hier eine Apotheke ist?'), O('Ich möchte wissen, ob das Museum heute geöffnet ist.')
]},
{ level:'B1', id:'obwohl-trotzdem', title:'obwohl, trotzdem, deshalb, sonst', summary:'Spojky × příslovce: kam jde sloveso?',
html:`<p>Stejný význam se dá vyjádřit spojkou (vedlejší věta, sloveso na konci) nebo spojovacím příslovcem (stojí na 1. místě, sloveso hned po něm).</p>
<table><tr><th>význam</th><th>spojka – sloveso na konci</th><th>příslovce – sloveso na 2. místě</th></tr>
<tr><td>přípustka (i když)</td><td>Ich gehe spazieren, <b>obwohl</b> es <b>regnet</b>.</td><td>Es regnet. <b>Trotzdem gehe</b> ich spazieren.</td></tr>
<tr><td>důsledek (proto)</td><td>Ich bin müde, <b>weil</b> ich wenig <b>geschlafen habe</b>.</td><td>Ich habe wenig geschlafen. <b>Deshalb / Deswegen / Darum bin</b> ich müde.</td></tr>
<tr><td>jinak</td><td>–</td><td>Beeil dich, <b>sonst verpassen</b> wir den Zug.</td></tr>
<tr><td>potom</td><td><b>nachdem</b> ich gegessen <b>hatte</b></td><td><b>Danach / Dann gehe</b> ich schlafen.</td></tr>
<tr><td>naopak</td><td><b>während</b> er arbeitet (zatímco)</td><td>Er arbeitet viel. Sie <b>dagegen</b> faulenzt.</td></tr></table>
<div class="tip">Po <b>trotzdem, deshalb, sonst, dann, danach, außerdem</b> následuje sloveso hned, pak podmět (inverze): <i>Deshalb <b>bleibe ich</b> zu Hause.</i></div>`,
exercises:[
 C('Er kommt mit, ___ er keine Lust hat.',['obwohl','trotzdem','deshalb']), C('Er hat keine Lust. ___ kommt er mit.',['Trotzdem','Obwohl','Weil']),
 C('Es ist kalt. Deshalb ___ eine Jacke.',['ziehe ich','ich ziehe','ich ziehe an']), C('Nimm einen Schirm, ___ wirst du nass.',['sonst','obwohl','deshalb']),
 C('Obwohl ich krank war, ___ ich zur Arbeit gegangen.',['bin','habe','ich bin']), I('Ich hatte kein Geld. ___ bin ich zu Hause geblieben. (proto)','Deshalb'),
 I('Sie lernt viel, ___ sie die Prüfung schon bestanden hat. (ačkoli)','obwohl'), O('Trotzdem gehen wir heute ins Schwimmbad.'), O('Ich gehe joggen, obwohl es regnet.')
]},
{ level:'B1', id:'n-deklinace', title:'N-deklinace (slabé skloňování)', summary:'der Student – den Studenten, der Junge – dem Jungen.',
html:`<p>Některá podstatná jména mužského rodu dostávají <b>-(e)n</b> ve všech pádech kromě 1. pádu jednotného čísla.</p>
<table><tr><th></th><th>jednotné</th><th>množné</th></tr>
<tr><td>1. pád</td><td>der Student</td><td>die Student<b>en</b></td></tr>
<tr><td>4. pád</td><td>den Student<b>en</b></td><td>die Student<b>en</b></td></tr>
<tr><td>3. pád</td><td>dem Student<b>en</b></td><td>den Student<b>en</b></td></tr>
<tr><td>2. pád</td><td>des Student<b>en</b></td><td>der Student<b>en</b></td></tr></table>
<h3>Která slova to jsou?</h3>
<ul><li>mužská na <b>-e</b> (osoby, zvířata, národnosti): der Junge, der Kollege, der Kunde, der Neffe, der Löwe, der Affe, der Tscheche, der Franzose</li>
<li>cizí slova na <b>-ent, -ant, -ist, -at, -oge, -soph</b>: der Student, der Präsident, der Praktikant, der Polizist, der Journalist, der Soldat, der Kandidat, der Biologe, der Philosoph</li>
<li>některá další: der Mensch, der Herr (den Herr<b>n</b>), der Nachbar, der Bauer, der Held, der Prinz, der Bär</li></ul>
<div class="tip">Výjimky s -ns ve 2. pádě: der Name – des Namens, der Gedanke – des Gedankens, der Buchstabe, der Glaube. A das Herz – des Herzens, dem Herzen.</div>
<div class="ex"><p><span class="de">Ich habe den Polizisten gefragt.</span> <em>– Zeptal jsem se policisty.</em></p><p><span class="de">Kennst du meinen Nachbarn?</span> <em>– Znáš mého souseda?</em></p></div>`,
exercises:[
 C('Ich kenne den ___ nicht.',['Studenten','Student','Studente']), C('Wir helfen dem ___.',['Kollegen','Kollege','Kollegens']), C('Sie spricht mit ___ Herrn.',['dem','den','der']),
 C('Das ist das Auto des ___.',['Nachbarn','Nachbar','Nachbars']), C('Der Polizist fragt ___.',['den Jungen','den Junge','dem Jungen']), C('Wie ist Ihr ___? (jméno, 1. pád)',['Name','Namen','Namens']),
 I('Ich habe gestern den ___ gesehen. (Präsident)','Präsidenten'), I('Das ist die Idee eines ___. (Mensch, 2. pád)','Menschen'), O('Der Journalist interviewt den Präsidenten.')
]},
{ level:'B1', id:'lassen', title:'Sloveso lassen', summary:'nechat (si) něco udělat, nechat být, dovolit.',
html:`<table><tr><th>význam</th><th>příklad</th></tr>
<tr><td>nechat si něco udělat (někým)</td><td>Ich <b>lasse</b> mir die Haare <b>schneiden</b>. <em>– Nechávám si stříhat vlasy.</em></td></tr>
<tr><td>dovolit, nechat někoho</td><td>Meine Eltern <b>lassen</b> mich nicht allein <b>reisen</b>. <em>– Rodiče mě nenechají cestovat samotného.</em></td></tr>
<tr><td>nechat (někde, být)</td><td>Ich habe mein Handy im Auto <b>gelassen</b>. <em>– Nechal jsem telefon v autě.</em></td></tr>
<tr><td>přestat</td><td><b>Lass</b> das! <em>– Nech toho!</em></td></tr>
<tr><td>sich lassen = dá se</td><td>Das Fenster <b>lässt sich</b> nicht öffnen. <em>– Okno nejde otevřít.</em></td></tr>
<tr><td>návrh: pojďme</td><td><b>Lass uns</b> ins Kino gehen! <em>– Pojďme do kina!</em></td></tr></table>
<p>Tvary: ich lasse, du <b>lässt</b>, er <b>lässt</b> · ließ · hat gelassen.</p>
<div class="tip">S jiným infinitivem má perfektum <b>dva infinitivy</b>: <i>Ich habe mein Auto reparieren <b>lassen</b>.</i> (ne gelassen). Bez dalšího slovesa je <i>gelassen</i>: <i>Ich habe die Tasche zu Hause gelassen.</i></div>`,
exercises:[
 C('Ich ___ mein Auto reparieren.',['lasse','lässt','lassen']), C('Er ___ sich einen Anzug machen.',['lässt','lasst','lasse']), C('Ich habe meine Jacke im Restaurant ___.',['gelassen','lassen','gelasst']),
 C('Ich habe mir die Haare schneiden ___.',['lassen','gelassen','gelasst']), C('„Pojďme jít domů“ =',['Lass uns nach Hause gehen!','Lassen wir nach Hause!','Lass gehen nach Hause!']),
 C('Das Problem ___ sich leicht lösen.',['lässt','lasst','ist']), I('Meine Eltern ___ mich nicht auf die Party gehen. (lassen)','lassen'),
 O('Wir lassen das Bad renovieren.'), O('Lass mich bitte in Ruhe!')
]},
{ level:'B1', id:'damit-um-zu', title:'Účel: um … zu a damit', summary:'Ich lerne, um… × Ich erkläre es, damit du…',
html:`<p>Obě vyjadřují účel (aby). Rozhoduje <b>podmět</b>:</p>
<table><tr><th>stejný podmět v obou větách</th><th>různé podměty</th></tr>
<tr><td><b>um … zu</b> + infinitiv<br><b>Ich</b> lerne Deutsch, <b>um</b> in Wien <b>zu arbeiten</b>.</td><td><b>damit</b> + vedlejší věta<br><b>Ich</b> spreche langsam, <b>damit du</b> mich <b>verstehst</b>.</td></tr></table>
<p><b>damit</b> jde použít i při stejném podmětu (<i>Ich lerne, damit ich die Prüfung bestehe</i>), <b>um … zu</b> ale jen při stejném podmětu.</p>
<div class="tip">Odlučitelná slovesa mají <b>zu</b> uprostřed: um früh auf<b>zu</b>stehen. V otázce na účel se ptáš <b>Wozu?</b> nebo <b>Wofür?</b> (k čemu). Česky „abych“ nikdy nepřekládej jako „dass“!</div>
<div class="ex"><p><span class="de">Ich spare Geld, um mir ein Auto zu kaufen.</span> <em>– Šetřím, abych si koupil auto.</em></p><p><span class="de">Die Mutter kocht, damit die Kinder etwas essen.</span> <em>– Matka vaří, aby děti něco jedly.</em></p></div>`,
exercises:[
 C('Ich gehe ins Fitnessstudio, ___ fit zu bleiben.',['um','damit','dass']), C('Ich gebe dir Geld, ___ du ein Ticket kaufst.',['damit','um','dass']),
 C('Er fährt nach Berlin, um seine Oma ___.',['zu besuchen','besuchen','besucht']), C('Ich stehe früh auf, um den Bus nicht ___.',['zu verpassen','verpassen','zu verpasst']),
 C('Wir sprechen leise, damit das Baby ___.',['schläft','zu schlafen','schlafen']), I('Sie lernt viel, um die Prüfung zu ___. (bestehen)','bestehen'),
 I('Ich rufe dich an, ___ du nicht vergisst. (aby)','damit'), O('Ich mache das Fenster auf, um frische Luft zu bekommen.'), O('Er erklärt es zweimal, damit alle es verstehen.')
]},

{ level:'B2', id:'modalni-castice', title:'Modální částice: doch, ja, mal, eben, halt', summary:'Malá slova, která dodají větě emoce a přirozenost.',
html:`<p>Částice nemění obsah věty, ale její <b>tón</b>. Rodilí mluvčí je používají neustále a bez nich zní němčina strojeně.</p>
<table><tr><th>částice</th><th>funkce</th><th>příklad</th></tr>
<tr><td><b>doch</b></td><td>naléhání, výtka, „přece“</td><td>Komm <b>doch</b> mit! Das weißt du <b>doch</b>!</td></tr>
<tr><td><b>doch</b> (odpověď)</td><td>ano – na zápornou otázku</td><td>Kommst du nicht? – <b>Doch!</b></td></tr>
<tr><td><b>ja</b></td><td>známá věc, překvapení</td><td>Das ist <b>ja</b> toll! Er ist <b>ja</b> Arzt.</td></tr>
<tr><td><b>mal</b></td><td>změkčuje prosbu („jen“)</td><td>Kannst du <b>mal</b> kommen? Schau <b>mal</b>!</td></tr>
<tr><td><b>eben / halt</b></td><td>tak to prostě je</td><td>Das ist <b>eben</b> so. Dann gehen wir <b>halt</b> zu Fuß.</td></tr>
<tr><td><b>denn</b></td><td>zájem v otázce</td><td>Was machst du <b>denn</b> hier? Wie geht's <b>denn</b>?</td></tr>
<tr><td><b>wohl</b></td><td>domněnka</td><td>Er ist <b>wohl</b> krank. (asi)</td></tr>
<tr><td><b>schon</b></td><td>uklidnění</td><td>Das wird <b>schon</b> klappen.</td></tr>
<tr><td><b>bloß / nur</b></td><td>varování, přání</td><td>Mach das <b>bloß</b> nicht! Wenn ich <b>nur</b> Zeit hätte!</td></tr>
<tr><td><b>eigentlich</b></td><td>vlastně, mimochodem</td><td>Wie alt bist du <b>eigentlich</b>?</td></tr></table>
<div class="tip"><b>halt</b> je typické pro jih (Bavorsko, Rakousko), <b>eben</b> pro sever. Částice jsou nepřízvučné a stojí většinou hned za slovesem nebo zájmenem.</div>`,
exercises:[
 C('Hast du keinen Hunger? – ___, ich habe großen Hunger!',['Doch','Ja','Mal']), C('Kannst du ___ das Fenster aufmachen? (změkčení)',['mal','ja','eben']),
 C('Was ist ___ los? (zájem v otázce)',['denn','ja','halt']), C('Das ist ___ eine tolle Überraschung! (překvapení)',['ja','denn','mal']),
 C('Er antwortet nicht. Er schläft ___. (asi)',['wohl','doch','mal']), C('Keine Sorge, das schaffst du ___.',['schon','denn','eben']),
 C('Der Bus ist weg. Dann gehen wir ___ zu Fuß.',['halt','denn','ja']), I('Komm ___ mit! Es wird lustig! (přece)','doch'), O('Wie spät ist es denn?')
]},
{ level:'B2', id:'vztazne-pokrocile', title:'Vztažné věty s was, wo, wer a s předložkou', summary:'alles, was… · die Stadt, in der / wo… · Wer…, der…',
html:`<h3>was</h3><p>Po <b>alles, nichts, etwas, vieles, das</b>, po zpřídavnělých superlativech a když se vztahuje k celé větě:</p>
<div class="ex"><p><span class="de">Das ist alles, was ich weiß.</span> <em>– To je všechno, co vím.</em></p><p><span class="de">Das ist das Beste, was mir passiert ist.</span> <em>– To je to nejlepší, co se mi stalo.</em></p><p><span class="de">Er hat die Prüfung bestanden, was mich sehr freut.</span> <em>– Udělal zkoušku, což mě moc těší.</em></p></div>
<h3>wo a předložka + vztažné zájmeno</h3>
<table><tr><th>se zájmenem</th><th>s wo</th></tr>
<tr><td>Das ist die Stadt, <b>in der</b> ich geboren bin.</td><td>Das ist die Stadt, <b>wo</b> ich geboren bin.</td></tr>
<tr><td>Die Frau, <b>mit der</b> ich spreche, ist Ärztin.</td><td>–</td></tr>
<tr><td>Das ist etwas, <b>woran</b> ich oft denke.</td><td>(wo + předložka po was/etwas)</td></tr></table>
<h3>wer … (der)</h3><p>Obecný vztah „kdo…, ten…“: <i><b>Wer</b> zu spät kommt, (<b>der</b>) muss warten.</i> <i><b>Wer</b> A sagt, muss auch B sagen.</i></p>
<div class="tip">Vztažné zájmeno ve 2. pádě: <b>dessen</b> (m., s.), <b>deren</b> (ž., mn.): <i>der Mann, dessen Auto gestohlen wurde</i> · <i>die Frau, deren Sohn hier studiert</i>.</div>`,
exercises:[
 C('Das ist alles, ___ ich habe.',['was','das','der']), C('Er hat mir geholfen, ___ sehr nett war.',['was','das','der']), C('Wien ist die Stadt, ___ ich am liebsten wohne.',['in der','in die','in dem']),
 C('Das ist der Kollege, ___ ich oft arbeite.',['mit dem','mit den','mit der']), C('___ nicht arbeitet, soll auch nicht essen.',['Wer','Was','Der']), C('Das Kind, ___ Eltern verreist sind, bleibt bei uns.',['dessen','deren','dem']),
 C('Es gibt nichts, ___ ich mich mehr freue.',['worauf','was','auf was']), I('Das ist das Schönste, ___ ich je gesehen habe.','was'), O('Das ist das Haus, in dem ich aufgewachsen bin.')
]},
{ level:'B2', id:'podminky-pokrocile', title:'Podmínky: falls, sofern, es sei denn, vorausgesetzt', summary:'Pokročilé podmínkové věty i bez wenn.',
html:`<table><tr><th>výraz</th><th>význam</th><th>příklad</th></tr>
<tr><td><b>falls</b></td><td>pokud, v případě že</td><td><b>Falls</b> es regnet, bleiben wir zu Hause.</td></tr>
<tr><td><b>sofern</b></td><td>pokud, za předpokladu</td><td>Ich komme, <b>sofern</b> ich Zeit habe.</td></tr>
<tr><td><b>vorausgesetzt, (dass)</b></td><td>za předpokladu, že</td><td>Wir fahren, <b>vorausgesetzt</b>, das Wetter ist gut.</td></tr>
<tr><td><b>es sei denn</b></td><td>ledaže by</td><td>Ich komme morgen, <b>es sei denn</b>, ich bin krank.</td></tr>
<tr><td><b>im Falle</b> + Gen.</td><td>v případě</td><td><b>Im Falle eines</b> Brandes den Aufzug nicht benutzen.</td></tr>
<tr><td><b>bei</b> + Dat.</td><td>při</td><td><b>Bei</b> Regen fällt das Konzert aus.</td></tr>
<tr><td><b>ohne</b> + Akk.</td><td>bez (podmínka)</td><td><b>Ohne</b> deine Hilfe hätte ich es nicht geschafft.</td></tr></table>
<h3>Podmínka bez wenn</h3><p>Sloveso jde na <b>první místo</b>, druhá věta často začíná <b>dann / so</b>:</p>
<div class="ex"><p><span class="de">Hast du Fragen, (dann) ruf mich an.</span> = Wenn du Fragen hast, ruf mich an.</p><p><span class="de">Hätte ich das gewusst, wäre ich gekommen.</span> <em>– Kdybych to věděl, byl bych přišel.</em></p><p><span class="de">Sollten Sie Probleme haben, melden Sie sich.</span> <em>– Pokud byste měli problémy, ozvěte se.</em></p></div>
<div class="tip">Za <b>es sei denn</b> následuje věta s normálním slovosledem (sloveso na 2. místě), nebo vedlejší věta s <i>dass</i>.</div>`,
exercises:[
 C('Ich helfe dir, ___ ich Zeit habe.',['sofern','es sei denn','ohne']), C('Wir gehen baden, ___ es regnet.',['es sei denn','falls','sofern']),
 C('___ Sie Fragen haben, rufen Sie uns an.',['Sollten','Würden','Hätten']), C('___ ich mehr Geld, würde ich reisen.',['Hätte','Habe','Wäre']),
 C('___ Glatteis bitte langsam fahren.',['Bei','Falls','Mit']), C('Im Falle ___ Unfalls rufen Sie 112.',['eines','einem','einen']),
 I('___ du Hilfe brauchst, sag Bescheid. (pokud)','Falls'), O('Hätte ich mehr Zeit, würde ich Spanisch lernen.'), O('Wir fahren morgen, es sei denn, das Auto ist kaputt.')
]},
{ level:'B2', id:'slovotvorba', title:'Tvoření slov: předpony a přípony', summary:'-ung, -heit, -keit, -bar, -los, un-, ver-, ent-, miss-.',
html:`<h3>Přípony podstatných jmen (určují rod!)</h3>
<table><tr><th>přípona</th><th>rod</th><th>příklady</th></tr>
<tr><td>-ung, -heit, -keit, -schaft, -ion, -tät, -ei, -ik</td><td><b>die</b></td><td>die Wohnung, die Freiheit, die Möglichkeit, die Freundschaft, die Nation, die Qualität, die Bäckerei, die Musik</td></tr>
<tr><td>-chen, -lein, -um, -ment, -nis (většinou)</td><td><b>das</b></td><td>das Mädchen, das Zentrum, das Dokument, das Ergebnis</td></tr>
<tr><td>-er, -ling, -ismus, -or, -ant</td><td><b>der</b></td><td>der Lehrer, der Frühling, der Tourismus, der Motor, der Praktikant</td></tr></table>
<h3>Přípony přídavných jmen</h3>
<table><tr><th>přípona</th><th>význam</th><th>příklady</th></tr>
<tr><td><b>-bar</b></td><td>dá se</td><td>essbar (jedlý), machbar, lesbar</td></tr>
<tr><td><b>-los</b></td><td>bez</td><td>arbeitslos, kostenlos, hoffnungslos</td></tr>
<tr><td><b>-voll</b></td><td>plný</td><td>wertvoll, sinnvoll, liebevoll</td></tr>
<tr><td><b>-reich / -arm</b></td><td>bohatý / chudý na</td><td>erfolgreich, kalorienarm</td></tr>
<tr><td><b>-lich, -ig, -isch</b></td><td>vlastnost</td><td>freundlich, lustig, typisch</td></tr></table>
<h3>Předpony</h3>
<table><tr><th>předpona</th><th>význam</th><th>příklady</th></tr>
<tr><td><b>un-</b></td><td>ne-</td><td>unmöglich, unglücklich, die Unruhe</td></tr>
<tr><td><b>miss-</b></td><td>špatně, ne-</td><td>missverstehen, der Misserfolg</td></tr>
<tr><td><b>ver-</b></td><td>chyba, změna, spotřeba</td><td>sich verfahren (zabloudit), verschlafen, verbrauchen</td></tr>
<tr><td><b>ent-</b></td><td>odstranění, od-</td><td>entfernen, entkommen, entspannen</td></tr>
<tr><td><b>zer-</b></td><td>rozbití na kusy</td><td>zerbrechen, zerstören</td></tr>
<tr><td><b>be-</b></td><td>dělá sloveso přechodným</td><td>antworten auf → beantworten (+Akk.)</td></tr></table>`,
exercises:[
 C('Rod: ___ Erfahrung',['die','der','das']), C('Rod: ___ Ergebnis',['das','die','der']), C('Rod: ___ Gesundheit',['die','das','der']),
 C('Co se dá jíst?',['essbar','esslos','essvoll']), C('„bez práce“ =',['arbeitslos','arbeitsbar','unarbeit']), C('Ich habe dich ___. (špatně jsem tě pochopil)',['missverstanden','verstanden','unverstanden']),
 C('Ich habe heute ___ und kam zu spät. (zaspal)',['verschlafen','entschlafen','zerschlafen']), I('frei → die ___ (svoboda)','Freiheit'), I('möglich → ___ (nemožný)','unmöglich'),
 M([['die Zukunft','budoucnost'],['kostenlos','zdarma'],['zerstören','zničit'],['sinnvoll','smysluplný'],['die Möglichkeit','možnost']])
]}
);
