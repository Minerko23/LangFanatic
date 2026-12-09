/* Další situace ze života – B1 a B2 */
S({ level:'B1', id:'banka-ucet', icon:'wallet', title:'Založení bankovního účtu', summary:'Doklady, poplatky, karta a online bankovnictví.',
roles:{B:'Bankéřka',Z:'Ty'},
dialog:`B|Guten Tag! Wie kann ich Ihnen helfen?|Dobrý den! Jak vám mohu pomoct?
Z|Ich bin neu in Deutschland und möchte ein Girokonto eröffnen.|Jsem v Německu nový a chtěl bych si založit běžný účet.
B|Sehr gern. Haben Sie Ihren Reisepass und eine Meldebescheinigung dabei?|Moc rádi. Máte s sebou pas a potvrzení o pobytu?
Z|Ja, hier bitte. Fallen für das Konto Gebühren an?|Ano, tady. Jsou s účtem spojené poplatky?
B|Das Konto kostet 4,90 Euro im Monat. Wenn monatlich mindestens 700 Euro eingehen, ist es kostenlos.|Účet stojí 4,90 eura měsíčně. Když měsíčně přijde aspoň 700 eur, je zdarma.
Z|Mein Gehalt wird ab nächstem Monat überwiesen, das passt also.|Výplata mi bude chodit od příštího měsíce, takže to sedí.
B|Wunderbar. Sie bekommen eine Debitkarte. Die PIN kommt getrennt per Post.|Výborně. Dostanete debetní kartu. PIN přijde zvlášť poštou.
Z|Kann ich auch mit dem Handy bezahlen?|Můžu platit i mobilem?
B|Ja, sobald die Karte da ist, können Sie sie in Ihr Handy einbinden.|Ano, jakmile kartu dostanete, můžete si ji přidat do mobilu.
Z|Und wie funktioniert das Onlinebanking?|A jak funguje internetové bankovnictví?
B|Sie laden unsere App herunter und bestätigen Überweisungen mit einem Code.|Stáhnete si naši aplikaci a převody potvrzujete kódem.
Z|Alles klar. Wo muss ich unterschreiben?|Jasně. Kde mám podepsat?
B|Hier und hier. Herzlich willkommen bei unserer Bank!|Tady a tady. Vítejte v naší bance!`,
phrases:`ein Girokonto eröffnen|založit běžný účet
die Meldebescheinigung|potvrzení o přihlášení k pobytu
Fallen Gebühren an?|Jsou s tím poplatky?
kostenlos|zdarma
die Debitkarte|debetní karta
getrennt per Post|zvlášť poštou
das Onlinebanking|internetové bankovnictví
eine Überweisung bestätigen|potvrdit převod`,
tip:'V Německu se k účtu skoro vždy chce „Meldebescheinigung“, tedy potvrzení, že jsi přihlášený k pobytu na Bürgeramtu. Zařiď si ho hned po přistěhování.',
exercises:[
 C('„založit účet“',['ein Konto eröffnen','ein Konto öffnen machen','ein Konto gründen']),
 C('„Jsou s tím poplatky?“',['Fallen Gebühren an?','Kommen Gebühren?','Gibt es Gebührung?']),
 C('PIN přijde:',['getrennt per Post','mit der Karte zusammen','per SMS sofort']),
 I('Mein Gehalt wird jeden Monat ___. (převeden)','überwiesen'),
 O('Ich möchte ein Girokonto eröffnen.'),
 M([['Gebühr','poplatek'],['unterschreiben','podepsat'],['Gehalt','plat'],['Überweisung','převod']])
]});

S({ level:'B1', id:'servis-auta', icon:'car', title:'V autoservisu', summary:'Popsat závadu, cena opravy a kdy bude auto hotové.',
roles:{M:'Mechanik',Z:'Ty'},
dialog:`Z|Guten Morgen! Mit meinem Auto stimmt etwas nicht.|Dobré ráno! S mým autem něco není v pořádku.
M|Was ist denn das Problem?|A v čem je problém?
Z|Beim Bremsen quietscht es laut, und die Kontrollleuchte für den Motor leuchtet.|Při brzdění to hlasitě skřípe a svítí kontrolka motoru.
M|Seit wann ist das so?|Odkdy to tak je?
Z|Seit ungefähr einer Woche.|Asi týden.
M|Wahrscheinlich sind die Bremsbeläge abgefahren. Wegen der Leuchte müssen wir den Fehlerspeicher auslesen.|Pravděpodobně jsou sjeté brzdové destičky. Kvůli kontrolce musíme vyčíst chybovou paměť.
Z|Was wird das ungefähr kosten?|Kolik to bude zhruba stát?
M|Neue Bremsbeläge vorne kosten etwa 180 Euro mit Einbau. Den Rest kann ich erst nach der Diagnose sagen.|Nové přední destičky stojí asi 180 eur i s montáží. Zbytek můžu říct až po diagnostice.
Z|Können Sie mich anrufen, bevor Sie etwas Teures reparieren?|Můžete mi zavolat, než začnete opravovat něco drahého?
M|Natürlich. Wir machen Ihnen vorher einen Kostenvoranschlag.|Samozřejmě. Předem vám uděláme odhad ceny.
Z|Wann ist das Auto fertig?|Kdy bude auto hotové?
M|Wenn wir die Teile haben, morgen Nachmittag.|Jestli budeme mít díly, zítra odpoledne.
Z|Gibt es einen Ersatzwagen?|Máte náhradní auto?
M|Ja, für 20 Euro am Tag.|Ano, za 20 eur na den.`,
phrases:`Mit dem Auto stimmt etwas nicht.|S autem něco není v pořádku.
es quietscht|skřípe to
die Kontrollleuchte leuchtet|svítí kontrolka
die Bremsbeläge|brzdové destičky
abgefahren|sjetý
der Kostenvoranschlag|odhad ceny
der Ersatzwagen|náhradní auto
mit Einbau|i s montáží`,
tip:'Vždycky si řekni o „Kostenvoranschlag“ a domluv se, že bez tvého souhlasu nic drahého nevymění. Pak tě nepřekvapí účet.',
exercises:[
 C('„svítí kontrolka“',['die Kontrollleuchte leuchtet','das Licht brennt rot','die Lampe ist an']),
 C('„odhad ceny“',['der Kostenvoranschlag','die Kostenrechnung','der Preisvorschlag']),
 C('„Odkdy to tak je?“',['Seit wann ist das so?','Ab wann ist das so?','Von wann ist es so?']),
 I('Wann ist das Auto ___? (hotové)','fertig'),
 O('Können Sie mich vorher anrufen?'),
 M([['Bremse','brzda'],['Motor','motor'],['Teil','díl'],['reparieren','opravit']])
]});

S({ level:'B1', id:'jazykovy-kurz', icon:'cap', title:'Přihláška do jazykového kurzu', summary:'Rozřazovací test, termíny, cena a certifikát.',
roles:{S:'Jazyková škola',Z:'Ty'},
dialog:`Z|Guten Tag, ich interessiere mich für einen Deutschkurs.|Dobrý den, mám zájem o kurz němčiny.
S|Gern! Welches Niveau haben Sie ungefähr?|Rádi! Jakou máte zhruba úroveň?
Z|Ich glaube B1, aber ich bin mir nicht sicher.|Myslím, že B1, ale nejsem si jistý.
S|Dann machen Sie am besten unseren Einstufungstest. Er dauert etwa 45 Minuten.|Pak si nejlépe udělejte náš rozřazovací test. Trvá asi 45 minut.
Z|Gibt es Kurse am Abend? Ich arbeite tagsüber.|Máte kurzy večer? Přes den pracuji.
S|Ja, zweimal pro Woche, dienstags und donnerstags von 18 bis 20:15 Uhr.|Ano, dvakrát týdně, v úterý a ve čtvrtek od 18 do 20:15.
Z|Wie viele Teilnehmer sind in einer Gruppe?|Kolik účastníků je ve skupině?
S|Maximal zwölf. So können alle viel sprechen.|Nejvýš dvanáct. Takže všichni můžou hodně mluvit.
Z|Und was kostet der Kurs?|A kolik kurz stojí?
S|420 Euro für acht Wochen, inklusive Lehrbuch.|420 eur za osm týdnů, včetně učebnice.
Z|Bekomme ich am Ende ein Zertifikat?|Dostanu na konci certifikát?
S|Sie bekommen eine Teilnahmebestätigung. Die offizielle Prüfung, zum Beispiel Goethe-Zertifikat B1, können Sie extra bei uns ablegen.|Dostanete potvrzení o účasti. Oficiální zkoušku, třeba Goethe-Zertifikat B1, u nás můžete složit zvlášť.
Z|Super, dann melde ich mich für den Test an.|Super, tak se přihlásím na test.`,
phrases:`sich interessieren für|zajímat se o
das Niveau|úroveň
der Einstufungstest|rozřazovací test
tagsüber|přes den
der Teilnehmer|účastník
inklusive Lehrbuch|včetně učebnice
die Teilnahmebestätigung|potvrzení o účasti
eine Prüfung ablegen|složit zkoušku`,
tip:'Oficiální zkoušky z němčiny jsou hlavně Goethe-Zertifikat, ÖSD (rakouská) a telc. Uznávají je zaměstnavatelé i univerzity.',
exercises:[
 C('„rozřazovací test“',['der Einstufungstest','der Anfangstest','der Niveautest']),
 C('„přes den“',['tagsüber','tagelang','täglich']),
 C('„složit zkoušku“',['eine Prüfung ablegen','eine Prüfung legen','eine Prüfung stellen']),
 I('Ich ___ mich für einen Deutschkurs. (zajímám se)','interessiere'),
 O('Wie viele Teilnehmer sind in einer Gruppe?'),
 M([['Kurs','kurz'],['Lehrbuch','učebnice'],['Gruppe','skupina'],['Niveau','úroveň']])
]});

S({ level:'B1', id:'lekar-specialista', icon:'cross', title:'Objednání ke specialistovi', summary:'Telefonicky si domluvit termín u ortopeda.',
roles:{P:'Ordinace',Z:'Ty'},
dialog:`P|Praxis Dr. Lang, Sie sprechen mit Frau Kühn.|Ordinace Dr. Langa, u telefonu paní Kühnová.
Z|Guten Tag, mein Name ist Horák. Ich hätte gern einen Termin.|Dobrý den, jmenuji se Horák. Chtěl bych se objednat.
P|Waren Sie schon einmal bei uns?|Byl jste už u nás?
Z|Nein, ich bin neu. Mein Hausarzt hat mir eine Überweisung gegeben.|Ne, jsem nový. Praktický lékař mi dal doporučení.
P|Worum geht es denn?|O co jde?
Z|Ich habe seit Wochen Schmerzen im Knie, besonders beim Treppensteigen.|Už týdny mě bolí koleno, hlavně při chůzi do schodů.
P|Der nächste freie Termin wäre am 14. März um 9:30 Uhr.|Nejbližší volný termín by byl 14. března v 9:30.
Z|Das ist ja erst in fünf Wochen. Gibt es nichts Früheres?|To je až za pět týdnů. Nemáte nic dřív?
P|Ich kann Sie auf die Warteliste setzen. Wenn jemand absagt, rufen wir Sie an.|Můžu vás dát na čekací seznam. Když někdo zruší termín, zavoláme vám.
Z|Ja, bitte. Und den Termin im März nehme ich trotzdem.|Ano, prosím. A ten březnový termín si stejně vezmu.
P|Gut. Bringen Sie bitte Ihre Versichertenkarte und die Überweisung mit.|Dobře. Přineste prosím kartičku pojištěnce a doporučení.
Z|Mache ich. Vielen Dank!|To udělám. Moc děkuju!`,
phrases:`Ich hätte gern einen Termin.|Chtěl/a bych se objednat.
die Überweisung|doporučení (k lékaři)
Worum geht es?|O co jde?
seit Wochen|už týdny
der nächste freie Termin|nejbližší volný termín
die Warteliste|čekací seznam
absagen|zrušit (termín)
die Versichertenkarte|kartička pojištěnce`,
tip:'U specialistů se v Německu čeká často i týdny. Pomáhá dát se na „Warteliste“ nebo hledat termíny online, třeba přes Doctolib.',
exercises:[
 C('„doporučení k lékaři“',['die Überweisung','die Empfehlung','das Rezept'],'Überweisung je i bankovní převod. Význam poznáš z kontextu.'),
 C('„O co jde?“',['Worum geht es?','Was geht es?','Wofür geht das?']),
 C('„Nemáte nic dřív?“',['Gibt es nichts Früheres?','Haben Sie nicht früher?','Ist nichts vorher?']),
 I('Ich habe seit Wochen ___ im Knie. (bolesti)','Schmerzen'),
 O('Ich hätte gern einen Termin beim Orthopäden.'),
 M([['Praxis','ordinace'],['Hausarzt','praktický lékař'],['Knie','koleno'],['absagen','zrušit']])
]});

S({ level:'B1', id:'sdileny-byt', icon:'key', title:'Pohovor do spolubydlení (WG)', summary:'Představit se budoucím spolubydlícím a zeptat se na pravidla.',
roles:{J:'Jonas',Z:'Ty'},
dialog:`J|Hi, komm rein! Ich bin Jonas. Das ist die Küche, hier treffen wir uns meistens.|Ahoj, pojď dál! Jsem Jonas. Tohle je kuchyň, tady se většinou potkáváme.
Z|Hallo, ich bin Klára. Schön habt ihr es hier!|Ahoj, jsem Klára. Máte to tu hezké!
J|Erzähl mal ein bisschen von dir. Was machst du?|Řekni něco o sobě. Co děláš?
Z|Ich studiere Architektur und arbeite nebenbei in einem Café.|Studuju architekturu a při tom pracuju v kavárně.
J|Cool. Bist du eher ruhig oder feierst du gern?|Super. Jsi spíš klidná, nebo ráda pařuješ?
Z|Unter der Woche bin ich ruhig, aber am Wochenende gehe ich gern aus.|Přes týden jsem klidná, ale o víkendu ráda vyrazím ven.
J|Passt. Wir haben einen Putzplan, jede Woche ist jemand anderes dran.|To sedí. Máme rozpis úklidu, každý týden je na řadě někdo jiný.
Z|Das finde ich gut. Wie macht ihr das mit dem Einkaufen?|To je dobře. Jak to děláte s nákupy?
J|Grundsachen wie Klopapier und Spülmittel zahlen wir aus einer WG-Kasse, Essen kauft jeder selbst.|Základní věci jako toaleťák a jar platíme ze společné kasy, jídlo si každý kupuje sám.
Z|Und wie hoch ist die Miete?|A jak vysoký je nájem?
J|420 Euro warm, inklusive Internet.|420 eur včetně energií a internetu.
Z|Klingt fair. Wann entscheidet ihr euch?|To zní férově. Kdy se rozhodnete?
J|Wir haben noch zwei Besichtigungen und melden uns bis Freitag.|Máme ještě dvě prohlídky a ozveme se do pátku.`,
phrases:`die WG (Wohngemeinschaft)|spolubydlení
Erzähl mal von dir.|Řekni něco o sobě.
nebenbei arbeiten|pracovat při tom (vedle studia)
ausgehen|vyrazit ven
der Putzplan|rozpis úklidu
dran sein|být na řadě
die WG-Kasse|společná pokladna
warm (Miete)|včetně energií`,
tip:'Pohovor do WG se jmenuje „WG-Casting“. Spolubydlící si vybírají podle sympatie, tak buď přirozený a zeptej se na pravidla soužití.',
exercises:[
 C('„být na řadě“',['dran sein','daran haben','dran gehen']),
 C('„Warmmiete“ znamená:',['nájem včetně energií','nájem bez energií','záloha na byt']),
 C('„Řekni něco o sobě.“',['Erzähl mal von dir.','Sag mal über dich.','Sprich mal dir.']),
 I('Ich arbeite ___ in einem Café. (vedle studia)','nebenbei'),
 O('Wir melden uns bis Freitag.'),
 M([['Putzplan','rozpis úklidu'],['Miete','nájem'],['Besichtigung','prohlídka'],['Mitbewohner','spolubydlící']])
]});

S({ level:'B1', id:'zpozdeny-let', icon:'plane', title:'Zrušený let', summary:'Na přepážce vyjednat náhradní let, hotel a odškodnění.',
roles:{A:'Přepážka',Z:'Ty'},
dialog:`Z|Entschuldigung, mein Flug nach Prag wurde gerade annulliert. Was soll ich jetzt machen?|Promiňte, můj let do Prahy byl právě zrušen. Co mám teď dělat?
A|Das tut mir leid. Wegen des Sturms fallen heute viele Flüge aus. Darf ich Ihre Bordkarte sehen?|To je mi líto. Kvůli bouři se dnes ruší hodně letů. Můžu vidět váš palubní lístek?
Z|Hier, bitte.|Tady, prosím.
A|Ich kann Sie auf den ersten Flug morgen um 7:05 Uhr umbuchen.|Můžu vás přebookovat na první let zítra v 7:05.
Z|Gibt es keine Verbindung mehr heute Abend, vielleicht mit dem Zug?|Není už dnes večer žádné spojení, třeba vlakem?
A|Ein Zug wäre möglich, aber Sie wären erst gegen Mitternacht da.|Vlak by byl možný, ale byl byste tam až kolem půlnoci.
Z|Dann nehme ich den Flug morgen. Bekomme ich ein Hotelzimmer?|Tak si vezmu let zítra. Dostanu hotelový pokoj?
A|Ja, hier ist ein Hotelgutschein und ein Gutschein für das Abendessen.|Ano, tady je poukaz na hotel a poukaz na večeři.
Z|Und mein Koffer?|A můj kufr?
A|Der wird automatisch auf den neuen Flug umgeleitet.|Ten se automaticky přesměruje na nový let.
Z|Habe ich Anspruch auf eine Entschädigung?|Mám nárok na odškodnění?
A|Bei Unwetter leider nicht, das gilt als außergewöhnlicher Umstand.|Při nepřízni počasí bohužel ne, to se počítá jako mimořádná okolnost.`,
phrases:`der Flug wurde annulliert|let byl zrušen
ausfallen|odpadnout, být zrušen
umbuchen|přebookovat
die Verbindung|spojení
der Gutschein|poukaz
umleiten|přesměrovat
Anspruch haben auf|mít nárok na
außergewöhnliche Umstände|mimořádné okolnosti`,
tip:'Podle pravidel EU máš při zrušení letu nárok na náhradní dopravu a péči (jídlo, hotel). Peněžní odškodnění ale nedostaneš při mimořádných okolnostech, jako je bouře.',
exercises:[
 C('„přebookovat“',['umbuchen','abbuchen','verbuchen']),
 C('„mít nárok na“',['Anspruch haben auf','Recht machen für','Anspruch nehmen an']),
 C('„Kvůli bouři“ (spisovně, 2. pád):',['wegen des Sturms','wegen der Sturm','wegen den Sturm']),
 I('Viele Flüge ___ heute aus. (odpadají)','fallen'),
 O('Habe ich Anspruch auf eine Entschädigung?'),
 M([['Bordkarte','palubní lístek'],['Koffer','kufr'],['Gutschein','poukaz'],['Sturm','bouře']])
]});

S({ level:'B2', id:'vypoved-prace', icon:'briefcase', title:'Výpověď z práce', summary:'Taktně oznámit odchod šéfovi a domluvit předání práce.',
roles:{C:'Šéfová',Z:'Ty'},
dialog:`Z|Haben Sie einen Moment Zeit? Ich müsste etwas Wichtiges mit Ihnen besprechen.|Máte chvilku? Potřeboval bych s vámi probrat něco důležitého.
C|Natürlich, setzen Sie sich. Worum geht es?|Samozřejmě, posaďte se. O co jde?
Z|Ich habe mich entschieden, das Unternehmen zu verlassen. Ich habe ein Angebot aus Wien angenommen.|Rozhodl jsem se z firmy odejít. Přijal jsem nabídku z Vídně.
C|Oh, das kommt überraschend. Darf ich fragen, was den Ausschlag gegeben hat?|Ach, to je překvapení. Smím se zeptat, co rozhodlo?
Z|Die neue Stelle bietet mir die Möglichkeit, ein eigenes Team zu leiten. Das war schon lange mein Ziel.|Nové místo mi dává možnost vést vlastní tým. To byl dlouho můj cíl.
C|Das verstehe ich. Gibt es etwas, womit wir Sie halten könnten?|Tomu rozumím. Je něco, čím bychom vás mohli udržet?
Z|Ich weiß das Angebot zu schätzen, aber meine Entscheidung steht fest.|Vážím si té nabídky, ale moje rozhodnutí je pevné.
C|Schade, aber ich respektiere das. Wie sieht es mit der Kündigungsfrist aus?|Škoda, ale respektuji to. Jak je to s výpovědní lhůtou?
Z|Laut Vertrag sind es drei Monate. Ich würde die Übergabe gern gut vorbereiten.|Podle smlouvy jsou to tři měsíce. Rád bych dobře připravil předání práce.
C|Das freut mich. Ich hätte gern eine schriftliche Kündigung bis Freitag.|To mě těší. Písemnou výpověď bych ráda měla do pátku.
Z|Selbstverständlich. Und danke für die tolle Zusammenarbeit in den letzten Jahren.|Samozřejmě. A děkuji za skvělou spolupráci v posledních letech.
C|Gleichfalls. Ich stelle Ihnen gern ein gutes Zeugnis aus.|Nápodobně. Ráda vám vystavím dobrý posudek.`,
phrases:`Ich müsste etwas mit Ihnen besprechen.|Potřeboval bych s vámi něco probrat.
das Unternehmen verlassen|odejít z firmy
den Ausschlag geben|být rozhodující
etwas zu schätzen wissen|vážit si něčeho
Meine Entscheidung steht fest.|Moje rozhodnutí je pevné.
die Kündigungsfrist|výpovědní lhůta
die Übergabe|předání (práce)
ein Zeugnis ausstellen|vystavit posudek`,
tip:'V Německu musí být výpověď vždy písemná a podepsaná. E-mail ani SMS nestačí. Pracovní posudek (Arbeitszeugnis) má vlastní „kódovaný“ jazyk, tak si ho nech zkontrolovat.',
exercises:[
 C('„výpovědní lhůta“',['die Kündigungsfrist','die Kündigungszeit','die Abgabefrist']),
 C('„Vážím si toho.“',['Ich weiß das zu schätzen.','Ich schätze das zu wissen.','Ich weiß das schätzen.']),
 C('Výpověď musí být v Německu:',['schriftlich','mündlich','per E-Mail']),
 I('Meine Entscheidung steht ___. (je pevné)','fest'),
 O('Ich habe mich entschieden, das Unternehmen zu verlassen.'),
 M([['Angebot','nabídka'],['Zusammenarbeit','spolupráce'],['Übergabe','předání'],['Vertrag','smlouva']])
]});

S({ level:'B2', id:'prezentace', icon:'chart', title:'Prezentace výsledků', summary:'Uvést prezentaci, komentovat graf a odpovídat na otázky.',
roles:{Z:'Ty',K:'Kolega'},
dialog:`Z|Guten Morgen zusammen! Ich möchte Ihnen heute die Ergebnisse unserer Kundenumfrage vorstellen.|Dobré ráno všem! Dnes bych vám rád představil výsledky našeho zákaznického průzkumu.
Z|Meine Präsentation besteht aus drei Teilen: Methode, Ergebnisse und Empfehlungen.|Moje prezentace má tři části: metodu, výsledky a doporučení.
Z|Wie Sie auf dieser Grafik sehen, ist die Zufriedenheit im Vergleich zum Vorjahr um zwölf Prozent gestiegen.|Jak vidíte na tomto grafu, spokojenost se oproti loňsku zvýšila o dvanáct procent.
Z|Auffällig ist allerdings, dass jüngere Kunden die App deutlich schlechter bewerten.|Nápadné ovšem je, že mladší zákazníci hodnotí aplikaci výrazně hůř.
K|Darf ich kurz unterbrechen? Wie viele Personen wurden befragt?|Smím na chvilku přerušit? Kolik lidí bylo dotázáno?
Z|Gute Frage. Insgesamt haben 1 200 Kunden teilgenommen, davon etwa ein Drittel unter 30.|Dobrá otázka. Celkem se zúčastnilo 1 200 zákazníků, z toho zhruba třetina do 30 let.
Z|Daraus ergibt sich unsere wichtigste Empfehlung: Wir sollten die App gezielt überarbeiten.|Z toho vyplývá naše nejdůležitější doporučení: měli bychom aplikaci cíleně přepracovat.
K|Gibt es dafür schon eine Kostenschätzung?|Existuje na to už odhad nákladů?
Z|Noch nicht im Detail. Ich schlage vor, dass wir das in der nächsten Sitzung besprechen.|Zatím ne podrobně. Navrhuji, abychom to probrali na příští schůzce.
Z|Damit komme ich zum Schluss. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?|Tím se dostávám k závěru. Děkuji za pozornost! Máte ještě otázky?`,
phrases:`Ich möchte Ihnen … vorstellen.|Rád bych vám představil …
Die Präsentation besteht aus …|Prezentace se skládá z …
Wie Sie auf der Grafik sehen, …|Jak vidíte na grafu, …
im Vergleich zum Vorjahr|ve srovnání s loňskem
auffällig ist, dass …|nápadné je, že …
Daraus ergibt sich …|Z toho vyplývá …
Damit komme ich zum Schluss.|Tím se dostávám k závěru.
Vielen Dank für Ihre Aufmerksamkeit!|Děkuji za pozornost!`,
tip:'Struktura „Einleitung – Hauptteil – Schluss“ a fráze jako „Damit komme ich zu…“ se hodí i u ústní části zkoušek Goethe B2 a C1.',
exercises:[
 C('„ve srovnání s loňskem“',['im Vergleich zum Vorjahr','im Vergleich mit Vorjahr','vergleichend zum Jahr']),
 C('„Z toho vyplývá…“',['Daraus ergibt sich …','Davon gibt sich …','Daraus folgt sich …']),
 C('Jak slušně přerušíš?',['Darf ich kurz unterbrechen?','Hör mal auf!','Ich unterbreche jetzt.']),
 I('Die Zufriedenheit ist um zwölf Prozent ___. (vzrostla)','gestiegen'),
 O('Vielen Dank für Ihre Aufmerksamkeit!'),
 M([['Umfrage','průzkum'],['Empfehlung','doporučení'],['Grafik','graf'],['befragen','dotazovat']])
]});

S({ level:'B2', id:'stiznost-urad', icon:'clipboard', title:'Námitka proti pokutě', summary:'Telefonicky se ohradit proti neoprávněné pokutě za parkování.',
roles:{A:'Úřad',Z:'Ty'},
dialog:`A|Ordnungsamt, Sachbearbeitung Verkehr. Was kann ich für Sie tun?|Úřad pro veřejný pořádek, oddělení dopravy. Co pro vás mohu udělat?
Z|Guten Tag. Ich habe einen Bußgeldbescheid erhalten, den ich für unberechtigt halte.|Dobrý den. Dostal jsem rozhodnutí o pokutě, které považuji za neoprávněné.
A|Nennen Sie mir bitte das Aktenzeichen.|Uveďte mi prosím číslo jednací.
Z|Es lautet 45-2210-B. Mir wird vorgeworfen, im Halteverbot geparkt zu haben.|Je to 45-2210-B. Vyčítá se mi, že jsem parkoval v zákazu zastavení.
A|Ja, ich sehe den Vorgang. Was genau beanstanden Sie?|Ano, vidím případ. Co přesně namítáte?
Z|Das Schild war zu diesem Zeitpunkt von einem Baugerüst verdeckt. Ich habe Fotos, die das belegen.|Značka byla v tu dobu zakrytá lešením. Mám fotky, které to dokazují.
A|In diesem Fall sollten Sie schriftlich Einspruch einlegen und die Fotos beifügen.|V tom případě byste měl podat písemnou námitku a přiložit fotky.
Z|Bis wann muss der Einspruch bei Ihnen eingehen?|Do kdy vám musí námitka dojít?
A|Innerhalb von zwei Wochen nach Zustellung des Bescheids.|Do dvou týdnů od doručení rozhodnutí.
Z|Muss ich die Strafe trotzdem schon bezahlen?|Musím pokutu stejně už zaplatit?
A|Nein, bis zur Entscheidung über den Einspruch ruht das Verfahren.|Ne, do rozhodnutí o námitce se řízení pozastavuje.
Z|Vielen Dank für die Auskunft. Dann schicke ich Ihnen alles heute noch zu.|Děkuji za informaci. Tak vám to všechno pošlu ještě dnes.`,
phrases:`der Bußgeldbescheid|rozhodnutí o pokutě
etwas für unberechtigt halten|považovat něco za neoprávněné
Mir wird vorgeworfen, …|Vyčítá se mi, že …
beanstanden|namítat, reklamovat
etwas belegen|doložit něco
Einspruch einlegen|podat námitku
nach Zustellung|po doručení
das Verfahren ruht|řízení je pozastaveno`,
tip:'Proti úředním rozhodnutím se v Německu podává „Einspruch“ nebo „Widerspruch“ vždy písemně a ve lhůtě. Lhůta je napsaná dole v rozhodnutí (Rechtsbehelfsbelehrung).',
exercises:[
 C('„podat námitku“',['Einspruch einlegen','Einspruch legen an','Widerspruch geben']),
 C('„Vyčítá se mi, že…“',['Mir wird vorgeworfen, dass …','Ich werde vorgeworfen, dass …','Man wirft mich vor, dass …']),
 C('„číslo jednací“',['das Aktenzeichen','die Aktennummer','das Zeichenblatt']),
 I('Ich habe Fotos, die das ___. (dokládají)','belegen'),
 O('Ich halte den Bescheid für unberechtigt.'),
 M([['Halteverbot','zákaz zastavení'],['Schild','značka'],['Frist','lhůta'],['Auskunft','informace']])
]});

S({ level:'B2', id:'debata-klima', icon:'leaf', title:'Debata o klimatu u večeře', summary:'Vyjádřit názor, oponovat a najít kompromis.',
roles:{M:'Markus',Z:'Ty'},
dialog:`M|Ehrlich gesagt halte ich das ganze Gerede über Flugscham für übertrieben.|Upřímně řečeno, celé to mluvení o „studu za létání“ mi přijde přehnané.
Z|Da muss ich dir widersprechen. Ein einziger Langstreckenflug verursacht mehr CO₂ als viele Menschen im ganzen Jahr.|Tady ti musím odporovat. Jediný dálkový let vyprodukuje víc CO₂ než mnoho lidí za celý rok.
M|Mag sein, aber der Einzelne ändert doch nichts. Die Industrie ist das eigentliche Problem.|Možná, ale jednotlivec přece nic nezmění. Skutečný problém je průmysl.
Z|Das eine schließt das andere nicht aus. Die Politik muss Rahmenbedingungen schaffen, und wir können unser Verhalten ändern.|Jedno nevylučuje druhé. Politika musí vytvořit podmínky a my můžeme změnit své chování.
M|Und was schlägst du konkret vor? Nie wieder Urlaub am Meer?|A co konkrétně navrhuješ? Už nikdy dovolenou u moře?
Z|Natürlich nicht. Aber man könnte zum Beispiel öfter den Nachtzug nehmen und seltener, dafür länger verreisen.|Samozřejmě, že ne. Ale dalo by se třeba častěji jet nočním vlakem a cestovat méně často, zato déle.
M|Das klingt vernünftig, nur ist der Zug oft teurer als das Flugzeug.|To zní rozumně, jenže vlak je často dražší než letadlo.
Z|Da hast du recht, das ist absurd. Kerosin müsste eigentlich besteuert werden.|V tom máš pravdu, to je absurdní. Letecké palivo by se vlastně mělo zdanit.
M|In diesem Punkt sind wir uns also einig.|V tomhle bodě se tedy shodneme.
Z|Siehst du, wir liegen gar nicht so weit auseinander.|Vidíš, zas tak daleko od sebe nejsme.`,
phrases:`Ehrlich gesagt …|Upřímně řečeno …
Da muss ich dir widersprechen.|Tady ti musím odporovat.
Mag sein, aber …|Možná, ale …
Das eine schließt das andere nicht aus.|Jedno nevylučuje druhé.
Was schlägst du konkret vor?|Co konkrétně navrhuješ?
Da hast du recht.|V tom máš pravdu.
In diesem Punkt sind wir uns einig.|V tomhle bodě se shodneme.
Wir liegen nicht weit auseinander.|Nejsme od sebe daleko.`,
tip:'V němčině je v pořádku nesouhlasit přímo („Da muss ich widersprechen“). Ber to jako věcnou debatu, ne útok. U zkoušky B2 se hodnotí právě schopnost argumentovat a reagovat.',
exercises:[
 C('Jak slušně nesouhlasíš?',['Da muss ich dir widersprechen.','Du bist falsch.','Das ist Unsinn total.']),
 C('„Jedno nevylučuje druhé.“',['Das eine schließt das andere nicht aus.','Eins macht das andere nicht weg.','Das eine nimmt das andere nicht.']),
 C('„V tom máš pravdu.“',['Da hast du recht.','Da bist du recht.','Da machst du recht.']),
 I('In diesem Punkt sind wir uns ___. (zajedno)','einig'),
 O('Was schlägst du konkret vor?'),
 M([['Flugscham','stud za létání'],['Nachtzug','noční vlak'],['Verhalten','chování'],['besteuern','zdanit']])
]});
