S({ level:'A1', id:'kavarna', icon:'coffee', title:'V kavárně a pekárně', summary:'Objednat si kávu a croissant, zaplatit.',
roles:{V:'Prodavačka',Z:'Ty'},
dialog:`V|Guten Morgen! Was darf es sein?|Dobré ráno! Co si dáte?
Z|Guten Morgen! Einen Cappuccino, bitte.|Dobré ráno! Jedno cappuccino, prosím.
V|Groß oder klein?|Velké, nebo malé?
Z|Groß, bitte. Und ein Croissant.|Velké, prosím. A jeden croissant.
V|Zum Mitnehmen oder zum Hieressen?|S sebou, nebo tady?
Z|Zum Hieressen.|Tady.
V|Sonst noch etwas?|Ještě něco?
Z|Nein, danke. Das ist alles.|Ne, děkuji. To je všechno.
V|Das macht 5,40 Euro.|Dělá to 5,40 eura.
Z|Kann ich mit Karte zahlen?|Můžu platit kartou?
V|Ja, natürlich.|Ano, samozřejmě.`,
phrases:`Was darf es sein?|Co si dáte?
Ich hätte gern …|Dal(a) bych si …
Zum Mitnehmen, bitte.|S sebou, prosím.
Zum Hieressen.|Tady (na místě).
Sonst noch etwas?|Ještě něco?
Das ist alles.|To je všechno.
Was kostet das?|Kolik to stojí?
Das macht … Euro.|Dělá to … eur.
Kann ich mit Karte zahlen?|Můžu platit kartou?
Stimmt so.|To je v pořádku (zbytek si nechte).`,
tip:'„Ich hätte gern…“ je zdvořilejší než „Ich will…“. „Ich will“ zní v obchodě dost hrubě.',
exercises:[
 C('Chceš kávu s sebou. Co řekneš?',['Einen Kaffee zum Mitnehmen, bitte.','Einen Kaffee zum Hieressen, bitte.','Ich will Kaffee mitnehmen geben.']),
 C('Prodavačka se ptá „Sonst noch etwas?“. Co to znamená?',['Ještě něco?','Je to všechno?','Zaplatíte?']),
 C('Zdvořile si objednáš croissant:',['Ich hätte gern ein Croissant.','Ich will ein Croissant.','Gib mir Croissant.']),
 C('Chceš platit kartou:',['Kann ich mit Karte zahlen?','Kann ich Karte bezahlen machen?','Ich zahle mit dem Karte.']),
 O('Was kostet ein Cappuccino?'), O('Das ist alles, danke.'),
 M([['zum Mitnehmen','s sebou'],['Sonst noch etwas?','Ještě něco?'],['Das macht 5 Euro.','Dělá to 5 eur.'],['Stimmt so.','Zbytek si nechte.']])
]});

S({ level:'A1', id:'restaurace', icon:'utensils', title:'V restauraci', summary:'Stůl, objednávka, stížnost i placení.',
roles:{K:'Číšník',H:'Host'},
dialog:`K|Guten Abend! Haben Sie reserviert?|Dobrý večer! Máte rezervaci?
H|Nein. Haben Sie einen Tisch für zwei Personen?|Ne. Máte stůl pro dvě osoby?
K|Ja, hier am Fenster. Hier ist die Speisekarte.|Ano, tady u okna. Tady je jídelní lístek.
H|Danke. Was können Sie empfehlen?|Děkuji. Co můžete doporučit?
K|Das Schnitzel ist heute sehr gut.|Řízek je dnes velmi dobrý.
H|Dann nehme ich das Schnitzel mit Pommes.|Tak si dám řízek s hranolky.
K|Und was möchten Sie trinken?|A co si dáte k pití?
H|Ein Mineralwasser, bitte.|Minerálku, prosím.
K|Hat es Ihnen geschmeckt?|Chutnalo vám?
H|Ja, sehr gut. Die Rechnung, bitte.|Ano, moc. Zaplatím, prosím.
K|Zusammen oder getrennt?|Dohromady, nebo zvlášť?
H|Zusammen, bitte. 30 Euro, stimmt so.|Dohromady, prosím. 30 eur, zbytek si nechte.`,
phrases:`Einen Tisch für zwei, bitte.|Stůl pro dva, prosím.
Die Speisekarte, bitte.|Jídelní lístek, prosím.
Was können Sie empfehlen?|Co můžete doporučit?
Ich nehme …|Dám si …
Ich bin Vegetarier / Vegetarierin.|Jsem vegetarián / vegetariánka.
Ohne Zwiebeln, bitte.|Bez cibule, prosím.
Guten Appetit!|Dobrou chuť!
Die Rechnung, bitte. / Zahlen, bitte.|Zaplatím, prosím.
Zusammen oder getrennt?|Dohromady, nebo zvlášť?
Das Essen ist kalt.|Jídlo je studené.`,
tip:'Spropitné se v Německu a Rakousku dává hned při placení: řekneš částku i se spropitným, např. „30, stimmt so“ nebo „Machen Sie 30“. Obvykle 5–10 %.',
exercises:[
 C('Chceš zaplatit. Co řekneš číšníkovi?',['Die Rechnung, bitte.','Das Konto, bitte.','Ich will zahlen machen.']),
 C('Číšník se ptá „Zusammen oder getrennt?“. Platíte každý sám:',['Getrennt, bitte.','Zusammen, bitte.','Allein, bitte.']),
 C('Chceš jídlo bez cibule:',['Ohne Zwiebeln, bitte.','Mit keine Zwiebeln.','Nicht Zwiebeln, bitte.']),
 C('Co znamená „Hat es Ihnen geschmeckt?“',['Chutnalo vám?','Máte hlad?','Objednáte si dezert?']),
 C('Účet je 27,50 €, chceš dát spropitné a zaplatit 30 €:',['Machen Sie 30, bitte.','Ich gebe Trinkgeld 30.','Dreißig ist Rechnung.']),
 O('Haben Sie einen Tisch für zwei Personen?'), O('Ich nehme das Schnitzel mit Salat.'),
 M([['die Speisekarte','jídelní lístek'],['die Vorspeise','předkrm'],['die Hauptspeise','hlavní chod'],['der Nachtisch','dezert'],['das Trinkgeld','spropitné']])
]});

S({ level:'A1', id:'cesta', icon:'pin', title:'Ptaní se na cestu', summary:'Jak se zeptat a porozumět popisu cesty.',
roles:{T:'Turista',P:'Kolemjdoucí'},
dialog:`T|Entschuldigung, wie komme ich zum Bahnhof?|Promiňte, jak se dostanu na nádraží?
P|Gehen Sie hier geradeaus bis zur Ampel.|Jděte tady rovně až k semaforu.
P|Dann links in die Goethestraße.|Pak doleva do Goethovy ulice.
P|Nach 200 Metern sehen Sie den Bahnhof rechts.|Po 200 metrech uvidíte nádraží vpravo.
T|Ist das weit?|Je to daleko?
P|Nein, zu Fuß etwa zehn Minuten.|Ne, pěšky asi deset minut.
T|Gibt es hier in der Nähe eine Apotheke?|Je tady poblíž lékárna?
P|Ja, gleich um die Ecke, neben der Bank.|Ano, hned za rohem, vedle banky.
T|Vielen Dank!|Moc děkuju!
P|Gern geschehen!|Rádo se stalo!`,
phrases:`Wie komme ich zum / zur …?|Jak se dostanu k / na …?
Wo ist …?|Kde je …?
Gibt es hier in der Nähe …?|Je tu poblíž …?
geradeaus|rovně
links / rechts|vlevo / vpravo
an der Ampel|u semaforu
um die Ecke|za rohem
gegenüber|naproti
Ist das weit?|Je to daleko?
Ich habe mich verlaufen.|Zabloudil(a) jsem.`,
tip:'„zum“ = zu dem (mužský a střední rod): zum Bahnhof, zum Hotel. „zur“ = zu der (ženský rod): zur Post, zur Apotheke.',
exercises:[
 C('Wie komme ich ___ Post?',['zur','zum','zu']), C('Wie komme ich ___ Bahnhof?',['zum','zur','zu den']),
 C('„Gehen Sie geradeaus“ znamená:',['Jděte rovně.','Jděte doprava.','Vraťte se.']),
 C('Zabloudil jsi. Řekneš:',['Ich habe mich verlaufen.','Ich bin verloren gegangen.','Ich habe mich verloren.']),
 C('Lékárna je naproti bance:',['Die Apotheke ist gegenüber der Bank.','Die Apotheke ist hinter der Bank.','Die Apotheke ist neben der Bank.']),
 O('Entschuldigung, wo ist die nächste U-Bahn-Station?'),
 M([['links','vlevo'],['rechts','vpravo'],['geradeaus','rovně'],['um die Ecke','za rohem'],['gegenüber','naproti']])
]});

S({ level:'A1', id:'supermarket', icon:'bag', title:'Na trhu a v supermarketu', summary:'Množství, ceny a hledání zboží.',
roles:{Z:'Ty',V:'Prodavač'},
dialog:`Z|Guten Tag! Was kosten die Tomaten?|Dobrý den! Kolik stojí rajčata?
V|Ein Kilo kostet 2,90 Euro.|Kilo stojí 2,90 eura.
Z|Ich hätte gern ein halbes Kilo, bitte.|Dal bych si půl kila, prosím.
V|Gern. Noch etwas?|Rád. Ještě něco?
Z|Ja, sechs Eier und 200 Gramm Käse.|Ano, šest vajec a 200 gramů sýra.
V|Welchen Käse möchten Sie?|Jaký sýr si přejete?
Z|Den Gouda, bitte. In Scheiben.|Goudu, prosím. Nakrájenou na plátky.
V|Darf es etwas mehr sein? Es sind 230 Gramm.|Může to být trochu víc? Je to 230 gramů.
Z|Ja, kein Problem.|Ano, žádný problém.
Z|Entschuldigung, wo finde ich Reis?|Promiňte, kde najdu rýži?
V|In Gang 4, ganz oben.|V uličce 4, úplně nahoře.`,
phrases:`Was kosten …?|Kolik stojí …?
ein halbes Kilo|půl kila
200 Gramm|200 gramů
eine Flasche / eine Dose|láhev / plechovka
in Scheiben|na plátky
im Angebot|v akci
Wo finde ich …?|Kde najdu …?
Haben Sie …?|Máte …?
Brauchen Sie eine Tüte?|Potřebujete tašku?
Pfand|záloha (na láhve)`,
tip:'Na láhve a plechovky se v Německu platí záloha (Pfand) 8–25 centů. Vrátíš je do automatu a dostaneš lístek, který uplatníš u pokladny.',
exercises:[
 C('Chceš půl kila jablek:',['Ein halbes Kilo Äpfel, bitte.','Eine Hälfte Kilo Äpfel.','Halb Kilo Apfel, bitte.']),
 C('Hledáš mléko:',['Wo finde ich Milch?','Wo ist finden Milch?','Wo gibt Milch?']),
 C('„Im Angebot“ znamená:',['v akci','vyprodáno','nové zboží']),
 C('Co je „Pfand“?',['záloha na láhve','sleva','účtenka']),
 O('Haben Sie auch frisches Brot?'),
 M([['eine Flasche Wasser','láhev vody'],['eine Dose Cola','plechovka coly'],['ein Stück Kuchen','kus koláče'],['eine Packung Reis','balení rýže']])
]});

S({ level:'A2', id:'banka', icon:'wallet', title:'V bance', summary:'Založit účet, vybrat peníze, poslat platbu.',
roles:{B:'Bankovní poradkyně',Z:'Ty'},
dialog:`B|Guten Tag! Wie kann ich Ihnen helfen?|Dobrý den! Jak vám mohu pomoci?
Z|Ich möchte ein Konto eröffnen.|Chtěl bych si založit účet.
B|Gern. Haben Sie Ihren Ausweis dabei?|Ráda. Máte u sebe průkaz?
Z|Ja, hier ist mein Reisepass. Und meine Meldebescheinigung.|Ano, tady je můj pas. A potvrzení o pobytu.
B|Möchten Sie ein Girokonto mit Bankkarte?|Chcete běžný účet s platební kartou?
Z|Ja. Kostet das Konto etwas?|Ano. Stojí ten účet něco?
B|Die Kontoführung kostet 4 Euro im Monat.|Vedení účtu stojí 4 eura měsíčně.
Z|Und wann bekomme ich die Karte?|A kdy dostanu kartu?
B|Die Karte und die PIN kommen in etwa einer Woche per Post.|Karta a PIN přijdou zhruba za týden poštou.
Z|Kann ich online Überweisungen machen?|Můžu posílat platby online?
B|Ja, mit unserer App. Bitte unterschreiben Sie hier.|Ano, přes naši aplikaci. Podepište prosím tady.`,
phrases:`ein Konto eröffnen|založit účet
Geld abheben|vybrat peníze
Geld einzahlen|vložit peníze
eine Überweisung machen|poslat platbu
der Geldautomat|bankomat
die Kontoführungsgebühr|poplatek za vedení účtu
die IBAN|číslo účtu (IBAN)
Meine Karte wurde gestohlen.|Ukradli mi kartu.
Ich möchte die Karte sperren lassen.|Chci kartu zablokovat.
Geld wechseln|vyměnit peníze`,
tip:'Pro účet v Německu obvykle potřebuješ průkaz totožnosti a potvrzení o přihlášení k pobytu (Meldebescheinigung). Ztracenou kartu zablokuješ i na celostátní lince 116 116.',
exercises:[
 C('Chceš si založit účet:',['Ich möchte ein Konto eröffnen.','Ich möchte ein Konto aufmachen lassen machen.','Ich will Konto öffnen bitte.']),
 C('Potřebuješ vybrat peníze z bankomatu. Sloveso je:',['abheben','einzahlen','überweisen']),
 C('Ukradli ti kartu. Řekneš:',['Meine Karte wurde gestohlen.','Meine Karte hat gestohlen.','Ich habe die Karte gestohlen.']),
 C('„Bitte unterschreiben Sie hier“ znamená:',['Podepište prosím tady.','Vyplňte prosím tady.','Počkejte prosím tady.']),
 C('Chceš kartu zablokovat:',['Ich möchte die Karte sperren lassen.','Ich möchte die Karte schließen.','Ich will Karte stoppen.']),
 O('Wie hoch sind die Gebühren für das Konto?'), O('Ich möchte 200 Euro abheben.'),
 M([['überweisen','převést peníze'],['abheben','vybrat'],['einzahlen','vložit'],['sperren','zablokovat'],['der Kontoauszug','výpis z účtu']])
]});

S({ level:'A2', id:'lekar', icon:'pulse', title:'U lékaře', summary:'Objednat se, popsat potíže, rozumět radám.',
roles:{A:'Lékařka',P:'Pacient'},
dialog:`A|Guten Tag! Was fehlt Ihnen?|Dobrý den! Co vám chybí?
P|Ich habe seit drei Tagen Halsschmerzen und Fieber.|Tři dny mě bolí v krku a mám horečku.
A|Wie hoch ist das Fieber?|Jak vysokou máte horečku?
P|Gestern Abend hatte ich 38,5 Grad.|Včera večer jsem měl 38,5 stupně.
A|Husten Sie auch?|Kašlete taky?
P|Ja, ein bisschen. Und ich bin sehr müde.|Ano, trochu. A jsem hodně unavený.
A|Machen Sie bitte den Mund auf. … Sie haben eine Mandelentzündung.|Otevřete prosím pusu. … Máte zánět mandlí.
A|Ich verschreibe Ihnen ein Antibiotikum. Nehmen Sie dreimal täglich eine Tablette.|Předepíšu vám antibiotikum. Berte třikrát denně jednu tabletu.
P|Brauche ich eine Krankmeldung für die Arbeit?|Potřebuju neschopenku do práce?
A|Ja, ich schreibe Sie bis Freitag krank. Gute Besserung!|Ano, píšu vám neschopenku do pátku. Brzké uzdravení!`,
phrases:`Ich möchte einen Termin vereinbaren.|Chtěl(a) bych se objednat.
Was fehlt Ihnen?|Co vám chybí?
Mir tut … weh.|Bolí mě …
Ich habe Kopfschmerzen / Bauchschmerzen.|Bolí mě hlava / břicho.
Ich habe Fieber.|Mám horečku.
Mir ist schlecht.|Je mi špatně (na zvracení).
Ich bin allergisch gegen …|Jsem alergický na …
das Rezept|recept
die Krankmeldung|neschopenka
Gute Besserung!|Brzké uzdravení!`,
tip:'„Mir tut der Kopf weh“ používá dativ (mir). U množného čísla se mění sloveso: „Mir tun die Füße weh.“',
exercises:[
 C('Bolí tě hlava:',['Ich habe Kopfschmerzen.','Ich habe Kopf weh.','Mein Kopf hat Schmerzen.']),
 C('Mir ___ die Füße weh.',['tun','tut','tue'],'Die Füße = množné číslo → tun.'),
 C('Je ti špatně od žaludku:',['Mir ist schlecht.','Ich bin schlecht.','Ich habe schlecht.']),
 C('Lékař říká „dreimal täglich“. Znamená to:',['třikrát denně','třikrát týdně','tři tablety najednou']),
 C('Co popřeješ nemocnému kamarádovi?',['Gute Besserung!','Gesundheit!','Viel Glück!'],'„Gesundheit!“ se říká, když někdo kýchne.'),
 O('Ich möchte einen Termin beim Arzt vereinbaren.'),
 M([['der Husten','kašel'],['der Schnupfen','rýma'],['das Fieber','horečka'],['die Tablette','tableta'],['die Krankmeldung','neschopenka']])
]});

S({ level:'A2', id:'nadrazi', icon:'train', title:'Na nádraží', summary:'Jízdenka, nástupiště, přestup a zpoždění.',
roles:{Z:'Ty',M:'Pracovník'},
dialog:`Z|Guten Tag! Eine Fahrkarte nach München, bitte.|Dobrý den! Jednu jízdenku do Mnichova, prosím.
M|Einfach oder hin und zurück?|Jednosměrnou, nebo zpáteční?
Z|Hin und zurück, bitte. Ich fahre am Sonntag zurück.|Zpáteční, prosím. Vracím se v neděli.
M|Erste oder zweite Klasse?|První, nebo druhou třídu?
Z|Zweite Klasse. Muss ich umsteigen?|Druhou třídu. Musím přestupovat?
M|Ja, in Nürnberg. Sie haben zwölf Minuten Zeit.|Ano, v Norimberku. Máte dvanáct minut.
Z|Von welchem Gleis fährt der Zug ab?|Z které koleje vlak odjíždí?
M|Von Gleis 7. Der Zug hat aber zehn Minuten Verspätung.|Z koleje 7. Ale vlak má deset minut zpoždění.
Z|Bekomme ich dann den Anschluss noch?|Stihnu potom ještě přípoj?
M|Ja, der Anschlusszug wartet. Gute Reise!|Ano, navazující vlak počká. Šťastnou cestu!`,
phrases:`einfach / hin und zurück|jednosměrná / zpáteční
Muss ich umsteigen?|Musím přestupovat?
Von welchem Gleis …?|Z které koleje …?
der Anschluss|přípoj
Der Zug hat Verspätung.|Vlak má zpoždění.
Der Zug fällt aus.|Vlak je zrušený.
die Platzreservierung|místenka
Ist dieser Platz frei?|Je tohle místo volné?
der Fahrkartenautomat|automat na jízdenky
Nächster Halt: …|Příští zastávka: …`,
tip:'V Německu se říká „Gleis“ (kolej) i tam, kde bychom řekli nástupiště. „Bahnsteig“ je samotné nástupiště, na tabulích ale uvidíš „Gleis“.',
exercises:[
 C('Chceš zpáteční jízdenku:',['Hin und zurück, bitte.','Hin und her, bitte.','Zweimal Fahrkarte.']),
 C('„Der Zug fällt aus“ znamená:',['Vlak je zrušený.','Vlak vykolejil.','Vlak odjíždí.']),
 C('Ptáš se na kolej:',['Von welchem Gleis fährt der Zug ab?','Auf welchem Gleis kommt der Zug weg?','Wo ist Gleis von Zug?']),
 C('Ptáš se, jestli je místo volné:',['Ist dieser Platz frei?','Ist hier besetzt frei?','Kann ich sitzen hier?']),
 O('Muss ich in Nürnberg umsteigen?'), O('Der Zug hat zehn Minuten Verspätung.'),
 M([['das Gleis','kolej'],['die Abfahrt','odjezd'],['die Ankunft','příjezd'],['umsteigen','přestoupit'],['die Verspätung','zpoždění']])
]});

S({ level:'A2', id:'hotel', icon:'bed', title:'V hotelu', summary:'Ubytování, dotazy na recepci a stížnost.',
roles:{R:'Recepční',H:'Host'},
dialog:`R|Guten Abend! Willkommen im Hotel Alpenblick.|Dobrý večer! Vítejte v hotelu Alpenblick.
H|Guten Abend! Ich habe ein Doppelzimmer reserviert. Mein Name ist Novák.|Dobrý večer! Mám rezervovaný dvoulůžkový pokoj. Jmenuji se Novák.
R|Ja, für drei Nächte. Darf ich Ihren Ausweis sehen?|Ano, na tři noci. Mohu vidět váš průkaz?
H|Bitte schön. Ist das Frühstück inklusive?|Prosím. Je snídaně v ceně?
R|Ja, das Frühstück gibt es von 7 bis 10 Uhr im Erdgeschoss.|Ano, snídaně je od 7 do 10 v přízemí.
H|Wie ist das WLAN-Passwort?|Jaké je heslo k wifi?
R|Es steht auf Ihrer Schlüsselkarte. Ihr Zimmer ist Nummer 214 im zweiten Stock.|Je na vaší kartě od pokoje. Máte pokoj číslo 214 ve druhém patře.
H|Entschuldigung, die Heizung in meinem Zimmer funktioniert nicht.|Promiňte, v pokoji mi nefunguje topení.
R|Das tut mir leid. Ich schicke sofort jemanden.|To mě mrzí. Hned někoho pošlu.
H|Bis wann muss ich morgen auschecken?|Do kolika se musím zítra odhlásit?
R|Bis 11 Uhr. Sie können Ihr Gepäck aber hier lassen.|Do 11 hodin. Zavazadla tu ale můžete nechat.`,
phrases:`Ich habe ein Zimmer reserviert.|Mám rezervovaný pokoj.
das Einzelzimmer / Doppelzimmer|jednolůžkový / dvoulůžkový pokoj
Ist das Frühstück inklusive?|Je snídaně v ceně?
die Schlüsselkarte|karta od pokoje
… funktioniert nicht.|… nefunguje.
Das Zimmer ist zu laut.|Pokoj je moc hlučný.
Können Sie mir ein Taxi rufen?|Můžete mi zavolat taxi?
auschecken|odhlásit se (z hotelu)
Kann ich mein Gepäck hier lassen?|Můžu tu nechat zavazadla?
der Aufzug|výtah`,
exercises:[
 C('Máš rezervaci:',['Ich habe ein Zimmer reserviert.','Ich bin ein Zimmer reserviert.','Ich habe ein Zimmer gebucht machen.']),
 C('Ptáš se, jestli je snídaně v ceně:',['Ist das Frühstück inklusive?','Gibt es Frühstück gratis bezahlen?','Frühstück ist kostenlos?']),
 C('Nefunguje ti sprcha:',['Die Dusche funktioniert nicht.','Die Dusche geht kaputt nicht.','Die Dusche ist nicht funktioniert.']),
 C('„im zweiten Stock“ znamená:',['ve druhém patře','v přízemí','ve sklepě']),
 O('Können Sie mir bitte ein Taxi rufen?'),
 M([['der Aufzug','výtah'],['die Rezeption','recepce'],['das Doppelzimmer','dvoulůžkový pokoj'],['das Erdgeschoss','přízemí'],['auschecken','odhlásit se']])
]});

S({ level:'A2', id:'obleceni-obchod', icon:'shirt', title:'V obchodě s oblečením', summary:'Velikost, zkoušení, výměna.',
roles:{V:'Prodavačka',Z:'Ty'},
dialog:`V|Kann ich Ihnen helfen?|Můžu vám pomoct?
Z|Ja, ich suche eine Winterjacke.|Ano, hledám zimní bundu.
V|Welche Größe haben Sie?|Jakou máte velikost?
Z|Größe M, glaube ich.|M, myslím.
V|Wie gefällt Ihnen diese hier? Die gibt es in Schwarz und Blau.|Jak se vám líbí tahle? Je v černé a modré.
Z|Die blaue gefällt mir. Kann ich sie anprobieren?|Ta modrá se mi líbí. Můžu si ji zkusit?
V|Natürlich. Die Umkleidekabinen sind dort hinten.|Samozřejmě. Kabinky jsou tamhle vzadu.
Z|Sie ist leider ein bisschen zu klein. Haben Sie sie eine Nummer größer?|Je bohužel trochu malá. Máte ji o číslo větší?
V|Ja, hier ist L.|Ano, tady je L.
Z|Die passt perfekt. Kann ich sie umtauschen, wenn sie meiner Frau nicht gefällt?|Ta sedí perfektně. Můžu ji vyměnit, kdyby se ženě nelíbila?
V|Ja, innerhalb von 14 Tagen mit Kassenbon.|Ano, do 14 dnů s účtenkou.`,
phrases:`Ich suche …|Hledám …
Welche Größe haben Sie?|Jakou máte velikost?
Kann ich das anprobieren?|Můžu si to zkusit?
die Umkleidekabine|zkušební kabinka
Das ist zu groß / zu klein.|Je to moc velké / malé.
eine Nummer größer / kleiner|o číslo větší / menší
Das steht Ihnen gut.|To vám sluší.
Das passt (mir) nicht.|To mi nesedí.
umtauschen|vyměnit
Ich schaue nur.|Jen se dívám.`,
tip:'„passen“ = velikost sedí, „stehen“ = sluší, „gefallen“ = líbí se. Všechna tři slovesa mají dativ: Die Jacke passt mir.',
exercises:[
 C('Prodavač nabízí pomoc, ale ty se jen díváš:',['Danke, ich schaue nur.','Danke, ich sehe nur.','Nein, ich gucke nichts.']),
 C('Bunda je ti velká, chceš menší:',['Haben Sie die eine Nummer kleiner?','Haben Sie die ein Nummer weniger?','Gibt es kleiner Nummer?']),
 C('Das Kleid ___ dir sehr gut. (sluší)',['steht','passt','gefällt']),
 C('Die Schuhe ___ mir nicht. (nesedí velikostí)',['passen','stehen','gefallen']),
 O('Kann ich die Hose anprobieren?'),
 M([['anprobieren','vyzkoušet si'],['umtauschen','vyměnit'],['die Größe','velikost'],['der Kassenbon','účtenka'],['die Umkleidekabine','kabinka']])
]});

S({ level:'A2', id:'lekarna', icon:'pill', title:'V lékárně', summary:'Lék bez receptu, dávkování, otázky.',
roles:{L:'Lékárník',Z:'Ty'},
dialog:`Z|Guten Tag! Ich habe starken Schnupfen. Haben Sie etwas dagegen?|Dobrý den! Mám silnou rýmu. Máte na to něco?
L|Ja, dieses Nasenspray hilft gut. Haben Sie auch Fieber?|Ano, tenhle nosní sprej dobře pomáhá. Máte i horečku?
Z|Nein, aber Kopfschmerzen.|Ne, ale bolí mě hlava.
L|Dann empfehle ich Ihnen diese Tabletten gegen Schmerzen.|Pak vám doporučuji tyhle tablety proti bolesti.
Z|Wie oft muss ich sie nehmen?|Jak často je mám brát?
L|Maximal dreimal am Tag, nach dem Essen.|Maximálně třikrát denně, po jídle.
Z|Brauche ich dafür ein Rezept?|Potřebuju na to recept?
L|Nein, das ist rezeptfrei.|Ne, to je bez receptu.
Z|Gut, dann nehme ich beides.|Dobře, tak si vezmu obojí.`,
phrases:`Haben Sie etwas gegen …?|Máte něco proti / na …?
rezeptfrei|bez receptu
verschreibungspflichtig|na předpis
Wie oft muss ich das nehmen?|Jak často to mám brát?
vor / nach dem Essen|před / po jídle
die Nebenwirkung|vedlejší účinek
die Salbe|mast
das Pflaster|náplast
die Tropfen|kapky
Ich bin schwanger.|Jsem těhotná.`,
exercises:[
 C('Chceš něco proti bolesti hlavy:',['Haben Sie etwas gegen Kopfschmerzen?','Haben Sie etwas für Kopf weh?','Ich brauche Kopf Tabletten.']),
 C('„rezeptfrei“ znamená:',['bez receptu','na předpis','zdarma']),
 C('„nach dem Essen“ znamená:',['po jídle','před jídlem','místo jídla']),
 O('Wie oft muss ich die Tabletten nehmen?'),
 M([['die Salbe','mast'],['das Pflaster','náplast'],['die Tropfen','kapky'],['das Nasenspray','nosní sprej']])
]});

S({ level:'B1', id:'pohovor', icon:'briefcase', title:'Pracovní pohovor', summary:'Představit se, mluvit o zkušenostech a silných stránkách.',
roles:{P:'Personalistka',U:'Uchazeč'},
dialog:`P|Vielen Dank, dass Sie gekommen sind. Erzählen Sie uns bitte etwas über sich.|Děkujeme, že jste přišel. Řekněte nám prosím něco o sobě.
U|Gern. Ich habe Informatik in Brünn studiert und arbeite seit drei Jahren als Softwareentwickler.|Rád. Vystudoval jsem informatiku v Brně a tři roky pracuji jako vývojář softwaru.
P|Warum möchten Sie Ihre jetzige Stelle wechseln?|Proč chcete změnit současné místo?
U|Ich suche eine neue Herausforderung und möchte in einem internationalen Team arbeiten.|Hledám novou výzvu a chtěl bych pracovat v mezinárodním týmu.
P|Was sind Ihre Stärken?|Jaké jsou vaše silné stránky?
U|Ich bin zuverlässig, lerne schnell und arbeite gern im Team.|Jsem spolehlivý, rychle se učím a rád pracuji v týmu.
P|Und Ihre Schwächen?|A vaše slabé stránky?
U|Manchmal bin ich zu perfektionistisch, aber ich arbeite daran.|Někdy jsem příliš perfekcionista, ale pracuji na tom.
P|Welche Gehaltsvorstellungen haben Sie?|Jaké máte platové představy?
U|Ich stelle mir etwa 55.000 Euro brutto im Jahr vor.|Představuji si zhruba 55 000 eur hrubého ročně.
P|Haben Sie noch Fragen an uns?|Máte na nás ještě nějaké otázky?
U|Ja. Gibt es die Möglichkeit, im Homeoffice zu arbeiten?|Ano. Je možnost pracovat z domova?`,
phrases:`Erzählen Sie etwas über sich.|Řekněte něco o sobě.
Ich habe Erfahrung in …|Mám zkušenosti v …
Ich bin für … zuständig.|Mám na starosti …
meine Stärken / Schwächen|mé silné / slabé stránky
teamfähig / zuverlässig / belastbar|týmový / spolehlivý / odolný vůči stresu
die Gehaltsvorstellung|platová představa
brutto / netto|hrubého / čistého
die Probezeit|zkušební doba
Wann könnten Sie anfangen?|Kdy byste mohl nastoupit?
Ich freue mich auf Ihre Rückmeldung.|Těším se na vaši odpověď.`,
tip:'Na pohovoru v německy mluvících zemích se vyká (Sie), dokud ti nenabídnou tykání. Odpovídej konkrétně a s příklady.',
exercises:[
 C('Chceš říct, že máš zkušenosti s marketingem:',['Ich habe Erfahrung im Marketing.','Ich habe Erfahrungen mit Marketing gemacht haben.','Ich bin erfahren Marketing.']),
 C('„belastbar“ znamená:',['odolný vůči stresu','zatížený','spolehlivý']),
 C('Ptáš se na možnost práce z domova:',['Gibt es die Möglichkeit, im Homeoffice zu arbeiten?','Kann ich von Haus arbeiten machen?','Ist Homeoffice möglich zu arbeiten?']),
 C('Ich bin ___ die Buchhaltung zuständig.',['für','von','auf']),
 C('„die Probezeit“ je:',['zkušební doba','výpovědní lhůta','pracovní doba']),
 O('Ich arbeite seit drei Jahren als Krankenpfleger.'), O('Wann könnten Sie bei uns anfangen?'),
 M([['zuverlässig','spolehlivý'],['teamfähig','týmový hráč'],['die Stärke','silná stránka'],['die Schwäche','slabá stránka'],['das Gehalt','plat']])
]});

S({ level:'B1', id:'byt', icon:'key', title:'Prohlídka a pronájem bytu', summary:'Ptát se na nájem, poplatky a podmínky.',
roles:{V:'Pronajímatel',Z:'Zájemce'},
dialog:`Z|Guten Tag! Ich rufe wegen der Anzeige an. Ist die Wohnung noch frei?|Dobrý den! Volám kvůli inzerátu. Je byt ještě volný?
V|Ja. Möchten Sie sie besichtigen?|Ano. Chcete si ho prohlédnout?
Z|Gern. … Wie hoch ist die Miete?|Rád. … Kolik je nájem?
V|Die Kaltmiete beträgt 750 Euro, dazu kommen 180 Euro Nebenkosten.|Nájem bez služeb je 750 eur, k tomu 180 eur za služby.
Z|Ist der Strom in den Nebenkosten enthalten?|Je elektřina v poplatcích za služby?
V|Nein, den Strom zahlen Sie direkt an den Anbieter.|Ne, elektřinu platíte přímo dodavateli.
Z|Wie hoch ist die Kaution?|Jak vysoká je kauce?
V|Drei Kaltmieten, also 2.250 Euro.|Tři nájmy bez služeb, tedy 2 250 eur.
Z|Sind Haustiere erlaubt? Ich habe eine Katze.|Jsou povolená domácí zvířata? Mám kočku.
V|Eine Katze ist kein Problem.|Kočka není problém.
Z|Ab wann könnte ich einziehen?|Od kdy bych se mohl nastěhovat?
V|Ab dem 1. März. Bringen Sie bitte eine Schufa-Auskunft und Ihre Gehaltsnachweise mit.|Od 1. března. Přineste prosím výpis z registru dlužníků a doklady o příjmu.`,
phrases:`Ist die Wohnung noch frei?|Je byt ještě volný?
die Wohnung besichtigen|prohlédnout si byt
die Kaltmiete / Warmmiete|nájem bez / se službami
die Nebenkosten|poplatky za služby
die Kaution|kauce
Sind Haustiere erlaubt?|Jsou povolená zvířata?
einziehen / ausziehen|nastěhovat se / vystěhovat se
der Mietvertrag|nájemní smlouva
die Hausordnung|domovní řád
der Gehaltsnachweis|doklad o příjmu`,
tip:'Warmmiete = Kaltmiete + Nebenkosten (topení, voda, odpad). Elektřina se v Německu obvykle platí zvlášť. Kauce smí být nejvýš 3 nájmy bez služeb.',
exercises:[
 C('„Kaltmiete“ je:',['nájem bez poplatků za služby','nájem v zimě','nájem s topením']),
 C('Chceš byt vidět:',['Kann ich die Wohnung besichtigen?','Kann ich die Wohnung anschauen machen?','Ich will Wohnung sehen gehen.']),
 C('Ptáš se, od kdy se můžeš nastěhovat:',['Ab wann kann ich einziehen?','Seit wann kann ich einziehen?','Wann kann ich ausziehen?']),
 C('Die Nebenkosten sind in der Miete ___.',['enthalten','beinhaltet','gezählt']),
 O('Wie hoch sind die Nebenkosten?'), O('Sind Haustiere in der Wohnung erlaubt?'),
 M([['der Vermieter','pronajímatel'],['der Mieter','nájemník'],['die Kaution','kauce'],['der Mietvertrag','nájemní smlouva'],['einziehen','nastěhovat se']])
]});

S({ level:'B1', id:'urad', icon:'clipboard', title:'Na úřadě', summary:'Přihlášení k pobytu, formuláře a dokumenty.',
roles:{B:'Úřednice',Z:'Ty'},
dialog:`B|Guten Morgen. Ihre Wartenummer, bitte.|Dobré ráno. Vaše pořadové číslo, prosím.
Z|Die 47. Ich möchte meinen Wohnsitz anmelden. Ich bin letzte Woche umgezogen.|Číslo 47. Chci se přihlásit k pobytu. Minulý týden jsem se přestěhoval.
B|Haben Sie die Wohnungsgeberbestätigung von Ihrem Vermieter?|Máte potvrzení od pronajímatele?
Z|Ja, hier. Und mein Personalausweis.|Ano, tady. A můj občanský průkaz.
B|Haben Sie das Anmeldeformular schon ausgefüllt?|Už jste vyplnil přihlašovací formulář?
Z|Fast. Ich verstehe nicht, was ich bei „Familienstand“ eintragen soll.|Skoro. Nerozumím, co mám napsat u „rodinného stavu“.
B|Ob Sie ledig, verheiratet oder geschieden sind.|Jestli jste svobodný, ženatý, nebo rozvedený.
Z|Ach so, ledig. Kostet die Anmeldung etwas?|Aha, svobodný. Stojí přihlášení něco?
B|Nein, die ist kostenlos. Hier ist Ihre Meldebescheinigung.|Ne, je zdarma. Tady je vaše potvrzení o pobytu.
Z|Vielen Dank. Brauche ich noch etwas für das Finanzamt?|Moc děkuji. Potřebuju ještě něco pro finanční úřad?
B|Ihre Steuer-ID bekommen Sie automatisch per Post.|Daňové identifikační číslo dostanete automaticky poštou.`,
phrases:`einen Termin buchen|objednat se
die Wartenummer ziehen|vzít si pořadové číslo
ein Formular ausfüllen|vyplnit formulář
unterschreiben|podepsat
den Wohnsitz anmelden / abmelden|přihlásit / odhlásit trvalý pobyt
der Familienstand|rodinný stav
ledig / verheiratet / geschieden|svobodný / ženatý / rozvedený
die Meldebescheinigung|potvrzení o pobytu
Welche Unterlagen brauche ich?|Jaké dokumenty potřebuji?
Bis wann muss ich das abgeben?|Do kdy to musím odevzdat?`,
tip:'V Německu se musíš po přestěhování přihlásit k pobytu do 2 týdnů. Na úřad (Bürgeramt) se vyplatí objednat online předem.',
exercises:[
 C('Ptáš se, jaké dokumenty potřebuješ:',['Welche Unterlagen brauche ich?','Welche Papiere muss ich haben brauchen?','Was für Dokument ist nötig?']),
 C('„ledig“ znamená:',['svobodný','rozvedený','ovdovělý']),
 C('Ich möchte meinen Wohnsitz ___.',['anmelden','einmelden','anrufen']),
 C('Ptáš se na lhůtu:',['Bis wann muss ich das abgeben?','Seit wann muss ich das abgeben?','Wann bis muss abgeben?']),
 O('Ich habe das Formular schon ausgefüllt.'),
 M([['das Formular','formulář'],['die Unterschrift','podpis'],['die Frist','lhůta'],['der Familienstand','rodinný stav'],['die Gebühr','poplatek']])
]});

S({ level:'B1', id:'posta', icon:'mail', title:'Na poště a balíky', summary:'Poslat balík, vyzvednout zásilku, reklamovat.',
roles:{Z:'Ty',M:'Pracovnice pošty'},
dialog:`Z|Guten Tag! Ich möchte dieses Paket nach Tschechien schicken.|Dobrý den! Chtěl bych poslat tenhle balík do Česka.
M|Wie schwer ist es? Legen Sie es bitte auf die Waage.|Jak je těžký? Položte ho prosím na váhu.
M|3,2 Kilo. Möchten Sie es versichert verschicken?|3,2 kila. Chcete ho poslat pojištěný?
Z|Ja, es ist zerbrechlich. Wie lange dauert der Versand?|Ano, je křehký. Jak dlouho trvá doručení?
M|Etwa drei bis fünf Werktage. Mit Sendungsverfolgung kostet es 18,99 Euro.|Asi tři až pět pracovních dnů. Se sledováním zásilky to stojí 18,99 eur.
Z|In Ordnung. Ich habe noch eine Frage: Ich habe eine Benachrichtigungskarte bekommen.|Dobře. Mám ještě otázku: dostal jsem oznámení o zásilce.
M|Dann können Sie das Paket hier abholen. Haben Sie Ihren Ausweis dabei?|Pak si balík můžete vyzvednout tady. Máte u sebe průkaz?
Z|Ja, hier.|Ano, tady.
M|Hier ist Ihr Paket. Bitte quittieren Sie den Empfang.|Tady je váš balík. Potvrďte prosím převzetí.`,
phrases:`ein Paket verschicken|poslat balík
der Absender / Empfänger|odesílatel / příjemce
die Briefmarke|poštovní známka
das Einschreiben|doporučený dopis
zerbrechlich|křehký
die Sendungsverfolgung|sledování zásilky
die Benachrichtigungskarte|oznámení o zásilce
das Paket abholen|vyzvednout balík
die Packstation|výdejní box
Mein Paket ist nicht angekommen.|Můj balík nedorazil.`,
exercises:[
 C('Chceš poslat doporučený dopis:',['Ich möchte einen Brief per Einschreiben schicken.','Ich möchte einen empfohlenen Brief schicken.','Ein Brief mit Empfehlung, bitte.']),
 C('„zerbrechlich“ znamená:',['křehký','těžký','rozbitý']),
 C('Balík nedorazil:',['Mein Paket ist nicht angekommen.','Mein Paket hat nicht gekommen.','Mein Paket ist nicht gelangt an.']),
 O('Ich möchte das Paket abholen.'),
 M([['der Absender','odesílatel'],['der Empfänger','příjemce'],['die Briefmarke','známka'],['die Waage','váha'],['abholen','vyzvednout']])
]});

S({ level:'B1', id:'telefon', icon:'phone', title:'Telefonování a objednávání', summary:'Zavolat, objednat se, nechat vzkaz.',
roles:{S:'Sekretářka',Z:'Ty'},
dialog:`S|Praxis Dr. Weber, Schulz am Apparat. Was kann ich für Sie tun?|Ordinace dr. Webera, u telefonu Schulzová. Co pro vás mohu udělat?
Z|Guten Tag, hier spricht Jana Dvořáková. Ich hätte gern einen Termin.|Dobrý den, tady Jana Dvořáková. Chtěla bych se objednat.
S|Sind Sie schon Patientin bei uns?|Jste už naše pacientka?
Z|Nein, ich bin zum ersten Mal hier.|Ne, jdu sem poprvé.
S|Der nächste freie Termin wäre am Donnerstag um 9:30 Uhr.|Nejbližší volný termín by byl ve čtvrtek v 9:30.
Z|Das passt mir leider nicht. Geht es auch am Nachmittag?|To se mi bohužel nehodí. Šlo by to i odpoledne?
S|Freitag um 15 Uhr?|V pátek v 15 hodin?
Z|Ja, das passt gut. Könnten Sie das bitte wiederholen?|Ano, to se hodí. Mohla byste to prosím zopakovat?
S|Freitag, der 12., um 15 Uhr. Bringen Sie bitte Ihre Versichertenkarte mit.|Pátek 12., v 15 hodin. Přineste prosím kartičku pojištěnce.
Z|Vielen Dank. Auf Wiederhören!|Moc děkuji. Na slyšenou!`,
phrases:`… am Apparat.|… u telefonu.
Hier spricht …|Tady je …
Könnte ich bitte mit … sprechen?|Mohl(a) bych mluvit s …?
Er / Sie ist gerade nicht da.|Teď tu není.
Kann ich eine Nachricht hinterlassen?|Můžu nechat vzkaz?
Könnten Sie das bitte wiederholen?|Mohl(a) byste to zopakovat?
Könnten Sie bitte langsamer sprechen?|Mohl(a) byste mluvit pomaleji?
Das passt mir (nicht).|To se mi (ne)hodí.
Ich verbinde Sie.|Přepojím vás.
Auf Wiederhören!|Na slyšenou!`,
tip:'Do telefonu se neříká „Auf Wiedersehen“, ale „Auf Wiederhören“. Němci se do telefonu obvykle hlásí příjmením.',
exercises:[
 C('Loučíš se do telefonu:',['Auf Wiederhören!','Auf Wiedersehen!','Bis bald gehört!']),
 C('Chceš mluvit s paní Kleinovou:',['Könnte ich bitte mit Frau Klein sprechen?','Kann ich Frau Klein sprechen mit?','Ich will Frau Klein reden.']),
 C('Termín se ti nehodí:',['Das passt mir leider nicht.','Das passiert mir nicht.','Das geht mich nicht.']),
 C('Nerozumíš, protože druhý mluví rychle:',['Könnten Sie bitte langsamer sprechen?','Könnten Sie bitte leiser sprechen?','Sprechen Sie weniger, bitte.']),
 O('Kann ich eine Nachricht hinterlassen?'),
 M([['am Apparat','u telefonu'],['verbinden','přepojit'],['zurückrufen','zavolat zpět'],['besetzt','obsazeno'],['die Mailbox','hlasová schránka']])
]});

S({ level:'B2', id:'reklamace', icon:'bag', title:'Reklamace a stížnost', summary:'Formálně a důrazně vyřešit problém.',
roles:{Z:'Zákazník',K:'Zákaznický servis'},
dialog:`K|Kundenservice, mein Name ist Berger. Wie kann ich Ihnen behilflich sein?|Zákaznický servis, jmenuji se Berger. Jak vám mohu pomoci?
Z|Ich habe vor zwei Wochen eine Waschmaschine bei Ihnen bestellt, die bis heute nicht geliefert wurde.|Před dvěma týdny jsem u vás objednal pračku, která dodnes nebyla doručena.
K|Das tut mir sehr leid. Könnten Sie mir bitte Ihre Bestellnummer nennen?|To mě velmi mrzí. Mohl byste mi prosím říct číslo objednávky?
Z|Ja, 4471-X. Mir wurde eine Lieferung innerhalb von fünf Werktagen zugesichert.|Ano, 4471-X. Bylo mi slíbeno doručení do pěti pracovních dnů.
K|Ich sehe, dass es beim Spediteur zu Verzögerungen gekommen ist.|Vidím, že u přepravce došlo ke zpoždění.
Z|Das mag sein, aber ich erwarte eine verbindliche Lösung. Andernfalls trete ich vom Kaufvertrag zurück.|To možná ano, ale očekávám závazné řešení. Jinak od kupní smlouvy odstoupím.
K|Ich verstehe Ihren Ärger. Ich kann Ihnen eine Lieferung bis Freitag garantieren und die Versandkosten erstatten.|Rozumím vaší nespokojenosti. Mohu vám zaručit doručení do pátku a vrátit poštovné.
Z|Das ist ein akzeptabler Vorschlag. Bitte bestätigen Sie mir das schriftlich.|To je přijatelný návrh. Potvrďte mi to prosím písemně.
K|Selbstverständlich, Sie erhalten heute noch eine E-Mail.|Samozřejmě, ještě dnes dostanete e-mail.`,
phrases:`Ich möchte mich beschweren über …|Chci si stěžovat na …
Mir wurde zugesichert, dass …|Bylo mi slíbeno, že …
Ich erwarte eine Lösung bis …|Očekávám řešení do …
vom Vertrag zurücktreten|odstoupit od smlouvy
die Erstattung|vrácení peněz
die Gutschrift|dobropis
die Mängel (Pl.)|vady
Bitte bestätigen Sie mir das schriftlich.|Potvrďte mi to prosím písemně.
Ich behalte mir rechtliche Schritte vor.|Vyhrazuji si právní kroky.
Das ist für mich nicht akzeptabel.|To je pro mě nepřijatelné.`,
tip:'Ve formální stížnosti pomáhá pasivum a nominální styl: „Mir wurde zugesichert…“, „Die Lieferung ist nicht erfolgt.“ Zní to věcně a důrazně zároveň.',
exercises:[
 C('Chceš odstoupit od smlouvy:',['Ich trete vom Vertrag zurück.','Ich gehe vom Vertrag zurück.','Ich kündige mich vom Vertrag.']),
 C('Formálně: „Bylo mi slíbeno doručení do pátku.“',['Mir wurde eine Lieferung bis Freitag zugesichert.','Man hat mir gesagt Lieferung Freitag.','Ich wurde versprochen bis Freitag.']),
 C('„die Erstattung“ znamená:',['vrácení peněz','náhrada škody v naturáliích','stížnost']),
 C('Chceš písemné potvrzení:',['Bitte bestätigen Sie mir das schriftlich.','Bitte schreiben Sie mir das bestätigt.','Bitte geben Sie mir Papier.']),
 O('Ich möchte mich über den Service beschweren.'),
 M([['die Beschwerde','stížnost'],['die Gutschrift','dobropis'],['der Mangel','vada'],['verbindlich','závazný'],['erstatten','proplatit, vrátit']])
]});

S({ level:'B2', id:'porada', icon:'users', title:'Porada a diskuse v práci', summary:'Vyjádřit názor, nesouhlasit a navrhnout řešení.',
roles:{L:'Vedoucí',K:'Kolegyně',T:'Ty'},
dialog:`L|Wir müssen entscheiden, ob wir das Projekt verschieben oder mit weniger Personal weitermachen.|Musíme rozhodnout, jestli projekt odložíme, nebo budeme pokračovat s menším počtem lidí.
K|Meiner Meinung nach sollten wir verschieben. Das Risiko ist zu groß.|Podle mě bychom to měli odložit. Riziko je příliš velké.
T|Da muss ich widersprechen. Eine Verschiebung würde uns den Kunden kosten.|Tady musím oponovat. Odklad by nás stál zákazníka.
K|Das sehe ich anders. Wenn wir Fehler machen, verlieren wir ihn erst recht.|To vidím jinak. Když uděláme chyby, ztratíme ho tím spíš.
T|Das ist ein berechtigter Einwand. Wie wäre es, wenn wir die Prioritäten neu setzen und nur die Kernfunktionen liefern?|To je oprávněná námitka. Co kdybychom přehodnotili priority a dodali jen hlavní funkce?
L|Das klingt nach einem guten Kompromiss. Können Sie bis Montag einen Zeitplan erstellen?|To zní jako dobrý kompromis. Můžete do pondělí připravit harmonogram?
T|Ja, das übernehme ich.|Ano, to si vezmu na starost.
L|Gut, dann halten wir fest: Kernfunktionen bis Ende März, der Rest im zweiten Quartal.|Dobře, takže shrnuto: hlavní funkce do konce března, zbytek ve druhém čtvrtletí.`,
phrases:`Meiner Meinung nach …|Podle mého názoru …
Ich bin der Ansicht, dass …|Jsem toho názoru, že …
Da stimme ich Ihnen zu.|V tom s vámi souhlasím.
Da muss ich widersprechen.|Tady musím oponovat.
Das sehe ich anders.|To vidím jinak.
Das ist ein berechtigter Einwand.|To je oprávněná námitka.
Wie wäre es, wenn …?|Co kdybychom …?
Ich schlage vor, dass …|Navrhuji, aby …
Das übernehme ich.|To si vezmu na starost.
Halten wir fest: …|Shrňme: …`,
exercises:[
 C('Slušně nesouhlasíš:',['Das sehe ich anders.','Das ist falsch, was du sagst.','Nein, nicht so.']),
 C('Navrhuješ řešení:',['Wie wäre es, wenn wir das Budget erhöhen?','Was ist, wenn wir erhöhen Budget?','Wir müssen das Budget erhöhen machen.']),
 C('Souhlasíš:',['Da stimme ich Ihnen zu.','Da stimme ich Sie zu.','Ich bin Ihnen einverstanden.']),
 C('„Das übernehme ich.“ znamená:',['To si vezmu na starost.','To přeberu od vás.','S tím nesouhlasím.']),
 O('Ich schlage vor, dass wir das Treffen verschieben.'), O('Meiner Meinung nach ist das Risiko zu groß.'),
 M([['der Einwand','námitka'],['widersprechen','oponovat'],['der Kompromiss','kompromis'],['verschieben','odložit'],['der Zeitplan','harmonogram']])
]});

S({ level:'B2', id:'unfall', icon:'car', title:'Dopravní nehoda a pojišťovna', summary:'Popsat, co se stalo, a vyřídit škodu.',
roles:{P:'Pojišťovna',Z:'Ty'},
dialog:`P|Schadenabteilung, guten Tag. Worum geht es?|Oddělení škod, dobrý den. O co jde?
Z|Ich möchte einen Unfall melden. Gestern ist mir an einer Kreuzung jemand ins Heck gefahren.|Chci nahlásit nehodu. Včera do mě na křižovatce někdo zezadu narazil.
P|Wurde jemand verletzt?|Byl někdo zraněn?
Z|Zum Glück nicht, aber an meinem Wagen ist erheblicher Sachschaden entstanden.|Naštěstí ne, ale na mém autě vznikla značná škoda.
P|Wurde die Polizei hinzugezogen?|Byla přivolána policie?
Z|Ja, die Polizei hat den Unfall aufgenommen. Der Unfallverursacher hat seine Schuld eingeräumt.|Ano, policie nehodu sepsala. Viník přiznal vinu.
P|Haben Sie die Daten des Unfallgegners und seiner Versicherung?|Máte údaje druhého účastníka a jeho pojišťovny?
Z|Ja, wir haben einen Unfallbericht ausgefüllt und Fotos gemacht.|Ano, vyplnili jsme záznam o nehodě a pořídili fotky.
P|Sehr gut. Schicken Sie uns bitte alle Unterlagen. Ein Gutachter wird sich den Schaden ansehen.|Výborně. Pošlete nám prosím všechny podklady. Škodu si prohlédne odhadce.`,
phrases:`einen Unfall melden|nahlásit nehodu
Mir ist jemand ins Heck gefahren.|Někdo do mě narazil zezadu.
der Sachschaden / Personenschaden|škoda na majetku / na zdraví
der Unfallverursacher|viník nehody
die Schuld einräumen|přiznat vinu
der Unfallbericht|záznam o nehodě
der Gutachter|odhadce
die Haftpflichtversicherung|povinné ručení
für den Schaden aufkommen|uhradit škodu
die Selbstbeteiligung|spoluúčast`,
exercises:[
 C('„Wurde jemand verletzt?“ znamená:',['Byl někdo zraněn?','Kdo to zavinil?','Byla tam policie?']),
 C('„die Selbstbeteiligung“ je:',['spoluúčast','vlastní vina','sebeobrana']),
 C('Die Versicherung kommt für den Schaden ___.',['auf','an','zu']),
 C('Druhý řidič přiznal vinu:',['Der andere Fahrer hat seine Schuld eingeräumt.','Der andere Fahrer hat seine Schuld eingestanden worden.','Der andere Fahrer war Schuld gegeben.']),
 O('Ich möchte einen Unfall melden.'),
 M([['der Schaden','škoda'],['der Gutachter','odhadce'],['verletzt','zraněný'],['die Kreuzung','křižovatka'],['der Zeuge','svědek']])
]});
