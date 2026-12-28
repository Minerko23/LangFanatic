# LangFanatic – němčina od A1 do B2

Webová aplikace pro výuku němčiny v češtině:

- **Gramatika** – 38 témat (A1–B2) s výkladem, tabulkami, příklady s výslovností a interaktivními cvičeními
- **Slovíčka** – 27 tematických okruhů (~500 slov) se členy v barvách, kartičkami, kvízem, psaním a trenažérem der/die/das
- **Trenažéry** – souhrnné testy podle úrovně, časování, préteritum/perfektum nepravidelných sloves, mix slovíček
- **Tabulka sloves** – ~80 nejdůležitějších sloves s tvary
- **Značka** – logo, barvy, písmo a ikony (viz BRAND.md a stránka #/znacka)
- **Odměny za XP** – 16 hodností s medailemi, rámečky, klobouky, tapetami a diplomem (`/odmeny`, obsah v `public/js/data/odmeny.js`)
- **Pokrok** – XP, série dní, skóre témat (ukládá se v prohlížeči, lze zálohovat do souboru)

Čistý HTML/CSS/JS. Vše je ve složce `public/`.

## Stránky pro vyhledávače (SEO)

Každé téma má vlastní adresu (`/slovicka/jidlo`, `/gramatika/perfektum`, `/situace/restaurace`, `/zemepis/rakousko`…) se svým titulkem, popisem a obsahem přímo v HTML. Tyto stránky a `sitemap.xml` generuje skript:

```bash
node scripts/build-pages.mjs
```

Spouští se sám při `npx wrangler deploy` (nastavení `build` ve `wrangler.jsonc`). Po přidání obsahu do `public/js/data/` ho můžeš pustit i ručně a výsledek commitnout. Titulky a popisy se upravují v `public/js/seo.js`.

Skript zároveň rozdělí data pro prohlížeč: `js/lf-data.js` (vše kromě seznamů slov, načítá každá stránka) a `js/lf-words.js` (slova a varianty dialogů, stahuje se jen pro stránky, které je potřebují; seznam stránek bez slov je `WORDLESS` v `app.js` i v `build-pages.mjs`). Skriptům a stylům doplní do `?v=` otisk obsahu, takže verze se už nemusí zvedat ručně a prohlížeč si je může uložit natrvalo (`public/_headers`).

Obrázek náhledu pro sdílení (`public/og/langfanatic.jpg`, 1200 × 630) je společný pro celý web a vytváří ho `node scripts/build-og.mjs` (potřebuje Playwright, při nasazení se nespouští). Staré odkazy s mřížkou (`#/slovicka/jidlo`) dál fungují, aplikace je převede na nové adresy.

## Spuštění lokálně

```bash
cd public && python3 -m http.server 8000
# nebo: npx wrangler dev
```

## Nasazení na Cloudflare

Projekt obsahuje `wrangler.jsonc` (Workers se statickými soubory ze složky `public/`).

**Varianta A – Workers (doporučeno):** Cloudflare dashboard → *Workers & Pages* → *Create* → *Import a repository* → vyber `LangFanatic`.
Build command nech prázdný, deploy command `npx wrangler deploy`. Každý push do produkční větve se nasadí automaticky.

**Varianta B – Pages:** *Workers & Pages* → *Create* → *Pages* → *Connect to Git* → `LangFanatic`.
Framework preset: *None*, build command prázdný, **build output directory: `public`**.

## Přidání obsahu

- Gramatika: `public/js/data/grammar-*.js` – pomocné funkce `C()` (výběr), `I()` (doplň), `O()` (seřaď), `M()` (spoj) viz `core.js`
- Nadpisy úloh (o čem otázka je): `public/js/data/ulohy.js`. Nové téma gramatiky tam potřebuje řádek a výjimky se řídí pořadím úloh.
- Slovíčka: `public/js/data/vocab-*.js` – řádek `německy | množné č. | česky | příklad`
- Slovesa: `public/js/data/verbs.js`
- Kresby na kartách a barvy rodů v tabulkách: `public/js/data/ilustrace.js` (klíč = název ikony; bez kresby se ukáže malá ikona)
- Nahrávky (dialogy a fráze v situacích, poslechy v testech): po změně nebo přidání textu namluv nové věty podle `scripts/hlasy/nahraj.py`. Obsazení hlasů je ve `scripts/hlasy/obsazeni.json`. Věta bez nahrávky se přečte hlasem prohlížeče.
