LF.grammar.push(
{ level:'B2', id:'konjunktiv1', title:'Konjunktiv I – nepřímá řeč', summary:'Er sagt, er sei krank. Typické pro zprávy a noviny.',
html:`<p>Konjunktiv I se používá hlavně v <b>nepřímé řeči</b> ve zpravodajství a formálních textech. Mluvčí jím dává najevo, že jen <b>reprodukuje</b> cizí slova.</p>
<h3>Tvoření: kmen infinitivu + koncovky -e, -est, -e, -en, -et, -en</h3>
<table><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>kommen</th></tr>
<tr><td>ich</td><td>sei</td><td>(hätte)</td><td>könne</td><td>(käme)</td></tr><tr><td>du</td><td>sei(e)st</td><td>habest</td><td>könnest</td><td>kommest</td></tr>
<tr><td>er/sie/es</td><td><b>sei</b></td><td><b>habe</b></td><td><b>könne</b></td><td><b>komme</b></td></tr><tr><td>wir</td><td>seien</td><td>(hätten)</td><td>(könnten)</td><td>(kämen)</td></tr>
<tr><td>sie/Sie</td><td>seien</td><td>(hätten)</td><td>(könnten)</td><td>(kämen)</td></tr></table>
<div class="tip">Když se tvar Konjunktivu I shoduje s oznamovacím způsobem (ich habe, wir haben), použije se <b>Konjunktiv II</b> (ich hätte, wir hätten). V praxi se nejčastěji setkáte se 3. osobou j. č.</div>
<h3>Časy v nepřímé řeči</h3>
<table><tr><th>přímá řeč</th><th>nepřímá řeč</th></tr>
<tr><td>„Ich bin müde.“</td><td>Er sagt, er <b>sei</b> müde.</td></tr>
<tr><td>„Ich habe gearbeitet.“ / „Ich arbeitete.“</td><td>Er sagt, er <b>habe</b> gearbeitet.</td></tr>
<tr><td>„Ich bin gekommen.“</td><td>Er sagt, er <b>sei</b> gekommen.</td></tr>
<tr><td>„Ich werde kommen.“</td><td>Er sagt, er <b>werde</b> kommen.</td></tr></table>
<div class="ex"><p><span class="de">Der Minister erklärte, die Lage sei unter Kontrolle.</span> <em>– Ministr prohlásil, že situace je pod kontrolou.</em></p><p><span class="de">Die Polizei teilte mit, der Täter habe das Land verlassen.</span> <em>– Policie oznámila, že pachatel opustil zemi.</em></p></div>`,
exercises:[
 C('Er sagt, er ___ keine Zeit.',['habe','hat','hätte']), C('Sie behauptet, sie ___ krank.',['sei','ist','wäre']),
 C('Der Sprecher sagte, das Problem ___ gelöst worden.',['sei','habe','ist']), C('Er meint, er ___ morgen kommen.',['werde','wird','würde']),
 C('Sie sagten, sie ___ keine Lust. (wir/sie – shoda s indikativem)',['hätten','haben','habe']), I('„Ich kann nicht schwimmen.“ → Er sagt, er ___ nicht schwimmen.','könne'),
 I('„Ich bin in Rom gewesen.“ → Sie erzählt, sie ___ in Rom gewesen.','sei'), I('„Ich habe das Geld gefunden.“ → Er sagt, er ___ das Geld gefunden.','habe'),
 O('Der Präsident erklärte, er sei mit dem Ergebnis zufrieden.')
]},
{ level:'B2', id:'pasiv-pokrocily', title:'Pasivum: stavové a náhradní tvary', summary:'Zustandspassiv, Passiv s modály, sich lassen, -bar.',
html:`<h3>Dějové × stavové pasivum</h3>
<table><tr><th>Vorgangspassiv (děj)</th><th>Zustandspassiv (výsledný stav)</th></tr>
<tr><td>Die Tür <b>wird</b> geöffnet. <em>– Dveře se otevírají.</em></td><td>Die Tür <b>ist</b> geöffnet. <em>– Dveře jsou otevřené.</em></td></tr>
<tr><td>Das Geschäft <b>wurde</b> geschlossen.</td><td>Das Geschäft <b>war</b> geschlossen.</td></tr></table>
<h3>Pasivum s modálním slovesem v minulosti</h3>
<div class="ex"><p><span class="de">Das Problem hat gelöst werden müssen.</span> <em>– Problém musel být vyřešen. (perfektum – formální)</em></p><p><span class="de">Das Problem musste gelöst werden.</span> <em>– Problém musel být vyřešen. (préteritum – běžnější)</em></p></div>
<h3>Náhradní tvary pasiva</h3>
<table><tr><th>konstrukce</th><th>příklad</th><th>význam</th></tr>
<tr><td>sich lassen + inf.</td><td>Das Fenster <b>lässt sich</b> nicht öffnen.</td><td>Okno nejde otevřít.</td></tr>
<tr><td>sein + zu + inf.</td><td>Die Aufgabe <b>ist</b> leicht <b>zu lösen</b>.</td><td>Úloha se dá snadno vyřešit.</td></tr>
<tr><td>-bar / -lich</td><td>Das ist <b>machbar</b>. Das ist <b>unverständlich</b>.</td><td>To je proveditelné. To je nesrozumitelné.</td></tr>
<tr><td>man</td><td><b>Man</b> spricht hier Deutsch.</td><td>Mluví se tu německy.</td></tr>
<tr><td>bekommen + PII</td><td>Ich <b>bekam</b> das Paket <b>geschickt</b>.</td><td>Byl mi poslán balík.</td></tr></table>
<div class="tip"><b>sein + zu</b> může znamenat i nutnost: <i>Die Gebühr ist bis Freitag zu bezahlen.</i> – Poplatek musí být zaplacen do pátku.</div>`,
exercises:[
 C('Das Restaurant ___ schon seit Montag geschlossen. (stav)',['ist','wird','wurde']), C('Die Rechnung ___ bis Ende des Monats zu bezahlen.',['ist','wird','hat']),
 C('Dieses Problem lässt ___ leicht lösen.',['sich','es','man']), C('Das Formular muss heute ausgefüllt ___.',['werden','worden','sein']),
 C('Das Wasser ist nicht ___. (nelze pít)',['trinkbar','trinklich','getrunken']), I('Die Tür lässt sich nicht öffnen. = Die Tür kann nicht geöffnet ___.','werden'),
 I('Der Text ist leicht ___ verstehen.','zu'), O('Die Brücke musste gesperrt werden.'), C('Das Haus ___ 1980 renoviert worden.',['ist','wurde','hat'])
]},
{ level:'B2', id:'konjunktiv2-minuly', title:'Konjunktiv II minulý', summary:'Wenn ich das gewusst hätte… – nereálná minulost.',
html:`<p>Pro nereálné děje v <b>minulosti</b> (co se mohlo stát, ale nestalo) se používá <b>hätte / wäre + Partizip II</b>.</p>
<div class="ex"><p><span class="de">Wenn ich das gewusst hätte, wäre ich früher gekommen.</span> <em>– Kdybych to býval věděl, byl bych přišel dřív.</em></p><p><span class="de">Ich hätte gern studiert.</span> <em>– Rád bych byl studoval.</em></p><p><span class="de">Fast wäre ich gestürzt.</span> <em>– Málem jsem upadl.</em></p></div>
<h3>S modálními slovesy</h3><p><b>hätte + infinitiv + modální sloveso v infinitivu</b> (dvojitý infinitiv):</p>
<div class="ex"><p><span class="de">Du hättest mich anrufen sollen.</span> <em>– Měl jsi mi zavolat.</em></p><p><span class="de">Wir hätten früher losfahren müssen.</span> <em>– Měli jsme vyjet dřív.</em></p></div>
<div class="tip">Ve vedlejší větě stojí <b>hätte</b> před dvojitým infinitivem: <i>…, weil ich ihn <b>hätte</b> fragen sollen.</i></div>
<h3>Podmínka bez wenn</h3><p>Sloveso se dá na začátek: <i><b>Hätte</b> ich mehr Zeit gehabt, hätte ich dir geholfen.</i></p>
<h3>als ob / als wenn</h3><p><i>Er tut so, als ob er nichts gehört <b>hätte</b>.</i> – Dělá, jako by nic neslyšel.</p>`,
exercises:[
 C('Wenn ich Zeit gehabt ___, hätte ich dich besucht.',['hätte','wäre','würde']), C('Wenn du gekommen ___, hättest du ihn getroffen.',['wärst','hättest','würdest']),
 C('Ich ___ fast den Zug verpasst.',['hätte','wäre','würde']), C('Du hättest mir das sagen ___.',['sollen','gesollt','sollten']),
 C('Er tut so, als ob er krank ___.',['wäre','ist','sei gewesen']), I('Wenn ich das gewusst ___, hätte ich nichts gesagt.','hätte'),
 I('Wir ___ früher losfahren müssen.','hätten'), O('Wenn es nicht geregnet hätte, wären wir gewandert.'),
 O('Hätte ich das gewusst, wäre ich gekommen.')
]},
{ level:'B2', id:'dvojite-spojky', title:'Dvojité spojky a spojovací výrazy', summary:'sowohl…als auch, weder…noch, je…desto, zwar…aber.',
html:`<table><tr><th>spojka</th><th>význam</th><th>příklad</th></tr>
<tr><td><b>sowohl … als auch</b></td><td>jak … tak i</td><td>Sie spricht sowohl Englisch als auch Spanisch.</td></tr>
<tr><td><b>weder … noch</b></td><td>ani … ani</td><td>Ich habe weder Zeit noch Geld.</td></tr>
<tr><td><b>entweder … oder</b></td><td>buď … nebo</td><td>Entweder kommst du mit, oder du bleibst hier.</td></tr>
<tr><td><b>nicht nur … sondern auch</b></td><td>nejen … ale i</td><td>Er ist nicht nur klug, sondern auch witzig.</td></tr>
<tr><td><b>zwar … aber</b></td><td>sice … ale</td><td>Das Hotel ist zwar teuer, aber sehr schön.</td></tr>
<tr><td><b>je … desto / umso</b></td><td>čím … tím</td><td>Je mehr ich lerne, desto besser verstehe ich.</td></tr>
<tr><td><b>einerseits … andererseits</b></td><td>na jedné straně … na druhé</td><td>Einerseits will ich reisen, andererseits fehlt mir das Geld.</td></tr></table>
<div class="warn"><b>je … desto</b>: v části s <b>je</b> je sloveso na konci (vedlejší věta), po <b>desto</b> + 2. stupeň následuje hned sloveso: <i>Je älter er <b>wird</b>, desto ruhiger <b>wird</b> er.</i></div>
<h3>Další spojovací výrazy (konektory)</h3><p>Příslovce zaujímají 1. místo, sloveso následuje hned za nimi: <b>deshalb, deswegen, darum</b> (proto), <b>trotzdem</b> (přesto), <b>außerdem</b> (kromě toho), <b>sonst</b> (jinak), <b>dennoch</b> (nicméně), <b>folglich</b> (tudíž).</p>
<div class="ex"><p><span class="de">Es regnet, trotzdem gehen wir spazieren.</span> <em>– Prší, přesto jdeme na procházku.</em></p><p><span class="de">Ich war krank, deshalb bin ich zu Hause geblieben.</span> <em>– Byl jsem nemocný, proto jsem zůstal doma.</em></p></div>
<p>Vedlejší věty: <b>obwohl</b> (přestože), <b>sodass</b> (takže), <b>indem</b> (tím, že), <b>falls</b> (pokud), <b>solange</b> (dokud), <b>sobald</b> (jakmile).</p>`,
exercises:[
 C('Ich trinke ___ Kaffee noch Tee.',['weder','sowohl','entweder']), C('Er spielt sowohl Klavier ___ Gitarre.',['als auch','noch','oder']),
 C('Je länger ich warte, ___ nervöser werde ich.',['desto','als','so']), C('Das Auto ist zwar alt, ___ es fährt gut.',['aber','sondern','doch noch']),
 C('Es war kalt, ___ sind wir schwimmen gegangen.',['trotzdem','obwohl','deshalb']), C('___ es kalt war, sind wir schwimmen gegangen.',['Obwohl','Trotzdem','Deshalb']),
 C('Er lernt Deutsch, ___ er Bücher liest.',['indem','sodass','damit']), O('Je mehr ich übe, desto besser spreche ich.'),
 O('Ich habe weder Zeit noch Lust.'), I('Sie ist nicht nur intelligent, ___ auch sehr nett.','sondern')
]},
{ level:'B2', id:'participia', title:'Participiální konstrukce', summary:'das schlafende Kind, das gekaufte Auto, rozvitý přívlastek.',
html:`<h3>Partizip I (příčestí přítomné) = infinitiv + d</h3><p>Vyjadřuje <b>současný, probíhající děj v činném rodě</b>: <i>das schlafen<b>d</b>e Kind</i> – spící dítě, <i>die steigen<b>d</b>en Preise</i> – rostoucí ceny.</p>
<h3>Partizip II jako přídavné jméno</h3><p>Vyjadřuje <b>ukončený děj, často trpný</b>: <i>das gekochte Ei</i> – uvařené vejce, <i>die gestohlene Tasche</i> – ukradená taška.</p>
<p>Obě příčestí se skloňují jako přídavná jména.</p>
<h3>Rozvitý přívlastek (erweitertes Partizipialattribut)</h3>
<p>Typické pro odborné a novinové texty: mezi členem a podstatným jménem stojí celá „vtěsnaná“ vedlejší věta.</p>
<div class="ex"><p><span class="de">der seit Jahren in Berlin lebende Künstler</span> <em>= der Künstler, der seit Jahren in Berlin lebt</em></p><p><span class="de">das im letzten Jahr renovierte Gebäude</span> <em>= das Gebäude, das im letzten Jahr renoviert wurde</em></p><p><span class="de">die vom Ministerium geplanten Reformen</span> <em>= die Reformen, die vom Ministerium geplant werden</em></p></div>
<div class="tip">Při čtení: najdi člen, pak skoč na podstatné jméno, a teprve potom čti, co je mezi nimi – překládej jako vztažnou větu.</div>
<h3>Gerundivum: zu + Partizip I</h3><p>Vyjadřuje nutnost nebo možnost (trpně): <i>die <b>zu lösenden</b> Probleme</i> = die Probleme, die gelöst werden müssen.</p>`,
exercises:[
 C('das ___ Kind (které spí)',['schlafende','geschlafene','schlafene']), C('die ___ Tasche (která byla ukradena)',['gestohlene','stehlende','gestohlende']),
 C('Vorsicht vor dem ___ Hund! (který štěká)',['bellenden','gebellten','bellende']), C('die stark ___ Preise (rostou)',['steigenden','gestiegenden','steigende']),
 I('das ___ Ei (vařit – uvařené)','gekochte'), C('der seit Jahren hier ___ Arzt',['arbeitende','gearbeitete','arbeitenden']),
 C('„das im Jahr 1900 gebaute Haus“ znamená:',['das Haus, das 1900 gebaut wurde','das Haus, das 1900 baute','das Haus, das 1900 gebaut wird']),
 C('„die zu erledigenden Aufgaben“ znamená:',['úkoly, které je třeba vyřídit','vyřízené úkoly','úkoly, které vyřizují']),
 O('Das ist ein gut bezahlter Job.')
]},
{ level:'B2', id:'futur', title:'Futur I a II', summary:'Budoucnost a domněnky: Er wird krank sein.',
html:`<h3>Futur I: werden + infinitiv</h3><p>Pro budoucnost se v němčině často stačí přítomný čas s časovým údajem: <i>Morgen fahre ich nach Wien.</i> Futur I se používá pro:</p>
<ul><li><b>předpovědi a sliby</b>: <i>Es wird morgen regnen. Ich werde dir helfen.</i></li><li><b>domněnky o přítomnosti</b> (často s wohl, sicher, wahrscheinlich): <i>Er wird wohl krank sein.</i> – Asi je nemocný.</li><li><b>důrazné příkazy</b>: <i>Du wirst jetzt sofort ins Bett gehen!</i></li></ul>
<h3>Futur II: werden + Partizip II + haben/sein</h3>
<ul><li><b>děj ukončený v budoucnosti</b>: <i>Bis Freitag werde ich das Projekt abgeschlossen haben.</i> – Do pátku budu mít projekt hotový.</li><li><b>domněnka o minulosti</b>: <i>Er wird den Zug verpasst haben.</i> – Asi zmeškal vlak.</li></ul>
<table><tr><th>Futur I</th><td>ich werde machen</td><td>du wirst machen</td><td>er wird machen</td></tr>
<tr><th>Futur II</th><td>ich werde gemacht haben</td><td>du wirst gegangen sein</td><td>er wird gewesen sein</td></tr></table>
<div class="tip">Ve vedlejší větě je <b>werden</b> na konci: <i>Ich glaube, dass er bald kommen <b>wird</b>.</i></div>`,
exercises:[
 C('Morgen ___ es schneien.',['wird','werde','würde']), C('Er ist nicht da. Er wird wohl krank ___.',['sein','gewesen','werden']),
 C('Bis morgen werde ich den Bericht ___ haben.',['geschrieben','schreiben','geschriebt']), C('Sie wird den Bus verpasst ___.',['haben','sein','werden']),
 C('Bis 2030 werden wir nach Kanada ___ sein.',['gezogen','ziehen','gezogt']), I('Ich ___ dir morgen helfen. (Futur I)','werde'),
 I('Ihr ___ das schon schaffen!','werdet'), O('Ich glaube, dass er bald kommen wird.')
]},
{ level:'B2', id:'nominalni-styl', title:'Nominální styl a funkční slovesná spojení', summary:'zur Verfügung stellen, in Frage kommen, die Durchführung.',
html:`<p>Formální a odborná němčina dává přednost <b>podstatným jménům</b> před slovesy. Je to typické pro úřední dopisy, zprávy a akademické texty.</p>
<table><tr><th>verbální styl</th><th>nominální styl</th></tr>
<tr><td>Wenn man das Projekt durchführt, …</td><td>Bei der Durchführung des Projekts …</td></tr>
<tr><td>Weil es stark regnete, …</td><td>Wegen des starken Regens …</td></tr>
<tr><td>Nachdem er angekommen war, …</td><td>Nach seiner Ankunft …</td></tr>
<tr><td>Obwohl sie krank war, …</td><td>Trotz ihrer Krankheit …</td></tr>
<tr><td>Um Geld zu sparen, …</td><td>Zum Sparen von Geld … / Zur Einsparung …</td></tr></table>
<h3>Funkční slovesná spojení (Funktionsverbgefüge)</h3>
<table><tr><th>spojení</th><th>= sloveso</th><th>česky</th></tr>
<tr><td>eine Entscheidung treffen</td><td>entscheiden</td><td>učinit rozhodnutí</td></tr><tr><td>in Frage kommen</td><td>möglich sein</td><td>připadat v úvahu</td></tr>
<tr><td>zur Verfügung stellen</td><td>bereitstellen</td><td>dát k dispozici</td></tr><tr><td>Kritik üben an</td><td>kritisieren</td><td>kritizovat</td></tr>
<tr><td>in Kraft treten</td><td>gültig werden</td><td>vstoupit v platnost</td></tr><tr><td>zum Ausdruck bringen</td><td>ausdrücken</td><td>vyjádřit</td></tr>
<tr><td>Bescheid geben / sagen</td><td>informieren</td><td>dát vědět</td></tr><tr><td>in Anspruch nehmen</td><td>nutzen</td><td>využít</td></tr>
<tr><td>Rücksicht nehmen auf</td><td>berücksichtigen</td><td>brát ohled na</td></tr><tr><td>eine Rolle spielen</td><td>wichtig sein</td><td>hrát roli</td></tr></table>`,
exercises:[
 C('Das Gesetz tritt nächsten Monat in ___.',['Kraft','Gültigkeit','Macht']), C('Wir müssen eine Entscheidung ___.',['treffen','machen','tun']),
 C('Diese Lösung kommt nicht in ___.',['Frage','Betracht nehmen','Rede']), C('Die Firma stellt uns einen Raum zur ___.',['Verfügung','Benutzung','Hilfe']),
 C('Bitte geben Sie mir bis Freitag ___.',['Bescheid','Auskunft geben','Meldung']), C('Geld spielt keine ___.',['Rolle','Bedeutung','Sache']),
 C('Nach seiner ___ rief er uns an. (ankommen)',['Ankunft','Ankommung','Ankommen']), C('Bei der ___ des Projekts gab es Probleme. (durchführen)',['Durchführung','Durchführen','Durchfuhr']),
 I('Die Opposition übt scharfe ___ an der Regierung.','Kritik'), I('Trotz ___ Krankheit ging sie zur Arbeit. (její)','ihrer')
]},
{ level:'B2', id:'subjektivni-modalni', title:'Modální slovesa v subjektivním významu', summary:'Er soll reich sein. Sie muss krank sein. Das dürfte stimmen.',
html:`<p>Modální slovesa mohou vyjadřovat i <b>míru jistoty</b> mluvčího nebo převzatou informaci.</p>
<table><tr><th>sloveso</th><th>význam</th><th>příklad</th><th>česky</th></tr>
<tr><td><b>muss</b></td><td>téměř jisté (90 %)</td><td>Er muss zu Hause sein, das Licht brennt.</td><td>Určitě je doma.</td></tr>
<tr><td><b>dürfte</b></td><td>pravděpodobné (75 %)</td><td>Das dürfte stimmen.</td><td>To bude asi pravda.</td></tr>
<tr><td><b>kann / könnte</b></td><td>možné (50 % / méně)</td><td>Sie könnte im Büro sein.</td><td>Možná je v kanceláři.</td></tr>
<tr><td><b>kann nicht</b></td><td>vyloučené</td><td>Das kann nicht sein!</td><td>To není možné!</td></tr>
<tr><td><b>soll</b></td><td>údajně (říkají ostatní)</td><td>Er soll sehr reich sein.</td><td>Prý je velmi bohatý.</td></tr>
<tr><td><b>will</b></td><td>tvrdí o sobě</td><td>Sie will ihn nie gesehen haben.</td><td>Tvrdí, že ho nikdy neviděla.</td></tr></table>
<h3>V minulosti: modální sloveso + Partizip II + haben/sein</h3>
<div class="ex"><p><span class="de">Er muss den Schlüssel vergessen haben.</span> <em>– Musel zapomenout klíč (určitě zapomněl).</em></p><p><span class="de">Der Täter soll ins Ausland geflohen sein.</span> <em>– Pachatel prý uprchl do zahraničí.</em></p><p><span class="de">Sie kann das nicht gewusst haben.</span> <em>– To nemohla vědět.</em></p></div>`,
exercises:[
 C('Man sagt, er ist Millionär. = Er ___ Millionär sein.',['soll','will','muss']), C('Er behauptet, er war gestern zu Hause. = Er ___ gestern zu Hause gewesen sein.',['will','soll','darf']),
 C('Das Licht brennt – sie ___ zu Hause sein. (jsem si jistý)',['muss','soll','will']), C('Das ___ nicht stimmen! (vyloučené)',['kann','darf','soll']),
 C('Es ist 22 Uhr. Die Kinder ___ schon schlafen. (asi)',['dürften','dürfen','sollen']), C('Er muss den Bus verpasst ___.',['haben','sein','hat']),
 C('Der Dieb soll durch das Fenster geklettert ___.',['sein','haben','werden']), O('Der Politiker soll gelogen haben.')
]}
);
