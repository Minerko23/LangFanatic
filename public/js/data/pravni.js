/* Právní stránky: Zásady ochrany osobních údajů (/ochrana-soukromi) Podmínky (/podminky) a Kontakt (/impressum).
   Údaje provozovatele se mění jen v objektu OP níže, propíšou se do obou stránek i do patičky.
   POZOR: položky v hranatých závorkách [DOPLNIT …] musí provozovatel vyplnit před zveřejněním. */
(() => {
  const LF = (window.LF = window.LF || {});
  const OP = LF.operator = {
    name: 'David Rauk',
    address: 'An der Ziegenbuche 6, 31848 Bad Münder, Německo', // adresa, kam chodí pošta (povinná v Impressu)
    id: '', // IČO nebo německé Steuernummer/USt-IdNr., pokud je; jinak nech prázdné
    email: 'langfanatic@outlook.com'
  };
  const mail = OP.email.includes('@') ? `<a href="mailto:${OP.email}">${OP.email}</a>` : OP.email;
  const opBox = `<div class="card legal-op"><p><b>Provozovatel:</b> ${OP.name}${OP.address ? `<br><b>Adresa:</b> ${OP.address}` : ''}${OP.id ? `<br><b>IČO / daňové číslo:</b> ${OP.id}` : ''}<br><b>E-mail:</b> ${mail}</p></div>`;
  const UPDATED = '26. 12. 2026';

  LF.legal = {
    'ochrana-soukromi': {
      title: 'Zásady ochrany osobních údajů',
      lead: 'Co o tobě LangFanatic ukládá, proč, jak dlouho a jaká máš práva. Bez právničiny, ale úplně.',
      html: `${opBox}
<p>Správcem tvých osobních údajů je provozovatel uvedený výše. S čímkoli kolem osobních údajů mi napiš na e-mail ${mail}.</p>

<h2>Krátce</h2>
<ul>
  <li>Učit se dá bez účtu. Pak tvůj pokrok zůstává jen v tvém prohlížeči a my o tobě nic nevíme.</li>
  <li>Nepoužíváme reklamní ani sledovací cookies, Google Analytics ani Facebook Pixel. Proto po tobě nechceme souhlas s cookies.</li>
  <li>Údaje nikomu neprodáváme. Pomáhají nám jen služby nutné pro chod webu (Cloudflare, u přihlášení Google).</li>
  <li>Údaje z účtu si můžeš kdykoli stáhnout nebo je i s účtem smazat v <a href="/ucet">Můj účet</a>.</li>
</ul>

<h2>Co ukládáme a proč</h2>
<h3>1. Účet</h3>
<p>Když si vytvoříš účet, ukládáme jméno, e-mail, heslo (jen jako bezpečný otisk, samotné heslo neznáme), datum registrace a tvůj pokrok v učení (XP, výsledky cvičení, testů a her, naučená slovíčka, úroveň). Při přihlášení přes Google navíc dostaneme od Googlu tvoje jméno, e-mail, identifikátor účtu Google a odkaz na profilový obrázek.</p>
<p>U přihlášených uživatelů si web také pamatuje, kdy jsi byl(a) naposledy aktivní, ve které části webu a kdy jsi naposledy získal(a) body. Každý záznam přepíše ten předchozí, historii nevedeme. Lektor díky tomu vidí, kdo je zrovna na webu a kdo se učí.</p>
<p><b>Proč:</b> abychom ti mohli poskytovat účet a ukládat pokrok, o který sis řekl(a) (plnění smlouvy, čl. 6 odst. 1 písm. b) GDPR). <b>Jak dlouho:</b> dokud účet nesmažeš.</p>

<h3>2. Žebříček a diskuze</h3>
<p>V žebříčku se ostatním ukazuje tvoje křestní jméno s iniciálou příjmení a počet bodů s hodností, nebo rekord ve hře. U příspěvků v <a href="/diskuze">diskuzi</a> se zobrazuje tvoje jméno a profilový obrázek a příspěvek si může přečíst kdokoli na internetu. Ukládáme také, čemu jsi dal(a) „líbí se“ a které příspěvky jsi nahlásil(a).</p>
<p><b>Proč:</b> jsou to funkce, které používáš (plnění smlouvy) a ochrana diskuze před nevhodným obsahem (oprávněný zájem, čl. 6 odst. 1 písm. f) GDPR). <b>Jak dlouho:</b> příspěvek můžeš kdykoli smazat, se smazáním účtu zmizí všechny.</p>

<h3>3. Rezervace doučování</h3>
<p>Při rezervaci ukládáme jméno, e-mail, úroveň, poznámku a termín. Pošleme ti potvrzení e-mailem a lektorovi upozornění.</p>
<p><b>Proč:</b> abychom se mohli domluvit a doučování uskutečnit (plnění smlouvy). <b>Jak dlouho:</b> nejdéle 3 roky od termínu kvůli případným reklamacím, potom se jméno, e-mail i poznámka smažou samy. Platí to i po smazání účtu, o dřívější smazání mi můžeš napsat. Pokud jde o placenou hodinu, uchováváme doklady o platbě tak dlouho, jak ukládají daňové předpisy.</p>

<h3>4. Statistika návštěvnosti</h3>
<p>Počítáme jen, kolik návštěv bylo v daný den z které země a města. Město odhadne náš poskytovatel Cloudflare z IP adresy, my IP adresu neukládáme a jednotlivé návštěvníky nerozlišujeme. Započítá se jen příchod na web odjinud, do prohlížeče se kvůli tomu nic neukládá.</p>
<p><b>Proč:</b> abychom věděli, jestli web někdo používá a odkud (oprávněný zájem). <b>Jak dlouho:</b> jde o anonymní součty.</p>

<h3>5. Technické záznamy</h3>
<p>Při každém načtení stránky zpracovává Cloudflare tvoji IP adresu a údaje o prohlížeči, aby ti mohl stránku doručit a chránit web před útoky. Chybové záznamy serveru se uchovávají jen několik dní.</p>
<p>Při přihlášení, registraci a rezervaci si na chvíli uložíme otisk IP adresy a počet pokusů, u přihlášení i v kombinaci se zadaným e-mailem. Samotnou IP adresu do databáze neukládáme. Brání to hádání hesel a hromadným falešným rezervacím. Limit platí 15 minut až jeden den a potom se záznam smaže.</p>
<p><b>Proč:</b> bez toho web nefunguje a nebyl by bezpečný (oprávněný zájem).</p>

<h3>6. Výslovnost s mikrofonem</h3>
<p>Rozpoznávání řeči v cvičení <a href="/cviceni/vyslovnost">Výslovnost</a> dělá tvůj prohlížeč. Chrome a Edge k tomu posílají nahrávku na servery Googlu nebo Microsoftu, Safari na servery Applu, podle jejich vlastních zásad. LangFanatic nahrávku nedostává ani neukládá. Mikrofon se zapne jen po tvém klepnutí a prohlížeč se tě nejdřív zeptá na povolení.</p>

<h3>7. Překladač z fotky</h3>
<p>Fotku v <a href="/foto-prekladac">překladači</a> nejdřív zmenší tvůj prohlížeč, čímž z ní zmizí i údaj o místě a čase pořízení. Pak ji pošle na náš server a text z ní přečte umělá inteligence ve službě Cloudflare Workers AI. Fotku ani přečtený text neukládáme. Cloudflare podle svých podmínek obsah po zpracování neuchovává a nepoužívá ho k učení umělé inteligence. Ukládáme jen to, kolik fotek jsi v daný den nechal(a) přeložit, kvůli dennímu limitu. Slovíčka, která si z překladu uložíš, jsou součástí tvého pokroku v učení.</p>
<p>Na fotce mohou být osobní údaje, třeba v dopise z úřadu. Jména, adresy a čísla dokladů nebo účtů prosím před focením zakryj a nefoť doklady ani cizí dopisy bez souhlasu.</p>
<p><b>Proč:</b> abychom ti mohli fotku přeložit, o což sis řekl(a) (plnění smlouvy), a aby službu nikdo nezneužíval (oprávněný zájem). <b>Jak dlouho:</b> fotka jen po dobu zpracování, denní počet několik dní, uložená slovíčka, dokud je nebo účet nesmažeš.</p>

<h2>Cookies a úložiště v prohlížeči</h2>
<p>Používáme jen to, bez čeho web nefunguje tak, jak sis vyžádal(a). Na to podle zákona o elektronických komunikacích a směrnice ePrivacy souhlas potřeba není.</p>
<ul>
  <li><code>lf_session</code> (cookie, 60 dní): drží tě přihlášeného. Vzniká jen po přihlášení.</li>
  <li><code>lf_oauth</code> (cookie, 10 minut): ochrana při přihlášení přes Google.</li>
  <li>Místní úložiště prohlížeče (localStorage): tvůj pokrok, nastavení úrovně, světlého nebo tmavého režimu a směru překladu fotek a počet cvičení bez účtu. Zůstává jen ve tvém zařízení, dokud se nepřihlásíš, a smažeš ho v <a href="/pokrok">Můj pokrok</a> nebo v nastavení prohlížeče.</li>
  <li>Úložiště do zavření okna (sessionStorage): stránka, na kterou se máš vrátit po přihlášení.</li>
</ul>
<p>Písma i obrázky načítáme z vlastního serveru, takže tvůj prohlížeč při běžném prohlížení nekontaktuje Google ani jiné cizí služby. Fotky měst na mapách v zeměpisu pocházejí z Wikimedia Commons, ale stahuje je náš server, tvůj prohlížeč se s Wikimedií nespojuje. Odkaz na autora a licenci u fotky vede na Wikimedia Commons až po kliknutí. Odkazy na Instagram vedou ven, Instagram se načte až po kliknutí.</p>

<h2>Kdo nám pomáhá (zpracovatelé)</h2>
<ul>
  <li><b>Cloudflare, Inc.</b>: hosting webu, databáze, rozesílání e-mailů, čtení fotek v překladači a ochrana před útoky. Data jsou uložena v datových centrech Cloudflare, i mimo EU. Cloudflare je certifikován v rámci EU-US Data Privacy Framework a má se zpracovateli uzavřené standardní smluvní doložky.</li>
  <li><b>Google Ireland Ltd. / Google LLC</b>: jen pokud se přihlásíš přes Google. Google je také certifikován v rámci EU-US Data Privacy Framework.</li>
</ul>

<h2>Děti a mladiství</h2>
<p>Web je určený i studentům. Pokud je ti méně než 15 let, založ si účet a rezervuj doučování prosím jen se souhlasem rodiče. Placené doučování pro nezletilé domlouvám vždy i s rodičem. Rodič mi může kdykoli napsat a nechat účet dítěte smazat.</p>

<h2>Tvoje práva</h2>
<p>Máš právo na přístup ke svým údajům a jejich přenos (tlačítko <b>Stáhnout moje údaje</b> v <a href="/ucet">Můj účet</a>), na opravu, na výmaz (tlačítko <b>Smazat účet</b>), na omezení zpracování a právo vznést námitku proti zpracování na základě oprávněného zájmu. Stačí napsat na ${mail}, odpovím nejpozději do měsíce.</p>
<p>Pokud si myslíš, že s údaji nakládáme špatně, můžeš si stěžovat u <a href="https://uoou.gov.cz" rel="noopener">Úřadu pro ochranu osobních údajů</a> nebo u dozorového úřadu v zemi, kde žiješ.</p>
<p class="muted small">Poslední změna: ${UPDATED}</p>`
    },

    impressum: {
      title: 'Kontakt a provozovatel (Impressum)',
      lead: 'Kdo za webem LangFanatic stojí a jak se se mnou spojíš.',
      html: `<p class="muted small">Angaben gemäß § 5 DDG</p>
${opBox}
<p>Na e-mail odpovídám česky, německy i anglicky. Doučování na webu nabízím sám, ceny a pravidla najdeš v <a href="/podminky#doucovani">podmínkách</a>.</p>
<p>Jak zacházím s osobními údaji, popisují <a href="/ochrana-soukromi">zásady ochrany osobních údajů</a>. Nevhodný příspěvek v diskuzi nahlas tlačítkem <b>Nahlásit</b>, nebo mi napiš.</p>
<p class="muted small">Poslední změna: ${UPDATED}</p>`
    },

    podminky: {
      title: 'Podmínky užívání a doučování',
      lead: 'Pravidla pro používání webu, diskuze a rezervaci doučování.',
      html: `${opBox}

<h2>Užívání webu</h2>
<ul>
  <li>LangFanatic je zdarma. Obsah připravujeme pečlivě, ale nemůžeme zaručit, že je bez chyb nebo že web poběží vždy. Když najdeš chybu, napiš nám.</li>
  <li><a href="/foto-prekladac">Překladač z fotky</a> používá umělou inteligenci a může se splést. Nespoléhej na něj u alergií, léků, smluv ani úředních lhůt, tam si text ověř u obsluhy, úřadu nebo překladatele.</li>
  <li>Texty, cvičení, obrázky a materiály ke stažení jsou chráněné autorským právem. Pro vlastní učení a výuku je klidně používej, jejich další šíření nebo prodej bez souhlasu není dovolené.</li>
  <li>Účet je osobní. Heslo nikomu nedávej. Účet si můžeš kdykoli smazat v <a href="/ucet">Můj účet</a>. Účet, který porušuje tato pravidla, můžeme zablokovat nebo smazat.</li>
  <li>Pokud je ti méně než 15 let, používej účet se souhlasem rodiče.</li>
</ul>

<h2 id="diskuze">Pravidla diskuze</h2>
<ul>
  <li>Piš slušně. Zakázané jsou urážky, výhrůžky, nenávist, spam, reklama, cizí osobní údaje a cokoli nezákonného.</li>
  <li>Za svoje příspěvky odpovídáš ty. Příspěvky jsou veřejné.</li>
  <li>Nevhodný příspěvek nahlas tlačítkem <b>Nahlásit</b> u příspěvku, nebo napiš na ${mail} s odkazem a důvodem. Po třech nahlášeních se příspěvek automaticky skryje, dokud ho lektor nezkontroluje.</li>
  <li>Příspěvek, který porušuje tato pravidla, můžeme skrýt nebo smazat. Autorovi na požádání vysvětlíme proč a může se proti tomu ozvat na stejném e-mailu.</li>
  <li>Kontaktní místo pro úřady i uživatele podle nařízení o digitálních službách (DSA): ${mail}, komunikujeme česky, německy nebo anglicky.</li>
</ul>

<h2 id="doucovani">Doučování</h2>
<ul>
  <li>Doučování vede ${OP.name}. Lekce trvá 60 minut. Jestli proběhne online, nebo jinak, si domluvíme e-mailem.</li>
  <li><b>První hodina je zdarma.</b> Každá další stojí <b>250 Kč nebo 10 €</b>. Ceny jsou konečné, provozovatel není plátce DPH.</li>
  <li>Rezervace v kalendáři je nezávazná a nevzniká jí povinnost platit. Smlouva o placené hodině vzniká, až když si ji potvrdíme e-mailem, kde se domluvíme i na způsobu platby: převodem po hodině.</li>
  <li><b>Zrušení:</b> termín můžeš zrušit nebo přesunout odpovědí na potvrzovací e-mail. Zrušení i méně než 24 hodin předem je bez poplatku.</li>
  <li><b>Odstoupení od smlouvy:</b> placenou hodinu objednanou na dálku můžeš zrušit bez udání důvodu do 14 dnů od jejího potvrzení. Pokud chceš, aby hodina proběhla už v této lhůtě, výslovně o to žádáš, a jakmile proběhne celá, právo odstoupit u ní zaniká. Odstoupit můžeš e-mailem na ${mail}, peníze za neodučenou hodinu vrátím do 14 dnů. Můžeš použít tenhle text, ale nemusíš: <i>„Oznamuji, že odstupuji od smlouvy o doučování němčiny. Termín hodiny: … Datum objednání: … Jméno: … Datum: …“</i> Přijetí ti hned potvrdím e-mailem.</li>
  <li><b>Reklamace a stížnosti:</b> napiš na ${mail}, vyřídím je do 30 dnů. Pokud se nedohodneme, můžeš se jako spotřebitel obrátit na <a href="https://portal.gov.cz/sluzby-vs/S6120" rel="noopener">Českou obchodní inspekci</a> (mimosoudní řešení sporů).</li>
  <li>Nezletilým doučování domlouvám vždy i s rodičem, placenou hodinu potvrzuje rodič.</li>
</ul>
<p class="muted small">Poslední změna: ${UPDATED}</p>`
    }
  };
})();
