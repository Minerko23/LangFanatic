LF.grammar.push(
{ level:'A1', id:'sein-zajmena', title:'Osobní zájmena a sloveso sein', summary:'ich, du, er… a nejdůležitější sloveso „být“.',
html:`<p>Německé sloveso musí mít vždy podmět – na rozdíl od češtiny ho nemůžeme vynechat. <b>„Jsem student“</b> je tedy <b>Ich bin Student.</b></p>
<table><tr><th>Osoba</th><th>Zájmeno</th><th>sein</th><th>Česky</th></tr>
<tr><td>1. j. č.</td><td>ich</td><td><b>bin</b></td><td>já jsem</td></tr>
<tr><td>2. j. č.</td><td>du</td><td><b>bist</b></td><td>ty jsi</td></tr>
<tr><td>3. j. č.</td><td>er / sie / es</td><td><b>ist</b></td><td>on / ona / ono je</td></tr>
<tr><td>1. mn. č.</td><td>wir</td><td><b>sind</b></td><td>my jsme</td></tr>
<tr><td>2. mn. č.</td><td>ihr</td><td><b>seid</b></td><td>vy jste (více lidí, tykání)</td></tr>
<tr><td>3. mn. č.</td><td>sie</td><td><b>sind</b></td><td>oni jsou</td></tr>
<tr><td>vykání</td><td>Sie</td><td><b>sind</b></td><td>Vy jste</td></tr></table>
<div class="tip"><b>Sie</b> s velkým S = vykání (jedné i více osobám). <b>sie</b> s malým s = „ona“ nebo „oni“. Rozlišíš je podle slovesa: <i>sie ist</i> (ona je), <i>sie sind</i> (oni jsou).</div>
<p>U povolání a národností se v němčině nepíše člen:</p>
<div class="ex"><p><span class="de">Ich bin Lehrerin.</span> <em>– Jsem učitelka.</em></p><p><span class="de">Bist du müde?</span> <em>– Jsi unavený?</em></p><p><span class="de">Wir sind aus Tschechien.</span> <em>– Jsme z Česka.</em></p><p><span class="de">Sind Sie Herr Müller?</span> <em>– Jste pan Müller?</em></p></div>`,
exercises:[
 I('Ich ___ Student.','bin'), I('Du ___ sehr nett.','bist'), I('Er ___ aus Berlin.','ist'), I('Wir ___ Freunde.','sind'),
 I('Ihr ___ zu spät!','seid'), C('Sind ___ Frau Schmidt? (vykání)',['Sie','sie','ihr'],'Vykání se píše vždy s velkým S.'),
 C('Anna ___ Ärztin.',['ist','bist','sind']), C('Peter und ich ___ müde.',['sind','seid','ist'],'Peter und ich = wir.'),
 O('Woher sind Sie?'), M([['ich','já'],['du','ty'],['wir','my'],['ihr','vy (tykání)'],['Sie','Vy (vykání)']])
]},
{ level:'A1', id:'casovani', title:'Časování pravidelných sloves', summary:'Koncovky -e, -st, -t, -en, -t, -en v přítomném čase.',
html:`<p>Infinitiv německého slovesa končí na <b>-en</b> (lernen, wohnen) nebo <b>-n</b> (wandern). Odtrhneme koncovku a ke kmeni přidáme osobní koncovky:</p>
<table><tr><th></th><th>koncovka</th><th>lernen</th><th>wohnen</th><th>arbeiten</th></tr>
<tr><td>ich</td><td>-e</td><td>lern<b>e</b></td><td>wohn<b>e</b></td><td>arbeit<b>e</b></td></tr>
<tr><td>du</td><td>-st</td><td>lern<b>st</b></td><td>wohn<b>st</b></td><td>arbeit<b>est</b></td></tr>
<tr><td>er/sie/es</td><td>-t</td><td>lern<b>t</b></td><td>wohn<b>t</b></td><td>arbeit<b>et</b></td></tr>
<tr><td>wir</td><td>-en</td><td>lern<b>en</b></td><td>wohn<b>en</b></td><td>arbeit<b>en</b></td></tr>
<tr><td>ihr</td><td>-t</td><td>lern<b>t</b></td><td>wohn<b>t</b></td><td>arbeit<b>et</b></td></tr>
<tr><td>sie/Sie</td><td>-en</td><td>lern<b>en</b></td><td>wohn<b>en</b></td><td>arbeit<b>en</b></td></tr></table>
<div class="tip">Končí-li kmen na <b>-t, -d</b> (arbeiten, finden), vkládá se kvůli výslovnosti <b>-e-</b>: du arbeit<b>e</b>st, er find<b>e</b>t.<br>Končí-li kmen na <b>-s, -ß, -z</b> (heißen, tanzen), má du jen <b>-t</b>: du heiß<b>t</b>, du tanz<b>t</b>.</div>
<p>Němčina nemá zvláštní průběhový čas – <i>Ich lerne Deutsch</i> znamená „učím se německy“ i „právě se učím německy“.</p>
<div class="ex"><p><span class="de">Ich wohne in Prag.</span> <em>– Bydlím v Praze.</em></p><p><span class="de">Was machst du heute?</span> <em>– Co dnes děláš?</em></p><p><span class="de">Sie arbeitet in einer Bank.</span> <em>– Pracuje v bance.</em></p></div>`,
exercises:[
 I('Ich ___ Deutsch. (lernen)','lerne'), I('Du ___ in Brünn. (wohnen)','wohnst'), I('Er ___ Fußball. (spielen)','spielt'),
 I('Wir ___ Musik. (hören)','hören'), I('Ihr ___ viel. (arbeiten)','arbeitet','Kmen na -t: vkládá se -e-.'),
 I('Wie ___ du? (heißen)','heißt','Kmen na -ß: du má jen -t.'), C('Sie (ona) ___ gern.',['tanzt','tanzst','tanzen']),
 C('Was ___ ihr am Wochenende?',['macht','machst','machen']), C('Er ___ seinen Schlüssel nicht. (finden)',['findet','findt','finden']),
 O('Wir kaufen heute Brot.'), O('Wo wohnst du?')
]},
{ level:'A1', id:'haben-nepravidelna', title:'haben a slovesa se změnou kmene', summary:'haben, fahren → fährt, sprechen → spricht, lesen → liest.',
html:`<p>Sloveso <b>haben</b> (mít) je nepravidelné ve 2. a 3. osobě jednotného čísla:</p>
<table><tr><th>ich habe</th><th>du <b>hast</b></th><th>er/sie/es <b>hat</b></th></tr><tr><td>wir haben</td><td>ihr habt</td><td>sie/Sie haben</td></tr></table>
<p>Mnoho silných sloves mění samohlásku <b>jen ve 2. a 3. osobě jednotného čísla</b> (du, er/sie/es):</p>
<table><tr><th>změna</th><th>infinitiv</th><th>du</th><th>er/sie/es</th></tr>
<tr><td>a → ä</td><td>fahren, schlafen, tragen</td><td>f<b>ä</b>hrst, schl<b>ä</b>fst</td><td>f<b>ä</b>hrt, schl<b>ä</b>ft</td></tr>
<tr><td>au → äu</td><td>laufen</td><td>l<b>äu</b>fst</td><td>l<b>äu</b>ft</td></tr>
<tr><td>e → i</td><td>sprechen, essen, helfen, geben, nehmen</td><td>spr<b>i</b>chst, <b>i</b>sst, n<b>imm</b>st</td><td>spr<b>i</b>cht, <b>i</b>sst, n<b>imm</b>t</td></tr>
<tr><td>e → ie</td><td>lesen, sehen</td><td>l<b>ie</b>st, s<b>ie</b>hst</td><td>l<b>ie</b>st, s<b>ie</b>ht</td></tr></table>
<div class="warn">V množném čísle změna <b>není</b>: wir fahren, ihr fahrt, wir sprechen, ihr sprecht.</div>
<div class="ex"><p><span class="de">Hast du Zeit?</span> <em>– Máš čas?</em></p><p><span class="de">Er fährt mit dem Bus.</span> <em>– Jede autobusem.</em></p><p><span class="de">Sprichst du Deutsch?</span> <em>– Mluvíš německy?</em></p><p><span class="de">Sie liest ein Buch.</span> <em>– Čte knihu.</em></p></div>`,
exercises:[
 I('___ du einen Bruder? (haben)','Hast'), I('Er ___ ein Auto. (haben)','hat'), I('Du ___ nach Wien. (fahren)','fährst'),
 I('Sie ___ gut Englisch. (sprechen)','spricht'), I('Was ___ du gern? (essen)','isst'), I('Er ___ die Zeitung. (lesen)','liest'),
 C('Wir ___ nach Hause.',['fahren','fähren','fährt'],'V množném čísle se kmen nemění.'), C('Das Baby ___ viel.',['schläft','schlaft','schlafen']),
 C('___ du den Film?',['Siehst','Sehst','Sieht']), C('Ihr ___ schnell.',['sprecht','sprichst','sprecht ihr']),
 O('Mein Bruder läuft jeden Tag.')
]},
{ level:'A1', id:'cleny-rod', title:'Členy a rod podstatných jmen', summary:'der, die, das, ein, eine a množné číslo.',
html:`<p>Každé německé podstatné jméno má rod a píše se s <b>velkým písmenem</b>. Rod se často liší od češtiny, proto se slovíčka učte vždy se členem!</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné č.</th></tr>
<tr><td>určitý člen</td><td class="m">der Mann</td><td class="f">die Frau</td><td class="n">das Kind</td><td class="p">die Kinder</td></tr>
<tr><td>neurčitý člen</td><td>ein Mann</td><td>eine Frau</td><td>ein Kind</td><td>– Kinder</td></tr>
<tr><td>zápor</td><td>kein Mann</td><td>keine Frau</td><td>kein Kind</td><td>keine Kinder</td></tr></table>
<p><b>Určitý člen</b> (der/die/das) používáme pro známé, konkrétní věci, <b>neurčitý</b> (ein/eine) pro něco nového nebo jednoho z mnoha:</p>
<div class="ex"><p><span class="de">Da ist ein Hund. Der Hund ist groß.</span> <em>– Tam je (nějaký) pes. Ten pes je velký.</em></p></div>
<h3>Pomůcky pro určení rodu</h3>
<table><tr><th>rod</th><th>typické koncovky / skupiny</th></tr>
<tr><td class="m">der</td><td>dny, měsíce, roční období, světové strany; -er (osoby), -ling, -ismus: der Montag, der Winter, der Lehrer</td></tr>
<tr><td class="f">die</td><td>-ung, -heit, -keit, -schaft, -ion, -tät, -ie, většinou -e: die Zeitung, die Freiheit, die Nation, die Lampe</td></tr>
<tr><td class="n">das</td><td>-chen, -lein (zdrobněliny), -ment, -um, infinitivy jako podst. jména: das Mädchen, das Zentrum, das Essen</td></tr></table>
<div class="tip">U složených slov rozhoduje <b>poslední část</b>: das Haus + die Tür = <b>die</b> Haustür. Všechna pravidla, výjimky a tipy najdeš v tématu <a href="/gramatika/jak-poznat-rod">der, die, das: proč a jak poznat rod</a>.</div>
<h3>Množné číslo</h3><p>Člen je v množném čísle vždy <b>die</b>. Koncovky jsou různé, proto se je učte: der Tisch → die Tisch<b>e</b>, die Lampe → die Lampe<b>n</b>, das Buch → die B<b>ü</b>ch<b>er</b>, das Auto → die Auto<b>s</b>, der Lehrer → die Lehrer.</p>`,
exercises:[
 C('___ Zeitung',['die','der','das'],'-ung = vždy ženský rod.'), C('___ Mädchen',['das','die','der'],'-chen = vždy střední rod.'),
 C('___ Montag',['der','die','das'],'Dny v týdnu jsou mužského rodu.'), C('___ Freiheit',['die','der','das']),
 C('___ Zentrum',['das','der','die']), C('___ Kinder (mn. č.)',['die','das','der'],'V množném čísle je vždy die.'),
 C('Ich habe ___ Bruder.',['einen','ein','eine']), C('Das ist ___ Lampe.',['eine','ein','einen']),
 C('___ Haustür',['die','das','der'],'Rozhoduje poslední část: die Tür.'), I('das Buch → die ___ (mn. č.)','Bücher'),
 M([['der Tisch','stůl'],['die Tür','dveře'],['das Fenster','okno'],['der Stuhl','židle'],['die Lampe','lampa']])
]},
{ level:'A1', id:'jak-poznat-rod', title:'der, die, das: proč a jak poznat rod', summary:'K čemu jsou členy, kdy který použít a podle čeho uhodneš rod.',
html:`<p>Člen je pro němčinu to, co pro češtinu koncovka. Česky poznáš rod a pád z konce slova (<i>pes, psa, psovi</i>). Německé podstatné jméno se většinou nemění, a tak tuhle informaci nese <b>člen před ním</b>: <span class="de">der Hund, den Hund, dem Hund</span>. Člen ti řekne tři věci najednou: <b>rod</b>, <b>číslo</b> a <b>pád</b>.</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné č.</th></tr>
<tr><td>určitý člen</td><td class="m">der</td><td class="f">die</td><td class="n">das</td><td class="p">die</td></tr>
<tr><td>neurčitý člen</td><td class="m">ein</td><td class="f">eine</td><td class="n">ein</td><td class="p">–</td></tr></table>
<h3>Rod je gramatický, ne „skutečný“</h3>
<p>Rod v němčině často nesouhlasí s češtinou ani s logikou: <span class="de">der Tisch</span> (stůl, to sedí), ale <span class="de">die Sonne</span> (slunce), <span class="de">der Mond</span> (měsíc), <span class="de">das Auto</span>, <span class="de">das Mädchen</span> (dívka je střední rod, protože slovo končí na -chen). Proto se každé podstatné jméno učíme <b>rovnou se členem</b>, nikdy samotné.</p>

<h3>Kdy der/die/das, kdy ein/eine a kdy nic</h3>
<table><tr><th>člen</th><th>kdy</th><th>příklad</th></tr>
<tr><td><b>der, die, das</b></td><td>věc je známá, konkrétní, už o ní byla řeč, nebo je jen jedna</td><td><span class="de">Die Sonne scheint. Wo ist der Schlüssel?</span></td></tr>
<tr><td><b>ein, eine</b></td><td>něco nového, jedno z mnoha, „nějaký“</td><td><span class="de">Ich habe eine Idee. Da ist ein Café.</span></td></tr>
<tr><td><b>bez členu</b></td><td>povolání a národnost po <i>sein/werden</i>, látky a nepočitatelné věci obecně, neurčité množné číslo, jména a většina zemí a měst</td><td><span class="de">Ich bin Lehrer. Ich trinke Kaffee. Ich kaufe Äpfel. Ich wohne in Prag.</span></td></tr>
<tr><td><b>kein, keine</b></td><td>zápor místo <i>ein</i> nebo místo „bez členu“</td><td><span class="de">Ich habe keine Zeit. Das ist kein Problem.</span></td></tr></table>
<div class="ex"><p><span class="de">Da ist ein Hund. Der Hund ist sehr groß.</span> <em>– Tam je (nějaký) pes. Ten pes je hodně velký.</em></p><p><span class="de">Ich brauche einen Stift. – Der Stift liegt auf dem Tisch.</span> <em>– Potřebuju (nějakou) propisku. – Ta propiska leží na stole.</em></p></div>
<div class="tip">Země se členem si zapamatuj zvlášť: <b>die</b> Schweiz, <b>die</b> Slowakei, <b>die</b> Türkei, <b>die</b> USA, <b>die</b> Niederlande. Ostatní (Deutschland, Österreich, Tschechien) člen nemají.</div>

<h3>Jak poznat rod: pravidla, která opravdu fungují</h3>
<p>Na většinu slov existuje vodítko. Nejspolehlivější je <b>koncovka</b>.</p>
<table><tr><th>rod</th><th>téměř vždy</th><th>příklady</th></tr>
<tr><td class="f">die</td><td><b>-ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ie, -enz, -ei</b> a ženské osoby na <b>-in</b></td><td>die Zeitung, die Freiheit, die Freundschaft, die Nation, die Musik, die Bäckerei, die Lehrerin</td></tr>
<tr><td class="n">das</td><td><b>-chen, -lein</b> (zdrobněliny, vždy!) a <b>sloveso jako podstatné jméno</b></td><td>das Mädchen, das Brötchen, das Fräulein, das Essen, das Schwimmen</td></tr>
<tr><td class="n">das</td><td>většinou <b>-um, -ment, -nis</b>, slova na <b>Ge-</b>, cizí slova na <b>-o</b></td><td>das Zentrum, das Dokument, das Ergebnis, das Gemüse, das Auto, das Kino</td></tr>
<tr><td class="m">der</td><td><b>-ling, -ismus, -or, -ig, -ich</b> a osoby na <b>-er, -ist, -ent, -eur</b></td><td>der Frühling, der Tourismus, der Motor, der Honig, der Teppich, der Lehrer, der Journalist, der Student, der Friseur</td></tr></table>
<h3>Skupiny slov</h3>
<table><tr><th>rod</th><th>skupina</th><th>příklady</th></tr>
<tr><td class="m">der</td><td>muži a samci, dny, měsíce, roční období, světové strany, počasí, alkohol (kromě <i>das Bier</i>)</td><td>der Vater, der Montag, der Mai, der Winter, der Norden, der Regen, der Wein</td></tr>
<tr><td class="f">die</td><td>ženy a samice, většina slov na <b>-e</b>, číslovky jako podstatná jména</td><td>die Mutter, die Kuh, die Lampe, die Straße, die Eins</td></tr>
<tr><td class="n">das</td><td>mláďata, barvy, kovy, hotely, kina, většina zemí a měst</td><td>das Kind, das Kalb, das Blau, das Gold, das Hotel, das schöne Prag</td></tr></table>
<div class="tip"><b>Výjimky existují</b>, ale je jich málo: <i>der Name, der Junge, der Kunde</i> (na -e, a přesto der), <i>das Auge, das Ende</i>, <i>die Erlaubnis</i>, <i>der Reichtum</i>, <i>das Labor, das Tor</i>. Když si nejsi jistý, tipni podle koncovky. Budeš mít pravdu mnohem častěji než náhodou.</div>

<h3>Složená slova: rozhoduje poslední část</h3>
<p>Němčina skládá slova jako lego. Rod má vždy <b>to poslední</b>:</p>
<div class="ex"><p><span class="de">das Haus + <b>die</b> Tür = <b>die</b> Haustür</span> <em>– domovní dveře</em></p><p><span class="de">die Hand + <b>der</b> Schuh = <b>der</b> Handschuh</span> <em>– rukavice</em></p><p><span class="de">kühlen + <b>der</b> Schrank = <b>der</b> Kühlschrank; das Wort + <b>das</b> Buch = <b>das</b> Wörterbuch</span></p></div>

<h3>Stejné slovo, jiný rod, jiný význam</h3>
<table><tr><th></th><th>význam</th><th></th><th>význam</th></tr>
<tr><td class="m">der See</td><td>jezero</td><td class="f">die See</td><td>moře</td></tr>
<tr><td class="m">der Leiter</td><td>vedoucí</td><td class="f">die Leiter</td><td>žebřík</td></tr>
<tr><td class="n">das Steuer</td><td>volant</td><td class="f">die Steuer</td><td>daň</td></tr>
<tr><td class="m">der Band</td><td>svazek (kniha)</td><td class="f">die Band</td><td>kapela</td></tr></table>

<h3>Člen se mění podle pádu</h3>
<p>Proto je rod tak důležitý: bez něj nevíš, jaký tvar členu použít. Podrobně to najdeš u akuzativu a dativu.</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné č.</th></tr>
<tr><td>1. pád (kdo, co)</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>4. pád (koho, co)</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>3. pád (komu, čemu)</td><td><b>dem / einem</b></td><td><b>der / einer</b></td><td><b>dem / einem</b></td><td><b>den</b> (+ -n)</td></tr>
<tr><td>2. pád (koho, čeho)</td><td><b>des / eines</b> (+ -s)</td><td><b>der / einer</b></td><td><b>des / eines</b> (+ -s)</td><td><b>der</b></td></tr></table>
<p>S předložkou se člen často spojí: <b>im</b> (in dem), <b>am</b> (an dem), <b>zum</b> (zu dem), <b>zur</b> (zu der), <b>ins</b> (in das), <b>beim</b> (bei dem), <b>vom</b> (von dem).</p>

<h3>Jak se rod naučit</h3>
<ul><li>Uč se slovíčko vždy <b>se členem a s množným číslem</b>: <i>der Tisch, die Tische</i>.</li>
<li>Používej <b>barvy</b>. Na LangFanaticu je <span class="m">der</span> modře, <span class="f">die</span> růžově a <span class="n">das</span> zeleně. Barvu si mozek zapamatuje snáz než písmena.</li>
<li>Nejdřív se podívej na <b>koncovku</b>, teprve pak hádej.</li>
<li>Procvičuj krátce a často. Trenažér der/die/das a opakování slovíček najdeš v Procvičování.</li></ul>`,
exercises:[
 C('___ Wohnung',['die','der','das'],'-ung = vždy die.'), C('___ Brötchen',['das','der','die'],'-chen = vždy das.'),
 C('___ Frühling',['der','die','das'],'-ling = der.'), C('___ Gesundheit',['die','der','das'],'-heit = vždy die.'),
 C('___ Schwimmen',['das','der','die'],'Sloveso jako podstatné jméno je vždy das.'), C('___ Optimismus',['der','die','das'],'-ismus = der.'),
 C('___ Lehrerin',['die','der','das'],'Ženské osoby na -in jsou die.'), C('___ Dienstag',['der','die','das'],'Dny v týdnu jsou der.'),
 C('___ Kinderzimmer (das Kind + das Zimmer)',['das','der','die'],'Rozhoduje poslední část: das Zimmer.'),
 C('___ Haustür (das Haus + die Tür)',['die','das','der'],'Rozhoduje poslední část: die Tür.'),
 C('Ich bin ___ Student.',['–','ein','der'],'Povolání a role po sein bývají bez členu: Ich bin Student.'),
 C('Ich trinke gern ___ Tee.',['–','der','einen'],'Obecně o nápoji mluvíme bez členu.'),
 C('Da ist ___ Katze. Die Katze ist schwarz.',['eine','die','ein'],'Poprvé zmíněno = neurčitý člen.'),
 C('Wir fahren in ___ Schweiz.',['die','–','das'],'Schweiz je jedna z mála zemí se členem.'),
 I('in dem Kino = ___ Kino','im','in + dem = im'),
 M([['der See','jezero'],['die See','moře'],['das Steuer','volant'],['die Steuer','daň'],['die Leiter','žebřík']])
]},
{ level:'A1', id:'akuzativ', title:'Akuzativ (4. pád)', summary:'den, einen, keinen – předmět věty.',
html:`<p>Akuzativ odpovídá českému 4. pádu (koho? co?). Je to přímý předmět po většině sloves: <i>haben, brauchen, kaufen, sehen, essen, möchten, es gibt…</i></p>
<p>Dobrá zpráva: <b>mění se jen mužský rod!</b></p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>mn. č.</th></tr>
<tr><td>nominativ</td><td>der / ein / kein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>akuzativ</td><td><b>den / einen / keinen</b></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr></table>
<div class="ex"><p><span class="de">Ich habe einen Hund.</span> <em>– Mám psa.</em></p><p><span class="de">Siehst du den Mann?</span> <em>– Vidíš toho muže?</em></p><p><span class="de">Wir brauchen keinen Tisch.</span> <em>– Nepotřebujeme stůl.</em></p><p><span class="de">Es gibt hier eine Bäckerei.</span> <em>– Je tu pekárna.</em></p></div>
<h3>Osobní zájmena v akuzativu</h3>
<table><tr><th>nom.</th><td>ich</td><td>du</td><td>er</td><td>sie</td><td>es</td><td>wir</td><td>ihr</td><td>sie/Sie</td></tr>
<tr><th>akuz.</th><td><b>mich</b></td><td><b>dich</b></td><td><b>ihn</b></td><td>sie</td><td>es</td><td><b>uns</b></td><td><b>euch</b></td><td>sie/Sie</td></tr></table>
<div class="tip">Po <b>sein</b> a <b>werden</b> akuzativ nikdy není: <i>Das ist der Lehrer.</i></div>`,
exercises:[
 C('Ich kaufe ___ Computer. (der)',['einen','ein','einem']), C('Er sieht ___ Frau.',['die','den','der']),
 C('Wir haben ___ Auto.',['kein','keinen','keine']), C('Ich brauche ___ Löffel. (der)',['einen','ein','eine']),
 C('Das ist ___ Lehrer.',['der','den','dem'],'Po sein je nominativ.'), I('Liebst du ___? (já)','mich'),
 I('Ich kenne ___ nicht. (on)','ihn'), I('Wir besuchen ___ morgen. (vy – ihr)','euch'),
 C('Es gibt hier ___ Supermarkt.',['keinen','kein','keine']), O('Ich trinke einen Kaffee.')
]},
{ level:'A1', id:'slovosled', title:'Slovosled a otázky', summary:'Sloveso na 2. místě, W-otázky a ano/ne otázky.',
html:`<p>Nejdůležitější pravidlo německé věty: <b>určité sloveso stojí na 2. místě</b>. Na 1. místě může být podmět, ale i čas, místo nebo předmět – pak podmět přejde <b>za sloveso</b> (inverze).</p>
<table><tr><th>1. místo</th><th>2. místo (sloveso)</th><th>zbytek</th></tr>
<tr><td>Ich</td><td><b>gehe</b></td><td>heute ins Kino.</td></tr>
<tr><td>Heute</td><td><b>gehe</b></td><td>ich ins Kino.</td></tr>
<tr><td>Ins Kino</td><td><b>gehe</b></td><td>ich heute.</td></tr></table>
<h3>Otázky s tázacím slovem (W-Fragen)</h3>
<p>Tázací slovo + sloveso + podmět: <i><b>Wo wohnst</b> du?</i></p>
<table><tr><td>wer – kdo</td><td>was – co</td><td>wo – kde</td><td>woher – odkud</td></tr><tr><td>wohin – kam</td><td>wann – kdy</td><td>wie – jak</td><td>warum – proč</td></tr><tr><td>wie viel – kolik</td><td>welcher – který</td><td>wen – koho</td><td>wie alt – kolik let</td></tr></table>
<h3>Otázky ano/ne</h3><p>Sloveso jde na <b>1. místo</b>: <i><b>Kommst</b> du morgen?</i> – <i>Ja. / Nein.</i> Na zápornou otázku odpovídáme kladně slovem <b>doch</b>: <i>Kommst du nicht? – Doch!</i></p>
<div class="ex"><p><span class="de">Woher kommen Sie?</span> <em>– Odkud pocházíte?</em></p><p><span class="de">Morgen spielen wir Tennis.</span> <em>– Zítra hrajeme tenis.</em></p><p><span class="de">Hast du keinen Hunger? – Doch!</span> <em>– Nemáš hlad? – Ale ano!</em></p></div>`,
exercises:[
 O('Heute gehe ich ins Kino.'), O('Wo arbeitet deine Mutter?'), O(['Am Montag habe ich keine Zeit.','Ich habe am Montag keine Zeit.']),
 O('Sprechen Sie Englisch?'), C('___ wohnst du? – In Wien.',['Wo','Woher','Wohin']), C('___ kommst du? – Aus Polen.',['Woher','Wo','Wann']),
 C('___ beginnt der Kurs? – Um neun.',['Wann','Wie','Was']), C('Morgen ___ nach Berlin.',['fahre ich','ich fahre','fahre']),
 C('Bist du nicht müde? – ___, sehr!',['Doch','Ja','Nein'],'Na zápornou otázku se kladně odpovídá „doch“.'), C('___ alt bist du?',['Wie','Was','Wer'])
]},
{ level:'A1', id:'zapor', title:'Zápor: nicht a kein', summary:'Kdy říct nicht a kdy kein.',
html:`<p><b>kein</b> zápor podstatného jména s neurčitým členem nebo bez členu. Skloňuje se jako <i>ein</i> (v mn. č. <i>keine</i>).</p>
<div class="ex"><p><span class="de">Ich habe ein Auto. → Ich habe kein Auto.</span> <em>– Nemám auto.</em></p><p><span class="de">Er trinkt Milch. → Er trinkt keine Milch.</span> <em>– Nepije mléko.</em></p><p><span class="de">Wir haben keine Kinder.</span> <em>– Nemáme děti.</em></p></div>
<p><b>nicht</b> zápor všeho ostatního: sloves, přídavných jmen, příslovcí a podstatných jmen s určitým členem nebo přivlastňovacím zájmenem.</p>
<div class="ex"><p><span class="de">Ich komme heute nicht.</span> <em>– Dnes nepřijdu.</em></p><p><span class="de">Das Essen ist nicht gut.</span> <em>– Jídlo není dobré.</em></p><p><span class="de">Das ist nicht mein Handy.</span> <em>– To není můj mobil.</em></p></div>
<h3>Kam dát nicht?</h3><p>Při záporu celé věty jde <b>nicht</b> na konec, ale <b>před</b> přídavné jméno, předložkovou vazbu místa a druhou část slovesa: <i>Ich wohne <b>nicht</b> in Prag. Ich kann <b>nicht</b> schwimmen.</i></p>`,
exercises:[
 C('Ich habe ___ Zeit.',['keine','nicht','kein']), C('Er kommt heute ___.',['nicht','kein','keine']),
 C('Das ist ___ Problem.',['kein','nicht','keine']), C('Das Wetter ist ___ schön.',['nicht','kein','keines']),
 C('Wir haben ___ Hund.',['keinen','kein','nicht']), C('Das ist ___ mein Buch.',['nicht','kein','keine'],'S přivlastňovacím zájmenem → nicht.'),
 C('Sie trinkt ___ Kaffee.',['keinen','nicht','keine']), I('Ich spreche ___ Französisch. (žádný/ne)',['kein','nicht'],'U jazyků lze říct obojí: kein Französisch i nicht Französisch.'),
 O('Ich kann heute nicht kommen.'), O('Wir haben keine Kinder.')
]},
{ level:'A1', id:'modalni', title:'Modální slovesa', summary:'können, müssen, wollen, möchten – a infinitiv na konci věty.',
html:`<p>Modální sloveso stojí na 2. místě a druhé sloveso jde v <b>infinitivu na konec věty</b> (větný rámec).</p>
<div class="ex"><p><span class="de">Ich kann gut schwimmen.</span> <em>– Umím dobře plavat.</em></p><p><span class="de">Du musst heute arbeiten.</span> <em>– Dnes musíš pracovat.</em></p><p><span class="de">Möchten Sie einen Kaffee trinken?</span> <em>– Chtěl byste si dát kávu?</em></p></div>
<table><tr><th></th><th>können<br><em>moci/umět</em></th><th>müssen<br><em>muset</em></th><th>wollen<br><em>chtít</em></th><th>möchten<br><em>chtěl bych</em></th><th>dürfen<br><em>smět</em></th></tr>
<tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>möchte</td><td>darf</td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>möchtest</td><td>darfst</td></tr>
<tr><td>er/sie/es</td><td>kann</td><td>muss</td><td>will</td><td>möchte</td><td>darf</td></tr>
<tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td><td>möchten</td><td>dürfen</td></tr>
<tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td><td>möchtet</td><td>dürft</td></tr>
<tr><td>sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td><td>möchten</td><td>dürfen</td></tr></table>
<div class="warn">ich a er/sie/es mají u modálních sloves <b>stejný tvar bez koncovky</b>: ich kann – er kann.</div>
<div class="tip"><b>möchten</b> je zdvořilejší než <b>wollen</b>. V obchodě či restauraci říkejte: <i>Ich möchte…</i><br><b>nicht müssen</b> = nemuset, <b>nicht dürfen</b> = nesmět: <i>Du musst nicht kommen</i> (nemusíš) × <i>Du darfst nicht rauchen</i> (nesmíš).</div>`,
exercises:[
 I('___ du Gitarre spielen? (können)','Kannst'), I('Er ___ heute lange arbeiten. (müssen)','muss'), I('Wir ___ ins Kino gehen. (wollen)','wollen'),
 I('Ich ___ ein Glas Wasser. (möchten)','möchte'), I('Hier ___ man nicht parken. (dürfen)','darf'),
 C('Du ___ morgen nicht kommen – wir haben frei.',['musst','darfst','willst'],'nicht müssen = nemuset.'),
 O('Ich kann gut Deutsch sprechen.'), O('Möchtest du einen Tee trinken?'), O(['Morgen muss ich früh aufstehen.','Ich muss morgen früh aufstehen.']),
 C('Ihr ___ hier nicht rauchen.',['dürft','darft','dürfen'])
]},
{ level:'A1', id:'privlastnovaci', title:'Přivlastňovací zájmena', summary:'mein, dein, sein, ihr, unser, euer…',
html:`<table><tr><th>osoba</th><th>zájmeno</th><th>česky</th></tr>
<tr><td>ich</td><td>mein</td><td>můj</td></tr><tr><td>du</td><td>dein</td><td>tvůj</td></tr><tr><td>er / es</td><td>sein</td><td>jeho</td></tr><tr><td>sie</td><td>ihr</td><td>její</td></tr>
<tr><td>wir</td><td>unser</td><td>náš</td></tr><tr><td>ihr</td><td>euer</td><td>váš (tykání)</td></tr><tr><td>sie</td><td>ihr</td><td>jejich</td></tr><tr><td>Sie</td><td>Ihr</td><td>Váš</td></tr></table>
<p>Koncovky jsou stejné jako u <b>ein / kein</b>:</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>mn. č.</th></tr>
<tr><td>nominativ</td><td>mein Vater</td><td>mein<b>e</b> Mutter</td><td>mein Kind</td><td>mein<b>e</b> Eltern</td></tr>
<tr><td>akuzativ</td><td>mein<b>en</b> Vater</td><td>mein<b>e</b> Mutter</td><td>mein Kind</td><td>mein<b>e</b> Eltern</td></tr></table>
<div class="warn">Česká zvratná „svůj“ v němčině neexistuje! <i>Petr miluje svou ženu</i> = <i>Peter liebt <b>seine</b> Frau</i>; <i>Eva miluje svého muže</i> = <i>Eva liebt <b>ihren</b> Mann.</i></div>
<div class="tip"><b>euer</b> ztrácí -e- při přidání koncovky: eu<b>re</b> Mutter.</div>
<div class="ex"><p><span class="de">Das ist meine Schwester.</span> <em>– To je moje sestra.</em></p><p><span class="de">Wo ist dein Handy?</span> <em>– Kde je tvůj mobil?</em></p><p><span class="de">Sie besucht ihren Opa.</span> <em>– Navštěvuje svého dědu.</em></p></div>`,
exercises:[
 C('Das ist ___ Bruder. (můj)',['mein','meine','meinen']), C('Wo ist ___ Tasche? (tvoje)',['deine','dein','deinen']),
 C('Peter besucht ___ Oma. (svou)',['seine','ihre','sein']), C('Anna liebt ___ Hund. (svého)',['ihren','seinen','ihr']),
 C('Wir verkaufen ___ Auto. (naše)',['unser','unsere','unseren']), C('Ist das ___ Mantel, Frau Weber?',['Ihr','ihr','dein']),
 I('Kinder, wo ist ___ Lehrerin? (vaše)','eure'), I('Ich rufe ___ Mutter an. (moje)','meine'),
 M([['mein','můj'],['dein','tvůj'],['sein','jeho'],['ihr','její / jejich'],['unser','náš']])
]},
{ level:'A1', id:'odlucitelna', title:'Odlučitelná slovesa', summary:'aufstehen → Ich stehe um 7 Uhr auf.',
html:`<p>Mnohá slovesa mají <b>přízvučnou předponu</b>, která se v přítomném čase oddělí a jde <b>na konec věty</b>.</p>
<div class="ex"><p><span class="de">aufstehen → Ich stehe um sieben Uhr auf.</span> <em>– Vstávám v sedm.</em></p><p><span class="de">einkaufen → Wir kaufen im Supermarkt ein.</span> <em>– Nakupujeme v supermarketu.</em></p><p><span class="de">anrufen → Rufst du mich morgen an?</span> <em>– Zavoláš mi zítra?</em></p><p><span class="de">fernsehen → Er sieht jeden Abend fern.</span> <em>– Každý večer kouká na televizi.</em></p></div>
<p><b>Odlučitelné předpony:</b> ab-, an-, auf-, aus-, ein-, mit-, nach-, vor-, weg-, zu-, zurück-, fern-…</p>
<p><b>Neodlučitelné předpony</b> (nepřízvučné): <b>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</b>: <i>Ich verstehe dich. Er bekommt einen Brief.</i></p>
<div class="tip">S modálním slovesem zůstává sloveso pohromadě na konci: <i>Ich muss morgen früh <b>aufstehen</b>.</i></div>`,
exercises:[
 O('Ich stehe jeden Tag um sechs Uhr auf.'), O('Wann kommt der Zug an?'), O('Wir kaufen am Samstag ein.'),
 C('Er ___ seine Freundin ___. (anrufen)',['ruft … an','anruft … –','ruft … auf']), C('Ich ___ den Text nicht. (verstehen)',['verstehe','stehe … ver','verstehe … an'],'ver- je neodlučitelná předpona.'),
 C('Kommst du heute ___? (mitkommen)',['mit','an','zurück']), I('Der Film ___ um 20 Uhr ___. (anfangen) – napiš oba tvary oddělené mezerou','fängt an'),
 O('Ich möchte heute fernsehen.'), C('Wann ___ du nach Hause ___? (zurückkommen)',['kommst … zurück','zurückkommst … –','kommst … mit'])
]},
{ level:'A1', id:'predlozky-casu', title:'Čas a časové předložky', summary:'Wie spät ist es? am, um, im.',
html:`<h3>Kolik je hodin?</h3>
<table><tr><td>8:00</td><td>Es ist acht (Uhr).</td></tr><tr><td>8:15</td><td>Es ist Viertel nach acht.</td></tr><tr><td>8:30</td><td>Es ist <b>halb neun</b>. <em>(půl deváté!)</em></td></tr><tr><td>8:45</td><td>Es ist Viertel vor neun.</td></tr><tr><td>8:10</td><td>Es ist zehn nach acht.</td></tr><tr><td>8:50</td><td>Es ist zehn vor neun.</td></tr></table>
<div class="tip">Oficiálně (nádraží, rádio) se říká: <i>Es ist acht Uhr dreißig / zwanzig Uhr fünfzehn.</i></div>
<h3>Časové předložky</h3>
<table><tr><th>předložka</th><th>použití</th><th>příklad</th></tr>
<tr><td><b>um</b></td><td>přesný čas</td><td>um 8 Uhr, um Mitternacht</td></tr>
<tr><td><b>am</b></td><td>dny, části dne, data</td><td>am Montag, am Morgen, am Wochenende, am 3. Mai</td></tr>
<tr><td><b>im</b></td><td>měsíce, roční období</td><td>im Juli, im Sommer</td></tr>
<tr><td><b>–</b></td><td>roky (bez předložky)</td><td>2024 / im Jahr 2024</td></tr>
<tr><td><b>in der</b></td><td>noc, týden</td><td>in der Nacht, in der Woche</td></tr>
<tr><td><b>von … bis</b></td><td>od … do</td><td>von 9 bis 17 Uhr</td></tr></table>
<div class="ex"><p><span class="de">Am Samstag stehe ich um zehn Uhr auf.</span> <em>– V sobotu vstávám v deset.</em></p><p><span class="de">Im Winter fahren wir in die Berge.</span> <em>– V zimě jezdíme na hory.</em></p></div>`,
exercises:[
 C('Der Kurs beginnt ___ 9 Uhr.',['um','am','im']), C('Ich habe ___ Freitag frei.',['am','im','um']), C('___ August fahren wir ans Meer.',['Im','Am','Um']),
 C('Es ist 7:30. Es ist ___.',['halb acht','halb sieben','sieben dreißig vor']), C('Es ist 10:45. Es ist ___.',['Viertel vor elf','Viertel nach zehn','Viertel vor zehn']),
 C('___ Wochenende besuche ich meine Eltern.',['Am','Im','Um']), C('___ der Nacht schlafe ich.',['In','Am','Um']),
 I('Es ist 14:15. Es ist Viertel ___ zwei.','nach'), C('___ Frühling ist es warm.',['Im','Am','Um'])
]},
{ level:'A1', id:'cisla', title:'Čísla a datum', summary:'eins, zwei… einundzwanzig – jednotky před desítkami.',
html:`<table><tr><td>0 null</td><td>1 eins</td><td>2 zwei</td><td>3 drei</td><td>4 vier</td></tr><tr><td>5 fünf</td><td>6 sechs</td><td>7 sieben</td><td>8 acht</td><td>9 neun</td></tr><tr><td>10 zehn</td><td>11 elf</td><td>12 zwölf</td><td>13 dreizehn</td><td>16 <b>sech</b>zehn</td></tr><tr><td>17 <b>sieb</b>zehn</td><td>20 zwanzig</td><td>30 drei<b>ß</b>ig</td><td>60 sechzig</td><td>70 siebzig</td></tr><tr><td>100 hundert</td><td>1000 tausend</td><td colspan="3">1 000 000 eine Million</td></tr></table>
<p>Od 21 se jako ve staré češtině říkají <b>jednotky před desítkami</b>: 21 = <i>ein<b>und</b>zwanzig</i> (jedna a dvacet), 47 = <i>sieben<b>und</b>vierzig</i>. Píše se jako jedno slovo.</p>
<div class="ex"><p><span class="de">dreihundertfünfundsechzig</span> <em>– 365</em></p><p><span class="de">neunzehnhundertneunundachtzig</span> <em>– rok 1989</em></p><p><span class="de">zweitausendfünfundzwanzig</span> <em>– rok 2025</em></p></div>
<h3>Řadové číslovky a datum</h3><p>Do 19 se přidává <b>-te</b>, od 20 <b>-ste</b>: der zwei<b>te</b>, der zwanzig<b>ste</b>. Výjimky: der <b>erste</b>, der <b>dritte</b>, der <b>siebte</b>.</p>
<div class="ex"><p><span class="de">Heute ist der dritte Mai.</span> <em>– Dnes je třetího května.</em></p><p><span class="de">Ich habe am ersten Juni Geburtstag.</span> <em>– Mám narozeniny prvního června.</em></p></div>`,
exercises:[
 C('34',['vierunddreißig','dreiundvierzig','dreißigvier']), C('17',['siebzehn','siebenzehn','siebzig']), C('66',['sechsundsechzig','sechzigsechs','sechsundsechszig']),
 I('Napiš číslem: einundfünfzig','51'), I('Napiš číslem: achtundneunzig','98'), I('Napiš německy: 12','zwölf'),
 C('Heute ist der ___ März. (1.)',['erste','einte','einste']), C('Am ___ Juli. (7.)',['siebten','siebenten','siebte']),
 M([['zwanzig','20'],['dreißig','30'],['vierzig','40'],['siebzig','70'],['hundert','100']])
]}
);
