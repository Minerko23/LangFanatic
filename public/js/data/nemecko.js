/* Život v Německu: zajímavosti a kvíz „Přežil(a) bys v Německu?“
   Pro všechny, i pro ty, kdo se německy neučí. Ke každé zajímavosti patří jedno slovíčko.
   facts: { cat, icon, title, text, de, cz }   quiz: { q, a, opts, note } (a je mezi opts) */
(() => {
  const D = (window.LF = window.LF || {}).germany = { cats: [], facts: [], quiz: [] };
  D.cats = [
    { id: 'pravidla', title: 'Pravidla, která se opravdu dodržují', icon: 'scale' },
    { id: 'prace', title: 'V práci', icon: 'briefcase' },
    { id: 'jidlo', title: 'Jídlo a pití', icon: 'utensils' },
    { id: 'zvyky', title: 'Zvyky a svátky', icon: 'gift' },
    { id: 'sousede', title: 'Rakousko a Švýcarsko', icon: 'globe' },
  ];
  const F = (cat, icon, title, text, de, cz) => D.facts.push({ cat, icon, title, text, de, cz });

  F('pravidla', 'bag', 'V neděli je zavřeno', 'Obchody mají v neděli a o svátcích zavřeno. Nakoupit jde hlavně na velkých nádražích, letištích a benzínkách (a ráno pár hodin v pekárnách), takže velký nákup se dělá v sobotu.', 'der Sonntag', 'neděle');
  F('pravidla', 'refresh', 'Záloha na lahve', 'Na plastové lahve a plechovky je záloha 25 centů, na skleněné vratné lahve 8 nebo 15 centů. Vrací se do automatu v obchodě a lidé si za to klidně koupí svačinu.', 'das Pfand', 'záloha');
  F('pravidla', 'trash', 'Třídění odpadu je věda', 'Papír, plasty a obaly do žlutého pytle, bioodpad, sklo podle barev a zbytek zvlášť. V domě s nepořádkem v popelnicích se sousedé ozvou.', 'der Müll', 'odpadky');
  F('pravidla', 'bed', 'Noční klid', 'Od 22 do 6 hodin je noční klid a v mnoha domech i v neděli. Vrtání nebo hlasitá hudba v tu dobu může skončit stížností nebo návštěvou policie.', 'die Ruhe', 'klid');
  F('pravidla', 'building', 'Přihlášení na úřadě', 'Kdo se do Německa přestěhuje, musí se do 14 dnů přihlásit na úřadě. Bez potvrzení o bydlišti nejde ani založit účet v bance.', 'die Anmeldung', 'přihlášení k pobytu');
  F('pravidla', 'calendar', 'Bez termínu nic', 'Na úřad, k lékaři i do opravny se chodí s předem domluveným termínem. Na některé úřady se čeká na termín i týdny.', 'der Termin', 'termín, schůzka');
  F('pravidla', 'car', 'Dálnice bez omezení', 'Na velké části dálnic není pevně daný rychlostní limit. Doporučená rychlost je 130 km/h a kdo jede rychleji, nese při nehodě větší vinu.', 'die Autobahn', 'dálnice');
  F('pravidla', 'pin', 'Na červenou se nechodí', 'I když nic nejede, většina lidí na červenou počká. Za přecházení na červenou hrozí pokuta, a hlavně se to nedělá před dětmi.', 'die Ampel', 'semafor');
  F('pravidla', 'wallet', 'Hotovost pořád vede', 'Kartou se dá platit čím dál víc, ale v pekárnách, malých hospodách nebo na trzích pořád platí: jen hotově. Drobné se vyplatí mít u sebe.', 'das Bargeld', 'hotovost');
  F('pravidla', 'mail', 'Poplatek za rozhlas a televizi', 'Každá domácnost platí měsíční poplatek za veřejnoprávní rozhlas a televizi, i když televizi vůbec nemá. Dopis přijde brzy po přihlášení k pobytu.', 'der Rundfunkbeitrag', 'rozhlasový a televizní poplatek');

  F('prace', 'clock', 'Feierabend je svatý', 'Po konci pracovní doby se v práci obvykle nevolá ani nepíše. Pro volno po práci má němčina jedno slovo a lidé ho opravdu používají.', 'der Feierabend', 'konec práce, volno po práci');
  F('prace', 'utensils', 'Mahlzeit!', 'Kolem poledne se kolegové na chodbě zdraví slovem „Mahlzeit!“, i když zrovna nejí. Odpovídá se taky „Mahlzeit!“.', 'die Mahlzeit', 'jídlo (a polední pozdrav)');
  F('prace', 'users', 'Vykání, nebo tykání?', 'Ve velkých firmách se tradičně vyká (Sie), v mladších firmách a na stavbě se tyká skoro hned (du). Kdo komu nabídne tykání, má svá pravidla: obvykle starší nebo nadřízený.', 'duzen', 'tykat');
  F('prace', 'sun', 'Dovolená', 'Zákonné minimum je 20 dní dovolené při pětidenním pracovním týdnu, většina firem dává 25 až 30. Brát si ji v kuse na dva nebo tři týdny je normální.', 'der Urlaub', 'dovolená');
  F('prace', 'gift', 'Na narozeniny nosí dort oslavenec', 'Kdo má narozeniny, přinese do práce dort nebo snídani pro kolegy. Ne naopak.', 'der Kuchen', 'koláč, dort');

  F('jidlo', 'coffee', 'Kaffee und Kuchen', 'Odpoledne kolem třetí, hlavně o víkendu, se sedá ke kávě a koláči. Pozvání „auf Kaffee und Kuchen“ znamená přijít odpoledne, ne na večeři.', 'der Kaffee', 'káva');
  F('jidlo', 'utensils', 'Studená večeře', 'Večeře je v mnoha rodinách studená: chleba, sýr, salám a zelenina. Teplé jídlo bývá k obědu.', 'das Abendbrot', 'večeře (chleba a studené jídlo)');
  F('jidlo', 'flame', 'Döner jako národní jídlo', 'Döner kebab v chlebové plackě se v podobě, jakou známe, podle většiny zdrojů zrodil v Berlíně. Patří k nejoblíbenějším rychlým jídlům v zemi. Hned vedle je currywurst.', 'der Döner', 'kebab');
  F('jidlo', 'leaf', 'Pivo podle zákona z roku 1516', 'Bavorský zákon o čistotě piva z roku 1516 povoloval jen vodu, slad a chmel (kvasnice se přidaly později). Pivovary se jím chlubí dodnes.', 'das Reinheitsgebot', 'zákon o čistotě piva');
  F('jidlo', 'sparkle', 'Pekárna na každém rohu', 'Ráno se chodí pro čerstvé housky a preclíky. Pekáren a druhů chleba je v Německu víc než skoro kdekoli jinde.', 'das Brötchen', 'houska, rohlík');

  F('zvyky', 'gift', 'Nepřej předem!', 'K narozeninám se nepřeje dopředu, ani o den. Věří se, že to nosí smůlu. Přát se může až v ten den, třeba o půlnoci.', 'der Geburtstag', 'narozeniny');
  F('zvyky', 'star', 'Vánoční trhy', 'Vánoční trhy začínají koncem listopadu a lidé na ně chodí s kolegy i přáteli na svařák. Hrnek se vrací a dostaneš zálohu zpátky.', 'der Weihnachtsmarkt', 'vánoční trh');
  F('zvyky', 'bulb', 'Svatý Martin s lampiony', '11. listopadu chodí děti večer s lampiony a zpívají. V tentýž den v 11:11 začíná v Porýní karnevalová sezóna.', 'die Laterne', 'lampion');
  F('zvyky', 'play', 'Silvestr s Dinner for One', 'Na Silvestra běží v televizi už desítky let stejná krátká britská scénka v angličtině. Skoro každý zná větu „The same procedure as every year“.', 'das Silvester', 'Silvestr');
  F('zvyky', 'cap', 'Kornout do první třídy', 'Prvňáci dostanou první školní den velký kornout plný sladkostí a drobností. Fotka s ním patří do každého rodinného alba.', 'die Schultüte', 'kornout pro prvňáčky');

  F('sousede', 'globe', 'Grüß Gott a Servus', 'V Rakousku a Bavorsku se v obchodě zdraví „Grüß Gott“, mezi kamarády „Servus“. „Servus“ znamená ahoj i čau na rozloučenou.', 'Servus', 'ahoj, čau');
  F('sousede', 'message', 'Rakouská slova', 'Rakušané mají pro spoustu věcí vlastní slova: rajče je Paradeiser, brambora Erdapfel a leden Jänner.', 'der Paradeiser', 'rajče (rakousky)');
  F('sousede', 'users', 'Švýcarská němčina', 'Ve Švýcarsku se píše spisovnou němčinou, ale mluví se švýcarskými nářečími, kterým nerozumí ani mnoho Němců. A místo „ß“ se všude píše „ss“.', 'das Schweizerdeutsch', 'švýcarská němčina');

  const Q = (q, a, wrong, note) => D.quiz.push({ q, a, opts: [a, ...wrong], note });
  Q('Je neděle odpoledne a došlo ti jídlo. Kde nakoupíš?', 'V obchodě na velkém nádraží', ['V běžném supermarketu', 'V drogerii', 'Na poště'], 'Obchody mají v neděli zavřeno. Otevřeno je hlavně na velkých nádražích, letištích a benzínkách.');
  Q('Dopil(a) jsi plastovou lahev se značkou zálohy. Co s ní?', 'Vrátím ji do automatu v obchodě', ['Do žlutého pytle', 'Do papíru', 'Do skla'], 'Na plastovou lahev je záloha (Pfand) 25 centů. Automat ti vydá lísteček, který uplatníš u pokladny.');
  Q('Kolega tě v poledne na chodbě pozdraví „Mahlzeit!“. Co odpovíš?', 'Mahlzeit!', ['Danke, ich habe keinen Hunger.', 'Guten Appetit, ich esse nicht.', 'Nic, to nebylo na mě'], 'Mahlzeit je polední pozdrav mezi kolegy. Odpovídá se stejně.');
  Q('Kolega má narozeniny zítra. Kdy mu popřeješ?', 'Až zítra, dopředu se nepřeje', ['Dnes, ať na to nezapomenu', 'Kdykoli tento týden', 'Vůbec, to se v práci nedělá'], 'Přát předem nosí podle pověry smůlu. Popřej mu až v den narozenin.');
  D.quiz[D.quiz.length - 1].video = true; // otázka z aktuálního videa, v kvízu je vždy první
  Q('Máš narozeniny a jdeš do práce. Kdo přinese dort?', 'Já sám (sama)', ['Šéf', 'Kolegové se složí', 'Nikdo, dorty se do práce nenosí'], 'V Německu oslavenec pohostí kolegy: přinese dort, koláč nebo snídani.');
  Q('Přestěhoval(a) ses do Německa. Do kdy se musíš přihlásit na úřadě?', 'Do 14 dnů', ['Do 3 měsíců', 'Do 1 roku', 'Nemusím, jsem z EU'], 'Přihlášení k pobytu (Anmeldung) je povinné do dvou týdnů i pro občany EU.');
  Q('Je 23:00 a chceš pověsit poličku. Co uděláš?', 'Počkám na zítřek', ['Vrtám, jsem doma', 'Vrtám, ale rychle', 'Zeptám se souseda, jestli mu to nevadí'], 'Od 22 do 6 hodin platí noční klid. Vrtání v noci nebo v neděli je spolehlivý způsob, jak si znepřátelit sousedy.');
  Q('Jedeš po dálnici, kde není žádná cedule s limitem. Jaká je doporučená rychlost?', '130 km/h', ['100 km/h', '150 km/h', 'Žádná'], 'Je to doporučená rychlost (Richtgeschwindigkeit). Kdo jede rychleji a bourá, může nést větší díl viny.');
  Q('Kam patří prázdný kelímek od jogurtu?', 'Do žlutého pytle nebo popelnice', ['Do bioodpadu', 'Do papíru', 'Do zbytkového odpadu'], 'Žlutý pytel (Gelber Sack) je na obaly z plastu, kovu a kompozitů.');
  Q('Kamarád tě pozve „auf Kaffee und Kuchen“. Kdy přijdeš?', 'Odpoledne kolem třetí', ['Ráno na snídani', 'Večer na večeři', 'Kdykoli, je to jedno'], 'Káva a koláč je odpolední tradice, hlavně o víkendu.');
  Q('Co znamená „Feierabend“?', 'Konec práce a volno po ní', ['Oslava v pátek večer', 'Hasičský ples', 'Večerní směna'], 'Feierabend je čas po práci. „Schönen Feierabend!“ je běžné rozloučení s kolegy.');
  Q('Chceš si něco vyřídit na úřadě. Co potřebuješ nejdřív?', 'Domluvený termín', ['Nic, prostě přijdu', 'Doporučení od šéfa', 'Kolek'], 'Na většinu úřadů se chodí jen s předem rezervovaným termínem (Termin).');
  Q('Na přechodu svítí červená, ale nic nejede. Co udělá většina lidí?', 'Počká na zelenou', ['Přejde', 'Přejde, jen když nejsou děti', 'Zmáčkne tlačítko a přejde'], 'Přecházení na červenou je přestupek s pokutou a před dětmi je to společensky skoro nepřípustné.');
  Q('V rakouském obchodě tě pozdraví „Grüß Gott“. Co odpovíš?', 'Grüß Gott', ['Amen', 'Guten Abend', 'Tschüss'], 'Grüß Gott je běžný pozdrav v Rakousku a Bavorsku, nic náboženského na něm nehledej.');
  Q('Jak se v Rakousku řekne rajče?', 'Paradeiser', ['Tomate', 'Rotapfel', 'Paradies'], 'V Německu je to die Tomate, v Rakousku der Paradeiser.');
  Q('Přijde ti dopis, že máš platit „Rundfunkbeitrag“. Co to je?', 'Poplatek za rozhlas a televizi', ['Pokuta za hluk', 'Daň z rádia v autě', 'Pojištění domácnosti'], 'Platí ho každá domácnost, i bez televize.');
  Q('Kolik dní dovolené ti v Německu musí dát zaměstnavatel nejméně (pětidenní týden)?', '20 dní', ['10 dní', '25 dní', '30 dní'], 'Zákonné minimum je 20 pracovních dní, většina firem dává 25 až 30.');
  Q('Co dostanou prvňáci v Německu první školní den?', 'Velký kornout se sladkostmi', ['Aktovku od starosty', 'Diplom', 'Nic, to je normální den'], 'Kornout (Schultüte) je tradice, na kterou se děti těší celé prázdniny.');
})();
