/* Další situace ze života – B1 a B2 */
S({ level:'B1', id:'autopujcovna', icon:'car', title:'V autopůjčovně', summary:'Půjčit auto, pojištění, palivo a vrácení.',
roles:{M:'Půjčovna',Z:'Ty'},
dialog:`M|Guten Tag! Haben Sie reserviert?|Dobrý den! Máte rezervaci?
Z|Ja, auf den Namen Malý. Ein Kleinwagen für fünf Tage.|Ano, na jméno Malý. Malé auto na pět dní.
M|Richtig. Ich bräuchte Ihren Führerschein und eine Kreditkarte.|Správně. Potřeboval bych váš řidičák a kreditní kartu.
Z|Hier, bitte. Ist eine Vollkaskoversicherung dabei?|Tady, prosím. Je v tom havarijní pojištění?
M|Nur Teilkasko. Vollkasko ohne Selbstbeteiligung kostet 12 Euro pro Tag extra.|Jen částečné. Plné bez spoluúčasti stojí 12 eur na den navíc.
Z|Das nehme ich, sicher ist sicher.|To beru, jistota je jistota.
M|Der Tank ist voll. Bitte geben Sie das Auto auch vollgetankt zurück.|Nádrž je plná. Vraťte prosím auto také s plnou nádrží.
Z|Und wenn ich nicht volltanke?|A když nenatankuju?
M|Dann berechnen wir den Kraftstoff plus eine Servicegebühr.|Pak účtujeme palivo plus servisní poplatek.
Z|Verstanden. Gibt es eine Kilometerbegrenzung?|Rozumím. Je tam omezení kilometrů?
M|Nein, unbegrenzte Kilometer. Hier ist der Schlüssel, der Wagen steht auf Platz 23.|Ne, kilometry neomezené. Tady je klíč, auto stojí na místě 23.
Z|Ich möchte vorher noch die Kratzer dokumentieren.|Chtěl bych předtím ještě zdokumentovat škrábance.`,
phrases:`Ich bräuchte …|Potřeboval(a) bych …
die Vollkaskoversicherung|havarijní pojištění (plné)
die Selbstbeteiligung|spoluúčast
vollgetankt zurückgeben|vrátit s plnou nádrží
die Kilometerbegrenzung|omezení kilometrů
unbegrenzt|neomezený
der Kratzer|škrábanec
die Kaution|záloha, kauce
das Navi|navigace
die Abgabe|vrácení (auta)`,
tip:'Před odjezdem auto vyfoť ze všech stran. Při vrácení se pak nikdo nebude hádat, jestli škrábanec udělal ty.',
exercises:[
 C('„Selbstbeteiligung“ je:',['spoluúčast','pojištění','kauce']),
 C('Auto vrátíš s plnou nádrží:',['vollgetankt','leer getankt','halb tankt']),
 C('Zdvořile: „Potřeboval bych…“',['Ich bräuchte …','Ich brauchte …','Ich gebraucht …'],'„bräuchte“ je konjunktiv II, „brauchte“ je minulý čas.'),
 I('Gibt es eine ___? (omezení kilometrů)','Kilometerbegrenzung'),
 O('Ich möchte die Kratzer dokumentieren.'),
 M([['Führerschein','řidičský průkaz'],['Kratzer','škrábanec'],['Kaution','kauce'],['unbegrenzt','neomezený']])
]});

S({ level:'B1', id:'zubar', icon:'pulse', title:'U zubaře', summary:'Bolest zubu, vyšetření a domluva dalšího termínu.',
roles:{A:'Zubařka',Z:'Ty'},
dialog:`A|Was führt Sie zu mir?|Co vás ke mně přivádí?
Z|Ich habe seit drei Tagen starke Zahnschmerzen unten links.|Tři dny mě silně bolí zub vlevo dole.
A|Ist es eher ein stechender oder ein pochender Schmerz?|Je to spíš bodavá, nebo pulzující bolest?
Z|Pochend. Und bei kalten Getränken wird es schlimmer.|Pulzující. A u studených nápojů je to horší.
A|Ich schaue mir das mal an. Bitte den Mund weit öffnen.|Podívám se na to. Otevřete prosím široce ústa.
Z|Ist es schlimm?|Je to zlé?
A|Sie haben ein Loch. Wir müssen eine Füllung machen.|Máte kaz. Musíme udělat plombu.
Z|Tut das weh?|Bude to bolet?
A|Keine Sorge, Sie bekommen eine Betäubung.|Nebojte, dostanete umrtvení.
Z|Übernimmt die Krankenkasse die Kosten?|Hradí to pojišťovna?
A|Die normale Füllung ja. Für eine Keramikfüllung zahlen Sie selbst.|Běžnou plombu ano. Keramickou si platíte sám.
Z|Dann die normale, bitte.|Tak tu běžnou, prosím.`,
phrases:`Was führt Sie zu mir?|Co vás ke mně přivádí?
Zahnschmerzen|bolest zubu
stechend / pochend|bodavý / pulzující
das Loch|kaz (díra)
die Füllung|plomba
die Betäubung|umrtvení
den Mund öffnen|otevřít ústa
ziehen|vytrhnout (zub)
das Zahnfleisch|dáseň
die Zahnreinigung|dentální hygiena`,
tip:'Bolest popisuj přesně: wo (kde), seit wann (od kdy), wie (jaká). Lékař tě pak rychleji pochopí.',
exercises:[
 C('Bolí tě zub tři dny:',['Ich habe seit drei Tagen Zahnschmerzen.','Ich habe vor drei Tagen Zahnschmerzen.','Ich habe für drei Tage Zahnschmerzen.']),
 C('„die Betäubung“ je:',['umrtvení','plomba','rentgen']),
 C('Hradí to pojišťovna?',['Übernimmt die Krankenkasse die Kosten?','Bezahlt die Krankenkasse das Kosten?','Nimmt die Krankenkasse über?']),
 I('Wir müssen eine ___ machen. (plomba)','Füllung'),
 O('Bei kalten Getränken wird es schlimmer.'),
 M([['Zahnfleisch','dáseň'],['ziehen','vytrhnout'],['pochend','pulzující'],['Loch','kaz']])
]});

S({ level:'B1', id:'ztrata', icon:'wallet', title:'Ztracená peněženka na policii', summary:'Nahlásit ztrátu, popsat věc a co v ní bylo.',
roles:{P:'Policista',Z:'Ty'},
dialog:`Z|Guten Tag, ich möchte einen Verlust melden. Ich habe meine Geldbörse verloren.|Dobrý den, chci nahlásit ztrátu. Ztratil jsem peněženku.
P|Wann und wo ist das passiert?|Kdy a kde se to stalo?
Z|Heute Vormittag, wahrscheinlich in der Straßenbahn Linie 6.|Dnes dopoledne, pravděpodobně v tramvaji číslo 6.
P|Kann es sein, dass sie gestohlen wurde?|Je možné, že vám ji ukradli?
Z|Das weiß ich nicht genau. Es war sehr voll.|To přesně nevím. Bylo tam hodně plno.
P|Wie sieht die Geldbörse aus?|Jak peněženka vypadá?
Z|Sie ist aus braunem Leder, ziemlich klein.|Je z hnědé kůže, docela malá.
P|Was war drin?|Co v ní bylo?
Z|Mein Personalausweis, zwei Bankkarten und ungefähr 50 Euro.|Občanka, dvě platební karty a asi 50 eur.
P|Haben Sie die Karten schon sperren lassen?|Už jste nechal karty zablokovat?
Z|Ja, sofort. Was muss ich wegen des Ausweises machen?|Ano, hned. Co mám udělat kvůli občance?
P|Wenden Sie sich an Ihre Botschaft. Hier ist die Bestätigung über die Anzeige.|Obraťte se na velvyslanectví. Tady je potvrzení o oznámení.`,
phrases:`einen Verlust melden|nahlásit ztrátu
verlieren – verloren|ztratit
stehlen – gestohlen|ukrást
die Geldbörse|peněženka
Wie sieht … aus?|Jak … vypadá?
aus Leder|z kůže
die Karte sperren lassen|nechat zablokovat kartu
die Anzeige|oznámení, trestní oznámení
das Fundbüro|ztráty a nálezy
die Botschaft|velvyslanectví`,
tip:'Ztracené věci se v Německu často dostanou do „Fundbüro“ (ztráty a nálezy). Zkus tam zavolat i za pár dní.',
exercises:[
 C('Chceš nahlásit ztrátu:',['Ich möchte einen Verlust melden.','Ich möchte einen Verlust machen.','Ich will verloren sagen.']),
 C('Peněženka je z kůže:',['Sie ist aus Leder.','Sie ist von Leder gemacht.','Sie ist mit Leder.']),
 C('„das Fundbüro“ je:',['ztráty a nálezy','policejní stanice','banka']),
 I('Ich habe die Karten ___ lassen. (zablokovat)','sperren'),
 O('Ich habe meine Geldbörse verloren.'),
 M([['stehlen','ukrást'],['verlieren','ztratit'],['Botschaft','velvyslanectví'],['Bestätigung','potvrzení']])
]});

S({ level:'B1', id:'sousede', icon:'home', title:'Hlučný soused', summary:'Zdvořile si postěžovat a najít společné řešení.',
roles:{N:'Soused',Z:'Ty'},
dialog:`Z|Hallo, entschuldigen Sie die Störung. Ich wohne direkt unter Ihnen.|Dobrý den, promiňte, že ruším. Bydlím přímo pod vámi.
N|Ah, hallo! Was gibt's?|Aha, dobrý den! Co se děje?
Z|Gestern war es bis zwei Uhr nachts sehr laut. Ich konnte nicht schlafen.|Včera byl až do dvou do rána velký hluk. Nemohl jsem spát.
N|Oh, das tut mir leid. Wir hatten eine Geburtstagsparty.|Ach, to mě mrzí. Měli jsme narozeninovou oslavu.
Z|Das verstehe ich natürlich. Aber ab 22 Uhr ist eigentlich Nachtruhe.|To samozřejmě chápu. Ale od 22 hodin je vlastně noční klid.
N|Sie haben recht. Das nächste Mal sage ich vorher Bescheid.|Máte pravdu. Příště dám předem vědět.
Z|Das wäre nett. Dann kann ich mich darauf einstellen.|To by bylo milé. Pak se na to můžu připravit.
N|Und wenn es wieder zu laut ist, klingeln Sie einfach.|A kdyby byl zase hluk, klidně zazvoňte.
Z|Mache ich. Danke für Ihr Verständnis!|To udělám. Děkuji za pochopení!
N|Gern. Und nochmals Entschuldigung.|Rádo se stalo. A ještě jednou se omlouvám.`,
phrases:`Entschuldigen Sie die Störung.|Promiňte, že ruším.
Es war sehr laut.|Byl velký hluk.
die Nachtruhe|noční klid
Sie haben recht.|Máte pravdu.
Bescheid sagen|dát vědět
Das wäre nett.|To by bylo milé.
sich auf etwas einstellen|připravit se na něco
Danke für Ihr Verständnis.|Děkuji za pochopení.
die Hausordnung|domovní řád`,
tip:'Noční klid (Nachtruhe) platí v Německu obvykle od 22 do 6 hodin, v neděli a o svátcích celý den (Sonntagsruhe).',
exercises:[
 C('Začneš zdvořile:',['Entschuldigen Sie die Störung.','Entschuldigen Sie die Stören.','Sie stören, Entschuldigung bitte.']),
 C('„Bescheid sagen“ znamená:',['dát vědět','poděkovat','omluvit se']),
 C('Souhlasíš: „Máte pravdu.“',['Sie haben recht.','Sie sind recht.','Sie haben richtig.']),
 I('Ab 22 Uhr ist ___. (noční klid)','Nachtruhe'),
 O('Ich konnte nicht schlafen.'),
 M([['laut','hlučný'],['klingeln','zazvonit'],['Verständnis','pochopení'],['vorher','předem']])
]});

S({ level:'B1', id:'stiznost-jidlo', icon:'utensils', title:'Reklamace jídla v restauraci', summary:'Jídlo je studené nebo špatně. Jak to říct slušně.',
roles:{K:'Číšnice',Z:'Ty'},
dialog:`Z|Entschuldigung! Könnten Sie bitte kurz kommen?|Promiňte! Mohla byste prosím na chvilku přijít?
K|Ja, natürlich. Stimmt etwas nicht?|Ano, samozřejmě. Je něco špatně?
Z|Das Steak ist leider nicht medium, sondern fast durch.|Steak bohužel není medium, ale skoro propečený.
K|Oh, das tut mir leid. Soll ich Ihnen ein neues bringen?|Ach, to mě mrzí. Mám vám přinést nový?
Z|Ja, bitte. Und die Pommes sind auch kalt.|Ano, prosím. A hranolky jsou taky studené.
K|Ich sage sofort in der Küche Bescheid.|Hned dám vědět do kuchyně.
Z|Und ich hatte eigentlich ein Wasser ohne Kohlensäure bestellt.|A objednal jsem si vlastně neperlivou vodu.
K|Ich bringe Ihnen gleich ein stilles Wasser. Das geht natürlich aufs Haus.|Hned vám přinesu neperlivou. Ta je samozřejmě na účet podniku.
Z|Danke, sehr freundlich.|Děkuji, to je velmi milé.
K|Hier ist Ihr neues Steak. Ist es jetzt so, wie Sie es wollten?|Tady je váš nový steak. Je teď takový, jak jste chtěl?
Z|Ja, perfekt. Vielen Dank!|Ano, perfektní. Mnohokrát děkuji!`,
phrases:`Stimmt etwas nicht?|Je něco špatně?
Das Essen ist kalt.|Jídlo je studené.
nicht …, sondern …|ne …, ale …
durch / medium / blutig|propečený / středně / krvavý
Ich hatte … bestellt.|Objednal(a) jsem si …
mit / ohne Kohlensäure|perlivá / neperlivá
stilles Wasser|neperlivá voda
aufs Haus|na účet podniku
Das ist nicht das, was ich bestellt habe.|To není to, co jsem si objednal(a).`,
tip:'„Sondern“ používáš po záporu: nicht medium, sondern durch. „Aber“ by tu bylo špatně.',
exercises:[
 C('Doplň: Das Steak ist nicht medium, ___ durch.',['sondern','aber','oder']),
 C('„aufs Haus“ znamená:',['na účet podniku','domů s sebou','do kuchyně']),
 C('Objednal sis vodu bez bublinek:',['Ich hatte ein Wasser ohne Kohlensäure bestellt.','Ich habe ein Wasser ohne Kohlensäure bestellen.','Ich hatte bestellt Wasser still.']),
 I('Die Pommes sind ___. (studené)','kalt'),
 O('Das ist nicht das, was ich bestellt habe.'),
 M([['blutig','krvavý'],['durch','propečený'],['stilles Wasser','neperlivá voda'],['Küche','kuchyně']])
]});

S({ level:'B1', id:'fitko', icon:'dumbbell', title:'Členství ve fitku', summary:'Ceny, smlouva, výpověď a zkušební trénink.',
roles:{T:'Trenér',Z:'Ty'},
dialog:`Z|Hallo, ich interessiere mich für eine Mitgliedschaft.|Ahoj, zajímám se o členství.
T|Super! Wir haben einen Monatsvertrag und einen Jahresvertrag.|Super! Máme měsíční a roční smlouvu.
Z|Was ist der Unterschied?|Jaký je rozdíl?
T|Der Jahresvertrag kostet 29 Euro im Monat, der Monatsvertrag 39 Euro.|Roční stojí 29 eur měsíčně, měsíční 39 eur.
Z|Und wie ist die Kündigungsfrist?|A jaká je výpovědní lhůta?
T|Beim Monatsvertrag vier Wochen, beim Jahresvertrag drei Monate vor Ende.|U měsíční čtyři týdny, u roční tři měsíce před koncem.
Z|Gibt es eine Anmeldegebühr?|Je tam registrační poplatek?
T|Ja, einmalig 19 Euro. Aber diese Woche entfällt sie.|Ano, jednorázově 19 eur. Ale tento týden odpadá.
Z|Kann ich vorher ein Probetraining machen?|Můžu si předtím udělat zkušební trénink?
T|Klar! Wann passt es dir?|Jasně! Kdy se ti to hodí?
Z|Am Donnerstag nach der Arbeit, so gegen 18 Uhr.|Ve čtvrtek po práci, tak kolem 18. hodiny.
T|Perfekt, ich trage dich ein.|Perfektní, zapíšu tě.`,
phrases:`die Mitgliedschaft|členství
sich interessieren für|zajímat se o
der Vertrag|smlouva
Was ist der Unterschied?|Jaký je rozdíl?
die Kündigungsfrist|výpovědní lhůta
kündigen|vypovědět
die Anmeldegebühr|registrační poplatek
einmalig|jednorázově
das Probetraining|zkušební trénink
Wann passt es dir?|Kdy se ti to hodí?`,
tip:'Smlouvy v Německu se často automaticky prodlužují. Vždy se zeptej na „Kündigungsfrist“ a výpověď pošli písemně.',
exercises:[
 C('Zajímáš se o členství:',['Ich interessiere mich für eine Mitgliedschaft.','Ich interessiere für eine Mitgliedschaft.','Ich bin interessiert an Mitgliedschaft machen.']),
 C('„einmalig“ znamená:',['jednorázově','jedinečně','jednou týdně']),
 C('„Wann passt es dir?“',['Kdy se ti to hodí?','Kdy ti to sedí (oblečení)?','Kdy máš volno v práci?']),
 I('Wie ist die ___? (výpovědní lhůta)','Kündigungsfrist'),
 O('Kann ich vorher ein Probetraining machen?'),
 M([['Vertrag','smlouva'],['kündigen','vypovědět'],['Gebühr','poplatek'],['eintragen','zapsat']])
]});

S({ level:'B2', id:'pojistovna', icon:'clipboard', title:'Pojistná událost', summary:'Nahlásit škodu (vytopený byt) a domluvit postup.',
roles:{V:'Pojišťovna',Z:'Ty'},
dialog:`V|Nordversicherung Schadenservice, mein Name ist Berger. Was kann ich für Sie tun?|Nordversicherung, služba škod, u telefonu Berger. Co pro vás mohu udělat?
Z|Ich möchte einen Wasserschaden melden. Bei mir ist eine Leitung geplatzt.|Chci nahlásit škodu vodou. Praskla mi trubka.
V|Das tut mir leid. Haben Sie Ihre Versicherungsnummer zur Hand?|To mě mrzí. Máte po ruce číslo pojistky?
Z|Ja, HR-4471-23. Der Schaden ist gestern Abend entstanden.|Ano, HR-4471-23. Škoda vznikla včera večer.
V|Welche Gegenstände sind betroffen?|Které věci jsou postižené?
Z|Der Parkettboden im Wohnzimmer und ein Sofa. Außerdem ist die Wand feucht.|Parkety v obýváku a gauč. Navíc je vlhká zeď.
V|Haben Sie bereits Maßnahmen ergriffen, um den Schaden zu begrenzen?|Už jste podnikl kroky k omezení škody?
Z|Ja, ich habe sofort das Wasser abgestellt und einen Installateur gerufen.|Ano, hned jsem zavřel vodu a zavolal instalatéra.
V|Sehr gut. Bitte machen Sie Fotos und bewahren Sie alle Rechnungen auf.|Velmi dobře. Udělejte prosím fotky a schovejte všechny účty.
Z|Wird ein Gutachter vorbeikommen?|Přijde odhadce?
V|Bei dieser Schadenshöhe voraussichtlich ja. Er meldet sich innerhalb von drei Werktagen.|Při této výši škody pravděpodobně ano. Ozve se do tří pracovních dnů.
Z|Gut. Bekomme ich eine schriftliche Bestätigung?|Dobře. Dostanu písemné potvrzení?
V|Selbstverständlich, per E-Mail mit Ihrer Schadennummer.|Samozřejmě, e-mailem s číslem škodní události.`,
phrases:`einen Schaden melden|nahlásit škodu
der Wasserschaden|škoda způsobená vodou
die Versicherungsnummer|číslo pojistky
betroffen sein|být postižen
Maßnahmen ergreifen|podniknout kroky
den Schaden begrenzen|omezit škodu
der Gutachter|odhadce, znalec
die Schadenshöhe|výše škody
aufbewahren|uschovat
voraussichtlich|pravděpodobně, předpokládaně`,
tip:'U pojišťovny vždy chtěj „schriftliche Bestätigung“ a „Schadennummer“. Bez čísla se pak těžko dohledává, kdo co slíbil.',
exercises:[
 C('„Maßnahmen ergreifen“ znamená:',['podniknout kroky','zaplatit škodu','podat žalobu']),
 C('„Gutachter“ je:',['odhadce, znalec','pojišťovací agent','instalatér']),
 C('Doplň: Der Schaden ist gestern ___.',['entstanden','entstehen','entstand']),
 I('Bitte bewahren Sie alle Rechnungen ___. (uschovejte)','auf'),
 O('Ich möchte einen Wasserschaden melden.'),
 M([['voraussichtlich','předpokládaně'],['feucht','vlhký'],['Werktag','pracovní den'],['betroffen','postižený']])
]});

S({ level:'B2', id:'overbooking', icon:'bed', title:'Přeplněný hotel', summary:'Hotel nemá tvůj rezervovaný pokoj. Vyjednej náhradu.',
roles:{R:'Recepční',Z:'Ty'},
dialog:`R|Es tut mir außerordentlich leid, aber wir sind heute leider überbucht.|Velice se omlouvám, ale dnes máme bohužel přeplněno.
Z|Wie bitte? Ich habe vor zwei Monaten gebucht und die Reservierung sogar bestätigt.|Prosím? Rezervoval jsem před dvěma měsíci a rezervaci jsem dokonce potvrdil.
R|Das ist uns bewusst. Wir haben Ihnen ein Zimmer in unserem Partnerhotel organisiert.|Jsme si toho vědomi. Zajistili jsme vám pokoj v našem partnerském hotelu.
Z|Wo befindet sich das Hotel? Ich habe morgen früh einen Termin hier in der Nähe.|Kde se ten hotel nachází? Zítra ráno mám schůzku tady poblíž.
R|Etwa zehn Minuten mit dem Taxi. Die Fahrt übernehmen selbstverständlich wir.|Asi deset minut taxíkem. Jízdu samozřejmě hradíme my.
Z|Und ist das Hotel mindestens gleichwertig?|A je ten hotel minimálně rovnocenný?
R|Es hat sogar vier Sterne. Zusätzlich erstatten wir Ihnen die erste Nacht.|Má dokonce čtyři hvězdičky. Navíc vám vrátíme peníze za první noc.
Z|Das klingt fair. Allerdings erwarte ich, dass ich morgen wieder hier einchecken kann.|To zní férově. Očekávám ovšem, že se zítra budu moct ubytovat zase tady.
R|Das garantiere ich Ihnen. Ich gebe Ihnen das auch schriftlich.|To vám garantuji. Dám vám to i písemně.
Z|Gut, unter diesen Umständen bin ich einverstanden.|Dobře, za těchto okolností souhlasím.`,
phrases:`überbucht|přeplněný (víc rezervací než pokojů)
Das ist uns bewusst.|Jsme si toho vědomi.
sich befinden|nacházet se
gleichwertig|rovnocenný
erstatten|vrátit (peníze)
die Entschädigung|odškodnění
Ich erwarte, dass …|Očekávám, že …
unter diesen Umständen|za těchto okolností
einverstanden sein|souhlasit
schriftlich|písemně`,
tip:'Při vyjednávání pomáhá věta „Ich erwarte, dass…“ (očekávám, že…). Je důrazná, ale stále zdvořilá.',
exercises:[
 C('„überbucht“ znamená:',['přeplněný rezervacemi','zrušený','rezervovaný předem']),
 C('Chceš, aby ti vrátili peníze:',['Ich möchte, dass Sie mir den Betrag erstatten.','Ich möchte, dass Sie mir den Betrag erstatten haben.','Ich möchte Sie erstatten mir Geld.']),
 C('„gleichwertig“ znamená:',['rovnocenný','levnější','stejně daleko']),
 I('Unter diesen ___ bin ich einverstanden. (okolností)','Umständen'),
 O('Ich erwarte eine schriftliche Bestätigung.'),
 M([['Entschädigung','odškodnění'],['sich befinden','nacházet se'],['einverstanden','souhlasící'],['außerordentlich','mimořádně']])
]});

S({ level:'B2', id:'rodicovska', icon:'cap', title:'Třídní schůzka', summary:'Rozhovor s učitelkou o prospěchu a chování dítěte.',
roles:{L:'Učitelka',Z:'Ty'},
dialog:`L|Schön, dass Sie Zeit gefunden haben. Ich möchte mit Ihnen über Jakubs Leistungen sprechen.|Jsem ráda, že jste si našel čas. Chtěla bych s vámi mluvit o Jakubových výsledcích.
Z|Gern. Gibt es Probleme?|Rád. Jsou nějaké problémy?
L|In Mathematik hat er sich deutlich verbessert. In Deutsch fällt ihm das Schreiben allerdings noch schwer.|V matematice se výrazně zlepšil. V němčině mu ale psaní ještě dělá potíže.
Z|Das habe ich mir gedacht. Zu Hause sprechen wir überwiegend Tschechisch.|To jsem si myslel. Doma mluvíme převážně česky.
L|Das ist völlig verständlich. Ich würde Ihnen eine Lese-Förderung am Nachmittag empfehlen.|To je naprosto pochopitelné. Doporučila bych vám odpolední podporu čtení.
Z|Wäre das kostenpflichtig?|Bylo by to zpoplatněné?
L|Nein, das bietet die Schule kostenlos an. Außerdem könnte er mehr deutsche Bücher lesen.|Ne, škola to nabízí zdarma. Kromě toho by mohl číst víc německých knih.
Z|Wie verhält er sich im Unterricht?|Jak se chová v hodinách?
L|Er ist aufmerksam und hilfsbereit, manchmal aber etwas unruhig.|Je pozorný a ochotný pomoct, někdy ale trochu neklidný.
Z|Ich werde mit ihm darüber reden. Sollen wir in zwei Monaten noch einmal sprechen?|Promluvím si s ním o tom. Promluvíme si znovu za dva měsíce?
L|Sehr gern. So können wir die Fortschritte gemeinsam beobachten.|Velmi ráda. Tak můžeme společně sledovat pokroky.`,
phrases:`die Leistungen|výsledky, výkony
sich verbessern|zlepšit se
Es fällt ihm schwer.|Dělá mu to potíže.
überwiegend|převážně
die Förderung|podpora, doučování
kostenpflichtig / kostenlos|zpoplatněný / zdarma
sich verhalten|chovat se
aufmerksam|pozorný
unruhig|neklidný
die Fortschritte beobachten|sledovat pokroky`,
tip:'„Es fällt mir schwer“ (dělá mi to potíže) a „Es fällt mir leicht“ (jde mi to snadno) jsou velmi užitečná spojení. Osoba je v dativu.',
exercises:[
 C('Psaní mu dělá potíže:',['Das Schreiben fällt ihm schwer.','Das Schreiben fällt er schwer.','Er fällt das Schreiben schwer.']),
 C('„kostenpflichtig“ znamená:',['zpoplatněný','bezplatný','povinný']),
 C('„Wie verhält er sich?“',['Jak se chová?','Jak se má?','Jak to zvládá?']),
 I('In Mathematik hat er sich deutlich ___. (zlepšil)','verbessert'),
 O('Zu Hause sprechen wir überwiegend Tschechisch.'),
 M([['aufmerksam','pozorný'],['unruhig','neklidný'],['überwiegend','převážně'],['Fortschritt','pokrok']])
]});

S({ level:'B2', id:'plat', icon:'briefcase', title:'Vyjednávání o platu', summary:'Argumentovat úspěchy a dohodnout zvýšení platu.',
roles:{C:'Vedoucí',Z:'Ty'},
dialog:`Z|Danke, dass Sie sich Zeit nehmen. Ich würde gern über mein Gehalt sprechen.|Děkuji, že si najdete čas. Rád bych mluvil o svém platu.
C|Natürlich. Worum geht es konkret?|Samozřejmě. O co konkrétně jde?
Z|Ich bin jetzt seit zwei Jahren im Unternehmen und habe zusätzliche Verantwortung übernommen.|Jsem ve firmě už dva roky a převzal jsem další odpovědnost.
C|Das stimmt, Sie leiten inzwischen das Projekt mit dem Kunden aus Wien.|To je pravda, mezitím vedete projekt s klientem z Vídně.
Z|Genau. Durch das Projekt konnten wir den Umsatz um 15 Prozent steigern.|Přesně. Díky projektu jsme mohli zvýšit obrat o 15 procent.
C|Was stellen Sie sich vor?|Jakou máte představu?
Z|Angesichts meiner Leistungen halte ich eine Erhöhung um zehn Prozent für angemessen.|Vzhledem k mým výkonům považuji zvýšení o deset procent za přiměřené.
C|Zehn Prozent sind im Moment schwierig. Ich könnte Ihnen sechs Prozent anbieten.|Deset procent je teď obtížné. Mohl bych vám nabídnout šest procent.
Z|Wäre es möglich, sechs Prozent jetzt und eine weitere Anpassung in einem halben Jahr zu vereinbaren?|Bylo by možné dohodnout šest procent teď a další úpravu za půl roku?
C|Das lässt sich einrichten, wenn das Projekt weiter so gut läuft.|To se dá zařídit, pokud projekt půjde dál tak dobře.
Z|Einverstanden. Könnten wir das bitte schriftlich festhalten?|Souhlasím. Mohli bychom to prosím písemně zaznamenat?`,
phrases:`über das Gehalt sprechen|mluvit o platu
Verantwortung übernehmen|převzít odpovědnost
den Umsatz steigern|zvýšit obrat
Was stellen Sie sich vor?|Jakou máte představu?
angesichts + Gen.|vzhledem k
etwas für angemessen halten|považovat něco za přiměřené
die Gehaltserhöhung|zvýšení platu
die Anpassung|úprava
Das lässt sich einrichten.|To se dá zařídit.
schriftlich festhalten|písemně zaznamenat`,
tip:'Na vyjednávání si připrav konkrétní čísla a úspěchy. Věta „Angesichts meiner Leistungen…“ zní profesionálně a sebevědomě.',
exercises:[
 C('„angesichts“ se pojí s pádem:',['genitiv','dativ','akuzativ']),
 C('„Was stellen Sie sich vor?“',['Jakou máte představu?','Jak se představíte?','Co jste si objednal?']),
 C('Považuji to za přiměřené:',['Ich halte das für angemessen.','Ich halte das als angemessen.','Ich finde das für angemessen.']),
 I('Wir konnten den Umsatz um 15 Prozent ___. (zvýšit)','steigern'),
 O('Ich würde gern über mein Gehalt sprechen.'),
 M([['Umsatz','obrat'],['Anpassung','úprava'],['vereinbaren','dohodnout'],['zusätzlich','dodatečný']])
]});

S({ level:'B2', id:'pronajimatel', icon:'key', title:'Závada v nájemním bytě', summary:'Požádat pronajímatele o opravu plísně a snížení nájmu.',
roles:{V:'Pronajímatel',Z:'Ty'},
dialog:`Z|Guten Tag, Herr Krüger. Ich melde mich wegen des Schimmels im Schlafzimmer.|Dobrý den, pane Krügere. Ozývám se kvůli plísni v ložnici.
V|Schimmel? Lüften Sie denn regelmäßig?|Plíseň? Větráte pravidelně?
Z|Ja, mehrmals täglich. Der Gutachter meint, die Ursache ist eine undichte Außenwand.|Ano, několikrát denně. Znalec tvrdí, že příčinou je netěsná obvodová zeď.
V|Hm. Das müsste ich mir erst selbst ansehen.|Hm. To bych se musel nejdřív sám podívat.
Z|Gern. Ich möchte Sie allerdings bitten, den Mangel bis Ende des Monats zu beheben.|Rád. Chtěl bych vás ovšem požádat, abyste závadu odstranil do konce měsíce.
V|Das hängt davon ab, wann ein Handwerker Zeit hat.|To záleží na tom, kdy bude mít řemeslník čas.
Z|Das verstehe ich. Solange das Zimmer nicht nutzbar ist, halte ich eine Mietminderung für gerechtfertigt.|To chápu. Dokud nejde pokoj používat, považuji snížení nájmu za oprávněné.
V|Darüber können wir reden, wenn ich mir den Schaden angesehen habe.|O tom můžeme mluvit, až si škodu prohlédnu.
Z|Einverstanden. Passt Ihnen Donnerstag um 17 Uhr?|Souhlasím. Hodí se vám čtvrtek v 17 hodin?
V|Ja, das passt. Ich bringe gleich jemanden mit.|Ano, to se hodí. Rovnou s sebou někoho vezmu.
Z|Sehr gut. Ich schicke Ihnen die Fotos und das Gutachten vorab per E-Mail.|Výborně. Fotky a posudek vám pošlu předem e-mailem.`,
phrases:`sich melden wegen + Gen.|ozvat se kvůli
der Schimmel|plíseň
lüften|větrat
die Ursache|příčina
undicht|netěsný
den Mangel beheben|odstranit závadu
Das hängt davon ab, …|To záleží na tom, …
die Mietminderung|snížení nájmu
gerechtfertigt|oprávněný
das Gutachten|posudek`,
tip:'V Německu má nájemník při vážné závadě právo na „Mietminderung“. Závadu ale vždy oznam písemně a se lhůtou.',
exercises:[
 C('„den Mangel beheben“ znamená:',['odstranit závadu','nahlásit závadu','zaplatit závadu']),
 C('Doplň: Ich melde mich ___ des Schimmels.',['wegen','trotz','während']),
 C('„Das hängt davon ab“',['To záleží na tom','To visí na zdi','To je nezávislé']),
 I('Ich halte eine ___ für gerechtfertigt. (snížení nájmu)','Mietminderung'),
 O('Lüften Sie regelmäßig?'),
 M([['Schimmel','plíseň'],['Ursache','příčina'],['undicht','netěsný'],['Handwerker','řemeslník']])
]});
