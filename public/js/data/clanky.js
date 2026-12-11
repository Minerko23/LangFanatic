/* Články pro lidi, kteří hledají, jak a kde se učit němčinu (vyhledávače).
   A({ id, title, h1, desc, lead, html }) – html je obyčejné HTML, odkazy vedou na stránky webu. */
(() => {
  const list = (window.LF = window.LF || {}).articles = [];
  const A = o => list.push(o);
  const cta = `<div class="art-cta"><a class="btn primary" href="/test-urovne">Zjistit svoji úroveň</a><a class="btn" href="/gramatika">Začít s gramatikou</a></div>`;

  A({
    id: 'aplikace-na-nemcinu',
    title: 'Aplikace a weby na učení němčiny: co opravdu funguje',
    desc: 'Srovnání, jak se učit němčinu přes aplikace a weby: Duolingo a podobné aplikace, weby s gramatikou v češtině, videa a doučování. Co se hodí na začátek a co na maturitu nebo práci.',
    lead: 'Aplikací na jazyky je spousta a každá umí něco jiného. Tady je přehled, jak je zkombinovat, aby ses opravdu domluvil(a).',
    html: `
<h2>Aplikace s krátkými lekcemi (Duolingo a podobné)</h2>
<p>Duolingo a podobné aplikace jsou skvělé na každodenní návyk. Lekce trvá pár minut, aplikace tě hlídá sérií dní a slovíčka opakuje. Hodí se hlavně na začátek a na udržení kontaktu s jazykem.</p>
<p>Slabší bývá vysvětlení gramatiky. Naučíš se věty, ale často nevíš, proč je tam zrovna <i>den</i> a ne <i>der</i>. U němčiny, kde jsou pády, členy a slovosled, to brzy začne chybět.</p>
<h2>Weby s gramatikou vysvětlenou česky</h2>
<p>Tady dává smysl <a href="/gramatika">LangFanatic</a>: každé téma je vysvětlené česky, s tabulkou, příklady a hned s cvičením. Je tu přes 17 000 <a href="/slovicka">slovíček podle témat</a> s výslovností, <a href="/situace">dialogy ze života</a> a <a href="/testy">testy jako u maturity</a>. Je to zdarma a jde to v mobilu i v počítači.</p>
<h2>Videa, seriály a podcasty</h2>
<p>Od úrovně A2 pomáhá poslouchat. Krátká videa s titulky, německé seriály nebo podcasty pro studenty. Nejde o to rozumět všemu, ale zvyknout si na rychlost a melodii jazyka.</p>
<h2>Doučování a mluvení</h2>
<p>Žádná aplikace tě nenaučí mluvit tak dobře jako rozhovor s člověkem. Pokud se chystáš do práce v Německu nebo k maturitě, vyplatí se aspoň pár hodin s někým, kdo tě opraví. <a href="/kalendar">První hodina doučování na LangFanatic je zdarma.</a></p>
<h2>Jak to zkombinovat</h2>
<ol><li>Každý den 10 minut slovíčka (aplikace nebo <a href="/cviceni/opakovani">opakování na LangFanatic</a>).</li><li>Dvakrát týdně jedno téma gramatiky s cvičením.</li><li>Jednou týdně něco poslechnout nebo přečíst.</li><li>Jednou za čas si to vyzkoušet v rozhovoru.</li></ol>`
  });

  A({
    id: 'alternativa-k-duolingu',
    title: 'Alternativa k Duolingu pro Čechy: němčina vysvětlená česky',
    desc: 'Hledáš alternativu k Duolingu na němčinu? LangFanatic je zdarma, vysvětluje gramatiku česky, má 17 000+ slovíček s výslovností, hry, testy jako u maturity a doučování.',
    lead: 'Duolingo je fajn na návyk, ale u němčiny lidi často narazí na gramatiku. Pokud chceš rozumět tomu, proč se co říká, zkus to jinak.',
    html: `
<h2>Proč lidi hledají něco jiného</h2>
<ul><li>Chtějí vysvětlení gramatiky v češtině, ne jen opakování vět.</li><li>Potřebují konkrétní cíl: maturitu, zkoušku Goethe nebo práci v Německu.</li><li>Chtějí slovíčka podle témat, která opravdu použijí.</li></ul>
<h2>Co najdeš na LangFanatic</h2>
<ul>
<li><a href="/gramatika">Gramatika A1 až B2</a> česky: členy, pády, perfektum, slovosled, vedlejší věty a další, vždy s tabulkou a cvičením.</li>
<li><a href="/slovicka">Přes 17 000 slovíček</a> v 90 tématech s výslovností a kartičkami.</li>
<li><a href="/situace">Situace ze života</a>: u doktora, na úřadě, v práci, v restauraci.</li>
<li><a href="/hry">Hry</a>: pexeso, der/die/das na čas a slovní fotbal proti počítači, se žebříčkem.</li>
<li><a href="/testy">Didaktické testy</a> s poslechem a vyhodnocením a <a href="/materialy">PDF učebnice</a> ke stažení.</li>
<li>Série dní, XP a <a href="/pokrok">přehled pokroku</a>, takže motivace jako v aplikaci zůstává.</li>
</ul>
<h2>Můžu používat obojí?</h2>
<p>Klidně. Hodně lidí dělá v aplikaci denní lekci a na LangFanatic si dohledá a procvičí gramatiku, kterou v aplikaci nepochopili. Začni <a href="/test-urovne">rozřazovacím testem</a>, za 5 až 10 minut zjistíš, kde začít.</p>`
  });

  A({
    id: 'jak-se-naucit-nemecky',
    title: 'Jak se naučit německy: plán od nuly do B1',
    desc: 'Jak se naučit německy rychle a bez stresu: praktický plán od úplných začátků až po úroveň B1. Co se učit nejdřív, kolik času to zabere a jak si to procvičovat zdarma online.',
    lead: 'Za rok pravidelného učení se dá dostat z nuly na B1, tedy domluvit se v běžných situacích. Rozhoduje pravidelnost víc než talent.',
    html: `
<h2>1. Zjisti, kde jsi</h2>
<p>Pokud jsi němčinu měl(a) ve škole, nezačínej úplně od nuly. <a href="/test-urovne">Rozřazovací test</a> ti za pár minut řekne, jestli jsi na A1, A2, B1 nebo B2.</p>
<h2>2. A1: základy (zhruba 2 až 3 měsíce)</h2>
<p>Výslovnost, čísla, představení se, <a href="/gramatika">časování sloves</a>, členy der, die, das a slovosled. Ke každému tématu se nauč 20 až 30 slovíček, třeba <a href="/slovicka">jídlo, rodina nebo bydlení</a>.</p>
<h2>3. A2: běžný život (3 až 4 měsíce)</h2>
<p>Perfektum, způsobová slovesa, předložky se 3. a 4. pádem. Procvičuj <a href="/situace">situace</a> jako nákup, lékař nebo cesta vlakem.</p>
<h2>4. B1: domluvíš se (4 až 6 měsíců)</h2>
<p>Vedlejší věty, préteritum, přídavná jména se skloňováním. V tuhle chvíli už pomáhá hodně poslouchat a mluvit.</p>
<h2>Kolik času denně?</h2>
<p>Stačí 15 až 30 minut, ale každý den. Pomáhá mít sérii dní, proto ji LangFanatic počítá. Slovíčka si opakuj v <a href="/cviceni/opakovani">opakování</a>, které ti ukáže přesně ta, která zapomínáš.</p>
<h2>Nejčastější chyby</h2>
<ul><li>Učit se slovíčka bez členu. Vždy <i>der Tisch</i>, ne jen <i>Tisch</i>.</li><li>Jen číst a nemluvit. Čti nahlas a používej výslovnost u slovíček.</li><li>Přeskakovat gramatiku. Bez pádů se v němčině daleko nedostaneš.</li></ul>`
  });

  A({
    id: 'nemcina-online-zdarma',
    title: 'Němčina online zdarma: kde se učit a co všechno jde',
    desc: 'Němčina online zdarma pro Čechy: gramatika, slovíčka s výslovností, dialogy, cvičení, hry, testy a PDF pracovní listy. Od A1 do B2, v mobilu i v počítači.',
    lead: 'Na němčinu nepotřebuješ drahý kurz. Online se dá zdarma naučit hodně, když víš, kde a jak.',
    html: `
<h2>Co se dá zdarma naučit online</h2>
<ul>
<li><b>Gramatika</b>: na LangFanatic je 59 témat od A1 do B2, česky a s cvičením. <a href="/gramatika">Přehled gramatiky</a></li>
<li><b>Slovíčka</b>: přes 17 000 slov podle témat, s výslovností a kartičkami. <a href="/slovicka">Slovíčka</a></li>
<li><b>Dialogy</b>: situace ze života, které si můžeš pustit nahlas. <a href="/situace">Situace</a></li>
<li><b>Procvičování</b>: náhodné testy, opakování chyb a <a href="/slovesa">tabulka sloves</a>.</li>
<li><b>Hry</b>: <a href="/hry">pexeso, členy na čas a slovní fotbal</a>.</li>
</ul>
<h2>S účtem zdarma navíc</h2>
<p>Po registraci (zdarma, i přes Google) se ti ukládá pokrok na mobilu i v počítači a máš přístup k <a href="/testy">didaktickým testům</a> a <a href="/materialy">učebnicím a pracovním listům v PDF</a>.</p>
<h2>Kdy se vyplatí zaplatit</h2>
<p>Hlavně za mluvení s člověkem. Na LangFanatic je <a href="/kalendar">první hodina doučování zdarma</a>, další stojí 250 Kč / 10 €.</p>`
  });

  A({
    id: 'nemcina-pro-praci-v-nemecku',
    title: 'Němčina pro práci v Německu a Rakousku',
    desc: 'Jedeš pracovat do Německa nebo Rakouska? Jaká němčina se hodí do práce, na úřad a k doktorovi, a jak se ji rychle naučit online zdarma. Fráze, slovíčka a dialogy česky.',
    lead: 'Do práce v Německu nepotřebuješ dokonalou gramatiku. Potřebuješ rozumět pokynům, domluvit se s kolegy a zvládnout úřady.',
    html: `
<h2>Co se naučit jako první</h2>
<ol><li>Představit se a říct, co umíš a odkud jsi.</li><li>Čísla, čas a dny v týdnu, kvůli směnám.</li><li>Slovíčka z tvého oboru: nářadí, sklad, kuchyně, péče.</li><li>Fráze typu „Können Sie das bitte wiederholen?“ a „Ich habe das nicht verstanden.“</li></ol>
<h2>Situace, které tě čekají</h2>
<p>Na LangFanatic najdeš <a href="/situace">dialogy ze života</a> s českým překladem a výslovností: pohovor, první den v práci, lékař, úřad, banka, hledání bytu. Pusť si je nahlas a opakuj po nich.</p>
<h2>Z vlastní zkušenosti</h2>
<p>Web dělá David, který skoro tři roky pracuje v Německu. Když tam jel poprvé, skoro se nedomluvil. Proto je tu důraz na věci, které v práci opravdu použiješ. <a href="/o-projektu">Víc o projektu</a></p>
<h2>Rychlá cesta</h2>
<p>Udělej si <a href="/test-urovne">rozřazovací test</a>, pak každý den jedno téma slovíček a jednu situaci. Pokud potřebuješ rychle mluvit, <a href="/kalendar">první hodina doučování je zdarma</a>.</p>`
  });

  A({
    id: 'maturita-z-nemciny',
    title: 'Maturita z němčiny: jak se připravit online',
    desc: 'Příprava na maturitu z němčiny online zdarma: didaktické testy s poslechem a čtením, gramatika B1 česky, slovíčka podle témat a pracovní listy v PDF s klíčem.',
    lead: 'Maturita z němčiny je na úrovni B1. Kdo zvládá gramatiku B1, má dost slovíček a je zvyklý na formát testu, nemusí se bát.',
    html: `
<h2>Didaktický test</h2>
<p>Má části na poslech, čtení s porozuměním a jazykové prostředky. Nejlíp se na něj připravíš tak, že si formát vyzkoušíš. Na LangFanatic jsou <a href="/testy">testy ve stylu maturity</a> s časomírou a na konci vidíš, co máš dobře, co špatně a proč.</p>
<h2>Gramatika, která se na maturitě opakuje</h2>
<ul><li>Pády a předložky</li><li>Perfektum a préteritum</li><li>Vedlejší věty a slovosled</li><li>Skloňování přídavných jmen</li><li>Konjunktiv II a pasivum</li></ul>
<p>Všechno najdeš v <a href="/gramatika">gramatice A1 až B2</a> česky a s cvičením.</p>
<h2>Slovíčka k maturitním tématům</h2>
<p>Rodina, bydlení, škola, práce, cestování, zdraví, životní prostředí. <a href="/slovicka">Slovíčka podle témat</a> mají výslovnost i kartičky.</p>
<h2>Ústní část</h2>
<p>Tady nejvíc pomůže mluvit. <a href="/kalendar">První hodina doučování je zdarma</a> a dá se zaměřit přímo na maturitní témata.</p>
<h2>Na tisk</h2>
<p><a href="/materialy">Pracovní listy a učebnice v PDF</a> s klíčem, zdarma po registraci.</p>`
  });

  A({
    id: 'nemcina-pro-zacatecniky',
    title: 'Němčina pro začátečníky online zdarma: kde začít a co dělat první týden',
    desc: 'Němčina pro začátečníky zdarma a online: co se naučit jako první, v jakém pořadí jít na gramatiku a slovíčka a jak to stihnout za 15 minut denně. Česky a od nuly.',
    lead: 'Úplně od nuly? Nejtěžší je první týden. Tady je přesně, co dělat, ať se nezasekneš hned na začátku.',
    html: `
<h2>Nejdřív výslovnost a pár vět, ne tabulky</h2>
<p>Na začátku nemusíš znát všechny pády. Potřebuješ se umět pozdravit, představit a zeptat se, jak se má druhý. Začni situací <a href="/situace/seznameni">Seznámení na party</a>: pusť si dialog nahlas a opakuj po něm. Němčina se čte skoro tak, jak se píše, takže výslovnost chytneš rychle.</p>
<h2>Plán na první týden (15 minut denně)</h2>
<ol>
<li><b>1. den:</b> <a href="/slovicka/pozdravy">pozdravy a fráze</a>, stačí prvních 20.</li>
<li><b>2. den:</b> <a href="/gramatika/sein-zajmena">zájmena a sloveso sein</a> (ich bin, du bist…).</li>
<li><b>3. den:</b> <a href="/gramatika/casovani">časování pravidelných sloves</a>, tedy koncovky -e, -st, -t.</li>
<li><b>4. den:</b> <a href="/gramatika/cleny-rod">členy der, die, das</a> a <a href="/gramatika/jak-poznat-rod">jak poznat rod</a>.</li>
<li><b>5. den:</b> <a href="/gramatika/cisla">čísla</a> a <a href="/slovicka/rodina">rodina</a>.</li>
<li><b>6. den:</b> <a href="/gramatika/w-otazky">otázky</a> (wer, was, wo…) a <a href="/gramatika/slovosled">slovosled</a>.</li>
<li><b>7. den:</b> zopakuj si všechno v <a href="/cviceni">procvičování</a> a zahraj si <a href="/hry">hru</a>.</li>
</ol>
<h2>Nejčastější chyby začátečníků</h2>
<ul>
<li>Učí se slovíčka bez členu. Vždycky se uč <i>der Tisch</i>, ne jen <i>Tisch</i>.</li>
<li>Chtějí všechno naráz. Lepší je 15 minut každý den než dvě hodiny v neděli.</li>
<li>Bojí se mluvit. Dialogy čti nahlas, i když tě nikdo neslyší.</li>
</ul>
<h2>Nevíš, jestli jsi úplný začátečník?</h2>
<p>Udělej si <a href="/test-urovne">rozřazovací test</a>. Za pár minut ukáže, jestli začít na A1, nebo můžeš skočit dál.</p>`
  });

  A({
    id: 'nemcina-pro-samouky',
    title: 'Němčina pro samouky: jak se ji naučit sám a nevzdat to',
    desc: 'Jak se naučit německy sám, bez kurzu a zdarma. Co funguje, co ne, kolik času to zabere a jak si udržet motivaci. Praktické tipy od člověka, který to sám zažil.',
    lead: 'Sám se němčinu naučit jde. Já jsem to tak dělal taky. Jen to chce systém a trochu trpělivosti.',
    html: `
<h2>Co funguje</h2>
<ul>
<li><b>Krátce a každý den.</b> Mozek si pamatuje opakování, ne maratony. Na LangFanatic ti web sám připomene slovíčka, která je potřeba zopakovat.</li>
<li><b>Gramatika až když ji potřebuješ.</b> Nejdřív věty, pak pravidlo, proč to tak je. Každé <a href="/gramatika">téma gramatiky</a> má krátký výklad česky a hned cvičení.</li>
<li><b>Mluvit nahlas.</b> Pusť si <a href="/situace">dialog ze života</a> a opakuj po něm. Zní to hloupě, ale funguje to.</li>
<li><b>Číst a poslouchat věci, které tě baví.</b> Seriál s německými titulky, písničky, YouTube o tom, co tě zajímá.</li>
</ul>
<h2>Co nefunguje</h2>
<ul>
<li>Přepisovat si celé tabulky skloňování do sešitu a nikdy je nepoužít.</li>
<li>Stahovat desátou aplikaci místo toho, abys tu jednu pořádně používal(a).</li>
<li>Čekat, až budeš „připravený(á)“ mluvit. Nikdy nebudeš, tak začni hned.</li>
</ul>
<h2>Kolik to trvá</h2>
<p>Když se učíš zhruba půl hodiny denně, za 3 až 4 měsíce zvládneš A1, za rok se dá dostat na B1. Podrobný plán je v článku <a href="/nemcina/jak-se-naucit-nemecky">Jak se naučit německy: plán od nuly do B1</a>.</p>
<h2>Když se zasekneš</h2>
<p>Zeptej se v <a href="/diskuze">diskuzi</a>, tam ti poradí ostatní, kteří se učí taky. A když si nevíš rady vůbec, je tu <a href="/kalendar">doučování 1 na 1</a>. První hodina je zdarma.</p>`
  });

  A({
    id: 'procvicovani-nemciny',
    title: 'Procvičování němčiny online zdarma: cvičení, testy a hry',
    desc: 'Procvičování němčiny zdarma a online: cvičení ke gramatice, der/die/das, slovesa, didaktické testy A1–B2 a hry se slovíčky. Vyhodnocení hned a česky.',
    lead: 'Výklad si přečteš za pět minut, ale zapamatuješ si ho, až když si ho vyzkoušíš. Tady je, kde a jak procvičovat.',
    html: `
<h2>Cvičení ke gramatice</h2>
<p>Pod každým <a href="/gramatika">tématem gramatiky</a> je deset úloh: výběr z možností, doplňování a skládání vět. Hned vidíš, co je špatně a proč. Témata, ve kterých máš pod 70 %, se ti ukážou k opakování.</p>
<h2>der, die, das a slovesa</h2>
<ul>
<li><a href="/cviceni">Trenažér členů</a>: rychle tipuješ der, die, nebo das a web ti řekne pravidlo, podle kterého se to dá poznat.</li>
<li><a href="/slovesa">Tabulka sloves</a> s préteritem a perfektem a k ní cvičení na nepravidelná slovesa.</li>
</ul>
<h2>Testy jako u maturity</h2>
<p><a href="/testy">Didaktické testy</a> mají poslech, čtení, doplňování a gramatiku, s časomírou a vyhodnocením. Hodí se před písemkou i maturitou.</p>
<h2>Hry, když už tě nic nebaví</h2>
<p><a href="/hry">Pexeso, přesmyčky, slovní fotbal a členy na čas</a>. Pár minut v tramvaji a slovíčka se učí skoro sama.</p>
<h2>Slovíčka s opakováním</h2>
<p>U každého <a href="/slovicka">tématu slovíček</a> jsou kartičky a kvíz. Co nevíš, to se ti vrátí za den, za tři dny a za týden, než si to zapamatuješ.</p>`
  });

  list.forEach(a => { a.html += cta; });
})();
