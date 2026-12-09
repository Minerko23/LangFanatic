/* Didaktické testy ve stylu maturity / Goethe-Zertifikatu.
   TEST({ id, level, title, minutes, parts:[...] })
   Části (kind):
     listen – poslech (audio = text, který přečte syntéza řeči), items: [otázka, [správně, špatně…], vysvětlení?]
     read   – čtení s výběrem odpovědi, text + items jako listen
     tf     – richtig / falsch, text + items: [tvrzení, true|false, vysvětlení?]
     cloze  – text s mezerami {1}, {2}…, items: [[správně, špatně…], vysvětlení?]
     mc     – jednotlivé věty, items: [věta s ___, [správně, špatně…], vysvětlení?]
     match  – přiřazování: ads = [[písmeno, text]…], items: [situace, písmeno]
   První možnost je vždy správná, na webu se zamíchají. */
LF.tests = [];
window.TEST = o => LF.tests.push(o);

/* ================= A1 ================= */
TEST({ id: 'a1-1', level: 'A1', title: 'Já a můj svět', minutes: 25, parts: [
 { kind: 'listen', title: 'Poslech', instr: 'Poslechni si, jak se Lena představuje. Nahrávku můžeš pustit dvakrát. Vyber správnou odpověď.',
   audio: `Hallo! Ich heiße Lena Berger. Ich komme aus Österreich, aus Graz. Ich bin neunzehn Jahre alt und studiere Medizin in Wien. Ich wohne mit zwei Freundinnen in einer Wohnung im Zentrum. Am Wochenende fahre ich oft nach Hause zu meinen Eltern. Meine Hobbys sind Schwimmen und Kochen. Mein Lieblingsessen ist Pizza mit Pilzen.`,
   items: [
    ['Woher kommt Lena?', ['aus Graz', 'aus Wien', 'aus Berlin']],
    ['Wie alt ist Lena?', ['19', '17', '29']],
    ['Was studiert Lena?', ['Medizin', 'Musik', 'Mathematik']],
    ['Mit wem wohnt Lena?', ['mit zwei Freundinnen', 'mit ihren Eltern', 'allein']],
    ['Was macht Lena gern?', ['schwimmen und kochen', 'lesen und tanzen', 'Fußball spielen']] ] },
 { kind: 'read', title: 'Čtení s porozuměním', instr: 'Přečti si e-mail a vyber správnou odpověď.',
   text: `Liebe Jana,

ich habe jetzt eine neue Wohnung! Sie ist nicht groß, aber sehr schön. Sie hat zwei Zimmer, eine Küche und ein Bad. Die Küche ist neu und hell. Das Wohnzimmer hat einen Balkon. Die Wohnung ist im dritten Stock und es gibt leider keinen Aufzug. Ich bezahle 550 Euro im Monat. Der Bahnhof ist nur fünf Minuten zu Fuß entfernt.

Am Samstag mache ich eine kleine Party. Kommst du auch? Wir beginnen um 19 Uhr.

Viele Grüße
Tom`,
   items: [
    ['Wie viele Zimmer hat die Wohnung?', ['zwei', 'drei', 'fünf']],
    ['Was hat das Wohnzimmer?', ['einen Balkon', 'einen Garten', 'eine Küche']],
    ['Was ist ein Problem?', ['Es gibt keinen Aufzug.', 'Die Küche ist alt.', 'Die Wohnung ist teuer.']],
    ['Wie kommt Tom schnell zum Bahnhof?', ['zu Fuß', 'mit dem Bus', 'mit dem Auto']],
    ['Wann beginnt die Party?', ['am Samstag um 19 Uhr', 'am Sonntag um 9 Uhr', 'am Samstag um 9 Uhr']] ] },
 { kind: 'tf', title: 'Pravda, nebo ne?', instr: 'Přečti si ceduli na dveřích pekárny. Je tvrzení pravdivé (richtig), nebo ne (falsch)?',
   text: `Bäckerei Sonnenschein
Öffnungszeiten:
Montag bis Freitag: 6:30 – 18:00 Uhr
Samstag: 7:00 – 13:00 Uhr
Sonntag: geschlossen

Jeden Mittwoch: zwei Brötchen kaufen, ein Brötchen gratis!`,
   items: [
    ['Am Montag öffnet die Bäckerei um 6:30 Uhr.', true],
    ['Am Samstag kann man um 15 Uhr Brot kaufen.', false, 'V sobotu je otevřeno jen do 13:00.'],
    ['Am Sonntag ist die Bäckerei zu.', true, 'geschlossen = zavřeno.'],
    ['Am Mittwoch gibt es ein Brötchen gratis.', true],
    ['Die Bäckerei ist am Freitag bis 20 Uhr offen.', false] ] },
 { kind: 'cloze', title: 'Doplňování do textu', instr: 'Vyber slovo, které patří do mezery.',
   text: `Mein Name {1} Paul. Ich wohne {2} Prag. Ich {3} gern Musik. Mein Bruder heißt Max, {4} ist zwölf Jahre alt. Wir {5} zusammen Fußball. {6} Hund heißt Bello.`,
   items: [
    [['ist', 'bin', 'sind']], [['in', 'nach', 'aus']], [['höre', 'hört', 'hören']],
    [['er', 'sie', 'es']], [['spielen', 'spielt', 'spiele']], [['Unser', 'Unsere', 'Uns']] ] },
 { kind: 'mc', title: 'Gramatika a slovní zásoba', instr: 'Vyber správnou možnost.',
   items: [
    ['___ du Kaffee oder Tee?', ['Trinkst', 'Trinke', 'Trinkt']],
    ['Ich habe ___ Schwester.', ['eine', 'einen', 'ein']],
    ['Das ist ___ Auto.', ['mein', 'meine', 'meinen']],
    ['Wir fahren morgen ___ Berlin.', ['nach', 'in', 'zu']],
    ['Ich kaufe ___ Apfel.', ['einen', 'ein', 'eine'], 'der Apfel → v akuzativu einen Apfel.'],
    ['Er ___ heute nicht arbeiten.', ['muss', 'müssen', 'musst']],
    ['___ wohnst du? – In Brno.', ['Wo', 'Wer', 'Wie']],
    ['Ich habe ___ Zeit.', ['keine', 'nicht', 'kein'], 'die Zeit → keine Zeit.'] ] }
]});

TEST({ id: 'a1-2', level: 'A1', title: 'Den ve městě', minutes: 25, parts: [
 { kind: 'listen', title: 'Poslech', instr: 'Poslechni si hlášení a rozhovor. Vyber správnou odpověď.',
   audio: `Guten Tag, meine Damen und Herren. Der Zug nach München fährt heute nicht um zehn Uhr, sondern um zehn Uhr dreißig. Er fährt von Gleis vier. Wir bitten um Entschuldigung. – Entschuldigung, wo ist hier die Apotheke? – Gehen Sie geradeaus und dann die zweite Straße links. Die Apotheke ist neben der Post. – Vielen Dank! – Bitte schön.`,
   items: [
    ['Wann fährt der Zug nach München?', ['um 10:30 Uhr', 'um 10:00 Uhr', 'um 4:30 Uhr']],
    ['Von welchem Gleis fährt der Zug?', ['Gleis 4', 'Gleis 10', 'Gleis 2']],
    ['Was sucht die Frau?', ['die Apotheke', 'die Post', 'den Bahnhof']],
    ['Wie geht sie?', ['geradeaus und dann links', 'rechts und dann geradeaus', 'zurück und dann rechts']],
    ['Wo ist die Apotheke?', ['neben der Post', 'gegenüber vom Bahnhof', 'hinter der Bank']] ] },
 { kind: 'match', title: 'Přiřazování', instr: 'Kam má kdo jít? Ke každé osobě přiřaď správný inzerát. Jeden inzerát zbude.',
   ads: [
    ['A', 'Café Mozart – Frühstück von 8 bis 11 Uhr, Kuchen und Kaffee den ganzen Tag.'],
    ['B', 'Stadtbibliothek – Bücher, Filme und Zeitungen. Ausweis kostenlos.'],
    ['C', 'Fahrradverleih Blitz – Räder ab 10 Euro pro Tag.'],
    ['D', 'Hallenbad Nord – täglich 7 bis 21 Uhr, Sauna am Wochenende.'],
    ['E', 'Supermarkt Frisch – Obst, Gemüse, Brot. Sonntag geschlossen.'] ],
   items: [
    ['Petra möchte am Morgen frühstücken.', 'A'],
    ['Jan will am Abend schwimmen gehen.', 'D'],
    ['Marie möchte die Stadt mit dem Rad sehen.', 'C'],
    ['Herr Kraus will ein Buch lesen, aber nicht kaufen.', 'B'] ] },
 { kind: 'read', title: 'Čtení s porozuměním', instr: 'Přečti si text a vyber správnou odpověď.',
   text: `Mein Tag
Ich heiße Sara und ich bin Verkäuferin. Ich stehe jeden Tag um halb sechs auf. Ich trinke einen Kaffee und esse ein Brot mit Käse. Um halb sieben fahre ich mit der Straßenbahn zur Arbeit. Ich arbeite in einem Kleidergeschäft. Mittags esse ich mit meiner Kollegin in der Kantine. Um 15 Uhr ist meine Arbeit zu Ende. Dann gehe ich einkaufen oder ich treffe Freunde. Am Abend sehe ich fern und gehe um zehn Uhr ins Bett.`,
   items: [
    ['Wann steht Sara auf?', ['um 5:30 Uhr', 'um 6:30 Uhr', 'um 7:30 Uhr']],
    ['Wie fährt sie zur Arbeit?', ['mit der Straßenbahn', 'mit dem Fahrrad', 'mit dem Auto']],
    ['Wo arbeitet Sara?', ['in einem Kleidergeschäft', 'in einer Kantine', 'in einem Café']],
    ['Was macht sie nach der Arbeit?', ['Sie geht einkaufen oder trifft Freunde.', 'Sie kocht für die Kollegin.', 'Sie schläft.']] ] },
 { kind: 'cloze', title: 'Doplňování do textu', instr: 'Vyber slovo, které patří do mezery.',
   text: `Hallo Anna, wie {1} es dir? Ich bin jetzt {2} Hamburg. Das Wetter ist schlecht, es {3} den ganzen Tag. Morgen {4} ich ins Museum. Am Abend esse ich {5} meinem Onkel. Bis {6}! Deine Klára`,
   items: [
    [['geht', 'gehst', 'gehe']], [['in', 'nach', 'zu']], [['regnet', 'regnen', 'Regen']],
    [['gehe', 'geht', 'gehen']], [['bei', 'zu', 'nach'], 'bei = u někoho (doma).'], [['bald', 'heute', 'gestern']] ] },
 { kind: 'mc', title: 'Gramatika a slovní zásoba', instr: 'Vyber správnou možnost.',
   items: [
    ['Wie viel ___ das?', ['kostet', 'kosten', 'kostest']],
    ['Ich ___ um sieben Uhr auf.', ['stehe', 'steht', 'stehen'], 'aufstehen je odlučitelné: ich stehe … auf.'],
    ['Das Kino ist ___ der Schule.', ['neben', 'nach', 'aus']],
    ['Möchtest du ___ Wasser?', ['ein', 'einen', 'eine'], 'das Wasser → ein Wasser (sklenici vody).'],
    ['Heute ist ___.', ['Montag', 'Januar', 'Morgen']],
    ['Kannst du mir ___?', ['helfen', 'hilfst', 'hilft']],
    ['Der Rock ist zu ___. Ich brauche Größe 40.', ['klein', 'billig', 'schön']],
    ['Ich fahre ___ dem Bus.', ['mit', 'in', 'auf']] ] }
]});

/* ================= A2 ================= */
TEST({ id: 'a2-1', level: 'A2', title: 'Cestování a volný čas', minutes: 30, parts: [
 { kind: 'listen', title: 'Poslech', instr: 'Poslechni si vzkaz na záznamníku. Vyber správnou odpověď.',
   audio: `Hallo Martin, hier ist Julia. Ich rufe wegen Samstag an. Wir wollten ja zusammen wandern gehen, aber laut Wetterbericht regnet es am Samstag den ganzen Tag. Können wir lieber am Sonntag gehen? Dann scheint die Sonne. Wir treffen uns um acht Uhr am Busbahnhof, der Bus fährt um Viertel nach acht. Bring bitte etwas zu essen mit, ich nehme Getränke mit. Und vergiss deine Regenjacke nicht, in den Bergen weiß man nie. Ruf mich bitte heute Abend zurück. Tschüss!`,
   items: [
    ['Warum ruft Julia an?', ['Sie will den Ausflug verschieben.', 'Sie ist krank.', 'Sie hat keine Zeit mehr.']],
    ['Wann wollen sie jetzt wandern?', ['am Sonntag', 'am Samstag', 'heute Abend']],
    ['Wann fährt der Bus?', ['um 8:15 Uhr', 'um 8:00 Uhr', 'um 7:45 Uhr'], 'Viertel nach acht = 8:15.'],
    ['Was soll Martin mitbringen?', ['etwas zu essen', 'Getränke', 'eine Karte']],
    ['Was soll Martin heute machen?', ['Julia zurückrufen', 'Fahrkarten kaufen', 'den Wetterbericht hören']] ] },
 { kind: 'read', title: 'Čtení s porozuměním', instr: 'Přečti si článek z blogu a vyber správnou odpověď.',
   text: `Mein erster Urlaub allein
Letzten Sommer bin ich zum ersten Mal allein verreist. Ich war zwei Wochen in Portugal. Zuerst war ich ein bisschen nervös, weil ich kein Portugiesisch spreche. Aber die Leute waren sehr freundlich und fast alle jungen Menschen haben Englisch gesprochen. Ich habe in kleinen Hostels geschlafen, das war billig und ich habe viele andere Reisende kennengelernt. In Lissabon bin ich jeden Tag stundenlang durch die alten Straßen gelaufen. Das Essen war fantastisch, besonders der Fisch. Nur einmal hatte ich ein Problem: Mein Handy ist im Zug liegen geblieben. Zum Glück hat es ein Schaffner gefunden und ich habe es am nächsten Tag zurückbekommen. Nächstes Jahr möchte ich nach Spanien fahren, wieder allein!`,
   items: [
    ['Warum war die Autorin am Anfang nervös?', ['Sie spricht kein Portugiesisch.', 'Sie hatte wenig Geld.', 'Sie hatte Angst vor dem Fliegen.']],
    ['Wo hat sie geschlafen?', ['in Hostels', 'in einem teuren Hotel', 'bei Freunden']],
    ['Was hat sie in Lissabon gemacht?', ['Sie ist viel zu Fuß gegangen.', 'Sie hat einen Sprachkurs besucht.', 'Sie hat im Hostel gearbeitet.']],
    ['Was ist mit dem Handy passiert?', ['Sie hat es im Zug vergessen.', 'Es ist kaputtgegangen.', 'Jemand hat es gestohlen.']],
    ['Was plant sie für nächstes Jahr?', ['eine Reise nach Spanien', 'wieder nach Portugal zu fahren', 'mit Freunden zu reisen']] ] },
 { kind: 'tf', title: 'Pravda, nebo ne?', instr: 'Přečti si informace pro hosty hotelu. Richtig, nebo falsch?',
   text: `Liebe Gäste,
das Frühstück servieren wir von 6:30 bis 10:00 Uhr im Restaurant im Erdgeschoss, am Wochenende bis 11:00 Uhr. Die Sauna im Keller ist täglich von 16 bis 22 Uhr geöffnet und für Hotelgäste kostenlos. Handtücher bekommen Sie an der Rezeption. Bitte verlassen Sie Ihr Zimmer am Abreisetag bis 11 Uhr. Ihr Gepäck können Sie danach gern bei uns lassen. Fahrräder können Sie für 12 Euro pro Tag mieten.`,
   items: [
    ['Am Sonntag kann man bis 11 Uhr frühstücken.', true],
    ['Die Sauna kostet extra.', false, 'Pro hotelové hosty je zdarma (kostenlos).'],
    ['Die Handtücher für die Sauna liegen in der Sauna.', false, 'Ručníky dostaneš na recepci.'],
    ['Am letzten Tag muss man das Zimmer bis 11 Uhr verlassen.', true],
    ['Man kann seine Koffer nach 11 Uhr im Hotel lassen.', true] ] },
 { kind: 'cloze', title: 'Doplňování do textu', instr: 'Vyber slovo, které patří do mezery.',
   text: `Gestern {1} ich mit meiner Freundin ins Kino gegangen. Wir haben einen Film {2} Italien gesehen. Der Film war lustiger {3} das Buch. Nach dem Kino haben wir noch {4} Restaurant gegessen. Ich habe Nudeln bestellt, {5} ich Nudeln liebe. Leider habe ich mein Portemonnaie zu Hause {6}, deshalb hat meine Freundin bezahlt.`,
   items: [
    [['bin', 'habe', 'war'], 'gehen tvoří perfektum se sein.'], [['aus', 'von', 'nach']], [['als', 'wie', 'dann'], 'Při srovnání: lustiger als.'],
    [['im', 'in', 'ins'], 'Kde? → dativ: in dem = im.'], [['weil', 'denn', 'deshalb'], 'Sloveso je na konci → weil.'], [['vergessen', 'vergesst', 'vergaß']] ] },
 { kind: 'mc', title: 'Gramatika a slovní zásoba', instr: 'Vyber správnou možnost.',
   items: [
    ['Ich helfe ___ Mutter in der Küche.', ['meiner', 'meine', 'meinen'], 'helfen + dativ.'],
    ['Kannst du ___ das Salz geben?', ['mir', 'mich', 'ich']],
    ['Ich weiß nicht, ___ er heute kommt.', ['ob', 'wenn', 'dass'], 'ob = zda, jestli.'],
    ['Wir haben uns im Urlaub sehr gut ___.', ['erholt', 'erholen', 'geerholt']],
    ['Das ist das ___ Restaurant in der Stadt.', ['beste', 'gut', 'besser']],
    ['Leg das Buch bitte auf ___ Tisch.', ['den', 'dem', 'der'], 'Kam? → akuzativ.'],
    ['Als Kind ___ ich in einem Dorf.', ['wohnte', 'wohne', 'wohnt']],
    ['Ich interessiere mich ___ Sport.', ['für', 'an', 'über']] ] }
]});

TEST({ id: 'a2-2', level: 'A2', title: 'Zdraví, práce a bydlení', minutes: 30, parts: [
 { kind: 'listen', title: 'Poslech', instr: 'Poslechni si rozhovor u lékaře. Vyber správnou odpověď.',
   audio: `Guten Morgen, Frau Novak. Was fehlt Ihnen denn? – Guten Morgen. Ich habe seit drei Tagen Halsschmerzen und gestern hatte ich auch Fieber. – Haben Sie Husten? – Ja, ein bisschen, vor allem in der Nacht. – Ich schaue mal. Ja, der Hals ist rot. Sie haben eine Erkältung. Ich schreibe Ihnen ein Medikament auf. Nehmen Sie dreimal am Tag eine Tablette nach dem Essen. Trinken Sie viel Tee und bleiben Sie zwei Tage zu Hause. – Brauche ich eine Krankmeldung für die Arbeit? – Ja, die bekommen Sie gleich an der Rezeption. Gute Besserung!`,
   items: [
    ['Seit wann hat Frau Novak Halsschmerzen?', ['seit drei Tagen', 'seit gestern', 'seit einer Woche']],
    ['Wann hustet sie besonders?', ['in der Nacht', 'am Morgen', 'nach dem Essen']],
    ['Wie oft soll sie die Tabletten nehmen?', ['dreimal am Tag', 'zweimal am Tag', 'einmal am Tag']],
    ['Was soll sie außerdem tun?', ['viel Tee trinken und zu Hause bleiben', 'Sport machen', 'morgen wiederkommen']],
    ['Wo bekommt sie die Krankmeldung?', ['an der Rezeption', 'in der Apotheke', 'bei ihrem Chef']] ] },
 { kind: 'match', title: 'Přiřazování', instr: 'Kdo hledá co? Ke každé osobě přiřaď správný inzerát. Jeden inzerát zbude.',
   ads: [
    ['A', 'Suche Babysitter für zwei Kinder (4 und 7), Mo–Mi nachmittags. 12 €/Std.'],
    ['B', '2-Zimmer-Wohnung, 55 m², Balkon, 2. Stock, ab 1. März frei. Keine Haustiere.'],
    ['C', 'Biete Nachhilfe in Mathe und Physik für Schüler der Klassen 5–10.'],
    ['D', 'WG-Zimmer im Studentenwohnheim, 18 m², möbliert, 320 € warm.'],
    ['E', 'Restaurant sucht Kellner/in für das Wochenende, auch ohne Erfahrung.'] ],
   items: [
    ['Lukas studiert und sucht ein billiges Zimmer mit Möbeln.', 'D'],
    ['Eva hat am Samstag und Sonntag Zeit und möchte Geld verdienen.', 'E'],
    ['Familie Weber sucht eine Wohnung mit Balkon.', 'B'],
    ['Tim hat schlechte Noten in Mathematik.', 'C'] ] },
 { kind: 'read', title: 'Čtení s porozuměním', instr: 'Přečti si e-mail a vyber správnou odpověď.',
   text: `Sehr geehrte Frau Schulz,

vielen Dank für das nette Gespräch am Dienstag. Wir freuen uns, Ihnen mitteilen zu können, dass Sie die Stelle als Bürokauffrau bei uns bekommen. Sie beginnen am 1. April. Ihre Arbeitszeit ist von Montag bis Freitag von 8 bis 16:30 Uhr, freitags bis 14 Uhr. Am ersten Tag melden Sie sich bitte um 8 Uhr bei Herrn Lange in der Personalabteilung im ersten Stock. Bringen Sie bitte Ihren Personalausweis und Ihre Bankdaten mit. Den Arbeitsvertrag schicken wir Ihnen nächste Woche per Post.

Mit freundlichen Grüßen
Petra Hoffmann`,
   items: [
    ['Warum schreibt Frau Hoffmann?', ['Frau Schulz bekommt die Stelle.', 'Sie lädt Frau Schulz zum Gespräch ein.', 'Frau Schulz bekommt die Stelle nicht.']],
    ['Wann arbeitet Frau Schulz am Freitag?', ['von 8 bis 14 Uhr', 'von 8 bis 16:30 Uhr', 'gar nicht']],
    ['Zu wem geht sie am ersten Tag?', ['zu Herrn Lange', 'zu Frau Hoffmann', 'zum Chef']],
    ['Was muss sie mitbringen?', ['Ausweis und Bankdaten', 'den Arbeitsvertrag', 'ein Foto']] ] },
 { kind: 'cloze', title: 'Doplňování do textu', instr: 'Vyber slovo, které patří do mezery.',
   text: `Seit einem Monat wohne ich in einer neuen Wohnung. Sie ist größer {1} meine alte Wohnung. Das Schlafzimmer ist ruhig, {2} es zum Hof liegt. Im Wohnzimmer {3} ein großes Sofa. Ich habe die Bilder an {4} Wand gehängt. Meine Nachbarin ist sehr nett, sie hat {5} gestern einen Kuchen gebracht. Nächste Woche lade ich sie {6} Kaffee ein.`,
   items: [
    [['als', 'wie', 'so']], [['weil', 'deshalb', 'aber']], [['steht', 'stellt', 'liegt'], 'Gauč stojí: es steht.'],
    [['die', 'der', 'den'], 'Kam? an + akuzativ: an die Wand.'], [['mir', 'mich', 'ich']], [['zum', 'zu', 'auf'], 'jemanden zum Kaffee einladen.'] ] },
 { kind: 'mc', title: 'Gramatika a slovní zásoba', instr: 'Vyber správnou možnost.',
   items: [
    ['Ich ___ gestern lange gearbeitet.', ['habe', 'bin', 'hatte']],
    ['Mein Kopf tut ___.', ['weh', 'krank', 'schlecht']],
    ['Er sagt, ___ er keine Zeit hat.', ['dass', 'ob', 'weil']],
    ['Wohin hast du die Schlüssel ___?', ['gelegt', 'gelegen', 'liegen']],
    ['Ich freue mich ___ das Wochenende.', ['auf', 'über', 'für'], 'sich freuen auf = těšit se na (budoucí věc).'],
    ['___ du Zeit hast, ruf mich an!', ['Wenn', 'Als', 'Ob']],
    ['Das Wetter ist heute ___ als gestern.', ['besser', 'gut', 'am besten']],
    ['Zieh dir eine Jacke ___, es ist kalt!', ['an', 'aus', 'um']] ] }
]});

/* ================= B1 ================= */
TEST({ id: 'b1-1', level: 'B1', title: 'Společnost a média', minutes: 40, parts: [
 { kind: 'listen', title: 'Poslech', instr: 'Poslechni si krátký rozhlasový příspěvek. Vyber správnou odpověď.',
   audio: `Und nun zu unserem Thema der Woche: Handys an Schulen. Immer mehr Schulen in Deutschland verbieten Smartphones während des Unterrichts und in den Pausen. Ein Gymnasium in Hamburg hat das Verbot vor einem Jahr eingeführt. Die Schulleiterin erzählt, dass die Schüler in den Pausen jetzt wieder mehr miteinander sprechen und sogar Tischtennis spielen. Auch die Noten in Mathematik seien leicht besser geworden. Nicht alle sind begeistert: Viele Eltern möchten ihre Kinder jederzeit erreichen können. Deshalb dürfen die Schüler in Notfällen das Telefon im Sekretariat benutzen. Die Schülervertretung hat inzwischen einen Kompromiss vorgeschlagen: In der Mittagspause sollen Handys wieder erlaubt sein.`,
   items: [
    ['Worum geht es in dem Beitrag?', ['um Handyverbote an Schulen', 'um neue Handys für Schüler', 'um Mathematikunterricht']],
    ['Seit wann gibt es das Verbot am Hamburger Gymnasium?', ['seit einem Jahr', 'seit einem Monat', 'seit fünf Jahren']],
    ['Was hat sich laut der Schulleiterin verändert?', ['Die Schüler sprechen in den Pausen mehr miteinander.', 'Die Schüler haben mehr Hausaufgaben.', 'Die Pausen sind länger.']],
    ['Warum sind manche Eltern dagegen?', ['Sie wollen ihre Kinder immer erreichen können.', 'Die Handys sind teuer.', 'Die Noten sind schlechter geworden.']],
    ['Was schlägt die Schülervertretung vor?', ['Handys in der Mittagspause zu erlauben', 'das Verbot ganz abzuschaffen', 'ein Telefon in jeder Klasse']] ] },
 { kind: 'read', title: 'Čtení s porozuměním', instr: 'Přečti si článek a vyber správnou odpověď.',
   text: `Repair-Café: Reparieren statt wegwerfen
Jeden ersten Samstag im Monat ist das Gemeindehaus in Freiburg-Wiehre voll. Menschen kommen mit kaputten Toastern, Lampen, Fahrrädern und Kleidungsstücken. Im Repair-Café helfen ehrenamtliche Helferinnen und Helfer, die Dinge wieder in Ordnung zu bringen – kostenlos. „Es geht uns nicht nur ums Geld sparen“, sagt Organisator Klaus Meier, ein pensionierter Elektriker. „Wir wollen zeigen, dass man nicht alles sofort neu kaufen muss. Jeder reparierte Toaster ist weniger Müll.“
Die Besucher sollen beim Reparieren dabei sein und mithelfen. So lernen sie, kleine Probleme beim nächsten Mal selbst zu lösen. Etwa zwei Drittel der Gegenstände können repariert werden. Wenn ein Ersatzteil fehlt, bekommen die Besucher eine Liste, wo sie es kaufen können. Wer möchte, kann am Ende etwas in die Spendenkasse werfen. Mit dem Geld kauft das Team neues Werkzeug.`,
   items: [
    ['Wie oft findet das Repair-Café statt?', ['einmal im Monat', 'jeden Samstag', 'zweimal im Jahr']],
    ['Wer repariert die Gegenstände?', ['Freiwillige, die kein Geld dafür bekommen', 'eine Elektrofirma', 'Studenten einer Fachschule']],
    ['Was ist das wichtigste Ziel laut Klaus Meier?', ['weniger Müll zu produzieren', 'neue Geräte zu verkaufen', 'Arbeitsplätze zu schaffen']],
    ['Warum sollen die Besucher mithelfen?', ['Damit sie später selbst reparieren können.', 'Weil es nicht genug Helfer gibt.', 'Weil sie sonst bezahlen müssen.']],
    ['Wofür verwendet das Team die Spenden?', ['für neues Werkzeug', 'für Ersatzteile der Besucher', 'für die Miete']] ] },
 { kind: 'tf', title: 'Pravda, nebo ne?', instr: 'Přečti si příspěvky z diskuse „Soll man im Urlaub erreichbar sein?“. Richtig, nebo falsch?',
   text: `Markus, 41: Ich schaue im Urlaub zweimal am Tag kurz in meine E-Mails. Das beruhigt mich, sonst denke ich die ganze Zeit an die Arbeit.
Sabine, 35: Bei mir ist das Diensthandy im Urlaub aus. Mein Chef weiß das und meine Kollegin vertritt mich. Nur so kann ich mich wirklich erholen.
Jonas, 27: Ich bin selbstständig. Wenn ich nicht erreichbar bin, verliere ich Kunden. Deshalb mache ich lieber öfter kurze Urlaube.`,
   items: [
    ['Markus liest im Urlaub nie E-Mails.', false],
    ['Markus fühlt sich ruhiger, wenn er seine E-Mails kontrolliert.', true],
    ['Sabines Chef ist nicht einverstanden, dass sie nicht erreichbar ist.', false, 'Šéf o tom ví a kolegyně ji zastupuje.'],
    ['Jonas arbeitet für sich selbst.', true, 'selbstständig = OSVČ, pracuje sám na sebe.'],
    ['Jonas macht lieber einen langen Urlaub im Jahr.', false] ] },
 { kind: 'cloze', title: 'Doplňování do textu', instr: 'Vyber slovo, které patří do mezery.',
   text: `Liebe Frau Krüger,
leider kann ich an dem Kurs am Montag nicht teilnehmen, {1} ich einen wichtigen Termin beim Arzt habe. Ich wäre Ihnen dankbar, {2} Sie mir die Unterlagen per E-Mail schicken {3}. Außerdem möchte ich fragen, {4} der Test am nächsten Montag stattfindet. Ich habe mich sehr {5} den Kurs gefreut und hoffe, dass ich nicht zu viel {6}.
Mit freundlichen Grüßen
Tereza Svobodová`,
   items: [
    [['da', 'denn', 'deshalb'], 'da = protože, sloveso na konci.'], [['wenn', 'dass', 'ob']], [['könnten', 'können', 'konnten'], 'Zdvořilá prosba: Konjunktiv II.'],
    [['ob', 'dass', 'wenn'], 'Nepřímá otázka bez tázacího slova → ob.'], [['auf', 'über', 'für']], [['verpasse', 'vermisse', 'verliere'], 'etwas verpassen = něco zmeškat.'] ] },
 { kind: 'mc', title: 'Gramatika a slovní zásoba', instr: 'Vyber správnou možnost.',
   items: [
    ['Das ist der Mann, ___ ich gestern geholfen habe.', ['dem', 'den', 'der'], 'helfen + dativ → dem.'],
    ['Wenn ich mehr Zeit ___, würde ich mehr lesen.', ['hätte', 'habe', 'hatte']],
    ['Das Haus wurde 1905 ___.', ['gebaut', 'bauen', 'baute']],
    ['Ich habe vergessen, die Tür ___.', ['abzuschließen', 'abschließen', 'zu abschließen']],
    ['Trotz ___ Regens sind wir spazieren gegangen.', ['des', 'dem', 'den'], 'trotz + genitiv.'],
    ['Er kam nach Hause, ___ alle schon schliefen.', ['als', 'wenn', 'wann']],
    ['Mit ___ neuen Kollegin verstehe ich mich gut.', ['der', 'die', 'den']],
    ['Ich warte schon seit einer Stunde ___ den Bus.', ['auf', 'für', 'an']] ] }
]});

TEST({ id: 'b1-2', level: 'B1', title: 'Práce, studium a životní prostředí', minutes: 40, parts: [
 { kind: 'listen', title: 'Poslech', instr: 'Poslechni si rozhovor dvou studentů. Vyber správnou odpověď.',
   audio: `Hey Lisa, hast du schon eine Wohnung für das Auslandssemester in Leipzig gefunden? – Noch nicht. Die Zimmer im Studentenwohnheim sind schon alle weg. Ich habe mir gestern ein WG-Zimmer angesehen, aber das war mir zu weit von der Uni entfernt. Fast eine Stunde mit der Straßenbahn! – Und was machst du jetzt? – Eine Freundin hat mir eine Webseite empfohlen, wo Studenten ihre Zimmer für ein paar Monate untervermieten. Morgen schaue ich mir ein Zimmer in der Südvorstadt an. Es kostet dreihundertachtzig Euro, mit Internet. – Das klingt gut. Und wann fängt das Semester an? – Am ersten Oktober, aber vorher gibt es zwei Wochen einen Deutschkurs für internationale Studierende. Den will ich auf jeden Fall machen.`,
   items: [
    ['Warum wohnt Lisa nicht im Studentenwohnheim?', ['Es gibt keine freien Zimmer mehr.', 'Es ist zu teuer.', 'Es ist zu laut.']],
    ['Was war das Problem mit dem WG-Zimmer?', ['Es war zu weit von der Uni.', 'Es war zu klein.', 'Die Mitbewohner waren unfreundlich.']],
    ['Woher hat Lisa den Tipp mit der Webseite?', ['von einer Freundin', 'von der Universität', 'aus der Zeitung']],
    ['Was ist im Preis des Zimmers inklusive?', ['Internet', 'Frühstück', 'ein Parkplatz']],
    ['Was macht Lisa vor dem Semester?', ['einen Deutschkurs', 'ein Praktikum', 'Urlaub']] ] },
 { kind: 'match', title: 'Přiřazování', instr: 'Kdo by měl jít na kterou nabídku? Jedna nabídka zbude.',
   ads: [
    ['A', 'Sommerjob im Freibad: Aufsicht am Becken, Rettungsschwimmer-Schein nötig. Juli–August.'],
    ['B', 'Praktikum in der Redaktion einer Stadtzeitung, 3 Monate, ideal für Studierende der Germanistik oder Medien.'],
    ['C', 'Abendkurs „Buchhaltung für Anfänger“, 10 Abende, mit Zertifikat.'],
    ['D', 'Umweltverein sucht Freiwillige für Baumpflanzaktionen am Wochenende.'],
    ['E', 'Online-Sprachkurs Spanisch A1, flexibel, auch am Handy.'] ],
   items: [
    ['Ondřej studiert Journalistik und möchte Erfahrung sammeln.', 'B'],
    ['Frau Haas will sich beruflich weiterbilden, kann aber nur abends.', 'C'],
    ['Paul ist ein guter Schwimmer und sucht Arbeit in den Ferien.', 'A'],
    ['Mia möchte am Samstag etwas für die Natur tun.', 'D'] ] },
 { kind: 'read', title: 'Čtení s porozuměním', instr: 'Přečti si text a vyber správnou odpověď.',
   text: `Vier-Tage-Woche: Mehr Freizeit, gleiche Leistung?
Seit Anfang des Jahres arbeiten die 60 Angestellten einer Softwarefirma in Köln nur noch vier Tage pro Woche – bei gleichem Gehalt. Die Firma wollte damit vor allem neue Fachkräfte gewinnen, denn gute Programmierer sind schwer zu finden. Nach sechs Monaten zieht die Geschäftsführung eine positive Bilanz: Die Mitarbeitenden sind seltener krank und es haben sich doppelt so viele Menschen beworben wie früher. Allerdings musste die Firma ihre Arbeit besser organisieren. Meetings dürfen jetzt höchstens 30 Minuten dauern und am Vormittag gibt es zwei Stunden, in denen niemand gestört werden darf.
Nicht für alle passt das Modell. Eine Mitarbeiterin aus dem Kundenservice berichtet, dass ihr Arbeitstag jetzt anstrengender ist, weil die Kunden auch am Freitag anrufen. Ihr Team arbeitet deshalb in zwei Gruppen: Die eine hat montags frei, die andere freitags.`,
   items: [
    ['Warum hat die Firma die Vier-Tage-Woche eingeführt?', ['um neue Mitarbeiter zu finden', 'um Geld zu sparen', 'weil die Mitarbeiter es gefordert haben']],
    ['Was ist nach sechs Monaten passiert?', ['Es gibt mehr Bewerbungen.', 'Die Gehälter sind gesunken.', 'Viele Mitarbeiter haben gekündigt.']],
    ['Was hat sich in der Organisation geändert?', ['Meetings sind kürzer.', 'Man arbeitet auch am Samstag.', 'Es gibt keine Meetings mehr.']],
    ['Warum ist es für den Kundenservice schwieriger?', ['Kunden rufen auch am Freitag an.', 'Das Team ist zu klein.', 'Die Kunden sind unzufrieden mit der Software.']],
    ['Wie hat das Kundenservice-Team das Problem gelöst?', ['Es hat an verschiedenen Tagen frei.', 'Es arbeitet weiter fünf Tage.', 'Es hat neue Kollegen eingestellt.']] ] },
 { kind: 'cloze', title: 'Doplňování do textu', instr: 'Vyber slovo, které patří do mezery.',
   text: `Immer mehr Menschen versuchen, im Alltag weniger Plastik zu {1}. Im Supermarkt nehmen sie eigene Taschen mit, {2} sie keine Plastiktüten kaufen müssen. Obst und Gemüse kaufen viele {3} auf dem Markt. Es gibt sogar Läden, {4} man alles ohne Verpackung bekommt. Experten sagen, dass jeder Einzelne viel {5} kann. Aber auch die Industrie {6} mehr Verantwortung übernehmen.`,
   items: [
    [['verbrauchen', 'brauchen', 'gebrauchen']], [['damit', 'um', 'sodass'], 'Účel s jiným podmětem nebo s vedlejší větou: damit.'], [['lieber', 'gern', 'mehr']],
    [['in denen', 'die', 'wo denen'], 'die Läden (mn. č.) → in denen.'], [['bewirken', 'wirken', 'verwirken']], [['sollte', 'soll es', 'sollten'], 'die Industrie (j. č.) → sollte.'] ] },
 { kind: 'mc', title: 'Gramatika a slovní zásoba', instr: 'Vyber správnou možnost.',
   items: [
    ['Ich habe mich ___ die Stelle beworben.', ['um', 'für', 'auf']],
    ['___ er krank war, ging er zur Arbeit.', ['Obwohl', 'Trotzdem', 'Weil']],
    ['Der Brief ___ gestern abgeschickt.', ['wurde', 'würde', 'wird']],
    ['Es ist wichtig, regelmäßig Pausen ___.', ['zu machen', 'machen', 'gemacht']],
    ['Wir haben einen ___ Tag am Meer verbracht.', ['schönen', 'schöne', 'schöner'], 'einen + -en (akuzativ, mužský rod).'],
    ['Er tut so, ___ er nichts wüsste.', ['als ob', 'wie', 'ob']],
    ['Kannst du mir sagen, wann der Zug ___?', ['ankommt', 'kommt an', 'an kommt']],
    ['Ich lasse mein Fahrrad ___.', ['reparieren', 'repariert', 'zu reparieren']] ] }
]});

/* ================= B2 ================= */
TEST({ id: 'b2-1', level: 'B2', title: 'Věda, technologie a společnost', minutes: 45, parts: [
 { kind: 'listen', title: 'Poslech', instr: 'Poslechni si úryvek z přednášky. Vyber správnou odpověď.',
   audio: `Meine Damen und Herren, die künstliche Intelligenz verändert nicht nur die Arbeitswelt, sondern auch die Art, wie wir lernen. Studien zeigen, dass Schülerinnen und Schüler, die KI-gestützte Lernprogramme nutzen, in kurzer Zeit erstaunliche Fortschritte machen können – vorausgesetzt, sie werden dabei von Lehrkräften begleitet. Ohne diese Begleitung besteht die Gefahr, dass Lernende die Antworten der Programme einfach übernehmen, ohne sie zu hinterfragen. Entscheidend ist daher nicht die Technologie selbst, sondern die Fähigkeit, Informationen kritisch zu bewerten. Diese sogenannte Medienkompetenz sollte meiner Ansicht nach bereits in der Grundschule vermittelt werden. Bislang ist sie in den meisten Bundesländern jedoch kein eigenes Schulfach.`,
   items: [
    ['Unter welcher Bedingung bringen KI-Lernprogramme gute Ergebnisse?', ['wenn Lehrkräfte die Lernenden begleiten', 'wenn sie täglich genutzt werden', 'wenn sie kostenlos sind']],
    ['Welche Gefahr sieht der Redner?', ['Lernende übernehmen Antworten unkritisch.', 'Lehrkräfte verlieren ihre Arbeit.', 'Die Programme sind zu schwierig.']],
    ['Was ist laut dem Redner am wichtigsten?', ['Informationen kritisch bewerten zu können', 'die neueste Technologie zu kaufen', 'mehr Unterrichtsstunden']],
    ['Ab wann sollte Medienkompetenz unterrichtet werden?', ['ab der Grundschule', 'ab dem Gymnasium', 'erst an der Universität']],
    ['Wie ist die aktuelle Situation?', ['Medienkompetenz ist meist kein eigenes Fach.', 'Alle Bundesländer haben ein Fach Medienkompetenz.', 'KI ist an Schulen verboten.']] ] },
 { kind: 'read', title: 'Čtení s porozuměním', instr: 'Přečti si komentář a vyber správnou odpověď.',
   text: `Die Stadt der kurzen Wege
Wer in einer modernen Großstadt lebt, verbringt im Durchschnitt mehr als eine Stunde täglich im Verkehr. Das Konzept der „15-Minuten-Stadt“ will das ändern: Alles, was man im Alltag braucht – Arbeit, Schule, Einkauf, Ärzte, Grünflächen –, soll innerhalb von 15 Minuten zu Fuß oder mit dem Fahrrad erreichbar sein. Paris gilt als Vorreiter: Dort wurden in den letzten Jahren zahlreiche Straßen in Fahrradwege umgewandelt und Schulhöfe nach dem Unterricht für die Nachbarschaft geöffnet.
Kritiker befürchten allerdings, dass die Mieten in den aufgewerteten Vierteln steigen und sich ärmere Familien das Leben dort bald nicht mehr leisten können. Zudem lasse sich das Modell nicht ohne Weiteres auf ländliche Regionen übertragen, wo Geschäfte und Arztpraxen seit Jahren schließen. Befürworter halten dagegen, dass gerade die Wiederbelebung lokaler Zentren auch kleineren Gemeinden zugutekommen könnte. Unbestritten ist: Ohne eine kluge Stadtplanung, die soziale Folgen von Anfang an mitdenkt, wird die Idee kaum funktionieren.`,
   items: [
    ['Was ist das Ziel der „15-Minuten-Stadt“?', ['Wichtige Orte sollen nah und ohne Auto erreichbar sein.', 'Jeder soll in 15 Minuten zur Arbeit fahren können.', 'Städte sollen kleiner werden.']],
    ['Was hat Paris unter anderem gemacht?', ['Schulhöfe für Anwohner geöffnet', 'Autos komplett verboten', 'neue Autobahnen gebaut']],
    ['Was befürchten Kritiker?', ['steigende Mieten', 'mehr Verkehr', 'weniger Grünflächen']],
    ['Warum ist das Modell auf dem Land schwierig?', ['Dort schließen viele Geschäfte und Praxen.', 'Dort gibt es zu viele Radwege.', 'Die Menschen dort wollen es nicht.']],
    ['Welches Fazit zieht der Autor?', ['Die soziale Seite muss von Anfang an berücksichtigt werden.', 'Das Konzept ist gescheitert.', 'Nur Großstädte sollten es umsetzen.']] ] },
 { kind: 'tf', title: 'Pravda, nebo ne?', instr: 'Přečti si úryvek z pracovního řádu firmy. Richtig, nebo falsch?',
   text: `Regelung zum mobilen Arbeiten
Beschäftigte können nach Absprache mit der jeweiligen Führungskraft bis zu drei Tage pro Woche mobil arbeiten. Voraussetzung ist, dass die Erreichbarkeit während der Kernarbeitszeit von 9 bis 15 Uhr gewährleistet ist. Die Teilnahme an Teambesprechungen, die in der Regel dienstags stattfinden, ist vor Ort verpflichtend. Für die Ausstattung des häuslichen Arbeitsplatzes erhalten Beschäftigte einmalig einen Zuschuss von 300 Euro. Eine Arbeit aus dem Ausland ist nur in Ausnahmefällen und mit Zustimmung der Personalabteilung möglich.`,
   items: [
    ['Jeder Mitarbeiter darf ohne Absprache drei Tage zu Hause arbeiten.', false, 'Je potřeba domluva s vedoucím (nach Absprache).'],
    ['Zwischen 9 und 15 Uhr muss man erreichbar sein.', true],
    ['An den Teambesprechungen kann man online teilnehmen.', false, 'vor Ort verpflichtend = povinně osobně.'],
    ['Für Möbel oder Technik zu Hause gibt es einmal 300 Euro.', true],
    ['Aus dem Ausland zu arbeiten ist grundsätzlich verboten.', false, 'Jen výjimečně a se souhlasem personálního oddělení.'] ] },
 { kind: 'cloze', title: 'Doplňování do textu', instr: 'Vyber slovo, které patří do mezery.',
   text: `Die Zahl der Menschen, die ihren Arbeitsweg mit dem Fahrrad zurücklegen, ist in den letzten Jahren deutlich {1}. Dies ist nicht {2} auf den Ausbau der Radwege zurückzuführen, sondern auch auf die Verbreitung von E-Bikes. {3} Experten könnte der Anteil des Radverkehrs bis 2035 verdoppelt werden, {4} die Städte weiter investieren. Allerdings {5} noch zahlreiche Probleme gelöst werden, etwa die mangelnde Sicherheit an Kreuzungen. Es {6} sich jedoch, dass die Entwicklung kaum aufzuhalten ist.`,
   items: [
    [['gestiegen', 'gestiegt', 'gesteigert']], [['nur', 'eben', 'kaum']], [['Laut', 'Nach dem', 'Wegen']],
    [['sofern', 'damit', 'obwohl'], 'sofern = pokud, za předpokladu, že.'], [['müssen', 'muss', 'müsste']], [['zeigt', 'scheint', 'weist']] ] },
 { kind: 'mc', title: 'Gramatika a slovní zásoba', instr: 'Vyber správnou možnost.',
   items: [
    ['Der Minister sagte, er ___ von dem Problem nichts gewusst.', ['habe', 'hat', 'hätte gehabt'], 'Nepřímá řeč: Konjunktiv I.'],
    ['Hätte ich das gewusst, ___ ich früher gekommen.', ['wäre', 'würde', 'hätte']],
    ['Die ___ Maßnahmen haben nicht gewirkt.', ['ergriffenen', 'ergreifenden', 'ergriffen'], 'Participiální konstrukce: ergriffene = přijatá (opatření).'],
    ['Je früher wir anfangen, ___ schneller sind wir fertig.', ['desto', 'als', 'so']],
    ['Der Vertrag muss bis Freitag ___ werden.', ['unterschrieben', 'unterschreiben', 'unterschrieb']],
    ['Er dürfte jetzt schon zu Hause ___.', ['sein', 'ist', 'gewesen'], 'dürfte + infinitiv = pravděpodobně.'],
    ['Die Entscheidung wurde ___ der hohen Kosten verschoben.', ['aufgrund', 'trotz', 'statt']],
    ['Das Problem lässt sich leicht ___.', ['lösen', 'gelöst', 'zu lösen'], 'sich lassen + infinitiv = dá se.'] ] }
]});

TEST({ id: 'b2-2', level: 'B2', title: 'Ekonomika, kultura a zdraví', minutes: 45, parts: [
 { kind: 'listen', title: 'Poslech', instr: 'Poslechni si rozhovor z rozhlasu. Vyber správnou odpověď.',
   audio: `Frau Doktor Weiß, Sie beschäftigen sich seit Jahren mit dem Thema Schlaf. Schlafen die Deutschen zu wenig? – Ja, etwa ein Drittel der Erwachsenen schläft regelmäßig weniger als sechs Stunden. Das ist auf Dauer zu wenig. – Woran liegt das? – Ein Hauptgrund ist, dass viele abends noch lange auf Bildschirme schauen. Das blaue Licht signalisiert dem Gehirn, dass es noch Tag ist. Hinzu kommt Stress im Beruf. – Was raten Sie? – Mindestens eine Stunde vor dem Schlafengehen sollte man auf Handy und Laptop verzichten. Außerdem hilft es, jeden Tag zur gleichen Zeit aufzustehen, auch am Wochenende. Von Schlaftabletten rate ich dagegen ab, weil sie das Problem nicht lösen und abhängig machen können.`,
   items: [
    ['Wie viele Erwachsene schlafen weniger als sechs Stunden?', ['etwa ein Drittel', 'etwa die Hälfte', 'fast alle']],
    ['Warum stört das Licht der Bildschirme?', ['Das Gehirn denkt, es sei noch Tag.', 'Es macht die Augen müde.', 'Es ist zu hell im Zimmer.']],
    ['Was nennt die Expertin als weiteren Grund?', ['beruflichen Stress', 'zu viel Kaffee', 'laute Nachbarn']],
    ['Was empfiehlt sie?', ['jeden Tag zur gleichen Zeit aufzustehen', 'am Wochenende länger zu schlafen', 'abends Sport zu treiben']],
    ['Was hält sie von Schlaftabletten?', ['Sie rät davon ab.', 'Sie empfiehlt sie bei Stress.', 'Sie hält sie für harmlos.']] ] },
 { kind: 'match', title: 'Přiřazování', instr: 'Který titulek patří ke kterému krátkému článku? Jeden titulek zbude.',
   ads: [
    ['A', 'Mehr Geld für weniger Arbeit?'],
    ['B', 'Museen öffnen ihre Türen bis Mitternacht'],
    ['C', 'Lebensmittelpreise belasten Haushalte'],
    ['D', 'Start-up setzt auf gebrauchte Smartphones'],
    ['E', 'Ärztemangel auf dem Land verschärft sich'] ],
   items: [
    ['In vielen Dörfern findet sich kein Nachfolger für Hausärzte, die in Rente gehen. Patienten müssen oft weite Strecken fahren.', 'E'],
    ['Ein junges Unternehmen aus Berlin repariert alte Handys und verkauft sie mit zwei Jahren Garantie weiter.', 'D'],
    ['Bei der „Langen Nacht“ können Besucher am Samstag über 70 Ausstellungen mit nur einem Ticket besuchen.', 'B'],
    ['Familien geben im Supermarkt heute fast ein Viertel mehr aus als vor drei Jahren.', 'C'] ] },
 { kind: 'read', title: 'Čtení s porozuměním', instr: 'Přečti si text a vyber správnou odpověď.',
   text: `Teilen statt besitzen
Bohrmaschinen werden im Durchschnitt nur wenige Minuten in ihrem ganzen Leben benutzt – und trotzdem steht in fast jedem Haushalt eine. Genau hier setzt die sogenannte Sharing Economy an: Statt Dinge zu kaufen, leiht man sie sich bei Bedarf. Was mit Carsharing begann, umfasst heute Werkzeuge, Kleidung, Spielzeug und sogar Gärten.
Die Vorteile liegen auf der Hand: Man spart Geld und Platz, und es werden weniger Ressourcen verbraucht. Doch Studien zeigen ein gemischtes Bild. So nutzen manche Menschen Carsharing nicht statt des eigenen Autos, sondern statt Bus und Bahn – was der Umwelt eher schadet. Zudem sind viele kommerzielle Plattformen weniger am Teilen als am Gewinn interessiert. Kritiker bemängeln, dass auf diese Weise Arbeitsplätze ohne soziale Absicherung entstehen.
Ob das Teilen die Welt tatsächlich nachhaltiger macht, hängt also weniger von der Idee selbst ab als davon, wie sie umgesetzt wird.`,
   items: [
    ['Wozu dient das Beispiel der Bohrmaschine?', ['Es zeigt, dass viele Dinge selten benutzt werden.', 'Es zeigt, dass Werkzeug teuer ist.', 'Es zeigt, wie man richtig bohrt.']],
    ['Welchen Vorteil der Sharing Economy nennt der Text?', ['Man spart Geld und Platz.', 'Man bekommt bessere Produkte.', 'Man lernt neue Leute kennen.']],
    ['Warum ist Carsharing nicht immer umweltfreundlich?', ['Manche nutzen es statt öffentlicher Verkehrsmittel.', 'Die Autos sind meist alt.', 'Die Autos fahren mit Diesel.']],
    ['Was kritisieren manche an kommerziellen Plattformen?', ['fehlende soziale Absicherung der Arbeitenden', 'zu niedrige Preise', 'zu viele Regeln']],
    ['Was ist die Hauptaussage des Textes?', ['Es kommt darauf an, wie die Idee umgesetzt wird.', 'Teilen ist immer besser als Kaufen.', 'Die Sharing Economy hat keine Zukunft.']] ] },
 { kind: 'cloze', title: 'Doplňování do textu', instr: 'Vyber slovo, které patří do mezery.',
   text: `Sehr geehrte Damen und Herren,
{1} Ihre Anzeige vom 3. Mai bewerbe ich mich um die Stelle als Projektassistentin. {2} meines Studiums habe ich bereits zwei Praktika im Bereich Eventmanagement absolviert. Dabei konnte ich lernen, auch unter Zeitdruck den Überblick zu {3}. Besonders reizt mich an Ihrer Firma, {4} Sie internationale Projekte betreuen. Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr {5}. Für Rückfragen {6} ich Ihnen jederzeit gern zur Verfügung.
Mit freundlichen Grüßen`,
   items: [
    [['Auf', 'Für', 'Nach']], [['Während', 'Trotz', 'Seit']], [['behalten', 'halten', 'erhalten'], 'den Überblick behalten = neztratit přehled.'],
    [['dass', 'ob', 'weil']], [['freuen', 'erfreuen', 'gefreut']], [['stehe', 'bin', 'liege'], 'zur Verfügung stehen = být k dispozici.'] ] },
 { kind: 'mc', title: 'Gramatika a slovní zásoba', instr: 'Vyber správnou možnost.',
   items: [
    ['Es wird behauptet, die Firma ___ in Schwierigkeiten.', ['sei', 'ist gewesen', 'wäre gewesen']],
    ['___ des schlechten Wetters fand das Konzert statt.', ['Trotz', 'Wegen', 'Dank']],
    ['Der Antrag ist bis Ende des Monats ___.', ['einzureichen', 'eingereicht', 'einreichen'], 'sein + zu-infinitiv = musí se.'],
    ['Weder mein Bruder ___ ich haben Zeit.', ['noch', 'oder', 'und']],
    ['Er hat die Prüfung bestanden, ___ er kaum gelernt hat.', ['obwohl', 'trotzdem', 'dennoch']],
    ['Das Thema wurde in der Sitzung zur Sprache ___.', ['gebracht', 'gekommen', 'gestellt']],
    ['Sie hätte das Angebot annehmen ___.', ['sollen', 'gesollt', 'sollte']],
    ['Die Preise sind im letzten Jahr um 5 Prozent ___.', ['gestiegen', 'gestellt', 'erhoben']] ] }
]});
