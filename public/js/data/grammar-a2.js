LF.grammar.push(
{ level:'A2', id:'perfektum', title:'Perfektum (minulý čas)', summary:'haben/sein + příčestí minulé: Ich habe gespielt, ich bin gefahren.',
html:`<p>V mluvené němčině se o minulosti mluví hlavně v <b>perfektu</b>. Tvoří se pomocným slovesem <b>haben</b> nebo <b>sein</b> (na 2. místě) a <b>příčestím minulým</b> (Partizip II) na konci věty.</p>
<div class="ex"><p><span class="de">Ich habe gestern Fußball gespielt.</span> <em>– Včera jsem hrál fotbal.</em></p><p><span class="de">Wir sind nach Italien gefahren.</span> <em>– Jeli jsme do Itálie.</em></p></div>
<h3>Tvoření Partizipu II</h3>
<table><tr><th>typ</th><th>vzor</th><th>příklad</th></tr>
<tr><td>pravidelná</td><td><b>ge</b>-kmen-<b>t</b></td><td>spielen → <b>ge</b>spiel<b>t</b>, arbeiten → <b>ge</b>arbeit<b>et</b></td></tr>
<tr><td>nepravidelná</td><td><b>ge</b>-(změna)-<b>en</b></td><td>schreiben → <b>ge</b>schrieb<b>en</b>, trinken → <b>ge</b>trunk<b>en</b></td></tr>
<tr><td>odlučitelná</td><td>předpona + <b>ge</b> + …</td><td>einkaufen → ein<b>ge</b>kauft, aufstehen → auf<b>ge</b>standen</td></tr>
<tr><td>bez ge-</td><td>be-, ver-, er-, ent-… a -ieren</td><td>besuchen → besucht, verstehen → verstanden, studieren → studiert</td></tr></table>
<h3>haben nebo sein?</h3>
<p>Většina sloves má <b>haben</b>. <b>sein</b> mají slovesa:</p>
<ul><li><b>pohybu z místa na místo</b>: gehen, fahren, fliegen, kommen, laufen, reisen</li><li><b>změny stavu</b>: aufstehen, einschlafen, werden, sterben, wachsen</li><li>a dále: <b>sein, bleiben, passieren</b></li></ul>
<div class="ex"><p><span class="de">Er ist um sieben Uhr aufgestanden.</span> <em>– Vstal v sedm.</em></p><p><span class="de">Was ist passiert?</span> <em>– Co se stalo?</em></p><p><span class="de">Ich bin zu Hause geblieben.</span> <em>– Zůstal jsem doma.</em></p></div>`,
exercises:[
 I('Ich habe Pizza ___. (essen)','gegessen'), I('Wir haben ein Buch ___. (lesen)','gelesen'), I('Er hat viel ___. (arbeiten)','gearbeitet'),
 I('Hast du Brot ___? (kaufen)','gekauft'), I('Sie hat den Text nicht ___. (verstehen)','verstanden','ver- → bez ge-.'),
 I('Ich habe am Samstag ___. (einkaufen)','eingekauft'), C('Wir ___ nach Spanien geflogen.',['sind','haben','hat']),
 C('Ich ___ lange geschlafen.',['habe','bin','hat']), C('Was ___ passiert?',['ist','hat','sind']), C('Er ___ Medizin studiert.',['hat','ist','habe']),
 C('Sie ___ zu Hause geblieben.',['ist','hat','sind']), O('Ich habe gestern meine Oma besucht.'), O('Wann bist du aufgestanden?')
]},
{ level:'A2', id:'dativ', title:'Dativ (3. pád)', summary:'dem, der, den…n – komu? čemu?',
html:`<p>Dativ odpovídá českému 3. pádu (komu? čemu?) a používá se také po řadě předložek a sloves.</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>mn. č.</th></tr>
<tr><td>nominativ</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>akuzativ</td><td>den / einen</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td><b>dativ</b></td><td><b>dem / einem</b></td><td><b>der / einer</b></td><td><b>dem / einem</b></td><td><b>den / –</b> + <b>-n</b></td></tr></table>
<div class="tip">V dativu množného čísla dostává podstatné jméno koncovku <b>-n</b>: mit den Kinder<b>n</b>, (kromě slov na -s: mit den Autos).</div>
<h3>Osobní zájmena v dativu</h3>
<table><tr><th>nom.</th><td>ich</td><td>du</td><td>er</td><td>sie</td><td>es</td><td>wir</td><td>ihr</td><td>sie/Sie</td></tr>
<tr><th>dat.</th><td><b>mir</b></td><td><b>dir</b></td><td><b>ihm</b></td><td><b>ihr</b></td><td><b>ihm</b></td><td>uns</td><td>euch</td><td><b>ihnen/Ihnen</b></td></tr></table>
<h3>Slovesa s dativem</h3><p><b>helfen, danken, gefallen, gehören, gratulieren, antworten, schmecken, passen</b> a u <b>geben, schenken, zeigen</b> je dativ osoba:</p>
<div class="ex"><p><span class="de">Ich helfe dir.</span> <em>– Pomůžu ti.</em></p><p><span class="de">Der Film gefällt mir.</span> <em>– Ten film se mi líbí.</em></p><p><span class="de">Ich schenke meiner Mutter Blumen.</span> <em>– Daruju mámě květiny.</em></p><p><span class="de">Wie geht es Ihnen?</span> <em>– Jak se máte?</em></p></div>
<h3>Předložky vždy s dativem</h3><p><b>aus, bei, mit, nach, seit, von, zu, gegenüber</b>: <i>mit dem Bus, nach der Arbeit, zum Arzt (zu + dem), beim Bäcker (bei + dem), vom Bahnhof</i>.</p>`,
exercises:[
 C('Ich fahre mit ___ Bus.',['dem','den','der']), C('Er wohnt bei ___ Eltern.',['seinen','seine','seinem']),
 C('Ich gebe ___ Frau das Buch.',['der','die','den']), C('Das Kleid gefällt ___. (já)',['mir','mich','ich']),
 I('Kannst du ___ helfen? (já)','mir'), I('Ich danke ___. (ty)','dir'), I('Wie geht es ___? (vykání)','Ihnen'),
 C('Nach ___ Arbeit gehe ich nach Hause.',['der','die','dem']), C('Ich spiele mit den ___.',['Kindern','Kinder','Kinds']),
 C('Er gratuliert ___ zum Geburtstag. (ona)',['ihr','sie','ihm']), C('Ich gehe ___ Arzt.',['zum','zur','zu den']), O('Das Essen schmeckt mir sehr gut.')
]},
{ level:'A2', id:'wechsel', title:'Předložky se 3. a 4. pádem', summary:'in, an, auf… Wo? = dativ, Wohin? = akuzativ.',
html:`<p>Devět předložek může mít dativ i akuzativ: <b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>.</p>
<table><tr><th>otázka</th><th>pád</th><th>význam</th><th>příklad</th></tr>
<tr><td><b>Wo?</b> kde?</td><td>dativ</td><td>poloha, místo</td><td>Das Buch liegt <b>auf dem</b> Tisch.</td></tr>
<tr><td><b>Wohin?</b> kam?</td><td>akuzativ</td><td>směr, pohyb na cíl</td><td>Ich lege das Buch <b>auf den</b> Tisch.</td></tr></table>
<h3>Dvojice sloves</h3>
<table><tr><th>Wo? (dativ) – stav</th><th>Wohin? (akuzativ) – děj</th></tr>
<tr><td>liegen – ležet</td><td>legen – položit</td></tr><tr><td>stehen – stát</td><td>stellen – postavit</td></tr><tr><td>sitzen – sedět</td><td>setzen – posadit</td></tr><tr><td>hängen (hing) – viset</td><td>hängen (hängte) – pověsit</td></tr><tr><td>sein – být</td><td>gehen / fahren – jít / jet</td></tr></table>
<p><b>Stažené tvary:</b> in dem = <b>im</b>, in das = <b>ins</b>, an dem = <b>am</b>, an das = <b>ans</b>.</p>
<div class="ex"><p><span class="de">Ich gehe ins Kino. – Ich bin im Kino.</span> <em>– Jdu do kina. – Jsem v kině.</em></p><p><span class="de">Wir fahren ans Meer. – Wir sind am Meer.</span> <em>– Jedeme k moři. – Jsme u moře.</em></p><p><span class="de">Das Bild hängt an der Wand.</span> <em>– Obraz visí na zdi.</em></p></div>`,
exercises:[
 C('Die Katze liegt unter ___ Tisch.',['dem','den','der']), C('Ich stelle die Flasche in ___ Kühlschrank.',['den','dem','der']),
 C('Wir gehen heute ___ Kino.',['ins','im','in']), C('Er ist ___ Büro.',['im','ins','in']), C('Leg das Handy auf ___ Tisch!',['den','dem','der']),
 C('Das Bild hängt an ___ Wand.',['der','die','den']), C('Ich ___ das Glas auf den Tisch.',['stelle','stehe','stellt']),
 C('Die Lampe ___ neben dem Sofa.',['steht','stellt','stellen']), C('Im Sommer fahren wir ___ Meer.',['ans','am','an']),
 I('Die Kinder sitzen ___ dem Sofa. (na)','auf'), O('Ich hänge die Jacke in den Schrank.')
]},
{ level:'A2', id:'prateritum-sein', title:'Préteritum: war, hatte, konnte', summary:'Minulý čas u sein, haben a modálních sloves.',
html:`<p>U slovesa <b>sein, haben</b> a <b>modálních sloves</b> se i v mluvené řeči častěji používá préteritum (jednoduchý minulý čas) než perfektum.</p>
<table><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th></tr>
<tr><td>ich</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td><td>wollte</td><td>durfte</td></tr>
<tr><td>du</td><td>warst</td><td>hattest</td><td>konntest</td><td>musstest</td><td>wolltest</td><td>durftest</td></tr>
<tr><td>er/sie/es</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td><td>wollte</td><td>durfte</td></tr>
<tr><td>wir</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td><td>wollten</td><td>durften</td></tr>
<tr><td>ihr</td><td>wart</td><td>hattet</td><td>konntet</td><td>musstet</td><td>wolltet</td><td>durftet</td></tr>
<tr><td>sie/Sie</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td><td>wollten</td><td>durften</td></tr></table>
<div class="tip">Modální slovesa v préteritu <b>ztrácejí přehlásku</b>: können → konnte, müssen → musste, dürfen → durfte.</div>
<div class="ex"><p><span class="de">Gestern war ich krank.</span> <em>– Včera jsem byl nemocný.</em></p><p><span class="de">Wir hatten keine Zeit.</span> <em>– Neměli jsme čas.</em></p><p><span class="de">Ich musste lange warten.</span> <em>– Musel jsem dlouho čekat.</em></p></div>`,
exercises:[
 I('Gestern ___ ich im Kino. (sein)','war'), I('Wo ___ du am Wochenende? (sein)','warst'), I('Wir ___ viel Spaß. (haben)','hatten'),
 I('Er ___ nicht kommen. (können)','konnte'), I('Ich ___ früh aufstehen. (müssen)','musste'), I('Ihr ___ sehr müde. (sein)','wart'),
 C('Als Kind ___ ich Pilot werden.',['wollte','wollten','will']), C('___ du Angst?',['Hattest','Hattet','Hatte']),
 C('Früher ___ man hier rauchen.',['durfte','dürfte','darfte']), O('Letztes Jahr waren wir in Österreich.')
]},
{ level:'A2', id:'vedlejsi-vety', title:'Vedlejší věty: weil, dass, wenn, ob', summary:'Sloveso jde na konec vedlejší věty.',
html:`<p>Ve vedlejší větě jde <b>určité sloveso na úplný konec</b>. Vedlejší věta se vždy odděluje čárkou.</p>
<table><tr><th>spojka</th><th>význam</th><th>příklad</th></tr>
<tr><td><b>weil</b></td><td>protože</td><td>Ich bleibe zu Hause, weil ich krank <b>bin</b>.</td></tr>
<tr><td><b>dass</b></td><td>že</td><td>Ich glaube, dass er morgen <b>kommt</b>.</td></tr>
<tr><td><b>wenn</b></td><td>když, jestliže</td><td>Wenn das Wetter schön <b>ist</b>, gehen wir baden.</td></tr>
<tr><td><b>ob</b></td><td>zda, jestli</td><td>Weißt du, ob der Laden offen <b>ist</b>?</td></tr>
<tr><td><b>als</b></td><td>když (jednou v minulosti)</td><td>Als ich Kind <b>war</b>, wohnte ich in Brno.</td></tr></table>
<div class="tip">U složených tvarů stojí pomocné sloveso úplně na konci: <i>…, weil ich keine Zeit gehabt <b>habe</b>. …, dass du morgen kommen <b>kannst</b>.</i><br>Odlučitelná slovesa se spojí: <i>…, weil ich früh <b>aufstehe</b>.</i></div>
<h3>Vedlejší věta na začátku</h3><p>Když vedlejší věta stojí první, je na 1. místě celé souvětí a hned za čárkou následuje <b>sloveso</b> hlavní věty: <i>Wenn ich Zeit habe, <b>komme</b> ich.</i></p>
<div class="warn"><b>denn</b> (protože) má normální slovosled: <i>Ich bleibe zu Hause, denn ich <b>bin</b> krank.</i></div>`,
exercises:[
 O('Ich lerne Deutsch, weil ich in Wien arbeiten will.'), O('Ich weiß, dass du müde bist.'), O('Wenn es regnet, bleiben wir zu Hause.'),
 C('Ich komme nicht, weil ich krank ___.',['bin','bin ich','ist']), C('Er sagt, dass er keine Zeit ___.',['hat','habe','haben']),
 C('Weißt du, ___ der Zug pünktlich ist?',['ob','dass','wenn']), C('___ ich klein war, hatte ich einen Hund.',['Als','Wenn','Ob']),
 C('Wenn ich Zeit habe, ___ ich dich.',['besuche','ich besuche','besuchen']), C('Ich gehe schlafen, denn ich ___ müde.',['bin','müde bin','sein']),
 O('Ich hoffe, dass du morgen kommen kannst.')
]},
{ level:'A2', id:'stupnovani', title:'Stupňování přídavných jmen', summary:'schnell – schneller – am schnellsten.',
html:`<table><tr><th>1. stupeň</th><th>2. stupeň (+er)</th><th>3. stupeň (am …sten)</th></tr>
<tr><td>klein</td><td>klein<b>er</b></td><td>am klein<b>sten</b></td></tr><tr><td>schnell</td><td>schnell<b>er</b></td><td>am schnell<b>sten</b></td></tr>
<tr><td>alt</td><td><b>ä</b>lter</td><td>am <b>ä</b>lt<b>esten</b></td></tr><tr><td>groß</td><td>gr<b>ö</b>ßer</td><td>am gr<b>ö</b>ßten</td></tr><tr><td>jung</td><td>j<b>ü</b>nger</td><td>am j<b>ü</b>ngsten</td></tr></table>
<p>Jednoslabičná přídavná jména často dostávají přehlásku: alt, arm, groß, jung, kalt, kurz, lang, warm, stark.</p>
<p>Po <b>-t, -d, -s, -ß, -z</b> se v 3. stupni vkládá <b>-e-</b>: am ält<b>e</b>sten, am heiß<b>e</b>sten.</p>
<h3>Nepravidelné</h3><table><tr><td>gut – <b>besser</b> – am <b>besten</b></td><td>viel – <b>mehr</b> – am <b>meisten</b></td></tr><tr><td>gern – <b>lieber</b> – am <b>liebsten</b></td><td>hoch – <b>höher</b> – am <b>höchsten</b></td></tr><tr><td colspan="2">nah – <b>näher</b> – am <b>nächsten</b></td></tr></table>
<h3>Srovnávání</h3><p><b>als</b> = než, <b>(genauso) wie</b> = (stejně) jako:</p>
<div class="ex"><p><span class="de">Mein Bruder ist größer als ich.</span> <em>– Můj bratr je vyšší než já.</em></p><p><span class="de">Sie ist genauso alt wie du.</span> <em>– Je stejně stará jako ty.</em></p><p><span class="de">Ich trinke lieber Tee als Kaffee.</span> <em>– Raději piju čaj než kávu.</em></p></div>`,
exercises:[
 I('klein – ___ – am kleinsten','kleiner'), I('alt – älter – am ___','ältesten'), I('gut – ___ – am besten','besser'), I('viel – mehr – am ___','meisten'),
 C('Berlin ist ___ als Prag.',['größer','großer','mehr groß']), C('Ich bin genauso alt ___ du.',['wie','als','dann']),
 C('Der Zug ist schneller ___ das Auto.',['als','wie','von']), C('Was isst du am ___?',['liebsten','gernsten','lieberen']),
 C('Die Zugspitze ist der ___ Berg Deutschlands.',['höchste','hochste','höheste']), O('Im Winter ist es kälter als im Herbst.')
]},
{ level:'A2', id:'zvratna', title:'Zvratná slovesa', summary:'sich freuen, sich waschen – mich, dich, sich…',
html:`<p>Česká zvratná slovesa „se/si“ mají v němčině zájmeno <b>sich</b>, které se mění podle osoby. Ne vždy odpovídají češtině!</p>
<table><tr><th></th><th>akuzativ (se)</th><th>dativ (si)</th></tr>
<tr><td>ich</td><td>mich</td><td>mir</td></tr><tr><td>du</td><td>dich</td><td>dir</td></tr><tr><td>er/sie/es</td><td>sich</td><td>sich</td></tr>
<tr><td>wir</td><td>uns</td><td>uns</td></tr><tr><td>ihr</td><td>euch</td><td>euch</td></tr><tr><td>sie/Sie</td><td>sich</td><td>sich</td></tr></table>
<div class="ex"><p><span class="de">Ich freue mich auf den Urlaub.</span> <em>– Těším se na dovolenou.</em></p><p><span class="de">Wir treffen uns um acht.</span> <em>– Sejdeme se v osm.</em></p><p><span class="de">Du musst dich beeilen.</span> <em>– Musíš si pospíšit.</em></p></div>
<p>Je-li ve větě ještě jiný předmět v akuzativu, stojí zvratné zájmeno v <b>dativu</b>:</p>
<div class="ex"><p><span class="de">Ich wasche mich. – Ich wasche mir die Hände.</span> <em>– Myji se. – Myji si ruce.</em></p><p><span class="de">Ich kaufe mir ein neues Handy.</span> <em>– Koupím si nový mobil.</em></p></div>
<p>Časté: sich freuen, sich interessieren für, sich ärgern, sich setzen, sich anziehen, sich duschen, sich erinnern an, sich fühlen, sich vorstellen, sich entschuldigen.</p>`,
exercises:[
 I('Ich freue ___ auf das Wochenende.','mich'), I('Setz ___, bitte! (ty)','dich'), I('Er interessiert ___ für Musik.','sich'),
 I('Wir treffen ___ vor dem Kino.','uns'), I('Habt ihr ___ schon angezogen?','euch'), C('Ich putze ___ die Zähne.',['mir','mich','sich']),
 C('Du wäschst ___ die Haare.',['dir','dich','sich']), C('Wie fühlen Sie ___?',['sich','Sie','Ihnen']),
 O('Ich muss mich beeilen.'), O('Erinnerst du dich an mich?')
]},
{ level:'A2', id:'imperativ', title:'Rozkazovací způsob', summary:'Komm! Kommt! Kommen Sie!',
html:`<table><tr><th>forma</th><th>tvoření</th><th>kommen</th><th>nehmen</th><th>aufstehen</th></tr>
<tr><td>du</td><td>kmen (bez -st a bez du)</td><td>Komm!</td><td>N<b>imm</b>!</td><td>Steh auf!</td></tr>
<tr><td>ihr</td><td>tvar ihr bez ihr</td><td>Kommt!</td><td>Nehmt!</td><td>Steht auf!</td></tr>
<tr><td>Sie</td><td>sloveso + Sie</td><td>Kommen Sie!</td><td>Nehmen Sie!</td><td>Stehen Sie auf!</td></tr>
<tr><td>wir</td><td>sloveso + wir</td><td>Kommen wir!</td><td>Nehmen wir!</td><td>Stehen wir auf!</td></tr></table>
<div class="tip">Změna <b>e → i/ie</b> zůstává (nimm!, lies!, sprich!, gib!), změna <b>a → ä</b> mizí: du fährst → <b>Fahr!</b><br>Kmen na -t/-d má -e: <b>Warte!</b> <b>Arbeite!</b></div>
<p><b>sein</b> je nepravidelné: <b>Sei</b> ruhig! <b>Seid</b> leise! <b>Seien</b> Sie so nett!</p>
<p>Zdvořile pomocí <b>bitte, doch, mal</b>: <i>Komm doch mal vorbei!</i> <i>Geben Sie mir bitte das Salz.</i></p>`,
exercises:[
 I('(du, kommen) ___ her!','Komm'), I('(du, lesen) ___ den Text!','Lies'), I('(ihr, sein) ___ bitte leise!','Seid'), I('(du, fahren) ___ langsam!','Fahr'),
 C('(Sie, warten) ___ bitte hier!',['Warten Sie','Wartet','Warte Sie']), C('(du, geben) ___ mir das Buch!',['Gib','Geb','Gibst']),
 C('(du, aufstehen) ___!',['Steh auf','Aufsteh','Stehst auf']), C('(du, sein) ___ nicht traurig!',['Sei','Bist','Sein']),
 O('Nehmen Sie bitte Platz!')
]},
{ level:'A2', id:'pridavna-pred', title:'Přídavná jména po členu (úvod)', summary:'der neue Film, ein neuer Film – základní koncovky.',
html:`<p>Přídavné jméno za slovesem (<i>Das Auto ist <b>neu</b>.</i>) se neskloňuje. Před podstatným jménem dostává koncovku.</p>
<h3>Po určitém členu (der, die, das)</h3><p>Jednoduché pravidlo: v nominativu j. č. a u ženského a středního rodu v akuzativu je koncovka <b>-e</b>, všude jinde <b>-en</b>.</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>mn. č.</th></tr>
<tr><td>nom.</td><td>der neu<b>e</b> Film</td><td>die neu<b>e</b> Jacke</td><td>das neu<b>e</b> Auto</td><td>die neu<b>en</b> Schuhe</td></tr>
<tr><td>akuz.</td><td>den neu<b>en</b> Film</td><td>die neu<b>e</b> Jacke</td><td>das neu<b>e</b> Auto</td><td>die neu<b>en</b> Schuhe</td></tr>
<tr><td>dat.</td><td>dem neu<b>en</b> Film</td><td>der neu<b>en</b> Jacke</td><td>dem neu<b>en</b> Auto</td><td>den neu<b>en</b> Schuhen</td></tr></table>
<h3>Po neurčitém členu (ein, kein, mein)</h3><p>Kde člen „neukáže“ rod (ein), převezme to přídavné jméno: ein neu<b>er</b> Film (der), ein neu<b>es</b> Auto (das).</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th></tr>
<tr><td>nom.</td><td>ein neu<b>er</b> Film</td><td>eine neu<b>e</b> Jacke</td><td>ein neu<b>es</b> Auto</td></tr>
<tr><td>akuz.</td><td>einen neu<b>en</b> Film</td><td>eine neu<b>e</b> Jacke</td><td>ein neu<b>es</b> Auto</td></tr>
<tr><td>dat.</td><td>einem neu<b>en</b> Film</td><td>einer neu<b>en</b> Jacke</td><td>einem neu<b>en</b> Auto</td></tr></table>
<div class="ex"><p><span class="de">Ich kaufe einen roten Pullover.</span> <em>– Kupuji červený svetr.</em></p><p><span class="de">Das ist ein schönes Haus.</span> <em>– To je pěkný dům.</em></p></div>`,
exercises:[
 C('Der ___ Mann ist mein Vater.',['alte','alten','alter']), C('Ich sehe den ___ Hund.',['kleinen','kleine','kleiner']),
 C('Das ist ein ___ Auto.',['schnelles','schnelle','schneller']), C('Er hat einen ___ Bruder.',['jüngeren','jüngere','jüngerer']),
 C('Mit dem ___ Zug fahren wir nach Berlin.',['neuen','neue','neuer']), C('Das ist ein ___ Tag.',['schöner','schöne','schönen']),
 C('Ich trage eine ___ Jacke.',['warme','warmen','warmer']), I('Die ___ Schuhe sind teuer. (neu)','neuen')
]}
);
