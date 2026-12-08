# LangFanatic – němčina od A1 do B2

Webová aplikace pro výuku němčiny v češtině:

- **Gramatika** – 38 témat (A1–B2) s výkladem, tabulkami, příklady s výslovností a interaktivními cvičeními
- **Slovíčka** – 27 tematických okruhů (~500 slov) se členy v barvách, kartičkami, kvízem, psaním a trenažérem der/die/das
- **Trenažéry** – souhrnné testy podle úrovně, časování, préteritum/perfektum nepravidelných sloves, mix slovíček
- **Tabulka sloves** – ~80 nejdůležitějších sloves s tvary
- **Značka** – logo, barvy, písmo a ikony (viz BRAND.md a stránka #/znacka)
- **Pokrok** – XP, série dní, skóre témat (ukládá se v prohlížeči, lze zálohovat do souboru)

Čistý HTML/CSS/JS bez build kroku. Vše je ve složce `public/`.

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
- Slovíčka: `public/js/data/vocab-*.js` – řádek `německy | množné č. | česky | příklad`
- Slovesa: `public/js/data/verbs.js`
