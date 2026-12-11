/* Další varianty dialogů A2 */
SV('banka', 'Výběr z bankomatu nefunguje', null, `Z|Guten Tag. Der Geldautomat hat meine Karte nicht zurückgegeben.|Dobrý den. Bankomat mi nevrátil kartu.
B|Oh, das tut mir leid. Wann ist das passiert?|Ach, to mě mrzí. Kdy se to stalo?
Z|Vor zehn Minuten.|Před deseti minutami.
B|Haben Sie Ihren Ausweis dabei?|Máte u sebe průkaz?
Z|Ja, hier ist mein Pass.|Ano, tady je můj pas.
B|Einen Moment, ich öffne den Automaten.|Moment, otevřu ten automat.
B|So, hier ist Ihre Karte.|Tak, tady je vaše karta.
Z|Vielen Dank! Da bin ich aber froh.|Mockrát děkuji! To se mi ulevilo.`);
SV('banka', 'Výměna peněz', null, `Z|Kann ich hier Geld wechseln?|Můžu si tady vyměnit peníze?
B|Welche Währung möchten Sie?|Jakou měnu chcete?
Z|Ich möchte Euro in Kronen wechseln.|Chci vyměnit eura za koruny.
B|Tut mir leid, tschechische Kronen haben wir nicht vorrätig.|Promiňte, české koruny nemáme na skladě.
Z|Kann ich sie bestellen?|Můžu si je objednat?
B|Ja, sie sind in zwei Tagen da.|Ano, budou tu za dva dny.
Z|Gut, dann bestelle ich 5000 Kronen.|Dobře, tak si objednám 5000 korun.`);
SV('banka', 'Ztracená karta', {B:'Banka (telefon)',Z:'Ty'}, `Z|Hallo, ich habe meine Bankkarte verloren.|Dobrý den, ztratil(a) jsem bankovní kartu.
B|Ich sperre die Karte sofort. Wie ist Ihre Kontonummer?|Kartu hned zablokuji. Jaké je vaše číslo účtu?
Z|Die IBAN ist DE12 3456 7890.|IBAN je DE12 3456 7890.
B|Und Ihr Geburtsdatum?|A vaše datum narození?
Z|Der 3. März 1995.|3. března 1995.
B|Die Karte ist jetzt gesperrt. Sie bekommen eine neue per Post.|Karta je teď zablokovaná. Novou dostanete poštou.
Z|Wie lange dauert das?|Jak dlouho to trvá?
B|Etwa eine Woche.|Asi týden.`);
SV('banka', 'Převod do zahraničí', null, `Z|Ich möchte Geld nach Tschechien überweisen.|Chci poslat peníze do Česka.
B|Haben Sie die IBAN des Empfängers?|Máte IBAN příjemce?
Z|Ja, hier auf dem Zettel.|Ano, tady na papírku.
B|Wie viel möchten Sie überweisen?|Kolik chcete převést?
Z|500 Euro. Kostet das etwas?|500 eur. Stojí to něco?
B|Innerhalb der EU ist es kostenlos.|V rámci EU je to zdarma.
Z|Super. Wann ist das Geld da?|Super. Kdy tam peníze budou?
B|Morgen oder übermorgen.|Zítra nebo pozítří.`);
SV('banka', 'Změna adresy', null, `Z|Ich bin umgezogen. Ich möchte meine Adresse ändern.|Přestěhoval(a) jsem se. Chci změnit adresu.
B|Kein Problem. Wie ist Ihre neue Adresse?|Žádný problém. Jaká je vaše nová adresa?
Z|Lindenstraße 14, 80331 München.|Lindenstraße 14, 80331 Mnichov.
B|Haben Sie eine Meldebescheinigung?|Máte potvrzení o přihlášení k pobytu?
Z|Ja, hier.|Ano, tady.
B|Danke. Die Adresse ist jetzt geändert.|Děkuji. Adresa je teď změněná.`);
SV('banka', 'Online bankovnictví', null, `Z|Ich kann mich nicht im Online-Banking anmelden.|Nemůžu se přihlásit do internetového bankovnictví.
B|Haben Sie das Passwort vergessen?|Zapomněl(a) jste heslo?
Z|Ja, leider.|Ano, bohužel.
B|Ich schicke Ihnen einen neuen Brief mit einer PIN.|Pošlu vám nový dopis s PINem.
Z|Kann ich das nicht sofort machen?|Nemůžu to udělat hned?
B|In der App können Sie das Passwort zurücksetzen.|V aplikaci si můžete heslo obnovit.
Z|Ah, das probiere ich.|Aha, to zkusím.`);
SV('banka', 'Výpis z účtu', null, `Z|Ich brauche einen Kontoauszug für das Amt.|Potřebuji výpis z účtu pro úřad.
B|Für welchen Zeitraum?|Za jaké období?
Z|Für die letzten drei Monate.|Za poslední tři měsíce.
B|Sie können ihn am Automaten drucken.|Můžete si ho vytisknout v automatu.
Z|Wo ist der Automat?|Kde je ten automat?
B|Neben dem Eingang.|Vedle vchodu.`);
SV('banka', 'Vložit hotovost', null, `Z|Ich möchte Bargeld einzahlen.|Chci vložit hotovost.
B|Wie viel?|Kolik?
Z|800 Euro.|800 eur.
B|Bitte zählen Sie das Geld hier.|Spočítejte prosím peníze tady.
Z|Hier: 800 Euro.|Tady: 800 eur.
B|Richtig. Das Geld ist jetzt auf Ihrem Konto.|Správně. Peníze jsou teď na vašem účtu.
Z|Danke, kann ich eine Quittung haben?|Děkuji, můžu dostat potvrzení?
B|Natürlich.|Samozřejmě.`);
SV('banka', 'Poplatky', null, `Z|Warum muss ich jeden Monat fünf Euro zahlen?|Proč musím každý měsíc platit pět eur?
B|Das ist die Kontogebühr.|To je poplatek za vedení účtu.
Z|Gibt es ein kostenloses Konto?|Existuje účet zdarma?
B|Ja, für Studenten.|Ano, pro studenty.
Z|Ich bin Student. Hier ist mein Ausweis.|Jsem student. Tady je můj průkaz.
B|Dann können wir das Konto ändern.|Tak můžeme účet změnit.
Z|Super, danke!|Super, děkuji!`);
SV('banka', 'Termín u poradce', {B:'Banka (telefon)',Z:'Ty'}, `Z|Guten Tag, ich möchte einen Termin für eine Beratung.|Dobrý den, chtěl(a) bych termín na poradenství.
B|Worum geht es?|O co jde?
Z|Ich möchte Geld sparen.|Chci spořit peníze.
B|Passt Ihnen Dienstag um 15 Uhr?|Vyhovuje vám úterý v 15 hodin?
Z|Ja, das passt.|Ano, to se hodí.
B|Bringen Sie bitte Ihren Ausweis mit.|Přineste si prosím průkaz.`);
SV('elektro', 'Sluchátka', null, `Z|Ich suche Kopfhörer.|Hledám sluchátka.
V|Kabellos oder mit Kabel?|Bezdrátová, nebo s kabelem?
Z|Kabellos, bitte. Für den Sport.|Bezdrátová, prosím. Na sport.
V|Diese hier sind wasserfest.|Tahle jsou voděodolná.
Z|Wie lange hält der Akku?|Jak dlouho vydrží baterie?
V|Ungefähr acht Stunden.|Asi osm hodin.
Z|Was kosten sie?|Kolik stojí?
V|79 Euro.|79 eur.`);
SV('elektro', 'Rozbitý displej', null, `Z|Mein Handydisplay ist kaputt. Können Sie es reparieren?|Mám rozbitý displej mobilu. Můžete ho opravit?
V|Zeigen Sie mal. Ja, das können wir.|Ukažte. Ano, to zvládneme.
Z|Was kostet die Reparatur?|Kolik stojí oprava?
V|120 Euro.|120 eur.
Z|Wie lange dauert es?|Jak dlouho to potrvá?
V|Zwei Tage.|Dva dny.
Z|Okay, dann lasse ich es hier.|Dobře, tak ho tu nechám.`);
SV('elektro', 'Notebook pro studium', null, `Z|Ich brauche einen Laptop für die Uni.|Potřebuji notebook do školy.
V|Was möchten Sie damit machen?|Co s ním chcete dělat?
Z|Texte schreiben und im Internet surfen.|Psát texty a surfovat na internetu.
V|Dann reicht dieses Modell. Es ist leicht und günstig.|Pak stačí tento model. Je lehký a levný.
Z|Wie viel kostet es?|Kolik stojí?
V|499 Euro.|499 eur.
Z|Gibt es Studentenrabatt?|Je sleva pro studenty?
V|Ja, zehn Prozent.|Ano, deset procent.`);
SV('elektro', 'Nabíječka', null, `Z|Haben Sie ein Ladekabel für dieses Handy?|Máte nabíjecí kabel k tomuto mobilu?
V|Welches Handy ist das?|Jaký je to mobil?
Z|Ein Samsung.|Samsung.
V|Dann brauchen Sie USB-C. Hier.|Pak potřebujete USB-C. Tady.
Z|Und einen Stecker?|A zástrčku?
V|Der Stecker ist extra. 15 Euro.|Zástrčka je zvlášť. 15 eur.`);
SV('elektro', 'Vrácení', null, `Z|Ich habe diesen Föhn letzte Woche gekauft. Er funktioniert nicht.|Minulý týden jsem koupil(a) tenhle fén. Nefunguje.
V|Haben Sie den Kassenbon?|Máte účtenku?
Z|Ja, hier.|Ano, tady.
V|Möchten Sie einen neuen Föhn oder das Geld zurück?|Chcete nový fén, nebo peníze zpátky?
Z|Einen neuen, bitte.|Nový, prosím.
V|Hier, bitte. Probieren wir ihn gleich aus.|Tady, prosím. Hned ho vyzkoušíme.`);
SV('elektro', 'Tarif k mobilu', null, `Z|Ich brauche eine SIM-Karte mit Internet.|Potřebuji SIM kartu s internetem.
V|Prepaid oder mit Vertrag?|Předplacenou, nebo s paušálem?
Z|Prepaid. Ich bin nur drei Monate hier.|Předplacenou. Jsem tu jen tři měsíce.
V|Das kostet 10 Euro im Monat für 10 GB.|To stojí 10 eur měsíčně za 10 GB.
Z|Brauchen Sie meinen Ausweis?|Potřebujete můj průkaz?
V|Ja, das ist Pflicht.|Ano, to je povinné.`);
SV('elektro', 'Televize', null, `Z|Wir suchen einen neuen Fernseher.|Hledáme novou televizi.
V|Wie groß soll er sein?|Jak velká má být?
Z|Nicht zu groß. Das Wohnzimmer ist klein.|Ne moc velká. Obývák je malý.
V|Dann empfehle ich 43 Zoll.|Pak doporučuji 43 palců.
Z|Kann man damit Netflix sehen?|Dá se na ní dívat na Netflix?
V|Ja, es ist ein Smart-TV.|Ano, je to smart TV.
Z|Liefern Sie auch?|Doručujete i?
V|Ja, für 20 Euro.|Ano, za 20 eur.`);
SV('elektro', 'Záruka', null, `Z|Wie lange ist die Garantie?|Jak dlouhá je záruka?
V|Zwei Jahre.|Dva roky.
Z|Kann ich die Garantie verlängern?|Můžu si záruku prodloužit?
V|Ja, auf drei Jahre für 30 Euro.|Ano, na tři roky za 30 eur.
Z|Nein danke, zwei Jahre reichen.|Ne děkuji, dva roky stačí.
V|Kein Problem.|Žádný problém.`);
SV('elektro', 'Dárek pro tátu', null, `Z|Ich suche ein Geschenk für meinen Vater. Er mag Musik.|Hledám dárek pro tátu. Má rád hudbu.
V|Wie wäre es mit einem Bluetooth-Lautsprecher?|Co třeba bluetooth reproduktor?
Z|Ist er einfach zu benutzen? Mein Vater ist 70.|Je jednoduchý na používání? Tátovi je 70.
V|Ja, sehr einfach. Nur ein Knopf.|Ano, velmi jednoduchý. Jen jedno tlačítko.
Z|Perfekt. Können Sie ihn einpacken?|Perfektní. Můžete ho zabalit?
V|Natürlich.|Samozřejmě.`);
SV('elektro', 'Vyprodáno', null, `Z|Haben Sie das neue iPhone?|Máte nový iPhone?
V|Leider ist es ausverkauft.|Bohužel je vyprodaný.
Z|Wann kommt es wieder?|Kdy bude zase?
V|Nächste Woche. Soll ich es reservieren?|Příští týden. Mám ho zarezervovat?
Z|Ja, bitte. In Schwarz.|Ano, prosím. V černé.
V|Ihr Name und Ihre Telefonnummer?|Vaše jméno a telefonní číslo?`);
SV('hotel', 'Pokoj s výhledem', null, `H|Guten Tag, wir haben ein Doppelzimmer gebucht. Ist es mit Meerblick?|Dobrý den, rezervovali jsme si dvoulůžkový pokoj. Je s výhledem na moře?
R|Nein, Ihr Zimmer geht zum Hof.|Ne, váš pokoj je do dvora.
H|Gibt es noch ein Zimmer mit Meerblick?|Je ještě volný pokoj s výhledem na moře?
R|Ja, aber es kostet 20 Euro mehr pro Nacht.|Ano, ale stojí o 20 eur víc za noc.
H|Das ist okay. Wir nehmen es.|To je v pořádku. Vezmeme ho.
R|Gern. Zimmer 507, ganz oben.|Rádo se stane. Pokoj 507, úplně nahoře.`);
SV('hotel', 'Prodloužení pobytu', null, `H|Wir möchten eine Nacht länger bleiben. Geht das?|Chtěli bychom zůstat o noc déle. Jde to?
R|Moment, ich schaue nach. Ja, das Zimmer ist frei.|Moment, podívám se. Ano, pokoj je volný.
H|Super! Kostet es gleich viel?|Super! Stojí to stejně?
R|Ja, 95 Euro mit Frühstück.|Ano, 95 eur se snídaní.
H|Und können wir später auschecken?|A můžeme se odhlásit později?
R|Bis 12 Uhr ist das kein Problem.|Do 12 hodin to není problém.`);
SV('hotel', 'Taxi na letiště', null, `H|Können Sie mir für morgen früh ein Taxi bestellen?|Můžete mi na zítra ráno objednat taxi?
R|Natürlich. Um wie viel Uhr?|Samozřejmě. V kolik?
H|Um fünf Uhr. Mein Flug geht um sieben.|V pět hodin. Letadlo mi letí v sedm.
R|Möchten Sie ein Frühstückspaket?|Chcete balíček se snídaní?
H|Ja, das wäre toll!|Ano, to by bylo skvělé!
R|Ich lege es Ihnen an die Rezeption.|Nechám vám ho na recepci.`);
SV('hotel', 'Úschovna zavazadel', null, `H|Wir checken jetzt aus, aber unser Zug fährt erst um 18 Uhr.|Teď se odhlašujeme, ale vlak nám jede až v 18 hodin.
R|Sie können Ihr Gepäck hier lassen.|Můžete tu nechat zavazadla.
H|Kostet das etwas?|Stojí to něco?
R|Nein, das ist kostenlos.|Ne, je to zdarma.
H|Super! Bis wann ist die Rezeption offen?|Super! Do kdy je recepce otevřená?
R|Rund um die Uhr.|Nonstop.`);
SV('hotel', 'Wellness', null, `H|Hat das Hotel einen Pool?|Má hotel bazén?
R|Ja, und eine Sauna im Keller.|Ano, a saunu ve sklepě.
H|Wann ist der Wellnessbereich offen?|Kdy je wellness otevřený?
R|Von 7 bis 21 Uhr.|Od 7 do 21 hodin.
H|Brauche ich ein Handtuch?|Potřebuji ručník?
R|Handtücher und Bademäntel liegen im Zimmer.|Ručníky a župany jsou na pokoji.`);
SV('hotel', 'Pes v hotelu', null, `H|Wir haben einen Hund. Ist das ein Problem?|Máme psa. Je to problém?
R|Nein, Hunde sind willkommen.|Ne, psi jsou vítáni.
H|Kostet das extra?|Platí se to zvlášť?
R|Ja, 10 Euro pro Nacht.|Ano, 10 eur za noc.
H|Gibt es hier einen Park?|Je tady park?
R|Ja, gleich gegenüber.|Ano, hned naproti.`);
SV('hotel', 'Účet je špatně', null, `H|Entschuldigung, hier auf der Rechnung steht Minibar. Wir hatten nichts.|Promiňte, tady na účtu je minibar. Nic jsme neměli.
R|Oh, Moment. Sie haben recht, das ist ein Fehler.|Ach, moment. Máte pravdu, to je chyba.
H|Und das Frühstück war doch inklusive, oder?|A snídaně byla v ceně, ne?
R|Ja, natürlich. Ich korrigiere die Rechnung.|Ano, samozřejmě. Opravím účet.
H|Danke.|Děkuji.
R|Entschuldigen Sie bitte. Jetzt stimmt alles.|Omlouvám se. Teď je všechno správně.`);
SV('hotel', 'Výlety v okolí', null, `H|Was kann man hier in der Gegend machen?|Co se dá dělat v okolí?
R|Sie können wandern oder eine Schifffahrt machen.|Můžete jít na túru nebo si udělat výlet lodí.
H|Wann fährt das Schiff?|Kdy jede loď?
R|Jede Stunde vom Hafen.|Každou hodinu z přístavu.
H|Haben Sie einen Stadtplan?|Máte mapu města?
R|Ja, bitte schön.|Ano, prosím.`);
SV('hotel', 'Buzení', null, `H|Können Sie mich morgen um sechs wecken?|Můžete mě zítra v šest vzbudit?
R|Ja, natürlich. Zimmer 318?|Ano, samozřejmě. Pokoj 318?
H|Genau. Und ab wann gibt es Frühstück?|Přesně. A od kdy je snídaně?
R|Ab halb sieben.|Od půl sedmé.
H|Perfekt. Gute Nacht!|Perfektní. Dobrou noc!
R|Gute Nacht!|Dobrou noc!`);
SV('hotel', 'Rodinný pokoj', null, `H|Wir sind zwei Erwachsene und zwei Kinder. Haben Sie ein Familienzimmer?|Jsme dva dospělí a dvě děti. Máte rodinný pokoj?
R|Ja, mit einem Doppelbett und einem Etagenbett.|Ano, s manželskou postelí a palandou.
H|Wie alt dürfen die Kinder sein?|Kolik let můžou děti mít?
R|Kinder bis zwölf schlafen gratis.|Děti do dvanácti let spí zdarma.
H|Super, unsere sind acht und zehn.|Super, naše mají osm a deset.
R|Dann zahlen Sie nur für zwei Personen.|Pak platíte jen za dvě osoby.`);
SV('hotel-stiznost', 'Hluk z ulice', null, `Z|Entschuldigung, mein Zimmer ist sehr laut. Ich kann nicht schlafen.|Promiňte, můj pokoj je velmi hlučný. Nemůžu spát.
R|Ihr Zimmer liegt zur Straße. Das tut mir leid.|Váš pokoj je do ulice. To mě mrzí.
Z|Haben Sie ein ruhiges Zimmer?|Máte nějaký tichý pokoj?
R|Ja, ein Zimmer zum Garten ist frei.|Ano, pokoj do zahrady je volný.
Z|Kann ich heute noch wechseln?|Můžu se přestěhovat ještě dnes?
R|Ja, sofort. Hier ist der neue Schlüssel.|Ano, hned. Tady je nový klíč.`);
SV('hotel-stiznost', 'Nejde teplá voda', null, `Z|Hallo, in meinem Zimmer gibt es kein warmes Wasser.|Dobrý den, v mém pokoji neteče teplá voda.
R|Oh! Welches Zimmer?|Ach! Který pokoj?
Z|Zimmer 112.|Pokoj 112.
R|Ich schicke sofort den Techniker.|Hned pošlu technika.
Z|Wie lange dauert das?|Jak dlouho to bude trvat?
R|Etwa eine halbe Stunde. Möchten Sie solange einen Kaffee?|Asi půl hodiny. Chcete zatím kávu?
Z|Ja, gern.|Ano, rád(a).`);
SV('hotel-stiznost', 'Špinavý pokoj', null, `Z|Das Zimmer ist nicht sauber. Im Bad sind Haare.|Pokoj není čistý. V koupelně jsou vlasy.
R|Das ist uns sehr unangenehm. Entschuldigung!|To je nám velmi nepříjemné. Promiňte!
Z|Und die Handtücher fehlen.|A chybí ručníky.
R|Das Zimmermädchen kommt sofort.|Pokojská hned přijde.
Z|Gut, danke.|Dobře, děkuji.
R|Als Entschuldigung ist Ihr Abendessen heute gratis.|Jako omluvu máte dnes večeři zdarma.`);
SV('hotel-stiznost', 'Klimatizace', null, `Z|Die Klimaanlage funktioniert nicht. Es ist sehr heiß im Zimmer.|Klimatizace nefunguje. V pokoji je strašné vedro.
R|Haben Sie die Fernbedienung probiert?|Zkusil(a) jste dálkové ovládání?
Z|Ja, aber nichts passiert.|Ano, ale nic se neděje.
R|Vielleicht ist die Batterie leer. Ich bringe eine neue.|Možná je vybitá baterie. Přinesu novou.
Z|Danke.|Děkuji.
R|Und falls das nicht hilft, bekommen Sie einen Ventilator.|A jestli to nepomůže, dostanete ventilátor.`);
SV('hotel-stiznost', 'Wifi nefunguje', null, `Z|Das WLAN funktioniert in meinem Zimmer nicht.|Wifi v mém pokoji nefunguje.
R|Welches Netzwerk benutzen Sie?|Jakou síť používáte?
Z|Hotel-Gast.|Hotel-Gast.
R|Im dritten Stock ist das Signal schwach. Nehmen Sie Hotel-Gast-3.|Ve třetím patře je slabý signál. Použijte Hotel-Gast-3.
Z|Ah, jetzt geht es. Danke!|Aha, teď to jde. Děkuji!
R|Gern geschehen.|Není zač.`);
SV('hotel-stiznost', 'Špatný pokoj', null, `Z|Ich habe ein Doppelzimmer gebucht, aber das hier ist ein Einzelzimmer.|Rezervoval(a) jsem si dvoulůžkový pokoj, ale tohle je jednolůžkový.
R|Darf ich Ihre Buchung sehen?|Můžu vidět vaši rezervaci?
Z|Hier auf dem Handy.|Tady v mobilu.
R|Sie haben recht. Das war unser Fehler.|Máte pravdu. To byla naše chyba.
Z|Haben Sie noch ein Doppelzimmer?|Máte ještě dvoulůžkový pokoj?
R|Ja, sogar eine Suite. Ohne Aufpreis.|Ano, dokonce apartmá. Bez příplatku.`);
SV('hotel-stiznost', 'Rozbitý trezor', null, `Z|Der Safe in meinem Zimmer geht nicht auf.|Trezor v mém pokoji nejde otevřít.
R|Haben Sie einen Code eingegeben?|Zadal(a) jste kód?
Z|Ja, aber ich habe ihn vergessen.|Ano, ale zapomněl(a) jsem ho.
R|Kein Problem, ich komme mit dem Generalschlüssel.|Žádný problém, přijdu s generálním klíčem.
Z|Mein Pass ist im Safe. Ich brauche ihn bald.|Mám v trezoru pas. Budu ho brzy potřebovat.
R|Ich bin in fünf Minuten da.|Budu tam za pět minut.`);
SV('hotel-stiznost', 'Snídaně skončila', null, `Z|Es ist erst halb zehn, aber das Frühstück ist schon weg.|Je teprve půl desáté, ale snídaně už je pryč.
R|Das Frühstück geht nur bis neun Uhr.|Snídaně je jen do devíti hodin.
Z|Auf der Webseite steht bis zehn Uhr.|Na webu je napsáno do deseti.
R|Oh, dann ist die Webseite falsch. Entschuldigung.|Ach, pak je web špatně. Promiňte.
Z|Kann ich trotzdem etwas bekommen?|Můžu přesto něco dostat?
R|Ja, ich bringe Ihnen Kaffee und Brötchen.|Ano, přinesu vám kávu a rohlíky.`);
SV('hotel-stiznost', 'Hluční sousedé', {R:'Recepce (telefon)',Z:'Ty'}, `Z|Hallo, hier ist Zimmer 220. Im Zimmer nebenan ist eine Party.|Dobrý den, tady pokoj 220. Ve vedlejším pokoji je večírek.
R|Um diese Uhrzeit? Das tut mir leid.|V tuhle hodinu? To mě mrzí.
Z|Es ist schon ein Uhr nachts.|Už je jedna v noci.
R|Ich gehe sofort hin und spreche mit den Gästen.|Hned tam půjdu a promluvím s hosty.
Z|Vielen Dank.|Mockrát děkuji.
R|Gute Nacht und nochmals Entschuldigung.|Dobrou noc a ještě jednou se omlouvám.`);
SV('hotel-stiznost', 'Chybí polštář', null, `Z|Entschuldigung, ich habe nur ein Kissen. Kann ich noch eins haben?|Promiňte, mám jen jeden polštář. Můžu dostat ještě jeden?
R|Natürlich. Lieber ein festes oder ein weiches?|Samozřejmě. Raději tvrdý, nebo měkký?
Z|Ein weiches, bitte. Und eine zweite Decke.|Měkký, prosím. A druhou deku.
R|Ist Ihnen kalt?|Je vám zima?
Z|Ja, ein bisschen.|Ano, trochu.
R|Ich bringe alles in fünf Minuten.|Všechno přinesu za pět minut.`);
SV('kadernik', 'Jen zastřihnout', null, `F|Was kann ich für Sie tun?|Co pro vás můžu udělat?
Z|Nur die Spitzen schneiden, bitte.|Jen zastřihnout konečky, prosím.
F|Wie viel? Zwei Zentimeter?|Kolik? Dva centimetry?
Z|Ja, nicht mehr.|Ano, ne víc.
F|Soll ich die Haare auch waschen?|Mám vám vlasy i umýt?
Z|Ja, bitte.|Ano, prosím.
F|Gefällt es Ihnen so?|Líbí se vám to takhle?
Z|Ja, perfekt!|Ano, perfektní!`);
SV('kadernik', 'Úplně nový účes', null, `Z|Ich möchte etwas ganz Neues.|Chtěl(a) bych něco úplně nového.
F|Kurz oder lang?|Krátké, nebo dlouhé?
Z|Kurz. Wie auf diesem Foto.|Krátké. Jako na téhle fotce.
F|Das steht Ihnen bestimmt gut!|To vám určitě bude slušet!
Z|Ich bin ein bisschen nervös.|Trochu se bojím.
F|Keine Angst, Haare wachsen wieder.|Nebojte se, vlasy zase dorostou.
F|Fertig! Was sagen Sie?|Hotovo! Co tomu říkáte?
Z|Wow, ich sehe ganz anders aus!|Páni, vypadám úplně jinak!`);
SV('kadernik', 'Barvení', null, `Z|Ich möchte meine Haare färben.|Chtěl(a) bych si obarvit vlasy.
F|Welche Farbe?|Jakou barvu?
Z|Etwas heller. Vielleicht blond?|Něco světlejšího. Možná blond?
F|Das dauert etwa zwei Stunden.|To trvá asi dvě hodiny.
Z|Was kostet das?|Kolik to stojí?
F|Mit Schneiden 95 Euro.|I se stříháním 95 eur.
Z|Okay, machen wir das.|Dobře, uděláme to.`);
SV('kadernik', 'Pánský střih', null, `F|Wie möchten Sie die Haare?|Jak chcete vlasy?
Z|Hinten und an den Seiten kurz, oben etwas länger.|Vzadu a po stranách krátké, nahoře trochu delší.
F|Mit der Maschine?|Strojkem?
Z|Ja, an den Seiten Stufe drei.|Ano, po stranách trojka.
F|Und den Bart?|A vousy?
Z|Bitte auch ein bisschen kürzer.|Prosím taky trochu kratší.
F|So, fertig. 25 Euro, bitte.|Tak, hotovo. 25 eur, prosím.`);
SV('kadernik', 'Objednání telefonem', {F:'Kadeřnictví (telefon)',Z:'Ty'}, `Z|Hallo, ich möchte einen Termin machen.|Dobrý den, chtěl(a) bych se objednat.
F|Für Schneiden oder Färben?|Na stříhání, nebo barvení?
Z|Nur Schneiden.|Jen stříhání.
F|Am Donnerstag um 16 Uhr?|Ve čtvrtek v 16 hodin?
Z|Geht es auch am Samstag?|Šlo by to i v sobotu?
F|Samstag um 10 Uhr ist noch frei.|V sobotu v 10 hodin je ještě volno.
Z|Super, dann Samstag.|Super, tak v sobotu.`);
SV('kadernik', 'Moc krátké!', null, `F|So, fertig!|Tak, hotovo!
Z|Oh! Das ist aber sehr kurz.|Ach! To je ale hodně krátké.
F|Sie haben doch fünf Zentimeter gesagt.|Říkal(a) jste přece pět centimetrů.
Z|Nein, ich habe zwei Zentimeter gesagt.|Ne, říkal(a) jsem dva centimetry.
F|Oh, das tut mir sehr leid.|Ach, to mě moc mrzí.
F|Sie müssen heute nichts bezahlen.|Dnes nemusíte nic platit.
Z|Na gut. Die Haare wachsen ja wieder.|No dobře. Vlasy přece zase dorostou.`);
SV('kadernik', 'Dítě u kadeřníka', null, `Z|Mein Sohn braucht einen neuen Haarschnitt.|Můj syn potřebuje nový účes.
F|Wie alt ist er?|Kolik mu je?
Z|Sechs. Er sitzt nicht gern still.|Šest. Nerad sedí v klidu.
F|Kein Problem. Er darf einen Film auf dem Tablet sehen.|Žádný problém. Může se dívat na film na tabletu.
Z|Gute Idee! Was kostet Kinderhaarschnitt?|Dobrý nápad! Kolik stojí dětský střih?
F|15 Euro.|15 eur.`);
SV('kadernik', 'Na svatbu', null, `Z|Ich gehe am Samstag auf eine Hochzeit. Können Sie eine Hochsteckfrisur machen?|V sobotu jdu na svatbu. Můžete mi udělat drdol?
F|Ja, sehr gern. Haben Sie ein Foto?|Ano, moc ráda. Máte fotku?
Z|Ja, so ungefähr.|Ano, asi takhle.
F|Das ist schön. Kommen Sie am Samstag um neun.|To je hezké. Přijďte v sobotu v devět.
Z|Wie lange dauert es?|Jak dlouho to trvá?
F|Ungefähr eine Stunde.|Asi hodinu.`);
SV('kadernik', 'Tip na vlasy', null, `F|Ihre Haare sind sehr trocken.|Máte velmi suché vlasy.
Z|Ja, was kann ich machen?|Ano, co s tím můžu dělat?
F|Benutzen Sie eine Haarkur, einmal pro Woche.|Používejte kúru na vlasy, jednou týdně.
Z|Verkaufen Sie das hier?|Prodáváte to tady?
F|Ja, diese hier kostet 18 Euro.|Ano, tahle stojí 18 eur.
Z|Gut, ich nehme sie.|Dobře, vezmu si ji.`);
SV('kadernik', 'Spropitné', null, `F|Das macht 38 Euro.|To dělá 38 eur.
Z|Hier sind 40. Stimmt so.|Tady je 40. To je dobré.
F|Vielen Dank! Möchten Sie gleich einen neuen Termin?|Mockrát děkuji! Chcete se rovnou objednat znovu?
Z|Ja, in sechs Wochen.|Ano, za šest týdnů.
F|Am 15. Mai um 14 Uhr?|15. května ve 14 hodin?
Z|Passt!|Hodí se!`);
SV('kino', 'Vyprodaný film', null, `Z|Zwei Karten für den neuen Actionfilm, bitte.|Dva lístky na nový akční film, prosím.
K|Die Vorstellung um 20 Uhr ist leider ausverkauft.|Představení ve 20 hodin je bohužel vyprodané.
Z|Und später?|A později?
K|Um 22:30 Uhr gibt es noch Plätze.|Ve 22:30 jsou ještě místa.
Z|Das ist spät. Was läuft sonst um 20 Uhr?|To je pozdě. Co jiného běží ve 20 hodin?
K|Eine Komödie aus Frankreich.|Francouzská komedie.
Z|Okay, dann die Komödie.|Dobře, tak tu komedii.`);
SV('kino', 'Popcorn', {K:'Prodavač',Z:'Ty'}, `K|Möchten Sie Popcorn?|Chcete popcorn?
Z|Ja, süß oder salzig?|Ano, sladký, nebo slaný?
K|Beides gibt es. Und gemischt.|Obojí. A mix.
Z|Gemischt, mittel.|Mix, střední.
K|Und ein Getränk?|A nápoj?
Z|Eine Cola Zero.|Colu Zero.
K|Zusammen 9,50 Euro.|Dohromady 9,50 eur.`);
SV('kino', 'Originální znění', null, `Z|Läuft der Film auf Deutsch oder auf Englisch?|Běží film německy, nebo anglicky?
K|Um 18 Uhr auf Deutsch, um 21 Uhr im Original mit Untertiteln.|V 18 hodin německy, ve 21 v originále s titulky.
Z|Mit deutschen Untertiteln?|S německými titulky?
K|Ja, genau.|Ano, přesně.
Z|Dann um 21 Uhr, das ist gut zum Lernen.|Tak ve 21, to je dobré na učení.
K|Gute Idee!|Dobrý nápad!`);
SV('kino', 'Studentská sleva', null, `Z|Eine Karte, bitte. Gibt es Studentenrabatt?|Jeden lístek, prosím. Je sleva pro studenty?
K|Ja, am Montag und Dienstag.|Ano, v pondělí a v úterý.
Z|Heute ist Dienstag!|Dnes je úterý!
K|Richtig. Dann zeigen Sie bitte Ihren Ausweis.|Správně. Tak mi prosím ukažte průkaz.
Z|Hier.|Tady.
K|7 Euro statt 11.|7 eur místo 11.`);
SV('kino', '3D brýle', null, `Z|Ist der Film in 3D?|Je ten film ve 3D?
K|Ja. Die Brille kostet einen Euro extra.|Ano. Brýle stojí euro navíc.
Z|Ich habe eine Brille von letztem Mal.|Mám brýle z minula.
K|Dann brauchen Sie keine neue.|Pak nepotřebujete nové.
Z|Super. Eine Karte, Reihe zehn.|Super. Jeden lístek, řada deset.
K|Hier, Platz 5. Viel Spaß!|Tady, místo 5. Ať se líbí!`);
SV('kino', 'Někdo sedí na mém místě', {K:'Muž v kině',Z:'Ty'}, `Z|Entschuldigung, ich glaube, das ist mein Platz.|Promiňte, myslím, že tohle je moje místo.
K|Wirklich? Welcher Platz?|Opravdu? Které místo?
Z|Reihe 8, Platz 12.|Řada 8, místo 12.
K|Oh, ich habe Reihe 9. Entschuldigung!|Ach, já mám řadu 9. Promiňte!
Z|Kein Problem.|To nevadí.
K|Viel Spaß beim Film!|Užijte si film!`);
SV('kino', 'Rezervace online', null, `Z|Ich habe online reserviert. Wo bekomme ich die Karten?|Rezervoval(a) jsem online. Kde dostanu lístky?
K|Haben Sie den QR-Code?|Máte QR kód?
Z|Ja, hier auf dem Handy.|Ano, tady v mobilu.
K|Den können Sie direkt am Eingang zeigen.|Ten můžete ukázat přímo u vchodu.
Z|Ich muss also nichts drucken?|Takže nemusím nic tisknout?
K|Nein, das ist nicht nötig.|Ne, to není nutné.`);
SV('kino', 'Pro děti', null, `Z|Ist der Film für Kinder geeignet?|Je ten film vhodný pro děti?
K|Er ist ab zwölf.|Je od dvanácti let.
Z|Mein Sohn ist zehn.|Synovi je deset.
K|Dann empfehle ich den Zeichentrickfilm um 15 Uhr.|Pak doporučuji animovaný film v 15 hodin.
Z|Gut. Einmal Kind, einmal Erwachsener.|Dobře. Jedno dítě, jeden dospělý.
K|Das macht 17 Euro.|To dělá 17 eur.`);
SV('kino', 'Jak dlouho film trvá?', null, `Z|Wie lange dauert der Film?|Jak dlouho ten film trvá?
K|Zwei Stunden und vierzig Minuten.|Dvě hodiny a čtyřicet minut.
Z|Puh, das ist lang! Gibt es eine Pause?|Uf, to je dlouhé! Je přestávka?
K|Nein, leider nicht.|Ne, bohužel ne.
Z|Und wann beginnt der Film wirklich?|A kdy film opravdu začíná?
K|Nach 20 Minuten Werbung.|Po 20 minutách reklam.`);
SV('kino', 'Letní kino', {K:'Pokladna',Z:'Ty'}, `Z|Findet das Open-Air-Kino heute statt? Es regnet ein bisschen.|Koná se dnes letní kino? Trochu prší.
K|Ja, wir haben ein Dach über den Sitzen.|Ano, nad sedadly máme střechu.
Z|Wann beginnt der Film?|Kdy film začíná?
K|Wenn es dunkel ist, etwa um 21:30 Uhr.|Až bude tma, asi ve 21:30.
Z|Darf man Essen mitbringen?|Smí se nosit vlastní jídlo?
K|Ja, aber keine Glasflaschen.|Ano, ale žádné skleněné lahve.`);
SV('lekar', 'Chřipka', null, `A|Was fehlt Ihnen?|Co vám chybí?
P|Ich habe Fieber und Gliederschmerzen.|Mám horečku a bolí mě celé tělo.
A|Seit wann?|Od kdy?
P|Seit gestern Abend.|Od včerejšího večera.
A|Das ist wahrscheinlich eine Grippe.|To je pravděpodobně chřipka.
A|Bleiben Sie im Bett und trinken Sie viel.|Zůstaňte v posteli a hodně pijte.
P|Brauche ich eine Krankmeldung?|Potřebuji neschopenku?
A|Ja, ich schreibe Sie für eine Woche krank.|Ano, napíšu vám neschopenku na týden.`);
SV('lekar', 'Bolest zad', null, `P|Ich habe seit einer Woche Rückenschmerzen.|Týden mě bolí záda.
A|Wo genau tut es weh?|Kde přesně to bolí?
P|Hier unten.|Tady dole.
A|Haben Sie etwas Schweres getragen?|Nesl(a) jste něco těžkého?
P|Ja, beim Umzug.|Ano, při stěhování.
A|Ich verschreibe Ihnen Physiotherapie.|Předepíšu vám fyzioterapii.
P|Und Tabletten?|A prášky?
A|Nur wenn die Schmerzen sehr stark sind.|Jen když je bolest velmi silná.`);
SV('lekar', 'Kontrola krve', null, `A|Wir haben Ihr Blut untersucht.|Vyšetřili jsme vám krev.
P|Ist alles in Ordnung?|Je všechno v pořádku?
A|Fast. Sie haben zu wenig Eisen.|Skoro. Máte málo železa.
P|Was soll ich machen?|Co mám dělat?
A|Essen Sie mehr Fleisch oder Linsen.|Jezte víc masa nebo čočky.
A|Und nehmen Sie diese Tabletten einen Monat lang.|A berte tyto tablety po dobu jednoho měsíce.
P|Gut, danke.|Dobře, děkuji.`);
SV('lekar', 'Alergie', null, `P|Meine Augen jucken und ich muss oft niesen.|Svědí mě oči a často kýchám.
A|Ist das immer im Frühling?|Je to vždycky na jaře?
P|Ja, jedes Jahr im April.|Ano, každý rok v dubnu.
A|Das ist eine Pollenallergie.|To je alergie na pyl.
P|Gibt es ein Medikament?|Existuje nějaký lék?
A|Ja, Tabletten und Augentropfen.|Ano, tablety a oční kapky.
P|Machen die Tabletten müde?|Unavují ty tablety?
A|Nein, diese nicht.|Ne, tyhle ne.`);
SV('lekar', 'Očkování', null, `P|Ich fahre nach Thailand. Brauche ich eine Impfung?|Jedu do Thajska. Potřebuji očkování?
A|Wann fahren Sie?|Kdy jedete?
P|In sechs Wochen.|Za šest týdnů.
A|Gut, dann haben wir genug Zeit.|Dobře, pak máme dost času.
A|Ich empfehle Hepatitis A und Typhus.|Doporučuji hepatitidu A a tyfus.
P|Zahlt das die Krankenkasse?|Platí to pojišťovna?
A|Teilweise. Fragen Sie bei Ihrer Kasse.|Částečně. Zeptejte se ve své pojišťovně.`);
SV('lekar', 'Bolest v krku', null, `P|Mein Hals tut sehr weh.|Hodně mě bolí v krku.
A|Machen Sie bitte den Mund auf. Sagen Sie „Aaa“.|Otevřete prosím pusu. Řekněte „Ááá“.
P|Aaa.|Ááá.
A|Der Hals ist sehr rot. Haben Sie Fieber?|Krk je hodně červený. Máte horečku?
P|Ein bisschen, 37,8.|Trochu, 37,8.
A|Gurgeln Sie mit Salzwasser und trinken Sie Tee.|Kloktejte slanou vodu a pijte čaj.
P|Brauche ich Antibiotika?|Potřebuji antibiotika?
A|Nein, noch nicht.|Ne, zatím ne.`);
SV('lekar', 'Úraz kotníku', null, `P|Ich bin beim Joggen umgeknickt.|Při běhání jsem si podvrtl(a) kotník.
A|Zeigen Sie mal. Ist der Knöchel geschwollen?|Ukažte. Je kotník oteklý?
P|Ja, und ich kann kaum laufen.|Ano, a skoro nemůžu chodit.
A|Wir machen ein Röntgenbild.|Uděláme rentgen.
A|Zum Glück ist nichts gebrochen.|Naštěstí není nic zlomené.
P|Was muss ich tun?|Co musím dělat?
A|Kühlen und das Bein hochlegen.|Chladit a dát nohu nahoru.`);
SV('lekar', 'Špatně spím', null, `P|Ich schlafe seit Wochen schlecht.|Už týdny špatně spím.
A|Haben Sie Stress?|Máte stres?
P|Ja, viel Stress bei der Arbeit.|Ano, hodně stresu v práci.
A|Trinken Sie abends Kaffee?|Pijete večer kávu?
P|Manchmal, ja.|Někdy, ano.
A|Lassen Sie den Kaffee am Abend weg und machen Sie Sport.|Večer kávu vynechte a sportujte.
P|Und wenn das nicht hilft?|A když to nepomůže?
A|Dann kommen Sie in einem Monat wieder.|Pak přijďte za měsíc znovu.`);
SV('lekar', 'Recept na pravidelný lék', null, `P|Ich brauche ein neues Rezept für meine Tabletten.|Potřebuji nový recept na své prášky.
A|Für den Blutdruck?|Na tlak?
P|Ja, genau.|Ano, přesně.
A|Ich messe kurz Ihren Blutdruck. 130 zu 85, gut.|Krátce vám změřím tlak. 130 na 85, dobré.
A|Hier ist das Rezept für drei Monate.|Tady je recept na tři měsíce.
P|Vielen Dank.|Mockrát děkuji.`);
SV('lekar', 'Přeložit termín', {A:'Sestra (telefon)',P:'Ty'}, `P|Guten Tag, ich habe morgen um 9 Uhr einen Termin. Ich kann leider nicht kommen.|Dobrý den, mám zítra v 9 hodin termín. Bohužel nemůžu přijít.
A|Wie ist Ihr Name?|Jak se jmenujete?
P|Kovář.|Kovář.
A|Möchten Sie einen neuen Termin?|Chcete nový termín?
P|Ja, bitte. Nächste Woche?|Ano, prosím. Příští týden?
A|Mittwoch um 11 Uhr?|Ve středu v 11 hodin?
P|Ja, das passt. Danke!|Ano, to se hodí. Děkuji!`);
SV('lekarna', 'Rýma', null, `Z|Ich habe Schnupfen. Was können Sie mir empfehlen?|Mám rýmu. Co mi můžete doporučit?
L|Ein Nasenspray. Aber nur eine Woche benutzen.|Nosní sprej. Ale používejte ho jen týden.
Z|Haben Sie auch etwas Natürliches?|Máte i něco přírodního?
L|Ja, Salzwasser-Spray. Das können Sie länger nehmen.|Ano, sprej se slanou vodou. Ten můžete brát déle.
Z|Dann nehme ich beides.|Tak si vezmu obojí.
L|Das macht 11,40 Euro.|To dělá 11,40 eur.`);
SV('lekarna', 'Recept', null, `Z|Hier ist mein Rezept.|Tady je můj recept.
L|Moment. Das Medikament haben wir leider nicht da.|Moment. Ten lék bohužel nemáme.
Z|Oh nein. Wann bekommen Sie es?|Ale ne. Kdy ho dostanete?
L|Heute Nachmittag. Ab 15 Uhr können Sie es abholen.|Dnes odpoledne. Od 15 hodin si ho můžete vyzvednout.
Z|Muss ich etwas zuzahlen?|Musím něco doplácet?
L|Ja, fünf Euro.|Ano, pět eur.`);
SV('lekarna', 'Spálená kůže od slunce', null, `Z|Ich habe einen Sonnenbrand. Es tut sehr weh.|Spálil(a) jsem se od slunce. Hodně to bolí.
L|Oh, das sieht rot aus. Ich empfehle dieses Gel.|Ach, to vypadá červeně. Doporučuji tento gel.
Z|Wie oft soll ich es benutzen?|Jak často ho mám používat?
L|Drei- bis viermal am Tag.|Třikrát až čtyřikrát denně.
Z|Darf ich morgen wieder in die Sonne?|Můžu zítra zase na slunce?
L|Lieber nicht. Bleiben Sie ein paar Tage im Schatten.|Raději ne. Zůstaňte pár dní ve stínu.`);
SV('lekarna', 'Pro dítě', null, `Z|Mein Kind hat Fieber. Was kann ich ihm geben?|Moje dítě má horečku. Co mu můžu dát?
L|Wie alt ist das Kind?|Kolik je dítěti?
Z|Vier Jahre.|Čtyři roky.
L|Dann empfehle ich diesen Saft.|Pak doporučuji tento sirup.
Z|Wie viel soll es nehmen?|Kolik má brát?
L|Fünf Milliliter, höchstens dreimal am Tag.|Pět mililitrů, maximálně třikrát denně.
Z|Danke, das ist hilfreich.|Děkuji, to pomůže.`);
SV('lekarna', 'Kocovina', null, `Z|Ich habe starke Kopfschmerzen.|Mám silnou bolest hlavy.
L|Seit wann?|Od kdy?
Z|Seit heute Morgen. Gestern war eine Party …|Od dnešního rána. Včera byl večírek …
L|Ah, verstehe. Trinken Sie viel Wasser.|Aha, rozumím. Pijte hodně vody.
L|Und hier ist eine Tablette gegen Kopfschmerzen.|A tady je tableta proti bolesti hlavy.
Z|Danke. Nie wieder Party!|Děkuji. Už nikdy večírek!`);
SV('lekarna', 'Kašel', null, `Z|Ich huste die ganze Nacht.|Celou noc kašlu.
L|Ist der Husten trocken oder haben Sie Schleim?|Je to suchý kašel, nebo máte hleny?
Z|Trocken.|Suchý.
L|Dann nehmen Sie diesen Hustensaft vor dem Schlafen.|Tak si vezměte tento sirup proti kašli před spaním.
Z|Macht er müde?|Unavuje?
L|Ja, ein bisschen. Das ist nachts gut.|Ano, trochu. V noci je to dobré.`);
SV('lekarna', 'Kinetóza', null, `Z|Ich mache morgen eine Bootsfahrt und mir wird oft schlecht.|Zítra jedu lodí a často se mi dělá špatně.
L|Hier sind Tabletten gegen Reiseübelkeit.|Tady jsou tablety proti nevolnosti při cestování.
Z|Wann soll ich sie nehmen?|Kdy je mám vzít?
L|Eine halbe Stunde vor der Fahrt.|Půl hodiny před cestou.
Z|Darf ich danach Auto fahren?|Můžu potom řídit?
L|Nein, sie machen müde.|Ne, unavují.`);
SV('lekarna', 'Bodnutí hmyzem', null, `Z|Mich hat eine Wespe gestochen.|Píchla mě vosa.
L|Sind Sie allergisch?|Jste alergický/alergická?
Z|Nein, ich glaube nicht.|Ne, myslím, že ne.
L|Dann kühlen Sie die Stelle und nehmen Sie diese Salbe.|Pak to místo chlaďte a použijte tuto mast.
Z|Und wenn es dicker wird?|A když to bude víc otékat?
L|Dann gehen Sie bitte sofort zum Arzt.|Pak jděte prosím hned k lékaři.`);
SV('lekarna', 'Vitamíny', null, `Z|Ich bin immer müde. Haben Sie Vitamine?|Jsem pořád unavený/unavená. Máte vitamíny?
L|Ja. Vitamin D ist im Winter wichtig.|Ano. Vitamin D je v zimě důležitý.
Z|Wie nehme ich es?|Jak ho mám brát?
L|Eine Tablette täglich zum Frühstück.|Jednu tabletu denně ke snídani.
Z|Was kostet die Packung?|Kolik stojí balení?
L|8,90 Euro für drei Monate.|8,90 eur na tři měsíce.`);
SV('lekarna', 'Noční lékárna', {L:'Lékárnice',Z:'Ty'}, `Z|Gut, dass Sie offen haben! Ich brauche etwas gegen Durchfall.|Dobře, že máte otevřeno! Potřebuji něco proti průjmu.
L|Seit wann haben Sie Durchfall?|Od kdy máte průjem?
Z|Seit heute Abend.|Od dnešního večera.
L|Nehmen Sie diese Tabletten und trinken Sie viel.|Vezměte si tyto tablety a hodně pijte.
L|Nachts kostet es 2,50 Euro Notdienstgebühr extra.|V noci se platí navíc 2,50 eur pohotovostní poplatek.
Z|Kein Problem.|To nevadí.`);
SV('letiste', 'Příliš těžký kufr', null, `M|Ihr Koffer wiegt 26 Kilo. Erlaubt sind 23 Kilo.|Váš kufr váží 26 kilo. Povoleno je 23 kilo.
Z|Oh nein! Was kostet das extra?|Ale ne! Kolik se za to platí?
M|50 Euro.|50 eur.
Z|Kann ich etwas in mein Handgepäck legen?|Můžu něco dát do příručního zavazadla?
M|Ja, das können Sie machen.|Ano, to můžete udělat.
Z|So, jetzt sind es 23 Kilo.|Tak, teď je to 23 kilo.
M|Perfekt. Hier ist Ihre Bordkarte.|Perfektní. Tady je váš palubní lístek.`);
SV('letiste', 'Místo u okna', null, `M|Ihren Pass, bitte.|Váš pas, prosím.
Z|Hier. Kann ich einen Fensterplatz haben?|Tady. Můžu dostat místo u okna?
M|Leider sind alle Fensterplätze besetzt. Gang?|Bohužel jsou všechna místa u okna obsazená. Do uličky?
Z|Ja, Gang ist auch gut.|Ano, ulička je taky dobrá.
M|Platz 14C. Boarding ist um 10:20 Uhr.|Místo 14C. Nástup je v 10:20.
Z|Welches Gate?|Jaký gate?
M|Gate B12.|Gate B12.`);
SV('letiste', 'Bezpečnostní kontrola', {M:'Kontrola',Z:'Ty'}, `M|Bitte legen Sie alle Flüssigkeiten in die Box.|Dejte prosím všechny tekutiny do boxu.
Z|Auch die Zahnpasta?|I zubní pastu?
M|Ja, auch die Zahnpasta. Und den Laptop bitte extra.|Ano, i zubní pastu. A notebook prosím zvlášť.
Z|Muss ich die Schuhe ausziehen?|Musím si sundat boty?
M|Nein, nur den Gürtel.|Ne, jen pásek.
M|Die Wasserflasche ist zu groß. Die müssen Sie hierlassen.|Ta láhev vody je moc velká. Musíte ji tady nechat.
Z|Okay, kein Problem.|Dobře, žádný problém.`);
SV('letiste', 'Ztracené zavazadlo', {M:'Přepážka zavazadel',Z:'Ty'}, `Z|Mein Koffer ist nicht angekommen.|Můj kufr nepřiletěl.
M|Haben Sie den Gepäckschein?|Máte zavazadlový lístek?
Z|Ja, hier.|Ano, tady.
M|Wie sieht der Koffer aus?|Jak kufr vypadá?
Z|Groß, blau, mit einem gelben Band.|Velký, modrý, se žlutou páskou.
M|Er ist noch in Frankfurt. Er kommt morgen.|Je ještě ve Frankfurtu. Přiletí zítra.
Z|Können Sie ihn ins Hotel bringen?|Můžete ho dovézt do hotelu?
M|Ja, schreiben Sie bitte die Adresse hier auf.|Ano, napište sem prosím adresu.`);
SV('letiste', 'Zpožděný let', null, `Z|Mein Flug nach Prag hat Verspätung. Wie lange?|Můj let do Prahy má zpoždění. Jak dlouho?
M|Etwa zwei Stunden.|Asi dvě hodiny.
Z|Warum?|Proč?
M|Wegen des Wetters.|Kvůli počasí.
Z|Bekomme ich etwas zu essen?|Dostanu něco k jídlu?
M|Ja, hier ist ein Gutschein für 10 Euro.|Ano, tady je poukázka na 10 eur.`);
SV('letiste', 'Kde je gate?', {M:'Informace',Z:'Ty'}, `Z|Entschuldigung, wo ist Gate C40?|Promiňte, kde je gate C40?
M|Im Terminal 2. Nehmen Sie den Zug.|V terminálu 2. Jeďte vláčkem.
Z|Wie lange dauert das?|Jak dlouho to trvá?
M|Mit dem Zug fünf Minuten.|Vláčkem pět minut.
Z|Mein Boarding ist in 15 Minuten!|Nástup mám za 15 minut!
M|Dann beeilen Sie sich!|Tak si pospěšte!`);
SV('letiste', 'Online check-in', null, `Z|Ich habe online eingecheckt. Muss ich hier anstehen?|Odbavil(a) jsem se online. Musím tady stát ve frontě?
M|Haben Sie Gepäck zum Aufgeben?|Máte zavazadlo k odbavení?
Z|Nein, nur Handgepäck.|Ne, jen příruční zavazadlo.
M|Dann können Sie direkt zur Sicherheitskontrolle gehen.|Pak můžete jít rovnou na bezpečnostní kontrolu.
Z|Super, danke!|Super, děkuji!
M|Guten Flug!|Šťastný let!`);
SV('letiste', 'Pas propadl', null, `M|Ihr Pass ist abgelaufen.|Váš pas je propadlý.
Z|Was? Oh nein!|Cože? Ale ne!
M|Haben Sie einen Personalausweis?|Máte občanský průkaz?
Z|Ja, hier.|Ano, tady.
M|Für Spanien reicht der Ausweis. Alles gut.|Do Španělska stačí občanka. Všechno v pořádku.
Z|Puh, Glück gehabt!|Uf, to jsem měl(a) štěstí!`);
SV('letiste', 'Sportovní vybavení', null, `Z|Ich habe Skier dabei. Wo kann ich sie aufgeben?|Mám s sebou lyže. Kde je můžu odbavit?
M|Sperrgepäck geben Sie am Schalter 20 ab.|Nadrozměrná zavazadla odevzdáte u přepážky 20.
Z|Kostet das extra?|Platí se to zvlášť?
M|Haben Sie Sportgepäck gebucht?|Rezervoval(a) jste si sportovní zavazadlo?
Z|Ja, online.|Ano, online.
M|Dann ist alles bezahlt.|Pak je všechno zaplacené.`);
SV('letiste', 'Přestup', null, `Z|Ich fliege über München nach Barcelona. Muss ich mein Gepäck in München abholen?|Letím přes Mnichov do Barcelony. Musím si v Mnichově vyzvednout zavazadla?
M|Nein, der Koffer geht direkt nach Barcelona.|Ne, kufr poletí přímo do Barcelony.
Z|Und meine zweite Bordkarte?|A můj druhý palubní lístek?
M|Hier sind beide Bordkarten.|Tady jsou oba palubní lístky.
Z|Ist die Umsteigezeit genug? Nur 50 Minuten.|Stačí čas na přestup? Jen 50 minut.
M|Ja, das reicht.|Ano, to stačí.`);
SV('muzeum', 'Rodinná vstupenka', null, `Z|Wir sind zwei Erwachsene und drei Kinder.|Jsme dva dospělí a tři děti.
K|Dann nehmen Sie die Familienkarte. Sie kostet 25 Euro.|Tak si vezměte rodinnou vstupenku. Stojí 25 eur.
Z|Gibt es etwas für Kinder?|Je tu něco pro děti?
K|Ja, eine Rallye mit Fragen. Hier ist das Heft.|Ano, hra s otázkami. Tady je sešit.
Z|Toll! Und wo ist die Garderobe?|Skvělé! A kde je šatna?
K|Unten im Keller.|Dole ve sklepě.`);
SV('muzeum', 'Fotografovat?', null, `Z|Darf man im Museum fotografieren?|Smí se v muzeu fotit?
K|Ja, aber ohne Blitz.|Ano, ale bez blesku.
Z|Und in der Sonderausstellung?|A ve speciální výstavě?
K|Dort ist Fotografieren verboten.|Tam je focení zakázané.
Z|Okay, verstanden.|Dobře, rozumím.
K|Viel Spaß!|Ať se líbí!`);
SV('muzeum', 'Zdarma v neděli', null, `Z|Was kostet der Eintritt?|Kolik stojí vstupné?
K|Heute ist Sonntag. Der Eintritt ist frei.|Dnes je neděle. Vstup je zdarma.
Z|Wirklich? Super!|Opravdu? Super!
K|Sie brauchen trotzdem ein Ticket. Hier.|Přesto potřebujete vstupenku. Tady.
Z|Gibt es heute eine Führung?|Je dnes prohlídka s průvodcem?
K|Ja, um 14 Uhr. Sie kostet 3 Euro.|Ano, ve 14 hodin. Stojí 3 eura.`);
SV('muzeum', 'Batoh do skříňky', null, `K|Große Taschen dürfen Sie nicht mitnehmen.|Velké tašky si dovnitř brát nesmíte.
Z|Wo kann ich meinen Rucksack lassen?|Kde můžu nechat batoh?
K|In den Schließfächern dort.|Ve skříňkách tamhle.
Z|Brauche ich Geld dafür?|Potřebuji na to peníze?
K|Ja, eine Ein-Euro-Münze. Sie bekommen sie zurück.|Ano, euro minci. Dostanete ji zpátky.
Z|Ich habe keine Münze.|Nemám minci.
K|Ich wechsle Ihnen gern.|Rád vám rozměním.`);
SV('muzeum', 'Kavárna v muzeu', null, `Z|Gibt es hier ein Café?|Je tu kavárna?
K|Ja, im zweiten Stock mit Dachterrasse.|Ano, ve druhém patře se střešní terasou.
Z|Muss ich dafür Eintritt zahlen?|Musím na to platit vstupné?
K|Nein, das Café ist für alle.|Ne, kavárna je pro všechny.
Z|Super. Bis wann ist es offen?|Super. Do kdy je otevřená?
K|Bis 18 Uhr.|Do 18 hodin.`);
SV('muzeum', 'Bezbariérový přístup', null, `Z|Meine Mutter sitzt im Rollstuhl. Gibt es einen Aufzug?|Maminka je na vozíčku. Máte výtah?
K|Ja, der Aufzug ist rechts vom Eingang.|Ano, výtah je vpravo od vchodu.
Z|Sind alle Räume erreichbar?|Jsou dostupné všechny místnosti?
K|Ja, alle Ausstellungen.|Ano, všechny výstavy.
Z|Und gibt es Ermäßigung?|A je nějaká sleva?
K|Ja, und die Begleitperson ist frei.|Ano, a doprovod má vstup zdarma.`);
SV('muzeum', 'Zavírací doba', null, `Z|Wann schließt das Museum?|Kdy muzeum zavírá?
K|Um 17 Uhr. Sie haben noch eine Stunde.|V 17 hodin. Máte ještě hodinu.
Z|Reicht das für die ganze Ausstellung?|Stačí to na celou výstavu?
K|Nicht ganz. Sehen Sie am besten den ersten Stock.|Ne úplně. Nejlépe si projděte první patro.
Z|Ist das Ticket morgen noch gültig?|Platí vstupenka i zítra?
K|Nein, leider nur heute.|Ne, bohužel jen dnes.`);
SV('muzeum', 'Dotaz na obraz', {K:'Průvodkyně',Z:'Ty'}, `Z|Entschuldigung, von wem ist dieses Bild?|Promiňte, od koho je tento obraz?
K|Von Gustav Klimt.|Od Gustava Klimta.
Z|Wie alt ist es?|Jak je starý?
K|Er hat es 1907 gemalt.|Namaloval ho v roce 1907.
Z|Es ist wunderschön.|Je nádherný.
K|Ja, es ist das bekannteste Bild im Museum.|Ano, je to nejznámější obraz v muzeu.`);
SV('muzeum', 'Obchod s upomínkami', {K:'Prodavačka',Z:'Ty'}, `Z|Haben Sie Postkarten von diesem Bild?|Máte pohlednice s tímto obrazem?
K|Ja, hier. Eine kostet einen Euro.|Ano, tady. Jedna stojí euro.
Z|Und ein Poster?|A plakát?
K|Das Poster kostet 12 Euro.|Plakát stojí 12 eur.
Z|Ich nehme drei Postkarten und das Poster.|Vezmu si tři pohlednice a plakát.
K|Soll ich das Poster in eine Rolle packen?|Mám plakát zabalit do tubusu?
Z|Ja, bitte.|Ano, prosím.`);
SV('muzeum', 'Online vstupenka', null, `Z|Ich habe die Tickets online gekauft.|Koupil(a) jsem vstupenky online.
K|Zeigen Sie mir bitte den Code.|Ukažte mi prosím kód.
Z|Hier auf dem Handy.|Tady v mobilu.
K|Ihr Zeitfenster ist 11 Uhr. Jetzt ist es erst 10:30.|Váš časový slot je v 11. Teď je teprve 10:30.
Z|Kann ich trotzdem rein?|Můžu přesto dovnitř?
K|Heute ist nicht viel los. Bitte, gehen Sie rein.|Dnes tu moc lidí není. Prosím, jděte dovnitř.`);
SV('nadrazi', 'Zpáteční jízdenka', {M:'Pracovník',Z:'Ty'}, `Z|Eine Fahrkarte nach Dresden, bitte.|Jednu jízdenku do Drážďan, prosím.
M|Einfach oder hin und zurück?|Jednosměrnou, nebo zpáteční?
Z|Hin und zurück. Ich komme am Sonntag zurück.|Zpáteční. Vracím se v neděli.
M|Mit BahnCard?|S BahnCard?
Z|Nein, ich habe keine.|Ne, nemám.
M|Das kostet 58 Euro.|To stojí 58 eur.
Z|Gibt es einen günstigeren Zug?|Jede nějaký levnější vlak?
M|Ja, der Regionalzug kostet nur 30 Euro, aber er braucht länger.|Ano, regionální vlak stojí jen 30 eur, ale jede déle.`);
SV('nadrazi', 'Přestup', {M:'Pracovník',Z:'Ty'}, `Z|Muss ich umsteigen?|Musím přestupovat?
M|Ja, in Nürnberg.|Ano, v Norimberku.
Z|Wie viel Zeit habe ich zum Umsteigen?|Kolik mám času na přestup?
M|Zwölf Minuten. Der Anschlusszug fährt von Gleis 7.|Dvanáct minut. Navazující vlak jede z nástupiště 7.
Z|Und wenn mein Zug Verspätung hat?|A když bude můj vlak mít zpoždění?
M|Dann nehmen Sie einfach den nächsten Zug.|Pak prostě jedete dalším vlakem.`);
SV('nadrazi', 'Vlak je zrušený', {M:'Pracovník',Z:'Ty'}, `Z|Mein Zug nach Berlin fällt aus. Was soll ich machen?|Můj vlak do Berlína je zrušený. Co mám dělat?
M|Der nächste Zug fährt in einer Stunde.|Další vlak jede za hodinu.
Z|Gilt mein Ticket auch für diesen Zug?|Platí moje jízdenka i pro tento vlak?
M|Ja, natürlich.|Ano, samozřejmě.
Z|Bekomme ich Geld zurück?|Dostanu peníze zpátky?
M|Bei mehr als 60 Minuten Verspätung bekommen Sie 25 Prozent zurück.|Při zpoždění přes 60 minut dostanete zpátky 25 procent.`);
SV('nadrazi', 'Místenka', {M:'Pracovník',Z:'Ty'}, `Z|Kann ich einen Sitzplatz reservieren?|Můžu si zarezervovat místo k sezení?
M|Ja, das kostet 5,50 Euro.|Ano, to stojí 5,50 eur.
Z|Am Fenster, bitte. Und in Fahrtrichtung.|U okna, prosím. A po směru jízdy.
M|Wagen 8, Platz 45. Ist das okay?|Vůz 8, místo 45. Je to v pořádku?
Z|Ist das ein Ruhebereich?|Je to tichá zóna?
M|Ja, genau.|Ano, přesně.
Z|Perfekt!|Perfektní!`);
SV('nadrazi', 'S kolem', {M:'Pracovník',Z:'Ty'}, `Z|Darf ich mein Fahrrad mitnehmen?|Můžu si vzít kolo s sebou?
M|Im Regionalzug ja, im ICE nur mit Reservierung.|V regionálním vlaku ano, v ICE jen s rezervací.
Z|Brauche ich ein Ticket für das Fahrrad?|Potřebuji jízdenku na kolo?
M|Ja, eine Fahrradkarte für 6 Euro.|Ano, jízdenku pro kolo za 6 eur.
Z|Wo ist der Platz für Fahrräder?|Kde je místo na kola?
M|Am Anfang oder am Ende des Zuges.|Na začátku nebo na konci vlaku.`);
SV('nadrazi', 'Úschovna', {M:'Pracovník',Z:'Ty'}, `Z|Gibt es hier Schließfächer?|Jsou tady úschovné skříňky?
M|Ja, unten bei Gleis 1.|Ano, dole u nástupiště 1.
Z|Wie viel kostet ein großes Schließfach?|Kolik stojí velká skříňka?
M|Sechs Euro für 24 Stunden.|Šest eur na 24 hodin.
Z|Kann man mit Karte zahlen?|Dá se platit kartou?
M|Ja, mit Karte oder Münzen.|Ano, kartou nebo mincemi.`);
SV('nadrazi', 'Noční vlak', {M:'Pracovník',Z:'Ty'}, `Z|Gibt es einen Nachtzug nach Wien?|Jede noční vlak do Vídně?
M|Ja, um 22:15 Uhr.|Ano, ve 22:15.
Z|Was kostet ein Liegewagen?|Kolik stojí lehátkový vůz?
M|Im Sechserabteil 59 Euro, im Viererabteil 79 Euro.|V šestimístném kupé 59 eur, ve čtyřmístném 79 eur.
Z|Ist Frühstück dabei?|Je v tom snídaně?
M|Ja, ein kleines Frühstück.|Ano, malá snídaně.
Z|Dann Viererabteil, bitte.|Tak čtyřmístné kupé, prosím.`);
SV('nadrazi', 'Změna nástupiště', {M:'Cestující',Z:'Ty'}, `Z|Entschuldigung, fährt hier der Zug nach Hamburg?|Promiňte, jede odtud vlak do Hamburku?
M|Nein, es gab eine Durchsage. Er fährt heute von Gleis 12.|Ne, bylo hlášení. Dnes jede z nástupiště 12.
Z|Oh! Danke! Wo ist Gleis 12?|Ach! Díky! Kde je nástupiště 12?
M|Die Treppe runter und dann rechts.|Dolů po schodech a pak doprava.
Z|Wann fährt er?|Kdy jede?
M|In fünf Minuten. Beeilen Sie sich!|Za pět minut. Pospěšte si!`);
SV('nadrazi', 'Jízdenka v aplikaci', {M:'Pracovník',Z:'Ty'}, `Z|Ich habe das Ticket in der App gekauft. Muss ich es ausdrucken?|Koupil(a) jsem jízdenku v aplikaci. Musím ji vytisknout?
M|Nein, zeigen Sie im Zug einfach das Handy.|Ne, ve vlaku prostě ukážete mobil.
Z|Und wenn mein Akku leer ist?|A když budu mít vybitou baterii?
M|Dann ist es ein Problem. Nehmen Sie lieber eine Powerbank mit.|Pak je to problém. Raději si vezměte powerbanku.
Z|Gute Idee. Brauche ich auch meinen Ausweis?|Dobrý nápad. Potřebuji i průkaz?
M|Ja, bei Online-Tickets manchmal.|Ano, u online jízdenek někdy.`);
SV('nadrazi', 'Skupinová jízdenka', {M:'Pracovník',Z:'Ty'}, `Z|Wir sind fünf Personen. Gibt es ein Gruppenticket?|Je nás pět. Existuje skupinová jízdenka?
M|Ja, das Länder-Ticket für bis zu fünf Personen.|Ano, zemská jízdenka až pro pět osob.
Z|Was kostet es?|Kolik stojí?
M|Für fünf Personen 63 Euro.|Pro pět osob 63 eur.
Z|Gilt es den ganzen Tag?|Platí celý den?
M|Ja, aber nur in Regionalzügen.|Ano, ale jen v regionálních vlacích.`);
SV('objednavka-telefon', 'Čínské jídlo', {P:'Restaurace (telefon)',Z:'Ty'}, `P|China Restaurant Lotus, guten Abend!|Čínská restaurace Lotus, dobrý večer!
Z|Guten Abend! Ich möchte etwas bestellen.|Dobrý večer! Chtěl(a) bych si něco objednat.
P|Was möchten Sie?|Co si dáte?
Z|Einmal Nummer 23, gebratene Nudeln mit Huhn.|Jednou číslo 23, smažené nudle s kuřetem.
P|Scharf oder nicht scharf?|Pálivé, nebo nepálivé?
Z|Nicht so scharf, bitte. Und zwei Frühlingsrollen.|Ne moc pálivé, prosím. A dvě jarní závitky.
P|Ihre Adresse?|Vaše adresa?
Z|Bergstraße 7, dritter Stock.|Bergstraße 7, třetí patro.`);
SV('objednavka-telefon', 'Moc dlouhé čekání', null, `Z|Hallo, ich habe vor einer Stunde bestellt. Wo bleibt das Essen?|Dobrý den, objednal(a) jsem si před hodinou. Kde je to jídlo?
P|Wie ist Ihr Name?|Jak se jmenujete?
Z|Malý, Hauptstraße 20.|Malý, Hauptstraße 20.
P|Der Fahrer ist schon unterwegs. In zehn Minuten ist er da.|Řidič už je na cestě. Za deset minut tam bude.
Z|Okay, aber das ist sehr lange.|Dobře, ale to je dlouho.
P|Entschuldigung! Sie bekommen ein Getränk gratis.|Promiňte! Dostanete nápoj zdarma.`);
SV('objednavka-telefon', 'Bez sýra', null, `Z|Ich möchte eine Pizza ohne Käse bestellen. Geht das?|Chci si objednat pizzu bez sýra. Jde to?
P|Ja, kein Problem. Welche Pizza?|Ano, žádný problém. Jakou pizzu?
Z|Eine Pizza mit Gemüse.|Pizzu se zeleninou.
P|Sind Sie vegan?|Jste vegan(ka)?
Z|Ja.|Ano.
P|Dann haben wir auch veganen Käse.|Pak máme i veganský sýr.
Z|Oh super, dann mit veganem Käse!|Ó super, tak s veganským sýrem!`);
SV('objednavka-telefon', 'Platba při převzetí', null, `P|Wie möchten Sie bezahlen?|Jak chcete platit?
Z|Kann ich bar zahlen?|Můžu platit hotově?
P|Ja, beim Fahrer.|Ano, u řidiče.
Z|Hat der Fahrer Wechselgeld? Ich habe nur 50 Euro.|Má řidič na vrácení? Mám jen 50 eur.
P|Ja, das ist kein Problem.|Ano, to není problém.
Z|Gut. Wie lange dauert es?|Dobře. Jak dlouho to bude trvat?
P|Etwa 40 Minuten.|Asi 40 minut.`);
SV('objednavka-telefon', 'Rodinná objednávka', null, `Z|Wir möchten für fünf Personen bestellen.|Chtěli bychom objednat pro pět osob.
P|Gern. Was darf es sein?|Rádo se stane. Co to bude?
Z|Drei große Pizzen: Salami, Margherita und Hawaii.|Tři velké pizzy: salámovou, Margheritu a havajskou.
P|Möchten Sie auch Salat?|Chcete i salát?
Z|Ja, einen großen gemischten Salat.|Ano, velký míchaný salát.
P|Ab 40 Euro ist die Lieferung gratis.|Od 40 eur je doprava zdarma.
Z|Super! Was kostet alles zusammen?|Super! Kolik to stojí dohromady?
P|45 Euro.|45 eur.`);
SV('objednavka-telefon', 'Chybí nápoj', null, `Z|Hallo, ich habe gerade das Essen bekommen. Aber die Cola fehlt.|Dobrý den, právě jsem dostal(a) jídlo. Ale chybí cola.
P|Oh, das tut mir leid.|Ach, to mě mrzí.
Z|Und die Pizza ist kalt.|A pizza je studená.
P|Das ist nicht gut. Wir schicken eine neue Pizza und die Cola.|To není dobré. Pošleme novou pizzu a colu.
Z|Danke, das ist nett.|Děkuji, to je milé.
P|In 20 Minuten ist alles bei Ihnen.|Za 20 minut bude všechno u vás.`);
SV('objednavka-telefon', 'Vyzvednutí osobně', null, `Z|Ich möchte bestellen und selbst abholen.|Chci si objednat a vyzvednout osobně.
P|Gern. Was möchten Sie?|Rádo se stane. Co si dáte?
Z|Zweimal Lasagne.|Dvakrát lasagne.
P|Beim Abholen gibt es zehn Prozent Rabatt.|Při vyzvednutí je sleva deset procent.
Z|Toll! Wann ist es fertig?|Skvělé! Kdy to bude hotové?
P|In 25 Minuten.|Za 25 minut.`);
SV('objednavka-telefon', 'Alergie na ořechy', null, `Z|Ich habe eine Nussallergie. Ist in dem Pesto Nüsse?|Mám alergii na ořechy. Jsou v tom pestu ořechy?
P|Ja, Pinienkerne.|Ano, piniové oříšky.
Z|Dann nehme ich lieber die Tomatensoße.|Tak si raději vezmu rajčatovou omáčku.
P|Die ist ohne Nüsse.|Ta je bez ořechů.
Z|Gut. Und können Sie in der Küche aufpassen?|Dobře. A můžete v kuchyni dávat pozor?
P|Ja, ich sage es dem Koch.|Ano, řeknu to kuchaři.`);
SV('objednavka-telefon', 'Zavřeno', {P:'Pizzerie (telefon)',Z:'Ty'}, `Z|Hallo, liefern Sie noch?|Dobrý den, ještě rozvážíte?
P|Leider nicht mehr. Die Küche ist um 22 Uhr zu.|Bohužel už ne. Kuchyně zavírá ve 22 hodin.
Z|Oh, schade. Und morgen Mittag?|Ach, škoda. A zítra v poledne?
P|Ab 11:30 Uhr.|Od 11:30.
Z|Kann ich schon jetzt für morgen bestellen?|Můžu si už teď objednat na zítra?
P|Ja, über unsere Webseite.|Ano, přes naše webové stránky.`);
SV('objednavka-telefon', 'Najít dům', {P:'Řidič (telefon)',Z:'Ty'}, `P|Hallo, hier ist der Fahrer. Ich finde Ihr Haus nicht.|Dobrý den, tady řidič. Nemůžu najít váš dům.
Z|Wo sind Sie jetzt?|Kde teď jste?
P|Vor der Apotheke.|Před lékárnou.
Z|Fahren Sie in den Hof. Das Haus ist hinten links.|Zajeďte do dvora. Dům je vzadu vlevo.
P|Ah, ich sehe es. Welche Klingel?|Aha, vidím ho. Který zvonek?
Z|Novák, ganz oben.|Novák, úplně nahoře.`);
SV('obleceni-obchod', 'Jiná velikost', null, `Z|Haben Sie diese Hose in Größe 40?|Máte tyto kalhoty ve velikosti 40?
V|Moment, ich schaue nach. Ja, hier.|Moment, podívám se. Ano, tady.
Z|Wo kann ich sie anprobieren?|Kde si je můžu vyzkoušet?
V|Die Umkleidekabinen sind hinten.|Kabinky jsou vzadu.
Z|Sie passen perfekt!|Sedí perfektně!
V|Möchten Sie sie nehmen?|Chcete si je vzít?
Z|Ja, bitte.|Ano, prosím.`);
SV('obleceni-obchod', 'Moc drahé', null, `Z|Was kostet diese Jacke?|Kolik stojí tahle bunda?
V|189 Euro.|189 eur.
Z|Oh, das ist zu teuer für mich.|Ach, to je pro mě moc drahé.
V|Wir haben ähnliche Jacken im Sale.|Podobné bundy máme ve výprodeji.
Z|Wo?|Kde?
V|Hier, diese kostet nur 79 Euro.|Tady, tahle stojí jen 79 eur.
Z|Die gefällt mir auch!|Ta se mi taky líbí!`);
SV('obleceni-obchod', 'Na pohovor', null, `Z|Ich habe nächste Woche ein Vorstellungsgespräch. Ich brauche ein Hemd.|Příští týden mám pohovor. Potřebuji košili.
V|Welche Farbe möchten Sie?|Jakou barvu chcete?
Z|Weiß oder hellblau.|Bílou nebo světle modrou.
V|Welche Größe tragen Sie?|Jakou velikost nosíte?
Z|M, glaube ich.|Myslím, že M.
V|Brauchen Sie auch eine Krawatte?|Potřebujete i kravatu?
Z|Ja, eine dunkelblaue, bitte.|Ano, tmavě modrou, prosím.`);
SV('obleceni-obchod', 'Výměna dárku', null, `Z|Ich habe diesen Pullover geschenkt bekommen. Er ist zu klein.|Dostal(a) jsem tenhle svetr jako dárek. Je moc malý.
V|Haben Sie den Kassenbon?|Máte účtenku?
Z|Nein, nur den Geschenkbon.|Ne, jen dárkovou účtenku.
V|Das reicht. Möchten Sie eine andere Größe?|To stačí. Chcete jinou velikost?
Z|Ja, eine Nummer größer.|Ano, o číslo větší.
V|Hier, bitte. Probieren Sie ihn an.|Tady, prosím. Vyzkoušejte si ho.`);
SV('obleceni-obchod', 'Boty', {V:'Prodavač',Z:'Ty'}, `Z|Ich suche Laufschuhe.|Hledám běžecké boty.
V|Welche Schuhgröße haben Sie?|Jakou máte velikost bot?
Z|Größe 42.|Velikost 42.
V|Laufen Sie auf der Straße oder im Wald?|Běháte po silnici, nebo v lese?
Z|Meistens im Park.|Většinou v parku.
V|Dann empfehle ich diese hier.|Pak doporučuji tyhle.
Z|Sie sind sehr bequem!|Jsou velmi pohodlné!`);
SV('obleceni-obchod', 'Na zimu', null, `Z|Ich brauche eine warme Winterjacke.|Potřebuji teplou zimní bundu.
V|Mit Daunen oder synthetisch?|S peřím, nebo syntetickou?
Z|Ohne Daunen, bitte.|Bez peří, prosím.
V|Diese ist sehr warm und wasserdicht.|Tahle je velmi teplá a nepromokavá.
Z|Hat sie eine Kapuze?|Má kapuci?
V|Ja, man kann sie abnehmen.|Ano, dá se odepnout.`);
SV('obleceni-obchod', 'Nemá to v té barvě', null, `Z|Haben Sie dieses Kleid auch in Rot?|Máte tyhle šaty i v červené?
V|Leider nur in Schwarz und Grün.|Bohužel jen v černé a zelené.
Z|Können Sie es in Rot bestellen?|Můžete je objednat v červené?
V|Ja, online. In drei Tagen ist es da.|Ano, online. Za tři dny tu budou.
Z|Gut, dann bestelle ich es.|Dobře, tak si je objednám.
V|Wir rufen Sie an, wenn es da ist.|Zavoláme vám, až tu budou.`);
SV('obleceni-obchod', 'Poradit od prodavačky', null, `Z|Was meinen Sie, steht mir die Farbe?|Co myslíte, sluší mi ta barva?
V|Ja, Blau steht Ihnen sehr gut.|Ano, modrá vám moc sluší.
Z|Ist sie nicht zu eng?|Není moc úzká?
V|Nein, sie sitzt perfekt.|Ne, sedí perfektně.
Z|Gut, dann nehme ich sie.|Dobře, tak si ji vezmu.
V|Eine gute Wahl!|Dobrá volba!`);
SV('obleceni-obchod', 'Výprodej', null, `Z|Ist das auch im Sale?|Je tohle taky ve výprodeji?
V|Ja, alles mit rotem Schild ist 50 Prozent billiger.|Ano, všechno s červenou cedulkou je o 50 procent levnější.
Z|Dann kostet das T-Shirt nur zehn Euro?|Takže to tričko stojí jen deset eur?
V|Genau.|Přesně.
Z|Kann ich es umtauschen?|Můžu ho vyměnit?
V|Nein, Sale-Artikel sind vom Umtausch ausgeschlossen.|Ne, zboží ve výprodeji se nevyměňuje.`);
SV('obleceni-obchod', 'Placení a taška', null, `V|Das macht 64,90 Euro.|To dělá 64,90 eur.
Z|Mit Karte, bitte.|Kartou, prosím.
V|Möchten Sie eine Tüte?|Chcete tašku?
Z|Nein, danke. Ich habe einen Rucksack.|Ne, děkuji. Mám batoh.
V|Haben Sie unsere Kundenkarte?|Máte naši zákaznickou kartu?
Z|Nein. Was bringt die Karte?|Ne. Co ta karta přináší?
V|Fünf Prozent Rabatt bei jedem Einkauf.|Pět procent slevy při každém nákupu.`);
SV('pozvani-na-obed', 'Dárek pro hostitelku', null, `Z|Guten Tag, Frau Huber! Hier, ein paar Blumen für Sie.|Dobrý den, paní Huberová! Tady, pár květin pro vás.
H|Oh, wie schön! Das war doch nicht nötig.|Ach, jak krásné! To přece nebylo nutné.
Z|Doch, gern. Danke für die Einladung!|Ale ano, rád(a). Děkuji za pozvání!
H|Kommen Sie herein. Möchten Sie etwas trinken?|Pojďte dál. Chcete něco k pití?
Z|Ja, ein Glas Wasser, bitte.|Ano, sklenici vody, prosím.
H|Das Essen ist gleich fertig.|Jídlo bude hned hotové.`);
SV('pozvani-na-obed', 'Přidat si', null, `H|Möchten Sie noch etwas Braten?|Dáte si ještě trochu pečeně?
Z|Ja, gern. Es schmeckt wirklich sehr gut.|Ano, rád(a). Opravdu je to moc dobré.
H|Und noch Kartoffeln?|A ještě brambory?
Z|Nein danke, nur ein bisschen Fleisch.|Ne děkuji, jen trochu masa.
H|Das ist ein Rezept von meiner Mutter.|To je recept od mé maminky.
Z|Können Sie mir das Rezept geben?|Můžete mi dát ten recept?
H|Natürlich, ich schreibe es Ihnen auf.|Samozřejmě, napíšu vám ho.`);
SV('pozvani-na-obed', 'Už nemůžu', null, `H|Noch ein Stück Kuchen?|Ještě kousek koláče?
Z|Nein danke, ich bin wirklich satt.|Ne děkuji, opravdu jsem sytý/sytá.
H|Nur ein kleines Stück!|Jen malý kousek!
Z|Okay, aber wirklich nur ein kleines.|Dobře, ale opravdu jen malý.
H|Sie essen ja wie ein Vogel!|Vy jíte jako ptáček!
Z|Es war so viel und so lecker!|Bylo toho tolik a tak dobré!`);
SV('pozvani-na-obed', 'Vegetariánka u stolu', null, `H|Heute gibt es Schweinebraten mit Knödeln.|Dnes je vepřová pečeně s knedlíky.
Z|Es tut mir leid, ich esse kein Fleisch.|Je mi to líto, nejím maso.
H|Oh, das wusste ich nicht!|Ach, to jsem nevěděla!
Z|Kein Problem. Die Knödel und der Salat reichen mir.|To nevadí. Knedlíky a salát mi stačí.
H|Ich mache Ihnen schnell ein Omelett.|Rychle vám udělám omeletu.
Z|Das ist sehr lieb, danke!|To je moc milé, děkuji!`);
SV('pozvani-na-obed', 'Pomoct s nádobím', null, `Z|Kann ich Ihnen beim Abwasch helfen?|Můžu vám pomoct s nádobím?
H|Nein, nein, Sie sind Gast!|Ne, ne, vy jste host!
Z|Ich helfe gern. Ich trockne ab.|Rád(a) pomůžu. Budu utírat.
H|Na gut. Das Geschirrtuch hängt dort.|No dobře. Utěrka visí tamhle.
Z|Wohin kommen die Teller?|Kam patří talíře?
H|In den Schrank links.|Do skříňky vlevo.`);
SV('pozvani-na-obed', 'Rozloučení', null, `Z|Es ist schon spät. Ich muss leider gehen.|Už je pozdě. Bohužel musím jít.
H|Schon? Schade!|Už? Škoda!
Z|Vielen Dank für das tolle Essen.|Mockrát děkuji za skvělé jídlo.
H|Gern geschehen. Kommen Sie gut nach Hause!|Rádo se stalo. Dobře dojděte domů!
Z|Nächstes Mal koche ich für Sie.|Příště uvařím já pro vás.
H|Da freue ich mich schon!|Na to se už těším!`);
SV('pozvani-na-obed', 'Pozdní příchod', null, `Z|Entschuldigen Sie bitte die Verspätung! Der Bus kam nicht.|Omlouvám se za zpoždění! Nepřijel autobus.
H|Kein Problem. Wir haben auf Sie gewartet.|To nevadí. Čekali jsme na vás.
Z|Das ist sehr nett.|To je moc milé.
H|Setzen Sie sich, die Suppe ist noch warm.|Posaďte se, polévka je ještě teplá.
Z|Es riecht wunderbar!|Voní to nádherně!
H|Guten Appetit!|Dobrou chuť!`);
SV('pozvani-na-obed', 'Rozhovor u stolu', {H:'Pan Huber',Z:'Ty'}, `H|Wie gefällt es Ihnen in Deutschland?|Jak se vám v Německu líbí?
Z|Sehr gut. Die Leute sind freundlich.|Moc. Lidé jsou přátelští.
H|Und das Wetter?|A počasí?
Z|Das Wetter ist wie in Tschechien.|Počasí je jako v Česku.
H|Was vermissen Sie am meisten?|Co vám nejvíc chybí?
Z|Meine Familie und das tschechische Bier!|Moje rodina a české pivo!`);
SV('pozvani-na-obed', 'Děti u stolu', {H:'Paní Huber',K:'Lisa (8)',Z:'Ty'}, `K|Wer bist du?|Kdo jsi?
Z|Ich bin Petra, eine Freundin von deiner Mama.|Já jsem Petra, kamarádka tvojí maminky.
K|Sprichst du Tschechisch?|Mluvíš česky?
Z|Ja. Möchtest du ein Wort lernen?|Ano. Chceš se naučit nějaké slovo?
K|Ja! Wie sagt man „Danke“?|Ano! Jak se řekne „Danke“?
Z|„Děkuju“.|„Děkuju.“
H|Lisa, iss bitte deine Suppe.|Liso, jez prosím polévku.`);
SV('pozvani-na-obed', 'Kávu po obědě', null, `H|Möchten Sie einen Kaffee?|Dáte si kávu?
Z|Ja, gern. Mit etwas Milch.|Ano, rád(a). S trochou mléka.
H|Zucker?|Cukr?
Z|Nein, danke.|Ne, děkuji.
H|Wir trinken ihn im Garten. Die Sonne scheint.|Vypijeme ji na zahradě. Svítí sluníčko.
Z|Was für ein schöner Garten!|Jaká krásná zahrada!`);
SV('prohlidka-mesta', 'Stará radnice', null, `F|Hier sehen Sie das alte Rathaus.|Tady vidíte starou radnici.
Z|Wie alt ist es?|Jak je stará?
F|Es ist über 600 Jahre alt.|Je přes 600 let stará.
Z|Kann man hinein?|Dá se dovnitř?
F|Ja, am Wochenende.|Ano, o víkendu.
Z|Und was ist das für eine Uhr?|A co je to za hodiny?
F|Das ist die berühmte Kunstuhr. Um zwölf tanzen die Figuren.|To jsou slavné orloje. Ve dvanáct tančí figurky.`);
SV('prohlidka-mesta', 'Pauza na jídlo', null, `F|Jetzt machen wir eine Pause von einer Stunde.|Teď si dáme hodinovou přestávku.
Z|Wo kann man hier gut essen?|Kde se tu dá dobře najíst?
F|Die Gaststätte am Fluss ist typisch für die Region.|Hostinec u řeky je typický pro region.
Z|Ist sie teuer?|Je drahý?
F|Nein, ganz normal.|Ne, úplně normální.
Z|Wo treffen wir uns danach?|Kde se pak sejdeme?
F|Hier am Brunnen, um 13 Uhr.|Tady u kašny, ve 13 hodin.`);
SV('prohlidka-mesta', 'Ptá se na historii', null, `Z|Warum ist hier ein Stück Mauer?|Proč je tady kus zdi?
F|Das ist ein Teil der Berliner Mauer.|To je část Berlínské zdi.
Z|Wann ist die Mauer gefallen?|Kdy padla zeď?
F|Am 9. November 1989.|9. listopadu 1989.
Z|Das ist ja interessant. In Prag war das auch 1989.|To je zajímavé. V Praze to bylo taky v roce 1989.
F|Genau, die Samtene Revolution!|Přesně, sametová revoluce!`);
SV('prohlidka-mesta', 'Výstup na věž', null, `F|Möchten Sie auf den Turm steigen?|Chcete vystoupat na věž?
Z|Wie viele Stufen sind es?|Kolik je to schodů?
F|Genau 333.|Přesně 333.
Z|Puh! Gibt es einen Aufzug?|Uf! Je tam výtah?
F|Nein, leider nicht. Aber oben ist der Blick fantastisch.|Ne, bohužel. Ale nahoře je fantastický výhled.
Z|Okay, ich versuche es!|Dobře, zkusím to!`);
SV('prohlidka-mesta', 'Zpoždění na prohlídku', null, `Z|Entschuldigung, ist das die Stadtführung um 10 Uhr?|Promiňte, je tohle prohlídka města v 10 hodin?
F|Ja, wir haben schon angefangen.|Ano, už jsme začali.
Z|Kann ich noch mitkommen?|Můžu se ještě přidat?
F|Natürlich. Haben Sie ein Ticket?|Samozřejmě. Máte lístek?
Z|Ja, online gekauft.|Ano, koupený online.
F|Gut, dann kommen Sie mit. Wir gehen jetzt zur Kirche.|Dobře, tak pojďte. Teď jdeme ke kostelu.`);
SV('prohlidka-mesta', 'Prohlídka na kole', null, `F|Heute machen wir die Tour mit dem Fahrrad.|Dnes jedeme prohlídku na kole.
Z|Wie lang ist die Tour?|Jak dlouhá je ta trasa?
F|Ungefähr 15 Kilometer.|Asi 15 kilometrů.
Z|Ist das anstrengend?|Je to náročné?
F|Nein, es ist alles flach.|Ne, všechno je po rovině.
Z|Gut! Bekommen wir einen Helm?|Dobře! Dostaneme helmu?
F|Ja, hier ist einer für Sie.|Ano, tady je jedna pro vás.`);
SV('prohlidka-mesta', 'Ztratil(a) jsem skupinu', {F:'Průvodkyně (telefon)',Z:'Ty'}, `Z|Hallo, hier ist Jana aus Ihrer Gruppe. Ich habe die Gruppe verloren!|Dobrý den, tady Jana z vaší skupiny. Ztratila jsem skupinu!
F|Oh! Wo sind Sie jetzt?|Ach! Kde teď jste?
Z|Vor einem großen Museum.|Před nějakým velkým muzeem.
F|Wir sind direkt dahinter, im Park.|Jsme hned za ním, v parku.
Z|Ah gut, ich komme sofort!|Aha dobře, hned přijdu!
F|Wir warten auf Sie.|Počkáme na vás.`);
SV('prohlidka-mesta', 'Tip na večer', null, `Z|Was kann man hier am Abend machen?|Co se tady dá dělat večer?
F|Es gibt viele Bars in der Altstadt.|Ve starém městě je hodně barů.
Z|Und etwas mit Musik?|A něco s hudbou?
F|Im Jazzclub ist heute ein Konzert.|V jazzovém klubu je dnes koncert.
Z|Wo ist der Jazzclub?|Kde je ten jazzový klub?
F|Neben dem Theater. Ich zeige es Ihnen auf der Karte.|Vedle divadla. Ukážu vám to na mapě.`);
SV('prohlidka-mesta', 'Prší', null, `F|Leider regnet es heute. Wir gehen deshalb zuerst ins Museum.|Bohužel dnes prší. Proto půjdeme nejdřív do muzea.
Z|Gute Idee! Ist der Eintritt im Preis?|Dobrý nápad! Je vstupné v ceně?
F|Ja, alles ist inklusive.|Ano, všechno je v ceně.
Z|Und wenn es später nicht mehr regnet?|A když už později nebude pršet?
F|Dann machen wir den Spaziergang durch die Altstadt.|Pak se projdeme starým městem.
Z|Ich hoffe, die Sonne kommt!|Doufám, že vyjde sluníčko!`);
SV('prohlidka-mesta', 'Spropitné průvodkyni', null, `F|So, das war unsere Tour. Haben Sie noch Fragen?|Tak, to byla naše prohlídka. Máte ještě otázky?
Z|Nein, es war sehr interessant. Vielen Dank!|Ne, bylo to velmi zajímavé. Mockrát děkuji!
F|Das freut mich.|To mě těší.
Z|Hier, ein kleines Trinkgeld für Sie.|Tady, malé spropitné pro vás.
F|Oh, danke schön! Genießen Sie Ihren Aufenthalt!|Ó, děkuji pěkně! Užijte si pobyt!
Z|Danke, tschüss!|Díky, na shledanou!`);
SV('pujcovna-kol', 'Elektrokolo', null, `Z|Haben Sie auch E-Bikes?|Máte i elektrokola?
M|Ja. Ein E-Bike kostet 35 Euro am Tag.|Ano. Elektrokolo stojí 35 eur na den.
Z|Wie weit kann man damit fahren?|Jak daleko se na něm dá dojet?
M|Mit einem Akku ungefähr 80 Kilometer.|Na jednu baterii asi 80 kilometrů.
Z|Kann man es unterwegs laden?|Dá se po cestě nabít?
M|Ja, in vielen Restaurants an der Strecke.|Ano, v mnoha restauracích na trase.
Z|Super, ich nehme eins.|Super, jedno si vezmu.`);
SV('pujcovna-kol', 'Dětská sedačka', null, `Z|Wir möchten zwei Fahrräder und einen Kindersitz.|Chtěli bychom dvě kola a dětskou sedačku.
M|Wie alt ist das Kind?|Kolik je dítěti?
Z|Drei Jahre.|Tři roky.
M|Gut. Der Kindersitz kostet 5 Euro extra.|Dobře. Dětská sedačka stojí 5 eur navíc.
Z|Haben Sie auch einen Kinderhelm?|Máte i dětskou helmu?
M|Ja, der ist gratis.|Ano, ta je zdarma.`);
SV('pujcovna-kol', 'Defekt na cestě', {M:'Půjčovna (telefon)',Z:'Ty'}, `Z|Hallo, ich habe ein Fahrrad bei Ihnen gemietet. Der Reifen ist platt.|Dobrý den, půjčil(a) jsem si u vás kolo. Mám prázdnou pneumatiku.
M|Wo sind Sie?|Kde jste?
Z|Am See, ungefähr zehn Kilometer von der Stadt.|U jezera, asi deset kilometrů od města.
M|In der Tasche ist ein Reparaturset.|V brašně je sada na opravu.
Z|Ich kann das leider nicht.|To bohužel neumím.
M|Kein Problem, wir kommen mit dem Auto und bringen ein neues Fahrrad.|Žádný problém, přijedeme autem a přivezeme nové kolo.`);
SV('pujcovna-kol', 'Na více dní', null, `Z|Was kostet ein Fahrrad für eine Woche?|Kolik stojí kolo na týden?
M|Für eine Woche 70 Euro.|Na týden 70 eur.
Z|Das ist günstig! Brauche ich eine Kaution?|To je levné! Potřebuji zálohu?
M|Ja, 100 Euro oder Ihren Ausweis.|Ano, 100 eur nebo váš průkaz.
Z|Ich gebe lieber die 100 Euro.|Raději dám těch 100 eur.
M|Sie bekommen sie bei der Rückgabe zurück.|Dostanete je zpátky při vrácení.`);
SV('pujcovna-kol', 'Doporučená trasa', null, `Z|Können Sie uns eine schöne Strecke empfehlen?|Můžete nám doporučit hezkou trasu?
M|Fahren Sie am Fluss entlang bis zur Burg.|Jeďte podél řeky až k hradu.
Z|Wie lange dauert das?|Jak dlouho to trvá?
M|Etwa zwei Stunden. Es gibt dort ein gutes Café.|Asi dvě hodiny. Je tam dobrá kavárna.
Z|Ist der Weg asphaltiert?|Je cesta asfaltová?
M|Ja, fast überall.|Ano, skoro všude.`);
SV('pujcovna-kol', 'Vrácení pozdě', null, `Z|Entschuldigung, wir sind eine Stunde zu spät.|Promiňte, jdeme o hodinu později.
M|Das kostet leider fünf Euro extra.|To bohužel stojí pět eur navíc.
Z|Okay, das ist fair.|Dobře, to je fér.
M|War alles in Ordnung mit den Rädern?|Bylo s koly všechno v pořádku?
Z|Ja, nur die Bremse vorne ist etwas schwach.|Ano, jen přední brzda je trochu slabá.
M|Danke, ich schaue mir das an.|Děkuji, podívám se na to.`);
SV('pujcovna-kol', 'Zámek', null, `M|Hier ist das Schloss. Der Code ist 4-7-1-2.|Tady je zámek. Kód je 4-7-1-2.
Z|Wie funktioniert das?|Jak to funguje?
M|Zahlen einstellen und ziehen.|Nastavíte čísla a zatáhnete.
Z|Und wenn jemand das Fahrrad stiehlt?|A co když někdo kolo ukradne?
M|Dann zahlt die Versicherung. Aber bitte immer abschließen!|Pak zaplatí pojišťovna. Ale prosím vždycky zamykejte!
Z|Klar, mache ich.|Jasně, budu.`);
SV('pujcovna-kol', 'Sdílené kolo v aplikaci', {M:'Kamarád',Z:'Ty'}, `Z|Wie funktionieren diese Leihräder hier?|Jak fungují tahle sdílená kola?
M|Du lädst die App herunter und scannst den QR-Code.|Stáhneš si aplikaci a naskenuješ QR kód.
Z|Und was kostet das?|A kolik to stojí?
M|Einen Euro pro 30 Minuten.|Euro za 30 minut.
Z|Wo kann ich es abstellen?|Kde ho můžu nechat?
M|Überall in der Stadt, aber nicht im Park.|Kdekoli ve městě, ale ne v parku.`);
SV('pujcovna-kol', 'Velikost kola', null, `M|Wie groß sind Sie?|Jak jste vysoký/vysoká?
Z|1,85 Meter.|Metr osmdesát pět.
M|Dann brauchen Sie Rahmengröße L.|Pak potřebujete rám velikosti L.
Z|Kann ich eine kleine Runde fahren?|Můžu se trochu projet?
M|Natürlich, probieren Sie es aus.|Samozřejmě, vyzkoušejte si ho.
Z|Der Sattel ist zu niedrig.|Sedlo je moc nízko.
M|Kein Problem, ich stelle ihn höher.|Žádný problém, dám ho výš.`);
SV('pujcovna-kol', 'Mapa a košík', null, `Z|Haben Sie eine Fahrradkarte von der Region?|Máte cyklistickou mapu regionu?
M|Ja, die bekommen Sie gratis.|Ano, tu dostanete zdarma.
Z|Und kann ich einen Korb für das Fahrrad haben?|A můžu dostat košík na kolo?
M|Ja, für unser Picknick?|Ano, na piknik?
Z|Genau!|Přesně!
M|Viel Spaß und gutes Wetter!|Bavte se a ať je hezky!`);
SV('rezervace-stolu', 'Oslava narozenin', null, `K|Restaurant Adler, guten Tag!|Restaurace Adler, dobrý den!
Z|Guten Tag! Ich möchte für Samstag einen Tisch für zehn Personen reservieren.|Dobrý den! Chtěl(a) bych na sobotu rezervovat stůl pro deset osob.
K|Für welche Uhrzeit?|Na kolik hodin?
Z|Für 19 Uhr. Es ist ein Geburtstag.|Na 19 hodin. Jsou to narozeniny.
K|Möchten Sie einen Kuchen bestellen?|Chcete si objednat dort?
Z|Ja, gern. Einen Schokoladenkuchen.|Ano, rád(a). Čokoládový dort.
K|Perfekt. Auf welchen Namen?|Perfektní. Na jaké jméno?`);
SV('rezervace-stolu', 'Plno', null, `Z|Haben Sie heute Abend noch einen Tisch für zwei?|Máte dnes večer ještě stůl pro dva?
K|Heute sind wir leider ausgebucht.|Dnes máme bohužel plno.
Z|Und morgen?|A zítra?
K|Morgen um 18 oder um 21 Uhr.|Zítra v 18 nebo ve 21 hodin.
Z|Um 21 Uhr ist gut.|Ve 21 hodin je dobře.
K|Gut, ich notiere es.|Dobře, poznamenám si to.`);
SV('rezervace-stolu', 'Zrušení rezervace', null, `Z|Guten Tag, ich habe für heute Abend reserviert. Ich muss leider absagen.|Dobrý den, mám rezervaci na dnešní večer. Bohužel ji musím zrušit.
K|Auf welchen Namen?|Na jaké jméno?
Z|Auf Dvořák, 20 Uhr, vier Personen.|Na Dvořák, 20 hodin, čtyři osoby.
K|Danke, dass Sie anrufen.|Děkujeme, že voláte.
Z|Kann ich für nächste Woche reservieren?|Můžu rezervovat na příští týden?
K|Ja, gern. Welcher Tag?|Ano, rádi. Který den?`);
SV('rezervace-stolu', 'Venku na terase', null, `Z|Ich möchte einen Tisch auf der Terrasse reservieren.|Chtěl(a) bych rezervovat stůl na terase.
K|Auf der Terrasse können wir leider nicht reservieren.|Na terase bohužel rezervace neděláme.
Z|Warum nicht?|Proč ne?
K|Wegen des Wetters. Aber kommen Sie früh, dann ist meistens etwas frei.|Kvůli počasí. Ale přijďte brzy, pak je většinou něco volné.
Z|Okay, dann reserviere ich drinnen am Fenster.|Dobře, tak zarezervuji uvnitř u okna.
K|Gern.|Rádo se stane.`);
SV('rezervace-stolu', 'Pozdější příchod', null, `Z|Hallo, wir haben um 19 Uhr reserviert. Wir kommen 30 Minuten später.|Dobrý den, máme rezervaci na 19 hodin. Přijdeme o 30 minut později.
K|Wie ist der Name?|Jaké je jméno?
Z|Horák.|Horák.
K|Kein Problem, wir halten den Tisch frei.|Žádný problém, podržíme vám stůl.
Z|Vielen Dank!|Mockrát děkuji!
K|Bis später!|Na shledanou později!`);
SV('rezervace-stolu', 'S kočárkem a psem', null, `Z|Ist Ihr Restaurant für Kinderwagen geeignet?|Je vaše restaurace vhodná pro kočárky?
K|Ja, wir haben keine Stufen.|Ano, nemáme schody.
Z|Und dürfen Hunde mit?|A smějí s námi psi?
K|Ja, Hunde sind willkommen.|Ano, psi jsou vítáni.
Z|Dann reserviere ich für Sonntag, 12 Uhr, drei Personen.|Tak rezervuji na neděli, 12 hodin, tři osoby.
K|Wir freuen uns auf Sie!|Těšíme se na vás!`);
SV('rezervace-stolu', 'Menu pro skupinu', null, `Z|Wir sind eine Gruppe von 20 Personen. Haben Sie ein Gruppenmenü?|Jsme skupina 20 osob. Máte skupinové menu?
K|Ja, drei Gänge für 35 Euro pro Person.|Ano, tři chody za 35 eur na osobu.
Z|Gibt es auch eine vegetarische Option?|Je i vegetariánská varianta?
K|Ja, natürlich.|Ano, samozřejmě.
Z|Wir brauchen fünf vegetarische Menüs.|Potřebujeme pět vegetariánských menu.
K|Schicken Sie mir bitte alles per E-Mail.|Pošlete mi to prosím všechno e-mailem.`);
SV('rezervace-stolu', 'Online rezervace nefunguje', null, `Z|Ich wollte online reservieren, aber es hat nicht funktioniert.|Chtěl(a) jsem rezervovat online, ale nefungovalo to.
K|Das tut mir leid. Ich mache es gern telefonisch.|To mě mrzí. Rád to udělám po telefonu.
Z|Freitag, 20 Uhr, zwei Personen.|Pátek, 20 hodin, dvě osoby.
K|Freitag ist leider voll. Donnerstag?|Pátek je bohužel plný. Čtvrtek?
Z|Okay, Donnerstag.|Dobře, čtvrtek.
K|Ihre Telefonnummer, bitte?|Vaše telefonní číslo, prosím?`);
SV('rezervace-stolu', 'Výročí', null, `Z|Wir haben Hochzeitstag. Haben Sie einen ruhigen Tisch?|Máme výročí svatby. Máte nějaký klidný stůl?
K|Ja, in der Ecke mit Kerzen.|Ano, v rohu se svíčkami.
Z|Wunderbar! Und können Sie eine Flasche Sekt bereitstellen?|Nádhera! A můžete připravit láhev sektu?
K|Natürlich. Herzlichen Glückwunsch!|Samozřejmě. Srdečně blahopřeji!
Z|Danke! Für Freitag, 19:30 Uhr.|Děkuji! Na pátek, 19:30.
K|Ist notiert.|Zapsáno.`);
SV('rezervace-stolu', 'Dotaz na otevírací dobu', null, `Z|Haben Sie am Montag geöffnet?|Máte v pondělí otevřeno?
K|Nein, Montag ist Ruhetag.|Ne, v pondělí máme zavřeno.
Z|Und am Dienstag?|A v úterý?
K|Ab 17 Uhr.|Od 17 hodin.
Z|Dann reserviere ich für Dienstag um sechs.|Tak rezervuji na úterý v šest.
K|Wie viele Personen?|Kolik osob?
Z|Drei.|Tři.`);
SV('ztraty-nalezy', 'Deštník', null, `Z|Ich habe gestern meinen Regenschirm im Bus vergessen.|Včera jsem zapomněl(a) deštník v autobuse.
B|Welche Linie?|Která linka?
Z|Die Linie 12, am Nachmittag.|Linka 12, odpoledne.
B|Wie sieht er aus?|Jak vypadá?
Z|Schwarz mit weißen Punkten.|Černý s bílými puntíky.
B|Ist es dieser hier?|Je to tenhle?
Z|Ja, genau! Danke!|Ano, přesně! Děkuji!`);
SV('ztraty-nalezy', 'Klíče', null, `Z|Hat jemand Schlüssel abgegeben?|Odevzdal někdo klíče?
B|Wir haben viele Schlüssel. Wie sehen Ihre aus?|Máme hodně klíčů. Jak vypadají ty vaše?
Z|Drei Schlüssel mit einem roten Anhänger.|Tři klíče s červeným přívěskem.
B|Moment … Leider nicht.|Moment … Bohužel ne.
Z|Schade. Was kann ich machen?|Škoda. Co můžu dělat?
B|Lassen Sie Ihre Nummer da. Wir rufen an.|Nechte tu své číslo. Zavoláme vám.`);
SV('ztraty-nalezy', 'Batoh s notebookem', null, `Z|Ich habe meinen Rucksack im Zug liegen lassen. Mein Laptop ist darin!|Nechal(a) jsem ve vlaku batoh. Je v něm můj notebook!
B|In welchem Zug?|V jakém vlaku?
Z|Im ICE von München nach Berlin, heute Morgen.|V ICE z Mnichova do Berlína, dnes ráno.
B|Ich mache eine Verlustmeldung. Was ist noch im Rucksack?|Udělám hlášení o ztrátě. Co ještě je v batohu?
Z|Ein Buch und eine Wasserflasche.|Kniha a láhev na vodu.
B|Wir melden uns per E-Mail.|Ozveme se e-mailem.`);
SV('ztraty-nalezy', 'Brýle', null, `Z|Haben Sie eine Brille gefunden?|Nenašli jste brýle?
B|Was für eine Brille?|Jaké brýle?
Z|Eine Sonnenbrille, braun, in einem Etui.|Sluneční brýle, hnědé, v pouzdře.
B|Hier sind drei braune Sonnenbrillen.|Tady jsou troje hnědé sluneční brýle.
Z|Die zweite ist meine!|Ty druhé jsou moje!
B|Bitte unterschreiben Sie hier.|Podepište se tady, prosím.`);
SV('ztraty-nalezy', 'Plyšák', null, `Z|Meine Tochter hat ihren Teddy im Park verloren.|Dcera ztratila v parku medvídka.
B|Wann war das?|Kdy to bylo?
Z|Am Sonntag.|V neděli.
B|Ein brauner Teddy mit einer blauen Schleife?|Hnědý medvídek s modrou mašlí?
Z|Ja! Haben Sie ihn?|Ano! Máte ho?
B|Ja, er ist hier. Ihre Tochter wird sich freuen.|Ano, je tady. Dcera bude mít radost.`);
SV('ztraty-nalezy', 'Peněženka nalezena', {B:'Úřednice (telefon)',Z:'Ty'}, `B|Guten Tag, hier ist das Fundbüro. Sie haben eine Geldbörse verloren?|Dobrý den, tady ztráty a nálezy. Ztratil(a) jste peněženku?
Z|Ja! Haben Sie sie gefunden?|Ano! Našli jste ji?
B|Ja, jemand hat sie heute abgegeben.|Ano, někdo ji dnes odevzdal.
Z|Ist noch alles drin?|Je v ní ještě všechno?
B|Ja, auch das Geld.|Ano, i peníze.
Z|Das ist ja toll! Wann kann ich kommen?|To je skvělé! Kdy můžu přijít?
B|Bis 17 Uhr.|Do 17 hodin.`);
SV('ztraty-nalezy', 'Poplatek', null, `B|Hier ist Ihr Handy. Die Gebühr beträgt 15 Euro.|Tady je váš mobil. Poplatek je 15 eur.
Z|Warum muss ich zahlen?|Proč musím platit?
B|Das ist die Aufbewahrungsgebühr.|To je poplatek za úschovu.
Z|Okay. Bekommt der Finder auch etwas?|Dobře. Dostane něco i nálezce?
B|Wenn Sie möchten, können Sie Finderlohn geben.|Pokud chcete, můžete dát nálezné.
Z|Ja, bitte geben Sie ihm 20 Euro.|Ano, dejte mu prosím 20 eur.`);
SV('ztraty-nalezy', 'Bunda na koncertě', {B:'Ochranka',Z:'Ty'}, `Z|Ich habe meine Jacke im Konzertsaal vergessen.|Zapomněl(a) jsem bundu v koncertním sále.
B|Wo haben Sie gesessen?|Kde jste seděl(a)?
Z|Reihe 15, Platz 8.|Řada 15, místo 8.
B|Ich schaue nach. Ist es eine grüne Jacke?|Podívám se. Je to zelená bunda?
Z|Ja, genau!|Ano, přesně!
B|Hier ist sie.|Tady je.`);
SV('ztraty-nalezy', 'Pas ztracen', null, `Z|Ich habe meinen Reisepass verloren. Was soll ich tun?|Ztratil(a) jsem cestovní pas. Co mám dělat?
B|Wir haben keinen Pass hier. Gehen Sie zur Polizei.|Pas tady nemáme. Jděte na policii.
Z|Und dann?|A potom?
B|Mit der Bestätigung gehen Sie zur Botschaft.|S potvrzením jdete na velvyslanectví.
Z|Wo ist die tschechische Botschaft?|Kde je české velvyslanectví?
B|Das kann ich Ihnen im Internet zeigen.|To vám můžu ukázat na internetu.`);
SV('ztraty-nalezy', 'Kolo', null, `Z|Ich glaube, mein Fahrrad wurde abgeschleppt.|Myslím, že mi odtáhli kolo.
B|Wo stand es?|Kde stálo?
Z|Vor dem Bahnhof.|Před nádražím.
B|Dort entfernen wir oft Fahrräder. Welche Farbe?|Tam kola často odstraňujeme. Jaká barva?
Z|Silber, Marke Cube.|Stříbrné, značka Cube.
B|Ja, es ist hier. Das kostet 25 Euro.|Ano, je tady. Stojí to 25 eur.`);
