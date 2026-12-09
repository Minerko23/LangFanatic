/* Rozšíření zeměpisu: další města, fakta, osobnosti, svátky a slovíčka */
(() => {
  const G = window.GEO; if (!G) return;
  const rows = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
  const add = (arr, s) => arr.push(...rows(s));
  const C = id => G.countries.find(c => c.id === id);

  add(C('nemecko').cities, `
    Bremen|Brémy|hanzovní město, Brémští muzikanti
    Hannover|Hannover|hlavní město Dolního Saska, veletrhy
    Essen|Essen|Porúří, bývalé centrum těžby uhlí, Zollverein (UNESCO)
    Dortmund|Dortmund|fotbal (Borussia Dortmund), pivo
    Freiburg im Breisgau|Freiburg|„zelené město“ v Černém lese, univerzita
    Potsdam|Postupim|zámek Sanssouci, Postupimská konference 1945
    Weimar|Výmar|Goethe a Schiller, Bauhaus, Výmarská republika
    Rostock|Rostock|přístav u Baltského moře
    Regensburg|Řezno|středověké staré město, Kamenný most přes Dunaj
    Aachen|Cáchy|sídlo Karla Velikého, katedrála (UNESCO)`);
  add(C('nemecko').nature, `
    Národní parky|Bayerischer Wald (nejstarší, 1970), Sächsische Schweiz, Wattenmeer (Waddenské moře, UNESCO), Harz
    Kanál|Nord-Ostsee-Kanal (Kielský průplav) – nejfrekventovanější umělá vodní cesta na světě`);
  C('nemecko').trivia.push(
    'Berlín je hlavním městem znovu od roku 1990, vláda se z Bonnu přestěhovala v roce 1999.',
    'Kolínská katedrála se stavěla přes 600 let (1248–1880).',
    'Německo má nejvíc obyvatel z celé EU a je její největší ekonomikou.',
    'Na Velikonoce, Vánoce i Silvestr má většina obchodů v Německu zavřeno, v neděli také.',
    'Nejvyšší budova Německa je Commerzbank Tower ve Frankfurtu, nejvyšší stavba berlínská televizní věž (368 m).');

  add(C('rakousko').cities, `
    Bregenz|Bregenz|hlavní město Vorarlberska, festival na jezerní scéně
    Eisenstadt|Eisenstadt|hlavní město Burgenlandu, skladatel Joseph Haydn
    St. Pölten|Sankt Pölten|nejmladší zemské hlavní město (od 1986)
    Melk|Melk|barokní klášter nad Dunajem
    Kitzbühel|Kitzbühel|lyžování, závod Hahnenkamm
    Wels|Wels|druhé největší město Horních Rakous
    Villach|Beljak|Korutany, blízko hranic s Itálií a Slovinskem`);
  add(C('rakousko').nature, `
    Národní parky|Hohe Tauern (největší ve střední Evropě), Neusiedler See – Seewinkel, Donau-Auen, Thayatal (navazuje na české Podyjí)
    Vinařské oblasti|Wachau, Weinviertel, Burgenland, Steiermark`);
  C('rakousko').trivia.push(
    'Habsburkové vládli z Vídně přes 600 let, Marie Terezie byla i českou královnou.',
    'Vídeň pravidelně vyhrává žebříčky měst s nejvyšší kvalitou života.',
    'Rakouský Silvestr patří Vídeňským filharmonikům: jejich Novoroční koncert sleduje celý svět.',
    'Rakousko a Česko spojuje přes 460 km společné hranice.',
    'Vídeňská kavárenská kultura je zapsaná na seznamu nehmotného dědictví UNESCO v Rakousku.');

  add(C('svycarsko').cities, `
    Winterthur|Winterthur|šesté největší město, průmysl a muzea
    St. Gallen|St. Gallen|klášterní knihovna (UNESCO)
    Lugano|Lugano|italsky mluvící Ticino, jezero Lugano
    Interlaken|Interlaken|mezi dvěma jezery, výchozí bod do Alp (Jungfrau)
    Montreux|Montreux|jazzový festival u Ženevského jezera
    Grindelwald|Grindelwald|horská vesnice pod Eigerem`);
  add(C('svycarsko').nature, `
    Národní park|Schweizerischer Nationalpark v Graubündenu (jediný, od 1914)
    Ledovec|Aletschgletscher – největší ledovec v Alpách (UNESCO)`);
  C('svycarsko').trivia.push(
    'Švýcarsko nemá jednu hlavu státu: sedmičlenná vláda (Bundesrat) se rozhoduje společně.',
    'V Ženevě sídlí CERN, kde vznikl World Wide Web (1989).',
    'Švýcarsko má jednu z nejhustších železničních sítí a vlaky jezdí na minutu přesně.',
    'Ženy získaly ve Švýcarsku volební právo na celostátní úrovni až v roce 1971.',
    'Švýcarská garda chrání papeže ve Vatikánu už od roku 1506.');

  add(C('lichtenstejnsko').nature, `
    Pohoří|Rätikon (část Alp)
    Lyžování|Malbun – jediné lyžařské středisko země`);
  C('lichtenstejnsko').trivia.push(
    'Lichtenštejnsko je šestá nejmenší země světa.',
    'Je to jedna z mála zemí, kde je víc registrovaných firem než obyvatel.',
    'Celou zemi lze projet autem asi za půl hodiny.');

  add(C('lucembursko').nature, `
    Údolí|Müllerthal – „Malé lucemburské Švýcarsko“ se skalami
    Víno|Údolí Mosely – suchá bílá vína a crémant`);
  C('lucembursko').trivia.push(
    'Lucemburk je spolu s Bruselem a Štrasburkem jedním ze tří sídel institucí EU.',
    'Většina obyvatel mluví třemi i čtyřmi jazyky: lucembursky, francouzsky, německy a často i anglicky.',
    'Staré město a opevnění Lucemburku jsou na seznamu UNESCO.');

  add(G.people, `
    Joseph Haydn|1732–1809|Österreich|skladatel, autor melodie dnešní německé hymny
    Franz Schubert|1797–1828|Österreich|skladatel písní, Nedokončená symfonie
    Richard Wagner|1813–1883|Deutschland|operní skladatel, festival v Bayreuthu
    Gregor Mendel|1822–1884|Česko|zakladatel genetiky, působil v Brně a psal německy
    Rainer Maria Rilke|1875–1926|Česko|básník narozený v Praze
    Bertha von Suttner|1843–1914|Österreich|první žena s Nobelovou cenou míru, narozená v Praze
    Thomas Mann|1875–1955|Deutschland|spisovatel (Buddenbrookovi), Nobelova cena
    Hermann Hesse|1877–1962|Deutschland / Schweiz|spisovatel (Siddhártha, Stepní vlk)
    Max Planck|1858–1947|Deutschland|fyzik, kvantová teorie
    Wilhelm Conrad Röntgen|1845–1923|Deutschland|objevil rentgenové záření
    Hildegard von Bingen|1098–1179|Deutschland|abatyše, lékařka a skladatelka
    Marlene Dietrich|1901–1992|Deutschland|herečka a zpěvačka
    Konrad Adenauer|1876–1967|Deutschland|první spolkový kancléř
    Paracelsus|1493–1541|Schweiz|lékař a alchymista`);

  add(G.history, `
    1386|Založena univerzita v Heidelbergu
    1555|Augsburský náboženský mír
    1740–1780|Vláda Marie Terezie
    1848|Revoluce v německých zemích a v Rakousku
    1919|Výmarská republika a Saint-Germainská smlouva
    1957|Římské smlouvy: Německo a Lucembursko zakládají EHS
    1972|Olympijské hry v Mnichově
    2004|Česko vstupuje do EU, hranice s Německem a Rakouskem se otevírají
    2007|Česko vstupuje do Schengenu, konec kontrol na hranicích
    2014|Německo vyhrává mistrovství světa ve fotbale (Brazílie)`);

  add(G.holidays, `
    Fronleichnam|květen nebo červen (čtvrtek)|Boží tělo, procesí; svátek v katolických oblastech
    Christi Himmelfahrt|40 dní po Velikonocích|Nanebevstoupení Páně, v Německu i „Vatertag“
    Allerheiligen|1. 11.|Všech svatých, návštěva hřbitovů; svátek na jihu
    Reformationstag|31. 10.|Den reformace, svátek v protestantských zemích
    Almabtrieb|září|slavnostní sehnání krav z hor, krávy ozdobené květinami
    Krampuslauf|začátek prosince|průvody čertů Krampusů v Rakousku a Bavorsku
    Sechseläuten|duben|curyšský jarní svátek, pálení sněhuláka Böögg
    Walpurgisnacht|30. 4.|Valpuržina noc, slavnosti v pohoří Harz`);

  add(G.variants, `
    Brathähnchen|Brathendl / Grillhendl|Poulet|pečené kuře
    Meerrettich|Kren|Meerrettich|křen
    Stuhl|Sessel|Stuhl|židle
    Sessel|Fauteuil|Sessel / Fauteuil|křeslo
    Tischler|Tischler|Schreiner|truhlář
    Sprudel|Soda / Mineralwasser|Mineralwasser|minerálka
    Frikadelle|Fleischlaibchen|Hacktätschli|karbanátek
    Mülleimer|Mistkübel|Kübel / Abfalleimer|odpadkový koš
    Kneipe|Beisl|Beiz|hospoda
    Ausweis|Ausweis|Identitätskarte (ID)|průkaz
    Handy|Handy|Natel / Handy|mobil
    Topf|Häfen|Pfanne / Topf|hrnec
    zu Hause|daheim|daheim|doma`);

  add(G.czech, `
    Mährisch-Ostrau|Moravská Ostrava
    Troppau|Opava
    Teplitz|Teplice
    Gablonz|Jablonec nad Nisou
    Leitmeritz|Litoměřice
    Kuttenberg|Kutná Hora
    Pardubitz|Pardubice
    Komotau|Chomutov
    Brüx|Most
    Trautenau|Trutnov
    Nikolsburg|Mikulov
    Joachimsthal|Jáchymov
    Iser|Jizera
    Eger (Fluss)|Ohře
    Altvatergebirge|Jeseníky`);

  add(G.geoWords, `
    die Halbinsel|poloostrov
    die Bucht|záliv, zátoka
    die Mündung|ústí
    die Quelle|pramen
    der Kanal|průplav, kanál
    der Pass|průsmyk
    die Hochebene|náhorní plošina
    der Vulkan|sopka
    die Landschaft|krajina
    die Region|oblast
    die Bevölkerung|obyvatelstvo
    dicht besiedelt|hustě osídlený
    die Himmelsrichtung|světová strana`);

  add(G.phrases, `
    Der Rhein fließt in die Nordsee.|Rýn se vlévá do Severního moře.
    Die Elbe entspringt in Tschechien.|Labe pramení v Česku.
    Bayern ist das größte Bundesland.|Bavorsko je největší spolková země.
    Die Schweiz ist kein Mitglied der EU.|Švýcarsko není členem EU.
    Liechtenstein liegt zwischen der Schweiz und Österreich.|Lichtenštejnsko leží mezi Švýcarskem a Rakouskem.
    In Luxemburg spricht man drei Sprachen.|V Lucembursku se mluví třemi jazyky.
    Wien ist die Hauptstadt Österreichs.|Vídeň je hlavní město Rakouska.`);

  add(G.other, `
    Namibie|Namibie|němčina je jazyk menšiny, německé názvy měst (Lüderitz, Swakopmund)
    Jižní Amerika|Brazílie, Argentina, Chile, Paraguay|potomci německých přistěhovalců, např. dialekt Riograndenser Hunsrückisch
    USA|USA|Amišové v Pensylvánii mluví „Pennsylvania Dutch“, starou formou němčiny`);
})();
