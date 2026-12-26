/* Obrázek náhledu pro sdílení (og:image, 1200 × 630). Jeden společný pro celý web: public/og/langfanatic.jpg.
 *
 *   node scripts/build-og.mjs          (potřebuje Playwright: npm i -D playwright)
 *
 * Při nasazení se nespouští (Cloudflare nemá prohlížeč); obrázek se commituje. Do stránek ho vkládá
 * scripts/build-pages.mjs. Sociální sítě si obrázek pamatují podle adresy, proto při změně vzhledu
 * změň i jeho název (tady a v build-pages.mjs).
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const OUT = path.join(PUB, 'og', 'langfanatic.jpg');

/* vzor na pozadí: německá písmena v mřížce vystředěné na obrázek, každá druhá řada posunutá o půl kroku;
 * kolem loga, nadpisu a řádku pod ním zůstává volno */
const LETTERS = ['ä', 'ß', 'ö', 'ü'];
const STEP_X = 120, STEP_Y = 90;
const KEEP_FREE = [[421, 147, 779, 223], [120, 285, 1084, 388], [483, 432, 717, 474]]; // x1, y1, x2, y2
const GAP = 48;
const pattern = [];
for (let row = -4; row <= 4; row++) {
  for (let col = -6; col <= 6; col++) {
    const x = 600 + col * STEP_X + (row % 2 ? STEP_X / 2 : 0), y = 315 + row * STEP_Y;
    if (KEEP_FREE.some(([x1, y1, x2, y2]) => x > x1 - GAP && x < x2 + GAP && y > y1 - GAP && y < y2 + GAP)) continue;
    const i = col + 6 + (row + 4) * 2;
    pattern.push(`<text x="${x}" y="${y}" dy=".3em" transform="rotate(-12 ${x} ${y})"${i % 5 === 0 ? ' class="r"' : ''}>${LETTERS[i % LETTERS.length]}</text>`);
  }
}

const font = f => pathToFileURL(path.join(PUB, 'fonts', f)).href;
const EXT = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1E00-1E9F';
const page = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Outfit;font-weight:600 800;src:url(${font('outfit-latin.woff2')}) format('woff2')}
@font-face{font-family:Outfit;font-weight:600 800;src:url(${font('outfit-latin-ext.woff2')}) format('woff2');unicode-range:${EXT}}
@font-face{font-family:Figtree;font-weight:400;src:url(${font('figtree-latin.woff2')}) format('woff2')}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;background:#fff;color:#15171C;display:flex;flex-direction:column;align-items:center;justify-content:center}
.bg{position:absolute;inset:0}
.bg text{font:800 54px Outfit;fill:#ECEEF1;text-anchor:middle}.bg .r{fill:#FADCDD}
.top{display:flex;align-items:center;gap:20px;position:relative}
.wm{font:800 50px Outfit;letter-spacing:-.02em}.wm span{color:#E5383B}
h1{font:800 128px/1.1 Outfit;letter-spacing:-.025em;margin-top:44px;position:relative}
p{font:400 44px/1.4 Figtree;color:#4B5160;margin-top:14px;position:relative}
</style></head><body>
<svg class="bg" width="1200" height="630">${pattern.join('')}</svg>
<div class="top"><svg width="76" height="76" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#E5383B"/><path d="M17 20h9v19h21v9H17z" fill="#fff"/><circle cx="35" cy="24" r="4.5" fill="#fff"/><circle cx="46" cy="24" r="4.5" fill="#fff"/></svg><div class="wm">lang<span>fanatic</span></div></div>
<h1>Němčina zdarma</h1>
<p>od A1 do B2</p>
</body></html>`;

const tmp = path.join(ROOT, '.og-template.html');
fs.writeFileSync(tmp, page);
const { chromium } = require('playwright');
const browser = await chromium.launch();
try {
  const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await tab.goto(pathToFileURL(tmp).href);
  await tab.evaluate(() => document.fonts.ready);
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  await tab.screenshot({ path: OUT, type: 'jpeg', quality: 92 });
} finally {
  await browser.close();
  fs.unlinkSync(tmp);
}
console.log('Hotovo: public/og/langfanatic.jpg');
