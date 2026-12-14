/* Časté otázky ke gramatice a delší popisy přehledových stránek.
   Používá je aplikace i scripts/build-pages.mjs (statické HTML + strukturovaná data FAQPage). */
window.LF_FAQ = {
  'cleny-rod': [
    ['Jak poznám, jestli je slovo der, die, nebo das?', 'Rod se většinou neodvodí z češtiny, proto se učí spolu se slovem. Pomáhají koncovky: -ung, -heit, -keit, -schaft a -ion jsou vždy die, -chen a -lein vždy das, -ling a -ismus der.'],
    ['Kdy se používá ein a kdy der?', 'Ein (neurčitý člen) použiješ, když o věci mluvíš poprvé nebo je jedna z mnoha: Ich habe einen Hund. Der (určitý člen) použiješ pro konkrétní, už známou věc: Der Hund heißt Bello.'],
    ['Jaký člen má množné číslo?', 'V množném čísle mají všechna podstatná jména v 1. pádě člen die, bez ohledu na rod: der Tisch → die Tische, das Kind → die Kinder.']
  ],
  'jak-poznat-rod': [
    ['Proč je das Mädchen střední rod, když je to holka?', 'Rozhoduje koncovka, ne význam. Zdrobňující koncovka -chen dělá ze slova vždy střední rod: das Mädchen, das Brötchen, das Häuschen.'],
    ['Které koncovky mají vždy ženský rod?', 'Slova na -ung, -heit, -keit, -schaft, -ion, -tät a -ik jsou ženského rodu: die Zeitung, die Freiheit, die Freundschaft, die Station, die Universität.'],
    ['Má smysl učit se rod zpaměti?', 'Ano. Nejlíp funguje učit se každé podstatné jméno rovnou se členem a množným číslem, třeba der Tisch, die Tische. Na webu má každý člen svou barvu, takže si ho zapamatuješ i očima.']
  ],
  'akuzativ': [
    ['Kdy se v němčině používá akuzativ?', 'Akuzativ odpovídá českému 4. pádu (koho? co?). Používá se pro přímý předmět po většině sloves (haben, sehen, kaufen, brauchen), po es gibt a po předložkách für, durch, gegen, ohne, um.'],
    ['Co se v akuzativu mění?', 'Mění se jen mužský rod: der → den, ein → einen, kein → keinen. Ženský rod, střední rod a množné číslo zůstávají stejné jako v 1. pádě.'],
    ['Proč se po sein nepoužívá akuzativ?', 'Po slovesech sein, werden a heißen stojí 1. pád (nominativ), protože nejde o předmět, ale o to, kdo nebo co podmět je: Das ist der Lehrer. Er wird ein guter Arzt.']
  ],
  'dativ': [
    ['Kdy se používá dativ?', 'Dativ odpovídá českému 3. pádu (komu? čemu?). Používá se pro nepřímý předmět (Ich gebe dem Kind ein Buch), po slovesech helfen, danken, gefallen, gehören a po předložkách aus, bei, mit, nach, seit, von, zu.'],
    ['Jaké jsou členy v dativu?', 'der → dem, die → der, das → dem, množné číslo die → den. Neurčitý člen: einem, einer, einem. V množném čísle se k podstatnému jménu většinou přidává -n: mit den Kindern.'],
    ['Jak si zapamatovat předložky s dativem?', 'Pomáhá říkanka „aus, bei, mit, nach, seit, von, zu“. Po těchto předložkách je vždy dativ: mit dem Bus, nach der Arbeit, zum (= zu dem) Arzt.']
  ],
  'perfektum': [
    ['Kdy se v perfektu používá haben a kdy sein?', 'Sein se používá u sloves pohybu a změny stavu bez předmětu (fahren, gehen, kommen, einschlafen, sterben) a u sein a bleiben. Všechna ostatní slovesa mají haben: Ich habe gegessen, Ich bin gefahren.'],
    ['Jak se tvoří příčestí minulé (Partizip II)?', 'Pravidelná slovesa: ge- + kmen + -t (machen → gemacht). Nepravidelná: ge- + kmen + -en, často se změnou samohlásky (sprechen → gesprochen). Slovesa na -ieren a s neodlučitelnou předponou ge- nemají (studiert, besucht).'],
    ['Jaký je rozdíl mezi perfektem a préteritem?', 'Význam je stejný. Perfektum se používá hlavně v mluvené řeči, préteritum v psaném textu. U sein, haben a modálních sloves se préteritum (war, hatte, konnte) běžně používá i v mluvené řeči.']
  ],
  'prateritum': [
    ['Kdy se používá préteritum?', 'Préteritum je typické pro psané texty: knihy, články, zprávy a vyprávění. V mluvené řeči se místo něj používá perfektum, kromě sein, haben a modálních sloves.'],
    ['Jak se tvoří préteritum pravidelných sloves?', 'Ke kmeni se přidá -te a osobní koncovka: ich machte, du machtest, er machte, wir machten, ihr machtet, sie machten. 1. a 3. osoba jednotného čísla mají stejný tvar.'],
    ['Jak se naučit nepravidelná slovesa?', 'Nepravidelná slovesa mění kmen (gehen → ging, sehen → sah) a je potřeba se je naučit. Nejlíp ve trojici infinitiv, préteritum, perfektum. Pomůže tabulka sloves na webu.']
  ],
  'modalni': [
    ['Která slovesa jsou v němčině modální?', 'Modální slovesa jsou können (moct, umět), müssen (muset), dürfen (smět), sollen (mít povinnost), wollen (chtít) a mögen (mít rád). Patří sem i möchte (chtěl bych).'],
    ['Kam patří infinitiv s modálním slovesem?', 'Modální sloveso stojí na 2. místě a infinitiv druhého slovesa na konci věty: Ich kann heute nicht kommen. Ich muss morgen früh aufstehen.'],
    ['Jaký je rozdíl mezi müssen nicht a dürfen nicht?', 'Müssen nicht znamená „nemuset“ (Du musst nicht kommen = nemusíš přijít). Dürfen nicht znamená „nesmět“ (Du darfst nicht rauchen = nesmíš kouřit). Tady se Češi často pletou.']
  ],
  'slovosled': [
    ['Kde stojí sloveso v německé větě?', 'V oznamovací větě stojí sloveso vždy na 2. místě: Ich lerne heute Deutsch. Heute lerne ich Deutsch. Když větu začneš něčím jiným než podmětem, podmět jde až za sloveso.'],
    ['Jak se tvoří otázka bez tázacího slova?', 'Sloveso se dá na první místo: Kommst du morgen? Hast du Zeit? Odpovídá se ja, nein nebo doch.'],
    ['Co je větná závorka?', 'Když má věta dvě slovesné části, první stojí na 2. místě a druhá na konci: Ich habe gestern einen Film gesehen. Ich will morgen nach Berlin fahren.']
  ],
  'vedlejsi-vety': [
    ['Proč je po weil sloveso na konci?', 'Weil, dass, wenn, ob a další podřadicí spojky uvozují vedlejší větu. Ve vedlejší větě stojí určité sloveso vždy na konci: Ich lerne Deutsch, weil ich in Wien arbeiten will.'],
    ['Jaký je rozdíl mezi weil a denn?', 'Obě znamenají „protože“. Po weil jde sloveso na konec (weil ich müde bin), po denn je normální slovosled se slovesem na 2. místě (denn ich bin müde).'],
    ['Kdy se používá ob a kdy wenn?', 'Ob znamená „jestli“ v nepřímé otázce: Ich weiß nicht, ob er kommt. Wenn znamená „když“ nebo „jestli“ v podmínce: Wenn es regnet, bleibe ich zu Hause.']
  ],
  'wechsel': [
    ['Které předložky mají 3. i 4. pád?', 'Jsou to in, an, auf, über, unter, vor, hinter, neben a zwischen. Pád záleží na tom, jestli jde o místo, nebo o směr.'],
    ['Jak poznám, jestli použít dativ, nebo akuzativ?', 'Na otázku wo? (kde) se odpovídá dativem: Das Buch liegt auf dem Tisch. Na otázku wohin? (kam) akuzativem: Ich lege das Buch auf den Tisch.'],
    ['Proč je im Kino, ale ins Kino?', 'Im = in dem (dativ, kde: Ich bin im Kino). Ins = in das (akuzativ, kam: Ich gehe ins Kino). Je to stejné pravidlo kde/kam, jen ve stažené podobě.']
  ],
  'adj-sklonovani': [
    ['Proč mají přídavná jména v němčině různé koncovky?', 'Koncovka přídavného jména závisí na tom, co stojí před ním: určitý člen (der gute Wein), neurčitý člen (ein guter Wein), nebo nic (guter Wein). Informace o rodu a pádu musí být vidět aspoň jednou.'],
    ['Jaká je nejjednodušší pomůcka na koncovky?', 'Po určitém členu je skoro vždy -e nebo -en. Po neurčitém členu přebírá přídavné jméno koncovku, kterou člen „nemá“: ein guter Mann (-er jako der), ein gutes Kind (-es jako das).'],
    ['Skloňuje se přídavné jméno za slovesem sein?', 'Ne. Za sein, werden a bleiben je přídavné jméno bez koncovky: Der Wein ist gut. Das Wetter wird schön.']
  ],
  'konjunktiv2': [
    ['Jak se tvoří Konjunktiv II?', 'U většiny sloves se používá würde + infinitiv: Ich würde gern reisen. U sein, haben a modálních sloves se používají vlastní tvary: wäre, hätte, könnte, müsste, dürfte, sollte.'],
    ['Kdy se Konjunktiv II používá?', 'Pro nereálné podmínky (Wenn ich Zeit hätte, würde ich kommen), přání (Ich wäre gern am Meer), zdvořilé prosby (Könnten Sie mir helfen?) a rady (Du solltest mehr schlafen).'],
    ['Jak zdvořile objednat v restauraci?', 'Místo „Ich will“ se říká „Ich hätte gern …“ nebo „Ich möchte …“: Ich hätte gern ein Wasser, bitte. Zní to přirozeně a slušně.']
  ],
  'pasiv': [
    ['Jak se tvoří trpný rod v němčině?', 'Trpný rod (Vorgangspassiv) se tvoří pomocí werden + Partizip II: Das Haus wird gebaut. V minulosti: Das Haus wurde gebaut (préteritum) nebo Das Haus ist gebaut worden (perfektum).'],
    ['Jak v pasivu říct, kdo děj dělá?', 'Původce se vyjádří předložkou von + dativ: Das Buch wurde von Goethe geschrieben. U příčiny nebo prostředku se používá durch: Die Stadt wurde durch ein Erdbeben zerstört.'],
    ['Jaký je rozdíl mezi „wird geöffnet“ a „ist geöffnet“?', 'Wird geöffnet popisuje děj (právě se otevírá). Ist geöffnet popisuje stav (je otevřeno). Tomu druhému se říká stavový pasiv.']
  ],
  'zvratna': [
    ['Co jsou zvratná slovesa v němčině?', 'Slovesa se zvratným zájmenem sich, podobně jako česká slovesa se „se“ nebo „si“: sich waschen, sich freuen, sich erinnern. Zájmeno se mění podle osoby: ich wasche mich, du wäschst dich.'],
    ['Kdy je mich a kdy mir?', 'Mich (akuzativ) se používá, když ve větě není jiný předmět: Ich wasche mich. Mir (dativ) se používá, když je ve větě ještě předmět v akuzativu: Ich wasche mir die Hände.'],
    ['Jsou zvratná slovesa stejná jako v češtině?', 'Často ne. Některá česká zvratná slovesa nejsou v němčině zvratná (smát se = lachen) a naopak (sich beeilen = pospíšit si). Proto je dobré učit se je se zájmenem sich.']
  ],
  'odlucitelna': [
    ['Co jsou odlučitelná slovesa?', 'Slovesa s předponou, která se ve větě oddělí a jde na konec: aufstehen → Ich stehe um 7 Uhr auf. Typické předpony jsou an-, auf-, aus-, ein-, mit-, vor-, zu- a zurück-.'],
    ['Jak poznám, jestli je předpona odlučitelná?', 'Odlučitelné předpony jsou přízvučné (ANrufen, AUFstehen). Předpony be-, ge-, er-, ver-, zer-, ent-, emp- a miss- se nikdy neoddělují (besuchen, verstehen).'],
    ['Jak vypadá odlučitelné sloveso v perfektu?', 'Ge- se vloží mezi předponu a kmen: aufstehen → aufgestanden, einkaufen → eingekauft, anrufen → angerufen.']
  ],
  'mnozne-cislo': [
    ['Jak se tvoří množné číslo v němčině?', 'Pravidlo pro všechna slova neexistuje. Typické koncovky jsou -e (Tische), -en/-n (Frauen), -er s přehláskou (Kinder, Häuser), -s (Autos) a žádná koncovka (Lehrer). Množné číslo se proto učí spolu se slovem.'],
    ['Které podstatné jméno má množné číslo na -s?', 'Hlavně slova z cizích jazyků a slova končící na samohlásku: das Auto → die Autos, das Hotel → die Hotels, das Handy → die Handys, die Oma → die Omas.'],
    ['Jaký člen má množné číslo?', 'V 1. a 4. pádě vždy die, ve 3. pádě den (a k podstatnému jménu se přidává -n: mit den Kindern), ve 2. pádě der.']
  ],
  'zapor': [
    ['Kdy se používá nicht a kdy kein?', 'Kein zapírá podstatné jméno s neurčitým členem nebo bez členu: Ich habe kein Auto, Ich habe keine Zeit. Nicht zapírá sloveso, přídavné jméno nebo podstatné jméno s určitým členem: Ich komme nicht, Das ist nicht das Problem.'],
    ['Kam patří nicht ve větě?', 'Když zapírá celou větu, stojí nicht většinou na konci nebo před druhou částí slovesa: Ich verstehe dich nicht. Ich habe das Buch nicht gelesen. Když zapírá jedno slovo, stojí přímo před ním.'],
    ['Jak odpovědět „ale ano“ na zápornou otázku?', 'Na zápornou otázku se kladně odpovídá doch, ne ja: Kommst du nicht mit? – Doch, ich komme mit.']
  ],
  'futur': [
    ['Jak se tvoří Futur I?', 'Futur I se tvoří pomocí werden + infinitiv na konci věty: Ich werde morgen arbeiten. Er wird uns helfen.'],
    ['Musím pro budoucnost vždy použít Futur?', 'Ne. Pro budoucnost se v němčině velmi často používá přítomný čas s časovým údajem: Morgen fahre ich nach Wien. Futur se používá hlavně pro předpovědi, sliby a domněnky.'],
    ['K čemu slouží Futur II?', 'Futur II (werden + Partizip II + haben/sein) vyjadřuje děj ukončený v budoucnosti (Bis Freitag werde ich es geschafft haben) nebo domněnku o minulosti (Er wird den Zug verpasst haben = asi zmeškal vlak).']
  ],
  'genitiv': [
    ['Používá se genitiv ještě v mluvené řeči?', 'V hovorové řeči se genitiv často nahrazuje von + dativ: das Auto von meinem Vater místo das Auto meines Vaters. V psaném textu a v ustálených předložkách se ale používá běžně.'],
    ['Jaké jsou členy v genitivu?', 'der → des, die → der, das → des, množné číslo die → der. U mužského a středního rodu se k podstatnému jménu přidává -s nebo -es: des Mannes, des Kindes.'],
    ['Které předložky mají genitiv?', 'Nejčastější jsou wegen (kvůli), trotz (navzdory), während (během) a statt (místo): wegen des Wetters, während der Arbeit.']
  ],
  'predlozky-pady': [
    ['Které předložky mají vždy dativ?', 'Aus, bei, mit, nach, seit, von, zu (a také gegenüber): mit dem Auto, nach der Schule, seit einem Jahr.'],
    ['Které předložky mají vždy akuzativ?', 'Durch, für, gegen, ohne, um (a také bis): für meinen Bruder, ohne dich, um den Tisch herum.'],
    ['A co předložky jako in nebo auf?', 'In, an, auf, über, unter, vor, hinter, neben a zwischen mají 3. pád na otázku kde a 4. pád na otázku kam: Ich bin im Park × Ich gehe in den Park.']
  ]
};
window.LF_INFO = {
  cviceni: `<h2>Jak procvičování funguje</h2>
<p>Každé cvičení se vyhodnotí hned. U chyby uvidíš správnou odpověď a krátké vysvětlení česky, takže víš, proč to tak je. Úlohy, ve kterých se spleteš, se uloží do sešitu <a href="/cviceni/moje-chyby">Moje chyby</a> a můžeš si je zopakovat, dokud je nebudeš umět.</p>
<h2>Pro koho to je</h2>
<p>Procvičování je pro začátečníky i pokročilé od A1 do B2. Hodí se pro studenty před písemkou nebo maturitou a pro dospělé, kteří se chystají pracovat v Německu nebo v Rakousku. Úroveň si nastavíš nahoře a cvičení se jí přizpůsobí.</p>
<h2>Co si tu procvičíš</h2>
<p>Členy der, die, das, časování sloves v přítomném čase, préteritum a perfektum nepravidelných sloves, mix slovíček, souhrnné testy podle úrovně a <a href="/cviceni/vyslovnost">výslovnost s mikrofonem</a>. Když nevíš, kde začít, otevři si <a href="/plan">dnešní plán</a> na 10 minut.</p>`,
  'test-urovne': `<h2>Jak rozřazovací test funguje</h2>
<p>Test začíná jednoduchými otázkami z úrovně A1 a postupně přidává těžší z A2, B1 a B2. Když se v nějaké úrovni začneš často plést, test skončí a ukáže ti, kde jsi. Většina lidí ho má hotový za 5 až 10 minut.</p>
<h2>Co se dozvíš</h2>
<p>Na konci uvidíš svou úroveň podle Společného evropského referenčního rámce (A1, A2, B1 nebo B2) a doporučení, kterými tématy gramatiky a slovíček začít. Web si úroveň zapamatuje a podle ní ti nabízí cvičení i denní plán.</p>
<h2>Pro koho je test vhodný</h2>
<p>Pro každého, kdo se němčinu už nějakou dobu učí a neví, kde přesně je: studenty před maturitou, lidi, kteří se k němčině vrací po letech, i ty, kdo se chystají na zkoušku Goethe-Zertifikat. Test je zdarma a nemusíš se registrovat.</p>`,
  materialy: `<h2>Co si můžeš stáhnout</h2>
<p>Ke každému tématu gramatiky a slovíček je pracovní list v PDF s cvičeními a klíčem na konci. Jsou tu i didaktické testy A1 až B2 ve stylu maturity a učebnice, které shrnují celou úroveň na jednom místě.</p>
<h2>Pro učitele i samouky</h2>
<p>Učitelé můžou listy volně tisknout a používat v hodinách nebo jako domácí úkol. Samoukům poslouží jako opakování bez obrazovky. Všechno je vysvětlené česky a odpovídá výkladu na webu, takže se k tématu můžeš kdykoli vrátit online.</p>
<h2>Jak materiály používat</h2>
<p>Nejlíp funguje nejdřív si přečíst výklad tématu na webu, udělat online cvičení a pak si stáhnout pracovní list na upevnění. Materiály jsou zdarma, pro stažení PDF stačí bezplatný účet.</p>`
};

/* Časté otázky na úvodní stránce: [otázka, odpověď, odkaz, text odkazu].
   Odpověď je čistý text (jde i do strukturovaných dat FAQPage pro Google). */
window.LF_FAQ_HOME = [
  ['Je to opravdu zdarma?', 'Ano, celý web je zdarma: gramatika, slovíčka, cvičení, testy, hry i materiály v PDF. Platí se jen doučování 1 na 1, a to až od druhé hodiny.', '/gramatika', 'Začít s gramatikou'],
  ['Musím se registrovat?', 'Ne hned. Bez účtu zvládneš 20 cvičení, pak si vytvoříš bezplatný účet. Pokrok se ti uloží a uvidíš ho na mobilu i na počítači. Účet je potřeba i na testy a materiály v PDF.', '/ucet?rezim=registrace', 'Vytvořit účet zdarma'],
  ['Nevím, jakou mám úroveň. Kde začít?', 'Udělej si rozřazovací test. Zabere pár minut a podle výsledku ti doporučí, čím začít.', '/test-urovne', 'Zjistit svoji úroveň'],
  ['Pomůže mi to s maturitou?', 'Ano. Didaktické testy mají poslech, čtení a gramatiku jako u maturity, s časomírou, vyhodnocením a vysvětlením správných odpovědí. Témata odpovídají úrovním A1 až B2.', '/testy', 'Otevřít testy'],
  ['Jak funguje doučování?', 'Lekce trvá 60 minut a termíny jsou v pondělí a úterý od 13:00 do 18:00. Vybereš si čas v kalendáři a já se ti ozvu e-mailem, abychom se domluvili na detailech.', '/kalendar', 'Vybrat termín'],
  ['Kolik stojí doučování a jak se platí?', 'První hodina je zdarma, každá další stojí 250 Kč / 10 €. Platí se převodem po hodině a zrušení termínu je bez poplatku.', '/kalendar', 'Rezervovat první hodinu zdarma'],
  ['Funguje to na mobilu?', 'Ano, web je udělaný i na mobil. Můžeš si ho přidat na plochu a otevírat jako aplikaci.'],
  ['Kdo za tím stojí?', 'David Rauk, je mi 23 let a skoro tři roky žiju a pracuju v Německu. LangFanatic jsem začal psát, když jsem se do Německa chystal a nenašel jsem gramatiku vysvětlenou normálně česky.', '/o-projektu', 'Víc o mně'],
  ['Můžou materiály používat učitelé?', 'Ano. Pracovní listy v PDF mají na konci klíč se správnými odpověďmi a učitelé je můžou volně používat ve výuce.', '/materialy', 'Materiály ke stažení']
];
