/* Další situace ze života – A1 a A2 */
S({ level:'A1', id:'zmrzlina', icon:'smile', title:'U stánku se zmrzlinou', summary:'Vybrat příchuť, kornout nebo kelímek a zaplatit.',
roles:{V:'Prodavač',Z:'Ty'},
dialog:`V|Hallo! Was darf es sein?|Ahoj! Co to bude?
Z|Hallo! Welche Sorten haben Sie?|Ahoj! Jaké máte příchutě?
V|Schokolade, Vanille, Erdbeere, Zitrone und Pistazie.|Čokoládu, vanilku, jahodu, citron a pistácii.
Z|Ich nehme zwei Kugeln: Schokolade und Erdbeere.|Vezmu si dva kopečky: čokoládu a jahodu.
V|Im Becher oder in der Waffel?|Do kelímku, nebo do kornoutu?
Z|In der Waffel, bitte.|Do kornoutu, prosím.
V|Mit Sahne?|Se šlehačkou?
Z|Nein, danke. Was kostet das?|Ne, děkuju. Kolik to stojí?
V|Eine Kugel kostet 1,80 Euro. Das macht 3,60 Euro.|Jeden kopeček stojí 1,80 eura. To dělá 3,60 eura.
Z|Hier, bitte. Stimmt so.|Tady, prosím. To je dobré.`,
phrases:`Was darf es sein?|Co to bude?
Welche Sorten haben Sie?|Jaké máte příchutě?
die Kugel|kopeček
der Becher|kelímek
die Waffel|kornout
mit Sahne|se šlehačkou
Was kostet das?|Kolik to stojí?
Stimmt so.|To je dobré (bez vrácení).`,
tip:'V Německu a Rakousku se zmrzlina platí za kopeček (Kugel). Spropitné na stánku nikdo nečeká, ale zaokrouhlit nahoru je zdvořilé.',
exercises:[
 C('„kornout“ německy:',['die Waffel','der Becher','die Kugel']),
 C('Zmrzlina se šlehačkou:',['mit Sahne','ohne Sahne','von Sahne']),
 C('Prodavač se ptá:',['Was darf es sein?','Was bist du?','Wie heißt es?']),
 I('Ich nehme zwei ___. (kopečky)','Kugeln'),
 O('Ich nehme eine Kugel Vanille im Becher.'),
 M([['Erdbeere','jahoda'],['Zitrone','citron'],['Schokolade','čokoláda'],['Sahne','šlehačka']])
]});

S({ level:'A1', id:'kamarad-telefon', icon:'phone', title:'Zavolat kamarádovi', summary:'Domluvit se, co budeme dělat o víkendu.',
roles:{L:'Lukas',Z:'Ty'},
dialog:`L|Hallo?|Haló?
Z|Hallo Lukas, hier ist Petra. Wie geht's?|Ahoj Lukasi, tady Petra. Jak se máš?
L|Gut, danke! Und dir?|Dobře, díky! A ty?
Z|Auch gut. Hast du am Samstag Zeit?|Taky dobře. Máš v sobotu čas?
L|Am Vormittag nicht, aber am Nachmittag schon.|Dopoledne ne, ale odpoledne ano.
Z|Wollen wir ins Schwimmbad gehen?|Nechceš jít na koupaliště?
L|Gute Idee! Um wie viel Uhr?|Dobrý nápad! V kolik?
Z|Um drei? Wir treffen uns vor dem Eingang.|Ve tři? Sejdeme se před vchodem.
L|Super. Bringst du auch Anna mit?|Super. Vezmeš s sebou i Annu?
Z|Ja, ich frage sie. Bis Samstag!|Jo, zeptám se jí. Tak v sobotu!
L|Bis dann, tschüss!|Zatím, ahoj!`,
phrases:`Hier ist …|Tady je … (u telefonu)
Hast du am … Zeit?|Máš v … čas?
Wollen wir … gehen?|Nechceš jít …?
Gute Idee!|Dobrý nápad!
Um wie viel Uhr?|V kolik hodin?
Wir treffen uns …|Sejdeme se …
vor dem Eingang|před vchodem
Bis Samstag!|Tak v sobotu!`,
tip:'Když voláš, představ se slovy „Hier ist …“. Němci to dělají i v osobních hovorech, není to jen formalita.',
exercises:[
 C('Jak se představíš do telefonu?',['Hier ist Petra.','Ich bin hier Petra.','Das ist hier Petra.']),
 C('„Máš v sobotu čas?“',['Hast du am Samstag Zeit?','Hast du im Samstag Zeit?','Bist du Samstag Zeit?']),
 C('„Sejdeme se“:',['Wir treffen uns.','Wir treffen.','Uns treffen wir.']),
 I('Um wie viel ___? – Um drei.','Uhr'),
 O('Wollen wir am Sonntag ins Kino gehen?'),
 M([['Vormittag','dopoledne'],['Nachmittag','odpoledne'],['Eingang','vchod'],['Schwimmbad','koupaliště']])
]});

S({ level:'A1', id:'drogerie', icon:'bag', title:'V drogerii', summary:'Najít šampon, zubní pastu a zeptat se, kde co je.',
roles:{V:'Prodavačka',Z:'Ty'},
dialog:`Z|Entschuldigung, wo finde ich Shampoo?|Promiňte, kde najdu šampon?
V|Im zweiten Gang rechts, neben dem Duschgel.|Ve druhé uličce vpravo, vedle sprchového gelu.
Z|Danke. Und Zahnpasta?|Děkuju. A zubní pastu?
V|Zahnpasta und Zahnbürsten sind ganz hinten.|Zubní pasty a kartáčky jsou úplně vzadu.
Z|Haben Sie auch Sonnencreme?|Máte i opalovací krém?
V|Ja, aber nur im Sommer. Jetzt leider nicht.|Ano, ale jen v létě. Teď bohužel ne.
Z|Schade. Gibt es diese Creme auch in klein?|Škoda. Je tenhle krém i v malém balení?
V|Ja, die Reisegröße ist dort oben.|Ano, cestovní velikost je tamhle nahoře.
Z|Perfekt, danke schön!|Perfektní, děkuju moc!`,
phrases:`Wo finde ich …?|Kde najdu …?
das Shampoo|šampon
die Zahnpasta|zubní pasta
die Zahnbürste|zubní kartáček
das Duschgel|sprchový gel
die Sonnencreme|opalovací krém
im zweiten Gang|ve druhé uličce
ganz hinten / dort oben|úplně vzadu / tamhle nahoře`,
tip:'Typické německé drogerie jsou dm, Rossmann a Müller. Mají i jídlo, drobnosti pro domácnost a vlastní levnější značky.',
exercises:[
 C('„Kde najdu…?“',['Wo finde ich …?','Wo ist ich …?','Wohin finde ich …?']),
 C('„úplně vzadu“',['ganz hinten','ganz oben','ganz vorne']),
 C('Shampoo je:',['šampon','mýdlo','krém']),
 I('Ich brauche eine neue ___. (zubní kartáček)','Zahnbürste'),
 O('Wo finde ich hier Sonnencreme?'),
 M([['Zahnpasta','zubní pasta'],['Duschgel','sprchový gel'],['Seife','mýdlo'],['Creme','krém']])
]});

S({ level:'A1', id:'hotel-prijezd', icon:'bed', title:'Příjezd do hotelu', summary:'Ohlásit rezervaci, dostat klíč a zeptat se na snídani.',
roles:{R:'Recepce',Z:'Ty'},
dialog:`R|Guten Abend! Willkommen im Hotel Linde.|Dobrý večer! Vítejte v hotelu Linde.
Z|Guten Abend! Ich habe ein Zimmer reserviert. Mein Name ist Svoboda.|Dobrý večer! Mám rezervovaný pokoj. Jmenuji se Svoboda.
R|Einen Moment … Ja, ein Einzelzimmer für zwei Nächte.|Moment… Ano, jednolůžkový pokoj na dvě noci.
Z|Richtig.|Správně.
R|Ihren Ausweis, bitte. … Danke. Sie haben Zimmer 214 im zweiten Stock.|Váš průkaz, prosím. … Děkuju. Máte pokoj 214 ve druhém patře.
Z|Gibt es einen Aufzug?|Je tu výtah?
R|Ja, dort links. Hier ist Ihr Schlüssel.|Ano, tamhle vlevo. Tady je váš klíč.
Z|Wann gibt es Frühstück?|Kdy je snídaně?
R|Von 7 bis 10 Uhr im Restaurant im Erdgeschoss.|Od 7 do 10 v restauraci v přízemí.
Z|Und wie ist das WLAN-Passwort?|A jaké je heslo na wifi?
R|Es steht auf der Karte. Schönen Aufenthalt!|Je na kartičce. Příjemný pobyt!`,
phrases:`Ich habe ein Zimmer reserviert.|Mám rezervovaný pokoj.
das Einzelzimmer / Doppelzimmer|jednolůžkový / dvoulůžkový pokoj
für zwei Nächte|na dvě noci
Ihren Ausweis, bitte.|Váš průkaz, prosím.
der Aufzug|výtah
der Schlüssel|klíč
Wann gibt es Frühstück?|Kdy je snídaně?
Schönen Aufenthalt!|Příjemný pobyt!`,
tip:'Patra se v němčině počítají od přízemí (Erdgeschoss). „Im ersten Stock“ je tedy první patro nad přízemím, stejně jako u nás.',
exercises:[
 C('„jednolůžkový pokoj“',['das Einzelzimmer','das Doppelzimmer','das Eingangszimmer']),
 C('„přízemí“',['das Erdgeschoss','der erste Stock','der Keller']),
 C('„výtah“',['der Aufzug','die Treppe','der Flur']),
 I('Ich habe ein Zimmer ___. (rezervoval)','reserviert'),
 O('Wann gibt es hier Frühstück?'),
 M([['Schlüssel','klíč'],['Nacht','noc'],['Ausweis','průkaz'],['Stock','patro']])
]});

S({ level:'A1', id:'nemocny-kamarad', icon:'pulse', title:'Omluvit se, že jsem nemocný', summary:'Napsat zprávu učiteli nebo kamarádovi, že nepřijdu.',
roles:{U:'Učitelka',Z:'Ty'},
dialog:`Z|Guten Morgen, Frau Weber. Hier ist Tomáš Dvořák.|Dobré ráno, paní Weberová. Tady Tomáš Dvořák.
U|Guten Morgen, Tomáš! Was ist los?|Dobré ráno, Tomáši! Co se děje?
Z|Ich bin krank. Ich kann heute nicht zum Kurs kommen.|Jsem nemocný. Dnes nemůžu přijít na kurz.
U|Oh, das tut mir leid. Was hast du?|Ach, to je mi líto. Co ti je?
Z|Ich habe Fieber und Kopfschmerzen.|Mám horečku a bolí mě hlava.
U|Warst du schon beim Arzt?|Byl jsi už u lékaře?
Z|Nein, ich gehe heute Nachmittag.|Ne, jdu dnes odpoledne.
U|Gut. Die Hausaufgaben schicke ich dir per E-Mail.|Dobře. Úkoly ti pošlu e-mailem.
Z|Danke schön! Bis nächste Woche.|Děkuju moc! Na shledanou příští týden.
U|Gute Besserung!|Brzké uzdravení!`,
phrases:`Ich bin krank.|Jsem nemocný/á.
Ich kann heute nicht kommen.|Dnes nemůžu přijít.
Was ist los?|Co se děje?
Was hast du?|Co ti je?
Ich habe Fieber.|Mám horečku.
Ich habe Kopfschmerzen.|Bolí mě hlava.
beim Arzt|u lékaře
Gute Besserung!|Brzké uzdravení!`,
tip:'Bolesti se v němčině tvoří složeninou se -schmerzen: Kopfschmerzen, Bauchschmerzen, Zahnschmerzen, Halsschmerzen.',
exercises:[
 C('„Jsem nemocný.“',['Ich bin krank.','Ich habe krank.','Ich bin Krankheit.']),
 C('„Bolí mě zuby.“',['Ich habe Zahnschmerzen.','Ich bin Zahnschmerzen.','Mein Zahn hat Schmerzen.']),
 C('Co popřeješ nemocnému?',['Gute Besserung!','Guten Appetit!','Gute Reise!']),
 I('Ich habe ___. (horečka)','Fieber'),
 O('Ich kann heute leider nicht kommen.'),
 M([['Arzt','lékař'],['krank','nemocný'],['Hausaufgabe','úkol'],['heute','dnes']])
]});

S({ level:'A2', id:'pujcovna-kol', icon:'car', title:'V půjčovně kol', summary:'Půjčit si kolo na den, helmu a zámek.',
roles:{M:'Půjčovna',Z:'Ty'},
dialog:`Z|Hallo! Ich möchte ein Fahrrad für einen Tag mieten.|Dobrý den! Chtěl bych si půjčit kolo na den.
M|Gern. Ein normales Rad oder ein E-Bike?|Rádi. Normální kolo, nebo elektrokolo?
Z|Was kostet ein E-Bike?|Kolik stojí elektrokolo?
M|35 Euro pro Tag, ein normales Rad 15 Euro.|35 eur na den, normální kolo 15 eur.
Z|Dann nehme ich ein normales Rad. Ist ein Helm dabei?|Tak si vezmu normální kolo. Je v ceně helma?
M|Ja, Helm und Schloss sind inklusive. Wie groß sind Sie?|Ano, helma a zámek jsou v ceně. Jak jste vysoký?
Z|Ein Meter achtzig.|Metr osmdesát.
M|Dann passt dieses Rad. Ich brauche noch Ihren Ausweis als Pfand.|Tak vám sedne tohle kolo. Ještě potřebuju váš průkaz jako zálohu.
Z|Bis wann muss ich das Rad zurückbringen?|Do kdy musím kolo vrátit?
M|Bis 19 Uhr. Wir haben auch eine Karte mit schönen Radwegen.|Do 19 hodin. Máme i mapu s pěknými cyklostezkami.
Z|Super, die nehme ich gern mit.|Super, tu si rád vezmu.`,
phrases:`ein Fahrrad mieten|půjčit si kolo
das E-Bike|elektrokolo
der Helm|helma
das Schloss|zámek
inklusive|v ceně
als Pfand|jako záloha
zurückbringen|vrátit (přinést zpět)
der Radweg|cyklostezka`,
tip:'Rakousko i Německo mají spoustu značených cyklostezek, třeba kolem Dunaje (Donauradweg) z Pasova do Vídně.',
exercises:[
 C('„helma“',['der Helm','das Schloss','der Hut']),
 C('„v ceně“',['inklusive','exklusive','gratis']),
 C('„Do kdy musím kolo vrátit?“',['Bis wann muss ich das Rad zurückbringen?','Wann bis muss ich das Rad bringen zurück?','Bis wann ich muss das Rad zurückbringen?']),
 I('Ich möchte ein Fahrrad ___. (půjčit si)','mieten'),
 O('Helm und Schloss sind im Preis inklusive.'),
 M([['Radweg','cyklostezka'],['Pfand','záloha'],['Karte','mapa'],['Tag','den']])
]});

S({ level:'A2', id:'muzeum', icon:'landmark', title:'V muzeu', summary:'Koupit vstupenky, studentská sleva a audioprůvodce.',
roles:{K:'Pokladna',Z:'Ty'},
dialog:`Z|Guten Tag! Zwei Eintrittskarten, bitte.|Dobrý den! Dvě vstupenky, prosím.
K|Gern. Sind Sie Studenten? Dann gibt es eine Ermäßigung.|Rádi. Jste studenti? Pak je sleva.
Z|Ja, hier sind unsere Studentenausweise.|Ano, tady jsou naše studentské průkazy.
K|Dann kostet es zusammen 14 Euro.|Pak to stojí dohromady 14 eur.
Z|Gibt es einen Audioguide auf Tschechisch?|Máte audioprůvodce v češtině?
K|Leider nicht. Auf Deutsch oder Englisch. Er kostet 3 Euro.|Bohužel ne. V němčině nebo angličtině. Stojí 3 eura.
Z|Dann einen auf Deutsch, bitte. Das ist gutes Training!|Tak jednoho v němčině, prosím. To je dobrý trénink!
K|Hier, bitte. Die Garderobe ist unten. Rucksäcke darf man nicht mitnehmen.|Tady, prosím. Šatna je dole. Batohy se nesmí brát dovnitř.
Z|Darf man fotografieren?|Smí se fotit?
K|Ja, aber ohne Blitz.|Ano, ale bez blesku.
Z|Wie lange ist das Museum heute geöffnet?|Jak dlouho je dnes muzeum otevřené?
K|Bis 18 Uhr. Viel Spaß!|Do 18 hodin. Hezkou zábavu!`,
phrases:`die Eintrittskarte|vstupenka
die Ermäßigung|sleva
der Studentenausweis|studentský průkaz
der Audioguide|audioprůvodce
die Garderobe|šatna
Darf man fotografieren?|Smí se fotit?
ohne Blitz|bez blesku
geöffnet / geschlossen|otevřeno / zavřeno`,
tip:'Mnoho muzeí v Německu a Rakousku má jeden den v měsíci vstup zdarma nebo levnější večery. Studenti a děti platí skoro všude méně.',
exercises:[
 C('„sleva“',['die Ermäßigung','die Erhöhung','die Erlaubnis']),
 C('„šatna“',['die Garderobe','die Kasse','der Ausgang']),
 C('„Smí se fotit?“',['Darf man fotografieren?','Kann man fotografiert?','Muss man fotografieren?']),
 I('Zwei ___, bitte. (vstupenky)','Eintrittskarten'),
 O('Wie lange ist das Museum heute geöffnet?'),
 M([['Blitz','blesk'],['Ausstellung','výstava'],['Eingang','vchod'],['Ausgang','východ']])
]});

S({ level:'A2', id:'objednavka-telefon', icon:'phone', title:'Objednat jídlo po telefonu', summary:'Pizza domů: adresa, čas doručení a placení.',
roles:{P:'Pizzerie',Z:'Ty'},
dialog:`P|Pizzeria Napoli, guten Abend!|Pizzerie Napoli, dobrý večer!
Z|Guten Abend! Ich möchte etwas bestellen, bitte.|Dobrý večer! Chtěl bych si něco objednat.
P|Gern. Was möchten Sie?|Rádi. Co si přejete?
Z|Eine große Pizza Margherita und eine kleine Pizza mit Schinken und Pilzen.|Jednu velkou pizzu Margheritu a jednu malou se šunkou a houbami.
P|Möchten Sie etwas trinken?|Dáte si něco k pití?
Z|Ja, eine Flasche Cola, bitte.|Ano, jednu láhev coly, prosím.
P|Wie ist Ihre Adresse?|Jaká je vaše adresa?
Z|Gartenstraße 12, bei Novák. Dritter Stock.|Gartenstraße 12, u Nováků. Třetí patro.
P|Und Ihre Telefonnummer?|A vaše telefonní číslo?
Z|0176 2345678. Wie lange dauert es?|0176 2345678. Jak dlouho to bude trvat?
P|Ungefähr 40 Minuten. Zahlen Sie bar oder mit Karte?|Asi 40 minut. Platíte hotově, nebo kartou?
Z|Mit Karte, wenn das geht.|Kartou, jestli to jde.
P|Kein Problem, der Fahrer hat ein Kartenlesegerät.|Žádný problém, řidič má čtečku karet.`,
phrases:`Ich möchte etwas bestellen.|Chci si něco objednat.
Möchten Sie etwas trinken?|Dáte si něco k pití?
Wie ist Ihre Adresse?|Jaká je vaše adresa?
bei Novák|u Nováků (na zvonku)
Wie lange dauert es?|Jak dlouho to bude trvat?
ungefähr|přibližně
bar oder mit Karte|hotově, nebo kartou
die Lieferung|doručení`,
tip:'Na německých zvoncích jsou jména, ne čísla bytů. Proto se v adrese říká „bei Novák“, aby kurýr věděl, kde zazvonit.',
exercises:[
 C('„Jak dlouho to bude trvat?“',['Wie lange dauert es?','Wie viel dauert es?','Wann lange dauert es?']),
 C('„přibližně“',['ungefähr','genau','sofort']),
 C('Proč říkáš „bei Novák“?',['Kvůli jménu na zvonku','Je to číslo bytu','Je to název ulice']),
 I('Ich möchte etwas ___. (objednat)','bestellen'),
 O('Zahlen Sie bar oder mit Karte?'),
 M([['Pilz','houba'],['Schinken','šunka'],['Flasche','láhev'],['Fahrer','řidič']])
]});

S({ level:'A2', id:'prohlidka-mesta', icon:'pin', title:'Na prohlídce města', summary:'Ptát se průvodce na historii a pamětihodnosti.',
roles:{F:'Průvodkyně',Z:'Ty'},
dialog:`F|Herzlich willkommen zur Stadtführung durch Salzburg!|Srdečně vítejte na prohlídce Salcburku!
Z|Wie lange dauert die Führung?|Jak dlouho prohlídka trvá?
F|Ungefähr zwei Stunden. Wir beginnen hier am Mozartplatz.|Asi dvě hodiny. Začínáme tady na Mozartově náměstí.
Z|Hat Mozart hier gewohnt?|Bydlel tady Mozart?
F|Er wurde in der Getreidegasse geboren. Sein Geburtshaus besuchen wir später.|Narodil se v ulici Getreidegasse. Jeho rodný dům navštívíme později.
Z|Und was ist das große Gebäude dort oben?|A co je ta velká budova tamhle nahoře?
F|Das ist die Festung Hohensalzburg. Sie ist über 900 Jahre alt.|To je pevnost Hohensalzburg. Je jí přes 900 let.
Z|Kann man da hinaufgehen?|Dá se tam jít nahoru?
F|Ja, zu Fuß oder mit der Standseilbahn. Die Aussicht ist fantastisch.|Ano, pěšky nebo pozemní lanovkou. Výhled je fantastický.
Z|Haben wir auch eine Pause?|Budeme mít i přestávku?
F|Ja, nach einer Stunde machen wir eine Kaffeepause im Café Tomaselli.|Ano, po hodině uděláme kávovou přestávku v kavárně Tomaselli.`,
phrases:`die Stadtführung|prohlídka města
Wie lange dauert die Führung?|Jak dlouho trvá prohlídka?
geboren werden|narodit se
das Geburtshaus|rodný dům
die Festung|pevnost
hinaufgehen|jít nahoru
die Aussicht|výhled
eine Pause machen|udělat přestávku`,
tip:'Salcburk je rodiště Mozarta a známé je i díky filmu Za zvuky hudby. Café Tomaselli je jedna z nejstarších kaváren v Rakousku.',
exercises:[
 C('„narodil se“',['Er wurde geboren.','Er ist geboren worden.','Er hat geboren.']),
 C('„výhled“',['die Aussicht','die Ansicht','die Absicht']),
 C('„pevnost“',['die Festung','das Fest','die Feste']),
 I('Wie lange ___ die Führung? (trvá)','dauert'),
 O('Kann man da zu Fuß hinaufgehen?'),
 M([['Gebäude','budova'],['Platz','náměstí'],['Gasse','ulička'],['Pause','přestávka']])
]});

S({ level:'A2', id:'ztraty-nalezy', icon:'bag', title:'Ztracené věci ve vlaku', summary:'Nahlásit, že jsem nechal tašku ve vlaku.',
roles:{B:'Úřednice',Z:'Ty'},
dialog:`Z|Guten Tag! Ich habe meine Tasche im Zug vergessen.|Dobrý den! Zapomněl jsem tašku ve vlaku.
B|Oh je. In welchem Zug waren Sie?|Ach jo. Ve kterém vlaku jste byl?
Z|Im ICE aus München. Er ist um 14:10 Uhr hier angekommen.|V ICE z Mnichova. Přijel sem ve 14:10.
B|Wie sieht die Tasche aus?|Jak ta taška vypadá?
Z|Sie ist blau, aus Stoff, mit einem kleinen Schlüsselanhänger.|Je modrá, látková, s malou klíčenkou.
B|Was war in der Tasche?|Co v tašce bylo?
Z|Ein Laptop, ein Buch und meine Brille.|Notebook, kniha a moje brýle.
B|Wo saßen Sie ungefähr?|Kde jste zhruba seděl?
Z|In Wagen 7, am Fenster.|Ve voze 7, u okna.
B|Ich gebe die Meldung ein. Bitte füllen Sie dieses Formular aus. Wir rufen Sie an, wenn wir die Tasche finden.|Zadám hlášení. Vyplňte prosím tento formulář. Zavoláme vám, když tašku najdeme.
Z|Vielen Dank für Ihre Hilfe!|Moc děkuju za pomoc!`,
phrases:`Ich habe … vergessen.|Zapomněl(a) jsem …
das Fundbüro|ztráty a nálezy
Wie sieht … aus?|Jak … vypadá?
aus Stoff / aus Leder|látkový / kožený
der Schlüsselanhänger|klíčenka
der Wagen|vůz (vlaku)
ein Formular ausfüllen|vyplnit formulář
die Meldung|hlášení`,
tip:'Ztracené věci z vlaků Deutsche Bahn se dají hledat i online přes „Fundservice“. U zapomenutých věcí v městě pomáhá městské Fundbüro.',
exercises:[
 C('„ztráty a nálezy“',['das Fundbüro','das Findamt','die Verlustkasse']),
 C('„Jak vypadá ta taška?“',['Wie sieht die Tasche aus?','Wie aussieht die Tasche?','Was sieht die Tasche?']),
 C('„látkový“',['aus Stoff','von Stoff','mit Stoff']),
 I('Ich habe meine Tasche im Zug ___. (zapomněl)','vergessen'),
 O('Bitte füllen Sie dieses Formular aus.'),
 M([['Brille','brýle'],['Fenster','okno'],['Wagen','vůz'],['Laptop','notebook']])
]});

S({ level:'A2', id:'pozvani-na-obed', icon:'utensils', title:'Na návštěvě u rodiny', summary:'Poděkovat za pozvání, pochválit jídlo, přidat si.',
roles:{H:'Paní Huber',Z:'Ty'},
dialog:`H|Schön, dass du da bist! Komm rein.|Hezky, že jsi tu! Pojď dál.
Z|Vielen Dank für die Einladung! Die Blumen sind für Sie.|Moc děkuju za pozvání! Ty květiny jsou pro vás.
H|Oh, wie schön! Das wäre doch nicht nötig gewesen. Setz dich bitte.|Ach, ty jsou krásné! To jsi nemusel. Posaď se, prosím.
Z|Hier riecht es aber gut!|Tady to ale voní!
H|Es gibt Rinderbraten mit Knödeln und Rotkohl.|Je hovězí pečeně s knedlíky a červeným zelím.
Z|Mmm, das schmeckt wirklich ausgezeichnet!|Mmm, to je opravdu vynikající!
H|Danke! Möchtest du noch etwas?|Děkuju! Dáš si ještě?
Z|Ja, gern, noch ein bisschen Soße, bitte.|Ano, rád, ještě trochu omáčky, prosím.
H|Und zum Nachtisch gibt es Apfelstrudel.|A jako dezert je jablečný štrúdl.
Z|Danke, aber ich bin wirklich satt. Vielleicht später ein kleines Stück.|Děkuju, ale už jsem opravdu sytý. Možná později malý kousek.
H|Kein Problem. Trinkst du einen Kaffee mit?|Žádný problém. Dáš si se mnou kávu?
Z|Sehr gern!|Velmi rád!`,
phrases:`Vielen Dank für die Einladung!|Moc děkuju za pozvání!
Komm rein.|Pojď dál.
Das wäre nicht nötig gewesen.|To jsi nemusel/a.
Es riecht gut.|Voní to.
Das schmeckt ausgezeichnet!|To je vynikající!
Möchtest du noch etwas?|Dáš si ještě?
Ich bin satt.|Jsem sytý/á.
zum Nachtisch|jako dezert`,
tip:'Když jdeš na návštěvu, vezmi malý dárek: květiny, víno nebo čokoládu. Přijď přesně, ani dřív, ani o hodně později.',
exercises:[
 C('„Jsem sytý.“',['Ich bin satt.','Ich habe satt.','Ich bin voll.'],'„Ich bin voll“ je hovorově „jsem opilý“!'),
 C('„Dáš si ještě?“',['Möchtest du noch etwas?','Willst du noch was haben?','Möchtest du mehr nicht?']),
 C('Pochvala jídla:',['Das schmeckt ausgezeichnet!','Das riecht schlecht!','Das ist satt!']),
 I('Vielen Dank für die ___! (pozvání)','Einladung'),
 O('Zum Nachtisch gibt es Apfelstrudel.'),
 M([['Rotkohl','červené zelí'],['Soße','omáčka'],['Knödel','knedlík'],['Braten','pečeně']])
]});
