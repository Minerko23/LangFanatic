/* Nadpis úlohy: o čem otázka je (souhrnný test, náhodná gramatika, moje chyby, dnešní plán).
   id tématu: [nadpis, krátké vysvětlení, výjimky?]
   Výjimky = { 'pořadí,pořadí': [nadpis, vysvětlení] } pro úlohy, které v tématu zkoušejí něco jiného (počítá se od 0).
   Pozor: nadpis ani vysvětlení nesmí prozradit odpověď. */
LF.tasks = {
  /* A1 */
  'sein-zajmena': ['Sloveso být (sein)', 'já jsem, ty jsi, on je…', { 5: ['Osobní zájmena', 'já, ty, on, vy…'], 9: ['Osobní zájmena', 'já, ty, on, vy…'] }],
  'casovani': ['Přítomný čas', 'Jakou koncovku má sloveso u téhle osoby?'],
  'haben-nepravidelna': ['Přítomný čas: nepravidelná slovesa', 'U některých osob se mění i samohláska ve slovese.'],
  'cleny-rod': ['Člen: der, die, nebo das?', 'Jaký rod má podstatné jméno?', { '6,7': ['Neurčitý člen', 'ein, eine, nebo einen?'], 9: ['Množné číslo', 'Jedna věc, víc věcí.'] }],
  'jak-poznat-rod': ['Člen: der, die, nebo das?', 'Rod často poznáš podle konce slova.', { '10,11,12,13': ['Člen ve větě', 'Určitý, neurčitý, nebo žádný?'], 14: ['Předložka spojená se členem', 'Dvě slova se zkrátí do jednoho.'] }],
  'akuzativ': ['4. pád (akuzativ)', 'Koho? Co? Vidím, mám, kupuju…', { 4: ['1., nebo 4. pád?', 'Kdo? Co? Nebo koho? Co?'], '5,6,7': ['Osobní zájmena ve 4. pádě', 'mě, tebe, jeho, vás…'] }],
  'slovosled': ['Pořadí slov ve větě', 'Kam patří sloveso?', { '4,5,6,9': ['Tázací slova', 'kdo, kde, odkud, kdy, jak…'], 8: ['Odpověď na zápornou otázku', 'ano, ne, nebo ale ano?'] }],
  'zapor': ['Zápor: nicht, nebo kein?', 'ne, nebo žádný?'],
  'modalni': ['Modální slovesa', 'moct, muset, smět, chtít…'],
  'privlastnovaci': ['Přivlastňovací zájmena', 'Čí to je? můj, tvůj, jeho, její…'],
  'odlucitelna': ['Slovesa s předponou', 'Předpona se někdy oddělí a jde na konec věty.'],
  'predlozky-casu': ['Předložky u času', 'Kdy? V kolik, který den, který měsíc…', { '3,4,7': ['Kolik je hodin?', 'čtvrt, půl, tři čtvrtě…'] }],
  'cisla': ['Čísla', 'Jak se číslo řekne německy?', { '6,7': ['Datum', 'Kolikátého je? první, druhý, třetí…'] }],
  'w-otazky': ['Tázací slova', 'kdo, kde, kam, kdy, proč…'],
  'mnozne-cislo': ['Množné číslo', 'Jedna věc, víc věcí.', { 10: ['Množné číslo ve 3. pádě', 's kým? s čím?'] }],
  'mochte-gern': ['Co chci a co mám rád', 'chtěl bych, rád, radši, nejradši'],
  'hodiny': ['Kolik je hodin?', 'čtvrt, půl, tři čtvrtě…', { '3,4': ['Předložky u času', 'V kolik? Od kdy do kdy?'] }],
  'spojky-hlavni': ['Spojky', 'a, ale, nebo, protože, nýbrž'],
  'kam-kde': ['Kam, kde a odkud', 'Která předložka se sem hodí?'],
  /* A2 */
  'perfektum': ['Minulý čas (perfektum)', 'Co se stalo? Jaký tvar má sloveso na konci?', { '6,7,8,9,10': ['Minulý čas (perfektum)', 'Pomocné sloveso: haben, nebo sein?'], '11,12': ['Minulý čas (perfektum)', 'Co se stalo? Pozor na pořadí slov.'] }],
  'dativ': ['3. pád (dativ)', 'Komu? Čemu? Také po některých předložkách.'],
  'wechsel': ['Kde, nebo kam?', 'Kde? = 3. pád. Kam? = 4. pád.', { '6,7': ['Stát, nebo postavit?', 'Věc někde je, nebo ji tam někdo dává?'] }],
  'prateritum-sein': ['Minulý čas (préteritum)', 'byl, měl, mohl, musel, chtěl…'],
  'vedlejsi-vety': ['Vedlejší věty', 'protože, že, když…: kam patří sloveso?', { '5,6': ['Spojky ve vedlejší větě', 'Která spojka sem patří podle významu?'] }],
  'stupnovani': ['Stupňování', 'malý, menší, nejmenší', { '5,6': ['Srovnávání', 'stejný jako, větší než'] }],
  'zvratna': ['Zvratná slovesa', 'Jak se řekne „se“ a „si“ u téhle osoby?'],
  'imperativ': ['Rozkazovací způsob', 'Pojď! Počkejte! Buďte zticha!'],
  'pridavna-pred': ['Koncovky přídavných jmen', 'Jakou koncovku má přídavné jméno po členu?'],
  'zajmena-pady': ['Osobní zájmena ve 3. a 4. pádě', 'mně, nebo mě? jemu, nebo jeho?'],
  'predlozky-pady': ['Předložky a pády', 'Která předložka sem patří a jaký pád je po ní?'],
  'man-jemand': ['Neurčitá a záporná zájmena', 'někdo, nikdo, něco, nic, všechno…'],
  'legen-liegen': ['Ležet, nebo položit?', 'Věc někde je, nebo ji tam někdo dává?', { '4,5,6': ['Kde, nebo kam?', 'Kde? = 3. pád. Kam? = 4. pád.'], 8: ['Minulý čas (perfektum)', 'Jaký tvar má sloveso na konci?'] }],
  'dieser-welcher': ['Který, tento, každý, všichni', 'Vyber zájmeno a jeho správnou koncovku.'],
  /* B1 */
  'prateritum': ['Minulý čas (préteritum)', 'Minulý čas z knih a vyprávění, sloveso je jen jedno slovo.'],
  'adj-sklonovani': ['Koncovky přídavných jmen', 'Rozhoduje člen, rod a pád.'],
  'vztazne-vety': ['Vztažné věty', 'Muž, který… Žena, které… Všechno, co…'],
  'konjunktiv2': ['Podmiňovací způsob (Konjunktiv II)', 'byl bych, měl bych, mohl byste, kdyby…'],
  'pasiv': ['Trpný rod (pasivum)', 'Něco se dělá, bylo uděláno. Kdo to dělá, není hlavní.'],
  'zu-infinitiv': ['Infinitiv: se zu, nebo bez?', 'Jak připojit druhé sloveso?', { '1,4,5,6': ['Účel a způsob', 'aby, aniž by'] }],
  'genitiv': ['2. pád (genitiv)', 'Koho? Čeho? Čí to je?', { '2,3,4': ['Předložky s 2. pádem', 'kvůli, navzdory, během'] }],
  'plusquam': ['Předminulý čas (plusquamperfektum)', 'Co se stalo ještě předtím?', { '0,1,5,6': ['Časové spojky', 'když, než, dokud…'] }],
  'predlozkova-slovesa': ['Slovesa s předložkou', 'Která předložka patří ke slovesu?', { '5,7,8': ['Otázky s předložkou', 'na koho? na co? o čem?'], 6: ['Zájmena s předložkou', 'na to, o tom, s tím…'] }],
  'neprime-otazky': ['Nepřímé otázky', 'Víš, kdy…? Ptá se, jestli…'],
  'obwohl-trotzdem': ['Ačkoli, přesto, proto, jinak', 'Která spojka sem patří a jaké je po ní pořadí slov?'],
  'n-deklinace': ['Mužská jména s koncovkou -n', 'N-deklinace: der Löwe, ale den Löwen'],
  'lassen': ['Sloveso lassen', 'nechat, nechat si něco udělat'],
  'damit-um-zu': ['Účel: aby', 'Za jakým účelem to někdo dělá?'],
  /* B2 */
  'konjunktiv1': ['Nepřímá řeč (Konjunktiv I)', 'Říká, že… Předáváš, co řekl někdo jiný.'],
  'pasiv-pokrocily': ['Trpný rod a jeho náhrady', 'je zavřeno, dá se vyřešit, musí se zaplatit'],
  'konjunktiv2-minuly': ['Podmiňovací způsob v minulosti', 'Co by se bývalo stalo, kdyby…', { 4: ['Jako by (als ob)', 'Dělá, jako by něco byla pravda.'] }],
  'dvojite-spojky': ['Dvojité spojky', 'ani – ani, jak – tak, čím – tím', { '4,5,6': ['Spojky', 'Která spojka sem patří podle významu?'] }],
  'participia': ['Příčestí jako přídavné jméno', 'spící, ukradený, uvařený'],
  'futur': ['Budoucí čas (Futur I)', 'Co bude, nebo co asi teď je.', { '2,3,4': ['Budoucí čas (Futur II)', 'Co už bude hotové, nebo co se asi stalo.'] }],
  'nominalni-styl': ['Ustálená spojení', 'Které slovo k těm ostatním patří?', { '6,7': ['Podstatné jméno ze slovesa', 'číst → čtení'], 9: ['Přivlastňovací zájmeno ve 2. pádě', 'Navzdory čemu?'] }],
  'subjektivni-modalni': ['Modální slovesa: domněnky', 'prý, určitě, asi, to není možné'],
  'modalni-castice': ['Částice', 'Malá slova, která dodají větě tón: přece, asi, prostě…', { 0: ['Odpověď na zápornou otázku', 'ano, ne, nebo ale ano?'] }],
  'vztazne-pokrocile': ['Vztažné věty', 'Všechno, co… Město, kde… Kolega, se kterým…'],
  'podminky-pokrocile': ['Podmínky', 'pokud, ledaže, kdyby, v případě…'],
  'slovotvorba': ['Tvoření slov', 'Předpony a přípony mění význam slova.', { '0,1,2': ['Člen: der, die, nebo das?', 'Rod poznáš podle přípony.'], 9: ['Význam slov', 'Co slovo znamená česky?'] }]
};
/* taskOf(id tématu, pořadí úlohy) → [nadpis, vysvětlení] nebo null */
LF.taskOf = (id, k) => {
  const t = LF.tasks[id]; if (!t) return null;
  for (const key in t[2] || {}) if (key.split(',').includes(String(k))) return t[2][key];
  return [t[0], t[1]];
};
/* Didaktické testy: co zkouší jednotlivé úlohy v doplňování a v gramatice.
   id testu: { cloze: [nadpis úlohy 1, 2…], mc: [nadpis úlohy 1, 2…] } – pořadí jako v testy.js */
LF.testTasks = {
  'a1-1': {
    cloze: ['Sloveso být (sein)', 'Předložka místa: kde?', 'Přítomný čas: koncovka slovesa', 'Osobní zájmeno: kdo?', 'Přítomný čas: koncovka slovesa', 'Přivlastňovací zájmeno: čí?'],
    mc: ['Přítomný čas: koncovka slovesa', 'Neurčitý člen', 'Přivlastňovací zájmeno: můj, moje', 'Předložka místa: kam?', 'Neurčitý člen ve 4. pádě', 'Modální sloveso: muset', 'Tázací slovo', 'Zápor: žádný, nebo ne?'] },
  'a1-2': {
    cloze: ['Ustálená fráze: jak se máš?', 'Předložka místa: kde?', 'Počasí: sloveso, nebo podstatné jméno?', 'Přítomný čas: koncovka slovesa', 'Předložka: u koho?', 'Slovní zásoba: rozloučení'],
    mc: ['Přítomný čas: koncovka slovesa', 'Přítomný čas: koncovka slovesa', 'Předložka místa: kde?', 'Neurčitý člen ve 4. pádě', 'Slovní zásoba: čas a kalendář', 'Tvar slovesa po modálním slovese', 'Slovní zásoba: nakupování oblečení', 'Předložka: čím jedu?'] },
  'a2-1': {
    cloze: ['Minulý čas (perfektum): pomocné sloveso', 'Předložka: o čem, odkud, kam?', 'Srovnávání dvou věcí', 'Předložka místa: kde?', 'Spojka: důvod', 'Minulý čas (perfektum): tvar slovesa'],
    mc: ['3. pád (dativ): komu?', 'Osobní zájmeno: komu?', 'Spojka ve vedlejší větě', 'Minulý čas (perfektum): tvar slovesa', 'Stupňování přídavných jmen', 'Kam? Předložka a pád', 'Minulý čas (préteritum)', 'Sloveso s předložkou: zajímat se o'] },
  'a2-2': {
    cloze: ['Srovnávání dvou věcí', 'Spojka podle významu věty', 'Sloveso polohy: kde co je?', 'Kam? Předložka a pád', 'Osobní zájmeno: komu?', 'Předložka: pozvat na co?'],
    mc: ['Minulý čas (perfektum): pomocné sloveso', 'Slovní zásoba: co mě bolí', 'Spojka ve vedlejší větě', 'Minulý čas (perfektum): ležet, nebo položit?', 'Sloveso s předložkou: těšit se na', 'Spojka: když', 'Stupňování přídavných jmen', 'Sloveso s odlučitelnou předponou'] },
  'b1-1': {
    cloze: ['Spojka: důvod', 'Spojka ve vedlejší větě', 'Zdvořilá prosba', 'Nepřímá otázka', 'Sloveso s předložkou: těšit se na', 'Slovní zásoba: podobná slovesa'],
    mc: ['Vztažná věta: který, kterému', 'Podmiňovací způsob: kdyby', 'Trpný rod: bylo uděláno', 'Infinitiv se zu', 'Předložka a pád po ní', 'Spojka: když', '3. pád (dativ) po předložce', 'Sloveso s předložkou: čekat na'] },
  'b1-2': {
    cloze: ['Slovní zásoba: podobná slovesa', 'Spojka: účel (aby)', 'Stupňování: rád, radši', 'Vztažná věta: ve kterých', 'Slovní zásoba: podobná slovesa', 'Modální sloveso: mělo by se'],
    mc: ['Sloveso s předložkou: ucházet se o', 'Spojka podle významu věty', 'Trpný rod v minulosti', 'Infinitiv: se zu, nebo bez?', 'Koncovka přídavného jména', 'Spojka: jako by', 'Nepřímá otázka: pořadí slov', 'Sloveso lassen: nechat si něco udělat'] },
  'b2-1': {
    cloze: ['Minulý čas (perfektum): tvar slovesa', 'Dvojitá spojka: nejen, ale i', 'Předložka: podle koho?', 'Spojka: podmínka', 'Modální sloveso: koncovka', 'Slovní zásoba: ukazuje se, že…'],
    mc: ['Nepřímá řeč (Konjunktiv I)', 'Podmiňovací způsob v minulosti', 'Příčestí jako přídavné jméno', 'Dvojitá spojka: čím, tím', 'Trpný rod s modálním slovesem', 'Domněnka: asi už je doma', 'Předložka s 2. pádem: důvod', 'Náhrada trpného rodu: dá se'] },
  'b2-2': {
    cloze: ['Předložka: v reakci na inzerát', 'Předložka: kdy?', 'Ustálené spojení: neztratit přehled', 'Spojka ve vedlejší větě', 'Tvar slovesa po „würde“', 'Ustálené spojení: být k dispozici'],
    mc: ['Nepřímá řeč (Konjunktiv I)', 'Předložka s 2. pádem podle významu', 'Náhrada trpného rodu: musí se podat', 'Dvojitá spojka: ani, ani', 'Spojka: ačkoli, nebo přesto?', 'Ustálené spojení: přijít na přetřes', 'Podmiňovací způsob v minulosti: měla přijmout', 'Slovní zásoba: ceny šly nahoru'] }
};
