/* LangFanatic – aplikace (bez závislostí, bez build kroku) */
(() => {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const LEVELS = ['A1', 'A2', 'B1', 'B2'];
const LEVEL_INFO = {
  A1: { name: 'Začátečník', desc: 'Pozdravy, představení, čísla, rodina, nákup, základní věty v přítomném čase.' },
  A2: { name: 'Mírně pokročilý', desc: 'Minulý čas, dativ, vedlejší věty, cestování, zdraví, popis lidí a věcí.' },
  B1: { name: 'Středně pokročilý', desc: 'Préteritum, skloňování přídavných jmen, vztažné věty, konjunktiv, trpný rod.' },
  B2: { name: 'Pokročilý', desc: 'Nepřímá řeč, složité pasivní a participiální konstrukce, odborná a abstraktní slovní zásoba.' }
};
const { grammar: GRAMMAR, vocab: VOCAB, verbs: VERBS } = window.LF;
const SITU = window.LF.situations || [];
const app = $('#app');

/* ---------- slova se načítají zvlášť ----------
   Seznamy slov (js/lf-words.js) jsou většina dat webu, proto je stahujeme jen pro stránky,
   které je potřebují. Stránky v WORDLESS se vykreslí hned, bez nich. */
if (!window.LF.wordsSrc) window.LF.full = true;
/* stejný seznam je ve scripts/build-pages.mjs (kvůli přednačtení slov) */
const WORDLESS = new Set(['gramatika', 'zemepis', 'nemecko', 'nemcina', 'slovesa', 'testy', 'diskuze', 'kalendar', 'ucet', 'o-projektu', 'znacka', 'ochrana-soukromi', 'podminky', 'impressum', 'foto-prekladac', 'odmeny']);
let wordsP = null;
function loadWords() {
  if (window.LF.full) return Promise.resolve();
  return wordsP || (wordsP = new Promise((ok, bad) => {
    const sc = document.createElement('script'); sc.src = window.LF.wordsSrc;
    sc.onload = () => window.LF.full ? ok() : bad(new Error('Slovíčka se nenačetla.'));
    sc.onerror = () => { wordsP = null; sc.remove(); bad(new Error('Slovíčka se nenačetla.')); };
    document.head.append(sc);
  }));
}
const needsWords = href => { try { const p = new URL(href, location.href); return p.origin === location.origin && !WORDLESS.has(p.pathname.split('/').filter(Boolean)[0]); } catch { return false; } };
/* předem: když uživatel míří na odkaz, který slova potřebuje, a jinak po chvíli v klidu */
['pointerover', 'touchstart', 'focusin'].forEach(ev => document.addEventListener(ev, e => {
  const a = e.target.closest && e.target.closest('a[href], .search-btn, [data-search]');
  if (a && (!a.href || needsWords(a.href))) loadWords().catch(() => {});
}, { passive: true }));
addEventListener('load', () => { if (!(navigator.connection && navigator.connection.saveData)) setTimeout(() => (window.requestIdleCallback || setTimeout)(() => loadWords().catch(() => {})), 4000); });

/* ---------- adresy ---------- */
const curParts = () => decodeURIComponent(location.pathname).split('/').filter(Boolean).map(x => x.replace(/\.html$/, ''));
function go(href) {
  const same = href === location.pathname + location.search;
  history[same ? 'replaceState' : 'pushState'](null, '', href);
  route();
}

/* ---------- úložiště pokroku ---------- */
const KEY = 'langfanatic-v1';
const defaults = () => ({ level: 'A1', grammar: {}, vocab: {}, known: {}, xp: 0, days: [], answered: 0, correct: 0, situ: {}, srs: {}, games: {}, mist: {}, mine: {} });
let S;
try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch { S = defaults(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} afterSave(); };
function afterSave() { pushProgress(); renderAccountBtn(); }
const today = () => new Date().toISOString().slice(0, 10);
function touchDay() { const d = today(); if (!S.days.includes(d)) { S.days.push(d); S.days = S.days.slice(-400); } }
function streak() {
  const set = new Set(S.days); let n = 0; const d = new Date();
  if (!set.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
  while (set.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
/* ---------- opakování slovíček (Leitnerův systém) ----------
   S.srs[de] = [přihrádka, den dalšího opakování, den posledního opakování]; dny = počet dní od 1. 1. 1970 */
const SRS_DAYS = [0, 1, 3, 7, 14, 30, 60];
const dayNum = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
function srsMark(de, ok) {
  const c = S.srs[de], b = ok ? Math.min((c ? c[0] : 0) + 1, SRS_DAYS.length - 1) : 0, n = dayNum();
  S.srs[de] = [b, n + (ok ? SRS_DAYS[b] : 0), n];
}
function srsDue() {
  const n = dayNum(), map = new Map([...myWords(), ...allWords()].map(w => [w.de, w]));
  return Object.entries(S.srs).filter(([de, c]) => c[1] <= n && map.has(de)).sort((a, b) => a[1][0] - b[1][0] || a[1][1] - b[1][1]).map(([de]) => map.get(de));
}
function record(ok) { guestCount(); S.answered++; if (ok) { S.correct++; S.xp += 10; } touchDay(); save(); }

/* ---------- denní plán na 10 minut ----------
   Každý den 3 kroky: slovíčka (opakování nebo nová), chyby z gramatiky, jedno nové téma.
   S.plan = { d: den, g: id tématu, v: id tématu slovíček, done: { w, m, g } } */
function planToday() {
  const d = dayNum();
  if (S.plan && S.plan.d === d && GRAMMAR.some(t => t.id === S.plan.g)) return S.plan;
  const lv = S.level;
  const g = GRAMMAR.filter(t => t.level === lv).find(t => (S.grammar[t.id] || 0) < 70) || GRAMMAR.filter(t => (S.grammar[t.id] || 0) < 70)[0] || sample(GRAMMAR.filter(t => t.level === lv), 1)[0];
  const v = VOCAB.filter(t => t.level === lv).find(t => t.words.some(w => !S.srs[w.de] && !S.known[w.de])) || sample(VOCAB.filter(t => t.level === lv), 1)[0];
  S.plan = { d, g: g.id, v: v.id, done: { w: 0, m: 0, g: 0 } }; save();
  return S.plan;
}
function planMark(step) { const p = planToday(); if (!p.done[step]) { p.done[step] = 1; touchDay(); save(); } }
function planDone() { const p = planToday(); return ['w', 'm', 'g'].filter(k => p.done[k]).length; }
function planWords() {
  const due = srsDue();
  if (due.length) return { label: `Zopakuj ${Math.min(10, due.length)} ${due.length === 1 ? 'slovíčko' : Math.min(10, due.length) < 5 ? 'slovíčka' : 'slovíček'}, která ti dnes vyprší`, items: () => vocabQuiz(due.slice(0, 10), 10) };
  const t = VOCAB.find(x => x.id === planToday().v), fresh = t.words.filter(w => !S.srs[w.de] && !S.known[w.de]);
  return { label: `8 nových slovíček z tématu ${t.title}`, items: () => vocabQuiz(fresh.length >= 4 ? fresh.slice(0, 8) : t.words, 8) };
}
function planMist() {
  const list = mistList();
  if (list.length) return { label: `Oprav ${Math.min(6, list.length)} ${mistWord(Math.min(6, list.length))} ze sešitu chyb`, items: () => sample(list.map(x => x.ex), 6) };
  const done = GRAMMAR.filter(t => S.grammar[t.id] != null);
  const pool = (done.length ? done : GRAMMAR.filter(t => t.level === S.level)).flatMap(t => t.exercises).filter(e => e.type !== 'match');
  return { label: 'Rychlé opakování gramatiky (6 úloh)', items: () => sample(pool, 6) };
}
function planCard() {
  const n = planDone(), s = streak();
  return `<a class="plan-card${n === 3 ? ' done' : ''}" href="/plan">
    <div class="plan-ring" style="--p:${n / 3 * 100}"><b>${n}/3</b></div>
    <div class="plan-txt"><b>${n === 3 ? 'Dnešní plán máš hotový' : n ? 'Dokonči dnešní plán' : 'Dnešní plán na 10 minut'}</b>
    <span>${n === 3 ? 'Super, zítra tě čeká další.' : 'Slovíčka, oprava chyb a jedno nové téma.'}${s ? ` · série ${s} ${s === 1 ? 'den' : s < 5 ? 'dny' : 'dní'}` : ''}</span></div>${icon('right')}</a>`;
}
function pagePlan() {
  const p = planToday(), s = streak(), gt = GRAMMAR.find(t => t.id === p.g);
  const W = planWords(), M = planMist();
  const steps = [
    ['w', 'refresh', 'Slovíčka', W.label],
    ['m', 'target', 'Chyby a opakování', M.label],
    ['g', 'book', 'Nové téma', `${gt.title} (${gt.level}): přečti si výklad a udělej cvičení`]
  ];
  const n = planDone();
  app.innerHTML = `<div class="crumbs"><a href="/cviceni">Cvičení</a></div><h1>Dnešní plán</h1>
  <p class="muted">Každý den tři krátké kroky, dohromady asi 10 minut. Plán se skládá podle toho, co už umíš, a každý den je jiný.</p>
  <div class="plan-head"><div class="plan-ring big" style="--p:${n / 3 * 100}"><b>${n}/3</b></div>
    <div><b class="plan-streak">${s ? `Série: ${s} ${s === 1 ? 'den' : s < 5 ? 'dny' : 'dní'} v řadě` : 'Začni dnes svou sérii'}</b><p class="muted small">${n === 3 ? 'Hotovo! Dnešek se počítá do série.' : 'Den se počítá do série, jakmile něco procvičíš.'}</p></div></div>
  <ol class="plan-steps">${steps.map(([k, ic, h, d], i) => `<li class="${p.done[k] ? 'ok' : ''}"><span class="ps-n">${p.done[k] ? icon('check') : i + 1}</span><div class="ps-t"><b>${icon(ic)} ${h}</b><span class="muted">${esc(d)}</span></div>
    ${k === 'g' ? `<a class="btn ${p.done[k] ? '' : 'primary'}" href="/gramatika/${gt.id}?plan=1">${p.done[k] ? 'Znovu' : 'Otevřít'}</a>` : `<button class="btn ${p.done[k] ? '' : 'primary'}" data-step="${k}">${p.done[k] ? 'Znovu' : 'Začít'}</button>`}</li>`).join('')}</ol>
  <div id="quiz" class="plan-quiz"></div>
  ${n === 3 ? `<div class="note-box plan-fin">${icon('check')}<span><b>Dnešní plán je hotový.</b> Jestli máš chuť na víc, zkus <a href="/hry">hru</a> nebo <a href="/testy">test</a>.</span></div>` : ''}`;
  $$('[data-step]').forEach(b => b.onclick = () => {
    const k = b.dataset.step, src = k === 'w' ? W : M, items = src.items();
    if (!items.length) { planMark(k); return pagePlan(); }
    $('#quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
    runQuiz($('#quiz'), items, { onFinish: () => { planMark(k); $('#quiz').insertAdjacentHTML('beforeend', `<div class="btn-row plan-back"><a class="btn primary" href="/plan">Pokračovat v plánu ${icon('right')}</a></div>`); } });
  });
}

/* ---------- výslovnost s mikrofonem (Web Speech API, rozpoznávání běží v prohlížeči) ---------- */
const normWords = s => s.toLowerCase().replace(/ß/g, 'ss').replace(/[’‘`´]/g, "'").replace(/[^\p{L}\p{N}']+/gu, ' ').split(/\s+/).filter(Boolean);
const deUml = w => w.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u');
function pronScore(target, heard) {
  /* každé zobrazené slovo se hodnotí samo; pomlčky a jiné znaky bez písmen se neznačí */
  const pool = normWords(heard).map(deUml);
  const tw = target.replace(/[„“"]/g, '').split(/\s+/).filter(Boolean);
  let total = 0, hit = 0;
  const marks = tw.map(tok => {
    const parts = normWords(tok); if (!parts.length) return null;
    const ok = parts.every(w => { const k = pool.indexOf(deUml(w)); if (k >= 0) { pool[k] = null; return true; } return false; });
    total += parts.length; if (ok) hit += parts.length;
    return ok;
  });
  return { tw, marks, pct: total ? Math.round(hit / total * 100) : 0 };
}
function pagePronounce() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const sid = new URLSearchParams(location.search).get('s');
  const upto = LEVELS.slice(0, LEVELS.indexOf(S.level) + 1);
  const src = sid ? SITU.filter(t => t.id === sid) : SITU.filter(t => upto.includes(t.level));
  const pool = src.flatMap(t => t.phrases.map(p => ({ ...p, t }))).filter(p => !/[…]/.test(p.de) && p.de.length >= 4 && p.de.length <= 70);
  const one = src.length === 1 ? src[0] : null;
  app.innerHTML = `<div class="crumbs"><a href="/cviceni">Cvičení</a>${one ? ` › <a href="/situace/${one.id}">${esc(one.title)}</a>` : ''}</div><h1>Výslovnost s mikrofonem</h1>
  <p class="muted">Poslechni si větu, pak klepni na mikrofon a řekni ji německy. Web ti ukáže, která slova rozuměl a která ne.${one ? '' : ` Věty jsou z rozhovorů do úrovně ${S.level}.`}</p>
  ${SR ? '' : `<div class="note-box">${icon('x')}<span><b>Tenhle prohlížeč neumí rozpoznávat řeč.</b> Funguje to v Chrome, Edge a Safari (i na iPhonu). Věty si tu ale můžeš aspoň poslechnout.</span></div>`}
  <div class="pron card"><div class="pron-top"><span class="muted small" id="pr-src"></span><span class="muted small" id="pr-cnt"></span></div>
    <div class="pron-cz" id="pr-cz"></div><div class="pron-de" id="pr-de" lang="de"></div>
    <div class="pron-btns"><button class="btn" id="pr-play">${icon('volume')} Poslechnout</button><button class="btn primary pron-mic" id="pr-mic" ${SR ? '' : 'disabled'}>${icon('mic')} <span>Říct</span></button><button class="btn" id="pr-next">Další věta ${icon('right')}</button></div>
    <div class="pron-res" id="pr-res" aria-live="polite"></div></div>
  ${SR ? `<p class="muted small">Řeč rozpoznává tvůj prohlížeč. Chrome a Edge k tomu posílají nahrávku na servery Googlu nebo Microsoftu, Safari na servery Applu. LangFanatic nahrávku nedostává ani neukládá. Víc v <a href="/ochrana-soukromi">zásadách ochrany osobních údajů</a>.</p>` : ''}`;
  if (!pool.length) { $('#pr-de').textContent = 'Tady zatím nejsou žádné věty.'; return; }
  let cur, rec, tries = 0, okCount = 0, done = 0;
  const next = () => {
    cur = sample(pool, 1)[0]; tries = 0;
    $('#pr-cz').textContent = cur.cz; $('#pr-de').textContent = cur.de;
    $('#pr-src').textContent = cur.t.title + ' · ' + cur.t.level; $('#pr-res').innerHTML = '';
  };
  const show = (heard, alts) => {
    const best = alts.map(a => pronScore(cur.de, a)).sort((a, b) => b.pct - a.pct)[0];
    const ok = best.pct >= 80; tries++; done++; if (ok) okCount++;
    if (tries === 1) record(ok);
    $('#pr-cnt').textContent = `${okCount} / ${done} správně`;
    $('#pr-de').innerHTML = best.tw.map((w, i) => `<span class="${best.marks[i] == null ? '' : best.marks[i] ? 'pw-ok' : 'pw-bad'}">${esc(w)}</span>`).join(' ');
    $('#pr-res').innerHTML = `<div class="feedback ${ok ? 'ok' : best.pct >= 50 ? '' : 'bad'}">${ok ? icon('check') + ' <b>Výborně!</b>' : best.pct >= 50 ? '<b>Skoro.</b> Červená slova zkus vyslovit pečlivěji.' : icon('x') + ' <b>Tohle jsem nepochopil.</b> Poslechni si to a zkus to znovu.'} <span class="muted">(${best.pct} %)</span><span class="why">Slyšel jsem: „${esc(heard || '…')}“</span></div>`;
  };
  $('#pr-play').onclick = () => speak(cur.de, sndKey('f', cur.de));
  $('#pr-next').onclick = () => { if (rec) rec.abort(); next(); };
  $('#pr-mic').onclick = () => {
    const b = $('#pr-mic');
    if (rec) { rec.stop(); return; }
    rec = new SR(); rec.lang = 'de-DE'; rec.interimResults = false; rec.maxAlternatives = 4;
    b.classList.add('rec'); $('span', b).textContent = 'Poslouchám…';
    $('#pr-res').innerHTML = '<p class="muted small">Mluv teď, nahrávání skončí samo.</p>';
    rec.onresult = e => { const r = e.results[0]; const alts = [...r].map(a => a.transcript); show(alts[0], alts); };
    rec.onerror = e => {
      const msg = { 'not-allowed': 'Prohlížeč nemá povolený mikrofon. Povol ho u adresy webu a zkus to znovu.', 'service-not-allowed': 'Prohlížeč nemá povolený mikrofon. Povol ho u adresy webu a zkus to znovu.', 'no-speech': 'Nic jsem neslyšel. Zkus to znovu a mluv trochu hlasitěji.', 'network': 'Rozpoznávání řeči potřebuje internet. Zkus to znovu.', 'aborted': '' }[e.error] ?? 'Něco se nepovedlo, zkus to znovu.';
      if (msg) $('#pr-res').innerHTML = `<div class="feedback bad">${esc(msg)}</div>`;
    };
    rec.onend = () => { rec = null; b.classList.remove('rec'); $('span', b).textContent = 'Říct'; };
    try { rec.start(); } catch { rec = null; b.classList.remove('rec'); }
  };
  next();
}

/* ---------- obsah pro vyhledávače i lidi: časté otázky, popisy, datum aktualizace ---------- */
const LF_FAQ = window.LF_FAQ || {}, LF_INFO = window.LF_INFO || {};
const h2ify = (html, title) => { const x = LF.genderTables(html).replace(/<(\/?)h3>/g, '<$1h2>'); return /^\s*<h2/.test(x) ? x : `<h2>${esc(title)}: jak to funguje</h2>\n` + x; };
const faqHtml = id => (LF_FAQ[id] || []).length ? `<section class="faq"><h2>Časté otázky</h2>${LF_FAQ[id].map(([q, a]) => `<div class="faq-i"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}</section>` : '';
const infoHtml = k => LF_INFO[k] ? `<div class="seo-info">${LF_INFO[k]}</div>` : '';
function updatedHtml() { const m = document.querySelector('meta[name="lf-updated"]'), d = m && m.content.split('-'); return d && d.length === 3 ? `<p class="muted small updated">Naposledy aktualizováno ${+d[2]}. ${+d[1]}. ${d[0]}</p>` : ''; }
/* ---------- sešit chyb: gramatické úlohy, ve kterých se člověk spletl ----------
   Klíč úlohy = id tématu#pořadí. Úloha zmizí po dvou správných odpovědích za sebou. */
let EX_KEY = null;
function exKeys() {
  if (!EX_KEY) { EX_KEY = new Map(); GRAMMAR.forEach(t => t.exercises.forEach((e, k) => EX_KEY.set(e, t.id + '#' + k))); }
  return EX_KEY;
}
function mistMark(ex, ok) {
  const key = exKeys().get(ex); if (!key) return;
  S.mist = S.mist || {};
  if (!ok) S.mist[key] = { n: 0, t: Date.now() };
  else if (S.mist[key] && ++S.mist[key].n >= 2) delete S.mist[key];
}
function mistList() {
  const out = [];
  for (const key of Object.keys(S.mist || {})) {
    const [id, k] = key.split('#'), t = GRAMMAR.find(g => g.id === id), ex = t && t.exercises[+k];
    if (ex) out.push({ key, t, ex }); else delete S.mist[key];
  }
  return out.sort((a, b) => S.mist[b.key].t - S.mist[a.key].t);
}
const mistWord = n => n === 1 ? 'úloha' : n < 5 ? 'úlohy' : 'úloh';
function pageMistakes() {
  const list = mistList();
  app.innerHTML = `<div class="crumbs"><a href="/cviceni">Cvičení</a></div><h1>Moje chyby</h1>
  <p class="muted">Sem se ukládá každá gramatická úloha, ve které ses spletl/a. Když ji dvakrát za sebou zodpovíš správně, ze seznamu zmizí.</p>
  ${list.length ? `<div class="mist-sum"><b>${list.length} ${mistWord(list.length)}</b> k procvičení ${(n => n === 1 ? 'z 1 tématu' : `z ${n} témat`)(new Set(list.map(x => x.t.id)).size)}</div>
  <div id="quiz"></div>
  <details class="mist-topics"><summary>Ze kterých témat</summary><ul class="st-last">${Object.values(list.reduce((m, x) => { (m[x.t.id] ||= { t: x.t, n: 0 }).n++; return m; }, {})).sort((a, b) => b.n - a.n).map(x => `<li><a href="/gramatika/${x.t.id}">${esc(x.t.title)}</a><span class="muted">${x.n}× · ${x.t.level}</span></li>`).join('')}</ul></details>`
  : `<div class="empty-state"><p><b>Zatím tu nic není.</b> Jakmile se v nějakém cvičení z gramatiky spleteš, úloha se sem uloží a můžeš si ji procvičit znovu.</p><a class="btn primary" href="/cviceni/chyby">Procvičit náhodnou gramatiku</a></div>`}`;
  if (!list.length) return;
  const gen = () => sample(mistList().map(x => x.ex), 15);
  runQuiz($('#quiz'), gen(), { regenerate: () => { const g = gen(); if (!g.length) { pageMistakes(); return []; } return g; } });
}

/* ---------- výslovnost ---------- */
// Namluvené nahrávky (situace, fráze, poslechy v testech) leží v /audio/<klíč>.mp3. Klíč je otisk textu a toho, kdo ho říká;
// stejně ho počítá scripts/hlasy/seznam.mjs. Když nahrávka chybí, přečte text hlas prohlížeče.
function sndKey(...parts) {
  const s = parts.join('|'); let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}
let deVoice = null, deVoices = [];
// Hodnocení hlasů: přednost mají neurální / „přirozené“ hlasy (Edge Natural, Google, Apple Premium/Enhanced, Siri),
// robotické syntezátory (eSpeak apod.) jdou až na konec.
function voiceScore(v) {
  const n = (v.name || '').toLowerCase(); let sc = 0;
  if (v.lang === 'de-DE') sc += 5; else if (/^de/i.test(v.lang || '')) sc += 3; else return -1;
  if (/natural|neural|online/.test(n)) sc += 40;
  if (/premium/.test(n)) sc += 35;
  if (/enhanced|erweitert|siri/.test(n)) sc += 30;
  if (/google/.test(n)) sc += 25;
  if (/katja|conrad|amala|seraphina|florian|killian|anna|helena|markus|petra|yannick/.test(n)) sc += 8;
  if (/espeak|compact|kompakt|robot/.test(n)) sc -= 30;
  if (!v.localService) sc += 2;
  return sc;
}
function pickVoice() {
  deVoices = speechSynthesis.getVoices().filter(v => voiceScore(v) >= 0).sort((a, b) => voiceScore(b) - voiceScore(a));
  deVoice = deVoices[0] || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
// Lidštější podání: přirozené tempo, žádné závorky a lomítka, krátké pauzy mezi větami.
function cleanSay(t) { return String(t).replace(/\(.*?\)/g, '').replace(/\s*\/\s*/g, ', ').replace(/…|\.\.\./g, '.').replace(/\s+/g, ' ').trim(); }
function utter(text, { voice = deVoice, rate = .95, pitch = 1 } = {}) {
  const u = new SpeechSynthesisUtterance(cleanSay(text));
  u.lang = 'de-DE'; u.rate = rate; u.pitch = pitch; if (voice) u.voice = voice;
  return u;
}
// Nahrávky stahujeme celé (fetch → blob): Safari by u přímé adresy chtělo stahování po částech, které statický hosting neumí.
const SND_NOTE = 'Hlasy v nahrávkách vytvořil počítač.';
const SND_V = 2; // zvednout po výměně hlasů u stejných textů, jinak prohlížeče měsíc hrají staré nahrávky
const sndUrls = new Map();
let sndEl = null, sayNow = null;
function sndLoad(key) {
  if (!sndUrls.has(key)) sndUrls.set(key, fetch(`/audio/${key}.mp3?v=${SND_V}`)
    .then(r => r.ok && /^audio\//.test(r.headers.get('content-type') || '') ? r.blob() : Promise.reject())
    .then(b => URL.createObjectURL(b)).catch(() => { sndUrls.delete(key); return null; }));
  return sndUrls.get(key);
}
// Mobily dovolí zvuk jen přímo po klepnutí, proto přehrávač hned pustí ticho a další nahrávky hraje tentýž prvek.
function sndUnlock() {
  if (sndEl) return;
  sndEl = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA');
  sndEl.play().catch(() => {});
}
// Přehraje řadu replik postupně s krátkou pauzou, jako když mluví člověk. Replika s `snd` má nahrávku, ostatní čte prohlížeč.
let sayQueueId = 0;
function sayQueue(items, onEnd) {
  stopSpeech();
  const id = sayQueueId;
  if (items.some(it => it.snd)) sndUnlock();
  const next = async i => {
    if (id !== sayQueueId) return;
    if (i >= items.length) { onEnd && onEnd(true); return; }
    const it = items[i];
    let done = false, started = false;
    const start = () => { if (!started && !done) { started = true; it.onstart && it.onstart(); } };
    const go = () => { if (done) return; done = true; sayNow = null; it.onend && it.onend(); setTimeout(() => next(i + 1), it.pause ?? 350); };
    sayNow = go;
    const read = () => {
      if (done || id !== sayQueueId) return;
      if (!('speechSynthesis' in window)) { go(); return; }
      const u = utter(it.text, it);
      u.onstart = start; u.onend = go; u.onerror = go;
      speechSynthesis.speak(u);
    };
    if (!it.snd) { read(); return; }
    if (items[i + 1] && items[i + 1].snd) sndLoad(items[i + 1].snd);
    const url = await sndLoad(it.snd);
    if (done || id !== sayQueueId) return;
    if (!url) { read(); return; }
    sndEl.onended = go; sndEl.onerror = read;
    sndEl.src = url;
    sndEl.play().then(start, read);
  };
  next(0);
}
function stopSpeech() {
  sayQueueId++;
  if (sndEl) { sndEl.onended = sndEl.onerror = null; sndEl.pause(); }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (sayNow) sayNow();
}
function speak(text, snd) { sayQueue([{ text, snd }]); }
/* ---------- registrace: limit cvičení bez účtu, zamčené testy a materiály ---------- */
const GUEST_LIMIT = 20;
const guestN = () => +(localStorage.getItem('lf_guest_n') || 0);
function guestCount() { if (!ME) localStorage.setItem('lf_guest_n', guestN() + 1); }
const gateOn = () => authReady && authOnline && !ME;
const guestBlocked = () => gateOn() && guestN() >= GUEST_LIMIT;
function rememberNext() { try { sessionStorage.setItem('lf_next', location.pathname + location.search); } catch {} }
function lockCard(title, text) {
  return `<section class="card lock-card">${icon('key')}<h2>${title}</h2><p>${text}</p>
    <div class="btn-row"><a class="btn primary" href="/ucet?rezim=registrace" data-next>${icon('check')} Vytvořit účet zdarma</a><a class="btn" href="/ucet" data-next>Už mám účet, přihlásit</a></div>
    <p class="muted small">Registrace trvá pár vteřin a jde i přes Google. Tvůj dosavadní pokrok se k účtu přidá.</p></section>`;
}
function showGate() {
  if ($('#gate')) return;
  const m = h(`<div id="gate" class="gate-bg" role="dialog" aria-modal="true" aria-label="Pokračuj s bezplatným účtem">${lockCard('Pokračuj s bezplatným účtem', `Máš za sebou ${GUEST_LIMIT} cvičení, paráda. Aby ses mohl(a) učit dál, vytvoř si účet. Je zdarma a pokrok (XP, série dní, naučená slovíčka) se ti uloží na mobilu i na počítači.`)}</div>`);
  $('.lock-card', m).insertAdjacentHTML('beforeend', '<button class="gate-x" aria-label="Zavřít">×</button>');
  const back = document.activeElement;
  const close = () => { m.remove(); document.removeEventListener('keydown', key, true); if (back && back.isConnected) back.focus(); };
  /* Klávesnice: Escape okno zavře a Tab zůstane uvnitř. */
  const key = e => {
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const f = $$('a[href], button', m), i = f.indexOf(document.activeElement);
    e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  };
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('.gate-x') || e.target.closest('[data-next]')) close(); });
  document.addEventListener('keydown', key, true);
  document.body.append(m);
  $('a[href], button', m).focus();
}
document.addEventListener('click', e => { if (e.target.closest('[data-next]')) rememberNext(); }, true);
// Po vyčerpání limitu zablokuje odpovídání ve cvičeních a hrách (čtení, slovíčka a výslovnost zůstávají volné).
['click', 'keydown'].forEach(t => document.addEventListener(t, e => {
  if (!guestBlocked() || !e.target.closest || !e.target.closest('[data-gate]')) return;
  if (t === 'keydown' && !['Enter', ' '].includes(e.key) && !e.target.closest('#game')) return;
  e.preventDefault(); e.stopImmediatePropagation(); showGate();
}, true));
const speakBtn = (text, snd) => `<button class="speak" data-say="${esc(text)}"${snd ? ` data-snd="${snd}"` : ''} title="Přehrát výslovnost" aria-label="Přehrát">${icon('volume')}</button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) { e.preventDefault(); e.stopPropagation(); speak(b.dataset.say, b.dataset.snd); } });

/* ---------- pomůcky pro slovíčka ---------- */
function gender(de) {
  if (/^der /.test(de)) return 'm'; if (/^die /.test(de)) return 'f'; if (/^das /.test(de)) return 'n';
  return '';
}
function colorWord(de, pl) {
  const g = gender(de);
  if (!g || pl === "") return esc(de);
  const [art, ...rest] = de.split(' ');
  return `<span class="${g}">${art}</span> ${esc(rest.join(' '))}`;
}
const isNoun = w => !!gender(w.de) && !!w.pl;
const allWords = (upTo) => VOCAB.filter(t => !upTo || LEVELS.indexOf(t.level) <= LEVELS.indexOf(upTo)).flatMap(t => t.words.map(w => ({ ...w, topic: t.id, level: t.level })));

/* ---------- porovnání odpovědí ---------- */
const norm = s => String(s).toLowerCase().replace(/[.,!?;:„“"()…]/g, ' ').replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
const translit = s => s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
function compare(given, answers) {
  const g = norm(given);
  if (!g) return { ok: false };
  for (const a of answers) { if (norm(a) === g) return { ok: true }; }
  for (const a of answers) { if (translit(norm(a)) === translit(g)) return { ok: true, note: 'Pozor na přehlásky a ß: správně je „' + a + '“.' }; }
  return { ok: false };
}
const fmtQ = q => esc(q).replace(/_{2,}/g, '<span class="gap">…</span>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

/* ---------- typy cvičení ---------- */
const TYPE_LABEL = { choice: 'Vyber správnou možnost', input: 'Doplň', order: 'Seřaď slova do věty', match: 'Spoj dvojice' };
const TYPES = {
  choice: {
    render(body, ex, done) {
      body.append(h(`<div class="quiz-q">${fmtQ(ex.q)}</div>`));
      const opts = h('<div class="opts"></div>');
      shuffle(ex.options).forEach(o => {
        const b = h(`<button class="opt">${esc(o)}</button>`);
        b.onclick = () => {
          const ok = o === ex.answer;
          $$('.opt', opts).forEach(x => { x.disabled = true; if (x.textContent === ex.answer) x.classList.add('ok'); });
          if (!ok) b.classList.add('bad');
          done(ok, ex.answer, '', o);
        };
        opts.append(b);
      });
      body.append(opts);
      return { needsCheck: false };
    }
  },
  input: {
    render(body, ex, done) {
      body.append(h(`<div class="quiz-q">${fmtQ(ex.q)}</div>`));
      const inp = h('<input class="answer-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Napiš odpověď…">');
      body.append(inp, umlautBar(inp));
      setTimeout(() => inp.focus({ preventScroll: true }), 30);
      return {
        needsCheck: true, input: inp,
        check() {
          const r = compare(inp.value, ex.answer);
          inp.classList.add(r.ok ? 'ok' : 'bad'); inp.disabled = true;
          done(r.ok, ex.answer[0], r.note, inp.value.trim());
        }
      };
    }
  },
  order: {
    render(body, ex, done) {
      const words = ex.answer[0].replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean);
      body.append(h(`<div class="quiz-q">Sestav větu:</div>`));
      const target = h('<div class="chips target"></div>'), pool = h('<div class="chips"></div>');
      let order = shuffle(words.map((w, i) => ({ w, i })));
      if (order.map(x => x.w).join(' ') === words.join(' ') && words.length > 1) order = order.reverse();
      order.forEach(item => {
        const c = h(`<button class="chip">${esc(item.w)}</button>`);
        c.onclick = () => { (c.parentNode === pool ? target : pool).append(c); };
        pool.append(c);
      });
      body.append(target, pool);
      return {
        needsCheck: true,
        check() {
          const given = $$('.chip', target).map(c => c.textContent).join(' ');
          const r = compare(given, ex.answer);
          $$('.chip', body).forEach(c => c.disabled = true);
          target.style.borderColor = r.ok ? 'var(--ok)' : 'var(--bad)';
          done(r.ok, ex.answer[0], '', given);
        }
      };
    }
  },
  match: {
    render(body, ex, done) {
      body.append(h(`<div class="quiz-q">Spoj, co k sobě patří:</div>`));
      const grid = h('<div class="match"></div>');
      const L = shuffle(ex.pairs.map((p, i) => ({ t: p[0], i }))), R = shuffle(ex.pairs.map((p, i) => ({ t: p[1], i })));
      const colL = h('<div style="display:grid;gap:8px"></div>'), colR = h('<div style="display:grid;gap:8px"></div>');
      let sel = null, mistakes = 0, found = 0;
      const mk = (item, side) => {
        const b = h(`<button class="opt">${esc(item.t)}</button>`); b.dataset.i = item.i; b.dataset.side = side;
        b.onclick = () => {
          if (b.classList.contains('done')) return;
          if (side === 'L') speak(item.t);
          if (!sel || sel.dataset.side === side) { $$('.sel', grid).forEach(x => x.classList.remove('sel')); sel = b; b.classList.add('sel'); return; }
          if (sel.dataset.i === b.dataset.i) {
            [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); x.disabled = true; });
            found++; sel = null;
            if (found === ex.pairs.length) done(mistakes === 0, null, mistakes ? `Počet chyb: ${mistakes}` : '');
          } else {
            mistakes++; b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 400);
          }
        };
        return b;
      };
      L.forEach(x => colL.append(mk(x, 'L'))); R.forEach(x => colR.append(mk(x, 'R')));
      grid.append(colL, colR); body.append(grid);
      return { needsCheck: false };
    }
  }
};
function umlautBar(inp) {
  const bar = h('<div class="umlauts"></div>');
  ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].forEach(ch => {
    const b = h(`<button type="button" tabindex="-1">${ch}</button>`);
    b.onclick = () => { const s = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? s; inp.value = inp.value.slice(0, s) + ch + inp.value.slice(e); inp.focus(); inp.setSelectionRange(s + 1, s + 1); };
    bar.append(b);
  });
  return bar;
}

/* ---------- engine kvízu ---------- */
/* Nadpis úlohy z gramatiky (js/data/ulohy.js), aby bylo jasné, o čem otázka je. */
const taskOf = ex => { const key = exKeys().get(ex); if (!key || !window.LF.taskOf) return null; const [id, k] = key.split('#'); return window.LF.taskOf(id, k); };
const taskHtml = ex => { const t = taskOf(ex); return t ? `<div class="quiz-task"><h2>${esc(t[0])}</h2><p>${esc(t[1])}</p></div>` : ''; };
function runQuiz(root, items, opts = {}) {
  root.dataset.gate = '1';
  if (opts.exam) return runExam(root, items.filter(e => e.type !== 'match'), opts);
  let i = 0; const res = items.map(() => null);
  const score = () => res.filter(r => r && r.ok).length;
  root.innerHTML = '';
  const wrap = h('<div class="quiz"></div>'); root.append(wrap);
  const render = () => {
    if (i >= items.length) return finish();
    const ex = items[i], prev = res[i];
    wrap.innerHTML = `
      <div class="quiz-top"><span>${i + 1} / ${items.length}</span><div class="progress"><div style="width:${res.filter(Boolean).length / items.length * 100}%"></div></div><span>✓ ${score()}</span></div>
      ${opts.noTask ? '' : taskHtml(ex)}
      <div class="quiz-type">${ex.label || TYPE_LABEL[ex.type]}</div>
      ${prev ? `<p class="muted small quiz-again">${icon('left')} Vracíš se k otázce. Minule: <b>${prev.ok ? 'správně' : 'špatně'}</b>${prev.given ? ` (${esc(prev.given)})` : ''}. Můžeš odpovědět znovu, nebo pokračovat dál.</p>` : ''}
      <div class="quiz-body"></div>
      <div class="feedback hidden"></div>
      <div class="quiz-actions"><button class="btn prev ${i ? '' : 'hidden'}">← Předchozí</button><button class="btn primary check">Zkontrolovat</button><button class="btn primary next ${prev ? '' : 'hidden'}">Další →</button></div>`;
    const body = $('.quiz-body', wrap), fb = $('.feedback', wrap), checkBtn = $('.check', wrap), nextBtn = $('.next', wrap);
    let answered = false;
    const done = (ok, correct, note, given) => {
      if (answered) return; answered = true;
      if (ex.word) srsMark(ex.word, ok);
      mistMark(ex, ok);
      if (!prev) record(ok);
      res[i] = { ex, ok, correct, given, note };
      $('.quiz-top span:last-child', wrap).textContent = '✓ ' + score();
      fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
      fb.innerHTML = (ok ? icon('check') + ' Správně!' : icon('x') + ' Špatně.' + (correct ? ` Správně: <b>${esc(correct)}</b>` : '')) +
        (note ? `<span class="why">${esc(note)}</span>` : '') + (ex.explain ? `<span class="why">${icon('bulb')} ${esc(ex.explain)}</span>` : '');
      if (correct && /[a-zäöüß]/i.test(correct) && ex.speakAnswer !== false) fb.insertAdjacentHTML('beforeend', ' ' + speakBtn(ex.sayText || fullSentence(ex, correct)));
      checkBtn.classList.add('hidden'); nextBtn.classList.remove('hidden'); nextBtn.focus({ preventScroll: true });
      document.dispatchEvent(new CustomEvent('lf:answer', { detail: { ok, wrap, correct } }));
    };
    delete ex._opts; delete ex._order;
    const api = TYPES[ex.type].render(body, ex, done);
    if (!api.needsCheck) checkBtn.classList.add('hidden');
    checkBtn.onclick = () => api.check();
    if (api.input) api.input.addEventListener('keydown', e => { if (e.key === 'Enter' && !answered) { e.preventDefault(); api.check(); } });
    nextBtn.onclick = () => { i++; render(); };
    $('.prev', wrap).onclick = () => { if (i > 0) { i--; render(); } };
  };
  const finish = () => {
    const log = res.filter(Boolean), wrong = log.filter(r => !r.ok);
    const pct = Math.round(score() / items.length * 100);
    wrap.innerHTML = resultHtml(pct, score(), items.length, wrong.length, opts) + reviewHtml(log, opts.noTask);
    bindResult(wrap, root, items, wrong.map(w => w.ex), opts);
    if (opts.onFinish) opts.onFinish(pct);
    document.dispatchEvent(new CustomEvent('lf:finish', { detail: { pct, wrap } }));
  };
  render();
}
const quizMsg = pct => pct === 100 ? 'Perfektní!' : pct >= 80 ? 'Výborně!' : pct >= 50 ? 'Dobrá práce, ještě trochu procvičit.' : 'Nevzdávej to, zopakuj si výklad a zkus to znovu.';
const resultHtml = (pct, score, n, nWrong, opts) => `<div class="result"><div class="big">${pct} %</div><p>${score} z ${n} správně · ${quizMsg(pct)}</p>
  <div class="btn-row" style="justify-content:center"><button class="btn primary again">Znovu</button>${nWrong ? '<button class="btn redo">Procvičit chyby</button>' : ''}${opts.nextHref ? `<a class="btn gold" href="${opts.nextHref}">${opts.nextLabel || 'Pokračovat'} →</a>` : ''}</div></div>`;
const qText = ex => ex.q || (ex.type === 'match' ? 'Spojování dvojic' : ex.type === 'order' ? 'Sestav větu' : '');
const reviewHtml = (log, noTask) => `<div class="review"><h3>Přehled odpovědí</h3><ol>${log.map(l => `<li class="${l.ok ? 'ok' : 'bad'}">
  <span class="rv-ic">${icon(l.ok ? 'check' : 'x')}</span><div>${noTask || !taskOf(l.ex) ? '' : `<div class="rv-t">${esc(taskOf(l.ex)[0])}</div>`}<div class="rv-q">${fmtQ(qText(l.ex))}</div>
  <div class="rv-a">${l.ex.type === 'match' ? (l.ok ? 'Bez chyby' : esc(l.note || 'S chybami')) : `Tvoje odpověď: <b>${l.given == null || l.given === '' ? '<i>bez odpovědi</i>' : esc(l.given)}</b>${l.ok ? '' : `${l.correct ? ` · správně: <b class="rv-c">${esc(l.correct)}</b>` : ''}`}`}</div>
  ${!l.ok && l.ex.explain ? `<div class="rv-x">${icon('bulb')} ${esc(l.ex.explain)}</div>` : ''}</div></li>`).join('')}</ol></div>`;
function bindResult(wrap, root, items, wrongEx, opts) {
  $('.again', wrap).onclick = () => runQuiz(root, opts.regenerate ? opts.regenerate() : shuffleKeepMatch(items), opts);
  const redo = $('.redo', wrap); if (redo) redo.onclick = () => runQuiz(root, wrongEx, { ...opts, exam: false, onFinish: null });
}
/* Režim testu: bez okamžité opravy, dá se vracet a měnit odpovědi, vyhodnotí se na konci. */
function runExam(root, items, opts) {
  items.forEach(e => { delete e._opts; delete e._order; });
  let i = 0; const ans = items.map(() => null);
  root.innerHTML = '';
  const wrap = h('<div class="quiz exam"></div>'); root.append(wrap);
  const answered = () => ans.filter(a => a != null && a !== '').length;
  const grade = (ex, a) => {
    if (a == null || a === '') return false;
    if (ex.type === 'choice') return a === ex.answer;
    return compare(a, ex.answer).ok;
  };
  const render = () => {
    const ex = items[i];
    wrap.innerHTML = `
      <div class="quiz-top"><span>${i + 1} / ${items.length}</span><div class="progress"><div style="width:${answered() / items.length * 100}%"></div></div><span>${answered()} zodpovězeno</span></div>
      <div class="exam-dots">${items.map((_, k) => `<button class="${k === i ? 'cur' : ''} ${ans[k] != null && ans[k] !== '' ? 'done' : ''}" data-go="${k}" aria-label="Otázka ${k + 1}">${k + 1}</button>`).join('')}</div>
      ${taskHtml(ex)}
      <div class="quiz-type">${ex.label || TYPE_LABEL[ex.type]}</div>
      <div class="quiz-body"></div>
      <p class="muted small exam-hint">Odpověď můžeš kdykoli změnit. Výsledek uvidíš na konci.</p>
      <div class="quiz-actions exam-nav"><button class="btn prev" ${i ? '' : 'disabled'}>← Předchozí</button>
        ${i < items.length - 1 ? '<button class="btn primary nxt">Další →</button>' : ''}<button class="btn ${i === items.length - 1 ? 'primary' : 'ghost'} fin">${icon('check')} Vyhodnotit</button></div>`;
    const body = $('.quiz-body', wrap);
    const save = v => { ans[i] = v; const d = $(`[data-go="${i}"]`, wrap); d.classList.toggle('done', v != null && v !== ''); $('.quiz-top span:last-child', wrap).textContent = answered() + ' zodpovězeno'; $('.quiz-top .progress div', wrap).style.width = answered() / items.length * 100 + '%'; };
    if (ex.type === 'choice') {
      body.append(h(`<div class="quiz-q">${fmtQ(ex.q)}</div>`));
      const o = h('<div class="opts"></div>');
      (ex._opts = ex._opts || shuffle(ex.options)).forEach(opt => {
        const b = h(`<button class="opt ${ans[i] === opt ? 'sel' : ''}">${esc(opt)}</button>`);
        b.onclick = () => { $$('.opt', o).forEach(x => x.classList.toggle('sel', x === b)); save(opt); };
        o.append(b);
      });
      body.append(o);
    } else if (ex.type === 'input') {
      body.append(h(`<div class="quiz-q">${fmtQ(ex.q)}</div>`));
      const inp = h('<input class="answer-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Napiš odpověď…">');
      inp.value = ans[i] || '';
      inp.oninput = () => save(inp.value.trim());
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (i < items.length - 1) { i++; render(); } } };
      body.append(inp, umlautBar(inp));
      $$('.umlauts button', body).forEach(b => b.addEventListener('click', () => save(inp.value.trim())));
      setTimeout(() => inp.focus({ preventScroll: true }), 30);
    } else if (ex.type === 'order') {
      const words = ex.answer[0].replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean);
      body.append(h(`<div class="quiz-q">Sestav větu:</div>`));
      const target = h('<div class="chips target"></div>'), pool = h('<div class="chips"></div>');
      ex._order = ex._order || shuffle(words);
      const chosen = ans[i] ? ans[i].split(' ') : [], left = ex._order.slice();
      chosen.forEach(w => { const k = left.indexOf(w); if (k >= 0) left.splice(k, 1); });
      const sync = () => save($$('.chip', target).map(c => c.textContent).join(' '));
      const mk = w => { const c = h(`<button class="chip">${esc(w)}</button>`); c.onclick = () => { (c.parentNode === pool ? target : pool).append(c); sync(); }; return c; };
      chosen.forEach(w => target.append(mk(w))); left.forEach(w => pool.append(mk(w)));
      body.append(target, pool);
    }
    $$('[data-go]', wrap).forEach(b => b.onclick = () => { i = +b.dataset.go; render(); });
    $('.prev', wrap).onclick = () => { if (i) { i--; render(); } };
    const nx = $('.nxt', wrap); if (nx) nx.onclick = () => { i++; render(); };
    $('.fin', wrap).onclick = () => {
      const miss = items.length - answered();
      if (miss && !wrap.querySelector('.exam-confirm')) {
        const box = h(`<div class="exam-confirm feedback bad">Nemáš vyplněno ${miss} ${miss === 1 ? 'otázku' : miss < 5 ? 'otázky' : 'otázek'}. <button class="btn small primary">Přesto vyhodnotit</button></div>`);
        $('button', box).onclick = finish; $('.exam-nav', wrap).after(box); return;
      }
      finish();
    };
  };
  const finish = () => {
    const log = items.map((ex, k) => { const ok = grade(ex, ans[k]); mistMark(ex, ok); record(ok); if (ex.word) srsMark(ex.word, ok); return { ex, ok, given: ans[k], correct: ex.type === 'choice' ? ex.answer : ex.answer[0] }; });
    const score = log.filter(l => l.ok).length, pct = Math.round(score / items.length * 100);
    wrap.innerHTML = resultHtml(pct, score, items.length, items.length - score, opts) + reviewHtml(log);
    bindResult(wrap, root, items, log.filter(l => !l.ok).map(l => l.ex), opts);
    if (opts.onFinish) opts.onFinish(pct);
    document.dispatchEvent(new CustomEvent('lf:finish', { detail: { pct, wrap } }));
    wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  render();
}
const shuffleKeepMatch = items => shuffle(items);
function fullSentence(ex, correct) {
  if (ex.type === 'order') return correct;
  if (!ex.q || !/_{2,}/.test(ex.q) || /[:=→]/.test(ex.q)) return correct;
  const parts = correct.split(' … ');
  let i = 0;
  return ex.q.replace(/\s*\(.*?\)/g, '').replace(/_{2,}/g, () => parts[i++] ?? '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
}

/* ---------- hlavička ---------- */
function renderLevelSwitch() {
  if (typeof renderNavMenus === 'function' && $('.nav-item')) renderNavMenus();
  renderAccountBtn();
}
$('.menu-btn').onclick = e => { const n = $('.nav'); n.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', n.classList.contains('open')); };

/* ---------- stránky ---------- */
function levelTabs(current, onPick) {
  const t = h('<div class="tabs"></div>');
  LEVELS.forEach(l => { const b = h(`<button class="${l === current ? 'active' : ''}">${l} · ${LEVEL_INFO[l].name}</button>`); b.onclick = () => onPick(l); t.append(b); });
  return t;
}
const pill = v => v == null ? '' : `<span class="score-pill ${v < 60 ? 'low' : ''}">${v} %</span>`;
function levelProgress(l) {
  const g = GRAMMAR.filter(t => t.level === l), v = VOCAB.filter(t => t.level === l);
  const total = g.length + v.length; if (!total) return 0;
  const done = g.filter(t => (S.grammar[t.id] || 0) >= 70).length + v.filter(t => (S.vocab[t.id] || 0) >= 70).length;
  return Math.round(done / total * 100);
}

function pageHome() {
  const words = allWords().length, situ = SITU.length;
  const lvl = S.level, rec = recommend();
  const wod = (() => { const base = allWords(lvl).filter(w => w.level === lvl && w.ex && w.de.length < 26 && !/[….!?]/.test(w.de)), nouns = base.filter(isNoun), pool = nouns.length > 50 ? nouns : base; return pool.length ? pool[(dayNum() * 7919) % pool.length] : null; })();
  const due = srsDue().length;
  const mist = mistList().length;
  const nf = n => n.toLocaleString('cs-CZ');
  const sections = [
    ['/gramatika', 'book', 'Gramatika', 'Pravidla srozumitelně, tabulky a cvičení ke každému tématu.', `${GRAMMAR.length} témat`],
    ['/slovicka', 'cards', 'Slovíčka', 'Slova podle témat s výslovností, kartičkami a kvízy.', `${nf(words)} slov`],
    ['/situace', 'message', 'Situace ze života', 'Dialogy z restaurace, od lékaře, z úřadu nebo z práce.', `${situ} situací`],
    ['/cviceni', 'target', 'Procvičování', 'der/die/das, slovesa, doplňování a opakování slovíček.', 'každý den'],
    ['/testy', 'clipboard', 'Testy', 'Didaktické testy podle úrovní a rozřazovací test.', 'A1–B2'],
    ['/hry', 'dice', 'Hry', 'Pexeso, přesmyčky a der/die/das na čas.', 'na pár minut'],
    ['/zemepis', 'globe', 'Zeměpis a reálie', 'Německy mluvící země s mapami a zajímavostmi.', '5 zemí'],
    ['/materialy', 'download', 'Ke stažení', 'Pracovní listy a přehledy v PDF k vytištění.', 'PDF'],
    ['/slovesa', 'table', 'Tabulka sloves', 'Nepravidelná slovesa s préteritem a perfektem.', 'přehled'],
  ];
  app.innerHTML = `
  <section class="h-hero">
    <div class="h-hero-text">
      <p class="h-kicker">Němčina online zdarma · od A1 do B2</p>
      <h1>Všechno, co k němčině potřebuješ, na jednom místě</h1>
      <p class="h-sub">Tak, jak bych to chtěl mít <em>já</em>.</p>
      <p class="h-lead">Ahoj, jsem David. Skoro tři roky žiju a pracuju v Německu<span class="only-d"> a když jsem se tam chystal, nikde jsem nenašel gramatiku vysvětlenou normálně, česky a bez zbytečných řečí. Tak jsem si ji začal psát sám</span>. Dneska je tu všechno od A1 po B2 a je to zdarma.</p>
      <div class="btn-row">${S.placed || S.answered
        ? `<a class="btn primary" href="/${rec[0] ? (rec[0].kind === 'g' ? 'gramatika' : 'slovicka') + '/' + rec[0].t.id : 'gramatika'}">Pokračovat v učení ${icon('right')}</a><a class="btn" href="/ucet">Můj pokrok</a>`
        : `<a class="btn primary" href="/test-urovne">Zjistit svoji úroveň ${icon('right')}</a><a class="btn" href="/gramatika">Rovnou na gramatiku</a>`}</div>
      <div class="h-sign"><span>David Rauk, autor webu · <a href="/o-projektu">víc o mně</a></span><a class="ig-cta" href="https://www.instagram.com/langfanatic/" target="_blank" rel="noopener me"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg><span><b>Sleduj mě na Instagramu</b><small>@langfanatic · tipy a slovíčka z němčiny</small></span></a></div>
    </div>
    ${wod ? `<div class="h-art">${heroArt()}<aside class="wod-card">
      <div class="wod-top"><span>Slovíčko dne</span><span class="badge ${lvl}">${lvl}</span></div>
      <div class="wod-de">${colorWord(wod.de, wod.pl)}</div>
      <div class="wod-cz">${esc(wod.cz)}${wod.pl && wod.pl !== '-' ? ` · <span class="muted">mn. č. ${esc(wod.pl)}</span>` : ''}</div>
      <p class="wod-ex">${esc(wod.ex)}</p>
      <div class="wod-act">${speakBtn(wod.de)}<a href="/slovicka/${wod.topic}">Celé téma ${icon('right')}</a></div>
    </aside></div>` : ''}
  </section>

  ${keyStrip(nf(words), situ)}

  ${planCard()}

  <a class="plan-card fx-cta" href="/foto-prekladac"><span class="fx-cta-ic">${icon('camera')}</span>
    <div class="plan-txt"><b>Vyfoť a přelož</b><span>Menu, cedule nebo dopis: vyfoť to a přelož do češtiny, nebo do němčiny.</span></div>${icon('right')}</a>

  ${tipBand()}

  ${homeCurious()}

  <section class="home-sec fband">
    <div class="fband-text">
      <span class="fband-k">${icon('message')} Diskuze</span>
      <h2>Zasekl(a) ses? Zeptej se ostatních.</h2>
      <p>Nech si opravit německou větu, poraď někomu jinému, nebo si najdi parťáka na učení. Číst může každý, psát po přihlášení.</p>
      <a class="btn primary" href="/diskuze">Otevřít diskuzi ${icon('right')}</a>
    </div>
    <div class="fband-posts" id="hforum">${forumEmptyArt()}</div>
  </section>

  <section class="home-sec">
    <div class="sec-head"><h2>Co tu najdeš</h2></div>
    <div class="sx-grid">${sections.map(([h, ic, t, d, n]) => `<a class="sx" href="${h}"><span class="sx-ic ill-spot">${spot(ic)}</span><span class="sx-t"><b>${t}</b><span>${d}</span></span><span class="sx-n">${n}</span></a>`).join('')}</div>
  </section>

  ${homeFaq()}

  <section class="home-sec home-duo home-three">
    ${ARTICLES.length ? `<div class="trio-box">
      <h3>Jak se učit němčinu</h3>
      <ul class="art-mini">${ARTICLES.slice(0, 4).map(a => `<li><a href="/nemcina/${a.id}">${esc(a.title)}</a></li>`).join('')}</ul>
      <a class="side-link" href="/nemcina">Všechny články ${icon('right')}</a>
    </div>` : ''}
    <div class="trio-box home-board">
      <h3 class="h-ic">${icon('trophy')} Žebříček</h3>
      <div id="hboard"><p class="muted">Načítám žebříček…</p></div>
      <a class="side-link" href="/hry#sin-slavy">Celá síň slávy ${icon('right')}</a>
    </div>
    <div class="trio-box tutor has-ill">
      ${ILL_TUTOR}
      <h3>Doučování 1 na 1</h3>
      <p>Chceš to probrat osobně? Vyber si termín v kalendáři, první hodina je zdarma.</p>
      <a class="btn primary" href="/kalendar">${icon('calendar')} Vybrat termín</a>
    </div>
  </section>`;
  $$('.lv, .level-pill').forEach(b => b.onclick = () => { S.level = b.dataset.l; save(); renderLevelSwitch(); pageHome(); });
  homeForum();
  homeDemo();
  tipBind();
  gameBoard($('#hboard'), '', 5);
}
/* „Ve zkratce“: to nejdůležitější hned pod úvodem */
function keyStrip(words, situ) {
  const items = [
    ['check', 'Všechno zdarma', 'Gramatika, slovíčka, cvičení i hry. Bez placení a bez reklam.'],
    ['book', 'Česky, od A1 do B2', `${GRAMMAR.length} témat gramatiky, ${words} slovíček a ${situ} dialogů ze života.`],
    ['key', 'Bezplatný účet', 'Zkusit to jde hned. Účet stačí na testy, PDF a uložení pokroku.'],
    ['calendar', 'Doučování se mnou', 'První hodina zdarma, každá další 250 Kč / 10 €.']
  ];
  return `<section class="key-strip" aria-label="Ve zkratce">${items.map(([ic, t, d]) => `<div class="key-i"><span class="key-ic">${icon(ic)}</span><span><b>${t}</b><span>${d}</span></span></div>`).join('')}</section>`;
}
/* časté otázky na úvodní stránce (data v js/data/faq.js) */
function homeFaq() {
  const F = window.LF_FAQ_HOME || [];
  if (!F.length) return '';
  return `<section class="home-sec home-faq" id="caste-otazky">
    <div class="sec-head"><h2>Časté otázky</h2></div>
    <div class="hfaq">${F.map(([q, a, href, lab]) => `<details class="hfaq-i"><summary>${esc(q)}${icon('right')}</summary><div class="hfaq-a"><p>${esc(a)}</p>${href ? `<a href="${href}">${esc(lab)} ${icon('right')}</a>` : ''}</div></details>`).join('')}</div>
  </section>`;
}
/* postavička s tipy na hlavní stránce */
const TIPS = window.LF_TIPS || [];
let tipI = null;
function tipInner(i) {
  const [t, href, lab] = TIPS[i];
  return `<p class="tip-txt">${esc(t)}</p>${href ? `<a class="tip-link" href="${href}">${esc(lab)} ${icon('right')}</a>` : ''}`;
}
function tipBand() {
  if (!TIPS.length) return '';
  if (tipI == null) tipI = (dayNum() * 13) % TIPS.length;
  return `<section class="home-sec tip-band">
    ${davidSvg('tip-mascot', true)}
    <div class="tip-bubble">
      <div class="tip-head"><span>Davidův tip</span><button class="tip-next" type="button">Další tip ${icon('refresh')}</button></div>
      <div class="tip-body" aria-live="polite">${tipInner(tipI)}</div>
    </div>
  </section>`;
}
function tipBind() {
  const b = $('.tip-next'); if (!b) return;
  b.onclick = () => { tipI = (tipI + 1) % TIPS.length; const body = $('.tip-body'); body.innerHTML = tipInner(tipI); body.classList.remove('tip-in'); void body.offsetWidth; body.classList.add('tip-in'); };
}
/* ---------- ilustrace: kreslené obrázky v barvách webu (fungují i v tmavém režimu) ---------- */
const ILL_SPOT = {
  book: `<ellipse cx="32" cy="36" rx="27" ry="24" class="rs"/><path class="k o" d="M8 19c8-3 17-3 24 3v28c-7-6-16-6-24-3z"/><path class="k o" d="M56 19c-8-3-17-3-24 3v28c7-6 16-6 24-3z"/><path class="o sd" d="M14 28h11"/><path class="o sz" d="M14 34h8"/><path class="o sa" d="M14 40h10"/><path class="o" d="M38 30h11M38 36h11M38 42h7"/><path class="r" d="M45 17.5v11l3-2.2 3 2.2V17.6z"/>`,
  cards: `<ellipse cx="32" cy="36" rx="27" ry="24" class="ds"/><g transform="rotate(-11 26 34)"><rect x="11" y="15" width="30" height="38" rx="5" class="b o"/></g><g transform="rotate(7 38 34)"><rect x="23" y="15" width="30" height="38" rx="5" class="k o"/><rect x="28" y="22" width="13" height="7" rx="3.5" class="das"/><path class="o" d="M28 37h19M28 43h13"/></g><path class="r" d="M53 9l1.6 3.4L58 14l-3.4 1.6L53 19l-1.6-3.4L48 14l3.4-1.6z"/>`,
  message: `<ellipse cx="32" cy="36" rx="27" ry="24" class="rs"/><path class="r" d="M10 11h26a6 6 0 0 1 6 6v11a6 6 0 0 1-6 6H21l-8 7v-7h-3a6 6 0 0 1-6-6V17a6 6 0 0 1 6-6z"/><circle cx="15" cy="22.5" r="2.2" class="k"/><circle cx="23" cy="22.5" r="2.2" class="k"/><circle cx="31" cy="22.5" r="2.2" class="k"/><path class="k o" d="M28 29h26a6 6 0 0 1 6 6v9a6 6 0 0 1-6 6h-2v7l-8-7H28a6 6 0 0 1-6-6v-9a6 6 0 0 1 6-6z"/><path class="o sd" d="M29 37h18"/><path class="o" d="M29 43h11"/>`,
  target: `<ellipse cx="32" cy="36" rx="27" ry="24" class="ys"/><circle cx="29" cy="36" r="20" class="k o"/><circle cx="29" cy="36" r="13" class="rs o"/><circle cx="29" cy="36" r="5.5" class="r"/><path class="o" d="M29 36L51 14"/><path class="o sr" d="M51 14V6M51 14h8M47 18v-8M47 18h8"/>`,
  clipboard: `<ellipse cx="32" cy="36" rx="27" ry="24" class="ds"/><rect x="13" y="12" width="34" height="45" rx="5" class="k o"/><rect x="22" y="7.5" width="16" height="9" rx="3" class="r"/><path class="o sok" d="M19 27l3.5 3.5L28 24M19 40l3.5 3.5L28 37"/><path class="o" d="M32 28h9M32 41h9"/><g transform="rotate(45 52 32)"><rect x="48" y="16" width="8" height="26" rx="2" class="y o"/><path class="k o" d="M48 42h8l-4 7z"/></g>`,
  dice: `<ellipse cx="32" cy="36" rx="27" ry="24" class="zs"/><g transform="rotate(-13 22 39)"><rect x="9" y="26" width="27" height="27" rx="6" class="k o"/><circle cx="16" cy="33" r="2.4" class="i"/><circle cx="22.5" cy="39.5" r="2.4" class="i"/><circle cx="29" cy="46" r="2.4" class="i"/></g><g transform="rotate(12 43 24)"><rect x="31" y="12" width="25" height="25" rx="6" class="r"/><circle cx="38" cy="19" r="2.3" class="k"/><circle cx="49" cy="19" r="2.3" class="k"/><circle cx="38" cy="30" r="2.3" class="k"/><circle cx="49" cy="30" r="2.3" class="k"/></g>`,
  globe: `<ellipse cx="32" cy="36" rx="27" ry="24" class="ds"/><circle cx="28" cy="37" r="20" class="k o"/><path class="as" d="M14 29c4-3 9-2 11 1s-1 6 2 8 7 1 7 5-4 7-8 7c-2-4-6-5-8-8s-6-5-4-13zM34 20c4 0 8 2 10 6-3 1-6 0-8-2s-4-3-2-4z"/><circle cx="28" cy="37" r="20" class="o"/><path class="o" d="M9 37h38M28 17c-7 6-7 34 0 40M28 17c7 6 7 34 0 40"/><path class="r" d="M49 6a8.5 8.5 0 0 1 8.5 8.5c0 6.5-8.5 15-8.5 15s-8.5-8.5-8.5-15A8.5 8.5 0 0 1 49 6z"/><circle cx="49" cy="14.5" r="3.2" class="k"/>`,
  download: `<ellipse cx="32" cy="36" rx="27" ry="24" class="rs"/><path class="k o" d="M17 7h21l12 12v33a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4V11a4 4 0 0 1 4-4z"/><path class="o" d="M38 7v12h12M21 23h10M21 29h16"/><rect x="5" y="33" width="27" height="13" rx="3.5" class="r"/><text x="18.5" y="42.6" class="t tw" font-size="9">PDF</text><circle cx="48" cy="49" r="10" class="okf"/><path class="o sw" d="M48 43.5v10M43.8 49.5l4.2 4.2 4.2-4.2"/>`,
  table: `<ellipse cx="32" cy="36" rx="27" ry="24" class="zs"/><rect x="7" y="14" width="50" height="38" rx="5" class="k"/><rect x="24" y="34" width="16" height="9" class="ys2"/><path class="r" d="M7 19a5 5 0 0 1 5-5h40a5 5 0 0 1 5 5v6H7z"/><rect x="7" y="14" width="50" height="38" rx="5" class="o"/><path class="o" d="M7 25h50M7 34h50M7 43h50M24 25v27M40 25v27"/>`
};
Object.assign(ILL_SPOT, window.LF_ILL);
const spot = k => ILL_SPOT[k] ? `<svg class="ill" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${ILL_SPOT[k]}</svg>` : icon(k);
/* obrázek na kartě tématu; když kresba není, zůstane malá ikona */
const tileIc = k => `<div class="icon${ILL_SPOT[k] ? ' ill-ic' : ''}">${spot(k)}</div>`;
/* David, autor webu, jako kreslená postavička (brýle, krátké vousy, tmavá bunda s bílými pruhy) */
const DAVID_HEAD = `<g transform="translate(60 0) scale(.84 1) translate(-60 0)">
<path class="dv-jk" d="M14 120c2-22 16-34 46-34s44 12 46 34z"/>
<path class="dv-tee" d="M46 88l14 24 14-24c-4-2-9-3-14-3s-10 1-14 3z"/>
<path class="dv-st" d="M22 104c6-8 14-12 24-14l-4 8c-8 2-14 5-18 10zM98 104c-6-8-14-12-24-14l4 8c8 2 14 5 18 10z"/>
<path class="dv-sk" d="M53 72h14v16c-3 3-6 4-9 4s-6-1-9-4z"/>
<ellipse class="dv-sk" cx="37.5" cy="54" rx="5" ry="7"/><ellipse class="dv-sk" cx="82.5" cy="54" rx="5" ry="7"/>
<path class="dv-sk" d="M60 21c13 0 22 10 22 26v8c0 17-9 30-22 30S38 72 38 55v-8c0-16 9-26 22-26z"/>
<path class="dv-bd" d="M40 60c2 14 9 24 20 24s18-10 20-24c-2 3-4 5-6 6-3-2-8-3-14-3s-11 1-14 3c-2-1-4-3-6-6z"/>
<path class="dv-sk" d="M50 69c3-2 6-2 10-2s7 0 10 2c-2 4-6 6-10 6s-8-2-10-6z"/>
<path class="dv-mo" d="M52 69.5c2.5 3 5 4 8 4s5.5-1 8-4z"/>
<path class="dv-hr" d="M36 50c-2-18 6-32 24-32 8 0 12 2 15 1 4 2 8 8 8 14v17c-1-7-3-12-6-15-5 3-14 4-22 2-6-1-11 1-14 4-3 3-4 6-5 9z"/>
<path class="dv-hr" d="M42 24c4-8 14-12 24-10 6 1 9-1 11-3 0 5-2 8-5 10z"/>
<path class="dv-br" d="M44 43.5c3-1.5 7-1.5 10 0M66 43.5c3-1.5 7-1.5 10 0"/>
<rect class="dv-gl" x="42" y="47" width="15" height="11" rx="3.5"/><rect class="dv-gl" x="63" y="47" width="15" height="11" rx="3.5"/><path class="dv-gl" d="M57 51.5c2-1.5 4-1.5 6 0M42 50l-4-1M78 50l4-1"/>
<circle class="dv-ey" cx="49.5" cy="52.5" r="2"/><circle class="dv-ey" cx="70.5" cy="52.5" r="2"/></g>`;
const DAVID_WAVE = `<path class="dv-arm" d="M27 104L11 82l5-26"/><path class="dv-st2" d="M19 93l-8-11"/><ellipse class="dv-sk" cx="16" cy="47" rx="7.5" ry="9.5"/><path class="dv-sk" d="M10 42l-3-9M14 39l-1-10M18 39l1-10M22 42l3-8"/>`;
const davidSvg = (cls, wave) => `<svg class="ill dv ${cls}" viewBox="${wave ? '0 14 120 106' : '28 14 64 64'}" aria-hidden="true" focusable="false">${DAVID_HEAD}${wave ? DAVID_WAVE : ''}</svg>`;
/* hlavička sekce: nadpis, úvodní text a David s věcmi, které k sekci patří */
const SCENES = {
  gramatika: ['rs', ['book', 118, 48, 74], ['pen', 12, 4, 46]],
  slovicka: ['ds', ['tag', 124, 6, 58], ['cards', 122, 62, 64]],
  situace: ['ys', ['message', 122, 4, 66], ['coffee', 126, 66, 58]],
  cviceni: ['ys', ['target', 118, 40, 80], ['flame', 14, 6, 42]],
  hry: ['zs', ['dice', 122, 50, 74], ['ball', 12, 6, 44], ['shuffle', 140, 2, 48]],
  testy: ['ds', ['clipboard', 122, 36, 82], ['clock', 12, 6, 44]]
};
/* v obrázku jsou věci bez vlastního kulatého pozadí, to má celá scéna jedno */
const sceneArt = k => { const [bg, ...items] = SCENES[k]; return `<svg class="ill scene" viewBox="0 0 206 132" aria-hidden="true" focusable="false"><path class="${bg}" d="M20 40C38 6 92 0 134 10s70 38 62 74-44 46-98 46S0 86 20 40z"/><svg class="dv" x="32" y="24" width="104" height="106" viewBox="12 14 96 98" preserveAspectRatio="xMidYMax meet">${DAVID_HEAD}</svg>${items.map(([n, x, y, w]) => `<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 64 64">${ILL_SPOT[n].replace(/^<ellipse[^>]*>/, '')}</svg>`).join('')}</svg>`; };
/* pozor: vrací otevřený <div class="page-head">, volající ho po úvodním textu zavře */
const pageHead = (k, title) => `<div class="page-head"><h1>${title}</h1>${sceneArt(k)}`;
/* dekorace kolem Slovíčka dne */
function heroArt() {
  const s = (cls, vb, body) => `<svg class="ill ha ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
  return `<div class="ha-blob" aria-hidden="true"></div>`
    + s('ha-hallo', '0 0 124 66', `<path class="k o" d="M10 3h100a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H42L27 60V47H10a8 8 0 0 1-8-8V11a8 8 0 0 1 8-8z"/><text x="60" y="33.5" class="t tr" font-size="22">Hallo!</text>`)
    + s('ha-chips', '0 0 168 76', `<g transform="rotate(-9 30 50)"><rect x="4" y="36" width="54" height="28" rx="14" class="der"/><text x="31" y="55.5" class="t tw" font-size="17">der</text></g><g transform="rotate(5 86 24)"><rect x="59" y="8" width="54" height="28" rx="14" class="die"/><text x="86" y="27.5" class="t tw" font-size="17">die</text></g><g transform="rotate(-4 138 50)"><rect x="111" y="36" width="54" height="28" rx="14" class="das"/><text x="138" y="55.5" class="t tw" font-size="17">das</text></g>`)
    + s('ha-brezel ha-brezel-r', '0 0 100 86', `<path class="brz" d="M50 38C44 20 24 11 15 29c-7 17 9 45 35 45s42-28 35-45C76 11 56 20 50 38z"/><path class="brz" d="M50 38c-3 10-8 18-15 28M50 38c3 10 8 18 15 28"/><g class="salt"><circle cx="22" cy="24" r="2"/><circle cx="31" cy="20" r="1.6"/><circle cx="72" cy="22" r="2"/><circle cx="80" cy="32" r="1.6"/><circle cx="20" cy="50" r="1.6"/><circle cx="80" cy="54" r="2"/><circle cx="50" cy="73" r="1.6"/></g>`)
        + davidSvg('ha ha-david', true)
    + s('ha-servus', '0 0 120 64', `<path class="r" d="M10 2h100a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H96v15L80 46H10a8 8 0 0 1-8-8V10a8 8 0 0 1 8-8z"/><text x="60" y="32.5" class="t tw" font-size="20">Servus!</text>`)
    + s('ha-spark ha-s1', '0 0 24 24', `<path class="r" d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/>`)
    + s('ha-spark ha-s2', '0 0 24 24', `<path class="zf" d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/>`)
    + s('ha-spark ha-s3', '0 0 24 24', `<circle cx="12" cy="12" r="6" class="df"/>`);
}
/* malá ukázka diskuze, když tam ještě nic není */
function forumEmptyArt() {
  return `<div class="fb-demo" aria-hidden="true">
    <span class="fbd-k">Takhle to tu může vypadat</span>
    <div class="fbd-row"><span class="fbd-av" style="background:var(--der)">K</span><p class="fbd-b">Ich <u>habe</u> gestern ins Kino gegangen. Je to dobře?</p></div>
    <div class="fbd-row me"><p class="fbd-b">Skoro! U pohybu je <b>bin</b>: Ich <b>bin</b> ins Kino gegangen.</p><span class="fbd-av fbd-dv" title="David">${davidSvg('', false)}</span></div>
    <div class="fbd-row"><span class="fbd-av" style="background:var(--der)">K</span><p class="fbd-b">Danke, už si to pamatuju!</p></div>
  </div><p class="fband-empty">Zatím je tu klid. Napiš první příspěvek a rozjeď to.</p>`;
}
/* doučování: notebook s videohovorem a kalendář */
const ILL_TUTOR = `<svg class="ill tutor-ill" viewBox="0 0 170 124" aria-hidden="true" focusable="false"><ellipse cx="86" cy="66" rx="80" ry="54" class="rs"/><rect x="18" y="16" width="104" height="70" rx="7" class="k o"/><rect x="26" y="24" width="88" height="54" rx="4" class="b"/><svg class="dv" x="38" y="26" width="64" height="52" viewBox="14 16 92 75" preserveAspectRatio="xMidYMin slice">${DAVID_HEAD}</svg><path class="k o" d="M6 90h128l-8 10H14z"/><path class="k o" d="M98 24h12a4 4 0 0 1 4 4v8H98z"/><circle cx="106" cy="30" r="2" class="okf"/><g transform="rotate(7 136 76)"><rect x="112" y="50" width="48" height="52" rx="7" class="k o"/><path class="r" d="M112 57a7 7 0 0 1 7-7h34a7 7 0 0 1 7 7v7h-48z"/><path class="o" d="M124 46v8M148 46v8"/><g class="i"><circle cx="122" cy="74" r="2"/><circle cx="132" cy="74" r="2"/><circle cx="142" cy="74" r="2"/><circle cx="152" cy="74" r="2"/><circle cx="122" cy="84" r="2"/><circle cx="132" cy="84" r="2"/><circle cx="152" cy="84" r="2"/><circle cx="122" cy="94" r="2"/><circle cx="132" cy="94" r="2"/></g><circle cx="142" cy="84" r="6.5" class="o sr"/></g></svg>`;
/* panorama nad patičkou: Alpy, hrázděné domy, Braniborská brána, Fernsehturm, Kolínský dóm, vídeňské kolo */
const ILL_SKYLINE = `<svg class="ill skyline-svg" viewBox="0 10 1200 131" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
<g class="sk">
<path class="skf" d="M0 140L46 88l22 20 44-58 38 46 18-16 40 60z"/><path class="sks" d="M112 50l-16 21 9-3 7 6 8-7 10 4zM46 88l-12 14 7-2 5 4 6-5z"/><path d="M0 140L46 88l22 20 44-58 38 46 18-16 40 60"/>
<path class="skf" d="M232 140v-46h40v46zM284 140v-58h44v58z"/><path class="skr" d="M226 96l26-26 26 26zM278 84l28-28 28 28z"/>
<path d="M232 140v-46h40v46M226 96l26-26 26 26M232 110h40M245 94v46M259 94v46M232 94l13 16M259 110l13-16M284 140v-58h44v58M278 84l28-28 28 28M284 100h44M284 118h44M298 82v58M314 82v58M247 122h10v18h-10z"/>
<path class="skf" d="M372 140V92h176v48z"/><path d="M366 92h188M372 82h176v10M372 82l20-12h136l20 12M380 140V92M402 140V92M426 140V92M494 140V92M518 140V92M540 140V92M426 140v-26h68v26"/><path class="skr" d="M446 70c4-10 10-14 14-14s10 4 14 14z"/><path d="M460 56v-8"/>
<path d="M612 140V60M606 140l6-80 6 80"/><circle class="skr" cx="612" cy="54" r="13"/><circle cx="612" cy="54" r="13"/><path d="M599 54h26M612 41V20M612 67v4"/><circle class="skr" cx="612" cy="26" r="3.5"/>
<path class="skf" d="M700 140V74l14-46 14 46v66zM756 140V74l14-46 14 46v66zM728 140v-40h28v40z"/><path d="M700 140V74l14-46 14 46v66M756 140V74l14-46 14 46v66M728 100h28v40M714 28V16M770 28V16M714 90v14M770 90v14M736 140v-20a6 6 0 0 1 12 0v20M700 74h28M756 74h28"/>
<circle cx="890" cy="78" r="44"/><circle cx="890" cy="78" r="5"/><path d="M890 34v88M846 78h88M859 47l62 62M921 47l-62 62M872 140l18-62 18 62M864 140h52"/><g class="skr"><circle cx="890" cy="34" r="5"/><circle cx="934" cy="78" r="5"/><circle cx="890" cy="122" r="5"/><circle cx="846" cy="78" r="5"/><circle cx="921" cy="47" r="5"/><circle cx="859" cy="109" r="5"/><circle cx="921" cy="109" r="5"/><circle cx="859" cy="47" r="5"/></g>
<path class="skf" d="M968 140v-52h36v52z"/><path d="M968 140v-52h36v52M986 88V70M976 70c0-8 4-13 10-17 6 4 10 9 10 17zM986 53v-9M980 108h12v14h-12z"/><path class="skr" d="M976 70c0-8 4-13 10-17 6 4 10 9 10 17z"/>
<path class="skf" d="M1030 140l50-62 26 30 30-56 64 88z"/><path class="sks" d="M1136 52l-12 22 8-4 6 5 6-6 6 3zM1080 78l-11 14 7-2 4 3 5-4z"/><path d="M1030 140l50-62 26 30 30-56 64 88"/>
</g></svg>`;
function initSkyline() {
  const f = document.querySelector('footer.footer');
  if (!f || document.querySelector('.skyline')) return;
  f.insertAdjacentHTML('beforebegin', `<div class="skyline" aria-hidden="true">${ILL_SKYLINE}</div>`);
}
/* ukázka „Který člen?“ na úvodní stránce: po každé odpovědi nové slovo */
const DEMO_RULES = [[/(chen|lein)$/, 'das', 'Slova na -chen a -lein jsou vždy das.'], [/(ung|heit|keit|schaft|ion|tät)$/, 'die', 'Slova na -ung, -heit, -keit, -schaft, -ion a -tät jsou vždy die.'], [/(ling|ismus)$/, 'der', 'Slova na -ling a -ismus jsou vždy der.'], [/(um|ment)$/, 'das', 'Slova na -um a -ment bývají das.']];
function homeDemo() {
  const pool = allWords('A2').filter(w => isNoun(w) && /^(der|die|das) [A-ZÄÖÜ][a-zäöüß]{2,11}$/.test(w.de));
  if (!pool.length) return;
  let w = pool.find(x => x.de === 'das Mädchen') || pool[0], n = 0, timer = 0;
  const render = () => {
    const card = $('.demo-card'); if (!card) return;
    card.classList.remove('demo-in'); void card.offsetWidth; card.classList.add('demo-in');
    $('.demo-word', card).innerHTML = `<span class="gap">…</span> ${esc(w.de.slice(4))}`;
    $('.demo-cz', card).textContent = w.cz;
    $('.demo-fb', card).textContent = 'Klikni na správný člen.';
    $$('.demo-dots i', card).forEach((d, i) => d.classList.toggle('on', i === n % 4));
    $$('.demo-opts button', card).forEach(x => { x.classList.remove('ok', 'bad'); x.disabled = false; });
  };
  const next = () => { let x; do { x = pool[Math.random() * pool.length | 0]; } while (x.de === w.de && pool.length > 1); w = x; n++; render(); };
  $$('.demo-opts button').forEach(b => b.onclick = () => {
    clearTimeout(timer);
    const art = w.de.slice(0, 3), ok = b.textContent.trim() === art, g = { der: 'm', die: 'f', das: 'n' }[art];
    const rule = DEMO_RULES.find(([re, x]) => x === art && re.test(w.de.slice(4)));
    $$('.demo-opts button').forEach(x => { x.disabled = true; if (x.textContent.trim() === art) x.classList.add('ok'); });
    if (!ok) b.classList.add('bad');
    const gap = $('.demo-word .gap'); gap.textContent = art; gap.className = 'gap ' + g;
    $('.demo-fb').innerHTML = icon(ok ? 'check' : 'x') + '<span>' + (ok ? 'Správně!' : `Správně je <b>${art}</b>.`) + (rule ? ' ' + rule[2] : '') + '</span>';
    speak(w.de);
    timer = setTimeout(next, rule ? 2600 : ok ? 1400 : 2000);
  });
  render();
}
function recommend() {
  const g = GRAMMAR.filter(t => t.level === S.level), v = VOCAB.filter(t => t.level === S.level);
  const ng = g.filter(t => S.grammar[t.id] == null).slice(0, 2), nv = v.filter(t => S.vocab[t.id] == null).slice(0, 2);
  const out = [...ng.map(t => ({ kind: 'g', t })), ...nv.map(t => ({ kind: 'v', t }))];
  if (!out.length) return [...g.slice(0, 2).map(t => ({ kind: 'g', t })), ...v.slice(0, 2).map(t => ({ kind: 'v', t }))];
  return out;
}
/* ukazatel se objeví, až když člověk téma začne */
const tileBar = (pct, label) => !label ? '' : `<div class="tile-bar" title="${label}"><span style="width:${Math.min(100, pct)}%"></span></div><small class="tile-st">${label}</small>`;
function tile({ kind, t }) {
  if (kind === 'g') { const sc = S.grammar[t.id]; return `<a class="tile lv-${t.level}" href="/gramatika/${t.id}">${pill(sc)}<h3>${esc(t.title)}</h3><p>${esc(t.summary)}</p>${tileBar(sc || 0, sc == null ? '' : sc >= 70 ? 'Splněno' : 'Cvičení: ' + sc + ' %')}</a>`; }
  const known = t.words.filter(w => S.known[w.de]).length;
  return `<a class="tile lv-${t.level}" href="/slovicka/${t.id}">${pill(S.vocab[t.id])}${tileIc(t.icon)}<h3>${esc(t.title)}</h3><p>${t.words.length} slovíček${known ? ` · umíš ${known}` : ''}</p>${tileBar(Math.round(known / Math.max(1, t.words.length) * 100), known ? `Umíš ${Math.round(known / Math.max(1, t.words.length) * 100)} %` : '')}</a>`;
}

function pageGrammarList() {
  app.innerHTML = `${pageHead('gramatika', 'Gramatika')}<p class="muted">Každé téma má výklad s tabulkami a příklady a pod ním interaktivní cvičení. Téma je splněné, když dosáhneš alespoň 70 %.</p></div>`;
  app.append(levelTabs(S.level, l => { S.level = l; save(); renderLevelSwitch(); pageGrammarList(); }));
  app.append(h(`<div class="grid">${GRAMMAR.filter(t => t.level === S.level).map(t => tile({ kind: 'g', t })).join('')}</div>`));
}
function pageGrammar(id) {
  const t = GRAMMAR.find(x => x.id === id); if (!t) return notFound();
  const list = GRAMMAR.filter(x => x.level === t.level), idx = list.indexOf(t), next = list[idx + 1];
  app.innerHTML = `<div class="crumbs"><a href="/gramatika">Gramatika</a> › ${t.level}</div>
  <div class="lesson">
    <div><span class="badge ${t.level}">${t.level}</span><h1>${esc(t.title)}</h1><p class="muted">${esc(t.summary)}</p><a class="sheet-dl" href="/materialy/gramatika/${t.id}.pdf" download>${icon('download')} Pracovní list v PDF (s klíčem)</a></div>
    <article class="card explain">${h2ify(t.html, t.title)}</article>
    <section><h2 class="h-ic">${icon('target')} Procvič si to (${t.exercises.length} úloh)</h2><div id="quiz"></div></section>
    ${faqHtml(t.id)}
    ${updatedHtml()}
    <div class="btn-row">${idx > 0 ? `<a class="btn" href="/gramatika/${list[idx - 1].id}">← ${esc(list[idx - 1].title)}</a>` : ''}${next ? `<a class="btn" href="/gramatika/${next.id}">${esc(next.title)} →</a>` : ''}</div>
  </div>`;
  addSpeakers($('.explain'));
  tableHints($('.explain'));
  runQuiz($('#quiz'), t.exercises.slice(), {
    noTask: true, // téma je v nadpisu stránky
    onFinish: pct => { S.grammar[t.id] = Math.max(S.grammar[t.id] || 0, pct); if (S.plan && S.plan.d === dayNum() && S.plan.g === t.id) planMark('g'); save(); },
    nextHref: /plan=1/.test(location.search) ? '/plan' : next ? '/gramatika/' + next.id : null, nextLabel: /plan=1/.test(location.search) ? 'Zpět na plán' : 'Další téma'
  });
}
/* široké tabulky: dokud vpravo něco zbývá, je u okraje stín a nápověda */
function tableHints(root) {
  $$('table', root).forEach(t => {
    const w = h('<div class="tbl"><div class="tbl-s"></div><span class="tbl-h" aria-hidden="true">posuň do strany</span></div>'), s = w.firstChild;
    t.replaceWith(w); s.append(t);
    const upd = () => { const over = s.scrollWidth - s.clientWidth > 4; w.classList.toggle('wide', over); w.classList.toggle('more', over && s.scrollLeft + s.clientWidth < s.scrollWidth - 4); if (over) s.tabIndex = 0; else s.removeAttribute('tabindex'); };
    s.addEventListener('scroll', upd, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(upd).observe(s); else upd();
  });
}
function addSpeakers(root) {
  $$('.ex p', root).forEach(p => {
    const de = p.querySelector('.de') || p;
    const txt = (de.dataset.say || de.textContent).split('–')[0].split('(')[0].trim();
    if (txt) p.insertAdjacentHTML('beforeend', ' ' + speakBtn(txt));
  });
}

function pageVocabList() {
  app.innerHTML = `${pageHead('slovicka', 'Slovíčka')}<p class="muted">Podstatná jména mají člen v barvě: <span class="m">der</span> (mužský rod), <span class="f">die</span> (ženský), <span class="n">das</span> (střední). Kliknutím na ${icon('volume')} uslyšíš výslovnost.</p></div>
  <label class="search-wrap">${icon('search')}<input class="search" type="search" placeholder="Hledat slovíčko česky nebo německy…" aria-label="Hledat"></label><div id="sres"></div>
  <div class="btn-row"><a class="btn" href="/foto-prekladac">${icon('camera')} Vyfoť a přelož</a><a class="btn" href="/slovicka/moje">${icon('bookmark')} Moje slovíčka${myWords().length ? ` (${myWords().length})` : ''}</a></div>`;
  const tabs = levelTabs(S.level, l => { S.level = l; save(); renderLevelSwitch(); pageVocabList(); });
  app.append(tabs);
  app.append(h(`<div class="grid">${VOCAB.filter(t => t.level === S.level).map(t => tile({ kind: 'v', t })).join('')}</div>`));
  const inp = $('.search'), res = $('#sres');
  inp.oninput = () => {
    const q = norm(inp.value); if (q.length < 2) { res.innerHTML = ''; return; }
    const hits = allWords().filter(w => norm(w.de).includes(q) || norm(w.cz).includes(q)).slice(0, 30);
    res.innerHTML = hits.length ? wordTable(hits, true) : '<p class="muted">Nic nenalezeno.</p>';
  };
}
function wordTable(words, showTopic) {
  return `<table class="vtable"><tbody>${words.map(w => `<tr>
    <td>${speakBtn(w.de)} <span class="de">${colorWord(w.de, w.pl)}</span>${w.pl ? `<div class="ex">mn. č.: ${esc(w.pl)}</div>` : ''}</td>
    <td>${esc(w.cz)}${showTopic ? ` <span class="badge ${w.level}">${w.level}</span>` : ''}</td>
    <td class="ex">${w.ex ? esc(w.ex) + ' ' + speakBtn(w.ex) : ''}</td>
    <td class="known">${S.known[w.de] ? icon('check') : ''}</td></tr>`).join('')}</tbody></table>`;
}
function pageVocab(id, mode = 'list') {
  if (id === 'moje') return pageMyWords(mode);
  const t = VOCAB.find(x => x.id === id); if (!t) return notFound();
  app.innerHTML = `<div class="crumbs"><a href="/slovicka">Slovíčka</a> › ${t.level}</div>
    <h1 class="h-ic">${icon(t.icon)} ${esc(t.title)}</h1>
    <p><a class="sheet-dl" href="/materialy/slovicka/${t.id}.pdf" download>${icon('download')} Pracovní list v PDF (s klíčem)</a></p>
    <div class="tabs" id="modes">
      <button data-m="list">${icon('list')} Seznam</button><button data-m="cards">${icon('cards')} Kartičky</button>
      <button data-m="quiz">${icon('quiz')} Kvíz</button><button data-m="write">${icon('pen')} Psaní</button>${t.words.some(isNoun) ? `<button data-m="art">${icon('tag')} der/die/das</button>` : ''}
    </div><div id="vbody"></div>`;
  $$('#modes button').forEach(b => { b.classList.toggle('active', b.dataset.m === mode); b.onclick = () => pageVocab(id, b.dataset.m); });
  const body = $('#vbody');
  const fin = pct => { S.vocab[t.id] = Math.max(S.vocab[t.id] || 0, pct); save(); };
  if (mode === 'list') body.innerHTML = wordTable(t.words);
  if (mode === 'cards') flashcards(body, t.words);
  if (mode === 'quiz') runQuiz(body, vocabQuiz(t.words), { onFinish: fin, regenerate: () => vocabQuiz(t.words) });
  if (mode === 'write') runQuiz(body, writeQuiz(t.words), { onFinish: fin, regenerate: () => writeQuiz(t.words) });
  if (mode === 'art') runQuiz(body, articleQuiz(t.words.filter(isNoun)), { regenerate: () => articleQuiz(t.words.filter(isNoun)) });
}
function vocabQuiz(words, n = 12) {
  const pool = allWords();
  return sample(words, Math.min(n, words.length)).map((w, k) => {
    const others = sample(words.filter(x => x.de !== w.de).concat(sample(pool.filter(x => x.de !== w.de), 6)), 40);
    if (k % 2 === 0) {
      const d = [...new Set(others.map(x => x.cz).filter(c => c !== w.cz))].slice(0, 3);
      return { word: w.de, type: 'choice', label: 'Co znamená…', q: w.de, options: [w.cz, ...d], answer: w.cz, sayText: w.de, speakAnswer: false };
    }
    const d = [...new Set(others.map(x => x.de).filter(c => c !== w.de))].slice(0, 3);
    return { word: w.de, type: 'choice', label: 'Jak se řekne německy…', q: w.cz, options: [w.de, ...d], answer: w.de };
  });
}
function writeQuiz(words, n = 10) {
  return sample(words, Math.min(n, words.length)).map(w => ({
    word: w.de, type: 'input', label: isNoun(w) ? 'Napiš německy i se členem' : 'Napiš německy', q: w.cz, answer: [w.de, ...(w.alt || [])]
  }));
}
function articleQuiz(nouns, n = 15) {
  return sample(nouns, Math.min(n, nouns.length)).map(w => {
    const art = w.de.split(' ')[0], noun = w.de.slice(art.length + 1);
    return { type: 'choice', label: 'Který člen?', q: `___ ${noun}  (${w.cz})`, options: ['der', 'die', 'das'], answer: art, sayText: w.de };
  });
}
function flashcards(root, words) {
  let deck = shuffle(words), i = 0, deFirst = true;
  const draw = () => {
    if (!deck.length) { root.innerHTML = `<div class="card result"><div class="big">${icon('trophy')}</div><p>Všechna slovíčka z balíčku umíš!</p><button class="btn primary">Začít znovu</button></div>`; $('button', root).onclick = () => { deck = shuffle(words); i = 0; draw(); }; document.dispatchEvent(new CustomEvent('lf:finish', { detail: { pct: 100, wrap: root } })); return; }
    i %= deck.length; const w = deck[i];
    const front = deFirst ? `<div class="word">${colorWord(w.de, w.pl)}</div>${w.pl ? `<div class="sub">mn. č.: ${esc(w.pl)}</div>` : ''}` : `<div class="word">${esc(w.cz)}</div>`;
    const back = deFirst ? `<div class="word">${esc(w.cz)}</div>${w.ex ? `<div class="sub">${esc(w.ex)}</div>` : ''}` : `<div class="word">${colorWord(w.de, w.pl)}</div>${w.ex ? `<div class="sub">${esc(w.ex)}</div>` : ''}`;
    root.innerHTML = `<div class="flash-wrap">
      <p class="muted">Zbývá ${deck.length} · klikni na kartu nebo zmáčkni Enter pro otočení · <label><input type="checkbox" id="dir" ${deFirst ? '' : 'checked'}> začínat češtinou</label></p>
      <div class="flash" role="button" tabindex="0"><div class="flash-inner"><div class="flash-face">${front}</div><div class="flash-face back" aria-hidden="true">${back}</div></div></div>
      <div class="btn-row">${speakBtn(w.de)}<button class="btn" id="again">${icon('refresh')} Ještě neumím</button><button class="btn primary" id="know">${icon('check')} Umím</button></div></div>`;
    const card = $('.flash', root);
    card.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); } };
    card.onclick = () => { const on = card.classList.toggle('flipped'); $$('.flash-face', card).forEach((f, k) => f.setAttribute('aria-hidden', (k === 1) !== on)); if (card.classList.contains('flipped') || deFirst) speak(w.de); };
    $('#again', root).onclick = () => { srsMark(w.de, false); touchDay(); save(); i++; draw(); };
    $('#know', root).onclick = () => { S.known[w.de] = 1; srsMark(w.de, true); S.xp += 2; touchDay(); save(); deck.splice(i, 1); draw(); };
    $('#dir', root).onchange = e => { deFirst = !e.target.checked; draw(); };
  };
  draw();
}

/* ---------- moje slovíčka ----------
   Slova uložená z překladače. S.mine[de] = { pl, cz, ex, t: čas změny, x: 1 = smazané }.
   Smazané slovo tu zůstává jako značka, aby se při synchronizaci nevrátilo z jiného zařízení. */
const myWords = () => Object.entries(S.mine || {}).filter(([, w]) => !w.x).sort((a, b) => b[1].t - a[1].t).map(([de, w]) => ({ de, pl: w.pl, cz: w.cz, ex: w.ex, topic: 'moje' }));
const hasMine = de => !!(S.mine && S.mine[de] && !S.mine[de].x);
function setMine(w, on) {
  (S.mine ||= {})[w.de] = on ? { pl: w.pl, cz: w.cz, ex: w.ex, t: Date.now() } : { t: Date.now(), x: 1 };
  save();
}
function pageMyWords(mode = 'list') {
  const words = myWords();
  app.innerHTML = `<div class="crumbs"><a href="/slovicka">Slovíčka</a></div><h1 class="h-ic">${icon('bookmark')} Moje slovíčka</h1>
  <p class="muted">Slova, která sis uložil(a) z <a href="/foto-prekladac">překladače fotek</a>. Vrací se ti i v <a href="/cviceni/opakovani">opakování</a>, jakmile si je jednou procvičíš.</p>
  ${words.length ? `<div class="tabs" id="modes"><button data-m="list">${icon('list')} Seznam</button><button data-m="cards">${icon('cards')} Kartičky</button><button data-m="quiz">${icon('quiz')} Kvíz</button><button data-m="write">${icon('pen')} Psaní</button></div><div id="vbody"></div>`
    : `<div class="card"><p>Zatím tu nic není. Vyfoť menu nebo ceduli a ulož si slovo, které tě zaujme.</p><a class="btn primary" href="/foto-prekladac">${icon('camera')} Vyfoť a přelož</a></div>`}`;
  if (!words.length) return;
  $$('#modes button').forEach(b => { b.classList.toggle('active', b.dataset.m === mode); b.onclick = () => pageMyWords(b.dataset.m); });
  const body = $('#vbody');
  if (mode === 'cards') return flashcards(body, words);
  if (mode === 'quiz') return runQuiz(body, vocabQuiz(words), { regenerate: () => vocabQuiz(words) });
  if (mode === 'write') return runQuiz(body, writeQuiz(words), { regenerate: () => writeQuiz(words) });
  body.innerHTML = `<ul class="fx-mine">${words.map((w, i) => `<li>${speakBtn(w.de)}<div><b>${colorWord(w.de, w.pl)}</b>${w.pl && w.pl !== '-' ? ` <span class="muted small">mn. č. ${esc(w.pl)}</span>` : ''}<br>${esc(w.cz)}${w.ex ? `<br><span class="muted small">${esc(w.ex)}</span>` : ''}</div><button class="speak" data-del="${i}" title="Smazat" aria-label="Smazat ${esc(w.de)}">${icon('trash')}</button></li>`).join('')}</ul>`;
  $$('[data-del]', body).forEach(b => b.onclick = () => { setMine(words[b.dataset.del], false); pageMyWords(); });
}

/* ---------- vyfoť a přelož ----------
   Fotka se zmenší v prohlížeči (tím z ní zmizí i poloha) a pošle na /api/foto-prekladac (src/foto.js). */
const FOTO_DEMO = { cs: {
  title: 'Jídelní lístek', summary: 'Menu švábské restaurace: polévka, dvě hlavní jídla, příloha a nápoj.',
  items: [
    { de: 'Maultaschen in der Brühe', cz: 'plněné taštičky ve vývaru', info: 'Švábská specialita: těsto plněné mletým masem a špenátem, něco jako velké ravioli. V horkém vývaru je to spíš polévka.', word: 'die Maultasche', plural: 'Maultaschen', word_cz: 'plněná taštička' },
    { de: 'Zwiebelrostbraten mit Spätzle', cz: 'roštěná s cibulkou a špeclemi', info: 'Plátek hovězího na pánvi s opečenou cibulí a omáčkou. Spätzle jsou měkké vaječné nočky, typická příloha na jihu Německa.', word: 'der Rostbraten', plural: 'Rostbraten', word_cz: 'roštěná' },
    { de: 'Käsespätzle mit Röstzwiebeln', cz: 'sýrové nočky s osmaženou cibulkou', info: 'Bezmasé jídlo: nočky zapečené s hodně sýrem. Podobá se haluškám se sýrem, jen je jemnější.', word: 'die Röstzwiebel', plural: 'Röstzwiebeln', word_cz: 'smažená cibulka' },
    { de: 'Beilagensalat', cz: 'malý salát jako příloha', info: 'Miska míchaného salátu k hlavnímu jídlu, ne samostatné jídlo.', word: 'die Beilage', plural: 'Beilagen', word_cz: 'příloha' },
    { de: 'Apfelschorle', cz: 'jablečný džus s perlivou vodou', info: 'V Německu úplně běžný nealkoholický nápoj. Schorle je cokoli ředěného perlivou vodou, i víno.', word: 'die Schorle', plural: 'Schorlen', word_cz: 'střik, nápoj ředěný perlivou vodou' }
  ]
}, de: {
  title: 'Jídelní lístek', summary: 'České menu: polévka, dvě hlavní jídla a nápoj. Takhle ho vysvětlíš kamarádovi z Německa.',
  items: [
    { cz: 'Svíčková na smetaně', de: 'Rinderbraten in Sahnesoße mit Semmelknödeln', info: 'Němci svíčkovou neznají, proto ji popiš: hovězí ve smetanové omáčce z kořenové zeleniny.', word: 'die Sahnesoße', plural: 'Sahnesoßen', word_cz: 'smetanová omáčka' },
    { cz: 'Česnečka', de: 'Knoblauchsuppe', info: 'Německy prostě česneková polévka. Der Knoblauch je česnek.', word: 'der Knoblauch', plural: '', word_cz: 'česnek' },
    { cz: 'Smažený sýr s hranolky', de: 'Panierter Käse mit Pommes', info: 'Paniert znamená obalený ve strouhance. Gebratener Käse by si Němec představil spíš jako sýr opečený na pánvi.', word: 'die Pommes', plural: 'Pommes', word_cz: 'hranolky' },
    { cz: 'Točené pivo', de: 'Bier vom Fass', info: 'Doslova pivo ze sudu. Slovo točené se do němčiny nepřekládá doslova.', word: 'das Fass', plural: 'Fässer', word_cz: 'sud' }
  ]
} };
/* do jakého jazyka se překládá: cs = z němčiny do češtiny, de = z češtiny do němčiny */
let fotoTo = localStorage.getItem('lf_foto_to') === 'de' ? 'de' : 'cs';
let fotoLast = null, fotoBusy = false; // poslední výsledek zůstává, dokud se web neobnoví
function shrinkPhoto(file, max = 1800) {
  return new Promise((ok, bad) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onerror = () => { URL.revokeObjectURL(url); bad(new Error('Tuhle fotku prohlížeč neumí otevřít. Zkus ji vyfotit znovu nebo vyber jinou (JPG nebo PNG).')); };
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob(b => b ? ok(b) : bad(new Error('Fotku se nepodařilo připravit. Zkus jinou.')), 'image/jpeg', .85);
    };
    img.src = url;
  });
}
async function sendPhoto(blob, to) {
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 90000);
  try {
    const r = await fetch('/api/foto-prekladac?to=' + to, { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'image/jpeg' }, body: blob, signal: ctl.signal });
    const d = (r.headers.get('content-type') || '').includes('application/json') ? await r.json() : null;
    if (!r.ok || !d) throw new Error(d && d.error || 'Překladač teď neodpovídá. Zkus to prosím za chvíli.');
    return d;
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('Trvalo to moc dlouho. Zkus vyfotit jen část textu.');
    if (e instanceof TypeError) throw new Error('Nejsi připojený k internetu. Zkus to znovu, až budeš mít signál.');
    throw e;
  } finally { clearTimeout(tm); }
}
const fotoWord = x => ({ de: x.word, pl: gender(x.word) ? x.plural || '-' : '', cz: x.word_cz || x.cz, ex: x.de });
const saveLabel = on => on ? `${icon('check')} Uloženo ve slovíčkách` : `${icon('bookmark')} Uložit do slovíček`;
function fotoResult(root, d, demo) {
  const de = d.to === 'de'; // na fotce je čeština, překlad je německy
  const n = d.items.length;
  root.innerHTML = `<section class="fx-res"><div class="fx-sum"><h2>${esc(d.title || 'Co je na fotce')}</h2><p>${esc(d.summary)}</p></div>
  ${n ? `<p class="muted small">${de ? 'Klepni na řádek a zjistíš, jak překlad použít a jak zní.' : 'Klepni na řádek a zjistíš, co to doopravdy je.'}</p>
  <div class="fx-list">${d.items.map((x, i) => { const w = fotoWord(x); return `<details><summary><span class="fx-a" lang="${de ? 'cs' : 'de'}">${esc(de ? x.cz : x.de)}</span><span class="fx-b" lang="${de ? 'de' : 'cs'}">${esc(de ? x.de : x.cz)}</span></summary>
    <div class="fx-det"><p>${esc(x.info)}</p><p class="fx-say">${speakBtn(x.de)} <span class="muted small">${de ? 'Přehrát německy' : 'Přehrát celý text'}</span></p>
    ${w.de ? `<div class="fx-word"><div>${speakBtn(w.de)} <b>${colorWord(w.de, w.pl)}</b>${x.plural ? ` <span class="muted small">mn. č. ${esc(x.plural)}</span>` : ''}<br><span>${esc(w.cz)}</span></div><button class="btn small" data-save="${i}" aria-pressed="${hasMine(w.de)}">${saveLabel(hasMine(w.de))}</button></div>` : ''}</div></details>`; }).join('')}</div>
  <p class="muted small fx-ai">${demo ? 'Tohle je ukázka. ' : ''}Překládá umělá inteligence a může se splést. U alergií, léků a úředních dopisů si to vždycky ověř.</p>` : ''}</section>`;
  $$('[data-save]', root).forEach(b => b.onclick = () => {
    const w = fotoWord(d.items[b.dataset.save]), on = !hasMine(w.de);
    setMine(w, on);
    $$('[data-save]', root).forEach(o => { const v = hasMine(fotoWord(d.items[o.dataset.save]).de); o.innerHTML = saveLabel(v); o.setAttribute('aria-pressed', v); });
  });
}
function pageFoto() {
  const locked = gateOn();
  app.innerHTML = `<h1 class="h-ic">${icon('camera')} Vyfoť a přelož</h1>
  <p class="muted">Vyfoť menu, ceduli nebo dopis a vyber si, jestli chceš překlad do češtiny, nebo do němčiny. Hned uvidíš i vysvětlení.</p>
  <div class="tabs fx-to" role="group" aria-label="Do jakého jazyka přeložit"><span>Přeložit do</span><button type="button" data-to="cs">češtiny</button><button type="button" data-to="de">němčiny</button></div>
  ${locked ? lockCard('Vyfoť si první text', 'Překlad fotek je zdarma, jen k němu potřebuješ účet, aby se dal hlídat denní počet fotek. Dole si můžeš prohlédnout ukázku.') : `<div class="card fx-pick">
    <div class="btn-row"><label class="btn primary big fx-cam">${icon('camera')} Vyfotit<input type="file" accept="image/*" capture="environment"></label>
    <label class="btn big">${icon('image')} Vybrat fotku<input type="file" accept="image/*"></label></div>
    <p class="muted small" id="fx-left" aria-live="polite"></p>
    <p class="muted small">Foť zblízka, rovně a na světle. Fotku nikam neukládáme, jen ji přečte umělá inteligence. Jména, adresy a čísla účtů radši zakryj. <a href="/ochrana-soukromi">Víc o soukromí</a></p></div>`}
  <div id="fx-out" aria-live="polite"></div>
  <p><a href="/slovicka/moje">${icon('bookmark')} Moje slovíčka z fotek</a></p>`;
  const out = $('#fx-out'), left = $('#fx-left');
  const demo = () => { out.innerHTML = `<h2>Ukázka</h2><div></div>`; fotoResult(out.lastElementChild, { ...FOTO_DEMO[fotoTo], to: fotoTo }, true); $('details', out).open = true; };
  const show = () => {
    out.innerHTML = `<img class="fx-photo" src="${fotoLast.src}" alt="Tvoje fotka"><div></div>`;
    fotoResult(out.lastElementChild, fotoLast.data);
  };
  const setLeft = d => { if (left) left.textContent = d.on === false ? 'Čtení fotek se právě připravuje, zatím si prohlédni ukázku.' : d.left ? `Dnes ti zbývá ${d.left} z ${d.limit} fotek.` : 'Dnešní fotky máš vyčerpané. Zítra můžeš fotit dál.'; };
  if (fotoLast && !locked) show(); else demo();
  const mark = () => $$('[data-to]').forEach(b => { b.classList.toggle('active', b.dataset.to === fotoTo); b.setAttribute('aria-pressed', b.dataset.to === fotoTo); b.disabled = fotoBusy; });
  mark();
  $$('[data-to]').forEach(b => b.onclick = () => {
    if (fotoTo === b.dataset.to) return;
    fotoTo = b.dataset.to; try { localStorage.setItem('lf_foto_to', fotoTo); } catch {}
    mark(); if (!fotoLast || locked) demo();
  });
  if (locked) return;
  if (authReady && !authOnline) left.textContent = 'Překladač funguje jen na langfanatic.eu, tady vidíš ukázku.';
  if (ME) jfetch('/api/foto-prekladac').then(d => { if (!d.offline && left.isConnected && !fotoBusy) setLeft(d); }).catch(() => {});
  $$('.fx-pick input').forEach(inp => inp.onchange = async () => {
    const file = inp.files[0]; inp.value = '';
    if (!file || fotoBusy) return;
    fotoBusy = true; mark();
    const pick = $('.fx-pick'); pick.classList.add('busy');
    $$('input', pick).forEach(x => { x.disabled = true; });
    let src = null;
    try {
      const blob = await shrinkPhoto(file);
      src = URL.createObjectURL(blob);
      out.innerHTML = `<div class="fx-wait"><img class="fx-photo" src="${src}" alt="Tvoje fotka"><p role="status">Čtu fotku a překládám. Delší menu může trvat i půl minuty.</p></div>`;
      out.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const data = await sendPhoto(blob, fotoTo);
      if (fotoLast) URL.revokeObjectURL(fotoLast.src);
      fotoLast = { src, data };
      if (out.isConnected) { show(); setLeft(data); } else if (curParts()[0] === 'foto-prekladac') pageFoto();
    } catch (e) {
      if (src) URL.revokeObjectURL(src);
      out.innerHTML = `<div class="note-box" role="alert">${icon('x')}<span>${esc(e.message)}</span></div>`;
    } finally {
      fotoBusy = false; mark(); pick.classList.remove('busy');
      $$('input', pick).forEach(x => { x.disabled = false; });
    }
  });
}

/* ---------- trenažéry ---------- */
const PRON = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
function pageTrainers(which) {
  if (which === 'opakovani') return pageReview();
  if (which === 'moje-chyby') return pageMistakes();
  if (which === 'vyslovnost') return pagePronounce();
  if (which) return trainer(which);
  app.innerHTML = `${pageHead('cviceni', 'Procvičování')}<p class="muted">Rychlé opakování napříč tématy. Úroveň <b>${S.level}</b> zahrnuje i všechna nižší témata.</p></div>
  <div class="grid">
    <a class="tile" href="/cviceni/opakovani">${tileIc('refresh')}<h3>Opakování slovíček</h3><p>${srsDue().length ? `Dnes čeká <b>${srsDue().length}</b> slovíček.` : 'Slovíčka se vrací přesně ve chvíli, kdy je začneš zapomínat.'}</p></a>
    <a class="tile tile-plan" href="/plan">${tileIc('calendar')}<h3>Dnešní plán</h3><p>${planDone()}/3 hotovo · asi 10 minut denně. Slovíčka, chyby a nové téma.</p></a>
    <a class="tile" href="/cviceni/vyslovnost">${tileIc('mic')}<h3>Výslovnost s mikrofonem</h3><p>Řekni větu německy a web ti ukáže, čemu rozuměl.</p></a>
    <a class="tile" href="/cviceni/moje-chyby">${tileIc('target')}<h3>Moje chyby</h3><p>${mistList().length ? `Čeká tu <b>${mistList().length}</b> ${mistWord(mistList().length)}, ve kterých ses spletl/a.` : 'Úlohy z gramatiky, ve kterých se spleteš, se uloží sem.'}</p></a>
    <a class="tile" href="/testy">${tileIc('quiz')}<h3>Didaktické testy</h3><p>Poslech, čtení a gramatika jako u maturity, s časomírou a vyhodnocením.</p></a>
    <a class="tile" href="/materialy">${tileIc('download')}<h3>Ke stažení</h3><p>Pracovní listy a učebnice v PDF s klíčem.</p></a>
    <a class="tile" href="/cviceni/test">${tileIc('clipboard')}<h3>Souhrnný test ${S.level}</h3><p>20 náhodných úloh z gramatiky úrovně ${S.level}.</p></a>
    <a class="tile" href="/cviceni/clen">${tileIc('tag')}<h3>der / die / das</h3><p>Trénuj členy podstatných jmen ze všech slovíček do ${S.level}.</p></a>
    <a class="tile" href="/cviceni/casovani">${tileIc('pen')}<h3>Časování v přítomném čase</h3><p>Napiš správný tvar slovesa podle osoby.</p></a>
    <a class="tile" href="/cviceni/preterita">${tileIc('clock')}<h3>Préteritum a perfektum</h3><p>Nepravidelná slovesa: fuhr – ist gefahren.</p></a>
    <a class="tile" href="/cviceni/slovicka">${tileIc('shuffle')}<h3>Mix slovíček</h3><p>15 náhodných slovíček ze všech témat do ${S.level}.</p></a>
    <a class="tile" href="/cviceni/chyby">${tileIc('dice')}<h3>Náhodná gramatika</h3><p>Mix úloh ze všech úrovní A1–${S.level}.</p></a>
    <a class="tile" href="/hry">${tileIc('dice')}<h3>Hry</h3><p>Pexeso, přesmyčky, členová smršť a pravda/lež.</p></a>
    <a class="tile" href="/slovesa">${tileIc('table')}<h3>Tabulka sloves</h3><p>Přehled sloves: přítomný čas, préteritum, perfektum.</p></a>
  </div>${infoHtml('cviceni')}`;
}
function trainer(which) {
  const titles = { test: `Souhrnný test ${S.level}`, clen: 'der / die / das', casovani: 'Časování v přítomném čase', preterita: 'Préteritum a perfektum', slovicka: 'Mix slovíček', chyby: 'Náhodná gramatika' };
  if (!titles[which]) return notFound();
  app.innerHTML = `<div class="crumbs"><a href="/cviceni">Cvičení</a></div><h1>${titles[which]}</h1><div id="quiz"></div>`;
  const upto = LEVELS.slice(0, LEVELS.indexOf(S.level) + 1);
  const gen = {
    test: () => sample(GRAMMAR.filter(t => t.level === S.level).flatMap(t => t.exercises), 20),
    chyby: () => sample(GRAMMAR.filter(t => upto.includes(t.level)).flatMap(t => t.exercises), 20),
    clen: () => articleQuiz(allWords(S.level).filter(isNoun), 20),
    slovicka: () => vocabQuiz(allWords(S.level), 15),
    casovani: () => sample(VERBS.filter(v => upto.includes(v.level) && !v.pres.includes('–')), 12).map(v => {
      const k = Math.random() * 6 | 0, pr = PRON[k].split('/')[0].replace('Sie', 'sie');
      return { type: 'input', label: 'Doplň sloveso v přítomném čase', q: `${PRON[k]} ___ (${v.inf} – ${v.cz})`, answer: [v.pres[k]], sayText: `${pr} ${v.pres[k]}` };
    }),
    preterita: () => sample(VERBS.filter(v => upto.includes(v.level) && v.irr), 12).map((v, k) => k % 2
      ? { type: 'input', label: 'Préteritum (er/sie/es)', q: `${v.inf} – ${v.cz} → er ___`, answer: [v.prat], sayText: 'er ' + v.prat }
      : { type: 'input', label: 'Perfektum (er/sie/es)', q: `${v.inf} – ${v.cz} → er ___`, answer: [v.perf], sayText: 'er ' + v.perf })
  }[which];
  runQuiz($('#quiz'), gen(), { regenerate: gen, exam: which === 'test' || which === 'chyby' });
}

function reviewItems(words) {
  const list = sample(words, Math.min(20, words.length));
  return vocabQuiz(list, list.length).map(it => {
    const c = S.srs[it.word], w = list.find(x => x.de === it.word);
    return c && c[0] >= 2 ? writeQuiz([w], 1)[0] : it;
  });
}
function pageReview() {
  const due = srsDue(), all = Object.values(S.srs), n = dayNum();
  const fresh = allWords(S.level).filter(w => !S.srs[w.de]);
  const soon = all.filter(c => c[1] > n && c[1] <= n + 7).length;
  const solid = all.filter(c => c[0] >= 4).length;
  app.innerHTML = `<div class="crumbs"><a href="/cviceni">Cvičení</a></div><h1 class="h-ic">${icon('refresh')} Opakování slovíček</h1>
  <p class="muted">Slovíčko, které ti nejde, uvidíš brzy znovu. To, které umíš, se vrátí za 1, 3, 7, 14, 30 a nakonec 60 dní. Stačí pár minut denně a slovíčka ti v hlavě vydrží.</p>
  <div class="about-nums srs-nums">
    <div><b>${due.length}</b><span>dnes k opakování</span></div>
    <div><b>${soon}</b><span>v příštích 7 dnech</span></div>
    <div><b>${all.length}</b><span>slovíček ve sbírce</span></div>
    <div><b>${solid}</b><span>dobře naučených</span></div>
  </div>
  <div class="btn-row">
    ${due.length ? `<button class="btn primary" id="rv-due">${icon('refresh')} Opakovat ${Math.min(20, due.length)} slovíček</button>` : ''}
    ${fresh.length ? `<button class="btn ${due.length ? '' : 'primary'}" id="rv-new">${icon('sparkle')} Naučit se 10 nových (${S.level})</button>` : ''}
  </div>
  ${!due.length ? `<p class="muted">${all.length ? 'Na dnešek máš hotovo. Zítra se ti tu objeví další slovíčka.' : 'Zatím tu nic není. Začni deseti novými slovíčky, nebo si udělej kvíz u kteréhokoli tématu slovíček. Každé slovíčko, se kterým se potkáš, se sem samo zařadí.'}</p>` : ''}
  <div id="quiz"></div>`;
  const start = gen => { $$('.btn-row, .srs-nums', app).forEach(e => e.remove()); runQuiz($('#quiz'), gen(), { regenerate: () => { const d = srsDue(); return d.length ? reviewItems(d) : gen(); }, nextHref: '/cviceni/opakovani', nextLabel: 'Přehled' }); };
  const bd = $('#rv-due'); if (bd) bd.onclick = () => start(() => reviewItems(srsDue()));
  const bn = $('#rv-new'); if (bn) bn.onclick = () => { const pick = sample(allWords(S.level).filter(w => !S.srs[w.de]), 10); start(() => vocabQuiz(pick, pick.length)); };
}

function pageVerbs() {
  app.innerHTML = `<h1>Tabulka sloves</h1><p class="muted">Nejdůležitější slovesa s tvary v přítomném čase, préteritu a perfektu. <span class="irr">Červeně</span> jsou nepravidelná. Přehláska nebo změna kmene ve 2. a 3. osobě je zvýrazněná.</p>
  <label class="search-wrap">${icon('search')}<input class="search" type="search" placeholder="Hledat sloveso…" aria-label="Hledat sloveso"></label><div class="tabs" id="vf"></div><div id="vt"></div>`;
  let lvl = 'all';
  const draw = () => {
    const q = norm($('.search').value);
    const list = VERBS.filter(v => (lvl === 'all' || v.level === lvl) && (!q || norm(v.inf).includes(q) || norm(v.cz).includes(q)));
    $('#vt').innerHTML = `<div style="overflow-x:auto"><table class="vtable verb-table"><thead><tr><th>Infinitiv</th><th>Význam</th><th>ich / du / er</th><th>wir / ihr / sie</th><th>Préteritum</th><th>Perfektum</th></tr></thead><tbody>
    ${list.map(v => `<tr><td class="${v.irr ? 'irr' : ''}">${speakBtn(v.inf)}${esc(v.inf)}</td><td>${esc(v.cz)}</td><td>${v.pres.slice(0, 3).map(esc).join(' / ')}</td><td>${v.pres.slice(3).map(esc).join(' / ')}</td><td>${esc(v.prat)}</td><td>${esc(v.perf)}</td></tr>`).join('')}</tbody></table></div>
    <p class="muted">${list.length} sloves</p>`;
  };
  const tabs = $('#vf');
  [['all', 'Vše'], ...LEVELS.map(l => [l, l])].forEach(([k, lab]) => { const b = h(`<button class="${k === lvl ? 'active' : ''}">${lab}</button>`); b.onclick = () => { lvl = k; $$('button', tabs).forEach(x => x.classList.remove('active')); b.classList.add('active'); draw(); }; tabs.append(b); });
  $('.search').oninput = draw; draw();
}

/* ---------- situace ze života ---------- */
/* výstižnější kresba tam, kde je ikona jen přibližná */
const SITU_ILL = { autobus: 'bus', pekarna: 'bread', zmrzlina: 'icecream', drogerie: 'shampoo' };
function pageSituationsList() {
  app.innerHTML = `${pageHead('situace', 'Situace ze života')}<p class="muted">Jak to skutečně proběhne v kavárně, v bance, u lékaře nebo na úřadě. Každá situace má dialog s výslovností a překladem, užitečné fráze a krátké cvičení.</p></div>`;
  app.append(levelTabs(S.level, l => { S.level = l; save(); renderLevelSwitch(); pageSituationsList(); }));
  const list = SITU.filter(t => t.level === S.level);
  app.append(h(`<div class="grid">${list.map(t => `<a class="tile" href="/situace/${t.id}">${pill(S.situ[t.id])}${tileIc(SITU_ILL[t.id] || t.icon)}<h3>${esc(t.title)}</h3><p>${esc(t.summary)}</p></a>`).join('')}</div>`));
}
function pageSituation(id) {
  const t = SITU.find(x => x.id === id); if (!t) return notFound();
  const list = SITU.filter(x => x.level === t.level), idx = list.indexOf(t), next = list[idx + 1];
  // Základní dialog + další varianty; při každé návštěvě se vybere jiná, ať to není pořád stejné.
  const vars = [{ title: 'Základní dialog', roles: t.roles, dialog: t.dialog }, ...(t.variants || [])];
  const last = S.situVar && S.situVar[t.id];
  let vi = vars.length > 1 ? Math.floor(Math.random() * vars.length) : 0;
  if (vars.length > 2 && vi === last) vi = (vi + 1 + Math.floor(Math.random() * (vars.length - 1))) % vars.length;
  app.innerHTML = `<div class="crumbs"><a href="/situace">Situace</a> › ${t.level}</div>
  <div class="lesson">
    <div><span class="badge ${t.level}">${t.level}</span><h1 class="h-ic">${icon(t.icon)} ${esc(t.title)}</h1><p class="muted">${esc(t.summary)}</p></div>
    ${vars.length > 1 ? `<section class="situ-vars"><div class="muted">Varianty dialogu (${vars.length}). Pokaždé se otevře jiná, ať si zvykneš na různé průběhy.</div>
      <div class="vchips" id="vchips">${vars.map((v, i) => `<button class="vchip" data-v="${i}" title="${esc(v.title)}">${i + 1}</button>`).join('')}<button class="vchip" id="vrand">${icon('shuffle')} Jiná</button></div></section>` : ''}
    <section class="card situ-dialog" id="sdlg"></section>
    <section><h2 class="h-ic">${icon('bookmark')} Užitečné fráze</h2><p><a class="btn" href="/cviceni/vyslovnost?s=${t.id}">${icon('mic')} Procvičit výslovnost těchto frází</a></p>
      <table class="vtable"><tbody>${t.phrases.map(p => `<tr><td>${speakBtn(p.de, sndKey('f', p.de))} <span class="de">${esc(p.de)}</span></td><td>${esc(p.cz)}</td></tr>`).join('')}</tbody></table></section>
    ${t.tip ? `<div class="card situ-tip">${icon('bulb')}<p>${esc(t.tip)}</p></div>` : ''}
    <section><h2 class="h-ic">${icon('target')} Procvič si to (<span id="qn"></span> úloh)</h2><div id="quiz"></div></section>
    <div class="btn-row">${idx > 0 ? `<a class="btn" href="/situace/${list[idx - 1].id}">← ${esc(list[idx - 1].title)}</a>` : ''}${next ? `<a class="btn" href="/situace/${next.id}">${esc(next.title)} →</a>` : ''}</div>
  </div>`;
  let hideCz = false;
  const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const show = i => {
    vi = i; S.situVar = S.situVar || {}; S.situVar[t.id] = i; save();
    const v = vars[i], roleKeys = Object.keys(v.roles);
    const side = who => roleKeys.indexOf(who) === roleKeys.length - 1 ? 'me' : 'them';
    $$('#vchips .vchip[data-v]').forEach(c => c.classList.toggle('on', +c.dataset.v === i));
    const snd = l => sndKey(t.id, v.title, l.who, l.de);
    const box = $('#sdlg');
    box.innerHTML = `<div class="situ-head"><div class="situ-roles">${roleKeys.map(k => `<span class="role ${side(k)}">${esc(v.roles[k])}</span>`).join('')}</div>
        <div class="btn-row"><button class="btn" id="playall">${icon('play')} Přehrát dialog</button><button class="btn" id="tr">${icon('eye')} <span>${hideCz ? 'Zobrazit překlad' : 'Skrýt překlad'}</span></button></div></div>
      ${vars.length > 1 ? `<h3 class="situ-vtitle">${i + 1}. ${esc(v.title)}</h3>` : ''}
      <div class="dialog${hideCz ? ' hide-cz' : ''}">${v.dialog.map((l, k) => `<div class="bubble ${side(l.who)}" data-i="${k}">
        <div class="who">${esc(v.roles[l.who] || l.who)}</div>
        <div class="de">${esc(l.de)} ${speakBtn(l.de, snd(l))}</div><div class="cz">${esc(l.cz)}</div></div>`).join('')}</div>
      <p class="muted small situ-note">${SND_NOTE}</p>`;
    const dlg = $('.dialog', box);
    $('#tr').onclick = e => { hideCz = !hideCz; dlg.classList.toggle('hide-cz', hideCz); $('span', e.currentTarget).textContent = hideCz ? 'Zobrazit překlad' : 'Skrýt překlad'; };
    $('#playall').onclick = () => {
      const bubbles = $$('.bubble', dlg);
      // Kdyby nahrávka chyběla, čte prohlížeč: každá postava jiným hlasem, nebo aspoň v jiné výšce.
      const whos = [...new Set(v.dialog.map(l => l.who))];
      const alt = deVoices.find(x => x !== deVoice && voiceScore(x) >= voiceScore(deVoice) - 15);
      const cast = who => { const k = whos.indexOf(who); return k % 2 === 0 ? { voice: deVoice, pitch: 1 } : (alt ? { voice: alt, pitch: 1 } : { voice: deVoice, pitch: .85 }); };
      sayQueue(v.dialog.map((l, k) => ({ text: l.de, snd: snd(l), rate: .95, ...cast(l.who), pause: 500,
        onstart: () => { bubbles.forEach(b => b.classList.toggle('playing', b === bubbles[k])); },
        onend: () => bubbles[k].classList.toggle('playing', false) })));
    };
    // Cvičení: pevné úlohy k situaci + 3 otázky z právě zobrazené varianty.
    const lines = v.dialog.filter(l => l.de.length > 8 && l.cz);
    const extra = i === 0 || lines.length < 4 ? [] : mix(lines.slice()).slice(0, 3).map(l => C(`Co v dialogu znamená: „${l.de}“?`,
      [l.cz, ...mix(lines.filter(x => x !== l && x.cz !== l.cz).map(x => x.cz)).slice(0, 2)]));
    const ex = [...extra, ...t.exercises];
    $('#qn').textContent = ex.length;
    runQuiz($('#quiz'), ex, {
      onFinish: pct => { S.situ[t.id] = Math.max(S.situ[t.id] || 0, pct); save(); },
      nextHref: next ? '/situace/' + next.id : null, nextLabel: 'Další situace'
    });
  };
  $$('#vchips .vchip[data-v]').forEach(c => c.onclick = () => show(+c.dataset.v));
  const r = $('#vrand'); if (r) r.onclick = () => { let n = vi; while (n === vi) n = Math.floor(Math.random() * vars.length); show(n); };
  show(vi);
}

function pageProgress() {
  app.innerHTML = `<h1>Můj pokrok</h1>
  <div class="stats" style="margin-bottom:20px">${[['flame', streak(), 'dní v řadě'], ['star', S.xp, 'XP'], ['quiz', S.correct + ' / ' + S.answered, 'správných odpovědí'], ['bookmark', Object.keys(S.known).length, 'naučených slovíček']].map(([i, b, s]) => `<div class="card pstat">${icon(i)}<div><b>${b}</b><div class="muted">${s}</div></div></div>`).join('')}</div>
  ${rankCard()}
  ${LEVELS.map(l => `<h2><span class="badge ${l}">${l}</span> ${LEVEL_INFO[l].name} – ${levelProgress(l)} %</h2><div class="progress"><div style="width:${levelProgress(l)}%"></div></div>
  <table class="vtable" style="margin-top:12px"><tbody>
  ${GRAMMAR.filter(t => t.level === l).map(t => `<tr><td class="td-ic">${icon('book')} <a href="/gramatika/${t.id}">${esc(t.title)}</a></td><td>${S.grammar[t.id] != null ? S.grammar[t.id] + ' %' : '<span class="muted">–</span>'}</td></tr>`).join('')}
  ${VOCAB.filter(t => t.level === l).map(t => `<tr><td class="td-ic">${icon(t.icon)} <a href="/slovicka/${t.id}">${esc(t.title)}</a></td><td>${S.vocab[t.id] != null ? S.vocab[t.id] + ' %' : '<span class="muted">–</span>'}</td></tr>`).join('')}
  ${SITU.filter(t => t.level === l).map(t => `<tr><td class="td-ic">${icon(t.icon)} <a href="/situace/${t.id}">Situace: ${esc(t.title)}</a></td><td>${S.situ[t.id] != null ? S.situ[t.id] + ' %' : '<span class="muted">–</span>'}</td></tr>`).join('')}
  </tbody></table>`).join('')}
  <h2>Záloha</h2><p class="muted">Pokrok je uložený jen v tomto prohlížeči. Můžeš si ho stáhnout a nahrát jinde.</p>
  <div class="btn-row"><button class="btn" id="exp">${icon('download')} Stáhnout zálohu</button><label class="btn">${icon('upload')} Nahrát zálohu<input type="file" id="imp" accept=".json" hidden></label><button class="btn" id="rst">${icon('trash')} Smazat pokrok</button></div>`;
  $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'langfanatic-pokrok.json'; a.click(); };
  $('#imp').onchange = async e => { try { S = Object.assign(defaults(), JSON.parse(await e.target.files[0].text())); save(); pageProgress(); } catch { alert('Soubor se nepodařilo načíst.'); } };
  $('#rst').onclick = () => { if (confirm('Opravdu smazat veškerý pokrok?')) { S = defaults(); save(); renderLevelSwitch(); pageProgress(); } };
}

function pageBrand() {
  app.innerHTML = `<h1>Značka LangFanatic</h1>
  <p class="muted">Jedna výrazná červená, hodně bílé a čitelné písmo.</p>
  <section class="brand-hero card">
    <img src="/brand/logo.svg" alt="Logo LangFanatic" width="300" height="64">
    <div class="brand-dark"><img src="/brand/logo-white.svg" alt="Logo LangFanatic na tmavém pozadí" width="300" height="64"></div>
  </section>
  <h2>Logo</h2>
  <div class="brand-grid">
    <div class="card"><img src="/brand/logo-mark.svg" alt="Symbol" width="96" height="96"><h3>Symbol</h3><p class="muted">Písmeno L s přehláskou, protože „¨“ je pro němčinu nejtypičtější znak. Používá se jako ikona aplikace a favicon.</p></div>
    <div class="card"><div class="wordmark">lang<span>fanatic</span></div><h3>Logotyp</h3><p class="muted">Vždy malými písmeny, Inter ExtraBold, „fanatic“ v červené. V textu píšeme LangFanatic.</p></div>
    <div class="card"><div class="clear"><img src="/brand/logo-mark.svg" alt="LangFanatic logo" width="64" height="64"></div><h3>Ochranná zóna</h3><p class="muted">Kolem loga nech volné místo alespoň o šířce jedné tečky přehlásky. Nedeformuj, neotáčej, nepřebarvuj.</p></div>
  </div>
  <div class="btn-row"><a class="btn" href="/brand/logo.svg" download>${icon('download')} logo.svg</a><a class="btn" href="/brand/logo-white.svg" download>${icon('download')} logo-white.svg</a><a class="btn" href="/brand/logo-mark.svg" download>${icon('download')} symbol.svg</a></div>`;
}

function pageAbout() {
  const g = GRAMMAR.length, ex = GRAMMAR.reduce((a, t) => a + t.exercises.length, 0), w = VOCAB.reduce((a, t) => a + (window.LF.full ? t.words.length : t.n || 0), 0);
  app.innerHTML = `
  <section class="about-hero">
    <div>
      <h1>Němčina, která dává smysl</h1>
      <p class="about-lead">LangFanatic je pro každého, kdo se učí německy a chce vědět, proč se věci říkají tak, jak se říkají. Pravidla vysvětluju tak, aby na sebe navazovala a dávala smysl i po písemce.</p>
      <div class="btn-row"><a class="btn primary" href="/gramatika">${icon('book')} Začít s gramatikou</a><a class="btn" href="/slovicka">${icon('cards')} Slovíčka</a></div>
    </div>
    <div class="about-figure" aria-hidden="true">
      <div class="af-row"><span class="af-chip">Ich</span><span class="af-chip v">habe</span><span class="af-chip">gestern</span><span class="af-chip v">gelernt</span></div>
      <div class="af-note">${icon('bulb')} Sloveso je na 2. místě, příčestí na konci. Stejně to funguje ve stovkách dalších vět.</div>
    </div>
  </section>
  <section class="about-me card">
    <img class="about-photo" src="/img/david-rauk.jpg" alt="David Rauk, autor LangFanaticu" width="560" height="700" loading="lazy">
    <div class="about-me-text">
      <span class="eyebrow">Kdo za tím stojí</span>
      <h2>Ahoj, jsem David</h2>
      <p>Jmenuju se David Rauk, je mi 23 let a skoro tři roky pracuju v Německu. LangFanatic jsem založil na začátku roku 2024, kdy jsem se do Německa chystal poprvé.</p>
      <p>Ze začátku pro mě bylo dost náročné se vůbec domluvit. Na úroveň, na které jsem dneska, jsem se dostával postupně a ten začátek si pamatuju moc dobře. Proto tu věci vysvětluju tak, jak bych je tehdy potřeboval sám, ať se učíš na maturitu, nebo se chystáš za prací.</p>
      <p>Všechno tady na webu je zdarma. Kdo chce jít víc do hloubky, může se mnou mít doučování.</p>
    </div>
  </section>
  <section class="about-tutor card">
    <div>
      <h2>${icon('calendar')} Doučování se mnou</h2>
      <p>Na hodině ti předám, co jsem se za ty roky v Německu naučil, a uslyšíš výslovnost od někoho, kdo německy mluví každý den. Probereme, co potřebuješ ty: písemku, maturitu nebo konverzaci.</p>
      <ul class="about-price"><li><b>První hodina</b><span>zdarma</span></li><li><b>Každá další hodina (60 min)</b><span>10 € / 250 Kč</span></li></ul>
    </div>
    <a class="btn primary big" href="/kalendar">${icon('calendar')} Rezervovat první hodinu zdarma</a>
  </section>
  <section class="about-trust">
    <h2>Odkud to všechno vím</h2>
    <div class="grid">
      <div class="card"><h3>${icon('globe')} Němčinu používám každý den</h3><p class="muted">Žiju a pracuju v Německu, takže vím, jak se věci opravdu říkají v práci, na úřadě nebo u doktora. Proto jsou tu i rozhovory z běžných situací.</p></div>
      <div class="card"><h3>${icon('book')} Výklad podle úrovní A1–B2</h3><p class="muted">Témata odpovídají Společnému evropskému referenčnímu rámci, podle kterého jsou postavené maturita i zkoušky Goethe-Zertifikat. Každé má výklad, tabulky, příklady a cvičení.</p></div>
      <div class="card"><h3>${icon('refresh')} Obsah průběžně opravuju</h3><p class="muted">Když najdeš chybu nebo ti něco není jasné, napiš do <a href="/diskuze">diskuze</a> nebo mi na <a href="https://www.instagram.com/langfanatic/" target="_blank" rel="noopener me">Instagram</a>.</p></div>
    </div>
  </section>
  <h2>Jak to tu funguje</h2>
  <div class="brand-grid about-values">
    <div class="card"><h3>${icon('message')} Srozumitelně a česky</h3><p class="muted">Odborné pojmy používám, jen když jsou potřeba. Gramatiku vysvětluju tak, jak by ti ji vysvětlil kamarád, který jí rozumí.</p></div>
    <div class="card"><h3>${icon('layers2')} Témata na sebe navazují</h3><p class="muted">Jdou od A1 do B2 a u každého vidíš, jak zapadá do toho, co už znáš.</p></div>
    <div class="card"><h3>${icon('target')} Hned si to vyzkoušíš</h3><p class="muted">Každé téma končí interaktivním cvičením. Okamžitě vidíš, co umíš, a chyby si můžeš procvičit znovu.</p></div>
    <div class="card"><h3>${icon('volume')} Slyšíš, jak se to říká</h3><p class="muted">Příklady a slovíčka mají výslovnost, takže se učíš i poslouchat a mluvit.</p></div>
    <div class="card"><h3>${icon('tag')} Členy v barvách</h3><p class="muted">der, die a das mají každý svou barvu, takže si rod pamatuješ i očima.</p></div>
    <div class="card"><h3>${icon('heart')} Zdarma</h3><p class="muted">Web je celý zdarma. Prvních ${GUEST_LIMIT} cvičení zvládneš i bez účtu, pak si založíš bezplatný účet a pokrok se ti uloží.</p></div>
  </div>
  <h2>Co tu teď najdeš</h2>
  <div class="about-nums">
    <div><b>${g}</b><span>témat gramatiky</span></div>
    <div><b>${ex}</b><span>interaktivních cvičení</span></div>
    <div><b>${w}</b><span>slovíček s příklady</span></div>
    <div><b>${VERBS.length}</b><span>sloves v přehledu</span></div>
  </div>
  <div class="card about-cta">
    <div><h3>Pro koho je LangFanatic</h3><p class="muted">Pro studenty středních a vysokých škol, pro ty, kdo se chystají na maturitu nebo zkoušku Goethe-Zertifikat, a pro dospělé, kteří jedou pracovat do Německa nebo Rakouska. Témata a cvičení průběžně přidávám.</p></div>
    <a class="btn primary" href="/">${icon('right')} Vybrat si úroveň</a>
  </div>
  <div class="card about-cta about-ig">
    <div><h3>Sleduj mě na Instagramu</h3><p class="muted">Dávám tam slovíčka, tipy a novinky z webu.</p></div>
    <a class="btn" href="https://www.instagram.com/langfanatic/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg> @langfanatic</a>
  </div>`;
}
/* ---------- kalendář doučování ---------- */
const DEMO_KEY = 'langfanatic-demo-slots';
let calDemo = false;
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const nowLocal = () => { const d = new Date(); return `${ymd(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const mondayOf = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const DAY_SHORT = ['po', 'út', 'st', 'čt', 'pá', 'so', 'ne'];
const DAY_LONG = ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'];
const fmtDay = d => `${d.getDate()}. ${d.getMonth() + 1}.`;
const fmtStart = s => { const d = new Date(s); return `${DAY_LONG[d.getDay()]} ${fmtDay(d)} ${d.getFullYear()} v ${s.slice(11)}`; };
const endTime = (s, dur) => { const d = new Date(s); d.setMinutes(d.getMinutes() + dur); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };

/* ukázkový režim (náhled bez serveru): termíny se ukládají jen v tomto prohlížeči */
const demoLoad = () => { try { return JSON.parse(localStorage.getItem(DEMO_KEY)) || null; } catch { return null; } };
const demoSave = s => localStorage.setItem(DEMO_KEY, JSON.stringify(s));
function demoSlots() {
  let s = demoLoad();
  if (!s) {
    s = []; let id = 1; const m = mondayOf(new Date());
    for (let w = 0; w < 3; w++) [[0, 16], [0, 17], [1, 15], [2, 16], [2, 17], [3, 18], [5, 10], [5, 11]].forEach(([d, h]) => {
      const day = addDays(m, w * 7 + d); s.push({ id: id++, start: `${ymd(day)}T${pad(h)}:00`, duration: 60, status: 'free' });
    });
    demoSave(s);
  }
  return s;
}
function demoApi(path, opt = {}) {
  const s = demoSlots().sort((x, y) => x.start < y.start ? -1 : 1), u = new URL(path, location.origin), m = opt.method || 'GET', body = opt.body ? JSON.parse(opt.body) : {};
  const inRange = x => x.start >= u.searchParams.get('from') + 'T00:00' && x.start <= u.searchParams.get('to') + 'T23:59';
  if (u.pathname === '/api/slots') return { slots: s.filter(x => inRange(x) && x.start > nowLocal()).map(({ id, start, duration, status }) => ({ id, start, duration, status })) };
  if (u.pathname === '/api/book') {
    let x = body.slot_id ? s.find(x => x.id === Number(body.slot_id)) : s.find(x => x.start === body.start);
    if (!x && body.start) { x = { id: Math.max(0, ...s.map(x => x.id)) + 1, start: body.start, duration: 60, status: 'free' }; s.push(x); }
    if (!x || x.status !== 'free') throw new Error('Tento termín už bohužel někdo zabral. Vyber si prosím jiný.');
    Object.assign(x, { status: 'booked', name: body.name, email: body.email, level: body.level, note: body.note }); demoSave(s);
    return { ok: true, slot: x };
  }
  if (u.pathname === '/api/admin/slots' && m === 'GET') return { slots: s.filter(inRange) };
  if (u.pathname === '/api/admin/slots' && m === 'POST') {
    let id = Math.max(0, ...s.map(x => x.id)) + 1;
    body.starts.forEach(st => { if (!s.some(x => x.start === st)) s.push({ id: id++, start: st, duration: body.duration || 60, status: 'free' }); });
    demoSave(s); return { ok: true };
  }
  const mm = u.pathname.match(/\/api\/admin\/slots\/(\d+)(\/release)?$/);
  if (mm && m === 'DELETE') { demoSave(s.filter(x => x.id !== Number(mm[1]))); return { ok: true }; }
  if (mm && mm[2]) { const x = s.find(x => x.id === Number(mm[1])); if (x) { x.status = 'free'; delete x.name; delete x.email; delete x.level; delete x.note; } demoSave(s); return { ok: true }; }
  return { ok: true };
}
async function api(path, opt = {}) {
  if (calDemo) return demoApi(path, opt);
  let r;
  try { r = await fetch(path, { ...opt, headers: { 'content-type': 'application/json', ...(opt.headers || {}) } }); }
  catch { calDemo = true; return demoApi(path, opt); }
  const ct = r.headers.get('content-type') || '';
  if (!ct.includes('application/json')) { calDemo = true; return demoApi(path, opt); }
  const data = await r.json();
  if (!r.ok) { const e = new Error(data.error || 'Něco se pokazilo.'); e.status = r.status; throw e; }
  return data;
}
const demoNote = () => calDemo ? `<div class="cal-demo">${icon('eye')} Ukázkový režim: tady v náhledu se termíny ukládají jen v tvém prohlížeči. Na webu na Cloudflare už jde o skutečné rezervace.</div>` : '';

let calWeek = null;
const PICK_HOURS = Array.from({ length: 6 }, (_, i) => i + 13); // 13:00–18:00
const PICK_DAYS = [1, 2]; // dny, kdy si lze vybrat libovolný čas: 1 = pondělí, 2 = úterý (stejné jako PICK_DAYS ve workeru)
async function pageCalendar() {
  calWeek = calWeek || mondayOf(new Date());
  const mon = calWeek, sun = addDays(mon, 6);
  app.innerHTML = `<h1 class="h-ic">${icon('calendar')} Kalendář doučování</h1>
  <p class="muted">Vyber si čas, který ti vyhovuje, a zarezervuj si individuální doučování němčiny. Lekce trvá 60 minut a termíny jsou zatím <b>v pondělí a úterý od 13:00 do 18:00</b>. <b>První hodina je zdarma</b>, každá další stojí 10 € / 250 Kč. Po rezervaci se ti ozvu e-mailem a domluvíme se na detailech.</p>
  <div class="cal-nav"><button class="btn" id="prev" aria-label="Předchozí týden" title="Předchozí týden">${icon('left')}</button><b>${fmtDay(mon)} – ${fmtDay(sun)} ${sun.getFullYear()}</b><button class="btn" id="next" aria-label="Další týden" title="Další týden">${icon('right')}</button><button class="btn" id="today">Tento týden</button>${ME && ME.admin ? `<a class="btn primary cal-admin" href="/kalendar/sprava">${icon('key')} Spravovat termíny</a>` : ''}</div>
  <div id="cal"><p class="muted">Načítám termíny…</p></div><div id="book"></div>`;
  const thisMon = mondayOf(new Date());
  $('#prev').disabled = mon <= thisMon;
  $('#prev').onclick = () => { calWeek = addDays(mon, -7); pageCalendar(); };
  $('#next').onclick = () => { calWeek = addDays(mon, 7); pageCalendar(); };
  $('#today').onclick = () => { calWeek = thisMon; pageCalendar(); };
  let data;
  try { data = await api(`/api/slots?from=${ymd(mon)}&to=${ymd(sun)}`); }
  catch (e) { $('#cal').innerHTML = `<div class="feedback bad">${icon('x')} ${esc(e.message)}</div>`; return; }
  if (curParts()[0] !== 'kalendar' || calWeek !== mon) return;
  const now = nowLocal(), maxDay = ymd(addDays(new Date(), 90));
  const mins = t => Number(t.slice(11, 13)) * 60 + Number(t.slice(14, 16));
  const busy = st => data.slots.some(s => s.status !== 'free' && s.start.slice(0, 10) === st.slice(0, 10) && mins(s.start) < mins(st) + 60 && mins(st) < mins(s.start) + s.duration);
  let open = 0;
  $('#cal').innerHTML = demoNote() + `<div class="cal-week">${[0, 1, 2, 3, 4, 5, 6].map(i => {
    const d = addDays(mon, i), day = ymd(d);
    const starts = [...new Set([...(PICK_DAYS.includes(d.getDay()) ? PICK_HOURS : []).map(h => `${day}T${pad(h)}:00`), ...data.slots.filter(s => s.start.slice(0, 10) === day).map(s => s.start)])].sort().filter(st => PICK_HOURS.includes(Number(st.slice(11, 13))) && (PICK_DAYS.includes(d.getDay()) || data.slots.some(s => s.start === st)));
    const cells = starts.filter(st => st > now && day <= maxDay).map(st => {
      const s = data.slots.find(x => x.start === st);
      if (s && s.status !== 'free' || (!s && busy(st))) return `<div class="slot taken">${st.slice(11)}<small>obsazeno</small></div>`;
      open++;
      const dur = s ? s.duration : 60;
      return `<button class="slot free" ${s ? `data-id="${s.id}"` : ''} data-start="${st}" data-dur="${dur}">${st.slice(11)}<small>${dur} min</small></button>`;
    });
    return `<div class="cal-day ${day === ymd(new Date()) ? 'today' : ''}"><div class="cal-dh"><span>${DAY_SHORT[i]}</span><b>${fmtDay(d)}</b></div>
      ${cells.length ? cells.join('') : '<div class="slot none">–</div>'}</div>`;
  }).join('')}</div>
  <p class="muted cal-sum">${open ? 'Klikni na čas, který ti vyhovuje, a vyplň krátký formulář.' : 'V tomto týdnu už nic volného není. Zkus další týden.'}</p>`;
  $$('.slot.free').forEach(b => b.onclick = () => {
    $$('.slot.free').forEach(x => x.classList.toggle('sel', x === b));
    bookForm({ id: b.dataset.id ? Number(b.dataset.id) : null, start: b.dataset.start, duration: Number(b.dataset.dur) });
  });
}
function bookForm(slot) {
  const box = $('#book');
  box.innerHTML = `<form class="card book-form" novalidate>
    <h3>${icon('calendar')} ${esc(fmtStart(slot.start))} – ${endTime(slot.start, slot.duration)}</h3>
    <div class="form-grid">
      <label>Jméno a příjmení<input name="name" required maxlength="80" autocomplete="name" value="${ME ? esc(ME.name) : ''}"></label>
      <label>E-mail<input name="email" type="email" required maxlength="120" autocomplete="email" value="${ME ? esc(ME.email) : ''}"></label>
      <label>Tvoje úroveň<select name="level"><option>nevím</option><option>A1</option><option>A2</option><option>B1</option><option>B2</option><option>C1</option></select></label>
      <label class="wide">Co chceš probrat? <span class="muted">(nepovinné)</span><textarea name="note" rows="3" maxlength="500" placeholder="Např. příprava na maturitu, perfektum, konverzace…"></textarea></label>
      <label class="hp" aria-hidden="true">Web<input name="website" tabindex="-1" autocomplete="off"></label>
    </div>
    ${ME ? '' : `<p class="muted small">${icon('users')} Tip: <a href="/ucet">přihlas se</a> a rezervace uvidíš ve svém účtu.</p>`}
    <p class="small"><b>Rezervace je nezávazná a nic se teď neplatí.</b> První hodina je zdarma. Na placené hodině (10 € / 250 Kč) se vždy nejdřív domluvíme e-mailem.</p>
    <p class="muted small">Jméno a e-mail použijeme jen k domluvě a potvrzení doučování. Pro doučování platí <a href="/podminky#doucovani">tyhle podmínky</a>, víc o údajích najdeš v <a href="/ochrana-soukromi">zásadách ochrany osobních údajů</a>.</p>
    <div class="btn-row"><button class="btn primary" type="submit">${icon('check')} Zarezervovat termín</button><button class="btn" type="button" id="cancel">Zrušit</button></div>
    <div class="form-msg" role="alert"></div></form>`;
  box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const f = $('form', box);
  $('#cancel').onclick = () => { box.innerHTML = ''; $$('.slot.sel').forEach(x => x.classList.remove('sel')); };
  f.onsubmit = async e => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(f)), msg = $('.form-msg', f), btn = $('button[type=submit]', f);
    if (v.name.trim().length < 2) { msg.innerHTML = `<div class="feedback bad">${icon('x')} Vyplň prosím jméno.</div>`; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) { msg.innerHTML = `<div class="feedback bad">${icon('x')} Zadej prosím platný e-mail.</div>`; return; }
    btn.disabled = true;
    try {
      await api('/api/book', { method: 'POST', body: JSON.stringify({ ...v, ...(slot.id ? { slot_id: slot.id } : { start: slot.start }) }) });
      box.innerHTML = `<div class="card book-done"><div class="tile-icon">${icon('check')}</div><div><h3>Termín je tvůj!</h3>
        <p>Rezervoval sis doučování <b>${esc(fmtStart(slot.start))}</b> (${slot.duration} minut). Brzy se ti ozvu na <b>${esc(v.email.trim())}</b> s dalšími informacemi.</p></div></div>`;
      const b = box.innerHTML; await pageCalendar(); $('#book').innerHTML = b;
    } catch (err) { msg.innerHTML = `<div class="feedback bad">${icon('x')} ${esc(err.message)}</div>`; btn.disabled = false; if (err.status === 409) setTimeout(pageCalendar, 1500); }
  };
}

/* ---------- správa kalendáře (pro lektora) ---------- */
const ADMIN_KEY = 'langfanatic-admin';
const HOURS = Array.from({ length: 14 }, (_, i) => i + 7); // 7:00–20:00
let adminWeek = null, adminDur = 60;
function adminHeaders() { const pw = sessionStorage.getItem(ADMIN_KEY); return pw ? { authorization: 'Bearer ' + pw } : {}; }
async function pageAdmin() {
  if (!sessionStorage.getItem(ADMIN_KEY) && !(ME && ME.admin)) {
    app.innerHTML = `<h1 class="h-ic">${icon('key')} Správa kalendáře</h1>
    <p class="muted">Přihlas se účtem lektora, nebo zadej heslo pro správu.</p>
    <form class="card admin-login"><label>Heslo pro správu<input type="password" name="pw" autocomplete="current-password" required></label>
    <button class="btn primary">${icon('right')} Přihlásit</button><div class="form-msg" role="alert"></div></form>`;
    $('form').onsubmit = async e => {
      e.preventDefault(); sessionStorage.setItem(ADMIN_KEY, e.target.pw.value);
      const m = mondayOf(new Date());
      try { await api(`/api/admin/slots?from=${ymd(m)}&to=${ymd(m)}`, { headers: adminHeaders() }); pageAdmin(); }
      catch (err) { sessionStorage.removeItem(ADMIN_KEY); $('.form-msg').innerHTML = `<div class="feedback bad">${icon('x')} ${esc(err.message)}</div>`; }
    };
    return;
  }
  adminWeek = adminWeek || mondayOf(new Date());
  const mon = adminWeek, sun = addDays(mon, 6);
  app.innerHTML = `<h1 class="h-ic">${icon('key')} Správa kalendáře</h1>
  <p class="muted">Klikni na políčko a označ, kdy můžeš učit (zelená = volný termín). Dalším kliknutím termín zase zrušíš. Rezervované termíny jsou červené, kliknutím uvidíš, kdo si je zabral.</p>
  <div class="cal-nav"><button class="btn" id="prev" aria-label="Předchozí týden" title="Předchozí týden">${icon('left')}</button><b>${fmtDay(mon)} – ${fmtDay(sun)} ${sun.getFullYear()}</b><button class="btn" id="next" aria-label="Další týden" title="Další týden">${icon('right')}</button>
    <label class="dur">Délka lekce <select id="dur">${[30, 45, 60, 90].map(d => `<option ${d === adminDur ? 'selected' : ''}>${d}</option>`).join('')}</select> min</label>
    <button class="btn" id="copy">${icon('refresh')} Zkopírovat na další týden</button>${sessionStorage.getItem(ADMIN_KEY) ? '<button class="btn" id="logout">Odhlásit</button>' : ''}</div>
  <div id="grid"><p class="muted">Načítám…</p></div><div id="detail"></div><div id="list"></div><h2 class="h-ic">${icon('users')} Registrace na webu</h2><div id="admstats" class="card"><p class="muted">Načítám…</p></div>`;
  loadAdminStats($('#admstats'), adminHeaders());
  $('#prev').onclick = () => { adminWeek = addDays(mon, -7); pageAdmin(); };
  $('#next').onclick = () => { adminWeek = addDays(mon, 7); pageAdmin(); };
  $('#dur').onchange = e => { adminDur = Number(e.target.value); };
  if ($('#logout')) $('#logout').onclick = () => { sessionStorage.removeItem(ADMIN_KEY); pageAdmin(); };
  let data;
  try { data = await api(`/api/admin/slots?from=${ymd(mon)}&to=${ymd(sun)}`, { headers: adminHeaders() }); }
  catch (e) { if (e.status === 401 && sessionStorage.getItem(ADMIN_KEY)) { sessionStorage.removeItem(ADMIN_KEY); return pageAdmin(); } $('#grid').innerHTML = `<div class="feedback bad">${icon('x')} ${esc(e.message)}</div>`; return; }
  const byStart = Object.fromEntries(data.slots.map(s => [s.start, s])), now = nowLocal();
  $('#grid').innerHTML = demoNote() + `<div class="admin-grid"><div></div>${[0, 1, 2, 3, 4, 5, 6].map(i => `<div class="ag-h">${DAY_SHORT[i]} <b>${fmtDay(addDays(mon, i))}</b></div>`).join('')}
    ${HOURS.map(h => `<div class="ag-t">${pad(h)}:00</div>${[0, 1, 2, 3, 4, 5, 6].map(i => {
      const st = `${ymd(addDays(mon, i))}T${pad(h)}:00`, s = byStart[st], past = st < now;
      const cls = s ? (s.status === 'booked' ? 'booked' : 'free') : '';
      return `<button class="ag-c ${cls}" data-start="${st}" ${past && !s ? 'disabled' : ''} title="${s && s.status === 'booked' ? esc(s.name) : ''}">${s ? (s.status === 'booked' ? esc(s.name.split(' ')[0]) : `${s.duration}′`) : ''}</button>`;
    }).join('')}`).join('')}</div>`;
  const booked = data.slots.filter(s => s.status === 'booked');
  $('#list').innerHTML = `<h2>Rezervace v tomto týdnu (${booked.length})</h2>` + (booked.length ? `<table class="vtable"><tbody>${booked.map(s => `<tr><td><b>${esc(fmtStart(s.start))}</b></td><td>${esc(s.name)}<div class="ex"><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></div></td><td><span class="badge ${esc(s.level)}">${esc(s.level)}</span></td><td class="ex">${esc(s.note || '')}</td></tr>`).join('')}</tbody></table>` : '<p class="muted">Zatím žádné.</p>');
  $$('.ag-c').forEach(c => c.onclick = async () => {
    const s = byStart[c.dataset.start];
    if (s && s.status === 'booked') return showBooking(s);
    c.disabled = true;
    try {
      if (s) await api(`/api/admin/slots/${s.id}`, { method: 'DELETE', headers: adminHeaders() });
      else await api('/api/admin/slots', { method: 'POST', headers: adminHeaders(), body: JSON.stringify({ starts: [c.dataset.start], duration: adminDur }) });
      pageAdmin();
    } catch (e) { c.disabled = false; alert(e.message); }
  });
  $('#copy').onclick = async () => {
    const starts = data.slots.map(s => ymd(addDays(new Date(s.start), 7)) + s.start.slice(10));
    if (!starts.length) return;
    await api('/api/admin/slots', { method: 'POST', headers: adminHeaders(), body: JSON.stringify({ starts, duration: adminDur }) });
    adminWeek = addDays(mon, 7); pageAdmin();
  };
  function showBooking(s) {
    $('#detail').innerHTML = `<div class="card book-detail"><h3>${icon('users')} ${esc(fmtStart(s.start))}</h3>
      <p><b>${esc(s.name)}</b> · <a href="mailto:${esc(s.email)}">${esc(s.email)}</a> · úroveň ${esc(s.level)}</p>${s.note ? `<p class="muted">${esc(s.note)}</p>` : ''}
      <div class="btn-row"><a class="btn primary" href="mailto:${esc(s.email)}?subject=${encodeURIComponent('Doučování němčiny ' + fmtStart(s.start))}">${icon('mail')} Napsat e-mail</a>
      <button class="btn" id="rel">Zrušit rezervaci (termín bude zase volný)</button><button class="btn" id="del">${icon('trash')} Smazat termín</button></div></div>`;
    $('#detail').scrollIntoView({ behavior: 'smooth', block: 'center' });
    $('#rel').onclick = async () => { if (confirm('Opravdu zrušit tuto rezervaci?')) { await api(`/api/admin/slots/${s.id}/release`, { method: 'POST', headers: adminHeaders() }); pageAdmin(); } };
    $('#del').onclick = async () => { if (confirm('Opravdu smazat termín i s rezervací?')) { await api(`/api/admin/slots/${s.id}`, { method: 'DELETE', headers: adminHeaders() }); pageAdmin(); } };
  }
}

/* ---------- účty a synchronizace pokroku ---------- */
let ME = null, authReady = false, authOnline = false, authNetErr = false, googleOn = false, syncTimer = null;
/* Na živém webu (langfanatic.eu) se nikdy nehlásí „náhled“: výpadek spojení (typicky mobilní data) se jen zopakuje. */
const LIVE_SITE = /(^|\.)langfanatic\.eu$/i.test(location.hostname);
async function jfetch(path, opt = {}) {
  let r;
  const ctl = typeof AbortController === 'function' ? new AbortController() : null, tm = ctl && setTimeout(() => ctl.abort(), 15000);
  try { r = await fetch(path, { credentials: 'same-origin', ...(ctl ? { signal: ctl.signal } : {}), ...opt, headers: { 'content-type': 'application/json', ...(opt.headers || {}) } }); }
  catch { return { offline: true, net: true }; }
  finally { clearTimeout(tm); }
  if (!(r.headers.get('content-type') || '').includes('application/json')) return { offline: true, net: LIVE_SITE || r.status >= 500 };
  const data = await r.json();
  if (!r.ok) { const e = new Error(data.error || 'Něco se pokazilo.'); e.status = r.status; throw e; }
  return data;
}
function mergeProgress(a, b) {
  if (!b) return a;
  const out = Object.assign(defaults(), a);
  out.xp = Math.max(a.xp || 0, b.xp || 0);
  out.answered = Math.max(a.answered || 0, b.answered || 0);
  out.correct = Math.max(a.correct || 0, b.correct || 0);
  out.days = [...new Set([...(a.days || []), ...(b.days || [])])].sort().slice(-400);
  out.known = { ...(b.known || {}), ...(a.known || {}) };
  out.srs = { ...(b.srs || {}) };
  for (const [de, c] of Object.entries(a.srs || {})) { const o = out.srs[de]; if (!o || c[2] > o[2] || (c[2] === o[2] && c[1] >= o[1])) out.srs[de] = c; }
  if (!a.placed && b.placed) { out.placed = b.placed; out.level = b.level || out.level; }
  out.rw = Math.max(a.rw || 0, b.rw || 0);
  out.look = ((a.look && a.look.t) || 0) >= ((b.look && b.look.t) || 0) ? a.look || b.look : b.look;
  out.mist = { ...(b.mist || {}), ...(a.mist || {}) };
  out.mine = { ...(b.mine || {}) };
  for (const [de, w] of Object.entries(a.mine || {})) if (!out.mine[de] || w.t >= out.mine[de].t) out.mine[de] = w;
  out.games = { ...(b.games || {}) };
  for (const [id, v] of Object.entries(a.games || {})) out.games[id] = out.games[id] == null ? v : id === 'pexeso' ? Math.min(v, out.games[id]) : Math.max(v, out.games[id]);
  for (const k of ['grammar', 'vocab', 'situ']) {
    out[k] = { ...(b[k] || {}) };
    for (const [id, v] of Object.entries(a[k] || {})) out[k][id] = Math.max(v, out[k][id] ?? 0);
  }
  return out;
}
function pushProgress(now) {
  if (!ME) return;
  clearTimeout(syncTimer);
  const go = () => jfetch('/api/me/progress', { method: 'PUT', body: JSON.stringify({ progress: S }) }).catch(() => {});
  if (now) return go();
  syncTimer = setTimeout(go, 1500);
}
/* „Jsem tu“: přihlášený uživatel jednou za minutu (a při přechodu na jinou stránku) dá vědět, kde na webu je.
   Ukládá se jen poslední čas a sekce, kterou vidí lektor v adminu (Právě teď). Při skryté záložce se nic neposílá. */
let pingAt = 0, pingTimer = null;
function ping() {
  if (!ME || !authOnline || document.hidden) return;
  clearTimeout(pingTimer);
  pingTimer = setTimeout(() => {
    if (!ME || document.hidden) return;
    pingAt = Date.now();
    jfetch('/api/me/ping', { method: 'POST', body: JSON.stringify({ page: location.pathname }) }).catch(() => {});
  }, Math.max(1500, pingAt + 20000 - Date.now()));
}
setInterval(ping, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) ping(); });
function renderAccountBtn() {
  const b = $('.account-btn'); if (!b) return;
  if (ME) b.innerHTML = `<span class="ab-av ${lookFrame()}">${ME.avatar ? `<img src="${esc(ME.avatar)}" alt="Profilový obrázek" referrerpolicy="no-referrer">` : `<span class="av" aria-hidden="true">${esc(ME.name[0] || '?').toUpperCase()}</span>`}</span><span class="ab-t"><b>${esc(ME.name.split(' ')[0])}</b> <small>${S.level} · ${S.xp} XP</small></span>`;
  else b.innerHTML = `${icon('users')}<span class="ab-t"><b>Přihlásit</b></span>`;
  b.setAttribute('aria-label', ME ? `${ME.name.split(' ')[0]} ${S.level} · ${S.xp} XP, můj účet` : 'Přihlásit se');
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function initAuth() {
  try {
    let me, cfg;
    for (let i = 0; ; i++) {
      [me, cfg] = await Promise.all([
        jfetch('/api/auth/me').catch(e => (e.status >= 500 ? { offline: true, net: true } : Promise.reject(e))),
        jfetch('/api/auth/config').catch(() => ({ offline: true, net: true }))]);
      if (!me.net || i >= 3) break;
      await sleep([800, 2000, 4000][i]);
    }
    authNetErr = !!me.net;
    authOnline = LIVE_SITE || !me.offline;
    googleOn = cfg.offline ? LIVE_SITE : !!cfg.google;
    if (me.user) {
      ME = me.user;
      S = mergeProgress(S, me.progress); save(); pushProgress(true);
      let nx = null; try { nx = sessionStorage.getItem('lf_next'); sessionStorage.removeItem('lf_next'); } catch {}
      if (nx && nx.startsWith('/') && !nx.startsWith('/ucet') && /^\/ucet\/?$/.test(location.pathname)) history.replaceState(null, '', nx);
    }
  } catch { authOnline = LIVE_SITE; authNetErr = LIVE_SITE; }
  authReady = true; renderAccountBtn(); renderNavMenus(); ping(); rankParty();
  if (/^\/(ucet|kalendar|materialy|foto-prekladac|odmeny|slovicka\/moje|testy\/)/.test(location.pathname) || (ME && /^\/(hry|test-urovne|diskuze)\/?$/.test(location.pathname))) route();
}
/* Když se přihlášení nenačetlo kvůli spojení, zkus to znovu, jakmile je síť zpátky. */
let authRetrying = false;
async function retryAuth() {
  if (authRetrying || ME || !authNetErr) return;
  authRetrying = true;
  try { await initAuth(); } finally { authRetrying = false; }
}
addEventListener('online', retryAuth);
document.addEventListener('visibilitychange', () => { if (!document.hidden) retryAuth(); });
async function afterLogin(isNew) {
  const me = await jfetch('/api/auth/me');
  ME = me.user; S = mergeProgress(S, me.progress); save(); await pushProgress(true);
  renderAccountBtn(); renderLevelSwitch(); ping();
  let nx = null; try { nx = sessionStorage.getItem('lf_next'); sessionStorage.removeItem('lf_next'); } catch {}
  go(nx && nx.startsWith('/') && !nx.startsWith('/ucet') ? nx : isNew && !S.placed ? '/test-urovne?vitej=1' : '/ucet');
}

function pageAccount() {
  const q = new URLSearchParams(location.search);
  if (!authReady) { app.innerHTML = '<p class="muted">Načítám…</p>'; return; }
  if (ME) return pageProfile(q.get('vitej'));
  const errMsg = { google: 'Přihlášení přes Google se nepovedlo. Zkus to prosím znovu.', 'google-neni-nastaven': 'Přihlášení přes Google zatím není zapnuté. Použij prosím e-mail.' }[q.get('chyba')];
  const mode = q.get('rezim') === 'registrace' ? 'reg' : 'login';
  app.innerHTML = `<section class="auth-wrap">
    <div class="auth-side">
      <h1>${mode === 'reg' ? 'Vytvoř si účet' : 'Přihlas se'}</h1>
      <p class="muted">S účtem máš XP, sérii dní a pokrok v gramatice i slovíčkách uložené bezpečně a vidíš je na mobilu i na počítači. Uvidíš taky své rezervace doučování.</p>
      <ul class="auth-perks"><li>${icon('star')} XP a série dní na všech zařízeních</li><li>${icon('chart')} Přehled pokroku od A1 do B2</li><li>${icon('trophy')} Žebříček nejpilnějších studentů a <a href="/odmeny">odměny za XP</a></li><li>${icon('calendar')} Rychlejší rezervace doučování</li></ul>
    </div>
    <div class="card auth-card">
      ${!authOnline ? `<div class="cal-demo">${icon('eye')} Účty fungují jen na živém webu, v tomto náhledu se přihlásit nedá.</div>` : authNetErr ? `<div class="cal-demo">${icon('x')} Spojení se serverem je teď pomalé (asi slabý signál). Přihlásit se můžeš i tak, případně <a href="/ucet" class="auth-retry">načti stránku znovu</a>.</div>` : ''}
      ${errMsg ? `<div class="feedback bad">${icon('x')} ${esc(errMsg)}</div>` : ''}
      <div class="tabs auth-tabs"><button data-m="login" class="${mode === 'login' ? 'active' : ''}">Přihlášení</button><button data-m="reg" class="${mode === 'reg' ? 'active' : ''}">Registrace</button></div>
      <a class="btn google-btn ${authOnline && googleOn ? '' : 'disabled'}" href="/api/auth/google">
        <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>
        Pokračovat přes Google</a>
      <div class="or"><span>nebo e-mailem</span></div>
      <form class="auth-form" novalidate>
        ${mode === 'reg' ? '<label>Jméno<input name="name" autocomplete="name" maxlength="60" required></label>' : ''}
        <label>E-mail<input name="email" type="email" autocomplete="email" maxlength="120" required></label>
        <label>Heslo<input name="password" type="password" autocomplete="${mode === 'reg' ? 'new-password' : 'current-password'}" minlength="8" required>${mode === 'reg' ? '<small class="muted">Aspoň 8 znaků.</small>' : ''}</label>
        ${mode === 'reg' ? '<p class="muted small">Tvůj dosavadní pokrok z tohoto prohlížeče se k účtu přidá. Křestní jméno s iniciálou příjmení se zobrazí v žebříčku a jméno u tvých příspěvků v diskuzi.</p>' : ''}
        <p class="muted small">Vytvořením účtu (i přes Google) přijímáš <a href="/podminky">podmínky užívání</a>. Jak zacházíme s údaji, najdeš v <a href="/ochrana-soukromi">zásadách ochrany osobních údajů</a>. Účet si můžeš kdykoli smazat.</p>
        <button class="btn primary" type="submit" ${authOnline ? '' : 'disabled'}>${mode === 'reg' ? icon('check') + ' Vytvořit účet' : icon('right') + ' Přihlásit se'}</button>
        <div class="form-msg" role="alert"></div>
      </form>
    </div></section>`;
  const rt = $('.auth-retry'); if (rt) rt.onclick = e => { e.preventDefault(); retryAuth(); };
  $$('.auth-tabs button').forEach(b => b.onclick = () => { go('/ucet' + (b.dataset.m === 'reg' ? '?rezim=registrace' : '')); });
  if (!(authOnline && googleOn)) $('.google-btn').onclick = e => { e.preventDefault(); $('.form-msg').innerHTML = `<div class="feedback bad">${icon('x')} ${authOnline ? 'Přihlášení přes Google zatím není zapnuté. Použij prosím e-mail.' : 'V náhledu se přihlásit nedá.'}</div>`; };
  const f = $('.auth-form');
  f.onsubmit = async e => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(f)), msg = $('.form-msg', f), btn = $('button[type=submit]', f);
    btn.disabled = true; msg.innerHTML = '';
    try {
      const r = await jfetch(mode === 'reg' ? '/api/auth/register' : '/api/auth/login', { method: 'POST', body: JSON.stringify(mode === 'reg' ? { ...v, progress: S } : v) });
      if (r.offline) throw new Error(r.net ? 'Nepodařilo se spojit se serverem. Zkontroluj připojení a zkus to znovu.' : 'V náhledu se přihlásit nedá.');
      authNetErr = false;
      await afterLogin(mode === 'reg');
    } catch (err) { msg.innerHTML = `<div class="feedback bad">${icon('x')} ${esc(err.message)}</div>`; btn.disabled = false; }
  };
}
async function loadAdminStats(box, headers = {}) {
  if (!box) return;
  try {
    const d = await api('/api/admin/stats', { headers });
    const max = Math.max(1, ...d.days.map(x => x.n));
    const days = [...Array(14)].map((_, k) => { const dt = addDays(new Date(), k - 13), key = ymd(dt); return { key, dt, n: (d.days.find(x => x.d === key) || {}).n || 0 }; });
    box.innerHTML = `<div class="adm-online"></div><div class="st-grid">${[['users', d.total, 'registrovaných celkem', 'Všechny účty, které kdy na webu vznikly (e-mailem i přes Google).'], ['star', d.day, 'za posledních 24 h', 'Nové registrace za posledních 24 hodin, tedy od této chvíle včera. Hvězdička = čerstvé přírůstky.'], ['calendar', d.week, 'za 7 dní', 'Nové registrace za posledních 7 dní (včetně dneška).'], ['chart', d.month, 'za 30 dní', 'Nové registrace za posledních 30 dní (včetně dneška).']].map(([i, n, t, tip]) => `<div class="pstat" tabindex="0" data-tip="${tip}" aria-label="${n} ${t}. ${tip}">${icon(i)}<div><b>${n}</b><div class="muted">${t}</div></div></div>`).join('')}</div>
      <h3 class="st-h" data-tip="Každý sloupec je jeden den. Výška ukazuje, kolik lidí se ten den zaregistrovalo. Po najetí na sloupec uvidíš přesné číslo." tabindex="0">Registrace po dnech (posledních 14 dní)</h3><div class="st-bars" aria-label="Registrace za posledních 14 dní">${days.map(x => `<div class="st-bar" title="${x.dt.getDate()}. ${x.dt.getMonth() + 1}.: ${x.n}"><span style="height:${Math.max(x.n ? 8 : 2, x.n / max * 100)}%"></span><small>${x.dt.getDate()}.</small></div>`).join('')}</div>
      <p class="muted small"><span data-tip="Kolik účtů se přihlašuje přes Google, ne e-mailem a heslem." tabindex="0">Přes Google: ${d.google}</span> · <span data-tip="Účty, které už získaly aspoň nějaké XP, tedy si něco opravdu procvičily." tabindex="0">s nějakým XP (opravdu se učí): ${d.active}</span></p>
      ${d.last.length ? `<h3>Poslední registrace</h3><ul class="st-last">${d.last.map(u => `<li><b>${esc(u.name)}</b><span class="muted">${esc(new Date(u.created_at.replace(' ', 'T') + 'Z').toLocaleString('cs-CZ', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }))}${u.google ? ' · Google' : ''}</span></li>`).join('')}</ul>` : ''}<div class="adm-visits"></div>`;
    loadVisitMap(box.querySelector('.adm-visits'), headers);
    loadOnline(box.querySelector('.adm-online'), headers);
  } catch (e) { box.innerHTML = `<p class="muted">Statistiky se nepodařilo načíst. ${esc(e.message || '')}</p>`; }
}
/* Admin: kdo je právě na webu a kdo se zrovna učí. Obnovuje se samo každých 30 s, dokud je panel vidět. */
const SECTION_CZ = { '': 'Hlavní stránka', gramatika: 'Gramatika', slovicka: 'Slovíčka', cviceni: 'Cvičení', testy: 'Testy', materialy: 'Materiály', nemcina: 'Články', hledat: 'Hledání', hry: 'Hry', 'test-urovne': 'Test úrovně', situace: 'Situace', kalendar: 'Kalendář', ucet: 'Účet', slovesa: 'Slovesa', pokrok: 'Pokrok', odmeny: 'Odměny', plan: 'Plán', 'o-projektu': 'O projektu', diskuze: 'Diskuze', zemepis: 'Zeměpis', nemecko: 'Život v Německu', 'foto-prekladac': 'Vyfoť a přelož' };
const sectionCz = p => { const [a = '', b] = String(p || '').split('/'); return (SECTION_CZ[a] || a) + (b ? ' · ' + b.replace(/-/g, ' ') : ''); };
const sqlAgo = t => t ? agoCz(t.replace(' ', 'T') + 'Z') : '';
async function loadOnline(box, headers = {}) {
  if (!box) return;
  clearTimeout(loadOnline.t);
  try {
    const d = await api('/api/admin/online', { headers });
    const learning = d.users.filter(u => u.learning), online = d.users.filter(u => u.seen && (Date.now() - new Date(u.seen.replace(' ', 'T') + 'Z')) / 6e4 <= d.onlineMin);
    box.innerHTML = `<h3 class="st-h" tabindex="0" data-tip="Přihlášení lidé, kteří mají web otevřený a byli aktivní za poslední ${d.onlineMin} minuty. „Učí se“ = za posledních ${d.learnMin} minut získali XP (řeší cvičení, testy nebo hry). Obnovuje se samo každých 30 sekund.">${icon('users')} Právě teď</h3>
      <div class="st-grid on-grid">${[['users', online.length, 'online teď', 'Přihlášení a s otevřeným webem (aktivní za poslední ' + d.onlineMin + ' min).'], ['star', learning.length, 'se zrovna učí', 'Za posledních ' + d.learnMin + ' minut získali XP.'], ['calendar', d.day, 'aktivních za 24 h', 'Přihlášení lidé, kteří byli na webu za posledních 24 hodin.']].map(([i, n, t, tip]) => `<div class="pstat" tabindex="0" data-tip="${tip}">${icon(i)}<div><b>${n}</b><div class="muted">${t}</div></div></div>`).join('')}</div>
      ${d.users.length ? `<ul class="on-list">${d.users.map(u => `<li>${forumAv(u)}<span class="on-who"><b>${esc(u.name)}</b><span class="muted small">${esc(u.page != null ? sectionCz(u.page) : '')}${u.seen ? ' · ' + esc(sqlAgo(u.seen)) : ''}</span></span>${u.learning ? `<span class="on-tag learn" title="Naposledy získal(a) XP ${esc(sqlAgo(u.learn))}">Učí se</span>` : '<span class="on-tag">Online</span>'}<span class="muted small">${u.xp} XP</span></li>`).join('')}</ul>`
        : '<p class="muted">Zrovna tu nikdo přihlášený není.</p>'}
      <p class="muted small">Vidí se jen přihlášení. Nepřihlášené návštěvníky najdeš anonymně v mapě níže.</p>`;
  } catch (e) { box.innerHTML = `<p class="muted">Přehled „Právě teď“ se nepodařilo načíst. ${esc(e.message || '')}</p>`; }
  loadOnline.t = setTimeout(() => { if (box.isConnected) { if (document.hidden) loadOnline.t = setTimeout(() => box.isConnected && loadOnline(box, headers), 30000); else loadOnline(box, headers); } }, 30000);
}
async function loadAdminBookings() {
  const box = $('#admbook'); if (!box) return;
  const from = new Date(), to = addDays(from, 180);
  try {
    const d = await jfetch(`/api/admin/slots?from=${ymd(from)}&to=${ymd(to)}`);
    const now = nowLocal(), list = (d.slots || []).filter(x => x.status === 'booked' && x.start > now);
    box.innerHTML = (list.length ? `<ul class="mybook adm">${list.map(x => `<li>
      <b>${esc(fmtStart(x.start))} – ${endTime(x.start, x.duration)}</b>
      <span>${esc(x.name)} · <a href="mailto:${esc(x.email)}">${esc(x.email)}</a> · <span class="badge ${esc(x.level)}">${esc(x.level)}</span></span>
      ${x.note ? `<span class="muted">${esc(x.note)}</span>` : ''}
      <span class="adm-act"><button class="btn small" data-rel="${x.id}">${icon('x')} Zrušit rezervaci</button></span></li>`).join('')}</ul>`
      : '<p class="muted">Zatím si nikdo nic nezarezervoval.</p>')
      + `<a class="btn" href="/kalendar/sprava">${icon('calendar')} Otevřít správu kalendáře</a>`;
    $$('[data-rel]', box).forEach(b => b.onclick = async () => {
      if (!confirm('Opravdu zrušit tuto rezervaci? Termín bude zase volný.')) return;
      b.disabled = true;
      await jfetch(`/api/admin/slots/${b.dataset.rel}`, { method: 'DELETE' }).catch(() => {});
      loadAdminBookings();
    });
  } catch (e) { box.innerHTML = `<p class="muted">Rezervace se nepodařilo načíst. ${esc(e.message || '')}</p>`; }
}
async function pageProfile(welcome) {
  const knownN = Object.keys(S.known).length;
  app.innerHTML = `${welcome ? `<div class="feedback ok">${icon('check')} Vítej, ${esc(ME.name.split(' ')[0])}! Jsi přihlášený a tvůj pokrok se teď ukládá k účtu.</div>` : ''}
  <section class="profile-head card">
    <span id="pf-look">${rwAvatar()}</span>
    <div><h1>${esc(ME.name)}</h1><p class="muted">${esc(ME.email)} · ${ME.google ? 'přihlášení přes Google' : 'přihlášení e-mailem'}</p></div>
    <button class="btn" id="logout">${icon('left')} Odhlásit se</button>
  </section>
  ${ME.admin ? `<section class="adm-bk"><h2 class="h-ic">${icon('users')} Registrace na webu</h2><div id="admstats" class="card"><p class="muted">Načítám…</p></div></section>` : ''}
  ${ME.admin ? `<section class="adm-bk"><h2 class="h-ic">${icon('key')} Rezervace studentů</h2><div id="admbook" class="card"><p class="muted">Načítám…</p></div></section>` : ''}
  <div class="stats" style="margin:18px 0">${[['star', S.xp, 'XP'], ['flame', streak(), 'dní v řadě'], ['bookmark', knownN, 'naučených slovíček'], ['target', (S.answered ? Math.round(S.correct / S.answered * 100) : 0) + ' %', 'úspěšnost']].map(([i, b, s]) => `<div class="card pstat">${icon(i)}<div><b>${b}</b><div class="muted">${s}</div></div></div>`).join('')}</div>
  ${rankCard()}
  <section class="my-level card"><div><h2 class="h-ic">${icon('target')} Moje úroveň: ${S.level}</h2><p class="muted">${S.placed && S.placed.scores ? 'Podle rozřazovacího testu' : S.placed ? 'Nastaveno ručně' : 'Ještě jsi nedělal(a) rozřazovací test.'}. Podle úrovně ti web vybírá látku, slovíčka a hry.</p></div>
    ${levelChooser()}<a class="btn ${S.placed && S.placed.scores ? '' : 'primary'}" href="/test-urovne">${icon('target')} ${S.placed && S.placed.scores ? 'Udělat test znovu' : 'Udělat rozřazovací test'}</a></section>
  <h2>Pokrok podle úrovní</h2>
  <div class="levels">${LEVELS.map(l => `<a class="card level-card" href="/pokrok"><span class="badge ${l}">${l}</span> <b>${LEVEL_INFO[l].name}</b><div class="muted" style="font-size:.85rem;margin-top:6px">${levelProgress(l)} % splněno</div><div class="progress"><div style="width:${levelProgress(l)}%"></div></div></a>`).join('')}</div>
  <div class="profile-cols">
    <section><h2 class="h-ic">${icon('calendar')} Moje doučování</h2><div id="mybook" class="card"><p class="muted">Načítám…</p></div></section>
    <section><h2 class="h-ic">${icon('trophy')} Žebříček</h2><div id="board" class="card"><p class="muted">Načítám…</p></div></section>
  </div>
  <section class="card my-data"><h2 class="h-ic">${icon('key')} Moje údaje</h2>
    <p class="muted">Co o tobě ukládáme a proč, najdeš v <a href="/ochrana-soukromi">zásadách ochrany osobních údajů</a>. Údaje si můžeš kdykoli stáhnout nebo účet smazat.</p>
    <div class="btn-row"><a class="btn" href="/api/me/export" download>${icon('download')} Stáhnout moje údaje</a><button class="btn" id="delacc">${icon('trash')} Smazat účet</button></div></section>`;
  bindLevelChooser(app, () => pageProfile());
  $('#delacc').onclick = async () => {
    if (!confirm('Opravdu smazat účet? Smaže se tvůj profil, uložený pokrok, příspěvky v diskuzi i místo v žebříčku. Nejde to vrátit.')) return;
    let r; try { r = await jfetch('/api/me', { method: 'DELETE' }); } catch (e) { r = { error: e.message }; }
    if (!r || !r.ok) { alert('Účet se nepodařilo smazat. ' + ((r && r.error) || 'Zkus to prosím znovu.')); return; }
    ME = null; S = defaults(); save(); renderAccountBtn(); renderLevelSwitch(); go('/ucet');
  };
  $('#logout').onclick = async () => {
    await jfetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    ME = null; S = defaults(); save(); renderAccountBtn(); renderLevelSwitch(); go('/ucet');
  };
  try {
    if (ME.admin) loadAdminStats($('#admstats')); loadAdminBookings();
    const [bk, lb] = await Promise.all([jfetch('/api/me/bookings'), jfetch('/api/leaderboard')]);
    const now = nowLocal(), up = (bk.bookings || []).filter(b => b.start > now), past = (bk.bookings || []).filter(b => b.start <= now);
    $('#mybook').innerHTML = (up.length ? `<ul class="mybook">${up.map(b => `<li><b>${esc(fmtStart(b.start))}</b><span class="muted">${b.duration} min${b.note ? ' · ' + esc(b.note) : ''}</span></li>`).join('')}</ul>` : '<p class="muted">Nemáš žádný nadcházející termín.</p>')
      + (past.length ? `<p class="muted small">Proběhlo: ${past.length}</p>` : '') + `<a class="btn primary" href="/kalendar">${icon('calendar')} Rezervovat termín</a>`;
    $('#board').innerHTML = lb.top && lb.top.length ? `<ol class="board">${lb.top.map((r, i) => `<li class="${r.me ? 'me' : ''}"><span class="pos">${i + 1}</span>${boardName(r.name, r.xp)}<b>${r.xp} XP</b></li>`).join('')}</ol>` : '<p class="muted">Zatím tu nikdo není. Buď první!</p>';
  } catch { $('#mybook').innerHTML = '<p class="muted">Nepodařilo se načíst.</p>'; }
}

/* ---------- odměny za XP ----------
   Hodnosti a obrázky jsou v js/data/odmeny.js. S.rw = poslední oslavená hodnost,
   S.look = { f: rámeček, h: klobouk, t: kdy byl vybrán } (platí jen to, co už je odemčené). */
const RW = window.LF.rewards, RANKS = RW.RANKS;
const nf = n => Number(n || 0).toLocaleString('cs-CZ');
const rwHas = (kind, id) => !!id && RANKS.some(r => r[kind] === id && S.xp >= r.xp);
const lookFrame = () => S.look && rwHas('frame', S.look.f) ? 'rwf-' + S.look.f : '';
const lookHat = () => S.look && rwHas('hat', S.look.h) ? RW.HATS[S.look.h][1] : '';
const boardName = (name, xp) => {
  if (xp == null) return `<span>${esc(name)}</span>`;
  const r = RANKS[RW.rankOf(xp)];
  return `<span class="rw-mini" title="${esc(r.de)} (${esc(r.cz)})">${r.medal}</span><span class="${RANKS.some(x => x.gold && xp >= x.xp) ? 'rw-gold' : ''}">${esc(name)}</span>`;
};
function rwAvatar(frame = lookFrame(), hat = lookHat()) {
  const n = ME ? ME.name : 'Ty';
  return `<span class="rw-av ${frame}">${ME && ME.avatar ? `<img class="pf-av" src="${esc(ME.avatar)}" alt="Profilový obrázek" referrerpolicy="no-referrer">` : `<span class="pf-av">${esc((n[0] || '?').toUpperCase())}</span>`}${hat}</span>`;
}
function rankCard(big) {
  const i = RW.rankOf(S.xp), r = RANKS[i], q = RANKS[i + 1];
  return `<section class="card rw-now ${big ? 'big' : ''}">${r.medal}<div><p class="muted">Tvoje hodnost</p><h2>${esc(r.de)}</h2><p class="muted">${esc(r.cz)} · ${nf(S.xp)} XP</p>
    <div class="progress"><div style="width:${q ? (S.xp - r.xp) / (q.xp - r.xp) * 100 : 100}%"></div></div>
    <p>${q ? `Do hodnosti <b>${esc(q.de)}</b> chybí ${nf(q.xp - S.xp)} XP. Odměna: ${esc(q.reward.charAt(0).toLowerCase() + q.reward.slice(1))}.` : 'Máš nejvyšší hodnost a všechny odměny.'}</p>
    ${big ? '' : `<a class="btn" href="/odmeny">${icon('trophy')} Všechny odměny</a>`}</div></section>`;
}
function rwPreview(r) {
  if (r.file) return `<div class="rw-file">${r.hat ? rwAvatar('', RW.HATS[r.hat][1]) : ''}<button class="btn small" data-file="${r.file}" ${S.xp >= r.xp ? '' : 'disabled'}>${icon('download')} Stáhnout</button></div>`;
  if (r.frame) return rwAvatar('rwf-' + r.frame, '');
  if (r.hat) return rwAvatar('', RW.HATS[r.hat][1]);
  return `<span class="rw-mini">${r.medal}</span>`;
}
function pageRewards() {
  const i = RW.rankOf(S.xp);
  const pick = (kind, names, none, cur) => {
    const got = RANKS.filter(r => r[kind] && S.xp >= r.xp);
    return got.length ? `<div class="btn-row">${[['', none], ...got.map(r => [r[kind], names(r[kind])])].map(([id, t]) => `<button class="btn small ${cur === id ? 'on' : ''}" data-k="${kind}" data-id="${id}" aria-pressed="${cur === id}">${esc(t)}</button>`).join('')}</div>` : '';
  };
  const f = lookFrame() ? S.look.f : '', ht = lookHat() ? S.look.h : '';
  const picks = pick('hat', id => RW.HATS[id][0], 'Bez klobouku', ht) + pick('frame', id => RW.FRAMES[id], 'Bez rámečku', f);
  app.innerHTML = `<h1>Odměny za XP</h1>
  <p class="muted">Každý začíná jako turista a za XP postupuje výš. Jedno cvičení s 10 správnými odpověďmi je 100 XP. XP se neutrácí, takže o nic nepřijdeš.</p>
  ${rankCard(true)}
  <section class="card rw-look"><h2>Tvoje profilovka</h2><div class="rw-look-in">${rwAvatar()}<div>${picks || '<p class="muted">První klobouk získáš za 400 XP a první rámeček za 750 XP.</p>'}${ME ? '' : '<p class="muted small">Profilovku uvidíš ve svém účtu. <a href="/ucet" data-next>Přihlas se</a> a odměny ti zůstanou na všech zařízeních.</p>'}</div></div></section>
  <h2>${RANKS.length} hodností a co za ně je</h2>
  <ol class="rw-list card">${RANKS.map((r, k) => `<li class="${k === i ? 'me' : k > i ? 'locked' : ''}"><span class="rw-medal">${r.medal}</span>
    <div><h3>${esc(r.de)}</h3><p class="muted">${esc(r.cz)}</p><p><b>${nf(r.xp)} XP</b> <span class="muted small">${k === i ? '· tady jsi teď' : k < i ? '· získáno' : '· zatím zamčeno'}</span></p></div>
    <div><b>${esc(r.reward)}</b><p class="muted">${esc(r.note)}</p></div><div class="rw-pv">${rwPreview(r)}</div></li>`).join('')}</ol>`;
  $$('[data-k]').forEach(b => b.onclick = () => {
    S.look = { f, h: ht, [b.dataset.k === 'hat' ? 'h' : 'f']: b.dataset.id, t: Date.now() };
    save(); const y = scrollY, sel = `[data-k="${b.dataset.k}"][data-id="${b.dataset.id}"]`; pageRewards(); scrollTo({ top: y, behavior: 'instant' }); $(sel).focus({ preventScroll: true });
  });
  $$('[data-file]').forEach(b => b.onclick = async () => {
    const r = RANKS.find(x => x.file === b.dataset.file);
    if (r.file === 'diplom') return diplomaDialog(r);
    b.disabled = true; try { await rwDownload(r); } catch { alert('Obrázek se nepodařilo vytvořit. Zkus to prosím znovu.'); } b.disabled = false;
  });
}
/* Okno přes celou stránku (nová hodnost, jméno na diplom). */
function rwDialog(html) {
  const d = h(`<dialog class="rw-dialog">${html}</dialog>`);
  d.addEventListener('close', () => d.remove());
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close], a')) d.close(); });
  document.body.append(d); d.showModal(); return d;
}
/* Nová hodnost se oslaví až po cvičení nebo při přechodu na jinou stránku, aby nerušila uprostřed otázky nebo hry. */
function rankParty(delay = 400) {
  if (!authReady || RW.rankOf(S.xp) <= (S.rw || 0)) return;
  setTimeout(() => {
    const i = RW.rankOf(S.xp), r = RANKS[i];
    if (i <= (S.rw || 0) || $('.rw-dialog') || $('#gate')) return;
    const got = RANKS.slice((S.rw || 0) + 1, i + 1).map(x => x.reward);
    S.rw = i; save();
    rwDialog(`${r.medal}<p class="muted">Nová hodnost</p><h2>${esc(r.de)}</h2><p>${esc(r.cz)} · ${nf(S.xp)} XP</p>
      <p>Odemyká se:<br><b>${got.map(esc).join('<br>')}</b></p>
      <div class="btn-row"><button class="btn primary" data-close>Pokračovat</button><a class="btn" href="/odmeny">${icon('trophy')} Moje odměny</a></div>`);
    document.dispatchEvent(new CustomEvent('lf:party'));
  }, delay);
}
document.addEventListener('lf:finish', () => rankParty(1500));
function diplomaDialog(r) {
  const d = rwDialog(`${r.medal}<h2>Diplom</h2><form><label>Jméno na diplom<input name="n" maxlength="40" required autocomplete="name" value="${esc(ME ? ME.name : '')}"></label>
    <div class="btn-row"><button class="btn primary" type="submit">${icon('download')} Stáhnout</button><button class="btn" type="button" data-close>Zavřít</button></div><p class="muted small" role="status"></p></form>`);
  $('form', d).onsubmit = async e => {
    e.preventDefault(); const n = e.target.n.value.trim(); if (!n) return;
    try { await rwDownload(r, n); d.close(); } catch { $('[role=status]', d).textContent = 'Diplom se nepodařilo vytvořit. Zkus to prosím znovu.'; }
  };
}
/* Tapety a diplom se kreslí přímo v prohlížeči, nic se nikam neposílá. */
async function rwDownload(r, name) {
  const svgImg = async svg => { const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" ')); await im.decode(); return im; };
  await Promise.all([document.fonts.load('800 80px Outfit', 'Příliš'), document.fonts.load('500 40px Figtree', 'Příliš')]);
  const medal = await svgImg(r.medal), dip = r.file === 'diplom';
  const c = document.createElement('canvas'), W = c.width = dip ? 2480 : 1170, H = c.height = dip ? 1754 : 2532, g = c.getContext('2d');
  const text = (t, y, size, color, font = 'Outfit', w = 800) => { do { g.font = `${w} ${size}px ${font}, sans-serif`; size -= 4; } while (g.measureText(t).width > W * .8 && size > 20); g.fillStyle = color; g.textAlign = 'center'; g.fillText(t, W / 2, y); };
  if (dip) {
    g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#E5383B'; g.lineWidth = 14; g.strokeRect(70, 70, W - 140, H - 140); g.lineWidth = 4; g.strokeRect(100, 100, W - 200, H - 200);
    g.drawImage(medal, W / 2 - 190, 170, 380, 380);
    text('Diplom', 740, 170, '#15171C'); text('Tento diplom získává', 860, 54, '#5B616D', 'Figtree', 500);
    text(name, 1030, 140, '#C42B2E');
    text('za 100 000 XP nasbíraných při učení němčiny', 1160, 54, '#15171C', 'Figtree', 500);
    text('a za nejvyšší hodnost LangFanatic.', 1235, 54, '#15171C', 'Figtree', 500);
    text('Herzlichen Glückwunsch!', 1390, 72, '#15171C');
    text(`${new Date().toLocaleDateString('cs-CZ')} · langfanatic.eu`, 1550, 44, '#5B616D', 'Figtree', 500);
  } else {
    const ball = r.file === 'tapeta-fotbal';
    g.fillStyle = ball ? '#2C7A35' : '#E5383B'; g.fillRect(0, 0, W, H);
    g.fillStyle = ball ? '#1F5C27' : '#C42B2E'; g.beginPath(); g.moveTo(0, 1750); g.quadraticCurveTo(W / 2, 1500, W, 1750); g.lineTo(W, H); g.lineTo(0, H); g.fill();
    g.drawImage(medal, W / 2 - 370, 850, 740, 740);
    text(ball ? 'Tor! Tor! Tor!' : 'pünktlich', 1850, 130, '#fff');
    text(ball ? 'das Tor = gól i brána' : 'dochvilný, přesně na čas', 1945, 56, '#fff', 'Figtree', 500);
    text('langfanatic.eu', 2200, 44, '#fff', 'Figtree', 600);
  }
  const blob = await new Promise((ok, bad) => c.toBlob(b => b ? ok(b) : bad(new Error('toBlob')), 'image/png'));
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `langfanatic-${r.file}.png`; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}

/* ---------- rolovací nabídky v menu ---------- */
function renderNavMenus() {
  const lvl = S.level;
  const col = (items, href) => items.map(t => `<a href="${href(t)}">${t.icon ? icon(t.icon) : ''}<span>${esc(t.title)}</span></a>`).join('');
  const menus = {
    gramatika: { title: `Gramatika ${lvl}`, all: ['/gramatika', 'Všechna témata'], body: col(GRAMMAR.filter(t => t.level === lvl).map(t => ({ ...t, icon: 'book' })), t => '/gramatika/' + t.id) },
    slovicka: { title: `Slovíčka ${lvl}`, all: ['/slovicka', 'Všechna témata a hledání'], body: `<a href="/foto-prekladac">${icon('camera')}<span>Vyfoť a přelož</span></a><a href="/slovicka/moje">${icon('bookmark')}<span>Moje slovíčka</span></a>` + col(VOCAB.filter(t => t.level === lvl), t => '/slovicka/' + t.id) },
    situace: { title: `Situace ${lvl}`, all: ['/situace', 'Všechny situace'], body: col(SITU.filter(t => t.level === lvl), t => '/situace/' + t.id) },
    cviceni: { title: 'Procvičování', all: ['/cviceni', 'Všechny trenažéry'], body: col([
      { id: 'test', icon: 'clipboard', title: `Souhrnný test ${lvl}` }, { id: 'clen', icon: 'tag', title: 'der / die / das' },
      { id: 'casovani', icon: 'pen', title: 'Časování sloves' }, { id: 'preterita', icon: 'clock', title: 'Préteritum a perfektum' },
      { id: 'slovicka', icon: 'shuffle', title: 'Mix slovíček' }, { id: 'chyby', icon: 'dice', title: 'Náhodná gramatika' }], t => '/cviceni/' + t.id)
      + `<a href="/slovesa">${icon('table')}<span>Tabulka sloves</span></a>` },
    testy: { title: 'Didaktické testy', all: ['/testy', 'Všechny testy'], body: col((window.LF.tests || []).filter(t => t.level === lvl).map(t => ({ ...t, icon: 'clipboard', title: t.level + ': ' + t.title })), t => '/testy/' + t.id)
      + `<a href="/materialy">${icon('download')}<span>Pracovní listy a učebnice</span></a>` },
    hry: { title: 'Hry', all: ['/hry', 'Všechny hry'], body: col(GAMES, g => '/hry/' + g.id) },
    zemepis: { title: 'Zeměpis a reálie', all: ['/zemepis', 'Přehled'], body: window.GEO.countries.map(c => `<a href="/zemepis/${c.id}">${flag(c.flag)}<span>${esc(c.cz)}</span></a>`).join('')
      + col(GEO_TOPICS, t => '/zemepis/t/' + t.id) + `<a href="/zemepis/kviz">${icon('quiz')}<span>Zeměpisný kvíz</span></a>`
      + `<a href="/nemecko">${icon('sparkle')}<span>Život v Německu</span></a><a href="/nemecko/kviz">${icon('trophy')}<span>Přežil(a) bys v Německu?</span></a>` },
    kalendar: { title: 'Doučování 1 na 1', all: ['/kalendar', 'Otevřít kalendář'], body:
      `<a href="/kalendar">${icon('calendar')}<span>Rezervovat termín</span></a><a href="/ucet">${icon('users')}<span>Moje rezervace</span></a>`
      + (ME && ME.admin ? `<a href="/kalendar/sprava">${icon('key')}<span>Spravovat termíny</span></a>` : '') }
  };
  $$('.nav > .nav-item, .nav > a').forEach(el => {
    const a = el.matches('a') ? el : $('a', el), key = a.dataset.nav, m = menus[key];
    if (!m) return;
    let item = el.matches('.nav-item') ? el : null;
    if (!item) { item = h('<div class="nav-item"></div>'); a.replaceWith(item); item.append(a); a.classList.add('nav-link'); }
    $('.drop', item)?.remove();
    const n = (m.body.match(/<a /g) || []).length;
    item.append(h(`<div class="drop ${n > 8 ? 'wide' : ''}"><div class="drop-in"><div class="drop-head"><b>${m.title}</b><a href="${m.all[0]}">${m.all[1]} ${icon('right')}</a></div><div class="drop-grid">${m.body}</div></div></div>`));
  });
}
document.addEventListener('click', e => { const a = e.target.closest('.nav-item a'); if (a) { a.blur(); const it = a.closest('.nav-item'); it.classList.add('closed'); setTimeout(() => it.classList.remove('closed'), 400); } });

/* ---------- zeměpis a reálie ---------- */
const FLAGS = {
  de: '<rect width="30" height="6.67" fill="#000"/><rect y="6.67" width="30" height="6.67" fill="#DD0000"/><rect y="13.33" width="30" height="6.67" fill="#FFCE00"/>',
  at: '<rect width="30" height="20" fill="#C8102E"/><rect y="6.67" width="30" height="6.67" fill="#fff"/>',
  ch: '<rect width="30" height="20" fill="#D52B1E"/><rect x="13" y="4" width="4" height="12" fill="#fff"/><rect x="9" y="8" width="12" height="4" fill="#fff"/>',
  li: '<rect width="30" height="10" fill="#002B7F"/><rect y="10" width="30" height="10" fill="#CE1126"/><path d="M6 3.5h4l-.6 2.5H6.6z" fill="#FFD83D"/>',
  lu: '<rect width="30" height="6.67" fill="#EA141D"/><rect y="6.67" width="30" height="6.67" fill="#fff"/><rect y="13.33" width="30" height="6.67" fill="#00A3E0"/>'
};
const flag = (f, cls = '') => `<svg class="flag ${cls}" viewBox="0 0 30 20" aria-hidden="true">${FLAGS[f]}</svg>`;
const GEO_TOPICS = window.GEO_TOPICS;
const deCell = t => `${speakBtn(t)} <span class="de">${esc(t)}</span>`;
/* Interaktivní mapa (vlastní SVG z Natural Earth): země, sousedé, řeky, jezera, města. Data se načtou až na stránce zeměpisu. */
const RIVER_ART = { Rhein: 'der', Main: 'der', Inn: 'der', Tessin: 'der' };
let geoMapsReady;
function loadGeoMaps() {
  if (window.GEO_MAPS) return Promise.resolve();
  return geoMapsReady = geoMapsReady || new Promise((ok, bad) => {
    const sc = document.createElement('script'); sc.src = '/js/data/geo-maps.js?v=' + (document.querySelector('script[src*="app.js?v="]')?.src.split('v=')[1] || '1');
    sc.onload = ok; sc.onerror = bad; document.head.appendChild(sc);
  });
}
function geoMap(key, title) {
  return `<figure class="gmap" data-map="${key}" aria-label="${esc(title)}"><div class="gmap-stage"><button class="gmap-back" data-reset hidden>${icon('refresh')} Celá mapa</button><div class="gmap-load muted">${icon('globe')} Načítám mapu…</div></div>
    <div class="gmap-bar"><div class="gmap-chips">
      <button class="gm-chip on" data-layer="cities">${icon('building')} Města</button>
      <button class="gm-chip on" data-layer="rivers">${icon('leaf')} Řeky a jezera</button>
      <button class="gm-chip on" data-layer="labels">${icon('tag')} Sousedé</button>${['nemecko', 'rakousko', 'svycarsko', 'overview'].includes(key) ? `<button class="gm-chip on" data-layer="regions">${icon('layers2')} ${key === 'svycarsko' ? 'Kantony' : 'Spolkové země'}</button>` : ''}</div>
      <span class="muted small">${key === 'overview' ? 'Klikni na zemi, pak na město nebo spolkovou zemi.' : 'Klikni na město nebo spolkovou zemi a mapa se přiblíží.'}</span></div>
    <div class="gmap-card" hidden></div></figure>`;
}
/* Fotky měst a spolkových zemí z Wikimedia Commons (jen volné licence, s autorem). Data: public/js/data/geo-foto.js,
   obrázky jdou přes /api/foto/ na našem serveru, takže návštěvník nekontaktuje Wikimedii. */
let geoFotoReady;
function loadGeoFoto() {
  if (window.GEO_FOTO) return Promise.resolve();
  return geoFotoReady = geoFotoReady || new Promise((ok, bad) => {
    const sc = document.createElement('script'); sc.src = '/js/data/geo-foto.js?v=' + (document.querySelector('script[src*="app.js?v="]')?.src.split('v=')[1] || '1');
    sc.onload = ok; sc.onerror = () => { geoFotoReady = null; bad(); }; document.head.appendChild(sc);
  });
}
const fotoSrc = (p, w) => { const [a, b, f] = p.split('/'), e = encodeURIComponent(f); return `/api/foto/${a}/${b}/${e}/${w}px-${e}`; };
const LIC_URL = l => { const m = l.match(/^CC (BY(?:-SA)?) (\d\.\d)(?: ([a-z]{2}))?$/i); if (m) return `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/${m[3] ? m[3].toLowerCase() + '/' : ''}`; if (/^CC0/i.test(l)) return 'https://creativecommons.org/publicdomain/zero/1.0/'; return ''; };
const fotoPage = p => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.split('/')[2]);
function fotosFor(kind, name) {
  const F = window.GEO_FOTO; if (!F) return [];
  return (kind === 'r' ? F.r[name] || F.c[name] : F.c[name]) || [];
}
function fotoGrid(kind, name, title) {
  const list = fotosFor(kind, name); if (!list.length) return '';
  return `<div class="gm-fotos" data-fk="${kind}" data-fn="${esc(name)}" data-ft="${esc(title)}"><b>${icon('image')} Fotky</b>
    <div class="gm-fgrid">${list.map(([p, cap, who], i) => `<button class="gm-fthumb" data-foto="${i}" title="${esc(cap)} · foto: ${esc(who)}"><img src="${fotoSrc(p, 330)}" alt="${esc(title)}: ${esc(cap)}" loading="lazy" decoding="async"></button>`).join('')}</div>
    <div class="gm-fsrc muted">Klikni na fotku pro zvětšení. Zdroj: Wikimedia Commons, autoři a licence u každé fotky.</div></div>`;
}
function openFotoBox(kind, name, title, start) {
  const list = fotosFor(kind, name); if (!list.length) return;
  let i = start, back = document.activeElement;
  const box = h(`<div class="fbox" role="dialog" aria-modal="true" aria-label="Fotky: ${esc(title)}"><figure class="fbox-in">
      <button class="fbox-x" aria-label="Zavřít">${icon('x')}</button>
      <div class="fbox-img"><button class="fbox-nav prev" aria-label="Předchozí fotka">${icon('left')}</button><img alt=""><button class="fbox-nav next" aria-label="Další fotka">${icon('right')}</button></div>
      <figcaption><div class="fbox-cap"></div><div class="fbox-credit muted small"></div></figcaption></figure></div>`);
  const show = () => {
    const [p, cap, who, lic] = list[i], lu = LIC_URL(lic);
    const img = box.querySelector('.fbox-img img');
    img.src = fotoSrc(p, 960); img.srcset = `${fotoSrc(p, 960)} 960w, ${fotoSrc(p, 1280)} 1280w`; img.sizes = 'min(1100px, 94vw)'; img.alt = `${title}: ${cap}`;
    box.querySelector('.fbox-cap').innerHTML = `<b>${esc(title)}</b> · ${esc(cap)} <span class="muted">(${i + 1}/${list.length})</span>`;
    box.querySelector('.fbox-credit').innerHTML = `Foto: <a href="${fotoPage(p)}" target="_blank" rel="noopener">${esc(who)}</a>, ${lu ? `<a href="${lu}" target="_blank" rel="noopener">${esc(lic)}</a>` : esc(lic)}, Wikimedia Commons`;
  };
  const close = () => { box.remove(); document.removeEventListener('keydown', key); back && back.focus && back.focus(); };
  const step = d => { i = (i + d + list.length) % list.length; show(); };
  const key = e => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); };
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('.fbox-x')) close(); else if (e.target.closest('.prev')) step(-1); else if (e.target.closest('.next')) step(1); });
  let x0 = null; box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); x0 = null; });
  document.addEventListener('keydown', key);
  document.body.appendChild(box); show(); box.querySelector('.fbox-x').focus();
}
function initGeoMaps() {
  const figs = $$('.gmap'); if (!figs.length) return;
  loadGeoFoto().catch(() => {});
  loadGeoMaps().then(() => figs.forEach(drawGeoMap)).catch(() => figs.forEach(f => { f.querySelector('.gmap-load').textContent = 'Mapu se nepodařilo načíst.'; }));
}
const REG_KIND = { nemecko: 'Spolková země', rakousko: 'Spolková země', svycarsko: 'Kanton' };
const fmtPop = p => p >= 1000 ? `cca ${(p / 1000).toFixed(1).replace('.', ',')} milionu` : p >= 10 ? `cca ${Math.round(p)} tisíc` : p > 1 ? `cca ${p} tisíc` : 'malá obec, jen pár stovek lidí';
function cityG(c, i, fs, right, label) {
  const big = c.type || c.tier < 2;
  return `<g class="gm-city ${c.type} t${c.tier}" transform="translate(${c.x} ${c.y})" data-k="c" data-de="${esc(c.de)}" tabindex="0" role="button" aria-label="${esc(c.de)}"><g class="gm-pop" style="--i:${i}">
      ${c.type === 'cap' || c.type === 'home' ? `<circle r="${fs * 0.9}" class="gm-pulse"/>` : ''}<circle r="${fs * 1.1}" class="gm-hit"/>
      <circle r="${c.type ? fs * 0.42 : big ? fs * 0.3 : fs * 0.22}" class="gm-dot"/>${c.type === 'cap' ? `<path d="M0 ${-fs * 0.95}l${fs * 0.25} ${fs * 0.5}h${fs * 0.55}l-${fs * 0.45} ${fs * 0.33}l${fs * 0.18} ${fs * 0.55}l-${fs * 0.53} -${fs * 0.33}l-${fs * 0.53} ${fs * 0.33}l${fs * 0.18} -${fs * 0.55}l-${fs * 0.45} -${fs * 0.33}h${fs * 0.55}z" class="gm-star" transform="translate(0 ${-fs * 0.55})"/>` : ''}
      ${label ? `<text x="${right ? -fs * 0.8 : fs * 0.8}" y="${fs * 0.35}" class="gm-ctext" ${right ? 'text-anchor="end"' : ''}>${esc(c.de)}</text>` : ''}</g></g>`;
}
function drawGeoMap(fig) {
  const key = fig.dataset.map, M = window.GEO_MAPS[key]; if (!M) return;
  const uid = 'g' + key, card = fig.querySelector('.gmap-card'), resetBtn = fig.querySelector('.gmap-back');
  const neigh = M.countries.filter(c => !c.focus), focus = M.countries.filter(c => c.focus);
  const inView = c => c.lx > 30 && c.lx < M.w - 30 && c.ly > 20 && c.ly < M.h - 20;
  const fs = Math.round(M.w / 50 * Math.min(2.1, Math.max(1, 720 / (fig.clientWidth || 720))));
  const nudge = c => M.cities.some(t => t.tier < 2 && Math.abs(t.y - c.ly) < fs * 1.2 && c.lx > t.x - fs * 6 && c.lx < t.x + fs * 9) ? c.ly + fs * 1.8 : c.ly;
  const svg = `<svg viewBox="0 0 ${M.w} ${M.h}" class="gmap-svg" role="group" aria-label="Mapa: města a oblasti jdou vybrat i klávesami Tab a Enter">
    <defs>
      <radialGradient id="${uid}sea" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="var(--gm-sea1)"/><stop offset="1" stop-color="var(--gm-sea2)"/></radialGradient>
      <linearGradient id="${uid}fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF6B5E"/><stop offset=".55" stop-color="#E5383B"/><stop offset="1" stop-color="#B0203A"/></linearGradient>
      <pattern id="${uid}dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="var(--gm-dot)"/></pattern>
      <filter id="${uid}glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${M.w / 90}" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="${M.w}" height="${M.h}" fill="url(#${uid}sea)"/><rect width="${M.w}" height="${M.h}" fill="url(#${uid}dots)" class="gm-dots"/>
    <g class="gm-neigh">${neigh.map(c => `<path d="${c.d}" class="gm-n${c.home ? ' gm-home' : ''}" data-k="n" data-de="${esc(c.de)}" data-cz="${esc(c.cz)}"/>`).join('')}</g>
    <g class="gm-focus" filter="url(#${uid}glow)">${focus.map((c, i) => `<path d="${c.d}" pathLength="1" style="--i:${i}" class="gm-f" fill="url(#${uid}fill)" data-k="f" data-id="${c.id}" data-de="${esc(c.de)}" data-cz="${esc(c.cz)}"/>`).join('')}</g>
    <g class="gm-regs" data-layer="regions"></g>
    <g class="gm-water" data-layer="rivers">
      ${M.lakes.map(l => `<path d="${l.d}" class="gm-lake" ${l.de ? `data-k="l" data-de="${esc(l.de)}" data-cz="${esc(l.cz)}"` : ''}/>`).join('')}
      ${M.rivers.map(r => `<path d="${r.d}" class="gm-river" data-k="r" data-de="${esc((RIVER_ART[r.de] || 'die') + ' ' + r.de)}" data-cz="${esc(r.cz)}"/><path d="${r.d}" class="gm-river-hit" data-k="r" data-de="${esc((RIVER_ART[r.de] || 'die') + ' ' + r.de)}" data-cz="${esc(r.cz)}"/>`).join('')}</g>
    <g class="gm-labels" data-layer="labels" style="font-size:${fs}px">${neigh.filter(c => inView(c) && c.de !== 'Liechtenstein').map(c => `<text x="${c.lx}" y="${nudge(c)}" class="${c.home ? 'gm-lhome' : ''}">${esc(c.de)}</text>${c.home ? `<text x="${c.lx}" y="${c.ly + fs * 1.25}" class="gm-lsub">tady jsme my</text>` : ''}`).join('')}
      ${key === 'overview' ? focus.filter(c => inView(c) && c.id !== 'lichtenstejnsko').map(c => `<text x="${c.lx}" y="${c.ly + (c.id === 'nemecko' ? -fs * 2.6 : c.id === 'lucembursko' ? -fs * 1.6 : fs * 2.4)}" class="gm-lfocus">${esc(c.de)}</text>`).join('') : ''}</g>
    <g class="gm-cities" data-layer="cities"></g>
  </svg>`;
  fig.querySelector('.gmap-load')?.remove();
  fig.querySelector('.gmap-stage').insertAdjacentHTML('beforeend', svg);
  const el = fig.querySelector('.gmap-svg');

  /* stav: country (jen přehled), region, city; zásobník pro tlačítko Zpět */
  let view = {}, stack = [], vb = [0, 0, M.w, M.h], anim, first = true;
  const ctx = () => key === 'overview' ? (view.country ? M.zoom[view.country] : null) : M;
  const curCities = () => { const C = ctx(); return C ? C.cities : M.cities; };
  const curRegions = () => { const C = ctx(); return C && C.regions ? C.regions : []; };
  const kindOf = () => REG_KIND[key === 'overview' ? view.country : key] || 'Region';

  const render = () => {
    const s = vb[2] / M.w, zfs = fs * s, cities = curCities(), regs = curRegions();
    const right = c => c.x > vb[0] + vb[2] - zfs * 9;
    const showLabel = c => c.type || c.tier < 2 || s < 0.55 || view.city === c.de || (view.region && c.state === view.region && s < 0.8);
    /* popisky bez překrývání: nejdřív hlavní a větší města */
    const placed = [], lab = new Set();
    cities.slice().sort((a, b) => (a.type ? -1 : 0) - (b.type ? -1 : 0) || (view.city === b.de) - (view.city === a.de) || (b.pop || 0) - (a.pop || 0)).forEach(c => {
      if (!showLabel(c)) return;
      const w = c.de.length * zfs * 0.55, r = right(c), box = [r ? c.x - w - zfs : c.x - zfs * 0.4, c.y - zfs * 0.6, r ? c.x + zfs * 0.4 : c.x + w + zfs, c.y + zfs * 0.6];
      if (!c.type && view.city !== c.de && placed.some(q => box[0] < q[2] && box[2] > q[0] && box[1] < q[3] && box[3] > q[1])) return;
      placed.push(box); lab.add(c.de);
    });
    const labelled = cities.filter(c => lab.has(c.de));
    const near = r => labelled.some(c => Math.abs(c.x - r.lx) < zfs * 3.5 && Math.abs(c.y - r.ly) < zfs * 1.1);
    el.querySelector('.gm-regs').innerHTML = regs.map(r => `<path d="${r.d}" class="gm-r${view.region === r.de ? ' sel' : ''}" data-k="g" data-de="${esc(r.de)}" tabindex="0" role="button" aria-label="${esc(r.de)}"/>`).join('')
      + `<g class="gm-rlabels" style="font-size:${zfs * 0.72}px">${regs.filter(r => r.size > zfs * 4.2 && !near(r)).map(r => `<text x="${r.lx}" y="${r.ly}">${esc(r.cz)}</text>`).join('')}</g>`;
    const cg = el.querySelector('.gm-cities');
    cg.classList.toggle('quick', !first); first = false;
    cg.style.fontSize = zfs * 0.95 + 'px';
    cg.innerHTML = cities.slice().sort((a, b) => (b.tier || 0) - (a.tier || 0)).map((c, i) => cityG(c, i, zfs, right(c), lab.has(c.de))).join('');
    if (view.city) cg.querySelector(`[data-de="${CSS.escape(view.city)}"]`)?.classList.add('sel');
  };
  const animTo = (target, done) => {
    cancelAnimationFrame(anim);
    const from = vb.slice(), t0 = performance.now(), dur = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 850;
    fig.classList.add('moving');
    const step = now => { const k = Math.min(1, (now - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      vb = from.map((f, j) => f + (target[j] - f) * e); el.setAttribute('viewBox', vb.map(n => n.toFixed(1)).join(' '));
      if (k < 1) anim = requestAnimationFrame(step); else { fig.classList.remove('moving'); done && done(); } };
    anim = requestAnimationFrame(step);
  };
  const fit = (x0, y0, x1, y1, minFrac) => {
    const pad = 0.2;
    let w = Math.max(x1 - x0, M.w * minFrac) * (1 + pad * 2), h = Math.max(y1 - y0, M.h * minFrac) * (1 + pad * 2);
    if (w / h > M.w / M.h) h = w * M.h / M.w; else w = h * M.w / M.h;
    w = Math.min(w, M.w); h = Math.min(h, M.h);
    const cx = (x0 + x1) / 2 - (fig.clientWidth > 700 ? w * 0.17 : 0), cy = (y0 + y1) / 2;
    const clamp = (v, size, max) => Math.min(Math.max(v, 0), Math.max(0, max - size));
    return [clamp(cx - w / 2, w, M.w), clamp(cy - h / 2, h, M.h), w, h];
  };
  const targetFor = v => {
    const cities = curCities();
    if (v.city) { const c = cities.find(x => x.de === v.city); const r = M.w * (key === 'overview' ? 0.05 : key === 'lichtenstejnsko' || key === 'lucembursko' ? 0.12 : 0.09); return fit(c.x - r, c.y - r, c.x + r, c.y + r, 0.02); }
    if (v.region) { const r = curRegions().find(x => x.de === v.region); return fit(...r.b, 0.06); }
    if (v.country) { const [x0, y0, x1, y1] = M.zoom[v.country].box; return fit(x0, y0, x1, y1, x1 - x0 < M.w * 0.05 ? 0.16 : 0.1); }
    return [0, 0, M.w, M.h];
  };
  const chipsFor = list => list.length ? `<div class="gmap-cities">${list.map(c => `<button class="gm-cchip" data-city="${esc(c.de)}">${c.type === 'cap' ? icon('star') : ''}${esc(c.de)}</button>`).join('')}</div>` : '';
  const backBtns = () => `<div class="gmap-btns">${stack.length ? `<button class="btn small" data-back>${icon('left')} Zpět</button>` : ''}${key === 'overview' && view.country ? `<a class="btn primary small" href="/zemepis/${view.country}">Vše o zemi →</a>` : ''}</div>`;
  const cardFor = () => {
    const cities = curCities();
    if (view.city) {
      const c = cities.find(x => x.de === view.city);
      return `<div class="gmap-kind">${c.type === 'cap' ? 'Hlavní město' : c.type === 'home' ? 'Naše hlavní město' : 'Město'}${c.stateCz ? ` · ${esc(c.stateCz)}` : ''}</div>
        <div class="gmap-name">${speakBtn(c.de)} <b class="de">${esc(c.de)}</b></div>${c.cz && c.cz !== c.de ? `<div class="muted gmap-de">česky: ${esc(c.cz)}</div>` : ''}
        <div class="gmap-stats"><span>${icon('users')} ${fmtPop(c.pop)}</span>${c.state ? `<span>${icon('pin')} ${esc(c.stateCz || c.state)}${c.stateCz && c.stateCz !== c.state ? ` <i class="muted">(${esc(c.state)})</i>` : ''}</span>` : ''}</div>
        <p>${esc(c.fact)}</p>
        ${c.sights && c.sights.length ? `<div class="gmap-trivia"><b>${icon('eye')} Co tam vidět</b><ul>${c.sights.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}${fotoGrid('c', c.de, c.de)}${backBtns()}`;
    }
    if (view.region) {
      const r = curRegions().find(x => x.de === view.region), inR = cities.filter(c => c.state === r.de);
      return `<div class="gmap-kind">${kindOf()}</div><div class="gmap-name"><b>${esc(r.cz)}</b></div><div class="muted gmap-de">německy: ${speakBtn(r.de)} <span class="de">${esc(r.de)}</span></div>
        ${r.cap ? `<p>${icon('star')} Hlavní město: <b>${esc(r.cap)}</b></p>` : ''}${r.fact ? `<p>${esc(r.fact)}</p>` : ''}
        ${inR.length ? `<p class="muted small">Města na mapě (klikni pro podrobnosti):</p>${chipsFor(inR)}` : ''}${fotoGrid('r', r.de, r.de)}${backBtns()}`;
    }
    if (view.country) {
      const Z = M.zoom[view.country], f = el.querySelector(`.gm-f[data-id="${view.country}"]`), cap = Z.cities.find(c => c.type === 'cap');
      const GS = (window.GEO_SIMPLE || {})[view.country], trivia = GS ? GS.lines.filter(([ic]) => ic === 'sparkle' || ic === 'message' || ic === 'euro').map(x => x[1]) : [];
      return `<div class="gmap-kind">Země</div><div class="gmap-name">${speakBtn(f.dataset.de)} <b class="de">${esc(f.dataset.de)}</b></div><div class="muted">česky: ${esc(f.dataset.cz)}</div>
        <p>${icon('star')} Hlavní město: <b>${esc(cap.cz)}</b>${cap.cz !== cap.de ? ` <span class="muted">(${esc(cap.de)})</span>` : ''}</p>
        ${trivia.length ? `<div class="gmap-trivia"><b>${icon('sparkle')} Zajímavosti</b><ul>${trivia.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
        <p class="muted small">Klikni na město nebo ${Z.regions && Z.regions.length ? (view.country === 'svycarsko' ? 'kanton' : 'spolkovou zemi') : 'ho vyber tady'}:</p>${chipsFor(Z.cities.filter(c => c.tier < 2 || Z.cities.length < 12))}${backBtns()}`;
    }
    return '';
  };
  const go = (v, push = true) => {
    if (push) stack.push(view);
    view = v;
    const html = cardFor(); card.innerHTML = html; card.hidden = !html; card.dataset.lock = html ? '1' : '';
    resetBtn.hidden = !(view.city || view.region || view.country);
    fig.classList.toggle('zoomed', !!(view.country || view.city || view.region));
    el.querySelectorAll('.gm-f').forEach(p => p.classList.toggle('cur', key !== 'overview' || p.dataset.id === view.country));
    el.querySelectorAll('.sel').forEach(x => x.classList.remove('sel'));
    animTo(targetFor(view), render);
  };
  const quick = t => {
    if (card.dataset.lock) return;
    const k = t.dataset.k, de = t.dataset.de, cz = t.dataset.cz;
    if (k === 'c') { const c = curCities().find(x => x.de === de); card.innerHTML = `<div class="gmap-kind">Město</div><div class="gmap-name">${speakBtn(c.de)} <b class="de">${esc(c.de)}</b></div>${c.cz && c.cz !== c.de ? `<div class="muted gmap-de">česky: ${esc(c.cz)}</div>` : ''}<p class="muted small">Klikni a dozvíš se víc.</p>`; }
    else if (k === 'g') { const r = curRegions().find(x => x.de === de); card.innerHTML = `<div class="gmap-kind">${kindOf()}</div><div class="gmap-name"><b>${esc(r.cz)}</b></div><div class="muted gmap-de">německy: ${speakBtn(r.de)} <span class="de">${esc(r.de)}</span></div>${r.cap ? `<p>${icon('star')} Hlavní město: <b>${esc(r.cap)}</b></p>` : ''}<p class="muted small">Klikni a mapa se přiblíží.</p>`; }
    else {
      const kind = { r: 'Řeka', l: 'Jezero', n: 'Sousední země', f: 'Země' }[k];
      card.innerHTML = `<div class="gmap-kind">${kind}</div><div class="gmap-name">${speakBtn(de)} <b class="de">${esc(de)}</b></div>${cz && cz !== de ? `<div class="muted">česky: ${esc(cz)}</div>` : ''}${k === 'f' && key === 'overview' ? '<p class="muted small">Klikni na zemi a mapa se na ni přiblíží.</p>' : ''}`;
    }
    card.hidden = false;
    el.querySelectorAll('.hov').forEach(x => x.classList.remove('hov'));
    if (k === 'r') el.querySelectorAll(`.gm-river[data-de="${CSS.escape(de)}"]`).forEach(x => x.classList.add('hov')); else t.classList.add('hov');
  };
  el.addEventListener('mouseover', e => { const t = e.target.closest('[data-k]'); if (t) quick(t); });
  el.addEventListener('mouseleave', () => { if (!card.dataset.lock) { card.hidden = true; el.querySelectorAll('.hov').forEach(x => x.classList.remove('hov')); } });
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-k]'); if (!t) return;
    const k = t.dataset.k;
    if (k === 'f' && key === 'overview') { if (view.country !== t.dataset.id || view.city || view.region) go({ country: t.dataset.id }); return; }
    if (k === 'c') return go({ country: view.country, city: t.dataset.de });
    if (k === 'g') return go({ country: view.country, region: t.dataset.de });
    delete card.dataset.lock; quick(t);
  });
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const t = e.target.closest('[data-k="c"], [data-k="g"]'); if (t) { e.preventDefault(); go({ country: view.country, [t.dataset.k === 'c' ? 'city' : 'region']: t.dataset.de }); } } });
  fig.addEventListener('click', e => {
    const ft = e.target.closest('[data-foto]');
    if (ft) { const g = ft.closest('.gm-fotos'); return openFotoBox(g.dataset.fk, g.dataset.fn, g.dataset.ft, +ft.dataset.foto); }
    if (e.target.closest('[data-back]')) { if (stack.length) go(stack.pop(), false); }
    else if (e.target.closest('[data-reset]')) { stack = []; go({}, false); }
    else { const b = e.target.closest('[data-city]'); if (b) go({ country: view.country, city: b.dataset.city }); }
  });
  fig.querySelectorAll('.gm-chip[data-layer]').forEach(b => b.onclick = () => {
    b.classList.toggle('on'); fig.classList.toggle('no-' + b.dataset.layer, !b.classList.contains('on'));
  });
  render();
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { fig.classList.add('go'); io.disconnect(); } }), { threshold: 0.25 });
  io.observe(fig);
}
const geoSimple = lines => `<ul class="geo-simple">${lines.map(([ic, t]) => `<li>${icon(ic)}<span>${esc(t)}</span></li>`).join('')}</ul>`;

function pageGeoList() {
  const G = window.GEO;
  app.innerHTML = `<h1 class="h-ic">${icon('globe')} Zeměpis a reálie</h1>
  <p class="muted">Všechno důležité o zemích, kde se mluví německy: hlavní města, spolkové země, řeky, hory, svátky, historie i rozdíly v jazyce. Nakonec si to ověř v kvízu.</p>
  <section class="card geo-easy"><h2 class="h-ic">${icon('smile')} Jednoduše</h2>${geoSimple(window.GEO_SIMPLE.overview.lines)}
    ${geoMap('overview', 'Mapa německy mluvících zemí')}</section>
  <h2>Německy mluvící země</h2>
  <div class="grid geo-countries">${G.countries.map(c => `<a class="tile" href="/zemepis/${c.id}">${flag(c.flag, 'big')}<h3>${esc(c.cz)}</h3><p>${esc(c.de)} · ${esc(c.capital)}</p></a>`).join('')}
    <a class="tile geo-quiz-tile" href="/zemepis/kviz">${tileIc('quiz')}<h3>Zeměpisný kvíz</h3><p>10 otázek ze všeho, co tu je${S.geoBest != null ? ` · nejlépe ${S.geoBest}/10` : ''}</p></a>
    <a class="tile geo-quiz-tile" href="/hry/poznas-mesto">${tileIc('landmark')}<h3>Poznáš město?</h3><p>Hra s fotkami měst${S.games && S.games['poznas-mesto'] != null ? ` · rekord ${S.games['poznas-mesto']} bodů` : ': poznáš, odkud jsou?'}</p></a></div>
  <h2>Témata</h2>
  <div class="grid">${GEO_TOPICS.map(t => `<a class="tile" href="/zemepis/t/${t.id}">${tileIc(t.icon)}<h3>${esc(t.title)}</h3><p>${esc(t.summary)}</p></a>`).join('')}</div>`;
  initGeoMaps();
}

function pageGeoCountry(id) {
  const G = window.GEO, c = G.countries.find(x => x.id === id); if (!c) return notFound();
  const i = G.countries.indexOf(c), prev = G.countries[i - 1], next = G.countries[i + 1];
  const isMuni = c.id === 'lichtenstejnsko' || c.id === 'lucembursko';
  const E = (window.GEO_SIMPLE || {})[c.id];
  app.innerHTML = `<div class="crumbs"><a href="/zemepis">Zeměpis</a> › ${esc(c.cz)}</div>
  <div class="lesson">
    <div class="geo-head">${flag(c.flag, 'huge')}<div><h1>${esc(c.cz)}</h1><p class="muted">${speakBtn(c.official)} <span class="de">${esc(c.official)}</span></p></div></div>
    ${E ? `<section class="card geo-easy"><h2 class="h-ic">${icon('smile')} ${esc(c.cz)} jednoduše</h2>${geoSimple(E.lines)}</section>
    <section><h2 class="h-ic">${icon('pin')} Prozkoumej mapu</h2>${geoMap(c.id, 'Mapa: ' + c.cz)}</section>` : ''}
    <h2 class="geo-more">Pro zvídavé: všechno podrobně</h2>
    <section><h2 class="h-ic">${icon('list')} Základní údaje</h2>
      <table class="vtable geo-facts"><tbody>${c.facts.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></section>
    <section><h2 class="h-ic">${icon('pin')} ${esc(c.regionsTitle)}</h2>
      <table class="vtable"><thead><tr><th>Německy</th><th>Česky</th><th>${isMuni ? 'Poznámka' : 'Hlavní město'}</th></tr></thead>
      <tbody>${c.regions.map(([de, cz, cap]) => `<tr><td>${deCell(de)}</td><td>${esc(cz)}</td><td>${esc(cap)}</td></tr>`).join('')}</tbody></table>
      ${c.regionsNote ? `<p class="muted small geo-note">${icon('bulb')} ${esc(c.regionsNote)}</p>` : ''}</section>
    <section><h2 class="h-ic">${icon('building')} Důležitá města</h2>
      <table class="vtable"><tbody>${c.cities.map(([de, cz, d]) => `<tr><td>${deCell(de)}${cz !== de ? `<div class="ex">${esc(cz)}</div>` : ''}</td><td>${esc(d)}</td></tr>`).join('')}</tbody></table></section>
    <section><h2 class="h-ic">${icon('leaf')} Příroda: řeky, jezera a hory</h2>
      <table class="vtable geo-facts"><tbody>${c.nature.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></section>
    <section><h2 class="h-ic">${icon('sparkle')} Zajímavosti</h2>
      <ul class="geo-trivia">${c.trivia.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>
    <section><h2 class="h-ic">${icon('target')} Procvič si to</h2><div id="quiz"></div></section>
    <div class="btn-row">${prev ? `<a class="btn" href="/zemepis/${prev.id}">← ${esc(prev.cz)}</a>` : ''}${next ? `<a class="btn" href="/zemepis/${next.id}">${esc(next.cz)} →</a>` : ''}<a class="btn primary" href="/zemepis/kviz">${icon('quiz')} Velký kvíz</a></div>
  </div>`;
  geoQuiz($('#quiz'), geoQuestions(c.id).slice(0, 6));
  initGeoMaps();
}

function pageGeoTopic(id) {
  const G = window.GEO, t = GEO_TOPICS.find(x => x.id === id); if (!t) return notFound();
  let body = '';
  if (id === 'nemcina-v-zemich') body = `<p class="muted">Němčina je pluricentrický jazyk: Německo, Rakousko i Švýcarsko mají vlastní spisovnou podobu. Nejvíc se liší slova kolem jídla a každodenního života. Ve škole se většinou učí německá varianta, ale v Rakousku tě s ní pochopí taky.</p>
    <table class="vtable"><thead><tr><th>Německo</th><th>Rakousko</th><th>Švýcarsko</th><th>Česky</th></tr></thead>
    <tbody>${G.variants.map(([de, at, ch, cz]) => `<tr><td>${deCell(de)}</td><td><span class="de">${esc(at)}</span></td><td><span class="de">${esc(ch)}</span></td><td>${esc(cz)}</td></tr>`).join('')}</tbody></table>
    <div class="card situ-tip">${icon('bulb')}<p>Švýcaři doma mluví švýcarskými dialekty (Schwiizerdütsch), které se od spisovné němčiny hodně liší. Píšou ale spisovně, jen bez písmene ß. V Rakousku se navíc běžně říká „heuer“ (letos) a „Jause“ (svačina).</p></div>`;
  else if (id === 'obyvatele') body = `<p class="muted">Většina zemí je bez členu (Deutschland, Österreich). Některé člen mají a pak se mění předložky: <b>in die Schweiz</b> (kam), <b>in der Schweiz</b> (kde), <b>aus der Schweiz</b> (odkud). Stejně tak die Slowakei, die Türkei, die Ukraine a die Niederlande (množné číslo).</p>
    <table class="vtable"><thead><tr><th>Země</th><th>Obyvatel</th><th>Obyvatelka</th><th>Přídavné jméno</th><th>Jazyk</th></tr></thead>
    <tbody>${G.nations.map(([l, m, f, a, lang]) => `<tr><td>${deCell(l)}</td><td>${esc(m)}</td><td>${esc(f)}</td><td>${esc(a)}</td><td>${esc(lang)}</td></tr>`).join('')}</tbody></table>
    <div class="card situ-tip">${icon('bulb')}<p>Pozor na „der Deutsche“: skloňuje se jako přídavné jméno (ein Deutscher, die Deutschen). Slova na -e jako der Tscheche, der Pole nebo der Franzose mají v ostatních pádech -n: den Tschechen, mit dem Polen.</p></div>`;
  else if (id === 'cesko-nemecky') body = `<p class="muted">Česko a německy mluvící země mají společnou dlouhou historii, a proto má skoro každé větší české město, řeka i pohoří německé jméno. Hodí se v textech, na mapách i na nádraží.</p>
    <table class="vtable"><thead><tr><th>Německy</th><th>Česky</th></tr></thead><tbody>${G.czech.map(([de, cz]) => `<tr><td>${deCell(de)}</td><td>${esc(cz)}</td></tr>`).join('')}</tbody></table>`;
  else if (id === 'svatky') body = `<table class="vtable"><thead><tr><th>Svátek</th><th>Kdy</th><th>Co se děje</th></tr></thead>
    <tbody>${G.holidays.map(([n, d, x]) => `<tr><td>${deCell(n)}</td><td>${esc(d)}</td><td>${esc(x)}</td></tr>`).join('')}</tbody></table>
    <div class="card situ-tip">${icon('bulb')}<p>Užitečné přání: Frohe Weihnachten! Frohe Ostern! Guten Rutsch ins neue Jahr! Alles Gute zum Geburtstag!</p></div>`;
  else if (id === 'historie') body = `<ol class="geo-time">${G.history.map(([y, x]) => `<li><b>${esc(y)}</b><span>${esc(x)}</span></li>`).join('')}</ol>`;
  else if (id === 'osobnosti') body = `<table class="vtable"><tbody>${G.people.map(([n, y, c, d]) => `<tr><td><b>${esc(n)}</b><div class="ex">${esc(y)} · ${esc(c)}</div></td><td>${esc(d)}</td></tr>`).join('')}</tbody></table>`;
  else if (id === 'slovicka') body = `<h2>Slovíčka</h2><table class="vtable"><tbody>${G.geoWords.map(([de, cz]) => `<tr><td>${deCell(de)}</td><td>${esc(cz)}</td></tr>`).join('')}</tbody></table>
    <h2>Užitečné věty</h2><table class="vtable"><tbody>${G.phrases.map(([de, cz]) => `<tr><td>${deCell(de)}</td><td>${esc(cz)}</td></tr>`).join('')}</tbody></table>`;
  else if (id === 'dalsi-oblasti') body = `<p class="muted">Německy mluví jako mateřským jazykem asi 95 až 100 milionů lidí. Je to nejrozšířenější mateřský jazyk v Evropské unii. Kromě pěti „německých“ zemí se jím mluví i v těchto oblastech:</p>
    <table class="vtable"><thead><tr><th>Oblast</th><th>Stát</th><th>Poznámka</th></tr></thead><tbody>${G.other.map(([a, b, c]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join('')}</tbody></table>`;
  app.innerHTML = `<div class="crumbs"><a href="/zemepis">Zeměpis</a> › ${esc(t.title)}</div>
  <div class="lesson"><div><h1 class="h-ic">${icon(t.icon)} ${esc(t.title)}</h1></div>${body}
  <section><h2 class="h-ic">${icon('target')} Procvič si to</h2><div id="quiz"></div></section>
  <div class="btn-row"><a class="btn" href="/zemepis">← Zeměpis</a><a class="btn primary" href="/zemepis/kviz">${icon('quiz')} Velký kvíz</a></div></div>`;
  geoQuiz($('#quiz'), geoQuestions(id).slice(0, 6));
}

/* ---------- Život v Německu (i pro ty, kdo se německy neučí) ---------- */
const DE_LIFE = window.LF.germany || { cats: [], facts: [], quiz: [] };
function homeCurious() {
  if (!DE_LIFE.facts.length) return '';
  const f = DE_LIFE.facts[(dayNum() * 5) % DE_LIFE.facts.length];
  const tiles = [
    ['/nemecko/kviz', 'trophy', 'Přežil(a) bys v Německu?', '10 otázek ze života: neděle, záloha na lahve, narozeniny v práci.', 'kvíz'],
    ['/nemecko', 'sparkle', 'Co tě v Německu překvapí', `${DE_LIFE.facts.length} zajímavostí o práci, jídle, úřadech a zvycích.`, '5 minut čtení'],
    ['/zemepis', 'globe', 'Mapy a zeměpisný kvíz', 'Klikací mapy Německa, Rakouska a Švýcarska, města a památky česky.', '5 zemí'],
    ['/zemepis/t/osobnosti', 'star', 'Slavné osobnosti a historie', 'Kdo je kdo u sousedů a dějiny v kostce.', 'reálie'],
  ];
  return `<section class="home-sec curious">
    <div class="sec-head"><h2>Neučíš se němčinu? I tak tu je co objevovat</h2></div>
    <p class="muted curious-lead">Jedeš do Německa na výlet, za prací, nebo tě jen zajímá, jak to u sousedů chodí? Tohle zvládneš bez jediného německého slova.</p>
    <div class="curious-fact"><span class="curious-k">${icon('bulb')} Věděl(a) jsi?</span> <b>${esc(f.title)}.</b> ${esc(f.text)} <a href="/nemecko">Další zajímavosti ${icon('right')}</a></div>
    <div class="sx-grid">${tiles.map(([h, ic, t, d, n]) => `<a class="sx" href="${h}"><span class="sx-ic">${icon(ic)}</span><span class="sx-t"><b>${t}</b><span>${d}</span></span><span class="sx-n">${n}</span></a>`).join('')}</div>
  </section>`;
}
function pageGermany() {
  const D = DE_LIFE;
  app.innerHTML = `<div class="crumbs"><a href="/zemepis">Zeměpis</a> › Život v Německu</div>
  <h1 class="h-ic">${icon('sparkle')} Život v Německu: co tě překvapí</h1>
  <p class="muted">Německo je hned vedle, a přesto tam spousta věcí funguje jinak než u nás. Tady jsou ty, které Čechy překvapí nejčastěji. Němčinu k tomu umět nemusíš, u každé zajímavosti je jen jedno slovíčko navíc.</p>
  <a class="de-quiz-cta" href="/nemecko/kviz"><span class="sx-ic">${icon('trophy')}</span><span class="sx-t"><b>Přežil(a) bys v Německu?</b><span>Otestuj se v 10 otázkách${S.deBest != null ? ` · tvůj nejlepší výsledek ${S.deBest}/10` : ''}</span></span>${icon('right')}</a>
  <nav class="de-cats">${D.cats.map(c => `<a href="#de-${c.id}">${esc(c.title)}</a>`).join('')}</nav>
  ${D.cats.map(c => `<section class="de-sec" id="de-${c.id}"><h2 class="h-ic">${icon(c.icon)} ${esc(c.title)}</h2>
    <div class="grid de-grid">${D.facts.filter(f => f.cat === c.id).map(f => `<article class="tile de-fact">${tileIc(f.icon === 'refresh' ? 'bottle' : f.icon)}<h3>${esc(f.title)}</h3><p>${esc(f.text)}</p>
      <div class="de-word">${speakBtn(f.de)}<span><b>${colorWord(f.de)}</b> = ${esc(f.cz)}</span></div></article>`).join('')}</div></section>`).join('')}
  <section class="card de-end"><h2>Chceš se tam i domluvit?</h2><p>Začni s němčinou zdarma a česky. Rozřazovací test ti za pár minut řekne, kde začít, a v sekci Situace najdeš hotové rozhovory z obchodu, z úřadu nebo od lékaře.</p>
    <div class="btn-row"><a class="btn primary" href="/test-urovne">Zjistit svoji úroveň ${icon('right')}</a><a class="btn" href="/situace">Situace ze života</a><a class="btn" href="/nemcina/nemcina-pro-praci-v-nemecku">Němčina pro práci v Německu</a></div></section>`;
  $$('.de-cats a', app).forEach(a => a.onclick = e => { e.preventDefault(); const t = $(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
}
function pageDeQuiz() {
  app.innerHTML = `<div class="crumbs"><a href="/nemecko">Život v Německu</a> › Kvíz</div>
  <h1 class="h-ic">${icon('trophy')} Přežil(a) bys v Německu?</h1><p class="muted">10 situací z běžného života u sousedů. Němčinu umět nemusíš, stačí selský rozum a trocha štěstí.${S.deBest != null ? ` Tvůj nejlepší výsledek: <b>${S.deBest}/10</b>.` : ''}</p>
  <div id="quiz"></div>`;
  const qs = shuffle(DE_LIFE.quiz).slice(0, 10).map(q => ({ ...q, opts: shuffle(q.opts) }));
  const verdict = g => g >= 9 ? ['Klidně se stěhuj', 'Německá pravidla zvládáš líp než leckterý Němec.']
    : g >= 7 ? ['Přežil(a) bys v pohodě', 'Pár drobností tě překvapí, ale sousedé si na tebe stěžovat nebudou.']
    : g >= 4 ? ['Přežil(a) bys, ale s jizvami', 'Počítej s tím, že tě sousedka jednou upozorní na třídění odpadu.']
    : ['Zatím radši jen na výlet', 'Projdi si zajímavosti, ať tě Německo nezaskočí.'];
  geoQuiz($('#quiz'), qs, good => { if (S.deBest == null || good > S.deBest) { S.deBest = good; save(); } }, (g, n) => {
    const [t, d] = verdict(g);
    return `<div class="card geo-q de-result"><div class="de-score">${g}/${n}</div><h3>${t}</h3><p class="muted">${d}</p>
      <div class="btn-row"><button class="btn primary" id="again">${icon('refresh')} Hrát znovu</button><button class="btn" id="deshare">${icon('users')} Vyzvat kamaráda</button><a class="btn" href="/nemecko">Všechny zajímavosti</a></div>
      <p class="small muted de-hint">Chceš se v Německu i domluvit? <a href="/test-urovne">Zjisti svoji úroveň němčiny</a>, zabere to pár minut.</p></div>`;
  });
  const sh = e => {
    const b = e.target.closest('#deshare'); if (!b) return;
    const score = $('.de-score', app) ? $('.de-score', app).textContent : '';
    const text = `Dal(a) jsem ${score} v kvízu „Přežil(a) bys v Německu?“ Zvládneš víc?`, url = location.origin + '/nemecko/kviz';
    if (navigator.share) navigator.share({ title: 'Přežil(a) bys v Německu?', text, url }).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(text + ' ' + url).then(() => { b.textContent = 'Odkaz zkopírován'; });
  };
  $('#quiz').addEventListener('click', sh);
}

/* otázky se generují z dat; scope = id země, id tématu, nebo nic (všechno) */
function geoQuestions(scope) {
  const G = window.GEO, Q = [];
  const mc = (q, a, pool, note) => { const opts = shuffle([a, ...sample([...new Set(pool.filter(x => x && x !== a))], 3)]); Q.push({ q, a, opts, note }); };
  const tag = (t, f) => { if (!scope || scope === t) f(); };
  const cityName = s => s.replace(/\s*\(.*\)/, '');
  G.countries.forEach(c => tag(c.id, () => {
    mc(`Hlavní město: ${c.cz}?`, c.capital, G.countries.map(x => x.capital).concat(['Zürich', 'Genf', 'Salzburg', 'Hamburg', 'München']));
    if (c.regions.length > 3 && !['lichtenstejnsko', 'lucembursko'].includes(c.id)) {
      sample(c.regions, 5).forEach(([de, cz, cap]) => mc(`${c.id === 'svycarsko' ? 'Kanton' : 'Spolková země'} ${de}: hlavní město?`, cityName(cap), c.regions.map(r => cityName(r[2]))));
      sample(c.regions, 3).forEach(([de, cz]) => cz !== de && mc(`Jak se česky řekne „${de}“?`, cz, c.regions.map(r => r[1])));
    }
    const peak = c.nature.find(r => /Nejvyšší/.test(r[0]));
    if (peak) mc(`Nejvyšší hora nebo bod: ${c.cz}?`, peak[1].split(' – ')[0], G.countries.map(x => (x.nature.find(r => /Nejvyšší/.test(r[0])) || ['', ''])[1].split(' – ')[0]).concat(['Matterhorn', 'Brocken', 'Schneekoppe']));
    const nb = c.nature.find(r => /Sousedé/.test(r[0]));
    if (nb) { const n = nb[0].match(/\d+/)[0]; mc(`Kolik sousedních států má ${c.cz}?`, n, ['2', '3', '5', '7', '8', '9', '10'].filter(x => x !== n)); }
    sample(c.cities, 2).forEach(([de]) => mc(`Ve které zemi leží ${de}?`, c.cz, G.countries.map(x => x.cz)));
    const curr = c.facts.find(r => r[0] === 'Měna'); if (curr) mc(`Jakou měnu má ${c.cz}?`, /frank/.test(curr[1]) ? 'švýcarský frank' : 'euro', ['euro', 'švýcarský frank', 'koruna', 'marka']);
    const hol = c.facts.find(r => r[0] === 'Státní svátek'); if (hol) mc(`Kdy má ${c.cz} státní svátek?`, hol[1].split(' – ')[0], G.countries.map(x => (x.facts.find(r => r[0] === 'Státní svátek') || ['', ''])[1].split(' – ')[0]));
  }));
  tag('nemcina-v-zemich', () => sample(G.variants.slice(0, 22), 8).forEach(([de, at, ch, cz]) => {
    if (at !== de && !at.includes(de)) mc(`Rakousky „${cz}“ (v Německu ${de})?`, at.split(' / ')[0], G.variants.map(v => v[1].split(' / ')[0]));
    else if (ch !== de) mc(`Švýcarsky „${cz}“ (v Německu ${de})?`, ch.split(' / ')[0], G.variants.map(v => v[2].split(' / ')[0]));
  }));
  tag('obyvatele', () => sample(G.nations, 8).forEach(([l, m, f, a], i) => i % 2
    ? mc(`Obyvatelka země ${l}?`, f, G.nations.map(n => n[2]))
    : mc(`Obyvatel země ${l}?`, m, G.nations.map(n => n[1]))));
  tag('obyvatele', () => mc('Jedu do Švýcarska.', 'Ich fahre in die Schweiz.', ['Ich fahre nach Schweiz.', 'Ich fahre nach der Schweiz.', 'Ich fahre zu Schweiz.']));
  tag('cesko-nemecky', () => sample(G.czech, 8).forEach(([de, cz]) => mc(`Německý název pro „${cz}“?`, de, G.czech.map(x => x[0]))));
  tag('svatky', () => sample(G.holidays, 6).forEach(([n, d]) => mc(`Kdy je „${n}“?`, d, G.holidays.map(x => x[1]))));
  tag('historie', () => sample(G.history, 6).forEach(([y, x]) => mc(`Kdy: ${x}?`, y, G.history.map(h => h[0]))));
  tag('osobnosti', () => sample(G.people, 6).forEach(([n, y, c, d]) => mc(`Kdo: ${d}?`, n, G.people.map(p => p[0]))));
  tag('slovicka', () => sample(G.geoWords, 8).forEach(([de, cz]) => mc(`Co znamená „${de}“?`, cz, G.geoWords.map(x => x[1]))));
  tag('dalsi-oblasti', () => G.other.slice(0, 4).forEach(([a, b]) => mc(`Ve kterém státě leží oblast ${a}?`, b, G.other.map(x => x[1]).concat(['Rakousko', 'Švýcarsko']))));
  return shuffle(Q);
}

function geoQuiz(root, qs, onEnd, endHtml) {
  root.dataset.gate = '1';
  let i = 0, res = qs.map(() => null);
  const good = () => res.filter(r => r && r.ok).length;
  const draw = () => {
    if (i >= qs.length) {
      const g = good();
      root.innerHTML = endHtml ? endHtml(g, qs.length) : `<div class="card geo-q"><h3>Hotovo: ${g} z ${qs.length}</h3><p class="muted">${g === qs.length ? 'Perfektní, tohle máš v malíčku!' : g >= qs.length * 0.6 ? 'Dobrá práce. Zkus to ještě jednou s jinými otázkami.' : 'Projdi si tabulky nahoře a zkus to znovu.'}</p>
        <div class="btn-row"><button class="btn primary" id="again">${icon('refresh')} Nové otázky</button></div></div>`;
      if (onEnd) onEnd(g, qs.length);
      $('#again', root).onclick = () => { if (onEnd) route(); else { qs = shuffle(qs); i = 0; res = qs.map(() => null); draw(); } };
      return;
    }
    const q = qs[i], prev = res[i];
    const navBtns = answered => `${i ? `<button class="btn geo-pv">${icon('left')} Předchozí</button>` : ''}${answered ? `<button class="btn primary geo-nx">${i + 1 < qs.length ? 'Další' : 'Výsledek'} ${icon('right')}</button>` : ''}`;
    root.innerHTML = `<div class="card geo-q"><div class="muted small">Otázka ${i + 1} z ${qs.length}</div><h3>${esc(q.q)}</h3>
      ${prev ? `<p class="muted small">Minule: <b>${prev.ok ? 'správně' : 'špatně'}</b> (${esc(prev.given)}). Můžeš odpovědět znovu.</p>` : ''}
      <div class="opts">${q.opts.map(o => `<button class="opt">${esc(o)}</button>`).join('')}</div><div class="fb"></div>
      <div class="btn-row geo-nav">${navBtns(!!prev)}</div></div>`;
    const bindNav = () => {
      const pv = $('.geo-pv', root); if (pv) pv.onclick = () => { i--; draw(); };
      const nx = $('.geo-nx', root); if (nx) { nx.onclick = () => { i++; draw(); }; return nx; }
    };
    bindNav();
    $$('.opt', root).forEach(b => b.onclick = () => {
      const ok = b.textContent === q.a; if (!prev) record(ok);
      res[i] = { ok, given: b.textContent };
      $$('.opt', root).forEach(x => { x.disabled = true; if (x.textContent === q.a) x.classList.add('ok'); });
      if (!ok) b.classList.add('bad');
      $('.fb', root).innerHTML = `<div class="feedback ${ok ? 'ok' : 'bad'}">${icon(ok ? 'check' : 'x')} ${ok ? 'Správně!' : `Správně je: <b>${esc(q.a)}</b>`}</div>${q.note ? `<p class="geo-note">${esc(q.note)}</p>` : ''}`;
      $('.geo-nav', root).innerHTML = navBtns(true);
      const nx = bindNav(); if (nx) nx.focus();
    });
  };
  if (!qs.length) { root.innerHTML = ''; return; }
  draw();
}

function pageGeoQuiz() {
  app.innerHTML = `<div class="crumbs"><a href="/zemepis">Zeměpis</a> › Kvíz</div>
  <h1 class="h-ic">${icon('quiz')} Zeměpisný kvíz</h1><p class="muted">10 náhodných otázek o německy mluvících zemích. Za každou správnou odpověď dostaneš 10 XP.${S.geoBest != null ? ` Tvůj nejlepší výsledek: <b>${S.geoBest}/10</b>.` : ''}</p>
  <div id="quiz"></div>`;
  geoQuiz($('#quiz'), geoQuestions().slice(0, 10), good => { if (S.geoBest == null || good > S.geoBest) { S.geoBest = good; save(); } });
}

/* ---------- rozřazovací test ---------- */
const PLACE_PASS = 4; // z 6 otázek na úroveň
function placementItems(level) {
  const gram = GRAMMAR.filter(t => t.level === level).flatMap(t => t.exercises).filter(e => e.type === 'choice' && e.options && e.options.length >= 2 && e.q && e.q.length < 140);
  const words = VOCAB.filter(t => t.level === level).flatMap(t => t.words).filter(w => w.cz && w.de.length < 40);
  const vq = sample(words, 2).map(w => {
    const d = [...new Set(sample(words.filter(x => x.cz !== w.cz), 8).map(x => x.cz))].slice(0, 3);
    return { q: `Co znamená „${w.de}“?`, options: [w.cz, ...d], answer: w.cz };
  });
  return shuffle([...sample(gram, 4).map(e => ({ q: e.q, options: e.options, answer: e.answer })), ...vq]);
}
function pagePlacement(welcome) {
  const name = ME ? esc(ME.name.split(' ')[0]) : '';
  app.innerHTML = `<section class="place-intro card">
    ${welcome ? `<div class="feedback ok">${icon('check')} Vítej${name ? ', ' + name : ''}! Účet je hotový.</div>` : ''}
    <h1 class="h-ic">${icon('target')} Rozřazovací test</h1>
    <p>Zjistíme, na jaké úrovni se máš začít učit, abys nedělal(a) věci, které už umíš, ani nezačínal(a) příliš vysoko. Test postupuje od A1 nahoru a skončí sám, jakmile narazí na tvoji hranici.</p>
    <ul class="place-facts"><li>${icon('clock')} 5 až 10 minut</li><li>${icon('list')} nejvýš 24 otázek</li><li>${icon('bulb')} když něco nevíš, klidně tipni nebo dej „Nevím“</li></ul>
    <div class="btn-row"><button class="btn primary big" id="pl-start">${icon('play')} Začít test</button>${welcome || !S.placed ? `<a class="btn ghost" href="/" id="pl-skip">Přeskočit, začnu od A1</a>` : ''}</div>
    ${S.placed ? `<p class="muted small">Naposledy: úroveň <b>${S.placed.level}</b> (${new Date(S.placed.date).toLocaleDateString('cs-CZ')}).</p>` : ''}
  </section>` + infoHtml('test-urovne');
  const skip = $('#pl-skip'); if (skip) skip.onclick = () => { if (!S.placed) { S.level = 'A1'; S.placed = { level: 'A1', date: Date.now(), skipped: true }; save(); } };
  $('#pl-start').onclick = () => runPlacement();
}
function runPlacement() {
  let li = 0, qi = 0, items = placementItems(LEVELS[0]), ok = 0, lvAns = []; const scores = {}, plog = [];
  const finishLevel = () => {
    ok = items.filter((it, k) => lvAns[k] === it.answer).length;
    items.forEach((it, k) => plog.push({ ex: { q: it.q, type: 'choice' }, ok: lvAns[k] === it.answer, given: lvAns[k], correct: it.answer, level: LEVELS[li] }));
    scores[LEVELS[li]] = ok;
    if (ok >= PLACE_PASS && li < LEVELS.length - 1) { li++; qi = 0; ok = 0; lvAns = []; items = placementItems(LEVELS[li]); return render(); }
    // výsledek: první úroveň, kterou ještě nezvládl (B2, pokud zvládl vše)
    const level = ok >= PLACE_PASS ? 'B2' : LEVELS[li];
    S.level = level; S.placed = { level, date: Date.now(), scores }; S.xp += 20; touchDay(); save();
    renderNavMenus(); renderAccountBtn();
    const allPassed = ok >= PLACE_PASS;
    app.innerHTML = `<section class="card place-res">
      <div class="place-badge ${level}">${level}</div>
      <h1>Tvoje úroveň: ${level} · ${LEVEL_INFO[level].name}</h1>
      <p class="muted">${allPassed ? 'Zvládl(a) jsi všechny úrovně až po B2, gratulujeme! Na webu teď uvidíš hlavně látku B2.' : li === 0 ? 'Začneme od základů. Za pár týdnů budeš překvapený/á, kolik toho umíš.' : `Úroveň ${LEVELS[li - 1]} už zvládáš. Teď je pro tebe nejlepší učit se látku ${level}.`} Web ti teď bude ukazovat gramatiku, slovíčka, situace a hry pro tuto úroveň.</p>
      <div class="place-bars">${LEVELS.map(l => `<div><span>${l}</span><div class="progress"><div style="width:${scores[l] != null ? Math.round(scores[l] / 6 * 100) : 0}%"></div></div><b>${scores[l] != null ? scores[l] + ' / 6' : '–'}</b></div>`).join('')}</div>
      <div class="btn-row"><a class="btn primary" href="/gramatika">${icon('book')} Gramatika ${level}</a><a class="btn" href="/slovicka">${icon('cards')} Slovíčka ${level}</a><a class="btn" href="/hry">${icon('dice')} Hry</a></div>
      <p class="muted small">Úroveň můžeš kdykoli změnit v profilu nebo test zopakovat.</p>${reviewHtml(plog)}</section>`;
  };
  const render = () => {
    if (qi >= items.length) return finishLevel();
    const it = items[qi], n = li * 6 + qi + 1;
    const opts = it._o = it._o || shuffle(it.options);
    app.innerHTML = `<section class="card place-q">
      <div class="quiz-top"><span>Úroveň ${LEVELS[li]}</span><div class="progress"><div style="width:${(li * 6 + qi) / 24 * 100}%"></div></div><span>${n} / 24</span></div>
      <div class="place-question">${fmtQ(it.q)}</div>
      <div class="place-opts">${opts.map(o => `<button class="btn ${lvAns[qi] === o ? 'sel' : ''}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>
      <div class="btn-row place-nav">${qi ? `<button class="btn ghost small place-back">← Předchozí otázka</button>` : ''}<button class="btn ghost small place-idk">Nevím</button></div></section>`;
    $$('.place-opts button').forEach(b => b.onclick = () => { lvAns[qi] = b.dataset.o; qi++; render(); });
    $('.place-idk').onclick = () => { lvAns[qi] = null; qi++; render(); };
    const back = $('.place-back'); if (back) back.onclick = () => { qi--; render(); };
  };
  render();
}
function levelChooser() {
  return `<div class="level-choose">${LEVELS.map(l => `<button class="${S.level === l ? 'active' : ''}" data-l="${l}"><b>${l}</b><span>${LEVEL_INFO[l].name}</span></button>`).join('')}</div>`;
}
function bindLevelChooser(root, after) {
  $$('.level-choose button', root).forEach(b => b.onclick = () => { S.level = b.dataset.l; S.placed = S.placed || { level: S.level, date: Date.now(), manual: true }; save(); renderNavMenus(); renderAccountBtn(); after(); });
}

/* ---------- hry ---------- */
const GAMES = [
  { id: 'clenova-smrst', icon: 'flame', title: 'Členová smršť', desc: '60 sekund, co nejvíc slov se správným der, die, das. Série dávají bonus.', best: v => `${v} bodů` },
  { id: 'pexeso', icon: 'cards', title: 'Pexeso', desc: 'Najdi dvojice: německé slovo a jeho český význam.', best: v => `${v} s` },
  { id: 'slovni-fotbal', icon: 'flame', ill: 'ball', title: 'Slovní fotbal', desc: 'Přihrávej si s počítačem slova: každé musí začínat na poslední písmeno toho předchozího.', best: v => `${v} bodů` },
  { id: 'presmycky', icon: 'shuffle', title: 'Přesmyčky', desc: 'Poskládej německé slovo z přeházených písmen.', best: v => `${v} bodů` },
  { id: 'pravda-lez', icon: 'check', title: 'Pravda, nebo lež?', desc: 'Sedí překlad? Rozhodni co nejrychleji, máš 45 sekund.', best: v => `${v} bodů` },
  { id: 'poznas-mesto', icon: 'landmark', title: 'Poznáš město?', desc: 'Fotka z města v Německu, Rakousku nebo Švýcarsku. Poznáš, odkud je?', best: v => `${v} bodů`, note: 'Na fotkách jsou nejznámější památky. Po odpovědi uvidíš německý název města a zajímavost.' }
];
const gameNouns = () => allWords(S.level).filter(w => isNoun(w) && /^(der|die|das) [A-ZÄÖÜ][a-zäöüß]{2,13}$/.test(w.de));
const gameBest = (id, v, lower) => {
  S.games = S.games || {};
  const old = S.games[id], better = old == null || (lower ? v < old : v > old);
  if (better) S.games[id] = v;
  touchDay(); save(); rankParty(1200);
  let tries = 0; const load = () => { const el = $(`.g-board[data-g="${id}"] div`); if (el) gameBoard(el, id, 5); else if (tries++ < 12) setTimeout(load, 150); }; setTimeout(load, 50);
  return better && old != null ? 'new' : better ? 'first' : '';
};
const fmtBest = (id, r) => r === 'new' ? `<p class="g-rec">${icon('trophy')} Nový rekord!</p>` : S.games && S.games[id] != null ? `<p class="muted">Tvůj rekord: ${GAMES.find(g => g.id === id).best(S.games[id])}</p>` : '';
let gameTimer = 0, gameKeys = null;
function gameCleanup() { clearInterval(gameTimer); clearTimeout(gameTimer); if (gameKeys) document.removeEventListener('keydown', gameKeys); gameKeys = null; }
const onKeys = fn => { gameKeys = fn; document.addEventListener('keydown', fn); };

function pageGames(id) {
  gameCleanup();
  if (id) {
    const g = GAMES.find(x => x.id === id); if (!g) return notFound();
    app.innerHTML = `<div class="crumbs"><a href="/hry">Hry</a> › ${S.level}</div><h1 class="h-ic">${icon(g.icon)} ${g.title}</h1><p class="muted">${g.desc} ${g.note || `Slovíčka jsou z úrovně ${S.level} a nižších. Úroveň změníš v <a href="/ucet">profilu</a> nebo <a href="/test-urovne">testem</a>.`}</p><div id="game"></div>`;
    const root = $('#game'); root.dataset.gate = '1';
    ({ 'clenova-smrst': gameArticles, pexeso: gameMemory, presmycky: gameAnagram, 'slovni-fotbal': gameWordChain, 'pravda-lez': gameTrueFalse, 'poznas-mesto': gameCity })[id](root);
    return;
  }
  app.innerHTML = `${pageHead('hry', 'Hry')}<p class="muted">Němčina hrou: krátké hry na pár minut, u kterých se slovíčka a členy naučíš skoro mimochodem. Vybírají ze slovíček tvé úrovně (${S.level}).</p></div>
  <div class="grid">${GAMES.map(g => `<a class="tile" href="/hry/${g.id}">${tileIc(g.ill || g.icon)}<h3>${g.title}</h3><p>${g.desc}</p>${S.games && S.games[g.id] != null ? `<span class="score-pill">${icon('trophy')} ${g.best(S.games[g.id])}</span>` : ''}</a>`).join('')}</div>
  <section class="hof" id="sin-slavy"><h2 class="h-ic">${icon('trophy')} Síň slávy</h2>
  <p class="muted">Nejlepší hráči z celého webu. Zapisují se sem rekordy všech přihlášených a registrovaných hráčů. Za XP jsou i <a href="/odmeny">hodnosti a odměny</a>.</p>
  <div class="tabs" id="hof-tabs"><button data-g="">${icon('star')} Celkem XP</button>${GAMES.map(g => `<button data-g="${g.id}">${g.title}</button>`).join('')}</div>
  <div id="hof" class="card"></div></section>`;
  const tabs = $$('#hof-tabs button');
  const pick = id => { tabs.forEach(b => b.classList.toggle('active', b.dataset.g === id)); gameBoard($('#hof'), id, 10); };
  tabs.forEach(b => b.onclick = () => pick(b.dataset.g));
  pick('');
  if (location.hash === '#sin-slavy') setTimeout(() => $('#sin-slavy')?.scrollIntoView({ block: 'start' }), 0);
}
/* žebříček (id hry, nebo '' = celkové XP) */
async function gameBoard(el, id, limit = 5) {
  if (!el) return;
  el.innerHTML = '<p class="muted">Načítám žebříček…</p>';
  const g = GAMES.find(x => x.id === id), fmt = v => g ? g.best(v) : `${v} XP`;
  try {
    if (ME) await pushProgress(true);
    const r = await jfetch('/api/leaderboard' + (id ? '?game=' + encodeURIComponent(id) : ''));
    const top = (r.top || []).slice(0, limit);
    el.innerHTML = top.length
      ? `<ol class="board">${top.map((x, i) => `<li class="${x.me ? 'me' : ''}"><span class="pos">${i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</span>${boardName(x.name + (x.me ? ' (ty)' : ''), g ? null : x.score)}<b>${fmt(x.score)}</b></li>`).join('')}</ol>`
        + (r.mine && !top.some(x => x.me) ? `<p class="board-me">Ty jsi na <b>${r.mine.rank}. místě</b> z ${r.total} s výsledkem ${fmt(r.mine.score)}.</p>` : '')
        + (!ME ? `<p class="muted small"><a href="/ucet">Přihlas se</a> a zapiš se do žebříčku.</p>` : '')
      : `<p class="muted">Zatím tu nikdo není. ${ME ? 'Zahraj si a buď první!' : '<a href="/ucet">Přihlas se</a> a buď první!'}</p>`;
  } catch { el.innerHTML = '<p class="muted">Žebříček se teď nepodařilo načíst.</p>'; }
}
const startScreen = (root, text, onStart) => {
  root.innerHTML = `<div class="game card g-start"><p>${text}</p><button class="btn primary big">${icon('play')} Začít</button></div>`;
  $('button', root).onclick = onStart;
};

/* Členová smršť */
function gameArticles(root) {
  const pool = gameNouns(); if (pool.length < 10) { root.innerHTML = '<p class="muted">Na této úrovni je málo slov.</p>'; return; }
  startScreen(root, 'Klikej na správný člen, nebo použij klávesy <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd>. Každá správná odpověď v řadě přidá bonus.', () => {
    let score = 0, streak = 0, best = 0, t = 60, w, lock = false, ok = 0; const wrong = [];
    root.innerHTML = `<div class="game card"><div class="g-bar"><span class="g-time">${icon('clock')} <b>60</b> s</span><span class="g-streak"></span><span class="g-score"><b>0</b> bodů</span></div>
      <div class="g-timeline"><i></i></div><div class="g-word"></div><div class="g-cz muted"></div>
      <div class="g-opts three"><button data-a="der" class="m">der <kbd>1</kbd></button><button data-a="die" class="f">die <kbd>2</kbd></button><button data-a="das" class="n">das <kbd>3</kbd></button></div></div>`;
    const next = () => { let x; do { x = pool[Math.random() * pool.length | 0]; } while (w && x.de === w.de); w = x; lock = false;
      $('.g-word', root).innerHTML = `<span class="gap">…</span> ${esc(w.de.slice(4))}`; $('.g-cz', root).textContent = w.cz;
      $$('.g-opts button', root).forEach(b => b.classList.remove('ok', 'bad')); };
    const answer = a => {
      if (lock) return; lock = true;
      const art = w.de.slice(0, 3), good = a === art;
      $$('.g-opts button', root).forEach(b => { if (b.dataset.a === art) b.classList.add('ok'); else if (b.dataset.a === a) b.classList.add('bad'); });
      const gap = $('.g-word .gap', root); gap.textContent = art; gap.className = 'gap ' + { der: 'm', die: 'f', das: 'n' }[art];
      if (good) { ok++; streak++; best = Math.max(best, streak); score += 10 + Math.min(streak - 1, 10) * 2; S.xp += 2; }
      else { streak = 0; wrong.push(w); }
      $('.g-score b', root).textContent = score;
      $('.g-streak', root).innerHTML = streak >= 3 ? `${icon('flame')} ${streak}× v řadě` : '';
      root.firstChild.classList.toggle('shake', !good);
      setTimeout(next, good ? 350 : 1100);
    };
    $$('.g-opts button', root).forEach(b => b.onclick = () => answer(b.dataset.a));
    onKeys(e => { const a = { 1: 'der', 2: 'die', 3: 'das', ArrowLeft: 'der', ArrowDown: 'die', ArrowRight: 'das' }[e.key]; if (a) { e.preventDefault(); answer(a); } });
    next();
    gameTimer = setInterval(() => {
      t--; const el = $('.g-time b', root); if (!el) return gameCleanup();
      el.textContent = t; $('.g-timeline i', root).style.width = (t / 60 * 100) + '%';
      if (t <= 0) {
        gameCleanup(); const r = gameBest('clenova-smrst', score);
        root.innerHTML = `<div class="game card result"><div class="big">${score}</div><p>bodů · ${ok} správně · nejdelší série ${best}</p>${fmtBest('clenova-smrst', r)}<div class="g-board" data-g="clenova-smrst"><h3>${icon('trophy')} Nejlepší z webu</h3><div></div></div>
          <div class="btn-row" style="justify-content:center"><button class="btn primary again">${icon('refresh')} Hrát znovu</button><a class="btn" href="/gramatika/jak-poznat-rod">Jak poznat rod</a></div>
          ${wrong.length ? `<div class="mistakes"><h3>Tohle si zapamatuj</h3><p>${[...new Map(wrong.map(x => [x.de, x])).values()].map(x => `<span class="chip">${colorWord(x.de, x.pl)}</span>`).join(' ')}</p></div>` : ''}</div>`;
        $('.again', root).onclick = () => gameArticles(root);
      }
    }, 1000);
  });
}

/* Pexeso */
function gameMemory(root) {
  const words = allWords(S.level).filter(w => w.de.length <= 22 && w.cz.length <= 24);
  const pairs = sample(words, 6);
  const cards = shuffle(pairs.flatMap((w, i) => [{ i, txt: colorWord(w.de, w.pl), de: true }, { i, txt: esc(w.cz), de: false }]));
  let open = [], found = 0, moves = 0, start = 0, busy = false;
  root.innerHTML = `<div class="game card"><div class="g-bar"><span class="g-time">${icon('clock')} <b>0</b> s</span><span></span><span class="g-moves"><b>0</b> tahů</span></div>
    <div class="memo">${cards.map((c, k) => `<button class="memo-card" data-k="${k}" aria-label="Karta"><span class="memo-back">${icon('sparkle')}</span><span class="memo-face ${c.de ? 'de' : ''}">${c.txt}</span></button>`).join('')}</div></div>`;
  $$('.memo-card', root).forEach(btn => btn.onclick = () => {
    if (busy || btn.classList.contains('open') || btn.classList.contains('done')) return;
    if (!start) { start = Date.now(); gameTimer = setInterval(() => { const el = $('.g-time b', root); if (!el) return gameCleanup(); el.textContent = Math.round((Date.now() - start) / 1000); }, 500); }
    const c = cards[btn.dataset.k]; btn.classList.add('open'); open.push([btn, c]);
    if (c.de) speak(pairs[c.i].de);
    if (open.length < 2) return;
    moves++; $('.g-moves b', root).textContent = moves;
    const [[b1, c1], [b2, c2]] = open; open = [];
    if (c1.i === c2.i) {
      b1.classList.add('done'); b2.classList.add('done'); found++; S.xp += 3;
      if (found === pairs.length) {
        gameCleanup(); const secs = Math.round((Date.now() - start) / 1000), r = gameBest('pexeso', secs, true);
        setTimeout(() => {
          root.innerHTML = `<div class="game card result"><div class="big">${secs} s</div><p>${moves} tahů</p>${fmtBest('pexeso', r)}<div class="g-board" data-g="pexeso"><h3>${icon('trophy')} Nejlepší z webu</h3><div></div></div>
            <div class="btn-row" style="justify-content:center"><button class="btn primary again">${icon('refresh')} Nová hra</button></div>
            <div class="mistakes"><h3>Slovíčka z této hry</h3>${wordTable(pairs)}</div></div>`;
          $('.again', root).onclick = () => gameMemory(root); addSpeakers(root);
        }, 600);
      }
    } else { busy = true; setTimeout(() => { b1.classList.remove('open'); b2.classList.remove('open'); busy = false; }, 900); }
  });
}

/* Přesmyčky */
function gameAnagram(root) {
  const pool = allWords(S.level).map(w => ({ w, word: isNoun(w) ? w.de.slice(4) : w.de })).filter(x => /^[A-Za-zÄÖÜäöüß]{4,9}$/.test(x.word));
  if (pool.length < 10) { root.innerHTML = '<p class="muted">Na této úrovni je málo slov.</p>'; return; }
  const rounds = sample(pool, 10); let r = 0, score = 0;
  const round = () => {
    gameCleanup();
    if (r >= rounds.length) {
      const res = gameBest('presmycky', score);
      root.innerHTML = `<div class="game card result"><div class="big">${score}</div><p>bodů z ${rounds.length * 10}</p>${fmtBest('presmycky', res)}<div class="g-board" data-g="presmycky"><h3>${icon('trophy')} Nejlepší z webu</h3><div></div></div>
        <div class="btn-row" style="justify-content:center"><button class="btn primary again">${icon('refresh')} Hrát znovu</button></div>
        <div class="mistakes"><h3>Slovíčka z této hry</h3>${wordTable(rounds.map(x => x.w))}</div></div>`;
      $('.again', root).onclick = () => gameAnagram(root); addSpeakers(root); return;
    }
    const { w, word } = rounds[r]; const letters = word.split('');
    let tiles; do { tiles = shuffle(letters.map((ch, i) => ({ ch, i }))); } while (tiles.map(t => t.ch).join('') === word && word.length > 1);
    let picked = [], hints = 0, done = false;
    const art = isNoun(w) ? w.de.slice(0, 3) : '';
    root.innerHTML = `<div class="game card"><div class="g-bar"><span>${r + 1} / ${rounds.length}</span><span></span><span class="g-score"><b>${score}</b> bodů</span></div>
      <div class="g-cz big-cz">${esc(w.cz)}</div>${art ? `<p class="muted center">podstatné jméno: <b class="${{ der: 'm', die: 'f', das: 'n' }[art]}">${art}</b> …</p>` : ''}
      <div class="ana-slots"></div><div class="ana-tiles"></div>
      <div class="btn-row" style="justify-content:center"><button class="btn hint">${icon('bulb')} Nápověda</button><button class="btn skip">Přeskočit</button></div><div class="feedback hidden"></div></div>`;
    const draw = () => {
      $('.ana-slots', root).innerHTML = letters.map((_, k) => `<button class="ana-slot ${picked[k] ? 'full' : ''} ${picked[k] && picked[k].hint ? 'hinted' : ''}" data-k="${k}">${picked[k] ? esc(picked[k].ch) : ''}</button>`).join('');
      $('.ana-tiles', root).innerHTML = tiles.map((t, k) => `<button class="tile-l ${picked.includes(t) ? 'used' : ''}" data-k="${k}">${esc(t.ch)}</button>`).join('');
      $$('.ana-tiles button', root).forEach(b => b.onclick = () => { const t = tiles[b.dataset.k]; if (done || picked.includes(t)) return; const k = picked.findIndex(x => !x); if (k < 0) picked.push(t); else picked[k] = t; check(); });
      $$('.ana-slots button', root).forEach(b => b.onclick = () => { const k = +b.dataset.k; if (done || !picked[k] || picked[k].hint) return; picked[k] = undefined; while (picked.length && !picked[picked.length - 1]) picked.pop(); draw(); });
    };
    const finish = (good, pts) => {
      done = true; score += pts; S.xp += pts ? 3 : 0; record(good);
      const fb = $('.feedback', root); fb.className = 'feedback ' + (good ? 'ok' : 'bad');
      fb.innerHTML = (good ? icon('check') + ` Správně! +${pts}` : icon('x') + ' Správně je') + ` <b>${colorWord(w.de, w.pl)}</b>`;
      speak(w.de); $('.g-score b', root).textContent = score;
      $('.hint', root).remove(); const s = $('.skip', root); s.textContent = 'Další →'; s.classList.add('primary'); s.onclick = () => { r++; round(); }; s.focus();
    };
    const check = () => {
      draw();
      if (picked.filter(Boolean).length < letters.length) return;
      if (picked.map(t => t.ch).join('') === word) finish(true, Math.max(2, 10 - hints * 3));
      else { root.firstChild.classList.add('shake'); setTimeout(() => { root.firstChild.classList.remove('shake'); picked = picked.map(t => t && t.hint ? t : undefined); while (picked.length && !picked[picked.length - 1]) picked.pop(); draw(); }, 500); }
    };
    $('.hint', root).onclick = () => {
      if (done) return; hints++;
      const k = letters.findIndex((ch, i) => !(picked[i] && picked[i].ch === ch && picked[i].hint));
      if (k < 0) return;
      picked = picked.map((t, i) => t && t.hint ? t : undefined);
      const t = tiles.find(x => x.ch === letters[k] && !picked.includes(x)); picked[k] = Object.assign(t, { hint: true });
      check();
    };
    $('.skip', root).onclick = () => { if (!done) finish(false, 0); };
    onKeys(e => { if (done) return; const t = tiles.find(x => x.ch.toLowerCase() === e.key.toLowerCase() && !picked.includes(x)); if (t) { const k = picked.findIndex(x => !x); if (k < 0) picked.push(t); else picked[k] = t; check(); } else if (e.key === 'Backspace') { const k = picked.map(x => x && !x.hint).lastIndexOf(true); if (k >= 0) { picked[k] = undefined; while (picked.length && !picked[picked.length - 1]) picked.pop(); draw(); } } });
    draw();
  };
  gameCleanup(); round();
}

/* Pravda, nebo lež? */
function gameTrueFalse(root) {
  const pool = allWords(S.level); if (pool.length < 10) return;
  startScreen(root, 'Ukážeme ti německé slovo a překlad. Sedí? Klikni, nebo použij šipky <kbd>←</kbd> pravda a <kbd>→</kbd> lež.', () => {
    let score = 0, streak = 0, t = 45, cur, lock = false, n = 0; const wrong = [];
    root.innerHTML = `<div class="game card"><div class="g-bar"><span class="g-time">${icon('clock')} <b>45</b> s</span><span class="g-streak"></span><span class="g-score"><b>0</b> bodů</span></div>
      <div class="g-timeline"><i></i></div><div class="tf-card"><div class="g-word"></div><div class="tf-eq">=</div><div class="g-cz big-cz"></div></div>
      <div class="g-opts two"><button data-a="1" class="yes">${icon('check')} Pravda <kbd>←</kbd></button><button data-a="0" class="no">${icon('x')} Lež <kbd>→</kbd></button></div></div>`;
    const next = () => {
      const w = pool[Math.random() * pool.length | 0], truth = Math.random() < .5;
      let cz = w.cz; if (!truth) { let o; do { o = pool[Math.random() * pool.length | 0]; } while (o.cz === w.cz); cz = o.cz; }
      cur = { w, truth, cz }; lock = false;
      $('.g-word', root).innerHTML = colorWord(w.de, w.pl); $('.g-cz', root).textContent = cz;
      $$('.g-opts button', root).forEach(b => b.classList.remove('ok', 'bad'));
    };
    const answer = yes => {
      if (lock) return; lock = true; n++;
      const good = yes === cur.truth, btn = $(`.g-opts button[data-a="${yes ? 1 : 0}"]`, root);
      btn.classList.add(good ? 'ok' : 'bad');
      if (good) { streak++; score += 10 + Math.min(streak - 1, 10); S.xp += 1; } else { streak = 0; wrong.push(cur.w); }
      if (!good && !cur.truth) $('.g-cz', root).innerHTML = `<s>${esc(cur.cz)}</s> → ${esc(cur.w.cz)}`;
      $('.g-score b', root).textContent = score; $('.g-streak', root).innerHTML = streak >= 3 ? `${icon('flame')} ${streak}× v řadě` : '';
      setTimeout(next, good ? 300 : 1300);
    };
    $$('.g-opts button', root).forEach(b => b.onclick = () => answer(b.dataset.a === '1'));
    onKeys(e => { if (e.key === 'ArrowLeft') { e.preventDefault(); answer(true); } if (e.key === 'ArrowRight') { e.preventDefault(); answer(false); } });
    next();
    gameTimer = setInterval(() => {
      t--; const el = $('.g-time b', root); if (!el) return gameCleanup();
      el.textContent = t; $('.g-timeline i', root).style.width = (t / 45 * 100) + '%';
      if (t <= 0) {
        gameCleanup(); const r = gameBest('pravda-lez', score);
        root.innerHTML = `<div class="game card result"><div class="big">${score}</div><p>bodů · ${n - wrong.length} z ${n} správně</p>${fmtBest('pravda-lez', r)}<div class="g-board" data-g="pravda-lez"><h3>${icon('trophy')} Nejlepší z webu</h3><div></div></div>
          <div class="btn-row" style="justify-content:center"><button class="btn primary again">${icon('refresh')} Hrát znovu</button></div>
          ${wrong.length ? `<div class="mistakes"><h3>Tohle si zopakuj</h3>${wordTable([...new Map(wrong.map(x => [x.de, x])).values()])}</div>` : ''}</div>`;
        $('.again', root).onclick = () => gameTrueFalse(root); addSpeakers(root);
      }
    }, 1000);
  });
}

/* Poznáš město? Nejznámější památky měst (data/geo-ikony.js), české názvy, země a zajímavosti z map (data/geo-maps.js). */
let geoIkonyReady;
function loadGeoIkony() {
  if (window.GEO_IKONY) return Promise.resolve();
  return geoIkonyReady = geoIkonyReady || new Promise((ok, bad) => {
    const sc = document.createElement('script'); sc.src = '/js/data/geo-ikony.js?v=' + (document.querySelector('script[src*="app.js?v="]')?.src.split('v=')[1] || '1');
    sc.onload = ok; sc.onerror = () => { geoIkonyReady = null; bad(); }; document.head.appendChild(sc);
  });
}
const GEO_LAND_GEN = { nemecko: 'Německa', rakousko: 'Rakouska', svycarsko: 'Švýcarska', lichtenstejnsko: 'Lichtenštejnska', lucembursko: 'Lucemburska' };
const GEO_LAND = { nemecko: 'Německo', rakousko: 'Rakousko', svycarsko: 'Švýcarsko', lichtenstejnsko: 'Lichtenštejnsko', lucembursko: 'Lucembursko' };
function cityGamePool() {
  const F = window.GEO_IKONY, M = window.GEO_MAPS, meta = {};
  for (const land of Object.keys(GEO_LAND)) for (const c of (M[land] || {}).cities || []) if (!meta[c.de]) meta[c.de] = { ...c, land };
  return Object.keys(F).filter(de => meta[de]).map(de => ({ ...meta[de], fotos: F[de] }));
}
function gameCity(root) {
  root.innerHTML = `<div class="game card g-start"><p class="muted">${icon('image')} Načítám fotky…</p></div>`;
  Promise.all([loadGeoIkony(), loadGeoMaps()]).then(() => {
    const pool = cityGamePool(); if (pool.length < 10) { root.innerHTML = '<p class="muted">Fotky se nepodařilo načíst.</p>'; return; }
    startScreen(root, `Uvidíš 10 fotek z měst v Německu, Rakousku, Švýcarsku, Lichtenštejnsku a Lucembursku. Poznáš, odkud jsou? Vybírej myší nebo klávesami <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd>.`, () => playCity(root, pool));
  }).catch(() => { root.innerHTML = '<p class="muted">Fotky se nepodařilo načíst. Zkus stránku obnovit.</p>'; });
}
function playCity(root, pool) {
  const N = 10, rounds = sample(pool, N).map(c => {
    const same = shuffle(pool.filter(x => x.land === c.land && x.de !== c.de)), any = shuffle(pool.filter(x => x.de !== c.de));
    const opts = [c]; for (const x of [same[0], ...any]) { if (x && !opts.some(o => o.de === x.de)) opts.push(x); if (opts.length === 3) break; }
    return { c, foto: c.fotos[Math.random() * c.fotos.length | 0], opts: shuffle(opts) };
  });
  let r = 0, score = 0, streak = 0, ok = 0, lock = false; const wrong = [];
  const big = ([p, , , , small]) => small ? fotoSrc(p, 960) + ' 960w' : `${fotoSrc(p, 960)} 960w, ${fotoSrc(p, 1280)} 1280w`;
  root.innerHTML = `<div class="game card pm"><div class="g-bar"><span>${icon('image')} <b class="pm-n">1</b>/${N}</span><span class="g-streak"></span><span class="g-score"><b>0</b> bodů</span></div>
    <figure class="pm-photo"><div class="pm-img"><img alt="Fotka města, které máš poznat" decoding="async"></div><figcaption class="pm-credit muted"></figcaption></figure>
    <div class="g-opts three pm-opts"></div><div class="pm-info" hidden></div>
    <div class="btn-row pm-next" hidden><button class="btn primary">${icon('right')} <span>Další fotka</span> <kbd>Enter</kbd></button></div></div>`;
  const img = $('.pm-img img', root), box = $('.pm-img', root), info = $('.pm-info', root), nextRow = $('.pm-next', root);
  img.onload = () => box.classList.remove('loading');
  const show = () => {
    const { foto, opts } = rounds[r], [p] = foto;
    lock = false; info.hidden = true; nextRow.hidden = true;
    box.classList.add('loading');
    img.sizes = '(max-width: 760px) 94vw, 680px'; img.srcset = big(foto); img.src = fotoSrc(p, 960);
    $('.pm-credit', root).textContent = 'Autor a zdroj fotky uvidíš po odpovědi (Wikimedia Commons).';
    $('.pm-n', root).textContent = r + 1;
    $('.pm-opts', root).innerHTML = opts.map((o, i) => `<button data-i="${i}"><span class="pm-name">${esc(o.cz)}${o.cz !== o.de ? `<small>${esc(o.de)}</small>` : ''}</span><kbd>${i + 1}</kbd></button>`).join('');
    $$('.pm-opts button', root).forEach(b => b.onclick = () => answer(+b.dataset.i));
    const nx = rounds[r + 1]; if (nx) { const pre = new Image(); pre.sizes = img.sizes; pre.srcset = big(nx.foto); pre.src = fotoSrc(nx.foto[0], 960); }
  };
  const answer = i => {
    if (lock) return; lock = true;
    const { c, foto, opts } = rounds[r], good = opts[i].de === c.de, btns = $$('.pm-opts button', root);
    btns.forEach((b, j) => { b.disabled = true; if (opts[j].de === c.de) b.classList.add('ok'); else if (j === i) b.classList.add('bad'); });
    if (good) { ok++; streak++; score += 10 + Math.min(streak - 1, 5); S.xp += 1; } else { streak = 0; wrong.push(c); }
    $('.g-score b', root).textContent = score; $('.g-streak', root).innerHTML = streak >= 3 ? `${icon('flame')} ${streak}× v řadě` : '';
    info.innerHTML = `<p class="pm-verdict ${good ? 'ok' : 'bad'}">${good ? `${icon('check')} Správně!` : `${icon('x')} Vedle. Správná odpověď: ${esc(c.cz)}.`}</p>
      <p><b>${esc(c.cz)}</b>${c.cz !== c.de ? ` (německy <i>${esc(c.de)}</i>)` : ''} · ${GEO_LAND[c.land]}${c.stateCz && c.stateCz !== c.cz ? `, ${esc(c.stateCz)}` : ''}</p>
      ${c.fact ? `<p class="muted">${esc(c.fact.replace(/^Hlavní město\./, `Hlavní město ${GEO_LAND_GEN[c.land]}.`))}</p>` : ''}
      <p class="small muted">Na fotce: ${esc(foto[1])}. <a href="/zemepis/${c.land}">Ukázat na mapě</a></p>`;
    const [p, , who, lic] = foto, lu = LIC_URL(lic);
    $('.pm-credit', root).innerHTML = `Foto: <a href="${fotoPage(p)}" target="_blank" rel="noopener">${esc(who)}</a>, ${lu ? `<a href="${lu}" target="_blank" rel="noopener">${esc(lic)}</a>` : esc(lic)}, Wikimedia Commons`;
    info.className = 'pm-info ' + (good ? 'ok' : 'bad'); info.hidden = false; nextRow.hidden = false;
    $('span', nextRow).textContent = r === N - 1 ? 'Výsledek' : 'Další fotka';
    $('button', nextRow).focus({ preventScroll: true });
  };
  const next = () => { if (!lock) return; r++; if (r < N) show(); else finish(); };
  const finish = () => {
    gameCleanup(); const res = gameBest('poznas-mesto', score);
    root.innerHTML = `<div class="game card result"><div class="big">${score}</div><p>bodů · ${ok} z ${N} měst správně</p>${fmtBest('poznas-mesto', res)}<div class="g-board" data-g="poznas-mesto"><h3>${icon('trophy')} Nejlepší z webu</h3><div></div></div>
      <div class="btn-row" style="justify-content:center"><button class="btn primary again">${icon('refresh')} Hrát znovu</button><a class="btn" href="/zemepis">${icon('globe')} Města na mapě</a></div>
      ${wrong.length ? `<div class="mistakes"><h3>Tahle města si prohlédni</h3><ul>${wrong.map(c => `<li><b>${esc(c.cz)}</b>${c.cz !== c.de ? ` (${esc(c.de)})` : ''} · ${GEO_LAND[c.land]} · <a href="/zemepis/${c.land}">na mapě</a></li>`).join('')}</ul></div>` : ''}</div>`;
    $('.again', root).onclick = () => playCity(root, pool);
  };
  $('button', nextRow).onclick = next;
  onKeys(e => {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (!lock && ['1', '2', '3'].includes(e.key)) { e.preventDefault(); answer(+e.key - 1); }
    else if (lock && e.key === 'Enter' && document.activeElement !== $('button', nextRow)) { e.preventDefault(); next(); }
  });
  show();
}

function updateMeta(parts) {
  const m = window.LF_SEO && window.LF_SEO.meta(parts);
  if (!m) { const h1 = $('h1', app); document.title = (h1 ? h1.textContent.trim() + ' | ' : '') + 'LangFanatic'; return; }
  document.title = m.title;
  const d = $('meta[name="description"]'); if (d) d.content = m.description;
  const c = $('link[rel="canonical"]'); if (c) c.href = m.url;
}
/* ---------- didaktické testy ---------- */
const TESTS = window.LF.tests || [];
const PASS_PCT = 44;
const KIND_LABEL = { listen: 'Poslech', read: 'Čtení s porozuměním', tf: 'Richtig / falsch', cloze: 'Doplňování do textu', mc: 'Gramatika a slovní zásoba', match: 'Přiřazování' };
const testCount = t => t.parts.reduce((a, p) => a + p.items.length, 0);
async function speakLong(text, onEnd) {
  stopSpeech(); sndUnlock();
  const id = sayQueueId, snd = sndKey('t', text), url = await sndLoad(snd);
  if (id !== sayQueueId) return;
  if (url) { sayQueue([{ text, snd }], onEnd); return; }
  if (!('speechSynthesis' in window)) { onEnd && onEnd(false); return; }
  const parts = text.replace(/\s+/g, ' ').match(/[^.!?–]+[.!?–]*/g).map(s => s.trim()).filter(Boolean);
  sayQueue(parts.map(s => ({ text: s, rate: .92, pause: /[.!?]$/.test(s) ? 450 : 200 })), onEnd);
}
function pageTestList() {
  S.tests = S.tests || {};
  app.innerHTML = `${pageHead('testy', 'Didaktické testy')}
  <p class="muted test-lead">Testy jako u maturity nebo zkoušky Goethe-Zertifikat: poslech, čtení s porozuměním, doplňování a gramatika. Každý test má časový limit a na konci uvidíš body, správné odpovědi i vysvětlení. Hranice úspěchu je ${PASS_PCT} %, stejně jako u maturity.</p></div>
  <div class="btn-row"><a class="btn" href="/materialy">${icon('download')} Pracovní listy a učebnice ke stažení</a></div>
  ${LEVELS.map(l => `<h2>${l} · ${LEVEL_INFO[l].name}</h2><div class="grid">${TESTS.filter(t => t.level === l).map(t => {
    const best = S.tests[t.id];
    return `<a class="tile test-tile" href="/testy/${t.id}">${tileIc('clipboard')}<h3>${esc(t.title)}</h3>
      <p>${t.parts.length} částí · ${testCount(t)} úloh · ${t.minutes} min</p>
      ${best != null ? `<span class="test-best ${best >= PASS_PCT ? 'ok' : 'bad'}">Nejlepší výsledek ${best} %</span>` : '<span class="test-best">Ještě nevyzkoušeno</span>'}</a>`;
  }).join('')}</div>`).join('')}`;
}
function pageTest(id) {
  const t = TESTS.find(x => x.id === id);
  if (!t) return notFound();
  if (!authReady) { app.innerHTML = '<p class="muted">Načítám…</p>'; return; }
  if (gateOn()) { app.innerHTML = `<div class="crumbs"><a href="/testy">Testy</a> › ${t.level}</div><h1>${esc(t.title)}</h1>` + lockCard('Testy jsou pro registrované', `Tenhle test má ${testCount(t)} úloh a ${t.minutes} minut. Na konci uvidíš body, správné odpovědi i vysvětlení. Stačí si zdarma vytvořit účet.`); return; }
  let n = 0; const items = [];
  const optBtns = (qid, opts) => `<div class="t-opts">${opts.map(o => `<button type="button" class="t-opt" data-q="${qid}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  const partsHtml = t.parts.map((p, pi) => {
    const start = n + 1;
    const body = p.items.map((it, ii) => {
      const qid = ++n;
      if (p.kind === 'tf') { items.push({ qid, pi, answer: it[1] ? 'richtig' : 'falsch', explain: it[2] });
        return `<div class="t-item" data-item="${qid}"><div class="t-q"><b>${qid}</b> ${esc(it[0])}</div>${optBtns(qid, ['richtig', 'falsch'])}<div class="t-fb"></div></div>`; }
      if (p.kind === 'match') { items.push({ qid, pi, answer: it[1], explain: '' });
        return `<div class="t-item" data-item="${qid}"><div class="t-q"><b>${qid}</b> ${esc(it[0])}</div>${optBtns(qid, p.ads.map(a => a[0]))}<div class="t-fb"></div></div>`; }
      const task = ((window.LF.testTasks || {})[t.id]?.[p.kind] || [])[ii], taskEl = task ? `<span class="t-task">${esc(task)}</span>` : '';
      if (p.kind === 'cloze') { const [opts, ex] = it; items.push({ qid, pi, answer: opts[0], explain: ex });
        return `<div class="t-item t-gapq" data-item="${qid}"><div class="t-q"><b>${qid}</b>${taskEl}</div>${optBtns(qid, shuffle(opts))}<div class="t-fb"></div></div>`; }
      const [q, opts, ex] = it; items.push({ qid, pi, answer: opts[0], explain: ex });
      return `<div class="t-item" data-item="${qid}">${taskEl}<div class="t-q"><b>${qid}</b> ${esc(q).replace(/___/g, '<span class="t-blank">_____</span>')}</div>${optBtns(qid, shuffle(opts))}<div class="t-fb"></div></div>`;
    }).join('');
    let lead = '';
    if (p.kind === 'listen') lead = `<div class="t-audio"><button class="btn primary" type="button" data-play="${pi}">${icon('play')} Přehrát nahrávku</button><span class="muted" data-left="${pi}">Můžeš přehrát ještě 2×</span><span class="muted small">${SND_NOTE}</span></div>
      <details class="t-transcript" hidden><summary>Přepis nahrávky</summary><p>${esc(p.audio)}</p></details>`;
    else if (p.kind === 'cloze') { let k = start - 1; lead = `<div class="t-text">${esc(p.text).replace(/\{\d+\}/g, () => `<span class="t-gap" data-gap="${++k}">(${k}) ______</span>`)}</div>`; }
    else if (p.kind === 'match') lead = `<div class="t-ads">${p.ads.map(a => `<div class="t-ad"><b>${a[0]}</b><span>${esc(a[1])}</span></div>`).join('')}</div>`;
    else if (p.text) lead = `<div class="t-text">${esc(p.text)}</div>`;
    return `<section class="card t-part" data-part="${pi}"><div class="t-part-head"><h2>${pi + 1}. ${esc(p.title || KIND_LABEL[p.kind])}</h2><span class="t-pts" data-pts="${pi}">${p.items.length} b.</span></div>
      <p class="t-instr">${esc(p.instr || '')}</p>${lead}<div class="t-items ${p.kind === 'cloze' ? 't-gaps' : ''}">${body}</div></section>`;
  }).join('');
  app.innerHTML = `<div class="crumbs"><a href="/testy">Testy</a> · ${t.level}</div>
  <h1>${esc(t.title)} <span class="t-lvl">${t.level}</span></h1>
  <p class="muted">${t.parts.length} částí · ${items.length} úloh · ${t.minutes} minut. Odpovědi můžeš měnit až do vyhodnocení. <a href="/materialy/testy/${t.id}.pdf" download>${icon('download')} Stáhnout test v PDF</a></p>
  <div class="t-bar"><span class="t-time">${icon('clock')} <b id="t-clock">${t.minutes}:00</b></span><span class="t-done"><b id="t-count">0</b> / ${items.length} zodpovězeno</span><button class="btn primary" id="t-submit" type="button">${icon('check')} Vyhodnotit</button></div>
  <div id="t-result"></div>
  ${partsHtml}
  <div class="btn-row t-end"><button class="btn primary big" id="t-submit2" type="button">${icon('check')} Vyhodnotit test</button></div>`;

  const ans = {}; let finished = false, left = t.minutes * 60;
  const plays = {};
  const upd = () => { $('#t-count').textContent = Object.keys(ans).length; };
  app.onclick = e => {
    const b = e.target.closest('.t-opt');
    if (b && !finished) {
      const q = b.dataset.q; ans[q] = b.dataset.v;
      $$(`.t-opt[data-q="${q}"]`).forEach(x => x.classList.toggle('sel', x === b));
      const gap = $(`.t-gap[data-gap="${q}"]`); if (gap) { gap.textContent = `(${q}) ${b.dataset.v}`; gap.classList.add('filled'); }
      upd(); return;
    }
    const pl = e.target.closest('[data-play]');
    if (pl) {
      const pi = pl.dataset.play; plays[pi] = plays[pi] || 0;
      if (!finished && plays[pi] >= 2) return;
      plays[pi]++; pl.disabled = true;
      $(`[data-left="${pi}"]`).textContent = 'Přehrávám…';
      speakLong(t.parts[pi].audio, ok => {
        if (!ok) { pl.disabled = false; plays[pi]--; $(`[data-left="${pi}"]`).textContent = 'Nahrávku se nepodařilo přehrát. Po vyhodnocení uvidíš přepis.'; return; }
        pl.disabled = !finished && plays[pi] >= 2;
        $(`[data-left="${pi}"]`).textContent = finished ? '' : plays[pi] >= 2 ? 'Nahrávku už jsi slyšel(a) dvakrát.' : 'Můžeš přehrát ještě 1×';
      });
    }
  };
  const finish = timeUp => {
    if (finished) return; finished = true; clearInterval(gameTimer);
    stopSpeech();
    const per = t.parts.map(() => 0); let ok = 0;
    items.forEach(it => {
      const v = ans[it.qid], good = v === it.answer, el = $(`[data-item="${it.qid}"]`);
      if (good) { ok++; per[it.pi]++; }
      el.classList.add(good ? 'ok' : 'bad');
      $$('.t-opt', el).forEach(x => { x.disabled = true; if (x.dataset.v === it.answer) x.classList.add('right'); else if (x.dataset.v === v) x.classList.add('wrong'); });
      const gap = $(`.t-gap[data-gap="${it.qid}"]`); if (gap) { gap.classList.add(good ? 'ok' : 'bad'); gap.textContent = `(${it.qid}) ${it.answer}`; }
      $('.t-fb', el).innerHTML = !good || it.explain ? `${good ? '' : `${v == null ? 'Bez odpovědi. ' : ''}Správně: <b>${esc(it.answer)}</b>. `}${it.explain ? esc(it.explain) : ''}` : '';
    });
    t.parts.forEach((p, pi) => { const el = $(`[data-pts="${pi}"]`); el.textContent = `${per[pi]} / ${p.items.length} b.`; el.classList.add(per[pi] / p.items.length >= PASS_PCT / 100 ? 'ok' : 'bad'); });
    $$('.t-transcript').forEach(d => d.hidden = false);
    $$('[data-play]').forEach(b => b.disabled = false); $$('[data-left]').forEach(s => s.textContent = '');
    const pct = Math.round(ok / items.length * 100), pass = pct >= PASS_PCT;
    S.tests = S.tests || {}; S.tests[t.id] = Math.max(S.tests[t.id] || 0, pct); S.xp += ok * 2; touchDay(); save();
    $('.t-bar').classList.add('done'); $('#t-submit').remove(); $('#t-submit2').parentElement.innerHTML = `<a class="btn primary" href="/testy/${t.id}">${icon('refresh')} Zkusit znovu</a><a class="btn" href="/testy">Další testy</a>`;
    $('#t-result').innerHTML = `<section class="card t-res ${pass ? 'ok' : 'bad'}">
      ${timeUp ? `<p class="feedback bad">${icon('clock')} Čas vypršel, test se vyhodnotil sám.</p>` : ''}
      <div class="t-res-top"><div class="t-score">${pct} %</div><div><h2>${pass ? 'Uspěl(a) jsi!' : 'Tentokrát to nevyšlo'}</h2><p class="muted">${ok} z ${items.length} bodů. ${pass ? pct >= 85 ? 'Výborně, tuhle úroveň máš opravdu v malíčku.' : 'Hranici ' + PASS_PCT + ' % máš za sebou. Projdi si chyby níže.' : 'Hranice úspěchu je ' + PASS_PCT + ' %. Projdi si chyby a vysvětlení níže a zkus to znovu.'}</p></div></div>
      <div class="place-bars">${t.parts.map((p, pi) => `<div><span>${esc(KIND_LABEL[p.kind])}</span><div class="progress"><div style="width:${Math.round(per[pi] / p.items.length * 100)}%"></div></div><b>${per[pi]} / ${p.items.length}</b></div>`).join('')}</div></section>`;
    $('#t-result').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const ask = () => {
    const miss = items.length - Object.keys(ans).length;
    if (miss && !confirmBox.open) { confirmBox(miss); return; }
    finish(false);
  };
  const confirmBox = miss => {
    confirmBox.open = true;
    const box = h(`<div class="t-confirm card"><p>Nemáš vyplněno <b>${miss}</b> ${miss === 1 ? 'úlohu' : miss < 5 ? 'úlohy' : 'úloh'}. Opravdu vyhodnotit?</p><div class="btn-row"><button class="btn primary" type="button">Ano, vyhodnotit</button><button class="btn ghost" type="button">Ještě ne</button></div></div>`);
    $$('button', box)[0].onclick = () => { box.remove(); finish(false); };
    $$('button', box)[1].onclick = () => { box.remove(); confirmBox.open = false; };
    $('.t-bar').after(box);
  };
  confirmBox.open = false;
  $('#t-submit').onclick = ask; $('#t-submit2').onclick = ask;
  gameTimer = setInterval(() => {
    if (!document.body.contains($('#t-clock'))) return clearInterval(gameTimer);
    left--; const el = $('#t-clock'); el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    if (left === 300) el.parentElement.classList.add('warn');
    if (left <= 0) finish(true);
  }, 1000);
}

/* ---------- materiály ke stažení ---------- */
function pageMaterials() {
  if (!authReady) { app.innerHTML = '<p class="muted">Načítám…</p>'; return; }
  if (gateOn()) { app.innerHTML = `<h1 class="h-ic">${icon('download')} Materiály ke stažení</h1>` + lockCard('Materiály jsou pro registrované', 'Učebnice A1 až B2, 59 pracovních listů z gramatiky, 90 ze slovíček a tištěné testy. Všechno v PDF a zdarma, stačí si vytvořit účet.'); return; }
  const tab = (l, list) => list.length ? `<ul class="dl-list">${list.join('')}</ul>` : '';
  const dl = (href, title, meta) => `<li><a href="${href}" download>${icon('download')}<span>${esc(title)}</span></a><small class="muted">${meta}</small></li>`;
  app.innerHTML = `<h1 class="h-ic">${icon('download')} Materiály ke stažení</h1>
  <p class="muted test-lead">Všechno v PDF, zdarma a připravené k tisku. Každý pracovní list má na konci klíč se správnými odpověďmi, takže se můžeš opravit sám (sama). Učitelé je můžou volně používat ve výuce.</p>
  <div class="dl-books">${LEVELS.map(l => `<a class="dl-book" href="/materialy/ucebnice-${l.toLowerCase()}.pdf" download><b>${l}</b><span>Učebnice ${l}</span><small>${LEVEL_INFO[l].name} · gramatika, slovíčka, cvičení a klíč</small></a>`).join('')}</div>
  <details class="dl-sec" open><summary><h2>Didaktické testy</h2></summary><p class="muted">Tištěná verze testů z <a href="/testy">online testů</a>. Poslech si pusť na webu.</p>${tab('', TESTS.map(t => dl(`/materialy/testy/${t.id}.pdf`, `${t.level}: ${t.title}`, `${testCount(t)} úloh`)))}</details>
  ${LEVELS.map(l => `<details class="dl-sec"><summary><h2>Pracovní listy ${l}</h2></summary>
    <h3>Gramatika</h3>${tab(l, GRAMMAR.filter(g => g.level === l).map(g => dl(`/materialy/gramatika/${g.id}.pdf`, g.title, 'výklad + cvičení')))}
    <h3>Slovíčka</h3>${tab(l, VOCAB.filter(v => v.level === l).map(v => dl(`/materialy/slovicka/${v.id}.pdf`, v.title, `${v.words.length} slov + cvičení`)))}</details>`).join('')}${infoHtml('materialy')}`;
}
/* ---------- články: jak se učit němčinu ---------- */
const ARTICLES = window.LF.articles || [];
function pageArticles() {
  app.innerHTML = `<h1 class="h-ic">${icon('bulb')} Jak se učit němčinu</h1><p class="muted test-lead">Rady a srovnání pro všechny, kdo se chtějí naučit německy: aplikace, weby zdarma, maturita i práce v Německu.</p>
  <div class="art-list">${ARTICLES.map(a => `<a class="card art-card" href="/nemcina/${a.id}"><b>${esc(a.title)}</b><span class="muted">${esc(a.lead)}</span></a>`).join('')}</div>`;
}
function pageArticle(id) {
  const a = ARTICLES.find(x => x.id === id);
  if (!a) return notFound();
  app.innerHTML = `<div class="crumbs"><a href="/nemcina">Jak se učit němčinu</a> › ${esc(a.title)}</div>
  <article class="art"><h1>${esc(a.title)}</h1><p class="art-lead">${esc(a.lead)}</p>${a.html}</article>
  <h2>Další články</h2><div class="art-list">${ARTICLES.filter(x => x !== a).map(x => `<a class="card art-card" href="/nemcina/${x.id}"><b>${esc(x.title)}</b></a>`).join('')}</div>`;
}
/* ---------- vyhledávání ---------- */
const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss');
let SEARCH_IDX = null;
function searchIndex() {
  if (SEARCH_IDX) return SEARCH_IDX;
  const strip = html => html.replace(/<[^>]+>/g, ' ');
  const idx = [];
  VOCAB.forEach(t => idx.push({ g: 'Témata slovíček', icon: t.icon || 'cards', title: t.title, sub: `${t.level} · ${t.words.length} slov`, href: '/slovicka/' + t.id, key: fold(t.title + ' ' + t.id), body: '' }));
  GRAMMAR.forEach(t => idx.push({ g: 'Gramatika', icon: 'book', title: t.title, sub: `${t.level} · ${t.summary}`, href: '/gramatika/' + t.id, key: fold(t.title + ' ' + t.summary), body: fold(strip(t.html)) }));
  ARTICLES.forEach(a => idx.push({ g: 'Jak se učit', icon: 'bulb', title: a.title, sub: a.lead, href: '/nemcina/' + a.id, key: fold(a.title + ' ' + a.desc), body: fold(strip(a.html)) }));
  SITU.forEach(t => idx.push({ g: 'Situace ze života', icon: t.icon || 'message', title: t.title, sub: `${t.level} · ${t.summary || ''}`, href: '/situace/' + t.id, key: fold(t.title + ' ' + (t.summary || '')), body: fold(t.dialog.map(d => d.de + ' ' + d.cz).join(' ')) }));
  (window.LF.tests || []).forEach(t => idx.push({ g: 'Testy', icon: 'clipboard', title: `${t.level}: ${t.title}`, sub: 'Didaktický test', href: '/testy/' + t.id, key: fold(t.title + ' test'), body: fold(t.parts.map(p => (p.text || '') + ' ' + (p.audio || '')).join(' ')) }));
  if (window.GEO) {
    window.GEO.countries.forEach(c => idx.push({ g: 'Zeměpis', icon: 'globe', title: c.cz, sub: c.de, href: '/zemepis/' + c.id, key: fold(c.cz + ' ' + c.de + ' ' + c.capital), body: '' }));
    GEO_TOPICS.forEach(t => idx.push({ g: 'Zeměpis', icon: t.icon || 'globe', title: t.title, sub: t.summary || '', href: '/zemepis/t/' + t.id, key: fold(t.title), body: '' }));
  }
  [['/nemecko', 'Život v Německu: co tě překvapí', 'sparkle'], ['/nemecko/kviz', 'Kvíz: Přežil(a) bys v Německu?', 'trophy']].forEach(([href, title, ic]) => idx.push({ g: 'Život v Německu', icon: ic, title, sub: 'I pro ty, kdo se německy neučí', href, key: fold(title + ' nemecko zivot zajimavosti kviz'), body: fold(DE_LIFE.facts.map(f => f.title + ' ' + f.text + ' ' + f.de).join(' ')) }));
  GAMES.forEach(g => idx.push({ g: 'Hry', icon: g.icon, title: g.title, sub: g.desc, href: '/hry/' + g.id, key: fold(g.title + ' hra hry'), body: fold(g.desc) }));
  [['/cviceni', 'Procvičování', 'target'], ['/testy', 'Didaktické testy', 'clipboard'], ['/materialy', 'Materiály ke stažení (PDF)', 'download'], ['/kalendar', 'Doučování 1 na 1', 'calendar'], ['/slovesa', 'Tabulka sloves', 'table'], ['/foto-prekladac', 'Vyfoť a přelož: překladač z fotky', 'camera'], ['/slovicka/moje', 'Moje slovíčka', 'bookmark'], ['/test-urovne', 'Rozřazovací test', 'target'], ['/o-projektu', 'O projektu', 'heart']]
    .forEach(([href, title, ic]) => idx.push({ g: 'Stránky', icon: ic, title, sub: '', href, key: fold(title + ' pdf ucebnice pracovni listy stazeni'.repeat(href === '/materialy' ? 1 : 0)), body: '' }));
  const seen = new Set();
  VOCAB.forEach(t => t.words.forEach(w => { const k = w.de.toLowerCase(); if (seen.has(k)) return; seen.add(k); idx.push({ g: 'Slovíčka', word: w, topic: t, href: '/slovicka/' + t.id, key: fold(w.de.replace(/^(der|die|das) /, '') + ' | ' + w.cz), body: '' }); }));
  if (!window.LF.full) return idx;
  return SEARCH_IDX = idx;
}
function searchAll(q) {
  const f = fold(q).trim(); if (f.length < 2) return [];
  const terms = f.split(/\s+/).filter(Boolean);
  const res = [];
  for (const e of searchIndex()) {
    let sc = 0;
    for (const t of terms) {
      const re = new RegExp('(^|[^a-z])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      if (e.key.startsWith(t)) sc += 10; else if (re.test(e.key)) sc += 7; else if (e.key.includes(t)) sc += 4; else if (e.body && e.body.includes(t)) sc += 1; else { sc = 0; break; }
    }
    if (sc) res.push([sc + (e.word ? 0 : 2), e]);
  }
  res.sort((a, b) => b[0] - a[0]);
  const groups = new Map();
  for (const [, e] of res) { if (!groups.has(e.g)) groups.set(e.g, []); const l = groups.get(e.g); if (l.length < (e.g === 'Slovíčka' ? 40 : 12)) l.push(e); }
  const best = new Map(); for (const [sc, e] of res) if (!best.has(e.g)) best.set(e.g, sc + (e.g === 'Témata slovíček' ? 3 : e.g === 'Slovíčka' ? 1 : 0));
  return [...groups.keys()].sort((a, b) => best.get(b) - best.get(a)).map(g => [g, groups.get(g)]);
}
function searchResultsHtml(q) {
  const groups = searchAll(q);
  if (fold(q).trim().length < 2) return `<p class="muted srch-hint">Napiš aspoň dvě písmena. Hledat můžeš česky i německy, třeba <b>sport</b>, <b>Wohnung</b>, <b>perfektum</b> nebo <b>u lékaře</b>.</p>`;
  if (!groups.length) return `<p class="muted srch-hint">Pro „${esc(q)}“ jsem nic nenašel. Zkus jiné slovo nebo kratší tvar.</p>`;
  return groups.map(([g, list]) => `<section class="srch-g"><h3>${esc(g)} <span>${list.length}${list.length >= (g === 'Slovíčka' ? 40 : 12) ? '+' : ''}</span></h3>${g === 'Slovíčka'
    ? `<div class="srch-words">${list.map(e => `<a href="${e.href}" class="srch-w"><span>${colorWord(e.word.de, e.word.pl)}</span><em>${esc(e.word.cz)}</em><small>${esc(e.topic.title)}</small></a>`).join('')}</div>`
    : `<div class="srch-list">${list.map(e => `<a href="${e.href}">${icon(e.icon)}<span><b>${esc(e.title)}</b>${e.sub ? `<small>${esc(e.sub)}</small>` : ''}</span></a>`).join('')}</div>`}</section>`).join('');
}
function openSearch(initial = '') {
  let ov = $('#srch');
  if (!ov) {
    ov = h(`<div id="srch" class="srch-ov" role="dialog" aria-modal="true" aria-label="Hledat"><div class="srch-box">
      <div class="srch-top">${icon('search')}<input type="text" enterkeyhint="search" placeholder="Hledat slovíčka, gramatiku, témata…" autocomplete="off" spellcheck="false"><button class="srch-x" aria-label="Zavřít">${icon('x')}</button></div>
      <div class="srch-res"></div></div></div>`);
    document.body.append(ov);
    const inp = $('input', ov), res = $('.srch-res', ov);
    let tm = 0;
    inp.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { res.innerHTML = searchResultsHtml(inp.value); }, 80); };
    inp.onkeydown = e => { if (e.key === 'Enter') { const a = $('a', res); if (a) { e.preventDefault(); a.click(); } } };
    ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('.srch-x') || e.target.closest('a[href]')) closeSearch(); });
  }
  ov.classList.add('open'); document.body.classList.add('srch-lock');
  const inp = $('input', ov); inp.value = initial; $('.srch-res', ov).innerHTML = searchResultsHtml(initial);
  setTimeout(() => inp.focus(), 20);
  if (!window.LF.full) loadWords().then(() => { if (ov.classList.contains('open')) $('.srch-res', ov).innerHTML = searchResultsHtml(inp.value); }, () => {});
}
function closeSearch() { const ov = $('#srch'); if (ov) ov.classList.remove('open'); document.body.classList.remove('srch-lock'); }
document.addEventListener('click', e => { if (e.target.closest('.search-btn')) { e.preventDefault(); openSearch(); } });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSearch();
  const typing = /input|textarea|select/i.test(document.activeElement?.tagName || '') || document.activeElement?.isContentEditable;
  if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); openSearch(); }
});
function pageSearch() {
  const q = new URLSearchParams(location.search).get('q') || '';
  app.innerHTML = `<h1 class="h-ic">${icon('search')} Hledání</h1><div class="srch-page"><input type="search" class="answer-input" value="${esc(q)}" placeholder="Hledat slovíčka, gramatiku, témata…"></div><div class="srch-res">${searchResultsHtml(q)}</div>`;
  const inp = $('.srch-page input'), res = $('.srch-res', app);
  inp.oninput = () => { res.innerHTML = searchResultsHtml(inp.value); history.replaceState(null, '', '/hledat' + (inp.value ? '?q=' + encodeURIComponent(inp.value) : '')); };
  inp.focus();
}

/* ---------- Slovní fotbal ---------- */
function gameWordChain(root) {
  const base = c => ({ 'ä': 'a', 'ö': 'o', 'ü': 'u', 'ß': 's' }[c] || c);
  const norm = de => de.replace(/^(der|die|das) /, '').replace(/\s*\(.*?\)\s*/g, '').trim();
  const dict = new Map();
  allWords().forEach(w => { const b = norm(w.de); if (/^[A-Za-zÄÖÜäöüß]{2,}$/.test(b) && !dict.has(b.toLowerCase())) dict.set(b.toLowerCase(), { ...w, bare: b }); });
  const levelSet = new Set(allWords(S.level).map(w => norm(w.de).toLowerCase()));
  const startsWith = new Map();
  for (const [k, w] of dict) { const c = base(k[0]); if (!startsWith.has(c)) startsWith.set(c, []); startsWith.get(c).push(w); }
  const lastLetter = word => { const s = word.toLowerCase(); for (let i = s.length - 1; i >= 0; i--) { const c = base(s[i]); if ((startsWith.get(c) || []).length > 5) return c; } return 'a'; };
  const used = new Set(), chain = [];
  let need = '', score = 0, hints = 3, left = 0, over = false;
  const TURN = 25;
  const cpuPick = letter => {
    const opts = (startsWith.get(letter) || []).filter(w => !used.has(w.bare.toLowerCase()));
    const easy = opts.filter(w => levelSet.has(w.bare.toLowerCase()));
    const list = easy.length ? easy : opts;
    return list.length ? list[Math.random() * list.length | 0] : null;
  };
  const chip = (w, who) => { const art = isNoun(w) ? w.de.slice(0, 3) : '', ll = lastLetter(w.bare);
    const k = w.bare.toLowerCase().lastIndexOf(w.bare.toLowerCase().split('').reverse().find(c => base(c) === ll) || '');
    const shown = k >= 0 ? `${esc(w.bare.slice(0, k))}<u>${esc(w.bare.slice(k, k + 1))}</u>${esc(w.bare.slice(k + 1))}` : esc(w.bare);
    return `<div class="wf-pass ${who}"><span class="wf-who">${who === 'me' ? 'Ty' : 'Počítač'}</span><b>${art ? `<i class="${{ der: 'm', die: 'f', das: 'n' }[art]}">${art}</i> ` : ''}${shown}</b><em>${esc(w.cz)}</em></div>`; };
  const play = (w, who) => { used.add(w.bare.toLowerCase()); chain.push([w, who]); need = lastLetter(w.bare); };
  const draw = (msg, cls) => {
    root.innerHTML = `<div class="game card wf">
      <div class="g-bar"><span>${icon('clock')} <b class="wf-t">${left}</b> s</span><span class="g-score">⚽ <b>${score}</b> ${score === 1 ? 'přihrávka' : score < 5 && score ? 'přihrávky' : 'přihrávek'}</span></div>
      <div class="wf-pitch"><div class="wf-chain">${chain.slice(-6).map(([w, who]) => chip(w, who)).join('')}</div></div>
      <div class="wf-need">Tvoje slovo musí začínat na <span class="wf-letter">${need.toUpperCase()}</span></div>
      <form class="wf-form"><input class="answer-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Napiš německé slovo na ${need.toUpperCase()}…"><button class="btn primary">${icon('right')} Přihrát</button></form>
      <div class="umlauts-slot"></div>
      <div class="feedback ${msg ? cls : 'hidden'}">${msg || ''}</div>
      <div class="btn-row" style="justify-content:center"><button class="btn wf-hint" ${hints ? '' : 'disabled'}>${icon('bulb')} Nápověda (${hints})</button><button class="btn ghost wf-quit">Vzdávám</button></div></div>`;
    const inp = $('input', root); $('.umlauts-slot', root).replaceWith(umlautBar(inp));
    $('.wf-form', root).onsubmit = e => { e.preventDefault(); submit(inp.value); };
    $('.wf-hint', root).onclick = () => { if (!hints) return; const w = cpuPick(need); if (!w) return; hints--; draw(`${icon('bulb')} Zkus slovo s významem <b>${esc(w.cz)}</b>, začíná na <b>${esc(w.bare.slice(0, 2))}…</b>`, 'ok'); };
    $('.wf-quit', root).onclick = () => end('Vzdal(a) jsi to.');
    setTimeout(() => inp.focus(), 20);
  };
  const tick = () => { left--; const t = $('.wf-t', root); if (t) { t.textContent = left; t.parentElement.classList.toggle('warn', left <= 5); } if (left <= 0) end('Vypršel čas.'); };
  const startTurn = (msg, cls) => { clearInterval(gameTimer); left = TURN; draw(msg, cls); gameTimer = setInterval(tick, 1000); };
  const submit = raw => {
    if (over) return;
    const v = raw.trim().replace(/^(der|die|das)\s+/i, '').toLowerCase();
    if (!v) return;
    const w = dict.get(v);
    const fb = $('.feedback', root), bad = m => { fb.className = 'feedback bad'; fb.innerHTML = icon('x') + ' ' + m; $('input', root).select(); };
    if (base(v[0]) !== need) return bad(`Slovo musí začínat na <b>${need.toUpperCase()}</b>.`);
    if (used.has(v)) return bad('Tohle slovo už ve hře padlo.');
    if (!w) return bad('Tohle slovo ve slovníku webu nemám. Zkus jiné.');
    play(w, 'me'); score++; S.xp += 2; touchDay(); speak(w.de);
    const cpu = cpuPick(need);
    if (!cpu) { score += 5; return end(`Počítač nenašel slovo na ${need.toUpperCase()}. Gól! +5 bodů.`, true); }
    play(cpu, 'cpu');
    startTurn(`${icon('check')} Dobrá přihrávka! Počítač vrací: <b>${esc(cpu.bare)}</b>`, 'ok');
  };
  const end = (why, win) => {
    if (over) return; over = true; clearInterval(gameTimer);
    const res = gameBest('slovni-fotbal', score);
    const words = chain.map(c => c[0]);
    root.innerHTML = `<div class="game card result"><div class="big">${win ? '⚽ ' : ''}${score}</div><p>${esc(why)} ${score ? `Zahrál(a) jsi ${score} ${score === 1 ? 'slovo' : score < 5 ? 'slova' : 'slov'}.` : ''}</p>${fmtBest('slovni-fotbal', res)}
      <div class="g-board" data-g="slovni-fotbal"><h3>${icon('trophy')} Nejlepší z webu</h3><div></div></div>
      <div class="btn-row" style="justify-content:center"><button class="btn primary again">${icon('refresh')} Hrát znovu</button></div>
      ${words.length ? `<div class="mistakes"><h3>Slova z této hry</h3>${wordTable(words)}</div>` : ''}</div>`;
    $('.again', root).onclick = () => gameWordChain(root); addSpeakers(root);
  };
  gameCleanup();
  root.innerHTML = `<div class="game card wf-intro"><p><b>Jak se hraje:</b> počítač začne slovem a ty mu „přihraješ“ německé slovo, které začíná na jeho <b>poslední písmeno</b>. Pak je na řadě zase on. Na každé slovo máš ${TURN} sekund, slovo se nesmí opakovat a u podstatných jmen nemusíš psát člen. Ä, Ö, Ü počítáme jako A, O, U.</p>
    <p class="muted">Za každé slovo dostaneš bod. Když počítač nenajde odpověď, dáváš gól a máš +5 bodů.</p><div class="btn-row" style="justify-content:center"><button class="btn primary big wf-go">${icon('play')} Výkop!</button></div></div>`;
  $('.wf-go', root).onclick = () => { const first = cpuPick('abdfghklmrst'[Math.random() * 12 | 0]); play(first, 'cpu'); startTurn(); };
}
function pageLegal(id) {
  const d = (window.LF.legal || {})[id]; if (!d) return notFound();
  app.innerHTML = `<article class="art legal"><h1>${esc(d.title)}</h1><p class="art-lead">${esc(d.lead)}</p>${d.html}</article>`;
}
let isNotFound = false;
function notFound() { isNotFound = true; app.innerHTML = `<h1>Stránka nenalezena</h1><p><a href="/">Zpět na úvod</a></p>`; }
/* neexistující adresa vrací ze serveru úvodní stránku (200), proto ji vyhledávačům označíme noindex */
function setNoindex(on) {
  let r = $('meta[name="robots"][data-nf]');
  if (on && !r) { r = document.createElement('meta'); r.name = 'robots'; r.content = 'noindex'; r.dataset.nf = '1'; document.head.appendChild(r); }
  if (!on && r) r.remove();
}

/* ---------- router ---------- */
let routeTok = 0;
function route() {
  const tok = ++routeTok;
  if (!window.LF.full && !WORDLESS.has(curParts()[0])) {
    document.documentElement.classList.add('lf-loading');
    loadWords().then(() => { document.documentElement.classList.remove('lf-loading'); if (tok === routeTok) route(); }, () => {
      document.documentElement.classList.remove('lf-loading');
      if (tok !== routeTok) return;
      app.innerHTML = `<div class="card"><h1>Stránku se nepodařilo načíst</h1><p>Zkontroluj připojení k internetu a zkus to znovu.</p><p><button class="btn primary" id="lf-retry">Zkusit znovu</button></p></div>`;
      $('#lf-retry').onclick = () => route();
    });
    return;
  }
  document.documentElement.classList.remove('lf-loading');
  gameCleanup();
  isNotFound = false;
  const parts = curParts();
  const [page, a, b] = parts;
  const navKey = { slovesa: 'cviceni', pokrok: 'ucet', odmeny: 'ucet', materialy: 'testy', nemecko: 'zemepis', 'foto-prekladac': 'slovicka' }[page] || page || 'home';
  $$('.nav a, .account-btn').forEach(x => x.classList.toggle('active', x.dataset.nav === navKey));
  $('.nav').classList.remove('open');
  stopSpeech();
  closeSearch();
  switch (page) {
    case undefined: pageHome(); break;
    case 'gramatika': a ? pageGrammar(a) : pageGrammarList(); break;
    case 'slovicka': a ? pageVocab(a, b) : pageVocabList(); break;
    case 'cviceni': pageTrainers(a); break;
    case 'testy': a ? pageTest(a) : pageTestList(); break;
    case 'materialy': pageMaterials(); break;
    case 'nemcina': a ? pageArticle(a) : pageArticles(); break;
    case 'hledat': pageSearch(); break;
    case 'hry': pageGames(a); break;
    case 'test-urovne': pagePlacement(new URLSearchParams(location.search).has('vitej')); break;
    case 'situace': a ? pageSituation(a) : pageSituationsList(); break;
    case 'kalendar': a === 'sprava' ? pageAdmin() : pageCalendar(); break;
    case 'ucet': pageAccount(); break;
    case 'slovesa': pageVerbs(); break;
    case 'pokrok': pageProgress(); break;
    case 'plan': pagePlan(); break;
    case 'odmeny': a ? notFound() : pageRewards(); break;
    case 'znacka': pageBrand(); break;
    case 'o-projektu': pageAbout(); break;
    case 'diskuze': pageForum(); break;
    case 'foto-prekladac': a ? notFound() : pageFoto(); break;
    case 'nemecko': a === 'kviz' ? pageDeQuiz() : pageGermany(); break;
    case 'ochrana-soukromi': case 'podminky': case 'impressum': a ? notFound() : pageLegal(page); break;
    case 'zemepis': a === 'kviz' ? pageGeoQuiz() : a === 't' ? pageGeoTopic(b) : a ? pageGeoCountry(a) : pageGeoList(); break;
    default: notFound();
  }
  updateMeta(parts);
  setNoindex(isNotFound);
  if (isNotFound) document.title = 'Stránka nenalezena | LangFanatic';
  ping();
  rankParty();
  window.scrollTo(0, 0);
  if (app.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) app.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' });
}
/* Adresy jsou normální cesty (/slovicka/jidlo), aby je našel Google.
   Staré odkazy s mřížkou (#/slovicka/jidlo) se převedou na nové. */
const fromHash = () => { if (location.hash.startsWith('#/')) { history.replaceState(null, '', '/' + location.hash.slice(2).replace(/^\/+/, '')); return true; } };
fromHash();
window.addEventListener('popstate', route);
/* „Přeskočit na obsah“ jen přesune klávesnici, stránka se nesmí překreslit (rozdělaný test by se ztratil). */
$('.skip')?.addEventListener('click', e => { e.preventDefault(); app.focus(); app.scrollIntoView(); });
window.addEventListener('hashchange', () => { if (fromHash()) route(); });
document.addEventListener('click', e => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest('a[href]'); if (!a || a.target || a.hasAttribute('download')) return;
  const href = a.getAttribute('href');
  if (!href.startsWith('/') || href.startsWith('//') || /^\/(api|js|css|brand)\//.test(href) || /\.[a-z0-9]+$/i.test(href.split('?')[0])) return;
  e.preventDefault(); go(href);
});
/* ---------- Diskuze: veřejná nástěnka ---------- */
const FORUM_TOPICS = { otazka: 'Otázka', tip: 'Tip', pokec: 'Pokec', hledam: 'Hledám parťáka' };
let forumTopic = '';
function agoCz(iso) {
  const s = (Date.now() - new Date(iso)) / 1000;
  if (s < 60) return 'právě teď';
  if (s < 3600) return `před ${Math.floor(s / 60)} min`;
  if (s < 86400) return `před ${Math.floor(s / 3600)} h`;
  const d = Math.floor(s / 86400);
  if (d === 1) return 'včera';
  if (d < 7) return `před ${d} dny`;
  return new Date(iso).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric' });
}
const forumText = t => esc(t).replace(/\n/g, '<br>');
const forumAv = a => a.avatar ? `<img class="fp-av" src="${esc(a.avatar)}" alt="Profilový obrázek" referrerpolicy="no-referrer">` : `<span class="fp-av">${esc((a.name[0] || '?').toUpperCase())}</span>`;
function forumPost(p, reply) {
  const admin = ME && ME.admin;
  return `<article class="fp ${reply ? 'fp-reply' : ''}" data-id="${p.id}">
    ${forumAv(p.author)}
    <div class="fp-main">
      <div class="fp-head"><b>${esc(p.author.name)}</b>${!reply ? `<span class="fp-tag t-${esc(p.topic)}">${esc(FORUM_TOPICS[p.topic] || 'Pokec')}</span>` : ''}<span class="fp-time" title="${esc(new Date(p.at).toLocaleString('cs-CZ'))}">${agoCz(p.at)}</span>${admin && p.reports ? `<span class="fp-rep">nahlášeno ${p.reports}×</span>` : ''}</div>
      <div class="fp-body">${forumText(p.body)}</div>
      <div class="fp-act">
        <button class="fp-like ${p.liked ? 'on' : ''}" data-like="${p.id}" aria-pressed="${p.liked}" title="Líbí se mi">${icon('heart')}<span>${p.likes || ''}</span></button>
        ${!reply ? `<button data-reply="${p.id}">Odpovědět${p.replies && p.replies.length ? ` (${p.replies.length})` : ''}</button>` : ''}
        ${p.mine || admin ? `<button data-del="${p.id}">Smazat</button>` : ''}
        ${ME && !p.mine ? `<button data-report="${p.id}" class="fp-muted">Nahlásit</button>` : ''}
      </div>
      ${!reply ? `<div class="fp-replies">${(p.replies || []).map(r => forumPost(r, true)).join('')}</div><div class="fp-rform" hidden></div>` : ''}
    </div>
  </article>`;
}
function forumComposer(parent) {
  if (!ME) return `<div class="fc-login">${icon('users')}<span>Číst může každý. Psát můžeš, když se <a href="/ucet">přihlásíš</a> (zabere to minutu).</span></div>`;
  return `<form class="fc" data-parent="${parent || ''}">
    ${parent ? '' : `<div class="fc-top">${forumAv({ name: ME.name, avatar: ME.avatar })}<div class="fc-topics">${Object.entries(FORUM_TOPICS).map(([k, v]) => `<label><input type="radio" name="topic" value="${k}" ${k === 'otazka' ? 'checked' : ''}><span>${v}</span></label>`).join('')}</div></div>`}
    <textarea name="body" rows="${parent ? 2 : 3}" maxlength="1500" placeholder="${parent ? 'Napiš odpověď…' : 'Na co se chceš zeptat, co chceš poradit, nebo jen tak říct?'}" required></textarea>
    <div class="fc-bot"><span class="muted small fc-msg"></span><button class="btn primary small">${parent ? 'Odpovědět' : 'Přidat příspěvek'}</button></div>
  </form>`;
}
async function pageForum() {
  app.innerHTML = `<div class="forum">
    <div class="forum-head">
      <h1>Diskuze</h1>
      <p class="h-lead">Místo pro všechny, kdo se učí němčinu. Zeptej se na něco, co ti nejde, poraď ostatním, nebo si najdi parťáka na učení.</p>
    </div>
    <div class="forum-cols">
      <div class="forum-main">
        <div class="forum-new">${forumComposer()}</div>
        <div class="forum-filter">${[['', 'Vše'], ...Object.entries(FORUM_TOPICS)].map(([k, v]) => `<button data-topic="${k}" class="${forumTopic === k ? 'on' : ''}">${v}</button>`).join('')}</div>
        <div id="fposts"><p class="muted">Načítám…</p></div>
        <div id="fmore"></div>
      </div>
      <aside class="forum-side">
        <div class="trio-box"><h3>Pár pravidel</h3><ul class="forum-rules">
          <li>Buď slušný(á), každý někdy začínal.</li>
          <li>Žádná reklama ani spam.</li>
          <li>Nepiš sem osobní údaje (telefon, adresu).</li>
          <li>Nevhodný příspěvek nahlas. Po třech nahlášeních zmizí.</li></ul></div>
        <div class="trio-box"><h3>Tip</h3><p>Napsal(a) jsi německou větu a nevíš, jestli je správně? Dej ji sem jako <b>Otázku</b> a někdo ti ji opraví.</p></div>
      </aside>
    </div></div>`;
  const list = $('#fposts'), more = $('#fmore');
  const load = async before => {
    let d;
    try { d = await jfetch(`/api/forum?${forumTopic ? 'topic=' + forumTopic + '&' : ''}${before ? 'before=' + before : ''}`); }
    catch (e) { list.innerHTML = `<p class="muted">Diskuzi se nepodařilo načíst. ${esc(e.message || '')}</p>`; return; }
    if (d.offline) { list.innerHTML = '<p class="muted">Diskuze funguje jen na webu langfanatic.eu.</p>'; return; }
    const html = d.posts.map(p => forumPost(p)).join('');
    if (before) list.insertAdjacentHTML('beforeend', html);
    else list.innerHTML = html || `<div class="forum-empty"><b>Zatím je tu ticho.</b><br>Napiš první příspěvek a rozjeď to.</div>`;
    more.innerHTML = d.more ? `<button class="btn" id="fmorebtn">Starší příspěvky</button>` : '';
    if (d.more) $('#fmorebtn').onclick = () => load(d.posts[d.posts.length - 1].id);
  };
  const submit = async form => {
    const msg = $('.fc-msg', form), btn = $('button', form);
    const body = form.body.value.trim(); if (!body) return;
    btn.disabled = true; msg.textContent = '';
    try {
      const r = await jfetch('/api/forum', { method: 'POST', body: JSON.stringify({ body, topic: form.topic ? form.topic.value : undefined, parent_id: form.dataset.parent || undefined }) });
      if (r.offline) throw new Error('Diskuze funguje jen na webu langfanatic.eu.');
      form.body.value = ''; await load();
    } catch (e) { msg.textContent = e.message; }
    btn.disabled = false;
  };
  const root = $('.forum');
  root.addEventListener('submit', e => { const f = e.target.closest('.fc'); if (f) { e.preventDefault(); submit(f); } });
  root.addEventListener('click', async e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.closest('.forum-filter')) { forumTopic = t.dataset.topic; $$('.forum-filter button').forEach(b => b.classList.toggle('on', b === t)); list.innerHTML = '<p class="muted">Načítám…</p>'; return load(); }
    if (t.dataset.like) {
      if (!ME) { location.href = '/ucet'; return; }
      try { const r = await jfetch(`/api/forum/${t.dataset.like}/like`, { method: 'POST' }); t.classList.toggle('on', r.liked); $('span', t).textContent = r.likes || ''; } catch (_) {}
    }
    if (t.dataset.reply) {
      if (!ME) { location.href = '/ucet'; return; }
      const box = $(`.fp[data-id="${t.dataset.reply}"] > .fp-main > .fp-rform`);
      box.hidden = !box.hidden; if (!box.innerHTML) box.innerHTML = forumComposer(t.dataset.reply);
      if (!box.hidden) $('textarea', box).focus();
    }
    if (t.dataset.del && confirm('Opravdu smazat tento příspěvek?')) {
      try { await jfetch(`/api/forum/${t.dataset.del}`, { method: 'DELETE' }); await load(); } catch (err) { alert(err.message); }
    }
    if (t.dataset.report && confirm('Nahlásit tento příspěvek jako nevhodný?')) {
      try { await jfetch(`/api/forum/${t.dataset.report}/report`, { method: 'POST' }); t.textContent = 'Nahlášeno'; t.disabled = true; } catch (err) { alert(err.message); }
    }
  });
  load();
}

/* úvodní stránka: poslední příspěvky z diskuze (když nějaké jsou) */
async function homeForum() {
  const box = $('#hforum'); if (!box) return;
  let d; try { d = await jfetch('/api/forum'); } catch (_) { return; }
  if (!d || d.offline || !d.posts || !d.posts.length || !$('#hforum')) return;
  box.innerHTML = d.posts.slice(0, 3).map(p => `<a class="hf" href="/diskuze">${forumAv(p.author)}<span><span class="hf-meta"><b>${esc(p.author.name)}</b> <span class="muted">· ${agoCz(p.at)}${p.replies.length ? ` · ${p.replies.length} ${p.replies.length === 1 ? 'odpověď' : p.replies.length < 5 ? 'odpovědi' : 'odpovědí'}` : ''}</span></span><span class="hf-body">${esc(p.body.length > 140 ? p.body.slice(0, 140) + '…' : p.body)}</span></span></a>`).join('');
}

/* ---------- Návštěvnost: anonymní počítadlo a mapa v adminu ---------- */
function countVisit() {
  try {
    if (/^(localhost|127\.)/.test(location.hostname)) return;
    /* Počítá se jen příchod odjinud. V prohlížeči se kvůli tomu nic neukládá, takže není potřeba souhlas s cookies. */
    const nav = performance.getEntriesByType('navigation')[0];
    if ((nav && nav.type !== 'navigate') || document.referrer.startsWith(location.origin + '/')) return;
    fetch('/api/hit', { method: 'POST', keepalive: true }).catch(() => {});
  } catch {}
}
let czMapReady;
function loadCzMap() {
  return czMapReady ??= new Promise((ok, bad) => {
    if (window.LF_CZMAP) return ok(window.LF_CZMAP);
    const s = document.createElement('script');
    s.src = '/js/czmap.js?v=1'; s.onload = () => ok(window.LF_CZMAP); s.onerror = () => { czMapReady = null; bad(new Error('Mapu se nepodařilo načíst.')); };
    document.head.appendChild(s);
  });
}
/* Mapa návštěv jen pro Česko: tečky a seznam měst z ČR, ze zahraničí jen souhrnný řádek. */
async function loadVisitMap(box, headers = {}, days = 30) {
  if (!box) return;
  box.innerHTML = `<p class="muted">Načítám mapu návštěv…</p>`;
  try {
    const [d, M] = await Promise.all([api('/api/admin/visits?days=' + days, { headers }), loadCzMap()]);
    const total = d.places.reduce((a, x) => a + x.n, 0);
    const cz = d.places.filter(x => x.country === 'CZ'), czTotal = cz.reduce((a, x) => a + x.n, 0);
    let names; try { names = new Intl.DisplayNames(['cs'], { type: 'region' }); } catch { names = { of: c => c }; }
    const cname = c => { try { return c && c !== '??' ? names.of(c) : 'neznámá země'; } catch { return c; } };
    const my = lat => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360));
    const Y1 = my(M.b1), Y0 = my(M.b0);
    const P = (lon, lat) => [(lon - M.l0) / (M.l1 - M.l0) * M.w, (Y1 - my(lat)) / (Y1 - Y0) * M.h];
    const max = Math.max(1, ...cz.map(x => x.n));
    const inMap = cz.filter(x => x.lat != null && x.lon >= M.l0 && x.lon <= M.l1 && x.lat >= M.b0 && x.lat <= M.b1);
    const dots = inMap.slice().sort((a, b) => b.n - a.n).map(x => {
      const [cx, cy] = P(x.lon, x.lat), r = 5 + Math.sqrt(x.n / max) * 20;
      return `<circle class="vm-dot" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}"><title>${esc(x.city || 'Neznámé město')}: ${x.n}×</title></circle>`;
    }).join('');
    const labels = M.kraje.map(k => `<text class="vm-kraj" x="${k.x}" y="${k.y}">${esc(k.n)}</text>`).join('');
    const byC = {};
    d.places.filter(x => x.country !== 'CZ').forEach(x => { byC[x.country] = (byC[x.country] || 0) + x.n; });
    const abroad = Object.entries(byC).sort((a, b) => b[1] - a[1]), abroadTotal = total - czTotal;
    const cities = cz.filter(x => x.city).slice(0, 10);
    const pmax = Math.max(1, ...d.perDay.map(x => x.n));
    const perDay = [...Array(14)].map((_, k) => { const dt = addDays(new Date(), k - 13), key = ymd(dt); return { dt, n: (d.perDay.find(x => x.d === key) || {}).n || 0 }; });
    const list = rows => `<ul class="st-last">${rows.map(([a, n]) => `<li><b>${esc(a)}</b><span class="muted">${n}× (${Math.round(n / Math.max(1, czTotal) * 100)} %)</span></li>`).join('')}</ul>`;
    box.innerHTML = `<h3 class="st-h" data-tip="Každá návštěva se započítá jednou za otevření webu v prohlížeči. Neukládá se IP adresa ani nic, podle čeho by šel člověk poznat, jen město a země, které hlásí Cloudflare." tabindex="0">Odkud lidi chodí na web (Česko)</h3>
      <div class="vm-tabs">${[7, 30, 90].map(n => `<button class="vm-b${n === days ? ' on' : ''}" data-vd="${n}">${n} dní</button>`).join('')}<span class="muted small">${czTotal} návštěv z Česka</span></div>
      <div class="vm-map"><svg viewBox="0 0 ${M.w} ${M.h}" role="img" aria-label="Mapa návštěv v Česku"><path class="vm-land" d="${M.d}"/><path class="vm-mesh" d="${M.mesh}"/>${labels}${dots}</svg></div>
      ${abroadTotal ? `<p class="muted small">Ze zahraničí: ${abroadTotal} návštěv (${esc(abroad.slice(0, 5).map(([c, n]) => cname(c) + ' ' + n).join(', '))}${abroad.length > 5 ? ', …' : ''}).</p>` : ''}
      ${czTotal ? `<h3>Města</h3>${list(cities.map(x => [x.city, x.n]))}`
      : `<p class="muted">Z Česka tu zatím nic není. Mapa se bude plnit postupně.</p>`}
      <h3 class="st-h" data-tip="Každý sloupec je jeden den. Výška ukazuje, kolikrát někdo otevřel web (ze všech zemí)." tabindex="0">Návštěvy po dnech (posledních 14 dní)</h3><div class="st-bars">${perDay.map(x => `<div class="st-bar" title="${x.dt.getDate()}. ${x.dt.getMonth() + 1}.: ${x.n}"><span style="height:${Math.max(x.n ? 8 : 2, x.n / pmax * 100)}%"></span><small>${x.dt.getDate()}.</small></div>`).join('')}</div>`;
    box.querySelectorAll('[data-vd]').forEach(b => b.onclick = () => loadVisitMap(box, headers, Number(b.dataset.vd)));
  } catch (e) { box.innerHTML = `<p class="muted">Mapu návštěv se nepodařilo načíst. ${esc(e.message || '')}</p>`; }
}
countVisit();
renderLevelSwitch(); renderAccountBtn(); renderNavMenus(); route(); initAuth(); initSkyline();
})();

/* Přepínač světlého / tmavého režimu – volba se pamatuje v prohlížeči */
document.addEventListener('click', e => {
  if (!e.target.closest('.theme-btn')) return;
  const root = document.documentElement;
  const cur = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const next = cur === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('lf-theme', next); } catch (_) {}
});
