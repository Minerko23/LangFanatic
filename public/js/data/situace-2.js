/* Další situace ze života – A1 a A2 */
S({ level:'A1', id:'pekarna', icon:'bag', title:'V pekárně', summary:'Rohlíky, chleba a kousek koláče s sebou.',
roles:{V:'Prodavač',Z:'Ty'},
dialog:`V|Hallo, was bekommen Sie?|Dobrý den, co si dáte?
Z|Ich hätte gern vier Brötchen, bitte.|Dal bych si čtyři housky, prosím.
V|Normale oder Vollkornbrötchen?|Obyčejné, nebo celozrnné?
Z|Zwei normale und zwei Vollkorn, bitte.|Dvě obyčejné a dvě celozrnné, prosím.
V|Gern. Noch etwas?|Rádo se stalo. Ještě něco?
Z|Ja, ein Stück Apfelkuchen. Ist der frisch?|Ano, kousek jablečného koláče. Je čerstvý?
V|Ja, von heute Morgen.|Ano, z dnešního rána.
Z|Super. Und ein halbes Brot, bitte.|Super. A půlku chleba, prosím.
V|Geschnitten?|Nakrájet?
Z|Ja, bitte.|Ano, prosím.
V|Das macht 7,20 Euro.|Dělá to 7,20 eura.
Z|Hier, bitte. Stimmt so.|Tady, prosím. To je dobré.`,
phrases:`Was bekommen Sie?|Co si dáte?
Ich hätte gern …|Dal(a) bych si …
ein Stück Kuchen|kousek koláče
ein halbes Brot|půlka chleba
Ist das frisch?|Je to čerstvé?
geschnitten|nakrájený
Noch etwas?|Ještě něco?
Das ist alles.|To je všechno.
Stimmt so.|To je dobré (zbytek si nechte).
eine Tüte|sáček, taška`,
tip:'V Německu se housce říká „Brötchen“, v Bavorsku „Semmel“ a v Berlíně „Schrippe“. Všechny znamenají totéž.',
exercises:[
 C('Chceš chleba nakrájený. Prodavač se ptá „Geschnitten?“. Odpovíš:',['Ja, bitte.','Nein, ganz.','Ja, geschnitten Brot.']),
 C('Jak řekneš „kousek koláče“?',['ein Stück Kuchen','ein Teil Kuchen','eine Stück Kuchen']),
 C('Co znamená „Noch etwas?“',['Ještě něco?','Ještě jednou?','Ještě chvíli?']),
 I('Ich ___ gern zwei Brötchen. (dal bych si)','hätte','Zdvořilá prosba: Ich hätte gern …'),
 O('Ich hätte gern ein halbes Brot.'),
 M([['Brötchen','houska'],['Vollkorn','celozrnný'],['frisch','čerstvý'],['Tüte','sáček']])
]});

S({ level:'A1', id:'seznameni', icon:'users', title:'Seznámení na party', summary:'Představit se, říct odkud jsi a co děláš.',
roles:{L:'Lena',Z:'Ty'},
dialog:`L|Hallo! Ich bin Lena. Und wer bist du?|Ahoj! Já jsem Lena. A kdo jsi ty?
Z|Hallo Lena, ich heiße Tomáš.|Ahoj Leno, jmenuji se Tomáš.
L|Woher kommst du, Tomáš?|Odkud jsi, Tomáši?
Z|Ich komme aus Tschechien, aus Brünn.|Jsem z Česka, z Brna.
L|Cool! Und was machst du hier in Wien?|Super! A co děláš tady ve Vídni?
Z|Ich studiere Informatik. Und du?|Studuju informatiku. A ty?
L|Ich arbeite als Grafikerin.|Pracuju jako grafička.
Z|Woher kennst du Max?|Odkud znáš Maxe?
L|Wir waren zusammen in der Schule.|Byli jsme spolu ve škole.
Z|Ah, schön. Möchtest du etwas trinken?|Aha, hezké. Dáš si něco k pití?
L|Gern, eine Cola, bitte.|Ráda, colu, prosím.`,
phrases:`Ich bin … / Ich heiße …|Jsem … / Jmenuji se …
Wer bist du?|Kdo jsi?
Woher kommst du?|Odkud jsi?
Ich komme aus …|Jsem z …
Was machst du?|Co děláš?
Ich studiere …|Studuju …
Ich arbeite als …|Pracuju jako …
Woher kennst du …?|Odkud znáš …?
Möchtest du etwas trinken?|Dáš si něco k pití?
Freut mich!|Těší mě!`,
tip:'Mezi mladými lidmi a na party si v Německu hned tykají (du). Vykání (Sie) používej u starších a neznámých lidí.',
exercises:[
 C('Jak se zeptáš „Odkud jsi?“',['Woher kommst du?','Wo kommst du?','Wohin kommst du?']),
 C('Doplň: Ich komme ___ Tschechien.',['aus','von','in']),
 C('Pracuješ jako učitel. Řekneš:',['Ich arbeite als Lehrer.','Ich arbeite wie Lehrer.','Ich bin arbeiten Lehrer.']),
 I('Ich ___ Tomáš. (jmenuji se)','heiße'),
 O('Woher kennst du Max?'),
 M([['Wer bist du?','Kdo jsi?'],['Freut mich!','Těší mě!'],['Was machst du?','Co děláš?'],['zusammen','spolu']])
]});

S({ level:'A1', id:'autobus', icon:'train', title:'Jízdenka na autobus', summary:'Koupit jízdenku a zeptat se, kde vystoupit.',
roles:{F:'Řidič',Z:'Ty'},
dialog:`Z|Guten Tag! Fährt dieser Bus zum Bahnhof?|Dobrý den! Jede tenhle autobus na nádraží?
F|Ja, der fährt zum Hauptbahnhof.|Ano, jede na hlavní nádraží.
Z|Eine Fahrkarte, bitte. Was kostet das?|Jednu jízdenku, prosím. Kolik to stojí?
F|Einzelfahrt 3 Euro, Tageskarte 8 Euro.|Jedna jízda 3 eura, celodenní 8 eur.
Z|Eine Einzelfahrt, bitte.|Jednu jízdu, prosím.
F|Bitte schön. Sie müssen nicht entwerten.|Tady máte. Nemusíte ji označovat.
Z|Wie viele Haltestellen sind es?|Kolik je to zastávek?
F|Sechs Haltestellen. Ich sage Bescheid.|Šest zastávek. Dám vám vědět.
Z|Danke, sehr nett!|Děkuji, to je moc milé!
F|Nächste Haltestelle: Hauptbahnhof.|Příští zastávka: hlavní nádraží.
Z|Danke, auf Wiedersehen!|Děkuji, na shledanou!`,
phrases:`Fährt dieser Bus zum …?|Jede tento autobus do/na …?
Eine Fahrkarte, bitte.|Jednu jízdenku, prosím.
die Einzelfahrt|jízdenka na jednu jízdu
die Tageskarte|celodenní jízdenka
entwerten|označit (jízdenku)
Wie viele Haltestellen?|Kolik zastávek?
Wo muss ich aussteigen?|Kde musím vystoupit?
die nächste Haltestelle|příští zastávka
umsteigen|přestoupit`,
tip:'V mnoha městech musíš jízdenku z automatu „entwerten“, tedy označit. Jízda bez platné jízdenky (Schwarzfahren) stojí obvykle 60 eur.',
exercises:[
 C('Chceš vědět, jestli autobus jede na nádraží:',['Fährt dieser Bus zum Bahnhof?','Fährt dieser Bus in Bahnhof?','Geht der Bus Bahnhof?']),
 C('Co je „Tageskarte“?',['celodenní jízdenka','jízdenka na jednu cestu','měsíční jízdenka']),
 C('Jak se zeptáš, kde máš vystoupit?',['Wo muss ich aussteigen?','Wo muss ich einsteigen?','Wo muss ich umsteigen?']),
 I('Wie viele ___ sind es? (zastávek)','Haltestellen'),
 O('Eine Fahrkarte zum Bahnhof, bitte.'),
 M([['einsteigen','nastoupit'],['aussteigen','vystoupit'],['umsteigen','přestoupit'],['entwerten','označit']])
]});

S({ level:'A1', id:'trh', icon:'leaf', title:'Na trhu', summary:'Ovoce a zelenina na kila, ochutnávka a placení.',
roles:{H:'Prodavačka',Z:'Ty'},
dialog:`H|Guten Morgen! Frische Erdbeeren, heute im Angebot!|Dobré ráno! Čerstvé jahody, dnes v akci!
Z|Guten Morgen! Was kosten die Erdbeeren?|Dobré ráno! Kolik stojí jahody?
H|Die Schale kostet 3 Euro.|Miska stojí 3 eura.
Z|Kann ich eine probieren?|Můžu jednu ochutnat?
H|Natürlich, bitte schön.|Samozřejmě, tady máte.
Z|Lecker! Dann eine Schale, bitte. Und ein Kilo Tomaten.|Výborné! Tak jednu misku, prosím. A kilo rajčat.
H|Sonst noch etwas?|Ještě něco?
Z|Ja, drei Zucchini und ein Bund Petersilie.|Ano, tři cukety a svazek petržele.
H|Zusammen 8,50 Euro.|Dohromady 8,50 eura.
Z|Haben Sie eine Tüte?|Máte tašku?
H|Ja, die kostet 20 Cent.|Ano, ta stojí 20 centů.`,
phrases:`Was kosten …?|Kolik stojí …?
ein Kilo / ein Pfund|kilo / půl kila
eine Schale|miska
ein Bund|svazek
Kann ich probieren?|Můžu ochutnat?
im Angebot|v akci
zusammen|dohromady
reif|zralý
Bio|bio`,
tip:'Na trhu je normální zeptat se „Kann ich probieren?“. Prodejci rádi nechají ochutnat.',
exercises:[
 C('Chceš ochutnat:',['Kann ich probieren?','Kann ich versuchen essen?','Darf ich kosten machen?']),
 C('„ein Pfund“ znamená:',['půl kila','libra peněz','jedno kilo']),
 C('Jak se zeptáš na cenu rajčat?',['Was kosten die Tomaten?','Was kostet die Tomaten?','Wie viel kosten Tomaten machen?']),
 I('ein ___ Petersilie (svazek)','Bund'),
 O('Ein Kilo Tomaten, bitte.'),
 M([['Erdbeere','jahoda'],['reif','zralý'],['Schale','miska'],['zusammen','dohromady']])
]});

S({ level:'A1', id:'imbiss', icon:'utensils', title:'V bistru (Imbiss)', summary:'Kebab, párek nebo hranolky rychle s sebou.',
roles:{V:'Prodavač',Z:'Ty'},
dialog:`V|Hallo! Was darf's sein?|Ahoj! Co to bude?
Z|Einen Döner, bitte.|Jeden kebab, prosím.
V|Mit allem?|Se vším?
Z|Ohne Zwiebeln, bitte. Und nicht so scharf.|Bez cibule, prosím. A ne moc pálivý.
V|Okay. Welche Soße? Knoblauch oder Kräuter?|Dobře. Jakou omáčku? Česnekovou, nebo bylinkovou?
Z|Kräuter, bitte.|Bylinkovou, prosím.
V|Zum Mitnehmen?|S sebou?
Z|Nein, zum Hieressen. Und eine Cola dazu.|Ne, tady. A k tomu colu.
V|Sechs Euro fünfzig, bitte.|Šest eur padesát, prosím.
Z|Kann ich mit Karte zahlen?|Můžu platit kartou?
V|Ja, kein Problem.|Ano, žádný problém.`,
phrases:`Was darf's sein?|Co to bude?
mit allem|se vším
ohne Zwiebeln|bez cibule
nicht so scharf|ne moc pálivé
die Currywurst|párek s kari omáčkou
Pommes rot-weiß|hranolky s kečupem a majonézou
dazu|k tomu
zum Mitnehmen|s sebou
zum Hieressen|na místě`,
tip:'„Pommes rot-weiß“ jsou hranolky s kečupem (rot) a majonézou (weiß). Typické berlínské jídlo je Currywurst.',
exercises:[
 C('Nechceš cibuli:',['Ohne Zwiebeln, bitte.','Mit keine Zwiebeln, bitte.','Nicht Zwiebeln, bitte.']),
 C('„Pommes rot-weiß“ jsou hranolky s…',['kečupem a majonézou','tatarkou a hořčicí','sýrem a šunkou']),
 C('Chceš jídlo s sebou:',['Zum Mitnehmen, bitte.','Zum Hieressen, bitte.','Mitnehmen ich, bitte.']),
 I('Einen Döner und eine Cola ___. (k tomu)','dazu'),
 O('Einen Döner ohne Zwiebeln, bitte.'),
 M([['scharf','pálivý'],['Soße','omáčka'],['Knoblauch','česnek'],['mit allem','se vším']])
]});

S({ level:'A1', id:'schuzka', icon:'calendar', title:'Domluvit si schůzku', summary:'Kdy a kde se sejdeme? Den, čas a místo.',
roles:{J:'Jonas',Z:'Ty'},
dialog:`J|Hast du am Samstag Zeit?|Máš v sobotu čas?
Z|Am Samstag Vormittag nicht. Aber am Nachmittag ja.|V sobotu dopoledne ne. Ale odpoledne ano.
J|Wollen wir ins Kino gehen?|Půjdeme do kina?
Z|Gute Idee! Welcher Film?|Dobrý nápad! Jaký film?
J|Eine Komödie. Sie beginnt um 17 Uhr.|Komedie. Začíná v 17 hodin.
Z|Super. Wann treffen wir uns?|Super. Kdy se sejdeme?
J|Um halb fünf vor dem Kino?|V půl páté před kinem?
Z|Okay. Und danach essen wir eine Pizza?|Dobře. A potom si dáme pizzu?
J|Ja, gern! Bis Samstag!|Jo, rád! Tak v sobotu!
Z|Bis dann! Tschüss!|Zatím! Ahoj!`,
phrases:`Hast du Zeit?|Máš čas?
am Samstag|v sobotu
am Nachmittag|odpoledne
Wollen wir … gehen?|Půjdeme …?
Gute Idee!|Dobrý nápad!
Wann treffen wir uns?|Kdy se sejdeme?
um halb fünf|v půl páté
vor dem Kino|před kinem
Leider kann ich nicht.|Bohužel nemůžu.
Bis Samstag!|Tak v sobotu!`,
tip:'Pozor na „halb“: halb fünf je půl páté (4:30), ne půl pátá. Němci počítají půlhodinu k další hodině stejně jako my.',
exercises:[
 C('„um halb fünf“ znamená:',['ve 4:30','v 5:30','v 5:00']),
 C('Doplň: ___ Samstag habe ich Zeit.',['Am','Im','Um']),
 C('Jak odmítneš?',['Leider kann ich nicht.','Leider ich kann nicht.','Ich nicht kann leider.']),
 I('Wann ___ wir uns? (sejdeme se)','treffen'),
 O('Wollen wir ins Kino gehen?'),
 M([['am Vormittag','dopoledne'],['am Nachmittag','odpoledne'],['danach','potom'],['Bis dann!','Zatím!']])
]});

S({ level:'A2', id:'hotel-stiznost', icon:'bed', title:'Problém v hotelovém pokoji', summary:'Nefunguje topení, je hluk a chceš jiný pokoj.',
roles:{R:'Recepční',Z:'Ty'},
dialog:`Z|Entschuldigung, ich habe ein Problem mit meinem Zimmer.|Promiňte, mám problém s pokojem.
R|Das tut mir leid. Was ist denn los?|To mě mrzí. Co se děje?
Z|Die Heizung funktioniert nicht. Es ist sehr kalt.|Nefunguje topení. Je tam velká zima.
R|Oh, ich schicke sofort den Techniker.|Ach, hned pošlu technika.
Z|Außerdem ist es sehr laut. Das Zimmer liegt direkt an der Straße.|Navíc je tam velký hluk. Pokoj je přímo u silnice.
R|Möchten Sie ein anderes Zimmer?|Chcete jiný pokoj?
Z|Ja, wenn das möglich ist. Am liebsten ein ruhiges Zimmer.|Ano, pokud je to možné. Nejradši tichý pokoj.
R|Ich habe noch ein Zimmer zum Innenhof. Im dritten Stock.|Mám ještě pokoj do dvora. Ve třetím patře.
Z|Perfekt. Und gibt es dort WLAN?|Perfektní. A je tam wifi?
R|Natürlich. Hier ist Ihr neuer Schlüssel. Entschuldigen Sie bitte.|Samozřejmě. Tady je váš nový klíč. Omlouváme se.
Z|Kein Problem, vielen Dank!|To nic, mnohokrát děkuji!`,
phrases:`Ich habe ein Problem mit …|Mám problém s …
… funktioniert nicht.|… nefunguje.
Es ist zu laut / zu kalt.|Je příliš hlučno / zima.
ein anderes Zimmer|jiný pokoj
ein ruhiges Zimmer|tichý pokoj
zum Innenhof|do dvora
Könnten Sie bitte …?|Mohl(a) byste prosím …?
Das Handtuch fehlt.|Chybí ručník.
Die Dusche ist kaputt.|Sprcha je rozbitá.
Wann ist das Frühstück?|Kdy je snídaně?`,
tip:'Stížnost začni zdvořile („Entschuldigung, ich habe ein Problem…“). S „Könnten Sie bitte…“ dosáhneš víc než s „Ich will…“.',
exercises:[
 C('Nefunguje topení:',['Die Heizung funktioniert nicht.','Die Heizung ist nicht funktioniert.','Die Heizung geht kaputt nicht.']),
 C('Chceš tichý pokoj:',['ein ruhiges Zimmer','ein ruhig Zimmer','ein ruhiger Zimmer']),
 C('„zum Innenhof“ znamená:',['do dvora','do ulice','u bazénu']),
 I('___ Sie bitte den Techniker schicken? (mohl byste)','Könnten'),
 O('Ich habe ein Problem mit meinem Zimmer.'),
 M([['Heizung','topení'],['Schlüssel','klíč'],['laut','hlučný'],['Handtuch','ručník']])
]});

S({ level:'A2', id:'rezervace-stolu', icon:'phone', title:'Rezervace stolu po telefonu', summary:'Zavolat do restaurace a zarezervovat stůl.',
roles:{K:'Restaurace',Z:'Ty'},
dialog:`K|Restaurant Lindenhof, guten Tag!|Restaurace Lindenhof, dobrý den!
Z|Guten Tag, ich möchte einen Tisch reservieren.|Dobrý den, chtěl bych zarezervovat stůl.
K|Gern. Für wann?|Rád. Na kdy?
Z|Für Freitag, den 12., um 19 Uhr.|Na pátek dvanáctého v 19 hodin.
K|Für wie viele Personen?|Pro kolik osob?
Z|Für vier Personen. Haben Sie einen Tisch auf der Terrasse?|Pro čtyři osoby. Máte stůl na terase?
K|Auf der Terrasse ist leider alles voll. Drinnen am Fenster geht.|Na terase je bohužel plno. Uvnitř u okna to jde.
Z|Gut, dann drinnen. Haben Sie auch vegetarische Gerichte?|Dobře, tak uvnitř. Máte i vegetariánská jídla?
K|Ja, mehrere. Auf welchen Namen?|Ano, několik. Na jaké jméno?
Z|Auf den Namen Horák. H-O-R-A-K.|Na jméno Horák. H-O-R-A-K.
K|Danke, Herr Horák. Bis Freitag!|Děkuji, pane Horáku. Na shledanou v pátek!`,
phrases:`Ich möchte einen Tisch reservieren.|Chtěl(a) bych zarezervovat stůl.
Für wann?|Na kdy?
Für wie viele Personen?|Pro kolik osob?
auf der Terrasse|na terase
drinnen / draußen|uvnitř / venku
Auf welchen Namen?|Na jaké jméno?
Auf den Namen …|Na jméno …
Ist noch etwas frei?|Je ještě něco volného?
Ich möchte die Reservierung absagen.|Chci zrušit rezervaci.`,
tip:'Jméno po telefonu hláskuj. Pro jistotu se nauč německou abecedu: A (á), E (é), I (í), J (jot), V (fau), W (vé), Y (ypsilon), Z (cet).',
exercises:[
 C('Chceš stůl pro čtyři:',['Für vier Personen.','Mit vier Personen.','In vier Personen.']),
 C('„Auf welchen Namen?“ znamená:',['Na jaké jméno?','Jak se jmenujete?','Na kterou adresu?']),
 C('Chceš sedět venku:',['draußen','drinnen','unten']),
 I('Ich möchte einen Tisch ___. (zarezervovat)','reservieren'),
 O('Ich möchte die Reservierung absagen.'),
 M([['drinnen','uvnitř'],['draußen','venku'],['absagen','zrušit'],['voll','plno']])
]});

S({ level:'A2', id:'kadernik', icon:'sparkle', title:'U kadeřníka', summary:'Objednat se a vysvětlit, jak tě má ostříhat.',
roles:{F:'Kadeřnice',Z:'Ty'},
dialog:`F|Hallo! Haben Sie einen Termin?|Dobrý den! Máte objednáno?
Z|Ja, um 15 Uhr bei Frau Klein.|Ano, v 15 hodin u paní Kleinové.
F|Das bin ich. Was möchten Sie machen lassen?|To jsem já. Co si přejete?
Z|Schneiden, bitte. Nur die Spitzen.|Ostříhat, prosím. Jen konečky.
F|Wie viel soll ab?|Kolik mám ubrat?
Z|Ungefähr zwei Zentimeter. Nicht zu kurz, bitte.|Asi dva centimetry. Ne moc nakrátko, prosím.
F|Möchten Sie auch waschen und föhnen?|Chcete i umýt a vyfoukat?
Z|Ja, gern.|Ano, ráda.
F|So, gefällt es Ihnen?|Tak, líbí se vám to?
Z|Ja, sehr schön! Was macht das?|Ano, moc hezké! Kolik to dělá?
F|35 Euro, bitte.|35 eur, prosím.`,
phrases:`Haben Sie einen Termin?|Máte objednáno?
schneiden|stříhat
nur die Spitzen|jen konečky
Nicht zu kurz, bitte.|Ne moc nakrátko, prosím.
waschen und föhnen|umýt a vyfoukat
färben|barvit
der Pony|ofina
Gefällt es Ihnen?|Líbí se vám to?
Was macht das?|Kolik to dělá?`,
tip:'„Ich lasse mir die Haare schneiden“ znamená „nechám se ostříhat“. Sloveso „lassen“ používáš, když něco dělá někdo jiný za tebe.',
exercises:[
 C('Chceš jen konečky:',['Nur die Spitzen, bitte.','Nur die Ende, bitte.','Nur kurz Spitze.']),
 C('„föhnen“ znamená:',['vyfoukat (fénem)','obarvit','umýt']),
 C('Nechávám se ostříhat:',['Ich lasse mir die Haare schneiden.','Ich schneide mir lassen die Haare.','Ich lasse schneiden mich Haare.']),
 I('Nicht zu ___, bitte. (krátké)','kurz'),
 O('Ich habe einen Termin um 15 Uhr.'),
 M([['schneiden','stříhat'],['färben','barvit'],['Pony','ofina'],['Spitzen','konečky']])
]});

S({ level:'A2', id:'kino', icon:'play', title:'V kině', summary:'Koupit lístky, vybrat místa a popcorn.',
roles:{K:'Pokladní',Z:'Ty'},
dialog:`Z|Zwei Karten für den Film um 20 Uhr, bitte.|Dva lístky na film ve 20 hodin, prosím.
K|Für „Der lange Weg“? Im Original oder auf Deutsch?|Na „Dlouhou cestu“? V originále, nebo německy?
Z|Auf Deutsch, bitte. Gibt es Untertitel?|Německy, prosím. Jsou tam titulky?
K|Nein, die deutsche Version hat keine Untertitel.|Ne, německá verze titulky nemá.
Z|Okay. Wo sind noch Plätze frei?|Dobře. Kde jsou ještě volná místa?
K|In Reihe 8 oder ganz vorne.|V řadě 8, nebo úplně vepředu.
Z|Reihe 8, bitte. In der Mitte.|Řadu 8, prosím. Uprostřed.
K|Gibt es eine Ermäßigung? Sind Sie Studenten?|Máte nárok na slevu? Jste studenti?
Z|Ja, hier sind unsere Studentenausweise.|Ano, tady jsou naše studentské průkazy.
K|Dann 18 Euro zusammen.|Tak dohromady 18 eur.
Z|Und einen großen Popcorn, bitte.|A jeden velký popcorn, prosím.`,
phrases:`zwei Karten für …|dva lístky na …
im Original|v originále
mit Untertiteln|s titulky
Wo sind noch Plätze frei?|Kde jsou ještě volná místa?
die Reihe|řada
in der Mitte|uprostřed
ganz vorne / hinten|úplně vepředu / vzadu
die Ermäßigung|sleva
der Studentenausweis|studentský průkaz
ausverkauft|vyprodáno`,
tip:'Filmy v Německu jsou většinou dabované. Originál hledej pod zkratkou „OV“ (Originalversion) nebo „OmU“ (originál s německými titulky).',
exercises:[
 C('„OmU“ znamená:',['originál s titulky','jen německý dabing','film pro děti']),
 C('Chceš sedět uprostřed:',['In der Mitte, bitte.','Im Mitte, bitte.','An die Mitte, bitte.']),
 C('Lístky už nejsou:',['ausverkauft','verkauft aus','alles weg verkauft']),
 I('Gibt es eine ___ für Studenten? (sleva)','Ermäßigung'),
 O('Zwei Karten für den Film um 20 Uhr, bitte.'),
 M([['Reihe','řada'],['vorne','vepředu'],['hinten','vzadu'],['Untertitel','titulky']])
]});

S({ level:'A2', id:'letiste', icon:'plane', title:'Na letišti', summary:'Check-in, zavazadla, bezpečnostní kontrola a gate.',
roles:{M:'Přepážka',Z:'Ty'},
dialog:`M|Guten Morgen! Ihren Pass, bitte.|Dobré ráno! Váš pas, prosím.
Z|Hier, bitte. Ich fliege nach Lissabon.|Tady, prosím. Letím do Lisabonu.
M|Haben Sie Gepäck aufzugeben?|Máte zavazadlo k odbavení?
Z|Ja, einen Koffer. Und ein Handgepäck.|Ano, jeden kufr. A příruční zavazadlo.
M|Stellen Sie den Koffer bitte auf das Band. 21 Kilo, das ist in Ordnung.|Položte prosím kufr na pás. 21 kilo, to je v pořádku.
Z|Kann ich einen Fensterplatz haben?|Můžu mít místo u okna?
M|Ja, Platz 14A. Hier ist Ihre Bordkarte.|Ano, místo 14A. Tady je vaše palubní vstupenka.
Z|Von welchem Gate fliegen wir ab?|Ze kterého gatu odlétáme?
M|Von Gate B12. Das Boarding beginnt um 9:20.|Z gatu B12. Nástup začíná v 9:20.
Z|Hat der Flug Verspätung?|Má let zpoždění?
M|Nein, alles pünktlich. Guten Flug!|Ne, všechno je včas. Šťastný let!`,
phrases:`Gepäck aufgeben|odbavit zavazadlo
das Handgepäck|příruční zavazadlo
das Band|pás
der Fensterplatz / Gangplatz|místo u okna / u uličky
die Bordkarte|palubní vstupenka
das Boarding|nástup do letadla
die Sicherheitskontrolle|bezpečnostní kontrola
Flüssigkeiten|tekutiny
Verspätung haben|mít zpoždění
Guten Flug!|Šťastný let!`,
tip:'Na bezpečnostní kontrole uslyšíš: „Bitte legen Sie Flüssigkeiten und Laptop in die Schale.“ To znamená tekutiny a notebook do přepravky.',
exercises:[
 C('Chceš sedět u uličky:',['Gangplatz','Fensterplatz','Mittelplatz']),
 C('„Bordkarte“ je:',['palubní vstupenka','mapa letiště','zavazadlový lístek']),
 C('Má let zpoždění?',['Hat der Flug Verspätung?','Ist der Flug verspätet haben?','Hat der Flug Pause?']),
 I('Haben Sie Gepäck ___? (odbavit)','aufzugeben'),
 O('Kann ich einen Fensterplatz haben?'),
 M([['Pass','pas'],['Koffer','kufr'],['pünktlich','včas'],['abfliegen','odlétat']])
]});

S({ level:'A2', id:'elektro', icon:'phone', title:'Nový telefon v obchodě', summary:'Vybrat mobil, zeptat se na baterii a záruku.',
roles:{V:'Prodavač',Z:'Ty'},
dialog:`V|Kann ich Ihnen helfen?|Můžu vám pomoct?
Z|Ja, ich suche ein neues Handy. Nicht zu teuer.|Ano, hledám nový mobil. Ne moc drahý.
V|Wie viel möchten Sie ausgeben?|Kolik chcete utratit?
Z|Maximal 300 Euro.|Maximálně 300 eur.
V|Dann empfehle ich dieses Modell. Es hat eine sehr gute Kamera.|Pak doporučuji tento model. Má velmi dobrý fotoaparát.
Z|Wie lange hält der Akku?|Jak dlouho vydrží baterie?
V|Ungefähr zwei Tage.|Zhruba dva dny.
Z|Und wie viel Speicher hat es?|A kolik má paměti?
V|128 Gigabyte. Es gibt auch eine Version mit 256.|128 gigabajtů. Je i verze s 256.
Z|Gibt es Garantie?|Je na to záruka?
V|Ja, zwei Jahre.|Ano, dva roky.
Z|Gut, ich nehme es. Haben Sie auch eine Hülle?|Dobře, beru si ho. Máte i obal?`,
phrases:`Kann ich Ihnen helfen?|Můžu vám pomoct?
Ich suche …|Hledám …
Wie viel möchten Sie ausgeben?|Kolik chcete utratit?
Ich empfehle …|Doporučuji …
Wie lange hält der Akku?|Jak dlouho vydrží baterie?
der Speicher|paměť
die Garantie|záruka
die Hülle|obal
das Ladekabel|nabíjecí kabel
Ich nehme es.|Beru si ho.`,
tip:'„Ich schaue nur, danke.“ (Jen se dívám, děkuji.) je ideální odpověď, když nechceš, aby ti prodavač pomáhal.',
exercises:[
 C('Jen se díváš:',['Ich schaue nur, danke.','Ich sehe nur an, danke.','Ich gucke nicht, danke.']),
 C('Jak dlouho vydrží baterie?',['Wie lange hält der Akku?','Wie lange ist der Akku?','Wie viel hält der Akku?']),
 C('„die Hülle“ je:',['obal','nabíječka','displej']),
 I('Gibt es ___? (záruka)','Garantie'),
 O('Ich suche ein neues Handy.'),
 M([['Speicher','paměť'],['Akku','baterie'],['Ladekabel','nabíjecí kabel'],['empfehlen','doporučit']])
]});
