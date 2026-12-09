/* Pracovní listy, testy a učebnice v PDF → public/materialy/
   Spuštění: node scripts/build-materials.cjs [filtr]
   Potřebuje Playwright s Chromiem a písmo Inter v systému (jinak se použije náhradní). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), PUB = path.join(ROOT, 'public'), OUT = path.join(PUB, 'materialy');
const only = process.argv[2] || '';

/* ---------- data ---------- */
const template = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
const scripts = [...template.matchAll(/<script src="\/(js\/data\/[^"?]+)/g)].map(m => m[1]).filter(s => !/geo-maps/.test(s));
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(PUB, s), 'utf8'), ctx, { filename: s });
const { LF } = ctx;
const LEVELS = ['A1', 'A2', 'B1', 'B2'];
const LEVEL_NAME = { A1: 'Začátečník', A2: 'Mírně pokročilý', B1: 'Středně pokročilý', B2: 'Pokročilý' };
const logo = fs.readFileSync(path.join(PUB, 'brand/logo-mark.svg'), 'utf8');

/* ---------- pomůcky ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtQ = q => esc(q).replace(/_{2,}/g, '<span class="gap"></span>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const rng = seed => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const shuf = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gender = de => /^der /.test(de) ? 'der' : /^die /.test(de) ? 'die' : /^das /.test(de) ? 'das' : '';
const bare = de => de.replace(/^(der|die|das) /, '');
const L = 'abcdefgh';

const FONTS = fs.readdirSync(path.join(__dirname, 'fonts')).filter(f => f.endsWith('.woff2')).map(f => {
  const [, ext, w, st] = f.match(/inter-(latin(?:-ext)?)-(\d+)-(normal|italic)/);
  const range = ext === 'latin' ? 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' : 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';
  return `@font-face{font-family:IPDF;font-style:${st};font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(__dirname, 'fonts', f)).toString('base64')}) format('woff2');unicode-range:${range}}`;
}).join('');
const CSS = FONTS + `
@page{size:A4;margin:16mm 15mm 18mm}
*{box-sizing:border-box}
body{font:10.5pt/1.5 IPDF,Arial,sans-serif;color:#15171C;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.head{display:flex;align-items:center;justify-content:space-between;border-bottom:2.5px solid #E5383B;padding-bottom:8px;margin-bottom:14px}
.brand{display:flex;align-items:center;gap:8px;font-weight:800;font-size:13pt}.brand svg{width:26px;height:26px}.brand span{color:#E5383B}
.meta{font-size:8.5pt;color:#6B7280;text-align:right}
.name{display:flex;gap:24px;font-size:9pt;color:#6B7280;margin:-4px 0 12px}.name span{flex:1;border-bottom:1px solid #C9CDD3;padding-bottom:2px}
h1{font-size:20pt;letter-spacing:-.02em;margin:0 0 4px}
h1 .lv{display:inline-block;vertical-align:middle;font-size:10pt;background:#E5383B;color:#fff;border-radius:5px;padding:1px 7px;margin-left:6px}
.sub{color:#6B7280;margin:0 0 14px}
h2{font-size:12.5pt;margin:18px 0 8px;break-after:avoid;display:flex;align-items:center;gap:8px}
h2 .n{display:inline-flex;width:22px;height:22px;border-radius:6px;background:#E5383B;color:#fff;align-items:center;justify-content:center;font-size:10pt}
h3{font-size:11pt;margin:14px 0 6px;break-after:avoid}
.instr{color:#4B5563;margin:-4px 0 8px;font-size:9.5pt}
table{border-collapse:collapse;width:100%;font-size:9.5pt;margin:6px 0 10px}
th,td{border:1px solid #DDE0E5;padding:4px 7px;text-align:left;vertical-align:top}th{background:#F3F4F6}
.words{columns:2;column-gap:18px;font-size:8.8pt;line-height:1.35}
.words div{break-inside:avoid;display:flex;justify-content:space-between;gap:8px;border-bottom:1px dotted #D1D5DB;padding:1.5px 0}
.words b{font-weight:600}.words i{font-style:normal;color:#4B5563;text-align:right}
.der{color:#2563EB}.die{color:#DB2777}.das{color:#059669}
ol.ex{margin:0;padding-left:28px}.part,.vt,.keysec,.lesson table,.text,.ads,.box{break-inside:avoid}ol.ex li{margin:0 0 7px;break-inside:avoid}ol.ex.two{columns:2;column-gap:26px}ol.ex.two li{margin-bottom:9px}
.line{display:inline-block;min-width:150px;border-bottom:1px solid #9CA3AF;height:1.1em;vertical-align:bottom}
.gap{display:inline-block;min-width:60px;border-bottom:1px solid #9CA3AF;height:1em;vertical-align:baseline}
.opts{color:#374151}.opts span{margin-right:16px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:4px 28px}
.art{display:grid;grid-template-columns:repeat(3,1fr);gap:6px 18px}.art div{white-space:nowrap}
.box{border:1px solid #DDE0E5;border-radius:8px;padding:8px 12px;background:#FAFAFB;margin:6px 0 10px}
.bank{border:1.5px dashed #E5383B;border-radius:8px;padding:6px 12px;margin:4px 0 10px;font-weight:600;color:#C42B2E}
.text{white-space:pre-wrap;border:1px solid #DDE0E5;border-radius:8px;padding:10px 14px;background:#FAFAFB;margin:4px 0 10px;line-height:1.65}
.ads div{display:flex;gap:10px;margin:0 0 5px}.ads b{flex:0 0 20px;height:20px;border-radius:5px;background:#E5383B;color:#fff;display:flex;align-items:center;justify-content:center;font-size:9pt}
.key{break-before:page}
.key h2{color:#E5383B}
.key ol{columns:2;column-gap:24px;font-size:9.3pt;margin:0;padding-left:28px}.key ol li{break-inside:avoid;margin-bottom:2px}
.keysec{margin-bottom:8px}
.lesson .tip{border-left:3px solid #E5383B;background:#FDECEC;padding:6px 10px;border-radius:0 6px 6px 0;margin:8px 0}
.lesson .ex p{margin:3px 0}.lesson .de{font-weight:600}.lesson em{color:#4B5563}
.lesson table{break-inside:avoid}
.lesson p{margin:5px 0}
.foot{position:fixed;bottom:-11mm;left:0;right:0;font-size:7.5pt;color:#9CA3AF;display:flex;justify-content:space-between}
.cover{height:250mm;display:flex;flex-direction:column;justify-content:center;break-after:page}
.cover .big{font-size:80pt;font-weight:900;color:#E5383B;line-height:1;letter-spacing:-.04em}
.cover h1{font-size:34pt;margin:10px 0}
.cover p{font-size:13pt;color:#4B5563;max-width:130mm}
.toc{columns:2;column-gap:20px;font-size:9.5pt}.toc div{break-inside:avoid;padding:2px 0;border-bottom:1px dotted #D1D5DB}
.chapter{break-before:page}
`;
const page = (title, kind, level, body, opts = {}) => `<!doctype html><html lang="cs"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${CSS}</style></head><body>
${opts.cover || ''}
${opts.noHead ? '' : `<div class="head"><div class="brand">${logo}<div>lang<span>fanatic</span></div></div><div class="meta">${esc(kind)} · úroveň ${level}<br>langfanatic.eu</div></div>
<div class="name"><span>Jméno:</span><span>Třída:</span><span>Datum:</span></div>`}
${body}</body></html>`;

/* ---------- slovíčka ---------- */
function vocabSheet(t, opts = {}) {
  const r = rng('v' + t.id), words = t.words.filter(w => w.de && w.cz);
  const key = [];
  const wl = `<div class="words">${words.map(w => { const g = gender(w.de); return `<div><b>${g ? `<span class="${g}">${g}</span> ${esc(bare(w.de))}` : esc(w.de)}${w.pl && w.pl !== '-' && w.pl !== '–' ? ` <small style="color:#9CA3AF">(${esc(w.pl)})</small>` : ''}</b><i>${esc(w.cz)}</i></div>`; }).join('')}</div>`;
  if (opts.listOnly) return `<div class="vt"><h2>${esc(t.title)}</h2>${wl}</div>`;
  let n = 0, html = `<div class="blk" data-merge><h1>${esc(t.title)} <span class="lv">${t.level}</span></h1><p class="sub">Pracovní list ke slovíčkům · ${words.length} slov · klíč najdeš na poslední straně</p>
  <h2><span class="n">${++n}</span> Slovíčka</h2>${wl}</div><div class="blk" style="break-before:page">`;
  // A: překlad
  const tr = shuf(words, r).slice(0, 8);
  html += `<h2><span class="n">${++n}</span> Přelož do němčiny</h2><p class="instr">U podstatných jmen napiš i člen.</p><ol class="ex two">${tr.map(w => `<li>${esc(w.cz)}: <span class="line" style="min-width:130px"></span></li>`).join('')}</ol>`;
  key.push([n, 'Přelož do němčiny', tr.map(w => w.de)]);
  // B: členy
  const nouns = shuf(words.filter(w => gender(w.de)), r).slice(0, 9);
  if (nouns.length >= 6) {
    html += `<h2><span class="n">${++n}</span> der, die, nebo das?</h2><p class="instr">Doplň správný člen.</p><ol class="ex art">${nouns.map(w => `<li><span class="gap" style="min-width:42px"></span> ${esc(bare(w.de))}</li>`).join('')}</ol>`;
    key.push([n, 'der, die, nebo das?', nouns.map(w => w.de)]);
  }
  // C: doplň do věty
  const gaps = [];
  for (const w of shuf(words, r)) {
    if (!w.ex || gaps.length >= 6) continue;
    const b = bare(w.de).replace(/\s*\(.*?\)\s*/g, '').trim(); if (!b || b.includes(' ') && !w.ex.includes(b)) continue;
    const re = new RegExp(`(^|[^A-Za-zÄÖÜäöüß])(${b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=[^A-Za-zÄÖÜäöüß]|$)`);
    if (re.test(w.ex)) gaps.push({ w: b, s: w.ex.replace(re, '$1___') });
  }
  if (gaps.length >= 4) {
    html += `<h2><span class="n">${++n}</span> Doplň slovo do věty</h2><div class="bank">${shuf(gaps.map(g => esc(g.w)), r).join(' · ')}</div><ol class="ex">${gaps.map(g => `<li>${fmtQ(g.s)}</li>`).join('')}</ol>`;
    key.push([n, 'Doplň slovo do věty', gaps.map(g => g.w)]);
  }
  // D: spojování
  const mp = shuf(words, r).slice(0, 6), cz = shuf(mp, r);
  html += `<h2><span class="n">${++n}</span> Spoj německé slovo s českým významem</h2><div class="grid2" style="break-inside:avoid"><ol class="ex">${mp.map(w => `<li>${esc(w.de)} <span class="gap" style="min-width:30px"></span></li>`).join('')}</ol>
    <div>${cz.map((w, i) => `<div style="margin-bottom:7px"><b>${L[i]})</b> ${esc(w.cz)}</div>`).join('')}</div></div>`;
  key.push([n, 'Spojování', mp.map(w => L[cz.indexOf(w)])]);
  // E: věty
  html += `<h2><span class="n">${++n}</span> Napiš vlastní věty</h2><p class="instr">Vyber si čtyři slova z tohoto tématu a napiš s nimi německé věty.</p>${'<div style="border-bottom:1px solid #C9CDD3;height:26px"></div>'.repeat(4)}</div>`;
  return { html, key };
}
const keyHtml = (title, key) => `<div class="key blk"><h2>Klíč: ${esc(title)}</h2>${key.map(([n, t, a]) => `<div class="keysec"><h3>${n}. ${esc(t)}</h3><ol>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>`).join('')}</div>`;

/* ---------- gramatika ---------- */
function grammarSheet(t) {
  const r = rng('g' + t.id); const key = []; let i = 0;
  const items = t.exercises.map(e => {
    i++;
    if (e.type === 'choice') { const o = shuf(e.options, r); key.push(`${L[o.indexOf(e.answer)]}) ${e.answer}`); return `<li>${fmtQ(e.q)}<div class="opts">${o.map((x, k) => `<span>${L[k]}) ${esc(x)}</span>`).join('')}</div></li>`; }
    if (e.type === 'input') { key.push(e.answer.join(' / ')); return `<li>${/_{2,}/.test(e.q) ? fmtQ(e.q) : fmtQ(e.q) + ' <span class="line"></span>'}</li>`; }
    if (e.type === 'order') { const ws = shuf(e.answer[0].replace(/[.?!]$/, '').split(/\s+/), r); key.push(e.answer[0]); return `<li>Seřaď: <b>${ws.map(esc).join(' / ')}</b><br><span class="line" style="min-width:96%"></span></li>`; }
    if (e.type === 'match') { const cz = shuf(e.pairs.map(p => p[1]), r); key.push(e.pairs.map((p, k) => `${k + 1}–${L[cz.indexOf(p[1])]}`).join(', '));
      return `<li>Spoj dvojice:<div class="grid2"><div>${e.pairs.map((p, k) => `<div>${k + 1}. ${esc(p[0])}</div>`).join('')}</div><div>${cz.map((c, k) => `<div>${L[k]}) ${esc(c)}</div>`).join('')}</div></div></li>`; }
    key.push('–'); return `<li></li>`;
  });
  const html = `<div class="blk"><h1>${esc(t.title)} <span class="lv">${t.level}</span></h1><p class="sub">${esc(t.summary || '')}</p>
  <h2><span class="n">1</span> Výklad</h2><div class="lesson">${t.html}</div>
  <h2><span class="n">2</span> Cvičení</h2><ol class="ex two">${items.join('')}</ol></div>`;
  return { html, key: [[2, 'Cvičení', key]] };
}

/* ---------- testy ---------- */
function testSheet(t) {
  const r = rng('t' + t.id); let n = 0; const key = [];
  const KL = { listen: 'Poslech', read: 'Čtení s porozuměním', tf: 'Richtig / falsch', cloze: 'Doplňování do textu', mc: 'Gramatika a slovní zásoba', match: 'Přiřazování' };
  const parts = t.parts.map((p, pi) => {
    const start = n + 1; let body = '';
    if (p.kind === 'listen') body += `<div class="box">🔊 Nahrávku si pusť na <b>langfanatic.eu/testy/${t.id}</b> (můžeš ji slyšet dvakrát). Přepis je v klíči.</div>`;
    if (p.kind === 'cloze') { let k = n; body += `<div class="text">${esc(p.text).replace(/\{\d+\}/g, () => `<b>(${++k})</b> <span class="gap"></span>`)}</div>`; }
    else if (p.kind === 'match') body += `<div class="ads">${p.ads.map(a => `<div><b>${a[0]}</b><span>${esc(a[1])}</span></div>`).join('')}</div>`;
    else if (p.text) body += `<div class="text">${esc(p.text)}</div>`;
    body += `<ol class="ex" start="${start}">${p.items.map(it => {
      n++;
      if (p.kind === 'tf') { key.push(it[1] ? 'richtig' : 'falsch'); return `<li>${esc(it[0])}<div class="opts"><span>☐ richtig</span><span>☐ falsch</span></div></li>`; }
      if (p.kind === 'match') { key.push(it[1]); return `<li>${esc(it[0])} <span class="gap" style="min-width:34px"></span></li>`; }
      if (p.kind === 'cloze') { const o = shuf(it[0], r); key.push(`${L[o.indexOf(it[0][0])]}) ${it[0][0]}`); return `<li><div class="opts">${o.map((x, k) => `<span>${L[k]}) ${esc(x)}</span>`).join('')}</div></li>`; }
      const o = shuf(it[1], r); key.push(`${L[o.indexOf(it[1][0])]}) ${it[1][0]}`);
      return `<li>${fmtQ(it[0])}<div class="opts">${o.map((x, k) => `<span>${L[k]}) ${esc(x)}</span>`).join('')}</div></li>`;
    }).join('')}</ol>`;
    return `<div class="part"><h2><span class="n">${pi + 1}</span> ${esc(p.title || KL[p.kind])} <small style="color:#6B7280;font-weight:500">(${p.items.length} b.)</small></h2><p class="instr">${esc(p.instr || '')}</p>${body}</div>`;
  }).join('');
  const total = n;
  const html = `<div class="blk"><h1>${esc(t.title)} <span class="lv">${t.level}</span></h1><p class="sub">Didaktický test · ${t.parts.length} částí · ${total} bodů · ${t.minutes} minut · hranice úspěchu 44 % (${Math.ceil(total * .44)} bodů)</p>${parts}</div>`;
  const listen = t.parts.filter(p => p.kind === 'listen').map(p => `<h3>Přepis nahrávky</h3><div class="text">${esc(p.audio)}</div>`).join('');
  return { html, keyBlock: `<div class="key blk"><h2>Klíč: ${esc(t.title)}</h2><ol>${key.map(k => `<li>${esc(k)}</li>`).join('')}</ol>${listen}</div>` };
}

/* ---------- učebnice ---------- */
function book(level) {
  const gr = LF.grammar.filter(g => g.level === level), vo = LF.vocab.filter(v => v.level === level);
  const words = vo.reduce((a, v) => a + v.words.length, 0);
  const cover = `<div class="cover"><div class="brand" style="font-size:20pt">${logo}<div>lang<span>fanatic</span></div></div><div style="height:40mm"></div>
    <div class="big">${level}</div><h1>Učebnice němčiny</h1><p>${LEVEL_NAME[level]}. ${gr.length} kapitol gramatiky vysvětlených česky, ${vo.length} témat slovní zásoby (${words} slov), cvičení a klíč.</p>
    <p style="margin-top:30mm;font-size:10pt">langfanatic.eu · zdarma pro výuku i samostudium · vydání ${new Date().toLocaleDateString('cs-CZ', { month: 'long', year: 'numeric' })}</p></div>`;
  const toc = `<div class="blk"><h1>Obsah</h1><h2>Gramatika</h2><div class="toc">${gr.map((g, i) => `<div>${i + 1}. ${esc(g.title)}</div>`).join('')}</div><h2>Slovní zásoba</h2><div class="toc">${vo.map((v, i) => `<div>${i + 1}. ${esc(v.title)}</div>`).join('')}</div><h2>Klíč ke cvičením</h2></div>`;
  const keys = [];
  const chapters = gr.map((g, i) => { const s = grammarSheet(g); keys.push([i + 1, g.title, s.key[0][2]]); return `<div class="chapter blk">${s.html.replace('<div class="blk">', '<div>').replace('<h1>', `<h1>${i + 1}. `)}</div>`; }).join('');
  const vocab = `<div class="chapter blk"><h1>Slovní zásoba ${level}</h1>${vo.map(v => vocabSheet(v, { listOnly: true })).join('')}</div>`;
  const key = `<div class="key blk"><h1>Klíč ke cvičením</h1>${keys.map(([n, t, a]) => `<div class="keysec"><h3>${n}. ${esc(t)}</h3><ol>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>`).join('')}</div>`;
  return page(`Učebnice němčiny ${level}`, 'Učebnice', level, toc + chapters + vocab + key, { cover, noHead: true });
}

/* Každý blok (.blk) začíná na nové stránce. Když přeteče o kousek (do ~22 %),
   zmenšíme ho, aby se vešel o stránku méně – typicky celý list na jednu stranu. */
async function fitBlocks() {
  await document.fonts.ready;
  const H = (297 - 34) * 96 / 25.4, MINZ = 0.84;
  for (const b of document.querySelectorAll('.blk[data-merge]')) {
    const off = b.getBoundingClientRect().top + window.scrollY, nx = b.nextElementSibling;
    if (nx && nx.classList.contains('blk') && (H * 0.94 - off) / b.getBoundingClientRect().height < MINZ) { nx.style.breakBefore = 'auto'; b.append(...nx.childNodes); nx.remove(); }
  }
  const blocks = [...document.querySelectorAll('.blk')];
  blocks.forEach((b, i) => {
    const off = i === 0 ? b.getBoundingClientRect().top + window.scrollY : 0;
    const h = b.getBoundingClientRect().height, tot = h + off, n = Math.ceil(tot / (H * 0.97));
    if (n > 1) { const z = (H * (n - 1) * 0.94 - off) / h; if (z >= MINZ) b.style.zoom = z.toFixed(3); }
  });
}
/* ---------- výstup ---------- */
(async () => {
  const jobs = [];
  for (const t of LF.vocab) jobs.push([`slovicka/${t.id}.pdf`, () => { const s = vocabSheet(t); return page(t.title, 'Slovíčka', t.level, s.html + keyHtml(t.title, s.key)); }]);
  for (const g of LF.grammar) jobs.push([`gramatika/${g.id}.pdf`, () => { const s = grammarSheet(g); return page(g.title, 'Gramatika', g.level, s.html + keyHtml(g.title, s.key)); }]);
  for (const t of LF.tests || []) jobs.push([`testy/${t.id}.pdf`, () => { const s = testSheet(t); return page(t.title, 'Didaktický test', t.level, s.html + s.keyBlock); }]);
  for (const l of LEVELS) jobs.push([`ucebnice-${l.toLowerCase()}.pdf`, () => book(l)]);
  const todo = jobs.filter(([f]) => f.includes(only));
  if (!only) fs.rmSync(OUT, { recursive: true, force: true });
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: Math.round(180 * 96 / 25.4), height: 1000 } });
  await pg.emulateMedia({ media: 'print' });
  let bytes = 0;
  for (const [file, make] of todo) {
    const out = path.join(OUT, file); fs.mkdirSync(path.dirname(out), { recursive: true });
    await pg.setContent(make(), { waitUntil: 'load' });
    await pg.evaluate(fitBlocks);
    if (process.env.DBG) console.log(file, await pg.evaluate(() => [...document.querySelectorAll('.blk')].map(b => Math.round(b.getBoundingClientRect().top) + '+' + Math.round(b.getBoundingClientRect().height) + ':' + (b.style.zoom || 1))));
    const label = file.replace(/\.pdf$/, '').split('/').pop();
    const pdf = await pg.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<div></div>',
      footerTemplate: `<div style="font:7.5pt Arial,sans-serif;color:#9CA3AF;width:100%;padding:0 15mm;text-align:right"><span class="pageNumber"></span> / <span class="totalPages"></span></div>` });
    fs.writeFileSync(out, pdf); bytes += pdf.length;
  }
  await b.close();
  console.log(`Hotovo: ${todo.length} PDF, ${(bytes / 1048576).toFixed(1)} MB`);
})();
