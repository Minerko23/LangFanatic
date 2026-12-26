/* Obrázky náhledu pro sdílení (og:image, 1200 × 630) – pro každou stránku ze sitemap.xml jeden JPG
 * v public/og/ (úvod = og/uvod.jpg, /slovicka/jidlo = og/slovicka/jidlo.jpg).
 *
 * Titulek, úroveň a popis bere z už vygenerovaných stránek, proto nejdřív:
 *   node scripts/build-pages.mjs
 *   node scripts/build-og.mjs          (potřebuje Playwright: npm i -D playwright)
 *   node scripts/build-pages.mjs       (doplní do stránek odkazy na nové obrázky)
 *
 * Při nasazení se nespouští (Cloudflare nemá prohlížeč); obrázky se commitují. Stránka bez obrázku
 * dostane v náhledu logo. Pusť ho znovu po přidání nových témat.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const SITE = 'https://langfanatic.eu';
const only = process.argv[2]; // volitelně jen adresy začínající např. /slovicka, nebo / jen pro úvod

const KIND = { gramatika: 'Gramatika', slovicka: 'Slovíčka', situace: 'Situace ze života', zemepis: 'Zeměpis a reálie', testy: 'Testy', nemcina: 'Jak se učit němčinu', nemecko: 'Život v Německu', slovesa: 'Slovesa', cviceni: 'Procvičování', hry: 'Hry', materialy: 'Ke stažení', kalendar: 'Doučování 1 na 1', 'test-urovne': 'Rozřazovací test', 'foto-prekladac': 'Překladač z fotky' };
const unesc = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const meta = (html, prop) => { const m = html.match(new RegExp(`<meta (?:property|name)="${prop}" content="([^"]*)"`)); return m ? unesc(m[1]) : ''; };

const urls = [...fs.readFileSync(path.join(PUB, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].slice(SITE.length) || '/');
const items = urls.filter(u => !only || (only === '/' ? u === '/' : u.startsWith(only))).map(u => {
  const parts = u.split('/').filter(Boolean);
  const html = fs.readFileSync(parts.length ? path.join(PUB, ...parts) + '.html' : path.join(PUB, 'index.html'), 'utf8');
  const name = (html.match(/"@type":"LearningResource","name":"((?:[^"\\]|\\.)*)"/) || [])[1];
  const h1 = name ? JSON.parse(`"${name}"`) : (html.match(/<main id="app"[^>]*>[\s\S]*?<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1];
  const level = (html.match(/"educationalLevel":"(A1|A2|B1|B2)"/) || [])[1] || '';
  return {
    home: !parts.length,
    out: path.join(PUB, 'og', ...(parts.length ? parts : ['uvod'])) + '.jpg',
    title: h1 ? unesc(h1.replace(/<[^>]+>/g, '')).trim() : meta(html, 'og:title'),
    desc: meta(html, 'og:description'),
    kind: parts.length > 1 || !parts.length ? (KIND[parts[0]] || '') : '',
    level
  };
});

const font = f => pathToFileURL(path.join(PUB, 'fonts', f)).href;
const page = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Outfit;font-weight:600 800;src:url(${font('outfit-latin-ext.woff2')}) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1E00-1E9F}
@font-face{font-family:Outfit;font-weight:600 800;src:url(${font('outfit-latin.woff2')}) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212}
@font-face{font-family:Figtree;font-weight:400;src:url(${font('figtree-latin-ext.woff2')}) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1E00-1E9F}
@font-face{font-family:Figtree;font-weight:400;src:url(${font('figtree-latin.woff2')}) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;background:#F3F4F6;font-family:Figtree,sans-serif;color:#15171C}
.c{position:absolute;inset:0;padding:64px 72px 60px;display:flex;flex-direction:column}
.c::after{content:'';position:absolute;right:-170px;top:-190px;width:500px;height:500px;border-radius:50%;background:#FDECEC}
.top{display:flex;align-items:center;gap:16px;position:relative;z-index:1}
.wm{font-family:Outfit;font-weight:800;font-size:38px;letter-spacing:-.02em}.wm span{color:#E5383B}
.tags{display:flex;gap:12px;margin-top:40px;position:relative;z-index:1}
.tag{font-family:Outfit;font-weight:700;font-size:24px;padding:8px 20px;border-radius:999px;background:#fff;border:2px solid #E4E6EA;color:#15171C}
/* barvy úrovní jako na webu (--lv-A1 … --lv-B2) */
.tag.lv{border-color:transparent;background:color-mix(in srgb,var(--lv) 14%,#fff);color:var(--lv)}.A1{--lv:#16A34A}.A2{--lv:#0E8FA8}.B1{--lv:#D97706}.B2{--lv:#7C3AED}
.tag:empty{display:none}
h1{font-family:Outfit;font-weight:800;font-size:72px;line-height:1.05;letter-spacing:-.025em;margin-top:22px;max-width:1000px;text-wrap:balance;position:relative;z-index:1;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
p{font-size:29px;line-height:1.4;color:#4B5160;margin-top:20px;max-width:1000px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.bot{margin-top:auto;display:flex;align-items:center;justify-content:space-between}
.url{font-family:Outfit;font-weight:700;font-size:30px;background:#E5383B;color:#fff;padding:12px 28px;border-radius:16px}
.chips{display:flex;gap:10px}.chips b{font-family:Outfit;font-weight:800;font-size:26px;color:#fff;padding:6px 18px;border-radius:999px}
/* úvod: jen logo a jedna věta uprostřed, zbytek už říká titulek pod náhledem */
.home{background:#fff}.home .c{align-items:center;justify-content:center;padding:0}.home .c::after,.home .tags,.home .bot{display:none}
.home .top{gap:20px}.home .top svg{width:76px;height:76px}.home .wm{font-size:50px}
.home h1{font-size:128px;line-height:1.1;margin-top:44px;max-width:none}.home p{font-size:44px;margin-top:14px}
</style></head><body><div class="c">
<div class="top"><svg width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#E5383B"/><path d="M17 20h9v19h21v9H17z" fill="#fff"/><circle cx="35" cy="24" r="4.5" fill="#fff"/><circle cx="46" cy="24" r="4.5" fill="#fff"/></svg><div class="wm">lang<span>fanatic</span></div></div>
<div class="tags"><span class="tag" id="kind"></span><span class="tag lv" id="lv"></span></div>
<h1 id="t"></h1><p id="d"></p>
<div class="bot"><span class="url">langfanatic.eu</span><span class="chips"><b style="background:#2563EB">der</b><b style="background:#DB2777">die</b><b style="background:#059669">das</b></span></div>
</div></body></html>`;

const tmp = path.join(ROOT, '.og-template.html');
fs.writeFileSync(tmp, page);
const { chromium } = require('playwright');
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await tab.goto(pathToFileURL(tmp).href);
await tab.evaluate(() => document.fonts.ready);
try {
  for (const it of items) {
    await tab.evaluate(({ home, title, desc, kind, level }) => {
      document.body.className = home ? 'home' : '';
      document.getElementById('t').textContent = home ? 'Němčina zdarma' : title;
      document.getElementById('d').textContent = home ? 'od A1 do B2' : desc;
      document.getElementById('kind').textContent = kind;
      const lv = document.getElementById('lv'); lv.textContent = level; lv.className = 'tag lv ' + level;
      return document.fonts.ready;
    }, it);
    fs.mkdirSync(path.dirname(it.out), { recursive: true });
    await tab.screenshot({ path: it.out, type: 'jpeg', quality: it.home ? 92 : 80 });
  }
} finally {
  await browser.close();
  fs.unlinkSync(tmp);
}
console.log(`Hotovo: ${items.length} obrázků v public/og/`);
