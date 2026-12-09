/* Další gramatická témata A1 a A2 */
LF.grammar.push(
{ level:'A1', id:'w-otazky', title:'Tázací slova (W-Fragen)', summary:'wer, was, wo, woher, wohin, wann, wie, warum…',
html:`<p>Otázka s tázacím slovem začíná <b>tázacím slovem</b>, na druhém místě je vždy <b>sloveso</b>, pak podmět.</p>
<table><tr><th>tázací slovo</th><th>česky</th><th>příklad</th></tr>
<tr><td><b>wer?</b></td><td>kdo?</td><td>Wer ist das?</td></tr>
<tr><td><b>wen?</b> / <b>wem?</b></td><td>koho? / komu?</td><td>Wen besuchst du? Wem hilfst du?</td></tr>
<tr><td><b>was?</b></td><td>co?</td><td>Was machst du?</td></tr>
<tr><td><b>wo?</b></td><td>kde?</td><td>Wo wohnst du?</td></tr>
<tr><td><b>woher?</b></td><td>odkud?</td><td>Woher kommen Sie?</td></tr>
<tr><td><b>wohin?</b></td><td>kam?</td><td>Wohin fährst du?</td></tr>
<tr><td><b>wann?</b></td><td>kdy?</td><td>Wann beginnt der Film?</td></tr>
<tr><td><b>wie?</b></td><td>jak?</td><td>Wie heißt du?</td></tr>
<tr><td><b>wie viel?</b> / <b>wie viele?</b></td><td>kolik?</td><td>Wie viel kostet das? Wie viele Kinder hast du?</td></tr>
<tr><td><b>wie lange?</b></td><td>jak dlouho?</td><td>Wie lange lernst du schon Deutsch?</td></tr>
<tr><td><b>warum?</b></td><td>proč?</td><td>Warum bist du traurig?</td></tr>
<tr><td><b>welcher / welche / welches?</b></td><td>který?</td><td>Welche Farbe magst du?</td></tr>
<tr><td><b>wie alt?</b></td><td>kolik let?</td><td>Wie alt bist du?</td></tr></table>
<div class="tip"><b>wie viel</b> se používá s nepočitatelnými věcmi (Geld, Zeit, Wasser), <b>wie viele</b> s množným číslem (Leute, Kinder). Pozor: „wer“ = kdo, „wo“ = kde. Čechy to často plete!</div>
<div class="ex"><p><span class="de">Woher kommst du? – Aus Tschechien.</span> <em>– Odkud jsi? – Z Česka.</em></p><p><span class="de">Wohin gehst du? – Nach Hause.</span> <em>– Kam jdeš? – Domů.</em></p></div>`,
exercises:[
 C('___ heißt du?',['Wie','Was','Wo']), C('___ wohnst du? – In Prag.',['Wo','Wer','Wohin']), C('___ ist das? – Das ist mein Bruder.',['Wer','Wo','Was']),
 C('___ kommst du? – Aus Brünn.',['Woher','Wohin','Wo']), C('___ fährst du im Sommer? – Nach Italien.',['Wohin','Woher','Wo']),
 C('___ Geschwister hast du?',['Wie viele','Wie viel','Wann'],'Geschwister je množné číslo → wie viele.'), C('___ kostet die Jacke?',['Wie viel','Wie viele','Wer']),
 I('___ beginnt der Kurs? – Um 9 Uhr. (kdy)','Wann'), I('___ lernst du Deutsch? – Weil ich in Wien arbeiten will. (proč)','Warum'),
 O('Wie lange wohnst du schon hier?'),
 M([['wer','kdo'],['wo','kde'],['wohin','kam'],['woher','odkud'],['warum','proč']])
]},
{ level:'A1', id:'mnozne-cislo', title:'Množné číslo podstatných jmen', summary:'-e, -er, -n, -en, -s a přehlásky. Člen je vždy die.',
html:`<p>V množném čísle mají <b>všechny rody stejný člen: die</b>. Koncovky jsou ale různé, proto se slovo vždy učte i s množným číslem.</p>
<table><tr><th>typ</th><th>kdy hlavně</th><th>příklady</th></tr>
<tr><td><b>-e</b> (často s přehláskou)</td><td>mnoho jednoslabičných der/das</td><td>der Tag → die Tag<b>e</b>, der Stuhl → die St<b>ü</b>hl<b>e</b></td></tr>
<tr><td><b>-er</b> (+ přehláska)</td><td>mnoho jednoslabičných das</td><td>das Kind → die Kind<b>er</b>, das Buch → die B<b>ü</b>ch<b>er</b></td></tr>
<tr><td><b>-n / -en</b></td><td>skoro všechna die, slova na -e</td><td>die Frau → die Frau<b>en</b>, die Lampe → die Lampe<b>n</b></td></tr>
<tr><td><b>-nen</b></td><td>ženské tvary na -in</td><td>die Lehrerin → die Lehrerin<b>nen</b></td></tr>
<tr><td><b>-s</b></td><td>cizí slova, zkratky, slova na -a, -o, -i</td><td>das Auto → die Auto<b>s</b>, das Handy → die Handy<b>s</b></td></tr>
<tr><td><b>beze změny</b> (někdy přehláska)</td><td>der/das na -er, -el, -en, -chen, -lein</td><td>der Lehrer → die Lehrer, das Mädchen → die Mädchen, der Vater → die V<b>ä</b>ter</td></tr></table>
<div class="tip">V 3. pádě množného čísla se přidává <b>-n</b>, pokud tam už není nebo slovo nekončí na -s: mit den Kinder<b>n</b>, aber mit den Autos.</div>
<div class="ex"><p><span class="de">Ich habe zwei Brüder und drei Schwestern.</span> <em>– Mám dva bratry a tři sestry.</em></p><p><span class="de">Die Äpfel sind sehr süß.</span> <em>– Ta jablka jsou velmi sladká.</em></p></div>`,
exercises:[
 C('das Kind → die ___',['Kinder','Kinde','Kinds']), C('die Frau → die ___',['Frauen','Fraue','Frauer']), C('das Auto → die ___',['Autos','Auten','Autoe']),
 C('der Lehrer → die ___',['Lehrer','Lehrern','Lehrers']), C('das Buch → die ___',['Bücher','Buche','Buchen']), C('die Freundin → die ___',['Freundinnen','Freundinen','Freundins']),
 C('Člen v množném čísle je vždy:',['die','der','das']), I('der Tisch → die ___','Tische'), I('die Blume → die ___','Blumen'), I('der Apfel → die ___','Äpfel'),
 I('Ich spiele mit den ___. (Kinder, 3. pád)','Kindern')
]},
{ level:'A1', id:'mochte-gern', title:'möchte, gern a lieber', summary:'Ich möchte einen Kaffee. Ich spiele gern Tennis.',
html:`<h3>möchte – chtěl(a) bych</h3><p>Zdvořilý tvar, který se hodí v obchodě, restauraci, všude. Za ním stojí buď podstatné jméno ve 4. pádě, nebo infinitiv na konci věty.</p>
<table><tr><th></th><th>möchten</th></tr><tr><td>ich</td><td>möchte</td></tr><tr><td>du</td><td>möchtest</td></tr><tr><td>er/sie/es</td><td>möchte</td></tr><tr><td>wir</td><td>möchten</td></tr><tr><td>ihr</td><td>möchtet</td></tr><tr><td>sie/Sie</td><td>möchten</td></tr></table>
<div class="ex"><p><span class="de">Ich möchte einen Tee, bitte.</span> <em>– Chtěl bych čaj, prosím.</em></p><p><span class="de">Wir möchten heute ins Kino gehen.</span> <em>– Chtěli bychom dnes jít do kina.</em></p></div>
<h3>gern – rád</h3><p>Česky „rád něco dělám“ se v němčině řekne slovesem a příslovcem <b>gern</b>: <i>Ich schwimme gern.</i> Stupňování: <b>gern – lieber – am liebsten</b>.</p>
<div class="ex"><p><span class="de">Ich trinke gern Kaffee, aber lieber Tee. Am liebsten trinke ich Kakao.</span> <em>– Rád piju kávu, ale radši čaj. Nejradši piju kakao.</em></p></div>
<div class="tip"><b>mögen</b> se používá hlavně s podstatným jménem: <i>Ich mag Pizza.</i> Pro činnosti použij <b>gern</b>: <i>Ich koche gern.</i> (ne „Ich mag kochen“ – to zní neobvykle).</div>`,
exercises:[
 C('Ich ___ einen Apfelsaft, bitte.',['möchte','möchtest','möchten']), C('___ du auch ein Eis?',['Möchtest','Möchte','Möchtet']), C('Wir ___ ein Zimmer reservieren.',['möchten','möchte','möchtet']),
 C('Ich spiele ___ Fußball. (rád)',['gern','lieber','mag']), C('Tee oder Kaffee? – ___ Tee. (radši)',['Lieber','Gern','Am liebsten']), C('Was machst du am ___? (nejradši)',['liebsten','lieber','gern']),
 I('Er ___ Schokolade. (mögen)','mag'), I('Ich ___ nach Hause gehen. (chtěl bych)','möchte'),
 O('Ich möchte einen Kaffee mit Milch.'), O('Am liebsten lese ich Bücher.')
]},
{ level:'A1', id:'hodiny', title:'Kolik je hodin? (Uhrzeit)', summary:'halb drei, Viertel nach, um acht Uhr.',
html:`<p>Otázka: <b>Wie spät ist es?</b> nebo <b>Wie viel Uhr ist es?</b> Odpověď: <b>Es ist …</b></p>
<table><tr><th>čas</th><th>oficiálně</th><th>hovorově</th></tr>
<tr><td>8:00</td><td>acht Uhr</td><td>acht</td></tr>
<tr><td>8:05</td><td>acht Uhr fünf</td><td>fünf nach acht</td></tr>
<tr><td>8:15</td><td>acht Uhr fünfzehn</td><td>Viertel nach acht</td></tr>
<tr><td>8:20</td><td>acht Uhr zwanzig</td><td>zwanzig nach acht / zehn vor halb neun</td></tr>
<tr><td>8:30</td><td>acht Uhr dreißig</td><td><b>halb neun</b></td></tr>
<tr><td>8:45</td><td>acht Uhr fünfundvierzig</td><td>Viertel vor neun</td></tr>
<tr><td>20:00</td><td>zwanzig Uhr</td><td>acht (abends)</td></tr></table>
<div class="tip">Pozor: <b>halb neun</b> je 8:30, ne 9:30! Stejně jako česky „půl deváté“. V jižním Německu a Rakousku se říká i „Viertel neun“ (8:15) a „drei viertel neun“ (8:45).</div>
<p>Kdy? <b>um</b> + čas: <i>Der Zug fährt um 7 Uhr.</i> Od–do: <b>von … bis</b>: <i>Ich arbeite von 9 bis 17 Uhr.</i></p>
<div class="ex"><p><span class="de">Wann beginnt der Film? – Um Viertel nach acht.</span> <em>– Kdy začíná film? – Ve čtvrt na devět.</em></p></div>`,
exercises:[
 C('8:30 hovorově je:',['halb neun','halb acht','acht halb']), C('7:15 hovorově je:',['Viertel nach sieben','Viertel vor sieben','halb sieben']), C('9:45 hovorově je:',['Viertel vor zehn','Viertel nach neun','halb zehn']),
 C('Der Kurs beginnt ___ 10 Uhr.',['um','am','im']), C('Ich arbeite ___ 8 ___ 16 Uhr.',['von … bis','um … bis','ab … um']), C('Jak se zeptáš, kolik je hodin?',['Wie spät ist es?','Wie alt ist es?','Wie lange ist es?']),
 I('6:30 = halb ___','sieben'), I('11:50 = zehn vor ___','zwölf'), O('Der Zug fährt um halb sechs.')
]},
{ level:'A1', id:'spojky-hlavni', title:'Spojky und, aber, oder, denn, sondern', summary:'Spojky, které nemění slovosled.',
html:`<p>Tyto spojky stojí na tzv. <b>nulté pozici</b>: po nich věta pokračuje normálně, sloveso je na 2. místě.</p>
<table><tr><th>spojka</th><th>česky</th><th>příklad</th></tr>
<tr><td><b>und</b></td><td>a</td><td>Ich trinke Kaffee <b>und</b> sie trinkt Tee.</td></tr>
<tr><td><b>aber</b></td><td>ale</td><td>Das Auto ist alt, <b>aber</b> es fährt gut.</td></tr>
<tr><td><b>oder</b></td><td>nebo</td><td>Kommst du mit <b>oder</b> bleibst du hier?</td></tr>
<tr><td><b>denn</b></td><td>protože, neboť</td><td>Ich bleibe zu Hause, <b>denn</b> ich bin krank.</td></tr>
<tr><td><b>sondern</b></td><td>ale (po záporu: ne A, ale B)</td><td>Ich komme nicht aus Polen, <b>sondern</b> aus Tschechien.</td></tr></table>
<div class="tip">Zapamatuj si <b>ADUSO</b>: aber, denn, und, sondern, oder. Tyhle spojky slovosled nemění. Naopak <b>weil</b> (A2) posílá sloveso na konec: …, weil ich krank <b>bin</b>.</div>
<div class="ex"><p><span class="de">Er ist nicht dumm, sondern faul.</span> <em>– Není hloupý, ale líný.</em></p></div>`,
exercises:[
 C('Ich bin müde, ___ ich gehe ins Bett.',['und','sondern','oder']), C('Das Essen ist teuer, ___ sehr gut.',['aber','sondern','denn']),
 C('Er wohnt nicht in Wien, ___ in Graz.',['sondern','aber','oder']), C('Möchtest du Tee ___ Kaffee?',['oder','denn','sondern']),
 C('Ich lerne Deutsch, ___ ich will in Berlin studieren.',['denn','oder','sondern']), C('Ich lerne Deutsch, denn ___',['ich will in Berlin studieren.','ich in Berlin studieren will.','will ich in Berlin studieren.']),
 I('Sie ist nicht Lehrerin, ___ Ärztin.','sondern'), O('Ich komme heute nicht, denn ich habe keine Zeit.'), O('Peter spielt Gitarre und Anna singt.')
]},
{ level:'A1', id:'kam-kde', title:'Kam a kde: nach, in, zu, bei, aus', summary:'nach Hause × zu Hause, nach Berlin × in die Schweiz.',
html:`<table><tr><th>otázka</th><th>země a města</th><th>osoby</th><th>místa, budovy</th><th>domov</th></tr>
<tr><td><b>Wohin?</b> kam</td><td><b>nach</b> Berlin, nach Österreich<br><b>in die</b> Schweiz, in die USA</td><td><b>zu</b> meiner Oma, zum Arzt</td><td><b>in die</b> Schule, <b>ins</b> Kino, <b>zur</b> Post</td><td><b>nach Hause</b></td></tr>
<tr><td><b>Wo?</b> kde</td><td><b>in</b> Berlin, in Österreich<br><b>in der</b> Schweiz</td><td><b>bei</b> meiner Oma, beim Arzt</td><td><b>in der</b> Schule, <b>im</b> Kino, <b>auf der</b> Post</td><td><b>zu Hause</b></td></tr>
<tr><td><b>Woher?</b> odkud</td><td><b>aus</b> Berlin, aus der Schweiz</td><td><b>von</b> meiner Oma, vom Arzt</td><td><b>aus</b> der Schule, aus dem Kino</td><td><b>von zu Hause</b></td></tr></table>
<div class="tip">Země bez členu: <b>nach</b>. Země se členem (die Schweiz, die Türkei, die Slowakei, die USA): <b>in + Akk.</b> Po <b>zu, bei, aus, von</b> je vždy 3. pád: zum (= zu dem), zur (= zu der), beim (= bei dem), vom (= von dem).</div>
<div class="ex"><p><span class="de">Ich fahre nach Wien. Ich bin in Wien. Ich komme aus Wien.</span></p><p><span class="de">Ich gehe zum Arzt. Ich bin beim Arzt. Ich komme vom Arzt.</span></p></div>`,
exercises:[
 C('Ich fahre ___ Deutschland.',['nach','in','zu']), C('Wir fliegen ___ Türkei.',['in die','nach','zur']), C('Ich gehe jetzt ___. (domů)',['nach Hause','zu Hause','zum Haus']),
 C('Ich bin heute ___. (doma)',['zu Hause','nach Hause','bei Hause']), C('Ich gehe ___ Arzt.',['zum','beim','vom']), C('Ich war gestern ___ Arzt.',['beim','zum','nach']),
 C('Sie kommt ___ Schweiz.',['aus der','von der','nach der']), I('Ich wohne ___ Prag.','in'), I('Er geht heute Abend ___ Kino. (do kina)','ins'),
 O('Am Wochenende fahre ich zu meinen Eltern.')
]},

{ level:'A2', id:'zajmena-pady', title:'Osobní zájmena ve 3. a 4. pádě', summary:'mich, mir, dich, dir, ihn, ihm…',
html:`<table><tr><th>1. pád</th><th>4. pád (koho, co)</th><th>3. pád (komu)</th></tr>
<tr><td>ich</td><td>mich</td><td>mir</td></tr><tr><td>du</td><td>dich</td><td>dir</td></tr>
<tr><td>er</td><td>ihn</td><td>ihm</td></tr><tr><td>sie</td><td>sie</td><td>ihr</td></tr><tr><td>es</td><td>es</td><td>ihm</td></tr>
<tr><td>wir</td><td>uns</td><td>uns</td></tr><tr><td>ihr</td><td>euch</td><td>euch</td></tr><tr><td>sie / Sie</td><td>sie / Sie</td><td>ihnen / Ihnen</td></tr></table>
<p>Slovesa se 3. pádem, která se v češtině liší: <b>helfen</b> (pomoct někomu), <b>danken</b>, <b>gefallen</b> (líbit se), <b>gehören</b> (patřit), <b>schmecken</b>, <b>passen</b>, <b>antworten</b>, <b>gratulieren</b>.</p>
<div class="tip">Když jsou ve větě dvě zájmena, jde <b>4. pád před 3. pád</b>: <i>Ich gebe <b>es ihm</b>.</i> Když je jedno podstatné jméno a jedno zájmeno, jde zájmeno dřív: <i>Ich gebe <b>ihm</b> das Buch.</i></div>
<div class="ex"><p><span class="de">Kannst du mir helfen?</span> <em>– Můžeš mi pomoct?</em></p><p><span class="de">Das Kleid gefällt mir.</span> <em>– Ty šaty se mi líbí.</em></p><p><span class="de">Ich liebe dich.</span> <em>– Miluju tě.</em></p></div>`,
exercises:[
 C('Kannst du ___ helfen? (mně)',['mir','mich','ich']), C('Ich sehe ___. (ho)',['ihn','ihm','er']), C('Das gehört ___. (jí)',['ihr','sie','ihm']),
 C('Wir besuchen ___ morgen. (vás – tykání mn. č.)',['euch','ihr','uns']), C('Ich danke ___ sehr. (Vám)',['Ihnen','Sie','ihnen']), C('Der Film hat ___ gefallen. (nám)',['uns','wir','unser']),
 C('Ich gebe ___. (to jemu)',['es ihm','ihm es','ihn es']), I('Ich rufe ___ später an. (tě)','dich'), I('Wie geht es ___? (tobě)','dir'),
 O('Ich schenke ihr eine Blume.')
]},
{ level:'A2', id:'predlozky-pady', title:'Předložky se 3. a se 4. pádem', summary:'aus, bei, mit, nach, seit, von, zu × durch, für, gegen, ohne, um.',
html:`<table><tr><th>vždy 3. pád (Dativ)</th><th>vždy 4. pád (Akkusativ)</th></tr>
<tr><td><b>aus</b> – z<br><b>bei</b> – u, při<br><b>mit</b> – s<br><b>nach</b> – po, do (zemí)<br><b>seit</b> – od (doby), už<br><b>von</b> – od, z<br><b>zu</b> – k, do<br><b>gegenüber</b> – naproti</td>
<td><b>durch</b> – skrz, přes<br><b>für</b> – pro<br><b>gegen</b> – proti, kolem (času)<br><b>ohne</b> – bez<br><b>um</b> – kolem, v (hodin)<br><b>bis</b> – do</td></tr></table>
<div class="tip">Pomůcka: řadu <b>aus, bei, mit, nach, seit, von, zu</b> si zopakuj párkrát nahlas jako říkanku, to je dativ. Akuzativ je <b>„dogfu“</b>: durch, ohne, gegen, für, um.</div>
<p>Stažené tvary: <b>zum</b> = zu dem, <b>zur</b> = zu der, <b>beim</b> = bei dem, <b>vom</b> = von dem, <b>fürs</b> = für das, <b>ums</b> = um das.</p>
<div class="ex"><p><span class="de">Ich fahre mit dem Bus zur Arbeit.</span> <em>– Jezdím do práce autobusem.</em></p><p><span class="de">Das Geschenk ist für dich.</span> <em>– Ten dárek je pro tebe.</em></p><p><span class="de">Seit einem Jahr lerne ich Deutsch.</span> <em>– Učím se německy už rok.</em></p></div>`,
exercises:[
 C('Ich fahre mit ___ Zug.',['dem','den','der']), C('Das ist für ___ Mutter.',['meine','meiner','meinem']), C('Er geht ohne ___ Jacke raus.',['seine','seiner','seinem']),
 C('Ich wohne seit ___ Jahren in Wien.',['zwei','zweien','zweiten']), C('Wir laufen durch ___ Park.',['den','dem','des']), C('Sie kommt gerade aus ___ Büro.',['dem','das','den']),
 C('Ich gehe ___ Bäcker. (k pekaři)',['zum','zur','beim']), I('Ich trinke Kaffee ___ Zucker. (bez)','ohne'), I('Er arbeitet ___ Siemens. (u firmy)','bei'),
 O('Nach dem Essen gehen wir spazieren.')
]},
{ level:'A2', id:'man-jemand', title:'man, jemand, niemand, etwas, nichts, alle', summary:'Neurčitá zájmena a „man“ místo českého „se“.',
html:`<h3>man – obecný podmět</h3><p>Česká věta „Tady se nekouří“ je německy <b>Hier raucht man nicht.</b> <b>man</b> má vždy sloveso ve 3. os. j. č.</p>
<div class="ex"><p><span class="de">Wie sagt man das auf Deutsch?</span> <em>– Jak se to řekne německy?</em></p><p><span class="de">In Österreich isst man viel Schnitzel.</span> <em>– V Rakousku se jí hodně řízků.</em></p></div>
<h3>Další neurčitá zájmena</h3>
<table><tr><th>německy</th><th>česky</th><th>příklad</th></tr>
<tr><td><b>jemand</b></td><td>někdo</td><td>Hat jemand meinen Schlüssel gesehen?</td></tr>
<tr><td><b>niemand</b></td><td>nikdo</td><td>Niemand war zu Hause.</td></tr>
<tr><td><b>etwas</b> (hovorově was)</td><td>něco</td><td>Möchtest du etwas trinken?</td></tr>
<tr><td><b>nichts</b></td><td>nic</td><td>Ich habe nichts gehört.</td></tr>
<tr><td><b>alle</b></td><td>všichni</td><td>Alle sind da.</td></tr>
<tr><td><b>alles</b></td><td>všechno</td><td>Alles ist gut.</td></tr>
<tr><td><b>viele / wenige</b></td><td>mnozí / málokdo</td><td>Viele kommen mit dem Auto.</td></tr>
<tr><td><b>irgendwo / nirgendwo</b></td><td>někde / nikde</td><td>Ich finde mein Handy nirgendwo.</td></tr>
<tr><td><b>immer / nie</b></td><td>vždy / nikdy</td><td>Er kommt nie pünktlich.</td></tr></table>
<div class="tip">V němčině je ve větě <b>jen jeden zápor</b>: „Nikdo nic neřekl“ = <i>Niemand hat etwas gesagt.</i> (ne „niemand hat nichts…“).</div>`,
exercises:[
 C('Hier ___ man nicht parken.',['darf','dürfen','darfst']), C('Wie schreibt ___ das?',['man','mann','men']), C('Ist ___ zu Hause? (někdo)',['jemand','niemand','man']),
 C('Ich habe ___ verstanden. (nic)',['nichts','niemand','nie']), C('Nikdo nic neviděl.',['Niemand hat etwas gesehen.','Niemand hat nichts gesehen.','Jemand hat nichts gesehen.']),
 C('___ ist in Ordnung. (všechno)',['Alles','Alle','All']), I('Möchtest du ___ essen? (něco)','etwas'), I('Er ist ___ pünktlich. (nikdy)','nie'),
 O('In Deutschland trinkt man viel Bier.')
]},
{ level:'A2', id:'legen-liegen', title:'liegen × legen, stehen × stellen, hängen', summary:'Kde něco je (3. pád) × kam to dáváme (4. pád).',
html:`<table><tr><th>stav – Wo? + 3. pád<br>(nepravidelná)</th><th>děj – Wohin? + 4. pád<br>(pravidelná)</th></tr>
<tr><td><b>liegen</b> – ležet<br>Das Buch liegt auf dem Tisch.<br><i>lag – hat gelegen</i></td><td><b>legen</b> – položit<br>Ich lege das Buch auf den Tisch.<br><i>legte – hat gelegt</i></td></tr>
<tr><td><b>stehen</b> – stát<br>Die Vase steht auf dem Regal.<br><i>stand – hat gestanden</i></td><td><b>stellen</b> – postavit<br>Ich stelle die Vase auf das Regal.<br><i>stellte – hat gestellt</i></td></tr>
<tr><td><b>sitzen</b> – sedět<br>Die Katze sitzt auf dem Sofa.<br><i>saß – hat gesessen</i></td><td><b>setzen (sich)</b> – posadit (se)<br>Ich setze mich auf das Sofa.<br><i>setzte – hat gesetzt</i></td></tr>
<tr><td><b>hängen</b> – viset<br>Das Bild hängt an der Wand.<br><i>hing – hat gehangen</i></td><td><b>hängen</b> – pověsit<br>Ich hänge das Bild an die Wand.<br><i>hängte – hat gehängt</i></td></tr></table>
<div class="tip">Ležící věci (talíř, kniha, telefon) <b>liegen</b>, stojící věci (láhev, skříň, sklenice) <b>stehen</b>. Hlavně si pamatuj: stav = 3. pád, pohyb = 4. pád.</div>`,
exercises:[
 C('Das Handy ___ auf dem Tisch.',['liegt','legt','stellt']), C('Ich ___ das Handy auf den Tisch.',['lege','liege','lag']), C('Die Flasche ___ im Kühlschrank.',['steht','stellt','legt']),
 C('Er ___ die Flasche in den Kühlschrank.',['stellt','steht','sitzt']), C('Das Bild hängt an ___ Wand.',['der','die','den']), C('Ich hänge das Bild an ___ Wand.',['die','der','dem']),
 C('Setz dich auf ___ Stuhl!',['den','dem','der']), I('Wo ___ meine Brille? (ležet)','liegt'), I('Wir haben lange im Café ___. (sitzen, perfektum)','gesessen'),
 O('Ich lege den Schlüssel in die Schublade.')
]},
{ level:'A2', id:'dieser-welcher', title:'dieser, jeder, welcher, alle', summary:'Ukazovací a tázací zájmena se skloňují jako der, die, das.',
html:`<p><b>dieser</b> (tento), <b>jeder</b> (každý), <b>welcher</b> (který), <b>mancher</b> (leckterý) a <b>alle</b> (všichni) mají stejné koncovky jako určitý člen.</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné</th></tr>
<tr><td>1. pád</td><td>dies<b>er</b></td><td>dies<b>e</b></td><td>dies<b>es</b></td><td>dies<b>e</b></td></tr>
<tr><td>4. pád</td><td>dies<b>en</b></td><td>dies<b>e</b></td><td>dies<b>es</b></td><td>dies<b>e</b></td></tr>
<tr><td>3. pád</td><td>dies<b>em</b></td><td>dies<b>er</b></td><td>dies<b>em</b></td><td>dies<b>en</b></td></tr></table>
<div class="tip"><b>jeder</b> se používá jen v jednotném čísle: jeder Tag, jede Woche, jedes Jahr. Pro množné číslo je <b>alle</b>: alle Tage.</div>
<div class="ex"><p><span class="de">Welcher Bus fährt zum Bahnhof? – Dieser hier.</span> <em>– Který autobus jede na nádraží? – Tenhle.</em></p><p><span class="de">Ich gehe jeden Tag joggen.</span> <em>– Každý den chodím běhat.</em></p></div>`,
exercises:[
 C('___ Jacke gefällt dir? (která)',['Welche','Welcher','Welches']), C('Ich nehme ___ Pullover. (tento, 4. pád)',['diesen','dieser','diesem']), C('Ich lerne ___ Tag Deutsch.',['jeden','jeder','jedem']),
 C('Mit ___ Zug fährst du?',['welchem','welchen','welcher']), C('___ Jahr fahren wir nach Italien.',['Jedes','Jeder','Jeden']), C('In ___ Haus wohnt mein Onkel. (tento)',['diesem','diesen','dieses']),
 I('___ Kinder spielen draußen. (všechny)','Alle'), I('___ Buch liest du gerade? (které)','Welches'), O('Diese Schuhe sind zu teuer.')
]}
);
