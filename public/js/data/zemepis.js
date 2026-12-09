/* Zeměpis a reálie německy mluvících zemí
 * Řádky v textových blocích: pole oddělená znakem |  */
window.GEO = (() => {
  const rows = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));

  const countries = [
    {
      id: 'nemecko', de: 'Deutschland', cz: 'Německo', art: '', official: 'Bundesrepublik Deutschland (BRD)',
      flag: 'de', capital: 'Berlin', capitalCz: 'Berlín',
      facts: rows(`
        Hlavní město|Berlin (Berlín)
        Rozloha|cca 357 600 km² (asi 4,5× Česko)
        Obyvatelé|cca 83,5 milionu (nejlidnatější země EU)
        Úřední jazyk|němčina (regionálně uznané: dánština, lužická srbština, fríština, romština)
        Měna|euro (€), dříve Deutsche Mark (do roku 2001)
        Státní zřízení|spolková parlamentní republika
        Hlava státu|Bundespräsident (spolkový prezident), volený na 5 let
        Vláda|Bundeskanzler / Bundeskanzlerin (spolkový kancléř/ka)
        Parlament|Bundestag (sněm) a Bundesrat (zástupci spolkových zemí)
        Státní svátek|3. října – Tag der Deutschen Einheit (den německé jednoty, 1990)
        Hymna|Das Lied der Deutschen, 3. sloka („Einigkeit und Recht und Freiheit“)
        Členství|EU (zakládající člen), NATO, Schengen, eurozóna
        Mezinárodní kód|D / DE, předvolba +49, doména .de`),
      regionsTitle: '16 spolkových zemí (Bundesländer)',
      regions: rows(`
        Baden-Württemberg|Bádensko-Württembersko|Stuttgart
        Bayern|Bavorsko|München (Mnichov)
        Berlin|Berlín|Berlin
        Brandenburg|Braniborsko|Potsdam (Postupim)
        Bremen|Brémy|Bremen
        Hamburg|Hamburk|Hamburg
        Hessen|Hesensko|Wiesbaden
        Mecklenburg-Vorpommern|Meklenbursko-Přední Pomořansko|Schwerin (Zvěřín)
        Niedersachsen|Dolní Sasko|Hannover
        Nordrhein-Westfalen|Severní Porýní-Vestfálsko|Düsseldorf
        Rheinland-Pfalz|Porýní-Falc|Mainz (Mohuč)
        Saarland|Sársko|Saarbrücken
        Sachsen|Sasko|Dresden (Drážďany)
        Sachsen-Anhalt|Sasko-Anhaltsko|Magdeburg
        Schleswig-Holstein|Šlesvicko-Holštýnsko|Kiel
        Thüringen|Durynsko|Erfurt`),
      regionsNote: 'Berlín, Hamburk a Brémy jsou městské státy (Stadtstaaten). Největší spolková země rozlohou je Bavorsko, nejlidnatější Severní Porýní-Vestfálsko. Pozor: hlavní město spolkové země není vždy to největší město (Hesensko: Wiesbaden, ne Frankfurt).',
      cities: rows(`
        Berlin|Berlín|hlavní a největší město (cca 3,8 mil.), Braniborská brána, Reichstag, zbytky Berlínské zdi
        Hamburg|Hamburk|druhé největší město, velký přístav na Labi, Elbphilharmonie
        München|Mnichov|hlavní město Bavorska, Oktoberfest, BMW
        Köln|Kolín nad Rýnem|katedrála Kölner Dom, karneval
        Frankfurt am Main|Frankfurt nad Mohanem|finanční centrum, Evropská centrální banka, největší letiště
        Stuttgart|Stuttgart|Mercedes-Benz a Porsche
        Düsseldorf|Düsseldorf|hlavní město Severního Porýní-Vestfálska, móda
        Leipzig|Lipsko|veletrhy, Bach, „Wir sind das Volk“ (1989)
        Dresden|Drážďany|Frauenkirche, Zwinger, „Florencie na Labi“
        Bonn|Bonn|hlavní město západního Německa 1949–1990, rodiště Beethovena
        Nürnberg|Norimberk|vánoční trh Christkindlesmarkt, perník Lebkuchen
        Heidelberg|Heidelberg|nejstarší univerzita v Německu (1386)`),
      nature: rows(`
        Řeky|Rhein (Rýn), Donau (Dunaj), Elbe (Labe), Main (Mohan), Weser (Vezera), Mosel (Mosela), Neckar, Spree (Spréva, Berlín), Isar (Mnichov), Oder (Odra, hranice s Polskem)
        Nejdelší řeka v Německu|Rhein – na území Německa cca 865 km
        Moře|Nordsee (Severní moře) a Ostsee (Baltské moře)
        Ostrovy|Rügen (Rujána, největší), Sylt, Usedom, Helgoland
        Jezera|Bodensee (Bodamské, sdílené s Rakouskem a Švýcarskem), Müritz (největší jen německé), Chiemsee
        Nejvyšší hora|Zugspitze – 2 962 m (Bavorské Alpy)
        Pohoří|Alpen (Alpy), Schwarzwald (Černý les), Harz (Brocken 1 141 m), Erzgebirge (Krušné hory), Bayerischer Wald (Bavorský les), Sächsische Schweiz (Saské Švýcarsko)
        Sousedé (9)|Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien, Niederlande`),
      trivia: [
        'Německo má 9 sousedních států, nejvíc ze všech zemí EU.',
        'Na dálnicích (Autobahn) není na mnoha úsecích pevný rychlostní limit, doporučená rychlost je 130 km/h.',
        'V letech 1949–1990 existovaly dva německé státy: BRD (západ) a DDR (východ). Berlínská zeď padla 9. listopadu 1989.',
        'Německo má přes 3 000 druhů chleba a jeho chlebová kultura je zapsaná na národním seznamu nehmotného dědictví UNESCO.',
        'Labe pramení v Krkonoších v Česku a ústí do Severního moře u Cuxhavenu.'
      ]
    },
    {
      id: 'rakousko', de: 'Österreich', cz: 'Rakousko', art: '', official: 'Republik Österreich',
      flag: 'at', capital: 'Wien', capitalCz: 'Vídeň',
      facts: rows(`
        Hlavní město|Wien (Vídeň)
        Rozloha|cca 83 900 km² (o něco větší než Česko)
        Obyvatelé|cca 9,2 milionu (ve Vídni žije asi pětina)
        Úřední jazyk|němčina (rakouská němčina), regionálně chorvatština, slovinština, maďarština
        Měna|euro (€), dříve Schilling
        Státní zřízení|spolková parlamentní republika
        Hlava státu|Bundespräsident (spolkový prezident), volený přímo na 6 let
        Vláda|Bundeskanzler (spolkový kancléř)
        Parlament|Nationalrat (Národní rada) a Bundesrat (Spolková rada)
        Státní svátek|26. října – Nationalfeiertag (zákon o trvalé neutralitě, 1955)
        Členství|EU od roku 1995, eurozóna, Schengen; Rakousko je neutrální a není v NATO
        Mezinárodní kód|A / AT, předvolba +43, doména .at`),
      regionsTitle: '9 spolkových zemí (Bundesländer)',
      regions: rows(`
        Burgenland|Burgenland|Eisenstadt
        Kärnten|Korutany|Klagenfurt (Celovec)
        Niederösterreich|Dolní Rakousy|St. Pölten
        Oberösterreich|Horní Rakousy|Linz (Linec)
        Salzburg|Salcbursko|Salzburg (Salcburk)
        Steiermark|Štýrsko|Graz (Štýrský Hradec)
        Tirol|Tyrolsko|Innsbruck
        Vorarlberg|Vorarlbersko|Bregenz
        Wien|Vídeň|Wien`),
      regionsNote: 'S Českem sousedí Horní a Dolní Rakousy. Vídeň je zároveň město i spolková země. Největší spolková země je Dolní Rakousy, nejmenší Vídeň.',
      cities: rows(`
        Wien|Vídeň|hlavní město (cca 2 mil.), Stephansdom, Schönbrunn, Prater, kavárny
        Graz|Štýrský Hradec|druhé největší město, univerzity
        Linz|Linec|průmysl, Ars Electronica, Linzer Torte
        Salzburg|Salcburk|rodiště Mozarta, festival Salzburger Festspiele
        Innsbruck|Innsbruck|Alpy, dvakrát hostil zimní olympiádu (1964, 1976)
        Klagenfurt|Celovec|hlavní město Korutan u jezera Wörthersee
        Hallstatt|Hallstatt|vesnice u jezera, památka UNESCO
        Krems|Kremže|údolí Wachau, víno a meruňky`),
      nature: rows(`
        Řeky|Donau (Dunaj), Inn, Mur, Drau (Dráva), Enns, Salzach, Thaya (Dyje, hranice s Českem)
        Jezera|Neusiedler See (Neziderské, sdílené s Maďarskem), Attersee (největší jen rakouské), Bodensee, Wolfgangsee, Traunsee, Wörthersee
        Nejvyšší hora|Großglockner – 3 798 m (Vysoké Taury)
        Pohoří|Alpen (asi 60 % území), Hohe Tauern (Vysoké Taury), Ötztaler Alpen, Dachstein, Böhmerwald (Šumava)
        Ledovec|Pasterze pod Großglocknerem – největší v Rakousku
        Sousedé (8)|Deutschland, Tschechien, Slowakei, Ungarn, Slowenien, Italien, Schweiz, Liechtenstein`),
      trivia: [
        'Rakousko nemá moře, ale skoro dvě třetiny území tvoří Alpy.',
        'Do roku 1918 tvořilo Rakousko s Českými zeměmi jednu monarchii (Rakousko-Uhersko, od 1867).',
        'Ve Vídni je nejstarší zoo na světě: Tiergarten Schönbrunn (1752).',
        'Typické jídlo: Wiener Schnitzel, Tafelspitz, Kaiserschmarrn, Sachertorte, Apfelstrudel.',
        'Pozdrav „Grüß Gott“ je typický pro Rakousko a Bavorsko, mezi přáteli se říká „Servus“.'
      ]
    },
    {
      id: 'svycarsko', de: 'die Schweiz', cz: 'Švýcarsko', art: 'die', official: 'Schweizerische Eidgenossenschaft (CH = Confoederatio Helvetica)',
      flag: 'ch', capital: 'Bern', capitalCz: 'Bern',
      facts: rows(`
        Spolkové město|Bern – oficiálně „Bundesstadt“, ústava hlavní město neurčuje
        Rozloha|cca 41 300 km² (asi polovina Česka)
        Obyvatelé|cca 9 milionů
        Úřední jazyky|němčina (cca 62 %), francouzština (cca 23 %), italština (cca 8 %), rétorománština (méně než 1 %)
        Měna|švýcarský frank (CHF, Franken)
        Státní zřízení|spolková republika s přímou demokracií (časté referendum, Volksabstimmung)
        Vláda|Bundesrat – 7 rovnocenných členů; prezident se střídá každý rok
        Parlament|Bundesversammlung: Nationalrat a Ständerat
        Státní svátek|1. srpna – Bundesfeiertag (spojenectví kantonů v roce 1291)
        Členství|není v EU ani v NATO, je v Schengenu; trvalá neutralita
        Mezinárodní kód|CH, předvolba +41, doména .ch`),
      regionsTitle: '26 kantonů (Kantone)',
      regions: rows(`
        Zürich|Curych|Zürich
        Bern|Bern|Bern
        Luzern|Lucern|Luzern
        Uri|Uri|Altdorf
        Schwyz|Schwyz|Schwyz
        Obwalden|Obwalden|Sarnen
        Nidwalden|Nidwalden|Stans
        Glarus|Glarus|Glarus
        Zug|Zug|Zug
        Freiburg (Fribourg)|Fribourg|Freiburg
        Solothurn|Solothurn|Solothurn
        Basel-Stadt|Basilej-město|Basel (Basilej)
        Basel-Landschaft|Basilej-venkov|Liestal
        Schaffhausen|Schaffhausen|Schaffhausen
        Appenzell Ausserrhoden|Appenzell Ausserrhoden|Herisau
        Appenzell Innerrhoden|Appenzell Innerrhoden|Appenzell
        St. Gallen|St. Gallen|St. Gallen
        Graubünden|Graubünden|Chur
        Aargau|Aargau|Aarau
        Thurgau|Thurgau|Frauenfeld
        Tessin (Ticino)|Ticino|Bellinzona
        Waadt (Vaud)|Vaud|Lausanne
        Wallis (Valais)|Valais|Sitten (Sion)
        Neuenburg (Neuchâtel)|Neuchâtel|Neuenburg
        Genf (Genève)|Ženeva|Genf
        Jura|Jura|Delsberg (Delémont)`),
      regionsNote: 'Uri, Schwyz a Unterwalden (dnes Obwalden a Nidwalden) jsou tři „pra-kantony“, které se v roce 1291 spojily. V kantonu Graubünden se mluví i rétorománsky, v Ticinu italsky.',
      cities: rows(`
        Zürich|Curych|největší město, finanční centrum, ETH Zürich
        Genf|Ženeva|sídlo OSN v Evropě a Červeného kříže, mluví se francouzsky
        Basel|Basilej|na Rýně u hranic s Německem a Francií, chemie a farmacie
        Bern|Bern|spolkové město, Zytglogge (orloj), medvědi
        Lausanne|Lausanne|sídlo Mezinárodního olympijského výboru
        Luzern|Lucern|Kapellbrücke, Vierwaldstättersee
        Zermatt|Zermatt|pod Matterhornem, bez aut
        Davos|Davos|Světové ekonomické fórum (WEF)`),
      nature: rows(`
        Řeky|Rhein (Rýn, pramení ve Švýcarsku), Rhone (Rhôna), Aare (nejdelší řeka jen ve Švýcarsku), Inn, Ticino, Reuss
        Jezera|Genfersee (Ženevské, největší), Bodensee, Neuenburgersee (největší jen švýcarské), Vierwaldstättersee (Lucernské), Zürichsee, Lago Maggiore
        Nejvyšší hora|Dufourspitze – 4 634 m (masiv Monte Rosa)
        Známé hory|Matterhorn (4 478 m), Eiger, Mönch, Jungfrau, Pilatus, Säntis
        Krajina|Alpy (cca 60 %), Mittelland (náhorní plošina, kde žije většina lidí), Jura
        Vodopád|Rheinfall u Schaffhausenu – největší vodopád ve střední Evropě
        Sousedé (5)|Deutschland, Frankreich, Italien, Österreich, Liechtenstein`),
      trivia: [
        'Ve Švýcarsku se nepíše ß: místo „Straße“ píšou „Strasse“.',
        'Švýcaři mluví švýcarskou němčinou (Schwiizerdütsch); písemně ale používají spisovnou němčinu.',
        'Gotthardský úpatní tunel (57 km, 2016) je nejdelší železniční tunel na světě.',
        'Švýcarské symboly: čokoláda, sýr (Emmentaler, Gruyère), hodinky, kapesní nože, Wilhelm Tell.',
        'Švýcaři hlasují o zákonech v referendech i několikrát do roka.'
      ]
    },
    {
      id: 'lichtenstejnsko', de: 'Liechtenstein', cz: 'Lichtenštejnsko', art: '', official: 'Fürstentum Liechtenstein',
      flag: 'li', capital: 'Vaduz', capitalCz: 'Vaduz',
      facts: rows(`
        Hlavní město|Vaduz (největší obcí je ale Schaan)
        Rozloha|160 km² (menší než Praha)
        Obyvatelé|cca 40 000
        Úřední jazyk|němčina
        Měna|švýcarský frank (CHF)
        Státní zřízení|konstituční dědičná monarchie, knížectví (Fürstentum)
        Hlava státu|Fürst (kníže) z rodu Lichtenštejnů
        Parlament|Landtag (25 poslanců)
        Státní svátek|15. srpna – Staatsfeiertag
        Členství|EHP, Schengen; není v EU
        Mezinárodní kód|FL / LI, předvolba +423, doména .li`),
      regionsTitle: '11 obcí (Gemeinden)',
      regions: rows(`
        Vaduz|Vaduz|hlavní město
        Schaan|Schaan|největší obec
        Balzers|Balzers|hrad Gutenberg
        Triesen|Triesen|
        Triesenberg|Triesenberg|horská obec
        Eschen|Eschen|
        Mauren|Mauren|
        Gamprin|Gamprin|
        Ruggell|Ruggell|nejsevernější obec
        Schellenberg|Schellenberg|
        Planken|Planken|nejmenší obec`),
      regionsNote: 'Země se dělí na dvě historická území: Oberland (horní) a Unterland (dolní).',
      cities: rows(`
        Vaduz|Vaduz|zámek knížete nad městem, muzea umění
        Schaan|Schaan|největší obec, průmysl
        Malbun|Malbun|lyžařské středisko`),
      nature: rows(`
        Řeka|Rhein (Rýn) – tvoří hranici se Švýcarskem
        Nejvyšší hora|Grauspitz – 2 599 m (Rätikon)
        Krajina|údolí Rýna a Alpy
        Sousedé (2)|Schweiz, Österreich`),
      trivia: [
        'Lichtenštejnsko je jedna ze dvou zemí na světě, které jsou „dvojnásobně vnitrozemské“ (druhá je Uzbekistán).',
        'Rod Lichtenštejnů dlouho vlastnil velké statky na Moravě, například Lednici a Valtice.',
        'Země nemá vlastní armádu (od roku 1868).',
        'Je jedním z největších výrobců zubních náhrad na světě.'
      ]
    },
    {
      id: 'lucembursko', de: 'Luxemburg', cz: 'Lucembursko', art: '', official: 'Großherzogtum Luxemburg',
      flag: 'lu', capital: 'Luxemburg', capitalCz: 'Lucemburk',
      facts: rows(`
        Hlavní město|Luxemburg (Lucemburk)
        Rozloha|cca 2 590 km²
        Obyvatelé|cca 680 000, skoro polovina jsou cizinci
        Úřední jazyky|lucemburština (národní jazyk), francouzština a němčina
        Měna|euro (€)
        Státní zřízení|konstituční monarchie, velkovévodství (Großherzogtum)
        Hlava státu|Großherzog (velkovévoda)
        Parlament|Chambre des Députés (Poslanecká sněmovna)
        Státní svátek|23. června – Nationalfeiertag (oficiální narozeniny velkovévody)
        Členství|EU (zakládající člen), NATO, Schengen, eurozóna
        Mezinárodní kód|L / LU, předvolba +352, doména .lu`),
      regionsTitle: '12 kantonů (Kantone)',
      regions: rows(`
        Luxemburg|Lucemburk|
        Esch an der Alzette|Esch-sur-Alzette|druhé největší město
        Capellen|Capellen|
        Clerf|Clervaux|
        Diekirch|Diekirch|
        Echternach|Echternach|
        Grevenmacher|Grevenmacher|
        Mersch|Mersch|
        Redingen|Redange|
        Remich|Remich|vinařství u Mosely
        Vianden|Vianden|hrad Vianden
        Wiltz|Wiltz|`),
      regionsNote: 'Sever země se jmenuje Ösling (Éislek), jih Gutland.',
      cities: rows(`
        Luxemburg|Lucemburk|sídlo Evropského soudního dvora a Evropské investiční banky
        Esch an der Alzette|Esch-sur-Alzette|bývalé centrum ocelářství
        Schengen|Schengen|vesnice, kde byla v roce 1985 podepsána Schengenská dohoda
        Vianden|Vianden|hrad nad řekou Our`),
      nature: rows(`
        Řeky|Mosel (Mosela, hranice s Německem), Sauer (Sûre), Alzette, Our
        Nejvyšší bod|Kneiff – 560 m
        Krajina|Ardeny na severu (Ösling), zemědělský a vinařský jih (Gutland)
        Sousedé (3)|Belgien, Deutschland, Frankreich`),
      trivia: [
        'Lucembursko je jediné velkovévodství na světě.',
        'Od roku 2020 je veškerá veřejná doprava v celé zemi zdarma.',
        'Patří mezi země s nejvyšším HDP na obyvatele na světě.',
        'Lucemburkové měli i českého krále: Jan Lucemburský byl otcem Karla IV.'
      ]
    }
  ];

  const other = rows(`
    Südtirol (Jižní Tyrolsko)|Itálie|cca 70 % obyvatel mluví německy, hlavní město Bozen (Bolzano), do roku 1919 součást Rakouska
    Ostbelgien (Východní Belgie)|Belgie|Deutschsprachige Gemeinschaft, centrum Eupen; němčina je v Belgii úředním jazykem
    Elsass a Lothringen (Alsasko a Lotrinsko)|Francie|dialekty němčiny (elsässisch), dnes převládá francouzština
    Nordschleswig (Severní Šlesvicko)|Dánsko|německá menšina
    Opolské Slezsko|Polsko|německá menšina, dvojjazyčné názvy obcí
    Česko|Česko|německá menšina; do roku 1945 žily v Česku asi 3 miliony Němců (Sudety)`);

  const people = rows(`
    Johann Wolfgang von Goethe|1749–1832|Deutschland|básník a spisovatel (Faust), podle něj se jmenuje Goethe-Institut
    Friedrich Schiller|1759–1805|Deutschland|básník a dramatik, Óda na radost (hymna EU)
    Wolfgang Amadeus Mozart|1756–1791|Österreich|skladatel ze Salcburku, Don Giovanni měl premiéru v Praze
    Ludwig van Beethoven|1770–1827|Deutschland|skladatel z Bonnu, 9. symfonie
    Johann Sebastian Bach|1685–1750|Deutschland|barokní skladatel, působil v Lipsku
    Franz Kafka|1883–1924|Česko|pražský spisovatel, psal německy (Proměna, Proces)
    Sigmund Freud|1856–1939|Österreich|zakladatel psychoanalýzy, narodil se v Příboře
    Albert Einstein|1879–1955|Deutschland|fyzik z Ulmu, teorie relativity; učil i v Praze
    Martin Luther|1483–1546|Deutschland|reformace (1517), přeložil Bibli do němčiny
    Johannes Gutenberg|kolem 1400–1468|Deutschland|knihtisk s pohyblivými literami, Mohuč
    Brüder Grimm|19. století|Deutschland|sbírka pohádek (Sněhurka, Popelka) a německý slovník
    Karl Benz|1844–1929|Deutschland|první automobil (1886)
    Immanuel Kant|1724–1804|Deutschland|filozof z Královce
    Karl Marx|1818–1883|Deutschland|filozof a ekonom (Kapitál)
    Johann Strauss (syn)|1825–1899|Österreich|„král valčíku“, Na krásném modrém Dunaji
    Gustav Klimt|1862–1918|Österreich|malíř vídeňské secese (Polibek)
    Ferdinand Porsche|1875–1951|Česko / Österreich|konstruktér aut, narodil se ve Vratislavicích u Liberce
    Wilhelm Tell|legenda|Schweiz|národní hrdina, výstřel na jablko
    Henri Dunant|1828–1910|Schweiz|zakladatel Červeného kříže, první Nobelova cena míru
    Roger Federer|*1981|Schweiz|tenista, 20 grandslamových titulů
    Arnold Schwarzenegger|*1947|Österreich|herec a kulturista ze Štýrska, guvernér Kalifornie`);

  const history = rows(`
    800|Karel Veliký (Karl der Große) korunován císařem
    962|Ota I. – začátek Svaté říše římské (Heiliges Römisches Reich)
    1291|Spojenectví kantonů Uri, Schwyz a Unterwalden – vznik Švýcarska
    1348|Karel IV. zakládá v Praze první univerzitu ve střední Evropě
    kolem 1450|Gutenberg vynalézá knihtisk
    1517|Martin Luther a začátek reformace
    1618–1648|Třicetiletá válka (začala pražskou defenestrací)
    1806|Zánik Svaté říše římské
    1815|Vídeňský kongres
    1867|Vznik Rakouska-Uherska
    1871|Sjednocení Německa, Německé císařství (Bismarck)
    1914–1918|První světová válka, rozpad Rakouska-Uherska
    1918|Vznik Republiky Rakousko (a Československa)
    1933|Hitler se stává kancléřem
    1938|Anšlus Rakouska a Mnichovská dohoda
    1939–1945|Druhá světová válka
    1949|Vznik dvou německých států: BRD a DDR
    1955|Rakouská státní smlouva a neutralita
    1961|Stavba Berlínské zdi
    1989|9. listopadu pád Berlínské zdi
    1990|3. října sjednocení Německa
    1995|Rakousko vstupuje do EU
    2002|Euro v hotovosti v Německu, Rakousku a Lucembursku`);

  const holidays = rows(`
    Silvester / Neujahr|31. 12. / 1. 1.|ohňostroje, lití olova nebo vosku (Bleigießen), přání „Guten Rutsch!“
    Heilige Drei Könige|6. 1.|Tři králové; v Rakousku a části Německa státní svátek
    Karneval / Fasching / Fastnacht|leden až únor|masopust: Köln, Mainz, Düsseldorf, Basler Fasnacht, „Helau!“ a „Alaaf!“
    Ostern|březen nebo duben|Velikonoce: Osterhase (velikonoční zajíček) nosí vajíčka, Ostereier suchen
    Tag der Arbeit / Maibaum|1. 5.|svátek práce, stavění máje
    Muttertag|2. neděle v květnu|Den matek
    Pfingsten|50 dní po Velikonocích|Letnice, dvoudenní svátek
    Bundesfeiertag (CH)|1. 8.|švýcarský státní svátek, ohně a lampiony
    Oktoberfest|konec září – začátek října|Mnichov, největší pivní slavnost na světě (od 1810)
    Tag der Deutschen Einheit|3. 10.|německý státní svátek
    Nationalfeiertag (AT)|26. 10.|rakouský státní svátek
    Sankt Martin|11. 11.|lampionové průvody dětí (Laternenumzug), pečená husa
    Advent|4 neděle před Vánoci|Adventskranz, Adventskalender, vánoční trhy (Weihnachtsmarkt)
    Nikolaustag|6. 12.|Mikuláš nadělí do bot; v Rakousku a Bavorsku chodí Krampus
    Weihnachten|24.–26. 12.|Heiligabend (Štědrý večer); dárky nosí Christkind (jih) nebo Weihnachtsmann (sever)`);

  /* němčina v Německu, Rakousku a Švýcarsku */
  const variants = rows(`
    Kartoffel|Erdapfel|Kartoffel (Härdöpfel)|brambora
    Tomate|Paradeiser|Tomate|rajče
    Sahne|Schlagobers / Obers|Rahm|smetana
    Brötchen|Semmel|Brötchen / Weggli|houska, žemle
    Aprikose|Marille|Aprikose|meruňka
    Quark|Topfen|Quark|tvaroh
    Pfannkuchen|Palatschinke|Omelette / Crêpe|palačinka
    Hackfleisch|Faschiertes|Hackfleisch|mleté maso
    Blumenkohl|Karfiol|Blumenkohl|květák
    Johannisbeere|Ribisel|Johannisbeere / Meertrübeli|rybíz
    Mais|Kukuruz|Mais|kukuřice
    Januar|Jänner|Januar|leden
    Tüte|Sackerl|Sack / Säckli|sáček, taška
    Fahrrad|Fahrrad / Radl|Velo|jízdní kolo
    Krankenhaus|Spital / Krankenhaus|Spital|nemocnice
    Bürgersteig|Gehsteig|Trottoir|chodník
    Geldbeutel|Geldbörse / Börserl|Portemonnaie|peněženka
    Abitur|Matura|Matura|maturita
    Treppe|Stiege|Treppe|schody
    Schrank|Kasten|Schrank / Kasten|skříň
    parken|parken|parkieren|parkovat
    grillen|grillen|grillieren|grilovat
    Guten Tag / Hallo|Grüß Gott / Servus|Grüezi / Hoi|dobrý den / ahoj
    Tschüss|Servus / Baba|Uf Wiederluege / Ade / Tschau|nashle, čau
    Danke|Danke|Merci / Danke|děkuju
    Straße|Straße|Strasse (bez ß)|ulice`);

  /* obyvatelé a přídavná jména */
  const nations = rows(`
    Deutschland|der Deutsche|die Deutsche|deutsch|Deutsch
    Österreich|der Österreicher|die Österreicherin|österreichisch|Deutsch
    die Schweiz|der Schweizer|die Schweizerin|schweizerisch|Deutsch, Französisch, Italienisch, Rätoromanisch
    Liechtenstein|der Liechtensteiner|die Liechtensteinerin|liechtensteinisch|Deutsch
    Luxemburg|der Luxemburger|die Luxemburgerin|luxemburgisch|Luxemburgisch, Französisch, Deutsch
    Tschechien|der Tscheche|die Tschechin|tschechisch|Tschechisch
    die Slowakei|der Slowake|die Slowakin|slowakisch|Slowakisch
    Polen|der Pole|die Polin|polnisch|Polnisch
    Ungarn|der Ungar|die Ungarin|ungarisch|Ungarisch
    Frankreich|der Franzose|die Französin|französisch|Französisch
    Italien|der Italiener|die Italienerin|italienisch|Italienisch
    Dänemark|der Däne|die Dänin|dänisch|Dänisch
    die Niederlande|der Niederländer|die Niederländerin|niederländisch|Niederländisch
    Belgien|der Belgier|die Belgierin|belgisch|Niederländisch, Französisch, Deutsch
    Slowenien|der Slowene|die Slowenin|slowenisch|Slowenisch
    Spanien|der Spanier|die Spanierin|spanisch|Spanisch
    England|der Engländer|die Engländerin|englisch|Englisch
    Russland|der Russe|die Russin|russisch|Russisch
    die Ukraine|der Ukrainer|die Ukrainerin|ukrainisch|Ukrainisch
    die Türkei|der Türke|die Türkin|türkisch|Türkisch`);

  /* česká místa německy */
  const czech = rows(`
    Tschechien|Česko
    Böhmen|Čechy
    Mähren|Morava
    Schlesien|Slezsko
    Prag|Praha
    Brünn|Brno
    Pilsen|Plzeň
    Ostrau|Ostrava
    Olmütz|Olomouc
    Budweis|České Budějovice
    Reichenberg|Liberec
    Karlsbad|Karlovy Vary
    Marienbad|Mariánské Lázně
    Eger|Cheb
    Aussig|Ústí nad Labem
    Iglau|Jihlava
    Znaim|Znojmo
    Krumau|Český Krumlov
    Königgrätz|Hradec Králové
    Moldau|Vltava
    Elbe|Labe
    March|Morava (řeka)
    Thaya|Dyje
    Oder|Odra
    Riesengebirge|Krkonoše
    Böhmerwald|Šumava
    Erzgebirge|Krušné hory
    Schneekoppe|Sněžka`);

  const phrases = rows(`
    Ich komme aus Tschechien.|Jsem z Česka.
    Ich wohne in Prag.|Bydlím v Praze.
    Ich fahre nach Deutschland / nach Österreich.|Jedu do Německa / do Rakouska.
    Ich fahre in die Schweiz.|Jedu do Švýcarska. (země se členem: in die)
    Ich war in der Schweiz.|Byl(a) jsem ve Švýcarsku.
    Er kommt aus der Slowakei.|Je ze Slovenska.
    Wien liegt an der Donau.|Vídeň leží na Dunaji.
    Hamburg liegt im Norden Deutschlands.|Hamburk leží na severu Německa.
    München ist die Hauptstadt von Bayern.|Mnichov je hlavní město Bavorska.
    Österreich grenzt an Tschechien.|Rakousko sousedí s Českem.
    Die Zugspitze ist der höchste Berg Deutschlands.|Zugspitze je nejvyšší hora Německa.
    Deutschland hat etwa 83 Millionen Einwohner.|Německo má asi 83 milionů obyvatel.
    Im Süden gibt es die Alpen.|Na jihu jsou Alpy.
    Die Schweiz hat vier Landessprachen.|Švýcarsko má čtyři národní jazyky.`);

  const geoWords = rows(`
    das Land, die Länder|země, stát
    das Bundesland|spolková země
    der Kanton|kanton
    die Hauptstadt|hlavní město
    die Grenze|hranice
    der Nachbar / das Nachbarland|soused / sousední země
    der Einwohner|obyvatel
    die Fläche|rozloha
    der Fluss|řeka
    der See|jezero
    die See / das Meer|moře
    die Insel|ostrov
    die Küste|pobřeží
    der Berg / das Gebirge|hora / pohoří
    der Gipfel|vrchol
    das Tal|údolí
    der Wald|les
    die Ebene|rovina, nížina
    der Gletscher|ledovec
    der Norden / Süden / Osten / Westen|sever / jih / východ / západ
    nördlich von|severně od
    liegen an + Dat.|ležet na (řece, moři)
    grenzen an + Akk.|sousedit s
    fließen|téct
    münden in + Akk.|ústit do`);

  return { countries, other, people, history, holidays, variants, nations, czech, phrases, geoWords };
})();

/* Témata zeměpisu (stránky /zemepis/t/…) */
window.GEO_TOPICS = [
  { id: 'nemcina-v-zemich', icon: 'message', title: 'Němčina v Rakousku a ve Švýcarsku', summary: 'Paradeiser, Grüezi, Velo: slova, která se liší podle země.' },
  { id: 'obyvatele', icon: 'users', title: 'Země, obyvatelé a jazyky', summary: 'der Österreicher, die Französin, in die Schweiz.' },
  { id: 'cesko-nemecky', icon: 'pin', title: 'Česko německy', summary: 'Prag, Brünn, Moldau, Riesengebirge a další.' },
  { id: 'svatky', icon: 'gift', title: 'Svátky a tradice', summary: 'Advent, Nikolaus, Fasching, Oktoberfest, St. Martin.' },
  { id: 'historie', icon: 'clock', title: 'Historie v kostce', summary: 'Od Karla Velikého po sjednocení Německa.' },
  { id: 'osobnosti', icon: 'star', title: 'Slavné osobnosti', summary: 'Goethe, Mozart, Kafka, Einstein, Federer.' },
  { id: 'slovicka', icon: 'globe', title: 'Zeměpisná slovíčka a věty', summary: 'der Fluss, die Grenze, liegen an, grenzen an.' },
  { id: 'dalsi-oblasti', icon: 'landmark', title: 'Kde dalšího se mluví německy', summary: 'Jižní Tyrolsko, Východní Belgie, Alsasko.' }
];
