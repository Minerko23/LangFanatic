/* Vygeneruje statické HTML stránky pro vyhledávače (SEO) a sitemap.xml.
 *
 * Každé téma (gramatika, slovíčka, situace, zeměpis) dostane vlastní adresu,
 * např. /slovicka/jidlo, s vlastním titulkem, popisem a obsahem přímo v HTML.
 * Po načtení stránky převezme vše interaktivní aplikace (js/app.js), takže
 * pro návštěvníky web funguje stejně jako dřív.
 *
 * Spuštění:  node scripts/build-pages.mjs
 * Spouští se taky automaticky při `npx wrangler deploy` (viz wrangler.jsonc).
 * Po přidání obsahu do public/js/data/ stačí skript pustit znovu.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const GEN_DIRS = ['nemecko', 'gramatika', 'slovicka', 'situace', 'zemepis', 'testy', 'nemcina'];
const GEN_FILES = ['gramatika.html', 'slovicka.html', 'situace.html', 'zemepis.html', 'slovesa.html', 'cviceni.html', 'hry.html', 'test-urovne.html', 'o-projektu.html', 'kalendar.html', 'testy.html', 'materialy.html', 'nemcina.html', 'ochrana-soukromi.html', 'podminky.html', 'nemecko.html', 'foto-prekladac.html'];

/* ---------- načtení dat stejně jako v prohlížeči ---------- */
const template = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8').replace(/<link rel="preload" as="script" href="\/js\/lf-words[^>]*>\n\s*/g, '');
/* Data a pomocné skripty: zdrojový seznam je ve scripts/js-files.json. Nejdřív je načteme celé
   (stejně jako dřív v prohlížeči), aby z nich šly vygenerovat stránky. */
const scripts = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', 'js-files.json'), 'utf8'));
const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(PUB, s), 'utf8'), ctx, { filename: s });

/* Pro prohlížeč data rozdělíme do dvou souborů s otiskem obsahu v ?v=:
   - js/lf-data.js: vše kromě seznamů slov – gramatika, situace, testy, články, názvy témat slovíček
     (s počtem slov v `n`). Načítá ho každá stránka, proto má být malý.
   - js/lf-words.js: slova všech témat a další varianty dialogů v situacích (většina dat).
     Aplikace si ho stáhne až pro stránky, které slova potřebují (viz WORDLESS v app.js). */
const hash = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
const isWords = s => /^js\/data\/(vocab-|situace-var-)/.test(s);
/* slova i dialogy ve stejném tvaru jako ve zdrojových souborech: řádky „de|pl|cz|ex“ a „X|německy|česky“ */
const lines = (rows, keys) => rows.map(r => { if (keys.some(k => /[|\n]/.test(r[k] || ''))) throw new Error('Znak | nebo nový řádek ve slově: ' + JSON.stringify(r)); return keys.map(k => r[k] || '').join('|').replace(/\|+$/, ''); }).join('\n');
const words = JSON.stringify({
  v: Object.fromEntries(ctx.LF.vocab.map(t => [t.id, lines(t.words, ['de', 'pl', 'cz', 'ex'])])),
  s: Object.fromEntries((ctx.LF.situations || []).filter(t => t.variants).map(t => [t.id, t.variants.map(x => [x.title, x.roles, lines(x.dialog, ['who', 'de', 'cz'])])]))
}).replace(/</g, '\\u003c');
const wordsJs = `/* Vygenerováno skriptem scripts/build-pages.mjs ze souborů js/data/vocab-*.js a situace-var-*.js – neupravovat ručně. */\nLF._fill(${words});\n`;
fs.writeFileSync(path.join(PUB, 'js', 'lf-words.js'), wordsJs);
const WORDS_SRC = `/js/lf-words.js?v=${hash(wordsJs)}`;
const WORDLESS = new Set(['gramatika', 'zemepis', 'nemecko', 'nemcina', 'slovesa', 'testy', 'diskuze', 'kalendar', 'ucet', 'o-projektu', 'znacka', 'ochrana-soukromi', 'podminky', 'foto-prekladac']);
const meta = `/* názvy témat slovíček (slova jsou v js/lf-words.js) */
LF.vocab.push(...${JSON.stringify(ctx.LF.vocab.map(({ words, ...t }) => ({ ...t, n: words.length, words: [] })))});
LF.wordsSrc = '${WORDS_SRC}';
LF._fill = d => {
  const rows = s => s ? s.split('\\n').map(l => l.split('|')) : [];
  LF.vocab.forEach(t => { t.words = rows(d.v[t.id]).map(([de = '', pl = '', cz = '', ex = '']) => ({ de, pl, cz, ex })); });
  (LF.situations || []).forEach(t => { if (d.s[t.id]) t.variants = d.s[t.id].map(([title, roles, dl]) => ({ title, roles, dialog: rows(dl).map(([who = '', de = '', cz = '']) => ({ who, de, cz })) })); });
  LF.full = true;
};`;
const firstWords = scripts.findIndex(isWords);
const bundle = scripts.map((s, i) => i === firstWords ? meta : isWords(s) ? null : `/* ${s} */\n` + fs.readFileSync(path.join(PUB, s), 'utf8')).filter(Boolean).join('\n;\n');
fs.writeFileSync(path.join(PUB, 'js', 'lf-data.js'), bundle);
const bundleVer = hash(bundle);
/* Ostatní skripty a styly dostanou v ?v= taky otisk obsahu, takže si je prohlížeč může
   uložit natrvalo (viz public/_headers) a po každé změně si stáhne novou verzi. */
const assetVer = Object.fromEntries(['js/app.js', 'js/motion.js', 'css/style.css'].map(f => [f, hash(fs.readFileSync(path.join(PUB, f)))]));
const { LF, GEO, GEO_TOPICS, LF_SEO, GEO_SIMPLE } = ctx;
const FAQ = ctx.LF_FAQ || {}, INFO = ctx.LF_INFO || {}, FAQ_HOME = ctx.LF_FAQ_HOME || [];
/* datum poslední změny obsahu: z gitu (poslední commit v public/), jinak dnešek */
let UPDATED = new Date().toISOString().slice(0, 10);
try { const d = execSync('git log -1 --format=%cs -- public', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); if (/^\d{4}-\d{2}-\d{2}$/.test(d)) UPDATED = d; } catch {}
const updatedCz = (([y, mo, d]) => `${+d}. ${+mo}. ${y}`)(UPDATED.split('-'));
const updatedP = `<p class="muted small updated">Naposledy aktualizováno ${updatedCz}</p>`;
const h2ify = (html, title) => { const x = fixLinks(html).replace(/<(\/?)h3>/g, '<$1h2>'); return /^\s*<h2/.test(x) ? x : `<h2>${esc(title)}: jak to funguje</h2>\n` + x; };
const faqHtml = id => (FAQ[id] || []).length ? `<section class="faq"><h2>Časté otázky</h2>${FAQ[id].map(([q, a]) => `<div class="faq-i"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}</section>` : '';
const SITU = LF.situations;
const LEVELS = ['A1', 'A2', 'B1', 'B2'];
const LEVEL_TITLE = { A1: 'A1 · Začátečník', A2: 'A2 · Mírně pokročilý', B1: 'B1 · Středně pokročilý', B2: 'B2 · Pokročilý' };

/* ---------- pomůcky ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const gender = de => /^der /.test(de) ? 'm' : /^die /.test(de) ? 'f' : /^das /.test(de) ? 'n' : '';
function colorWord(de, pl) {
  const g = gender(de);
  if (!g || pl === '') return esc(de);
  const [art, ...rest] = de.split(' ');
  return `<span class="${g}">${art}</span> ${esc(rest.join(' '))}`;
}
const fixLinks = html => html.replace(/href="#\//g, 'href="/');
const crumbs = (...items) => `<div class="crumbs">${items.map(([href, label]) => href ? `<a href="${href}">${esc(label)}</a>` : esc(label)).join(' › ')}</div>`;
const linkList = (items, href, sub) => `<ul class="seo-links">${items.map(t => `<li><a href="${href(t)}">${esc(t.title)}</a>${sub ? ` <span class="muted">– ${esc(sub(t))}</span>` : ''}</li>`).join('')}</ul>`;
const byLevel = (list, href, sub) => LEVELS.map(l => {
  const items = list.filter(t => t.level === l);
  return items.length ? `<h2>${LEVEL_TITLE[l]}</h2>${linkList(items, href, sub)}` : '';
}).join('');
const prevNext = (list, t, href) => {
  const i = list.indexOf(t), p = list[i - 1], n = list[i + 1];
  return `<div class="btn-row">${p ? `<a class="btn" href="${href(p)}">← ${esc(p.title || p.cz)}</a>` : ''}${n ? `<a class="btn" href="${href(n)}">${esc(n.title || n.cz)} →</a>` : ''}</div>`;
};
const noscript = `<p class="muted seo-note">Cvičení, kartičky a výslovnost se zobrazí po načtení stránky.</p>`;

/* ---------- obsah jednotlivých stránek ---------- */
const pages = []; // { parts, body, crumbs: [[url,name]] }
const add = (parts, body, bc = []) => pages.push({ parts, body, bc });
const gHref = t => `/gramatika/${t.id}`, vHref = t => `/slovicka/${t.id}`, sHref = t => `/situace/${t.id}`;

// úvod
add([], `<section class="h-hero"><div class="h-hero-text">
  <p class="h-kicker">Němčina online zdarma · od A1 do B2</p>
  <h1>Všechno, co k němčině potřebuješ, na jednom místě</h1>
  <p class="h-sub">Tak, jak bych to chtěl mít <em>já</em>.</p>
  <p class="h-lead">Ahoj, jsem David. Skoro tři roky žiju a pracuju v Německu a když jsem se tam chystal, nikde jsem nenašel gramatiku vysvětlenou normálně, česky a bez zbytečných řečí. Tak jsem si ji začal psát sám. Dneska je tu všechno od A1 po B2 a je to zdarma.</p>
  <p>Gramatika, ${LF.vocab.reduce((n, t) => n + t.words.length, 0)} slovíček a ${SITU.length} situací ze života. Krátký výklad, hned procvičení a výslovnost u všeho.</p>
  <div class="btn-row"><a class="btn primary" href="/test-urovne">Zjistit svoji úroveň</a><a class="btn" href="/gramatika">Rovnou na gramatiku</a></div></div>
  <aside class="wod-card" aria-hidden="true" style="visibility:hidden"></aside></section>
  ${FAQ_HOME.length ? `<section class="home-sec"><h2>Časté otázky</h2>${FAQ_HOME.map(([q, a, href, lab]) => `<div class="faq-i"><h3>${esc(q)}</h3><p>${esc(a)}${href ? ` <a href="${href}">${esc(lab)}</a>` : ''}</p></div>`).join('')}</section>` : ''}
  <section class="home-sec"><h2>Gramatika</h2>${linkList(LF.grammar, gHref, t => t.level)}</section>
  <section class="home-sec"><h2>Slovíčka podle témat</h2>${linkList(LF.vocab, vHref, t => `${t.level}, ${t.words.length} slov`)}</section>
  <section class="home-sec"><h2>Situace ze života</h2>${linkList(SITU, sHref, t => t.level)}</section>
  <section class="home-sec"><h2>Zeměpis a reálie</h2>${linkList(GEO.countries.map(c => ({ ...c, title: c.cz })), c => `/zemepis/${c.id}`)}</section>
  <p><a href="/slovesa">Tabulka sloves</a> · <a href="/cviceni">Procvičování</a> · <a href="/kalendar">Doučování 1 na 1</a> · <a href="/nemcina">Jak se učit němčinu</a> · <a href="/nemecko">Život v Německu</a> · <a href="/o-projektu">O projektu</a></p>`);

// gramatika
add(['gramatika'], `<h1>Německá gramatika A1–B2</h1><p class="muted">Každé téma má výklad v češtině s tabulkami a příklady a pod ním interaktivní cvičení.</p>${byLevel(LF.grammar, gHref, t => t.summary)}`, [['/gramatika', 'Gramatika']]);
for (const t of LF.grammar) {
  const list = LF.grammar.filter(x => x.level === t.level);
  add(['gramatika', t.id], `${crumbs(['/gramatika', 'Gramatika'], [null, t.level])}
  <div class="lesson"><div><span class="badge ${t.level}">${t.level}</span><h1>${esc(t.title)}</h1><p class="muted">${esc(t.summary)}</p></div>
  <article class="card explain">${h2ify(t.html, t.title)}</article>
  ${faqHtml(t.id)}
  <section><h2>Procvič si to (${t.exercises.length} úloh)</h2>${noscript}</section>
  ${updatedP}
  ${prevNext(list, t, gHref)}
  <section><h2>Další gramatika ${t.level}</h2>${linkList(list.filter(x => x !== t), gHref)}</section></div>`,
  [['/gramatika', 'Gramatika'], [gHref(t), t.title]]);
}

// slovíčka
add(['slovicka'], `<h1>Německá slovíčka podle témat</h1><p class="muted">Podstatná jména mají člen v barvě: <span class="m">der</span> (mužský rod), <span class="f">die</span> (ženský), <span class="n">das</span> (střední). U každého slova je množné číslo, příklad a výslovnost.</p>${byLevel(LF.vocab, vHref, t => `${t.words.length} slov`)}`, [['/slovicka', 'Slovíčka']]);
for (const t of LF.vocab) {
  const list = LF.vocab.filter(x => x.level === t.level);
  const nouns = t.words.filter(w => gender(w.de) && w.pl).length;
  add(['slovicka', t.id], `${crumbs(['/slovicka', 'Slovíčka'], [null, t.level])}
  <h1>${esc(t.title)} – německá slovíčka (${t.level})</h1>
  <p class="muted">${t.words.length} německých slovíček k tématu ${esc(t.title.toLowerCase())} pro úroveň ${t.level}${nouns ? `, z toho ${nouns} podstatných jmen se členem a množným číslem` : ''}. U každého slova najdeš český překlad, příkladovou větu a výslovnost. Procvičit si je můžeš na kartičkách, v kvízu, psaním i v trenažéru der/die/das.</p>
  <table class="vtable"><thead><tr><th>Německy</th><th>Česky</th><th>Příklad</th></tr></thead><tbody>${t.words.map(w => `<tr>
    <td><span class="de">${colorWord(w.de, w.pl)}</span>${w.pl ? `<div class="ex">mn. č.: ${esc(w.pl)}</div>` : ''}</td>
    <td>${esc(w.cz)}</td><td class="ex">${esc(w.ex)}</td></tr>`).join('')}</tbody></table>
  ${prevNext(list, t, vHref)}
  <section><h2>Další slovíčka ${t.level}</h2>${linkList(list.filter(x => x !== t), vHref)}</section>`,
  [['/slovicka', 'Slovíčka'], [vHref(t), t.title]]);
}

// situace
add(['situace'], `<h1>Situace ze života</h1><p class="muted">Jak to skutečně proběhne v kavárně, v bance, u lékaře nebo na úřadě. Každá situace má dialog s výslovností a překladem, užitečné fráze a krátké cvičení.</p>${byLevel(SITU, sHref, t => t.summary)}`, [['/situace', 'Situace']]);
for (const t of SITU) {
  const list = SITU.filter(x => x.level === t.level), keys = Object.keys(t.roles);
  const side = who => keys.indexOf(who) === keys.length - 1 ? 'me' : 'them';
  add(['situace', t.id], `${crumbs(['/situace', 'Situace'], [null, t.level])}
  <div class="lesson"><div><span class="badge ${t.level}">${t.level}</span><h1>${esc(t.title)}</h1><p class="muted">${esc(t.summary)}</p></div>
  <section class="card situ-dialog"><h2>Dialog</h2><div class="dialog">${t.dialog.map(l => `<div class="bubble ${side(l.who)}"><div class="who">${esc(t.roles[l.who] || l.who)}</div><div class="de">${esc(l.de)}</div><div class="cz">${esc(l.cz)}</div></div>`).join('')}</div></section>
  ${(t.variants || []).length ? `<section><h2>Další varianty dialogu (${t.variants.length})</h2>${t.variants.map((v, i) => `<details><summary>${i + 2}. ${esc(v.title)}</summary><div class="dialog">${v.dialog.map(l => `<div class="bubble"><div class="who">${esc(v.roles[l.who] || l.who)}</div><div class="de">${esc(l.de)}</div><div class="cz">${esc(l.cz)}</div></div>`).join('')}</div></details>`).join('')}</section>` : ''}
  <section><h2>Užitečné fráze</h2><table class="vtable"><tbody>${t.phrases.map(p => `<tr><td><span class="de">${esc(p.de)}</span></td><td>${esc(p.cz)}</td></tr>`).join('')}</tbody></table></section>
  ${t.tip ? `<div class="card situ-tip"><p>${esc(t.tip)}</p></div>` : ''}
  <section><h2>Procvič si to (${t.exercises.length} úloh)</h2>${noscript}</section>
  ${prevNext(list, t, sHref)}
  <section><h2>Další situace ${t.level}</h2>${linkList(list.filter(x => x !== t), sHref)}</section></div>`,
  [['/situace', 'Situace'], [sHref(t), t.title]]);
}

// zeměpis
const table = (rows, head) => `<table class="vtable">${head ? `<thead><tr>${head.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<td><span class="de">${esc(c)}</span></td>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const facts = rows => `<table class="vtable geo-facts"><tbody>${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>`;
const cHref = c => `/zemepis/${c.id}`, tHref = t => `/zemepis/t/${t.id}`;
add(['zemepis'], `<h1>Zeměpis a reálie</h1><p class="muted">Všechno důležité o zemích, kde se mluví německy: hlavní města, spolkové země, řeky, hory, svátky, historie i rozdíly v jazyce.</p>
  <h2>Německy mluvící země</h2>${linkList(GEO.countries.map(c => ({ ...c, title: c.cz })), cHref, c => `${c.de} · ${c.capital}`)}
  <h2>Témata</h2>${linkList(GEO_TOPICS, tHref, t => t.summary)}`, [['/zemepis', 'Zeměpis']]);
for (const c of GEO.countries) {
  add(['zemepis', c.id], `${crumbs(['/zemepis', 'Zeměpis'], [null, c.cz])}
  <div class="lesson"><div><h1>${esc(c.cz)}</h1><p class="muted"><span class="de">${esc(c.official)}</span></p></div>
  ${GEO_SIMPLE && GEO_SIMPLE[c.id] ? `<section><h2>${esc(c.cz)} jednoduše</h2><ul>${GEO_SIMPLE[c.id].lines.map(([, t]) => `<li>${esc(t)}</li>`).join('')}</ul></section>` : ''}
  <section><h2>Základní údaje</h2>${facts(c.facts)}</section>
  <section><h2>${esc(c.regionsTitle)}</h2>${table(c.regions, ['Německy', 'Česky', ''])}${c.regionsNote ? `<p class="muted small">${esc(c.regionsNote)}</p>` : ''}</section>
  <section><h2>Důležitá města</h2>${table(c.cities.map(([de, cz, d]) => [de + (cz !== de ? ` (${cz})` : ''), d]))}</section>
  <section><h2>Příroda: řeky, jezera a hory</h2>${facts(c.nature)}</section>
  <section><h2>Zajímavosti</h2><ul class="geo-trivia">${c.trivia.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>
  ${prevNext(GEO.countries.map(x => ({ ...x, title: x.cz })), GEO.countries.map(x => ({ ...x, title: x.cz })).find(x => x.id === c.id), cHref)}</div>`,
  [['/zemepis', 'Zeměpis'], [cHref(c), c.cz]]);
}
const topicBody = {
  'nemcina-v-zemich': () => table(GEO.variants, ['Německo', 'Rakousko', 'Švýcarsko', 'Česky']),
  'obyvatele': () => table(GEO.nations, ['Země', 'Obyvatel', 'Obyvatelka', 'Přídavné jméno', 'Jazyk']),
  'cesko-nemecky': () => table(GEO.czech, ['Německy', 'Česky']),
  'svatky': () => table(GEO.holidays, ['Svátek', 'Kdy', 'Co se děje']),
  'historie': () => `<ol class="geo-time">${GEO.history.map(([y, x]) => `<li><b>${esc(y)}</b> <span>${esc(x)}</span></li>`).join('')}</ol>`,
  'osobnosti': () => `<table class="vtable"><tbody>${GEO.people.map(([n, y, c, d]) => `<tr><td><b>${esc(n)}</b><div class="ex">${esc(y)} · ${esc(c)}</div></td><td>${esc(d)}</td></tr>`).join('')}</tbody></table>`,
  'slovicka': () => `<h2>Slovíčka</h2>${table(GEO.geoWords)}<h2>Užitečné věty</h2>${table(GEO.phrases)}`,
  'dalsi-oblasti': () => table(GEO.other, ['Oblast', 'Stát', 'Poznámka'])
};
for (const t of GEO_TOPICS) {
  add(['zemepis', 't', t.id], `${crumbs(['/zemepis', 'Zeměpis'], [null, t.title])}
  <div class="lesson"><div><h1>${esc(t.title)}</h1><p class="muted">${esc(t.summary)}</p></div>${(topicBody[t.id] || (() => ''))()}
  <section><h2>Další témata</h2>${linkList(GEO_TOPICS.filter(x => x !== t), tHref)}</section></div>`,
  [['/zemepis', 'Zeměpis'], [tHref(t), t.title]]);
}

// slovesa, cvičení, o projektu, doučování
add(['slovesa'], `<h1>Tabulka německých sloves</h1><p class="muted">Nejdůležitější slovesa s tvary v přítomném čase, préteritu a perfektu. <span class="irr">Červeně</span> jsou nepravidelná.</p>
  <div style="overflow-x:auto"><table class="vtable verb-table"><thead><tr><th>Infinitiv</th><th>Význam</th><th>ich / du / er</th><th>wir / ihr / sie</th><th>Préteritum</th><th>Perfektum</th></tr></thead><tbody>
  ${LF.verbs.map(v => `<tr><td class="${v.irr ? 'irr' : ''}">${esc(v.inf)}</td><td>${esc(v.cz)}</td><td>${v.pres.slice(0, 3).map(esc).join(' / ')}</td><td>${v.pres.slice(3).map(esc).join(' / ')}</td><td>${esc(v.prat)}</td><td>${esc(v.perf)}</td></tr>`).join('')}</tbody></table></div>`, [['/slovesa', 'Tabulka sloves']]);
add(['cviceni'], `<h1>Procvičování</h1><p class="muted">Rychlé opakování napříč tématy: souhrnné testy podle úrovně, trenažér členů der/die/das, časování sloves, préteritum a perfektum nepravidelných sloves a mix slovíček.</p>
  <ul class="seo-links"><li><a href="/cviceni/test">Souhrnný test</a></li><li><a href="/cviceni/clen">der / die / das</a></li><li><a href="/cviceni/casovani">Časování v přítomném čase</a></li><li><a href="/cviceni/preterita">Préteritum a perfektum</a></li><li><a href="/cviceni/slovicka">Mix slovíček</a></li><li><a href="/cviceni/chyby">Náhodná gramatika</a></li><li><a href="/cviceni/vyslovnost">Výslovnost s mikrofonem</a></li><li><a href="/cviceni/moje-chyby">Moje chyby</a></li><li><a href="/plan">Dnešní plán</a></li><li><a href="/slovesa">Tabulka sloves</a></li></ul><div class="seo-info">${INFO.cviceni || ''}</div>`, [['/cviceni', 'Procvičování']]);
add(['testy'], `<h1>Didaktické testy z němčiny</h1><p class="muted">Testy jako u maturity: poslech, čtení s porozuměním, doplňování a gramatika, s časomírou a vyhodnocením.</p>
  <ul class="seo-links">${(LF.tests || []).map(t => `<li><a href="/testy/${t.id}">${esc(t.level)}: ${esc(t.title)}</a></li>`).join('')}</ul>`, [['/testy', 'Testy']]);
for (const t of (LF.tests || [])) add(['testy', t.id], `${crumbs(['/testy', 'Testy'], [null, t.title])}<h1>${esc(t.title)} (${t.level})</h1>
  <p class="muted">${t.parts.length} částí, ${t.minutes} minut: ${t.parts.map(p => esc(p.title || '')).join(', ')}.</p>`, [['/testy', 'Testy'], ['/testy/' + t.id, t.title]]);
add(['materialy'], `<h1>Materiály ke stažení</h1><p class="muted">Pracovní listy, didaktické testy a učebnice němčiny v PDF zdarma, s klíčem.</p><div class="seo-info">${INFO.materialy || ''}</div>`, [['/materialy', 'Ke stažení']]);
add(['test-urovne'], `<h1>Rozřazovací test z němčiny</h1><p class="muted">Zjisti za 5 až 10 minut, jestli jsi na úrovni A1, A2, B1 nebo B2. Test postupuje od nejlehčích otázek a skončí, jakmile narazí na tvoji hranici. Zdarma a bez registrace.</p><div class="seo-info">${INFO['test-urovne'] || ''}</div>`, [['/test-urovne', 'Rozřazovací test']]);
add(['hry'], `<h1>Hry na učení němčiny</h1><p class="muted">Němčina hrou a zdarma: krátké hry, u kterých se naučíš slovíčka a členy der, die, das skoro mimochodem.</p>
  <ul class="seo-links"><li><a href="/hry/clenova-smrst">Členová smršť: der, die, das na čas</a></li><li><a href="/hry/pexeso">Pexeso se slovíčky</a></li><li><a href="/hry/presmycky">Přesmyčky: poskládej německé slovo</a></li><li><a href="/hry/pravda-lez">Pravda, nebo lež? Rychlý kvíz překladů</a></li><li><a href="/hry/poznas-mesto">Poznáš město? Hra s fotkami německých měst</a></li></ul>`, [['/hry', 'Hry']]);
add(['diskuze'], `<h1>Diskuze o němčině</h1><p class="muted">Veřejná diskuze pro všechny, kdo se učí německy: otázky ke gramatice, tipy na učení, opravy vět a hledání parťáka na učení.</p>`, [['/diskuze', 'Diskuze']]);
add(['foto-prekladac'], `<h1>Vyfoť a přelož</h1><p class="muted">Vyfoť menu, ceduli nebo dopis a vyber si, jestli chceš překlad do češtiny, nebo do němčiny. Hned uvidíš i vysvětlení.</p>
  <h2>Jak to funguje</h2><ol><li>Vyber, jestli chceš překlad do češtiny, nebo do němčiny.</li><li>Vyfoť text mobilem nebo vyber fotku z galerie.</li><li>Uvidíš přehled všeho, co na fotce je, s překladem.</li><li>Klepni na řádek a dozvíš se, co to je, jak se to vyslovuje a které slovo se vyplatí naučit.</li></ol>
  <p>Příklad: <i>Maultaschen in der Brühe</i> jsou plněné taštičky ve vývaru, švábská specialita podobná velkým raviolám.</p>`, [['/foto-prekladac', 'Vyfoť a přelož']]);
add(['o-projektu'], `<h1>Němčina, která dává smysl</h1>
  <p class="about-lead">LangFanatic je pro každého, kdo se učí německy a chce vědět, proč se věci říkají tak, jak se říkají. Pravidla vysvětluju tak, aby na sebe navazovala a dávala smysl i po písemce.</p>
  <p>Každé téma vysvětluju česky a na příkladech z běžného života. Gramatika, slovíčka, situace i cvičení jsou zdarma.</p>
  <h2>Kdo za tím stojí</h2><p>Jmenuju se David Rauk, je mi 23 let a skoro tři roky pracuju v Německu. LangFanatic jsem založil na začátku roku 2024, kdy jsem se do Německa chystal poprvé.</p>
  <p>Ze začátku pro mě bylo dost náročné se vůbec domluvit. Na úroveň, na které jsem dneska, jsem se dostával postupně, takže vím, co začátečníky trápí nejvíc.</p>
  <h2>Odkud to všechno vím</h2>
  <p>Němčinu používám každý den v práci i v běžném životě v Německu, takže vím, jak se věci opravdu říkají v práci, na úřadě nebo u doktora. Témata odpovídají úrovním A1 až B2 Společného evropského referenčního rámce, podle kterého jsou postavené maturita i zkoušky Goethe-Zertifikat. Každé téma má výklad česky, tabulky, příklady a cvičení.</p>
  <p>Obsah průběžně opravuju a doplňuju. Když najdeš chybu, napiš do <a href="/diskuze">diskuze</a> nebo na <a href="https://www.instagram.com/langfanatic/">Instagram @langfanatic</a>.</p>
  <h2>Doučování</h2><p>První hodina doučování je zdarma, každá další stojí 10 € / 250 Kč.</p>${updatedP}`, [['/o-projektu', 'O projektu']]);
add(['kalendar'], `<h1>Doučování němčiny 1 na 1</h1><p class="muted">Chceš to probrat osobně? Vyber si volný termín v kalendáři. Doučování od A1 do B2: příprava na písemky, maturitu i konverzaci. První hodina zdarma, další 10 € / 250 Kč.</p>`, [['/kalendar', 'Doučování']]);

// Život v Německu: pro ty, kdo se německy neučí
const DE = LF.germany || { cats: [], facts: [], quiz: [] };
add(['nemecko'], `${crumbs(['/zemepis', 'Zeměpis'], [null, 'Život v Německu'])}<h1>Život v Německu: co tě překvapí</h1>
  <p class="muted">Německo je hned vedle, a přesto tam spousta věcí funguje jinak než u nás. Tady jsou ty, které Čechy překvapí nejčastěji.</p>
  <p><a href="/nemecko/kviz">Kvíz: Přežil(a) bys v Německu?</a></p>
  ${DE.cats.map(c => `<section><h2>${esc(c.title)}</h2>${DE.facts.filter(f => f.cat === c.id).map(f => `<h3>${esc(f.title)}</h3><p>${esc(f.text)} <i>${esc(f.de)}</i> = ${esc(f.cz)}.</p>`).join('')}</section>`).join('')}
  <p><a href="/test-urovne">Zjisti svoji úroveň němčiny</a> · <a href="/situace">Situace ze života</a> · <a href="/zemepis">Zeměpis a reálie</a></p>`, [['/zemepis', 'Zeměpis'], ['/nemecko', 'Život v Německu']]);
add(['nemecko', 'kviz'], `${crumbs(['/nemecko', 'Život v Německu'], [null, 'Kvíz'])}<h1>Přežil(a) bys v Německu?</h1>
  <p class="muted">10 situací z běžného života u sousedů. Němčinu umět nemusíš, stačí selský rozum a trocha štěstí.</p>
  <ul class="seo-links">${DE.quiz.map(q => `<li>${esc(q.q)}</li>`).join('')}</ul>`, [['/nemecko', 'Život v Německu'], ['/nemecko/kviz', 'Kvíz']]);
// právní stránky (obsah v public/js/data/pravni.js)
for (const [id, d] of Object.entries(LF.legal || {})) add([id], `<article class="art legal"><h1>${esc(d.title)}</h1><p class="art-lead">${esc(d.lead)}</p>${d.html}</article>`, [['/' + id, d.title]]);

// články: jak a kde se učit němčinu
const ARTS = LF.articles || [];
add(['nemcina'], `<h1>Jak se učit němčinu</h1><p class="muted">Rady a srovnání pro všechny, kdo se chtějí naučit německy: aplikace, weby zdarma, maturita i práce v Německu.</p>
  <ul class="seo-links">${ARTS.map(a => `<li><a href="/nemcina/${a.id}">${esc(a.title)}</a></li>`).join('')}</ul>`, [['/nemcina', 'Jak se učit němčinu']]);
for (const a of ARTS) add(['nemcina', a.id], `${crumbs(['/nemcina', 'Jak se učit němčinu'], [null, a.title])}<article class="art"><h1>${esc(a.title)}</h1><p class="art-lead">${esc(a.lead)}</p>${a.html}</article>
  <h2>Další články</h2><ul class="seo-links">${ARTS.filter(x => x !== a).map(x => `<li><a href="/nemcina/${x.id}">${esc(x.title)}</a></li>`).join('')}</ul>`, [['/nemcina', 'Jak se učit němčinu'], ['/nemcina/' + a.id, a.title]]);

/* ---------- zápis souborů ---------- */
for (const d of GEN_DIRS) fs.rmSync(path.join(PUB, d), { recursive: true, force: true });
for (const f of GEN_FILES) fs.rmSync(path.join(PUB, f), { force: true });

const headStart = template.indexOf('<!--seo-->'), headEnd = template.indexOf('<!--/seo-->');
const mainRe = /<main id="app" tabindex="-1">[\s\S]*?<\/main>/;
if (headStart < 0 || headEnd < 0 || !mainRe.test(template)) throw new Error('V public/index.html chybí značky <!--seo--> … <!--/seo--> nebo <main id="app">.');

// Cílení: web je česky pro Česko, dál pro Slovensko a Česky mluvící v Německu.
const AREA = [['CZ', 'Česko'], ['SK', 'Slovensko'], ['DE', 'Německo']].map(([identifier, name]) => ({ '@type': 'Country', identifier, name }));
/* obrázek náhledu pro sdílení z public/og/ (vytváří scripts/build-og.mjs), jinak logo */
const ogImage = parts => {
  const rel = 'og/' + (parts.length ? parts.join('/') : 'uvod') + '.jpg';
  if (!fs.existsSync(path.join(PUB, rel))) return `  <meta property="og:image" content="${LF_SEO.SITE}/brand/logo-square.png">`;
  return `  <meta property="og:image" content="${LF_SEO.SITE}/${rel}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">`;
};
const urls = [];
for (const p of pages) {
  const m = LF_SEO.meta(p.parts);
  if (!m) throw new Error('Chybí titulek pro /' + p.parts.join('/'));
  const ld = [];
  if (!p.parts.length) ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'LangFanatic', alternateName: 'Lang Fanatic', url: LF_SEO.SITE + '/', inLanguage: 'cs', audience: { '@type': 'Audience', audienceType: 'Česky mluvící studenti němčiny', geographicArea: AREA }, description: 'Němčina online zdarma pro Čechy od A1 do B2: gramatika, slovíčka, dialogy, cvičení a doučování.' });
  if (!p.parts.length) ld.push({ '@context': 'https://schema.org', '@type': 'Organization', name: 'LangFanatic', url: LF_SEO.SITE + '/', logo: LF_SEO.SITE + '/brand/logo-square.png', sameAs: ['https://www.instagram.com/langfanatic/'], areaServed: AREA });
  if (p.bc.length) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['/', 'LangFanatic'], ...p.bc].map(([u, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: LF_SEO.SITE + u })) });
  if (!p.parts.length && FAQ_HOME.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ_HOME.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  if (p.parts[0] === 'gramatika' && (FAQ[p.parts[1]] || []).length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ[p.parts[1]].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  if (m.level) ld.push({ '@context': 'https://schema.org', '@type': 'LearningResource', name: m.h1, description: m.description, url: m.url, inLanguage: 'cs', educationalLevel: m.level, learningResourceType: m.kind, isAccessibleForFree: true, teaches: 'Němčina (' + m.level + ')', provider: { '@type': 'Organization', name: 'LangFanatic', url: LF_SEO.SITE + '/' } });
  const head = `<!--seo-->
  <title>${esc(m.title)}</title>
  <meta name="description" content="${esc(m.description)}">
  <link rel="canonical" href="${m.url}">
  <link rel="alternate" hreflang="cs" href="${m.url}">
  <link rel="alternate" hreflang="x-default" href="${m.url}">
  <meta http-equiv="content-language" content="cs">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="LangFanatic">
  <meta property="og:title" content="${esc(m.title.replace(/ \| LangFanatic$/, ''))}">
  <meta property="og:description" content="${esc(m.description)}">
  <meta property="og:url" content="${m.url}">
  <meta property="og:locale" content="cs_CZ">
${ogImage(p.parts)}
  <meta name="lf-updated" content="${UPDATED}">
${ld.map(x => `  <script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`).join('\n')}
  `;
  let html = template.slice(0, headStart) + head + template.slice(headEnd);
  html = html.replace(/\/js\/lf-data\.js\?v=[^"]*/, '/js/lf-data.js?v=' + bundleVer);
  for (const [f, v] of Object.entries(assetVer)) html = html.replace(new RegExp('/' + f.replace('.', '\\.') + '\\?v=[^"]*'), `/${f}?v=${v}`);
  /* stránky, které slova potřebují, si je stáhnou hned souběžně s ostatními skripty (stejný seznam jako WORDLESS v app.js) */
  if (!WORDLESS.has(p.parts[0])) html = html.replace('<script src="/js/lf-data.js', `<link rel="preload" as="script" href="${WORDS_SRC}">\n  <script src="/js/lf-data.js`);
  html = html.replace(mainRe, () => `<main id="app" tabindex="-1">\n${p.body}\n</main>`);
  const file = p.parts.length ? path.join(PUB, ...p.parts) + '.html' : path.join(PUB, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  urls.push(m.url);
}

const prio = u => u === LF_SEO.SITE + '/' ? '1.0' : u.split('/').length <= 4 ? '0.8' : '0.6';
fs.writeFileSync(path.join(PUB, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u}</loc><lastmod>${UPDATED}</lastmod><priority>${prio(u)}</priority></url>`).join('\n')}
</urlset>
`);
console.log(`Hotovo: ${pages.length} stránek a sitemap.xml`);
