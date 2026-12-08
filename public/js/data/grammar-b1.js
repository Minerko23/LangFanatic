LF.grammar.push(
{ level:'B1', id:'prateritum', title:'Préteritum všech sloves', summary:'Psaný minulý čas: machte, ging, fuhr.',
html:`<p>Préteritum je minulý čas <b>psaných textů</b> – vyprávění, zpráv, knih. V mluvené řeči se používá hlavně u sein, haben a modálních sloves.</p>
<h3>Pravidelná slovesa: kmen + -te + koncovka</h3>
<table><tr><th></th><th>machen</th><th>arbeiten</th></tr><tr><td>ich</td><td>mach<b>te</b></td><td>arbeit<b>ete</b></td></tr><tr><td>du</td><td>mach<b>test</b></td><td>arbeit<b>etest</b></td></tr><tr><td>er/sie/es</td><td>mach<b>te</b></td><td>arbeit<b>ete</b></td></tr><tr><td>wir</td><td>mach<b>ten</b></td><td>arbeit<b>eten</b></td></tr><tr><td>ihr</td><td>mach<b>tet</b></td><td>arbeit<b>etet</b></td></tr><tr><td>sie/Sie</td><td>mach<b>ten</b></td><td>arbeit<b>eten</b></td></tr></table>
<h3>Nepravidelná slovesa: změna kmene</h3>
<p>ich a er/sie/es nemají koncovku: <b>ich ging, er ging</b>, du ging<b>st</b>, wir ging<b>en</b>, ihr ging<b>t</b>, sie ging<b>en</b>.</p>
<table><tr><th>infinitiv</th><th>préteritum</th><th>infinitiv</th><th>préteritum</th></tr>
<tr><td>gehen</td><td>ging</td><td>kommen</td><td>kam</td></tr><tr><td>fahren</td><td>fuhr</td><td>sehen</td><td>sah</td></tr><tr><td>geben</td><td>gab</td><td>nehmen</td><td>nahm</td></tr><tr><td>schreiben</td><td>schrieb</td><td>finden</td><td>fand</td></tr><tr><td>sprechen</td><td>sprach</td><td>stehen</td><td>stand</td></tr></table>
<p><b>Smíšená slovesa</b> mají změnu kmene i -te: denken → <b>dachte</b>, bringen → <b>brachte</b>, kennen → <b>kannte</b>, wissen → <b>wusste</b>.</p>
<div class="ex"><p><span class="de">Es war einmal ein König, der hatte drei Töchter.</span> <em>– Byl jednou jeden král a ten měl tři dcery.</em></p><p><span class="de">Sie öffnete die Tür und sah einen Mann.</span> <em>– Otevřela dveře a uviděla muže.</em></p></div>
<p>Kompletní seznam najdeš v <a href="#/slovesa">tabulce sloves</a>.</p>`,
exercises:[
 I('Er ___ die Tür. (öffnen)','öffnete'), I('Wir ___ den ganzen Tag. (arbeiten)','arbeiteten'), I('Sie ___ nach Hause. (gehen)','ging'),
 I('Ich ___ einen Brief. (schreiben)','schrieb'), I('Er ___ an seine Familie. (denken)','dachte'), I('Wir ___ mit dem Zug. (fahren)','fuhren'),
 C('Plötzlich ___ das Telefon.',['klingelte','klingt','klingelt']), C('Du ___ die Antwort nicht.',['wusstest','wisstest','weißt']),
 C('Sie ___ ihm ein Geschenk.',['gab','gebte','gibt']), C('Ich ___ meinen Schlüssel nicht.',['fand','findete','fund']),
 M([['kommen','kam'],['sehen','sah'],['nehmen','nahm'],['bringen','brachte'],['stehen','stand']])
]},
{ level:'B1', id:'adj-sklonovani', title:'Skloňování přídavných jmen (kompletně)', summary:'Slabé, smíšené a silné skloňování ve všech pádech.',
html:`<p>Koncovka přídavného jména závisí na tom, <b>co stojí před ním</b>. Pravidlo: <b>koncovku, která ukazuje rod a pád, musí mít buď člen, nebo přídavné jméno.</b></p>
<h3>1. Slabé skloňování – po der/die/das, dieser, jeder, welcher</h3>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr><tr><td>nom.</td><td>-e</td><td>-e</td><td>-e</td><td>-en</td></tr><tr><td>akuz.</td><td>-en</td><td>-e</td><td>-e</td><td>-en</td></tr><tr><td>dat.</td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr><tr><td>gen.</td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr></table>
<h3>2. Smíšené – po ein, kein, mein, dein…</h3>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl (keine, meine)</th></tr><tr><td>nom.</td><td><b>-er</b></td><td>-e</td><td><b>-es</b></td><td>-en</td></tr><tr><td>akuz.</td><td>-en</td><td>-e</td><td><b>-es</b></td><td>-en</td></tr><tr><td>dat.</td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr><tr><td>gen.</td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr></table>
<h3>3. Silné – bez členu</h3>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr><tr><td>nom.</td><td>-er</td><td>-e</td><td>-es</td><td>-e</td></tr><tr><td>akuz.</td><td>-en</td><td>-e</td><td>-es</td><td>-e</td></tr><tr><td>dat.</td><td>-em</td><td>-er</td><td>-em</td><td>-en</td></tr><tr><td>gen.</td><td>-en</td><td>-er</td><td>-en</td><td>-er</td></tr></table>
<div class="ex"><p><span class="de">Ich trinke gern kalten Kaffee.</span> <em>– Rád piju studenou kávu.</em></p><p><span class="de">Mit freundlichen Grüßen</span> <em>– S přátelským pozdravem</em></p><p><span class="de">Wir wohnen in einem alten Haus.</span> <em>– Bydlíme ve starém domě.</em></p><p><span class="de">Das ist das Auto meines besten Freundes.</span> <em>– To je auto mého nejlepšího kamaráda.</em></p></div>`,
exercises:[
 C('Ich wünsche dir einen ___ Tag!',['schönen','schöner','schönes']), C('Er trinkt ___ Kaffee.',['schwarzen','schwarzer','schwarze']),
 C('Mit ___ Grüßen',['herzlichen','herzliche','herzlicher']), C('Das ist ein ___ Problem.',['großes','großer','große']),
 C('Wir sprechen mit dem ___ Lehrer.',['neuen','neue','neuem']), C('Ich habe ___ Hunger!',['großen','großer','großes']),
 C('Sie wohnt in einer ___ Wohnung.',['kleinen','kleine','kleiner']), C('Bei ___ Wetter bleiben wir zu Hause.',['schlechtem','schlechten','schlechter']),
 I('Dieser ___ Wein kommt aus Italien. (rot)','rote'), I('Ich suche ein ___ Hotel. (günstig)','günstiges'), I('Wir haben ___ Freunde besucht. (alt, bez členu)','alte')
]},
{ level:'B1', id:'vztazne-vety', title:'Vztažné věty', summary:'der Mann, der… / die Frau, die… / das Buch, das…',
html:`<p>Vztažná věta blíže určuje podstatné jméno. Vztažné zájmeno má <b>rod a číslo</b> podle podstatného jména, ale <b>pád</b> podle své role ve vztažné větě. Sloveso je na konci.</p>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>nom.</td><td>der</td><td>die</td><td>das</td><td>die</td></tr><tr><td>akuz.</td><td><b>den</b></td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>dat.</td><td>dem</td><td>der</td><td>dem</td><td><b>denen</b></td></tr><tr><td>gen.</td><td><b>dessen</b></td><td><b>deren</b></td><td><b>dessen</b></td><td><b>deren</b></td></tr></table>
<div class="ex"><p><span class="de">Der Mann, der dort steht, ist mein Chef.</span> <em>– Muž, který tam stojí, je můj šéf. (nom.)</em></p><p><span class="de">Der Film, den ich gesehen habe, war toll.</span> <em>– Film, který jsem viděl, byl skvělý. (akuz.)</em></p><p><span class="de">Die Kollegin, der ich helfe, ist neu.</span> <em>– Kolegyně, které pomáhám, je nová. (dat.)</em></p><p><span class="de">Die Kinder, mit denen ich spiele, sind nett.</span> <em>– Děti, se kterými si hraji, jsou milé.</em></p><p><span class="de">Das ist die Frau, deren Sohn in Prag studiert.</span> <em>– To je žena, jejíž syn studuje v Praze.</em></p></div>
<div class="tip">Předložka stojí <b>před</b> vztažným zájmenem: <i>die Stadt, <b>in der</b> ich wohne</i>. Po <i>alles, etwas, nichts, das</i> se používá <b>was</b>: <i>Das ist alles, <b>was</b> ich weiß.</i> U míst lze použít <b>wo</b>: <i>die Stadt, wo ich wohne</i>.</div>`,
exercises:[
 C('Der Mann, ___ dort steht, ist mein Onkel.',['der','den','dem']), C('Das Buch, ___ ich lese, ist spannend.',['das','den','dem']),
 C('Die Frau, ___ ich geholfen habe, war dankbar.',['der','die','den']), C('Die Leute, mit ___ ich arbeite, sind nett.',['denen','den','die']),
 C('Der Freund, ___ Auto kaputt ist, fährt mit dem Bus.',['dessen','deren','der']), C('Das ist alles, ___ ich habe.',['was','das','welches']),
 C('Die Stadt, in ___ ich wohne, ist klein.',['der','die','dem']), C('Kennst du den Mann, ___ wir gestern gesehen haben?',['den','der','dem']),
 O('Das ist die Frau, die ich liebe.'), O('Der Laptop, den ich gekauft habe, ist sehr schnell.')
]},
{ level:'B1', id:'konjunktiv2', title:'Konjunktiv II – podmiňovací způsob', summary:'würde, wäre, hätte, könnte – přání, rady, zdvořilost.',
html:`<p>Konjunktiv II odpovídá českému <b>podmiňovacímu způsobu</b> (bych, bys…). Používá se pro <b>nereálné podmínky, přání, rady a zdvořilé prosby</b>.</p>
<h3>Tvoření</h3>
<table><tr><th></th><th>würde + inf.</th><th>sein</th><th>haben</th><th>können</th><th>müssen</th><th>sollen</th></tr>
<tr><td>ich</td><td>würde machen</td><td>wäre</td><td>hätte</td><td>könnte</td><td>müsste</td><td>sollte</td></tr>
<tr><td>du</td><td>würdest machen</td><td>wärst</td><td>hättest</td><td>könntest</td><td>müsstest</td><td>solltest</td></tr>
<tr><td>er/sie/es</td><td>würde machen</td><td>wäre</td><td>hätte</td><td>könnte</td><td>müsste</td><td>sollte</td></tr>
<tr><td>wir</td><td>würden machen</td><td>wären</td><td>hätten</td><td>könnten</td><td>müssten</td><td>sollten</td></tr></table>
<p>U většiny sloves se používá <b>würde + infinitiv</b>. U sein, haben, modálních sloves a několika častých sloves (wissen → wüsste, kommen → käme, geben → gäbe) se používá vlastní tvar.</p>
<div class="ex"><p><span class="de">Wenn ich Zeit hätte, würde ich mehr reisen.</span> <em>– Kdybych měl čas, cestoval bych víc.</em></p><p><span class="de">Ich wäre gern reich.</span> <em>– Rád bych byl bohatý.</em></p><p><span class="de">Könnten Sie mir bitte helfen?</span> <em>– Mohl byste mi prosím pomoct?</em></p><p><span class="de">Du solltest mehr schlafen.</span> <em>– Měl bys víc spát.</em></p><p><span class="de">Wenn ich du wäre, würde ich das nicht machen.</span> <em>– Být tebou, neudělal bych to.</em></p></div>
<div class="tip">Přání se dá vyjádřit i větou s <b>wenn … doch / nur</b>: <i>Wenn ich doch mehr Geld hätte!</i> – Kéž bych měl víc peněz!</div>`,
exercises:[
 C('Wenn ich reich ___, würde ich ein Haus kaufen.',['wäre','würde','war']), C('Wenn ich Zeit ___, käme ich mit.',['hätte','hatte','würde']),
 C('___ Sie mir bitte das Salz geben?',['Könnten','Können','Konnten']), C('Du ___ zum Arzt gehen.',['solltest','sollst','sollen']),
 I('Ich ___ gern in Wien wohnen. (würde – já)','würde'), I('Wenn er hier ___, wäre alles einfacher. (sein)','wäre'),
 I('Wir ___ gern ein Doppelzimmer. (hätten – my)','hätten'), O('Wenn ich du wäre, würde ich mehr lernen.'),
 O('Könntest du mir bitte helfen?'), C('Ich ___ es dir sagen, wenn ich es wüsste.',['würde','wurde','werde'])
]},
{ level:'B1', id:'pasiv', title:'Trpný rod (Passiv)', summary:'werden + Partizip II: Das Haus wird gebaut.',
html:`<p>Trpný rod (pasivum) používáme, když je důležitý <b>děj</b>, ne kdo ho dělá. Tvoří se pomocí <b>werden + Partizip II</b>.</p>
<table><tr><th>čas</th><th>tvar</th><th>příklad</th></tr>
<tr><td>přítomný</td><td>wird + PII</td><td>Das Auto <b>wird</b> repariert.</td></tr>
<tr><td>préteritum</td><td>wurde + PII</td><td>Das Auto <b>wurde</b> repariert.</td></tr>
<tr><td>perfektum</td><td>ist + PII + <b>worden</b></td><td>Das Auto <b>ist</b> repariert <b>worden</b>.</td></tr>
<tr><td>s modálním slovesem</td><td>modál + PII + werden</td><td>Das Auto <b>muss</b> repariert <b>werden</b>.</td></tr></table>
<p>Původce děje se vyjádří pomocí <b>von + dativ</b> (osoba) nebo <b>durch + akuzativ</b> (prostředek, příčina):</p>
<div class="ex"><p><span class="de">Die Brücke wurde 1357 gebaut.</span> <em>– Most byl postaven v roce 1357.</em></p><p><span class="de">Das Fenster wurde von dem Kind kaputt gemacht.</span> <em>– Okno rozbilo dítě.</em></p><p><span class="de">Hier wird Deutsch gesprochen.</span> <em>– Zde se mluví německy.</em></p><p><span class="de">Die Stadt wurde durch ein Erdbeben zerstört.</span> <em>– Město bylo zničeno zemětřesením.</em></p></div>
<div class="tip">Z akuzativu činné věty se stane nominativ trpné věty: <i>Der Mechaniker repariert <b>den</b> Wagen. → <b>Der</b> Wagen wird repariert.</i></div>`,
exercises:[
 C('Das Essen ___ gerade gekocht.',['wird','ist','hat']), C('Das Haus ___ 1900 gebaut.',['wurde','wird','würde']),
 C('Der Brief ist schon geschrieben ___.',['worden','geworden','werden']), C('Die Arbeit muss heute gemacht ___.',['werden','worden','wird']),
 I('In Österreich ___ Deutsch gesprochen. (werden)','wird'), I('Die Fenster ___ gestern geputzt. (werden – préteritum)','wurden'),
 C('Das Bild wurde ___ einem berühmten Maler gemalt.',['von','durch','mit']), O('Das Paket wird morgen geliefert.'),
 O('Der Dieb wurde von der Polizei gefasst.'), I('Der Mechaniker repariert den Wagen. → ___ Wagen wird repariert.','Der')
]},
{ level:'B1', id:'zu-infinitiv', title:'Infinitiv s zu, um…zu, ohne…zu', summary:'Ich habe keine Lust zu arbeiten.',
html:`<p>Po mnoha slovesech, podstatných a přídavných jménech následuje <b>zu + infinitiv</b> na konci věty.</p>
<div class="ex"><p><span class="de">Ich habe keine Lust, heute zu arbeiten.</span> <em>– Nemám chuť dnes pracovat.</em></p><p><span class="de">Es ist schwer, Deutsch zu lernen.</span> <em>– Je těžké učit se německy.</em></p><p><span class="de">Vergiss nicht, die Tür abzuschließen!</span> <em>– Nezapomeň zamknout dveře!</em></p></div>
<p>Typická slovesa: anfangen, aufhören, beginnen, versuchen, vergessen, vorhaben, hoffen, planen, Lust/Zeit haben, es ist wichtig/schwer/schön…</p>
<div class="warn">U odlučitelných sloves je <b>zu uprostřed</b>: anrufen → an<b>zu</b>rufen, aufstehen → auf<b>zu</b>stehen.<br>Po modálních slovesech a po <i>werden, lassen, gehen, sehen, hören</i> se zu <b>nepíše</b>.</div>
<h3>um … zu (abychom) a ohne … zu (aniž by)</h3>
<div class="ex"><p><span class="de">Ich lerne Deutsch, um in Deutschland zu studieren.</span> <em>– Učím se německy, abych mohl studovat v Německu.</em></p><p><span class="de">Er ging weg, ohne etwas zu sagen.</span> <em>– Odešel, aniž by něco řekl.</em></p><p><span class="de">Statt zu lernen, spielt er Computerspiele.</span> <em>– Místo učení hraje počítačové hry.</em></p></div>
<div class="tip"><b>um…zu</b> jen když mají obě věty stejný podmět. Jinak použijte <b>damit</b>: <i>Ich erkläre es dir, damit du es verstehst.</i></div>`,
exercises:[
 O('Ich habe keine Zeit, heute einzukaufen.'), O('Er spart Geld, um ein Auto zu kaufen.'),
 C('Vergiss nicht, mich ___!',['anzurufen','zu anrufen','anrufen']), C('Ich kann heute nicht ___.',['kommen','zu kommen','kommen zu']),
 C('Sie ging, ___ ein Wort zu sagen.',['ohne','um','statt']), C('Ich lerne viel, ___ die Prüfung zu bestehen.',['um','ohne','damit']),
 C('Ich gebe dir Geld, ___ du dir ein Eis kaufen kannst.',['damit','um','dass'],'Různé podměty → damit.'),
 I('Es ist wichtig, früh ___. (aufstehen)','aufzustehen'), I('Ich versuche, ruhig ___. (bleiben)','zu bleiben')
]},
{ level:'B1', id:'genitiv', title:'Genitiv a předložky s genitivem', summary:'das Auto des Vaters, wegen des Wetters.',
html:`<p>Genitiv vyjadřuje <b>vlastnictví a příslušnost</b> (čí?). Na rozdíl od češtiny stojí většinou <b>za</b> podstatným jménem.</p>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>určitý člen</td><td>de<b>s</b> Vater<b>s</b></td><td>der Mutter</td><td>de<b>s</b> Kind<b>es</b></td><td>der Kinder</td></tr>
<tr><td>neurčitý člen</td><td>eine<b>s</b> Mann<b>es</b></td><td>einer Frau</td><td>eine<b>s</b> Haus<b>es</b></td><td>– </td></tr></table>
<p>Mužský a střední rod dostávají <b>-s</b> (víceslabičná slova) nebo <b>-es</b> (jednoslabičná a na -s, -ß, -z).</p>
<div class="ex"><p><span class="de">Das ist das Auto meines Vaters.</span> <em>– To je auto mého otce.</em></p><p><span class="de">Das Ende des Films war traurig.</span> <em>– Konec filmu byl smutný.</em></p><p><span class="de">Annas Bruder</span> <em>– Annin bratr (vlastní jména: -s bez apostrofu)</em></p></div>
<h3>Předložky s genitivem</h3><p><b>wegen</b> (kvůli), <b>trotz</b> (navzdory), <b>während</b> (během), <b>statt / anstatt</b> (místo), <b>innerhalb / außerhalb</b> (uvnitř / mimo), <b>aufgrund</b> (na základě).</p>
<div class="ex"><p><span class="de">Wegen des Regens bleiben wir zu Hause.</span> <em>– Kvůli dešti zůstaneme doma.</em></p><p><span class="de">Trotz der Kälte gehen wir spazieren.</span> <em>– Navzdory zimě jdeme na procházku.</em></p><p><span class="de">Während der Ferien arbeite ich.</span> <em>– Během prázdnin pracuji.</em></p></div>
<div class="tip">V hovorové řeči se místo genitivu často používá <b>von + dativ</b>: <i>das Auto von meinem Vater</i>.</div>`,
exercises:[
 C('Das ist das Haus ___ Eltern.',['meiner','meinen','meine']), C('Der Name ___ Hundes ist Rex.',['des','dem','der']),
 C('Wegen ___ Wetters fällt das Spiel aus.',['des','dem','das']), C('Trotz ___ Regens gehen wir raus.',['des','dem','den']),
 C('Während ___ Pause trinke ich Kaffee.',['der','die','dem']), I('Das Auto ___ Lehrers ist rot. (der)','des'),
 I('die Farbe des Haus___ (koncovka)','es'), C('___ Bruder heißt Max. (Anna)',['Annas',"Anna's",'Der Anna']),
 O('Das ist die Tasche meiner Schwester.')
]},
{ level:'B1', id:'plusquam', title:'Plusquamperfektum a als / wenn / nachdem', summary:'Nachdem ich gegessen hatte, ging ich spazieren.',
html:`<p><b>Plusquamperfektum</b> (předminulý čas) vyjadřuje děj, který proběhl <b>před jiným dějem v minulosti</b>. Tvoří se jako perfektum, ale pomocné sloveso je v préteritu: <b>hatte / war + Partizip II</b>.</p>
<div class="ex"><p><span class="de">Als ich ankam, war der Zug schon abgefahren.</span> <em>– Když jsem dorazil, vlak už odjel.</em></p><p><span class="de">Ich hatte das Buch schon gelesen.</span> <em>– Tu knihu jsem už (předtím) četl.</em></p></div>
<h3>Časové spojky</h3>
<table><tr><th>spojka</th><th>použití</th><th>příklad</th></tr>
<tr><td><b>als</b></td><td>jednou v minulosti</td><td>Als ich 18 war, machte ich den Führerschein.</td></tr>
<tr><td><b>wenn</b></td><td>opakovaně (kdykoli) nebo v přítomnosti/budoucnosti</td><td>Immer wenn ich in Wien war, besuchte ich sie.</td></tr>
<tr><td><b>nachdem</b></td><td>poté co (+ předčasnost)</td><td>Nachdem er gegessen hatte, schlief er ein.</td></tr>
<tr><td><b>bevor</b></td><td>předtím než</td><td>Bevor ich schlafen gehe, lese ich.</td></tr>
<tr><td><b>während</b></td><td>zatímco</td><td>Während ich koche, hört sie Musik.</td></tr>
<tr><td><b>seit(dem)</b></td><td>od té doby co</td><td>Seitdem er in Berlin wohnt, ist er glücklich.</td></tr>
<tr><td><b>bis</b></td><td>dokud ne, až</td><td>Warte, bis ich komme!</td></tr></table>
<div class="tip">Po <b>nachdem</b> se mění čas: hlavní věta v préteritu/perfektu → vedlejší v plusquamperfektu; hlavní v přítomném → vedlejší v perfektu.</div>`,
exercises:[
 C('___ ich ein Kind war, wohnten wir auf dem Land.',['Als','Wenn','Nachdem']), C('___ es regnet, nehme ich den Bus.',['Wenn','Als','Seit']),
 C('Nachdem er die Arbeit beendet ___, ging er nach Hause.',['hatte','hat','war']), C('Als wir ankamen, ___ der Film schon begonnen.',['hatte','war','hat']),
 C('Sie ___ schon gegangen, als ich kam.',['war','hatte','ist']), C('___ ich frühstücke, dusche ich.',['Bevor','Nachdem','Als']),
 C('Warte hier, ___ ich zurückkomme!',['bis','bevor','seit']), O('Nachdem wir gegessen hatten, gingen wir spazieren.'),
 I('Ich ___ den Film schon gesehen. (haben – plusquamperfektum)','hatte')
]},
{ level:'B1', id:'predlozkova-slovesa', title:'Slovesa s předložkou, da- a wo-', summary:'warten auf, sich freuen über – darauf, worauf?',
html:`<p>Mnoho sloves má pevnou předložku, která se liší od češtiny. Učte se je vcelku i s pádem!</p>
<table><tr><th>sloveso</th><th>česky</th></tr>
<tr><td>warten <b>auf</b> + A</td><td>čekat na</td></tr><tr><td>denken <b>an</b> + A</td><td>myslet na</td></tr><tr><td>sich freuen <b>auf</b> + A</td><td>těšit se na (budoucnost)</td></tr><tr><td>sich freuen <b>über</b> + A</td><td>mít radost z (přítomnost/minulost)</td></tr>
<tr><td>sich interessieren <b>für</b> + A</td><td>zajímat se o</td></tr><tr><td>sich ärgern <b>über</b> + A</td><td>zlobit se na/kvůli</td></tr><tr><td>Angst haben <b>vor</b> + D</td><td>bát se</td></tr><tr><td>träumen <b>von</b> + D</td><td>snít o</td></tr>
<tr><td>teilnehmen <b>an</b> + D</td><td>zúčastnit se</td></tr><tr><td>sprechen <b>mit</b> + D <b>über</b> + A</td><td>mluvit s kým o čem</td></tr><tr><td>sich kümmern <b>um</b> + A</td><td>starat se o</td></tr><tr><td>bitten <b>um</b> + A</td><td>prosit o</td></tr></table>
<h3>Zájmenná příslovce da- a wo-</h3>
<p>Pro <b>věci</b> se místo předložky + zájmena používá <b>da(r)- + předložka</b>, v otázce <b>wo(r)- + předložka</b>. -r- se vkládá před samohlásku.</p>
<div class="ex"><p><span class="de">Worauf wartest du? – Auf den Bus. – Ich warte auch darauf.</span> <em>– Na co čekáš? – Na autobus. – Já na něj čekám taky.</em></p><p><span class="de">Wofür interessierst du dich? – Für Politik.</span> <em>– O co se zajímáš? – O politiku.</em></p></div>
<p>Pro <b>osoby</b> zůstává předložka + zájmeno: <i>Auf <b>wen</b> wartest du? – Auf meinen Bruder. Ich warte auf <b>ihn</b>.</i></p>`,
exercises:[
 C('Ich warte ___ den Bus.',['auf','für','an']), C('Er interessiert sich ___ Fußball.',['für','über','an']), C('Ich denke oft ___ dich.',['an','über','auf']),
 C('Wir freuen uns ___ die Ferien. (budou)',['auf','über','für']), C('Sie hat Angst ___ Hunden.',['vor','von','für']),
 C('___ träumst du? – Von einem Haus am Meer.',['Wovon','Von was','Davon']), C('Ich ärgere mich ___. (o tom)',['darüber','über es','worüber']),
 C('___ wartest du? – Auf meine Freundin.',['Auf wen','Worauf','Darauf']), I('___ denkst du? – An die Prüfung. (o čem)','Woran'),
 I('Er kümmert sich ___ seine Oma.','um')
]}
);
