/* js/icons.js */
/* LangFanatic – sada ikon (24×24, tah 2 px, zaoblené konce) */
(() => {
const P = {
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  book:'<path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2v0a2 2 0 0 0 2 2h14"/><path d="M8 7h8M8 11h5"/>',
  cards:'<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  camera:'<path d="M4 8h3.5L9 5h6l1.5 3H20a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/>',
  chart:'<path d="M3 21h18"/><path d="M6 17v-5M11 17V7M16 17v-8M21 17V4"/>',
  volume:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  right:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  left:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  flame:'<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2-5 1 1 1.5 2 1.5 3 1.5-1.5 2-4.5 1.5-8z"/>',
  star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/>',
  bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/><path d="m9 10 2 2 4-4"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  download:'<path d="M12 4v12M6 10l6 6 6-6M4 20h16"/>',
  upload:'<path d="M12 20V8M6 14l6-6 6 6M4 4h16"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  shuffle:'<path d="M3 7h3c5 0 7 10 12 10h3M3 17h3c2 0 3.5-1.5 4.5-3.5M13.5 10C14.5 8.5 16 7 18 7h3M18 4l3 3-3 3M18 14l3 3-3 3"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  quiz:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  clipboard:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4M9 10h6M9 14h6M9 18h3"/>',
  dice:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8h.01M16 16h.01M12 12h.01M16 8h.01M8 16h.01"/>',
  message:'<path d="M4 5h16v11H9l-5 4z"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2a5 5 0 0 1 5.5 4.8"/>',
  utensils:'<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-2.5 1-4 3.5-4 7v3h4"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  building:'<path d="M4 21V5l7-2v18M11 9h9v12M2 21h20M7 8h.01M7 12h.01M7 16h.01M15 13h.01M15 17h.01"/>',
  palette:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><path d="M7.5 11h.01M10 7h.01M15 7.5h.01"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
  shirt:'<path d="M8 3 3 6l2 5 3-1v11h8V10l3 1 2-5-5-3c0 2-2 3-4 3S8 5 8 3z"/>',
  pulse:'<path d="M20.5 8.5c0 5-8.5 11-8.5 11s-8.5-6-8.5-11A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8.5 2.5z"/><path d="M3.5 12h5l1.5-3 2 6 1.5-3h7"/>',
  plane:'<path d="M21 3 3 10.5l7 3 3 7z"/><path d="M21 3 10 13.5"/>',
  cloud:'<path d="M7 19h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.6 1.6A3.3 3.3 0 0 0 7 19z"/>',
  music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
  cap:'<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>',
  trend:'<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  phone:'<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M11 18h2"/>',
  leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 9-7.5"/>',
  heart:'<path d="M12 20s-8.5-5.5-8.5-11A4.5 4.5 0 0 1 12 6.5 4.5 4.5 0 0 1 20.5 9c0 5.5-8.5 11-8.5 11z"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3M14 9l2 2"/>',
  landmark:'<path d="M3 21h18M5 18h14M6 10v8M10 10v8M14 10v8M18 10v8M3 10h18L12 3z"/>',
  euro:'<path d="M18 6.5a7 7 0 1 0 0 11"/><path d="M4 10h9M4 14h9"/>',
  flask:'<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
  cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  layers2:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  paw:'<circle cx="5.5" cy="10" r="2"/><circle cx="9.5" cy="5.5" r="2"/><circle cx="14.5" cy="5.5" r="2"/><circle cx="18.5" cy="10" r="2"/><path d="M12 12c-3 0-6 4.5-6 7a2 2 0 0 0 2 2c1.5 0 2.5-1 4-1s2.5 1 4 1a2 2 0 0 0 2-2c0-2.5-3-7-6-7z"/>',
  bag:'<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  dumbbell:'<path d="M6 7v10M18 7v10M3 9.5v5M21 9.5v5M6 12h12"/>',
  car:'<path d="M5 17h14v-5l-2-5H7l-2 5z"/><path d="M3 12h18M5 17v2M19 17v2"/><path d="M7.5 14.5h.01M16.5 14.5h.01"/>',
  gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zM12 8c2-4 6-4 6-1.5S14 8 12 8z"/>',
  wallet:'<path d="M4 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v3"/><path d="M16 13.5h.01"/>',
  brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
  coffee:'<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2v3M12 2v3"/>',
  bed:'<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>',
  train:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l-2-4M15 21l2-4M9 14h.01M15 14h.01"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pill:'<path d="M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7z"/><path d="m7 7 10 10"/>',
  pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  play:'<path d="M7 4v16l13-8z"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'
};
window.icon = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.sparkle}</svg>`;
window.ICON_NAMES = Object.keys(P);
})();

;
/* js/data/core.js */
/* Společné pomocné funkce pro data LangFanatic.
   C(otázka, [správně, špatně, ...], vysvětlení)  – výběr z možností (pořadí se zamíchá)
   I(otázka, správně | [varianty], vysvětlení)    – doplň / napiš
   O(věta | [věta, alternativa], vysvětlení)      – seřaď slova
   M([[de, cz], ...])                              – spoj dvojice */
window.LF = { grammar: [], vocab: [], verbs: [] };
window.C = (q, options, explain) => ({ type: 'choice', q, options, answer: options[0], explain });
window.I = (q, answer, explain) => ({ type: 'input', q, answer: [].concat(answer), explain });
window.O = (answer, explain) => ({ type: 'order', answer: [].concat(answer), explain });
window.M = (pairs, explain) => ({ type: 'match', pairs, explain });
/* T(úroveň, id, ikona, název, `německy | množné č. | česky | příklad` po řádcích) */
window.T = (level, id, icon, title, text) => LF.vocab.push({
  level, id, icon, title,
  words: text.trim().split('\n').map(l => { const [de, pl, cz, ex] = l.split('|').map(s => (s || '').trim()); return { de, pl, cz, ex }; })
});
/* S({ level, id, icon, title, summary, roles:{X:'role'}, dialog:`X|německy|česky`, phrases:`německy|česky`, tip, exercises }) */
LF.situations = [];
const _lines = t => t.trim().split('\n').map(l => l.split('|').map(s => s.trim()));
window.S = o => LF.situations.push({ ...o,
  dialog: _lines(o.dialog).map(([who, de, cz]) => ({ who, de, cz })),
  phrases: _lines(o.phrases).map(([de, cz]) => ({ de, cz })) });
/* SV(idSituace, název varianty, role | null, `X|německy|česky`) – další varianta dialogu k situaci */
window.SV = (id, title, roles, dialog) => {
  const t = LF.situations.find(s => s.id === id); if (!t) { console.warn('SV: neznámá situace', id); return; }
  (t.variants = t.variants || []).push({ title, roles: roles || t.roles, dialog: _lines(dialog).map(([who, de, cz]) => ({ who, de, cz })) });
};
/* X(id, `de|pl|cz|ex`) – doplní slovíčka do existujícího tématu (duplicity přeskočí) */
window.X = (id, text) => {
  const t = LF.vocab.find(v => v.id === id); if (!t) { console.warn('X: neznámé téma', id); return; }
  const have = new Set(t.words.map(w => w.de.toLowerCase()));
  text.trim().split('\n').forEach(l => { const [de, pl, cz, ex] = l.split('|').map(s => (s || '').trim()); if (de && !have.has(de.toLowerCase())) { have.add(de.toLowerCase()); t.words.push({ de, pl, cz, ex }); } });
};

;
/* js/data/grammar-a1.js */
LF.grammar.push(
{ level:'A1', id:'sein-zajmena', title:'Osobní zájmena a sloveso sein', summary:'ich, du, er… a nejdůležitější sloveso „být“.',
html:`<p>Německé sloveso musí mít vždy podmět – na rozdíl od češtiny ho nemůžeme vynechat. <b>„Jsem student“</b> je tedy <b>Ich bin Student.</b></p>
<table><tr><th>Osoba</th><th>Zájmeno</th><th>sein</th><th>Česky</th></tr>
<tr><td>1. j. č.</td><td>ich</td><td><b>bin</b></td><td>já jsem</td></tr>
<tr><td>2. j. č.</td><td>du</td><td><b>bist</b></td><td>ty jsi</td></tr>
<tr><td>3. j. č.</td><td>er / sie / es</td><td><b>ist</b></td><td>on / ona / ono je</td></tr>
<tr><td>1. mn. č.</td><td>wir</td><td><b>sind</b></td><td>my jsme</td></tr>
<tr><td>2. mn. č.</td><td>ihr</td><td><b>seid</b></td><td>vy jste (více lidí, tykání)</td></tr>
<tr><td>3. mn. č.</td><td>sie</td><td><b>sind</b></td><td>oni jsou</td></tr>
<tr><td>vykání</td><td>Sie</td><td><b>sind</b></td><td>Vy jste</td></tr></table>
<div class="tip"><b>Sie</b> s velkým S = vykání (jedné i více osobám). <b>sie</b> s malým s = „ona“ nebo „oni“. Rozlišíš je podle slovesa: <i>sie ist</i> (ona je), <i>sie sind</i> (oni jsou).</div>
<p>U povolání a národností se v němčině nepíše člen:</p>
<div class="ex"><p><span class="de">Ich bin Lehrerin.</span> <em>– Jsem učitelka.</em></p><p><span class="de">Bist du müde?</span> <em>– Jsi unavený?</em></p><p><span class="de">Wir sind aus Tschechien.</span> <em>– Jsme z Česka.</em></p><p><span class="de">Sind Sie Herr Müller?</span> <em>– Jste pan Müller?</em></p></div>`,
exercises:[
 I('Ich ___ Student.','bin'), I('Du ___ sehr nett.','bist'), I('Er ___ aus Berlin.','ist'), I('Wir ___ Freunde.','sind'),
 I('Ihr ___ zu spät!','seid'), C('Sind ___ Frau Schmidt? (vykání)',['Sie','sie','ihr'],'Vykání se píše vždy s velkým S.'),
 C('Anna ___ Ärztin.',['ist','bist','sind']), C('Peter und ich ___ müde.',['sind','seid','ist'],'Peter und ich = wir.'),
 O('Woher sind Sie?'), M([['ich','já'],['du','ty'],['wir','my'],['ihr','vy (tykání)'],['Sie','Vy (vykání)']])
]},
{ level:'A1', id:'casovani', title:'Časování pravidelných sloves', summary:'Koncovky -e, -st, -t, -en, -t, -en v přítomném čase.',
html:`<p>Infinitiv německého slovesa končí na <b>-en</b> (lernen, wohnen) nebo <b>-n</b> (wandern). Odtrhneme koncovku a ke kmeni přidáme osobní koncovky:</p>
<table><tr><th></th><th>koncovka</th><th>lernen</th><th>wohnen</th><th>arbeiten</th></tr>
<tr><td>ich</td><td>-e</td><td>lern<b>e</b></td><td>wohn<b>e</b></td><td>arbeit<b>e</b></td></tr>
<tr><td>du</td><td>-st</td><td>lern<b>st</b></td><td>wohn<b>st</b></td><td>arbeit<b>est</b></td></tr>
<tr><td>er/sie/es</td><td>-t</td><td>lern<b>t</b></td><td>wohn<b>t</b></td><td>arbeit<b>et</b></td></tr>
<tr><td>wir</td><td>-en</td><td>lern<b>en</b></td><td>wohn<b>en</b></td><td>arbeit<b>en</b></td></tr>
<tr><td>ihr</td><td>-t</td><td>lern<b>t</b></td><td>wohn<b>t</b></td><td>arbeit<b>et</b></td></tr>
<tr><td>sie/Sie</td><td>-en</td><td>lern<b>en</b></td><td>wohn<b>en</b></td><td>arbeit<b>en</b></td></tr></table>
<div class="tip">Končí-li kmen na <b>-t, -d</b> (arbeiten, finden), vkládá se kvůli výslovnosti <b>-e-</b>: du arbeit<b>e</b>st, er find<b>e</b>t.<br>Končí-li kmen na <b>-s, -ß, -z</b> (heißen, tanzen), má du jen <b>-t</b>: du heiß<b>t</b>, du tanz<b>t</b>.</div>
<p>Němčina nemá zvláštní průběhový čas – <i>Ich lerne Deutsch</i> znamená „učím se německy“ i „právě se učím německy“.</p>
<div class="ex"><p><span class="de">Ich wohne in Prag.</span> <em>– Bydlím v Praze.</em></p><p><span class="de">Was machst du heute?</span> <em>– Co dnes děláš?</em></p><p><span class="de">Sie arbeitet in einer Bank.</span> <em>– Pracuje v bance.</em></p></div>`,
exercises:[
 I('Ich ___ Deutsch. (lernen)','lerne'), I('Du ___ in Brünn. (wohnen)','wohnst'), I('Er ___ Fußball. (spielen)','spielt'),
 I('Wir ___ Musik. (hören)','hören'), I('Ihr ___ viel. (arbeiten)','arbeitet','Kmen na -t: vkládá se -e-.'),
 I('Wie ___ du? (heißen)','heißt','Kmen na -ß: du má jen -t.'), C('Sie (ona) ___ gern.',['tanzt','tanzst','tanzen']),
 C('Was ___ ihr am Wochenende?',['macht','machst','machen']), C('Er ___ seinen Schlüssel nicht. (finden)',['findet','findt','finden']),
 O('Wir kaufen heute Brot.'), O('Wo wohnst du?')
]},
{ level:'A1', id:'haben-nepravidelna', title:'haben a slovesa se změnou kmene', summary:'haben, fahren → fährt, sprechen → spricht, lesen → liest.',
html:`<p>Sloveso <b>haben</b> (mít) je nepravidelné ve 2. a 3. osobě jednotného čísla:</p>
<table><tr><th>ich habe</th><th>du <b>hast</b></th><th>er/sie/es <b>hat</b></th></tr><tr><td>wir haben</td><td>ihr habt</td><td>sie/Sie haben</td></tr></table>
<p>Mnoho silných sloves mění samohlásku <b>jen ve 2. a 3. osobě jednotného čísla</b> (du, er/sie/es):</p>
<table><tr><th>změna</th><th>infinitiv</th><th>du</th><th>er/sie/es</th></tr>
<tr><td>a → ä</td><td>fahren, schlafen, tragen</td><td>f<b>ä</b>hrst, schl<b>ä</b>fst</td><td>f<b>ä</b>hrt, schl<b>ä</b>ft</td></tr>
<tr><td>au → äu</td><td>laufen</td><td>l<b>äu</b>fst</td><td>l<b>äu</b>ft</td></tr>
<tr><td>e → i</td><td>sprechen, essen, helfen, geben, nehmen</td><td>spr<b>i</b>chst, <b>i</b>sst, n<b>imm</b>st</td><td>spr<b>i</b>cht, <b>i</b>sst, n<b>imm</b>t</td></tr>
<tr><td>e → ie</td><td>lesen, sehen</td><td>l<b>ie</b>st, s<b>ie</b>hst</td><td>l<b>ie</b>st, s<b>ie</b>ht</td></tr></table>
<div class="warn">V množném čísle změna <b>není</b>: wir fahren, ihr fahrt, wir sprechen, ihr sprecht.</div>
<div class="ex"><p><span class="de">Hast du Zeit?</span> <em>– Máš čas?</em></p><p><span class="de">Er fährt mit dem Bus.</span> <em>– Jede autobusem.</em></p><p><span class="de">Sprichst du Deutsch?</span> <em>– Mluvíš německy?</em></p><p><span class="de">Sie liest ein Buch.</span> <em>– Čte knihu.</em></p></div>`,
exercises:[
 I('___ du einen Bruder? (haben)','Hast'), I('Er ___ ein Auto. (haben)','hat'), I('Du ___ nach Wien. (fahren)','fährst'),
 I('Sie ___ gut Englisch. (sprechen)','spricht'), I('Was ___ du gern? (essen)','isst'), I('Er ___ die Zeitung. (lesen)','liest'),
 C('Wir ___ nach Hause.',['fahren','fähren','fährt'],'V množném čísle se kmen nemění.'), C('Das Baby ___ viel.',['schläft','schlaft','schlafen']),
 C('___ du den Film?',['Siehst','Sehst','Sieht']), C('Ihr ___ schnell.',['sprecht','sprichst','sprecht ihr']),
 O('Mein Bruder läuft jeden Tag.')
]},
{ level:'A1', id:'cleny-rod', title:'Členy a rod podstatných jmen', summary:'der, die, das, ein, eine a množné číslo.',
html:`<p>Každé německé podstatné jméno má rod a píše se s <b>velkým písmenem</b>. Rod se často liší od češtiny, proto se slovíčka učte vždy se členem!</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné č.</th></tr>
<tr><td>určitý člen</td><td class="m">der Mann</td><td class="f">die Frau</td><td class="n">das Kind</td><td class="p">die Kinder</td></tr>
<tr><td>neurčitý člen</td><td>ein Mann</td><td>eine Frau</td><td>ein Kind</td><td>– Kinder</td></tr>
<tr><td>zápor</td><td>kein Mann</td><td>keine Frau</td><td>kein Kind</td><td>keine Kinder</td></tr></table>
<p><b>Určitý člen</b> (der/die/das) používáme pro známé, konkrétní věci, <b>neurčitý</b> (ein/eine) pro něco nového nebo jednoho z mnoha:</p>
<div class="ex"><p><span class="de">Da ist ein Hund. Der Hund ist groß.</span> <em>– Tam je (nějaký) pes. Ten pes je velký.</em></p></div>
<h3>Pomůcky pro určení rodu</h3>
<table><tr><th>rod</th><th>typické koncovky / skupiny</th></tr>
<tr><td class="m">der</td><td>dny, měsíce, roční období, světové strany; -er (osoby), -ling, -ismus: der Montag, der Winter, der Lehrer</td></tr>
<tr><td class="f">die</td><td>-ung, -heit, -keit, -schaft, -ion, -tät, -ie, většinou -e: die Zeitung, die Freiheit, die Nation, die Lampe</td></tr>
<tr><td class="n">das</td><td>-chen, -lein (zdrobněliny), -ment, -um, infinitivy jako podst. jména: das Mädchen, das Zentrum, das Essen</td></tr></table>
<div class="tip">U složených slov rozhoduje <b>poslední část</b>: das Haus + die Tür = <b>die</b> Haustür. Všechna pravidla, výjimky a tipy najdeš v tématu <a href="/gramatika/jak-poznat-rod">der, die, das: proč a jak poznat rod</a>.</div>
<h3>Množné číslo</h3><p>Člen je v množném čísle vždy <b>die</b>. Koncovky jsou různé, proto se je učte: der Tisch → die Tisch<b>e</b>, die Lampe → die Lampe<b>n</b>, das Buch → die B<b>ü</b>ch<b>er</b>, das Auto → die Auto<b>s</b>, der Lehrer → die Lehrer.</p>`,
exercises:[
 C('___ Zeitung',['die','der','das'],'-ung = vždy ženský rod.'), C('___ Mädchen',['das','die','der'],'-chen = vždy střední rod.'),
 C('___ Montag',['der','die','das'],'Dny v týdnu jsou mužského rodu.'), C('___ Freiheit',['die','der','das']),
 C('___ Zentrum',['das','der','die']), C('___ Kinder (mn. č.)',['die','das','der'],'V množném čísle je vždy die.'),
 C('Ich habe ___ Bruder.',['einen','ein','eine']), C('Das ist ___ Lampe.',['eine','ein','einen']),
 C('___ Haustür',['die','das','der'],'Rozhoduje poslední část: die Tür.'), I('das Buch → die ___ (mn. č.)','Bücher'),
 M([['der Tisch','stůl'],['die Tür','dveře'],['das Fenster','okno'],['der Stuhl','židle'],['die Lampe','lampa']])
]},
{ level:'A1', id:'jak-poznat-rod', title:'der, die, das: proč a jak poznat rod', summary:'K čemu jsou členy, kdy který použít a podle čeho uhodneš rod.',
html:`<p>Člen je pro němčinu to, co pro češtinu koncovka. Česky poznáš rod a pád z konce slova (<i>pes, psa, psovi</i>). Německé podstatné jméno se většinou nemění, a tak tuhle informaci nese <b>člen před ním</b>: <span class="de">der Hund, den Hund, dem Hund</span>. Člen ti řekne tři věci najednou: <b>rod</b>, <b>číslo</b> a <b>pád</b>.</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné č.</th></tr>
<tr><td>určitý člen</td><td class="m">der</td><td class="f">die</td><td class="n">das</td><td class="p">die</td></tr>
<tr><td>neurčitý člen</td><td class="m">ein</td><td class="f">eine</td><td class="n">ein</td><td class="p">–</td></tr></table>
<h3>Rod je gramatický, ne „skutečný“</h3>
<p>Rod v němčině často nesouhlasí s češtinou ani s logikou: <span class="de">der Tisch</span> (stůl, to sedí), ale <span class="de">die Sonne</span> (slunce), <span class="de">der Mond</span> (měsíc), <span class="de">das Auto</span>, <span class="de">das Mädchen</span> (dívka je střední rod, protože slovo končí na -chen). Proto se každé podstatné jméno učíme <b>rovnou se členem</b>, nikdy samotné.</p>

<h3>Kdy der/die/das, kdy ein/eine a kdy nic</h3>
<table><tr><th>člen</th><th>kdy</th><th>příklad</th></tr>
<tr><td><b>der, die, das</b></td><td>věc je známá, konkrétní, už o ní byla řeč, nebo je jen jedna</td><td><span class="de">Die Sonne scheint. Wo ist der Schlüssel?</span></td></tr>
<tr><td><b>ein, eine</b></td><td>něco nového, jedno z mnoha, „nějaký“</td><td><span class="de">Ich habe eine Idee. Da ist ein Café.</span></td></tr>
<tr><td><b>bez členu</b></td><td>povolání a národnost po <i>sein/werden</i>, látky a nepočitatelné věci obecně, neurčité množné číslo, jména a většina zemí a měst</td><td><span class="de">Ich bin Lehrer. Ich trinke Kaffee. Ich kaufe Äpfel. Ich wohne in Prag.</span></td></tr>
<tr><td><b>kein, keine</b></td><td>zápor místo <i>ein</i> nebo místo „bez členu“</td><td><span class="de">Ich habe keine Zeit. Das ist kein Problem.</span></td></tr></table>
<div class="ex"><p><span class="de">Da ist ein Hund. Der Hund ist sehr groß.</span> <em>– Tam je (nějaký) pes. Ten pes je hodně velký.</em></p><p><span class="de">Ich brauche einen Stift. – Der Stift liegt auf dem Tisch.</span> <em>– Potřebuju (nějakou) propisku. – Ta propiska leží na stole.</em></p></div>
<div class="tip">Země se členem si zapamatuj zvlášť: <b>die</b> Schweiz, <b>die</b> Slowakei, <b>die</b> Türkei, <b>die</b> USA, <b>die</b> Niederlande. Ostatní (Deutschland, Österreich, Tschechien) člen nemají.</div>

<h3>Jak poznat rod: pravidla, která opravdu fungují</h3>
<p>Na většinu slov existuje vodítko. Nejspolehlivější je <b>koncovka</b>.</p>
<table><tr><th>rod</th><th>téměř vždy</th><th>příklady</th></tr>
<tr><td class="f">die</td><td><b>-ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ie, -enz, -ei</b> a ženské osoby na <b>-in</b></td><td>die Zeitung, die Freiheit, die Freundschaft, die Nation, die Musik, die Bäckerei, die Lehrerin</td></tr>
<tr><td class="n">das</td><td><b>-chen, -lein</b> (zdrobněliny, vždy!) a <b>sloveso jako podstatné jméno</b></td><td>das Mädchen, das Brötchen, das Fräulein, das Essen, das Schwimmen</td></tr>
<tr><td class="n">das</td><td>většinou <b>-um, -ment, -nis</b>, slova na <b>Ge-</b>, cizí slova na <b>-o</b></td><td>das Zentrum, das Dokument, das Ergebnis, das Gemüse, das Auto, das Kino</td></tr>
<tr><td class="m">der</td><td><b>-ling, -ismus, -or, -ig, -ich</b> a osoby na <b>-er, -ist, -ent, -eur</b></td><td>der Frühling, der Tourismus, der Motor, der Honig, der Teppich, der Lehrer, der Journalist, der Student, der Friseur</td></tr></table>
<h3>Skupiny slov</h3>
<table><tr><th>rod</th><th>skupina</th><th>příklady</th></tr>
<tr><td class="m">der</td><td>muži a samci, dny, měsíce, roční období, světové strany, počasí, alkohol (kromě <i>das Bier</i>)</td><td>der Vater, der Montag, der Mai, der Winter, der Norden, der Regen, der Wein</td></tr>
<tr><td class="f">die</td><td>ženy a samice, většina slov na <b>-e</b>, číslovky jako podstatná jména</td><td>die Mutter, die Kuh, die Lampe, die Straße, die Eins</td></tr>
<tr><td class="n">das</td><td>mláďata, barvy, kovy, hotely, kina, většina zemí a měst</td><td>das Kind, das Kalb, das Blau, das Gold, das Hotel, das schöne Prag</td></tr></table>
<div class="tip"><b>Výjimky existují</b>, ale je jich málo: <i>der Name, der Junge, der Kunde</i> (na -e, a přesto der), <i>das Auge, das Ende</i>, <i>die Erlaubnis</i>, <i>der Reichtum</i>, <i>das Labor, das Tor</i>. Když si nejsi jistý, tipni podle koncovky. Budeš mít pravdu mnohem častěji než náhodou.</div>

<h3>Složená slova: rozhoduje poslední část</h3>
<p>Němčina skládá slova jako lego. Rod má vždy <b>to poslední</b>:</p>
<div class="ex"><p><span class="de">das Haus + <b>die</b> Tür = <b>die</b> Haustür</span> <em>– domovní dveře</em></p><p><span class="de">die Hand + <b>der</b> Schuh = <b>der</b> Handschuh</span> <em>– rukavice</em></p><p><span class="de">kühlen + <b>der</b> Schrank = <b>der</b> Kühlschrank; das Wort + <b>das</b> Buch = <b>das</b> Wörterbuch</span></p></div>

<h3>Stejné slovo, jiný rod, jiný význam</h3>
<table><tr><th></th><th>význam</th><th></th><th>význam</th></tr>
<tr><td class="m">der See</td><td>jezero</td><td class="f">die See</td><td>moře</td></tr>
<tr><td class="m">der Leiter</td><td>vedoucí</td><td class="f">die Leiter</td><td>žebřík</td></tr>
<tr><td class="n">das Steuer</td><td>volant</td><td class="f">die Steuer</td><td>daň</td></tr>
<tr><td class="m">der Band</td><td>svazek (kniha)</td><td class="f">die Band</td><td>kapela</td></tr></table>

<h3>Člen se mění podle pádu</h3>
<p>Proto je rod tak důležitý: bez něj nevíš, jaký tvar členu použít. Podrobně to najdeš u akuzativu a dativu.</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné č.</th></tr>
<tr><td>1. pád (kdo, co)</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>4. pád (koho, co)</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>3. pád (komu, čemu)</td><td><b>dem / einem</b></td><td><b>der / einer</b></td><td><b>dem / einem</b></td><td><b>den</b> (+ -n)</td></tr>
<tr><td>2. pád (koho, čeho)</td><td><b>des / eines</b> (+ -s)</td><td><b>der / einer</b></td><td><b>des / eines</b> (+ -s)</td><td><b>der</b></td></tr></table>
<p>S předložkou se člen často spojí: <b>im</b> (in dem), <b>am</b> (an dem), <b>zum</b> (zu dem), <b>zur</b> (zu der), <b>ins</b> (in das), <b>beim</b> (bei dem), <b>vom</b> (von dem).</p>

<h3>Jak se rod naučit</h3>
<ul><li>Uč se slovíčko vždy <b>se členem a s množným číslem</b>: <i>der Tisch, die Tische</i>.</li>
<li>Používej <b>barvy</b>. Na LangFanaticu je <span class="m">der</span> modře, <span class="f">die</span> růžově a <span class="n">das</span> zeleně. Barvu si mozek zapamatuje snáz než písmena.</li>
<li>Nejdřív se podívej na <b>koncovku</b>, teprve pak hádej.</li>
<li>Procvičuj krátce a často. Trenažér der/die/das a opakování slovíček najdeš v Procvičování.</li></ul>`,
exercises:[
 C('___ Wohnung',['die','der','das'],'-ung = vždy die.'), C('___ Brötchen',['das','der','die'],'-chen = vždy das.'),
 C('___ Frühling',['der','die','das'],'-ling = der.'), C('___ Gesundheit',['die','der','das'],'-heit = vždy die.'),
 C('___ Schwimmen',['das','der','die'],'Sloveso jako podstatné jméno je vždy das.'), C('___ Optimismus',['der','die','das'],'-ismus = der.'),
 C('___ Lehrerin',['die','der','das'],'Ženské osoby na -in jsou die.'), C('___ Dienstag',['der','die','das'],'Dny v týdnu jsou der.'),
 C('___ Kinderzimmer (das Kind + das Zimmer)',['das','der','die'],'Rozhoduje poslední část: das Zimmer.'),
 C('___ Haustür (das Haus + die Tür)',['die','das','der'],'Rozhoduje poslední část: die Tür.'),
 C('Ich bin ___ Student.',['–','ein','der'],'Povolání a role po sein bývají bez členu: Ich bin Student.'),
 C('Ich trinke gern ___ Tee.',['–','der','einen'],'Obecně o nápoji mluvíme bez členu.'),
 C('Da ist ___ Katze. Die Katze ist schwarz.',['eine','die','ein'],'Poprvé zmíněno = neurčitý člen.'),
 C('Wir fahren in ___ Schweiz.',['die','–','das'],'Schweiz je jedna z mála zemí se členem.'),
 I('in dem Kino = ___ Kino','im','in + dem = im'),
 M([['der See','jezero'],['die See','moře'],['das Steuer','volant'],['die Steuer','daň'],['die Leiter','žebřík']])
]},
{ level:'A1', id:'akuzativ', title:'Akuzativ (4. pád)', summary:'den, einen, keinen – předmět věty.',
html:`<p>Akuzativ odpovídá českému 4. pádu (koho? co?). Je to přímý předmět po většině sloves: <i>haben, brauchen, kaufen, sehen, essen, möchten, es gibt…</i></p>
<p>Dobrá zpráva: <b>mění se jen mužský rod!</b></p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>mn. č.</th></tr>
<tr><td>nominativ</td><td>der / ein / kein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>akuzativ</td><td><b>den / einen / keinen</b></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr></table>
<div class="ex"><p><span class="de">Ich habe einen Hund.</span> <em>– Mám psa.</em></p><p><span class="de">Siehst du den Mann?</span> <em>– Vidíš toho muže?</em></p><p><span class="de">Wir brauchen keinen Tisch.</span> <em>– Nepotřebujeme stůl.</em></p><p><span class="de">Es gibt hier eine Bäckerei.</span> <em>– Je tu pekárna.</em></p></div>
<h3>Osobní zájmena v akuzativu</h3>
<table><tr><th>nom.</th><td>ich</td><td>du</td><td>er</td><td>sie</td><td>es</td><td>wir</td><td>ihr</td><td>sie/Sie</td></tr>
<tr><th>akuz.</th><td><b>mich</b></td><td><b>dich</b></td><td><b>ihn</b></td><td>sie</td><td>es</td><td><b>uns</b></td><td><b>euch</b></td><td>sie/Sie</td></tr></table>
<div class="tip">Po <b>sein</b> a <b>werden</b> akuzativ nikdy není: <i>Das ist der Lehrer.</i></div>`,
exercises:[
 C('Ich kaufe ___ Computer. (der)',['einen','ein','einem']), C('Er sieht ___ Frau.',['die','den','der']),
 C('Wir haben ___ Auto.',['kein','keinen','keine']), C('Ich brauche ___ Löffel. (der)',['einen','ein','eine']),
 C('Das ist ___ Lehrer.',['der','den','dem'],'Po sein je nominativ.'), I('Liebst du ___? (já)','mich'),
 I('Ich kenne ___ nicht. (on)','ihn'), I('Wir besuchen ___ morgen. (vy – ihr)','euch'),
 C('Es gibt hier ___ Supermarkt.',['keinen','kein','keine']), O('Ich trinke einen Kaffee.')
]},
{ level:'A1', id:'slovosled', title:'Slovosled a otázky', summary:'Sloveso na 2. místě, W-otázky a ano/ne otázky.',
html:`<p>Nejdůležitější pravidlo německé věty: <b>určité sloveso stojí na 2. místě</b>. Na 1. místě může být podmět, ale i čas, místo nebo předmět – pak podmět přejde <b>za sloveso</b> (inverze).</p>
<table><tr><th>1. místo</th><th>2. místo (sloveso)</th><th>zbytek</th></tr>
<tr><td>Ich</td><td><b>gehe</b></td><td>heute ins Kino.</td></tr>
<tr><td>Heute</td><td><b>gehe</b></td><td>ich ins Kino.</td></tr>
<tr><td>Ins Kino</td><td><b>gehe</b></td><td>ich heute.</td></tr></table>
<h3>Otázky s tázacím slovem (W-Fragen)</h3>
<p>Tázací slovo + sloveso + podmět: <i><b>Wo wohnst</b> du?</i></p>
<table><tr><td>wer – kdo</td><td>was – co</td><td>wo – kde</td><td>woher – odkud</td></tr><tr><td>wohin – kam</td><td>wann – kdy</td><td>wie – jak</td><td>warum – proč</td></tr><tr><td>wie viel – kolik</td><td>welcher – který</td><td>wen – koho</td><td>wie alt – kolik let</td></tr></table>
<h3>Otázky ano/ne</h3><p>Sloveso jde na <b>1. místo</b>: <i><b>Kommst</b> du morgen?</i> – <i>Ja. / Nein.</i> Na zápornou otázku odpovídáme kladně slovem <b>doch</b>: <i>Kommst du nicht? – Doch!</i></p>
<div class="ex"><p><span class="de">Woher kommen Sie?</span> <em>– Odkud pocházíte?</em></p><p><span class="de">Morgen spielen wir Tennis.</span> <em>– Zítra hrajeme tenis.</em></p><p><span class="de">Hast du keinen Hunger? – Doch!</span> <em>– Nemáš hlad? – Ale ano!</em></p></div>`,
exercises:[
 O('Heute gehe ich ins Kino.'), O('Wo arbeitet deine Mutter?'), O(['Am Montag habe ich keine Zeit.','Ich habe am Montag keine Zeit.']),
 O('Sprechen Sie Englisch?'), C('___ wohnst du? – In Wien.',['Wo','Woher','Wohin']), C('___ kommst du? – Aus Polen.',['Woher','Wo','Wann']),
 C('___ beginnt der Kurs? – Um neun.',['Wann','Wie','Was']), C('Morgen ___ nach Berlin.',['fahre ich','ich fahre','fahre']),
 C('Bist du nicht müde? – ___, sehr!',['Doch','Ja','Nein'],'Na zápornou otázku se kladně odpovídá „doch“.'), C('___ alt bist du?',['Wie','Was','Wer'])
]},
{ level:'A1', id:'zapor', title:'Zápor: nicht a kein', summary:'Kdy říct nicht a kdy kein.',
html:`<p><b>kein</b> zápor podstatného jména s neurčitým členem nebo bez členu. Skloňuje se jako <i>ein</i> (v mn. č. <i>keine</i>).</p>
<div class="ex"><p><span class="de">Ich habe ein Auto. → Ich habe kein Auto.</span> <em>– Nemám auto.</em></p><p><span class="de">Er trinkt Milch. → Er trinkt keine Milch.</span> <em>– Nepije mléko.</em></p><p><span class="de">Wir haben keine Kinder.</span> <em>– Nemáme děti.</em></p></div>
<p><b>nicht</b> zápor všeho ostatního: sloves, přídavných jmen, příslovcí a podstatných jmen s určitým členem nebo přivlastňovacím zájmenem.</p>
<div class="ex"><p><span class="de">Ich komme heute nicht.</span> <em>– Dnes nepřijdu.</em></p><p><span class="de">Das Essen ist nicht gut.</span> <em>– Jídlo není dobré.</em></p><p><span class="de">Das ist nicht mein Handy.</span> <em>– To není můj mobil.</em></p></div>
<h3>Kam dát nicht?</h3><p>Při záporu celé věty jde <b>nicht</b> na konec, ale <b>před</b> přídavné jméno, předložkovou vazbu místa a druhou část slovesa: <i>Ich wohne <b>nicht</b> in Prag. Ich kann <b>nicht</b> schwimmen.</i></p>`,
exercises:[
 C('Ich habe ___ Zeit.',['keine','nicht','kein']), C('Er kommt heute ___.',['nicht','kein','keine']),
 C('Das ist ___ Problem.',['kein','nicht','keine']), C('Das Wetter ist ___ schön.',['nicht','kein','keines']),
 C('Wir haben ___ Hund.',['keinen','kein','nicht']), C('Das ist ___ mein Buch.',['nicht','kein','keine'],'S přivlastňovacím zájmenem → nicht.'),
 C('Sie trinkt ___ Kaffee.',['keinen','nicht','keine']), I('Ich spreche ___ Französisch. (žádný/ne)',['kein','nicht'],'U jazyků lze říct obojí: kein Französisch i nicht Französisch.'),
 O('Ich kann heute nicht kommen.'), O('Wir haben keine Kinder.')
]},
{ level:'A1', id:'modalni', title:'Modální slovesa', summary:'können, müssen, wollen, möchten – a infinitiv na konci věty.',
html:`<p>Modální sloveso stojí na 2. místě a druhé sloveso jde v <b>infinitivu na konec věty</b> (větný rámec).</p>
<div class="ex"><p><span class="de">Ich kann gut schwimmen.</span> <em>– Umím dobře plavat.</em></p><p><span class="de">Du musst heute arbeiten.</span> <em>– Dnes musíš pracovat.</em></p><p><span class="de">Möchten Sie einen Kaffee trinken?</span> <em>– Chtěl byste si dát kávu?</em></p></div>
<table><tr><th></th><th>können<br><em>moci/umět</em></th><th>müssen<br><em>muset</em></th><th>wollen<br><em>chtít</em></th><th>möchten<br><em>chtěl bych</em></th><th>dürfen<br><em>smět</em></th></tr>
<tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>möchte</td><td>darf</td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>möchtest</td><td>darfst</td></tr>
<tr><td>er/sie/es</td><td>kann</td><td>muss</td><td>will</td><td>möchte</td><td>darf</td></tr>
<tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td><td>möchten</td><td>dürfen</td></tr>
<tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td><td>möchtet</td><td>dürft</td></tr>
<tr><td>sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td><td>möchten</td><td>dürfen</td></tr></table>
<div class="warn">ich a er/sie/es mají u modálních sloves <b>stejný tvar bez koncovky</b>: ich kann – er kann.</div>
<div class="tip"><b>möchten</b> je zdvořilejší než <b>wollen</b>. V obchodě či restauraci říkejte: <i>Ich möchte…</i><br><b>nicht müssen</b> = nemuset, <b>nicht dürfen</b> = nesmět: <i>Du musst nicht kommen</i> (nemusíš) × <i>Du darfst nicht rauchen</i> (nesmíš).</div>`,
exercises:[
 I('___ du Gitarre spielen? (können)','Kannst'), I('Er ___ heute lange arbeiten. (müssen)','muss'), I('Wir ___ ins Kino gehen. (wollen)','wollen'),
 I('Ich ___ ein Glas Wasser. (möchten)','möchte'), I('Hier ___ man nicht parken. (dürfen)','darf'),
 C('Du ___ morgen nicht kommen – wir haben frei.',['musst','darfst','willst'],'nicht müssen = nemuset.'),
 O('Ich kann gut Deutsch sprechen.'), O('Möchtest du einen Tee trinken?'), O(['Morgen muss ich früh aufstehen.','Ich muss morgen früh aufstehen.']),
 C('Ihr ___ hier nicht rauchen.',['dürft','darft','dürfen'])
]},
{ level:'A1', id:'privlastnovaci', title:'Přivlastňovací zájmena', summary:'mein, dein, sein, ihr, unser, euer…',
html:`<table><tr><th>osoba</th><th>zájmeno</th><th>česky</th></tr>
<tr><td>ich</td><td>mein</td><td>můj</td></tr><tr><td>du</td><td>dein</td><td>tvůj</td></tr><tr><td>er / es</td><td>sein</td><td>jeho</td></tr><tr><td>sie</td><td>ihr</td><td>její</td></tr>
<tr><td>wir</td><td>unser</td><td>náš</td></tr><tr><td>ihr</td><td>euer</td><td>váš (tykání)</td></tr><tr><td>sie</td><td>ihr</td><td>jejich</td></tr><tr><td>Sie</td><td>Ihr</td><td>Váš</td></tr></table>
<p>Koncovky jsou stejné jako u <b>ein / kein</b>:</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>mn. č.</th></tr>
<tr><td>nominativ</td><td>mein Vater</td><td>mein<b>e</b> Mutter</td><td>mein Kind</td><td>mein<b>e</b> Eltern</td></tr>
<tr><td>akuzativ</td><td>mein<b>en</b> Vater</td><td>mein<b>e</b> Mutter</td><td>mein Kind</td><td>mein<b>e</b> Eltern</td></tr></table>
<div class="warn">Česká zvratná „svůj“ v němčině neexistuje! <i>Petr miluje svou ženu</i> = <i>Peter liebt <b>seine</b> Frau</i>; <i>Eva miluje svého muže</i> = <i>Eva liebt <b>ihren</b> Mann.</i></div>
<div class="tip"><b>euer</b> ztrácí -e- při přidání koncovky: eu<b>re</b> Mutter.</div>
<div class="ex"><p><span class="de">Das ist meine Schwester.</span> <em>– To je moje sestra.</em></p><p><span class="de">Wo ist dein Handy?</span> <em>– Kde je tvůj mobil?</em></p><p><span class="de">Sie besucht ihren Opa.</span> <em>– Navštěvuje svého dědu.</em></p></div>`,
exercises:[
 C('Das ist ___ Bruder. (můj)',['mein','meine','meinen']), C('Wo ist ___ Tasche? (tvoje)',['deine','dein','deinen']),
 C('Peter besucht ___ Oma. (svou)',['seine','ihre','sein']), C('Anna liebt ___ Hund. (svého)',['ihren','seinen','ihr']),
 C('Wir verkaufen ___ Auto. (naše)',['unser','unsere','unseren']), C('Ist das ___ Mantel, Frau Weber?',['Ihr','ihr','dein']),
 I('Kinder, wo ist ___ Lehrerin? (vaše)','eure'), I('Ich rufe ___ Mutter an. (moje)','meine'),
 M([['mein','můj'],['dein','tvůj'],['sein','jeho'],['ihr','její / jejich'],['unser','náš']])
]},
{ level:'A1', id:'odlucitelna', title:'Odlučitelná slovesa', summary:'aufstehen → Ich stehe um 7 Uhr auf.',
html:`<p>Mnohá slovesa mají <b>přízvučnou předponu</b>, která se v přítomném čase oddělí a jde <b>na konec věty</b>.</p>
<div class="ex"><p><span class="de">aufstehen → Ich stehe um sieben Uhr auf.</span> <em>– Vstávám v sedm.</em></p><p><span class="de">einkaufen → Wir kaufen im Supermarkt ein.</span> <em>– Nakupujeme v supermarketu.</em></p><p><span class="de">anrufen → Rufst du mich morgen an?</span> <em>– Zavoláš mi zítra?</em></p><p><span class="de">fernsehen → Er sieht jeden Abend fern.</span> <em>– Každý večer kouká na televizi.</em></p></div>
<p><b>Odlučitelné předpony:</b> ab-, an-, auf-, aus-, ein-, mit-, nach-, vor-, weg-, zu-, zurück-, fern-…</p>
<p><b>Neodlučitelné předpony</b> (nepřízvučné): <b>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</b>: <i>Ich verstehe dich. Er bekommt einen Brief.</i></p>
<div class="tip">S modálním slovesem zůstává sloveso pohromadě na konci: <i>Ich muss morgen früh <b>aufstehen</b>.</i></div>`,
exercises:[
 O('Ich stehe jeden Tag um sechs Uhr auf.'), O('Wann kommt der Zug an?'), O('Wir kaufen am Samstag ein.'),
 C('Er ___ seine Freundin ___. (anrufen)',['ruft … an','anruft … –','ruft … auf']), C('Ich ___ den Text nicht. (verstehen)',['verstehe','stehe … ver','verstehe … an'],'ver- je neodlučitelná předpona.'),
 C('Kommst du heute ___? (mitkommen)',['mit','an','zurück']), I('Der Film ___ um 20 Uhr ___. (anfangen) – napiš oba tvary oddělené mezerou','fängt an'),
 O('Ich möchte heute fernsehen.'), C('Wann ___ du nach Hause ___? (zurückkommen)',['kommst … zurück','zurückkommst … –','kommst … mit'])
]},
{ level:'A1', id:'predlozky-casu', title:'Čas a časové předložky', summary:'Wie spät ist es? am, um, im.',
html:`<h3>Kolik je hodin?</h3>
<table><tr><td>8:00</td><td>Es ist acht (Uhr).</td></tr><tr><td>8:15</td><td>Es ist Viertel nach acht.</td></tr><tr><td>8:30</td><td>Es ist <b>halb neun</b>. <em>(půl deváté!)</em></td></tr><tr><td>8:45</td><td>Es ist Viertel vor neun.</td></tr><tr><td>8:10</td><td>Es ist zehn nach acht.</td></tr><tr><td>8:50</td><td>Es ist zehn vor neun.</td></tr></table>
<div class="tip">Oficiálně (nádraží, rádio) se říká: <i>Es ist acht Uhr dreißig / zwanzig Uhr fünfzehn.</i></div>
<h3>Časové předložky</h3>
<table><tr><th>předložka</th><th>použití</th><th>příklad</th></tr>
<tr><td><b>um</b></td><td>přesný čas</td><td>um 8 Uhr, um Mitternacht</td></tr>
<tr><td><b>am</b></td><td>dny, části dne, data</td><td>am Montag, am Morgen, am Wochenende, am 3. Mai</td></tr>
<tr><td><b>im</b></td><td>měsíce, roční období</td><td>im Juli, im Sommer</td></tr>
<tr><td><b>–</b></td><td>roky (bez předložky)</td><td>2024 / im Jahr 2024</td></tr>
<tr><td><b>in der</b></td><td>noc, týden</td><td>in der Nacht, in der Woche</td></tr>
<tr><td><b>von … bis</b></td><td>od … do</td><td>von 9 bis 17 Uhr</td></tr></table>
<div class="ex"><p><span class="de">Am Samstag stehe ich um zehn Uhr auf.</span> <em>– V sobotu vstávám v deset.</em></p><p><span class="de">Im Winter fahren wir in die Berge.</span> <em>– V zimě jezdíme na hory.</em></p></div>`,
exercises:[
 C('Der Kurs beginnt ___ 9 Uhr.',['um','am','im']), C('Ich habe ___ Freitag frei.',['am','im','um']), C('___ August fahren wir ans Meer.',['Im','Am','Um']),
 C('Es ist 7:30. Es ist ___.',['halb acht','halb sieben','sieben dreißig vor']), C('Es ist 10:45. Es ist ___.',['Viertel vor elf','Viertel nach zehn','Viertel vor zehn']),
 C('___ Wochenende besuche ich meine Eltern.',['Am','Im','Um']), C('___ der Nacht schlafe ich.',['In','Am','Um']),
 I('Es ist 14:15. Es ist Viertel ___ zwei.','nach'), C('___ Frühling ist es warm.',['Im','Am','Um'])
]},
{ level:'A1', id:'cisla', title:'Čísla a datum', summary:'eins, zwei… einundzwanzig – jednotky před desítkami.',
html:`<table><tr><td>0 null</td><td>1 eins</td><td>2 zwei</td><td>3 drei</td><td>4 vier</td></tr><tr><td>5 fünf</td><td>6 sechs</td><td>7 sieben</td><td>8 acht</td><td>9 neun</td></tr><tr><td>10 zehn</td><td>11 elf</td><td>12 zwölf</td><td>13 dreizehn</td><td>16 <b>sech</b>zehn</td></tr><tr><td>17 <b>sieb</b>zehn</td><td>20 zwanzig</td><td>30 drei<b>ß</b>ig</td><td>60 sechzig</td><td>70 siebzig</td></tr><tr><td>100 hundert</td><td>1000 tausend</td><td colspan="3">1 000 000 eine Million</td></tr></table>
<p>Od 21 se jako ve staré češtině říkají <b>jednotky před desítkami</b>: 21 = <i>ein<b>und</b>zwanzig</i> (jedna a dvacet), 47 = <i>sieben<b>und</b>vierzig</i>. Píše se jako jedno slovo.</p>
<div class="ex"><p><span class="de">dreihundertfünfundsechzig</span> <em>– 365</em></p><p><span class="de">neunzehnhundertneunundachtzig</span> <em>– rok 1989</em></p><p><span class="de">zweitausendfünfundzwanzig</span> <em>– rok 2025</em></p></div>
<h3>Řadové číslovky a datum</h3><p>Do 19 se přidává <b>-te</b>, od 20 <b>-ste</b>: der zwei<b>te</b>, der zwanzig<b>ste</b>. Výjimky: der <b>erste</b>, der <b>dritte</b>, der <b>siebte</b>.</p>
<div class="ex"><p><span class="de">Heute ist der dritte Mai.</span> <em>– Dnes je třetího května.</em></p><p><span class="de">Ich habe am ersten Juni Geburtstag.</span> <em>– Mám narozeniny prvního června.</em></p></div>`,
exercises:[
 C('34',['vierunddreißig','dreiundvierzig','dreißigvier']), C('17',['siebzehn','siebenzehn','siebzig']), C('66',['sechsundsechzig','sechzigsechs','sechsundsechszig']),
 I('Napiš číslem: einundfünfzig','51'), I('Napiš číslem: achtundneunzig','98'), I('Napiš německy: 12','zwölf'),
 C('Heute ist der ___ März. (1.)',['erste','einte','einste']), C('Am ___ Juli. (7.)',['siebten','siebenten','siebte']),
 M([['zwanzig','20'],['dreißig','30'],['vierzig','40'],['siebzig','70'],['hundert','100']])
]}
);

;
/* js/data/grammar-a2.js */
LF.grammar.push(
{ level:'A2', id:'perfektum', title:'Perfektum (minulý čas)', summary:'haben/sein + příčestí minulé: Ich habe gespielt, ich bin gefahren.',
html:`<p>V mluvené němčině se o minulosti mluví hlavně v <b>perfektu</b>. Tvoří se pomocným slovesem <b>haben</b> nebo <b>sein</b> (na 2. místě) a <b>příčestím minulým</b> (Partizip II) na konci věty.</p>
<div class="ex"><p><span class="de">Ich habe gestern Fußball gespielt.</span> <em>– Včera jsem hrál fotbal.</em></p><p><span class="de">Wir sind nach Italien gefahren.</span> <em>– Jeli jsme do Itálie.</em></p></div>
<h3>Tvoření Partizipu II</h3>
<table><tr><th>typ</th><th>vzor</th><th>příklad</th></tr>
<tr><td>pravidelná</td><td><b>ge</b>-kmen-<b>t</b></td><td>spielen → <b>ge</b>spiel<b>t</b>, arbeiten → <b>ge</b>arbeit<b>et</b></td></tr>
<tr><td>nepravidelná</td><td><b>ge</b>-(změna)-<b>en</b></td><td>schreiben → <b>ge</b>schrieb<b>en</b>, trinken → <b>ge</b>trunk<b>en</b></td></tr>
<tr><td>odlučitelná</td><td>předpona + <b>ge</b> + …</td><td>einkaufen → ein<b>ge</b>kauft, aufstehen → auf<b>ge</b>standen</td></tr>
<tr><td>bez ge-</td><td>be-, ver-, er-, ent-… a -ieren</td><td>besuchen → besucht, verstehen → verstanden, studieren → studiert</td></tr></table>
<h3>haben nebo sein?</h3>
<p>Většina sloves má <b>haben</b>. <b>sein</b> mají slovesa:</p>
<ul><li><b>pohybu z místa na místo</b>: gehen, fahren, fliegen, kommen, laufen, reisen</li><li><b>změny stavu</b>: aufstehen, einschlafen, werden, sterben, wachsen</li><li>a dále: <b>sein, bleiben, passieren</b></li></ul>
<div class="ex"><p><span class="de">Er ist um sieben Uhr aufgestanden.</span> <em>– Vstal v sedm.</em></p><p><span class="de">Was ist passiert?</span> <em>– Co se stalo?</em></p><p><span class="de">Ich bin zu Hause geblieben.</span> <em>– Zůstal jsem doma.</em></p></div>`,
exercises:[
 I('Ich habe Pizza ___. (essen)','gegessen'), I('Wir haben ein Buch ___. (lesen)','gelesen'), I('Er hat viel ___. (arbeiten)','gearbeitet'),
 I('Hast du Brot ___? (kaufen)','gekauft'), I('Sie hat den Text nicht ___. (verstehen)','verstanden','ver- → bez ge-.'),
 I('Ich habe am Samstag ___. (einkaufen)','eingekauft'), C('Wir ___ nach Spanien geflogen.',['sind','haben','hat']),
 C('Ich ___ lange geschlafen.',['habe','bin','hat']), C('Was ___ passiert?',['ist','hat','sind']), C('Er ___ Medizin studiert.',['hat','ist','habe']),
 C('Sie ___ zu Hause geblieben.',['ist','hat','sind']), O('Ich habe gestern meine Oma besucht.'), O('Wann bist du aufgestanden?')
]},
{ level:'A2', id:'dativ', title:'Dativ (3. pád)', summary:'dem, der, den…n – komu? čemu?',
html:`<p>Dativ odpovídá českému 3. pádu (komu? čemu?) a používá se také po řadě předložek a sloves.</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>mn. č.</th></tr>
<tr><td>nominativ</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>akuzativ</td><td>den / einen</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td><b>dativ</b></td><td><b>dem / einem</b></td><td><b>der / einer</b></td><td><b>dem / einem</b></td><td><b>den / –</b> + <b>-n</b></td></tr></table>
<div class="tip">V dativu množného čísla dostává podstatné jméno koncovku <b>-n</b>: mit den Kinder<b>n</b>, (kromě slov na -s: mit den Autos).</div>
<h3>Osobní zájmena v dativu</h3>
<table><tr><th>nom.</th><td>ich</td><td>du</td><td>er</td><td>sie</td><td>es</td><td>wir</td><td>ihr</td><td>sie/Sie</td></tr>
<tr><th>dat.</th><td><b>mir</b></td><td><b>dir</b></td><td><b>ihm</b></td><td><b>ihr</b></td><td><b>ihm</b></td><td>uns</td><td>euch</td><td><b>ihnen/Ihnen</b></td></tr></table>
<h3>Slovesa s dativem</h3><p><b>helfen, danken, gefallen, gehören, gratulieren, antworten, schmecken, passen</b> a u <b>geben, schenken, zeigen</b> je dativ osoba:</p>
<div class="ex"><p><span class="de">Ich helfe dir.</span> <em>– Pomůžu ti.</em></p><p><span class="de">Der Film gefällt mir.</span> <em>– Ten film se mi líbí.</em></p><p><span class="de">Ich schenke meiner Mutter Blumen.</span> <em>– Daruju mámě květiny.</em></p><p><span class="de">Wie geht es Ihnen?</span> <em>– Jak se máte?</em></p></div>
<h3>Předložky vždy s dativem</h3><p><b>aus, bei, mit, nach, seit, von, zu, gegenüber</b>: <i>mit dem Bus, nach der Arbeit, zum Arzt (zu + dem), beim Bäcker (bei + dem), vom Bahnhof</i>.</p>`,
exercises:[
 C('Ich fahre mit ___ Bus.',['dem','den','der']), C('Er wohnt bei ___ Eltern.',['seinen','seine','seinem']),
 C('Ich gebe ___ Frau das Buch.',['der','die','den']), C('Das Kleid gefällt ___. (já)',['mir','mich','ich']),
 I('Kannst du ___ helfen? (já)','mir'), I('Ich danke ___. (ty)','dir'), I('Wie geht es ___? (vykání)','Ihnen'),
 C('Nach ___ Arbeit gehe ich nach Hause.',['der','die','dem']), C('Ich spiele mit den ___.',['Kindern','Kinder','Kinds']),
 C('Er gratuliert ___ zum Geburtstag. (ona)',['ihr','sie','ihm']), C('Ich gehe ___ Arzt.',['zum','zur','zu den']), O('Das Essen schmeckt mir sehr gut.')
]},
{ level:'A2', id:'wechsel', title:'Předložky se 3. a 4. pádem', summary:'in, an, auf… Wo? = dativ, Wohin? = akuzativ.',
html:`<p>Devět předložek může mít dativ i akuzativ: <b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>.</p>
<table><tr><th>otázka</th><th>pád</th><th>význam</th><th>příklad</th></tr>
<tr><td><b>Wo?</b> kde?</td><td>dativ</td><td>poloha, místo</td><td>Das Buch liegt <b>auf dem</b> Tisch.</td></tr>
<tr><td><b>Wohin?</b> kam?</td><td>akuzativ</td><td>směr, pohyb na cíl</td><td>Ich lege das Buch <b>auf den</b> Tisch.</td></tr></table>
<h3>Dvojice sloves</h3>
<table><tr><th>Wo? (dativ) – stav</th><th>Wohin? (akuzativ) – děj</th></tr>
<tr><td>liegen – ležet</td><td>legen – položit</td></tr><tr><td>stehen – stát</td><td>stellen – postavit</td></tr><tr><td>sitzen – sedět</td><td>setzen – posadit</td></tr><tr><td>hängen (hing) – viset</td><td>hängen (hängte) – pověsit</td></tr><tr><td>sein – být</td><td>gehen / fahren – jít / jet</td></tr></table>
<p><b>Stažené tvary:</b> in dem = <b>im</b>, in das = <b>ins</b>, an dem = <b>am</b>, an das = <b>ans</b>.</p>
<div class="ex"><p><span class="de">Ich gehe ins Kino. – Ich bin im Kino.</span> <em>– Jdu do kina. – Jsem v kině.</em></p><p><span class="de">Wir fahren ans Meer. – Wir sind am Meer.</span> <em>– Jedeme k moři. – Jsme u moře.</em></p><p><span class="de">Das Bild hängt an der Wand.</span> <em>– Obraz visí na zdi.</em></p></div>`,
exercises:[
 C('Die Katze liegt unter ___ Tisch.',['dem','den','der']), C('Ich stelle die Flasche in ___ Kühlschrank.',['den','dem','der']),
 C('Wir gehen heute ___ Kino.',['ins','im','in']), C('Er ist ___ Büro.',['im','ins','in']), C('Leg das Handy auf ___ Tisch!',['den','dem','der']),
 C('Das Bild hängt an ___ Wand.',['der','die','den']), C('Ich ___ das Glas auf den Tisch.',['stelle','stehe','stellt']),
 C('Die Lampe ___ neben dem Sofa.',['steht','stellt','stellen']), C('Im Sommer fahren wir ___ Meer.',['ans','am','an']),
 I('Die Kinder sitzen ___ dem Sofa. (na)','auf'), O('Ich hänge die Jacke in den Schrank.')
]},
{ level:'A2', id:'prateritum-sein', title:'Préteritum: war, hatte, konnte', summary:'Minulý čas u sein, haben a modálních sloves.',
html:`<p>U slovesa <b>sein, haben</b> a <b>modálních sloves</b> se i v mluvené řeči častěji používá préteritum (jednoduchý minulý čas) než perfektum.</p>
<table><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th></tr>
<tr><td>ich</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td><td>wollte</td><td>durfte</td></tr>
<tr><td>du</td><td>warst</td><td>hattest</td><td>konntest</td><td>musstest</td><td>wolltest</td><td>durftest</td></tr>
<tr><td>er/sie/es</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td><td>wollte</td><td>durfte</td></tr>
<tr><td>wir</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td><td>wollten</td><td>durften</td></tr>
<tr><td>ihr</td><td>wart</td><td>hattet</td><td>konntet</td><td>musstet</td><td>wolltet</td><td>durftet</td></tr>
<tr><td>sie/Sie</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td><td>wollten</td><td>durften</td></tr></table>
<div class="tip">Modální slovesa v préteritu <b>ztrácejí přehlásku</b>: können → konnte, müssen → musste, dürfen → durfte.</div>
<div class="ex"><p><span class="de">Gestern war ich krank.</span> <em>– Včera jsem byl nemocný.</em></p><p><span class="de">Wir hatten keine Zeit.</span> <em>– Neměli jsme čas.</em></p><p><span class="de">Ich musste lange warten.</span> <em>– Musel jsem dlouho čekat.</em></p></div>`,
exercises:[
 I('Gestern ___ ich im Kino. (sein)','war'), I('Wo ___ du am Wochenende? (sein)','warst'), I('Wir ___ viel Spaß. (haben)','hatten'),
 I('Er ___ nicht kommen. (können)','konnte'), I('Ich ___ früh aufstehen. (müssen)','musste'), I('Ihr ___ sehr müde. (sein)','wart'),
 C('Als Kind ___ ich Pilot werden.',['wollte','wollten','will']), C('___ du Angst?',['Hattest','Hattet','Hatte']),
 C('Früher ___ man hier rauchen.',['durfte','dürfte','darfte']), O('Letztes Jahr waren wir in Österreich.')
]},
{ level:'A2', id:'vedlejsi-vety', title:'Vedlejší věty: weil, dass, wenn, ob', summary:'Sloveso jde na konec vedlejší věty.',
html:`<p>Ve vedlejší větě jde <b>určité sloveso na úplný konec</b>. Vedlejší věta se vždy odděluje čárkou.</p>
<table><tr><th>spojka</th><th>význam</th><th>příklad</th></tr>
<tr><td><b>weil</b></td><td>protože</td><td>Ich bleibe zu Hause, weil ich krank <b>bin</b>.</td></tr>
<tr><td><b>dass</b></td><td>že</td><td>Ich glaube, dass er morgen <b>kommt</b>.</td></tr>
<tr><td><b>wenn</b></td><td>když, jestliže</td><td>Wenn das Wetter schön <b>ist</b>, gehen wir baden.</td></tr>
<tr><td><b>ob</b></td><td>zda, jestli</td><td>Weißt du, ob der Laden offen <b>ist</b>?</td></tr>
<tr><td><b>als</b></td><td>když (jednou v minulosti)</td><td>Als ich Kind <b>war</b>, wohnte ich in Brno.</td></tr></table>
<div class="tip">U složených tvarů stojí pomocné sloveso úplně na konci: <i>…, weil ich keine Zeit gehabt <b>habe</b>. …, dass du morgen kommen <b>kannst</b>.</i><br>Odlučitelná slovesa se spojí: <i>…, weil ich früh <b>aufstehe</b>.</i></div>
<h3>Vedlejší věta na začátku</h3><p>Když vedlejší věta stojí první, je na 1. místě celé souvětí a hned za čárkou následuje <b>sloveso</b> hlavní věty: <i>Wenn ich Zeit habe, <b>komme</b> ich.</i></p>
<div class="warn"><b>denn</b> (protože) má normální slovosled: <i>Ich bleibe zu Hause, denn ich <b>bin</b> krank.</i></div>`,
exercises:[
 O('Ich lerne Deutsch, weil ich in Wien arbeiten will.'), O('Ich weiß, dass du müde bist.'), O('Wenn es regnet, bleiben wir zu Hause.'),
 C('Ich komme nicht, weil ich krank ___.',['bin','bin ich','ist']), C('Er sagt, dass er keine Zeit ___.',['hat','habe','haben']),
 C('Weißt du, ___ der Zug pünktlich ist?',['ob','dass','wenn']), C('___ ich klein war, hatte ich einen Hund.',['Als','Wenn','Ob']),
 C('Wenn ich Zeit habe, ___ ich dich.',['besuche','ich besuche','besuchen']), C('Ich gehe schlafen, denn ich ___ müde.',['bin','müde bin','sein']),
 O('Ich hoffe, dass du morgen kommen kannst.')
]},
{ level:'A2', id:'stupnovani', title:'Stupňování přídavných jmen', summary:'schnell – schneller – am schnellsten.',
html:`<table><tr><th>1. stupeň</th><th>2. stupeň (+er)</th><th>3. stupeň (am …sten)</th></tr>
<tr><td>klein</td><td>klein<b>er</b></td><td>am klein<b>sten</b></td></tr><tr><td>schnell</td><td>schnell<b>er</b></td><td>am schnell<b>sten</b></td></tr>
<tr><td>alt</td><td><b>ä</b>lter</td><td>am <b>ä</b>lt<b>esten</b></td></tr><tr><td>groß</td><td>gr<b>ö</b>ßer</td><td>am gr<b>ö</b>ßten</td></tr><tr><td>jung</td><td>j<b>ü</b>nger</td><td>am j<b>ü</b>ngsten</td></tr></table>
<p>Jednoslabičná přídavná jména často dostávají přehlásku: alt, arm, groß, jung, kalt, kurz, lang, warm, stark.</p>
<p>Po <b>-t, -d, -s, -ß, -z</b> se v 3. stupni vkládá <b>-e-</b>: am ält<b>e</b>sten, am heiß<b>e</b>sten.</p>
<h3>Nepravidelné</h3><table><tr><td>gut – <b>besser</b> – am <b>besten</b></td><td>viel – <b>mehr</b> – am <b>meisten</b></td></tr><tr><td>gern – <b>lieber</b> – am <b>liebsten</b></td><td>hoch – <b>höher</b> – am <b>höchsten</b></td></tr><tr><td colspan="2">nah – <b>näher</b> – am <b>nächsten</b></td></tr></table>
<h3>Srovnávání</h3><p><b>als</b> = než, <b>(genauso) wie</b> = (stejně) jako:</p>
<div class="ex"><p><span class="de">Mein Bruder ist größer als ich.</span> <em>– Můj bratr je vyšší než já.</em></p><p><span class="de">Sie ist genauso alt wie du.</span> <em>– Je stejně stará jako ty.</em></p><p><span class="de">Ich trinke lieber Tee als Kaffee.</span> <em>– Raději piju čaj než kávu.</em></p></div>`,
exercises:[
 I('klein – ___ – am kleinsten','kleiner'), I('alt – älter – am ___','ältesten'), I('gut – ___ – am besten','besser'), I('viel – mehr – am ___','meisten'),
 C('Berlin ist ___ als Prag.',['größer','großer','mehr groß']), C('Ich bin genauso alt ___ du.',['wie','als','dann']),
 C('Der Zug ist schneller ___ das Auto.',['als','wie','von']), C('Was isst du am ___?',['liebsten','gernsten','lieberen']),
 C('Die Zugspitze ist der ___ Berg Deutschlands.',['höchste','hochste','höheste']), O('Im Winter ist es kälter als im Herbst.')
]},
{ level:'A2', id:'zvratna', title:'Zvratná slovesa', summary:'sich freuen, sich waschen – mich, dich, sich…',
html:`<p>Česká zvratná slovesa „se/si“ mají v němčině zájmeno <b>sich</b>, které se mění podle osoby. Ne vždy odpovídají češtině!</p>
<table><tr><th></th><th>akuzativ (se)</th><th>dativ (si)</th></tr>
<tr><td>ich</td><td>mich</td><td>mir</td></tr><tr><td>du</td><td>dich</td><td>dir</td></tr><tr><td>er/sie/es</td><td>sich</td><td>sich</td></tr>
<tr><td>wir</td><td>uns</td><td>uns</td></tr><tr><td>ihr</td><td>euch</td><td>euch</td></tr><tr><td>sie/Sie</td><td>sich</td><td>sich</td></tr></table>
<div class="ex"><p><span class="de">Ich freue mich auf den Urlaub.</span> <em>– Těším se na dovolenou.</em></p><p><span class="de">Wir treffen uns um acht.</span> <em>– Sejdeme se v osm.</em></p><p><span class="de">Du musst dich beeilen.</span> <em>– Musíš si pospíšit.</em></p></div>
<p>Je-li ve větě ještě jiný předmět v akuzativu, stojí zvratné zájmeno v <b>dativu</b>:</p>
<div class="ex"><p><span class="de">Ich wasche mich. – Ich wasche mir die Hände.</span> <em>– Myji se. – Myji si ruce.</em></p><p><span class="de">Ich kaufe mir ein neues Handy.</span> <em>– Koupím si nový mobil.</em></p></div>
<p>Časté: sich freuen, sich interessieren für, sich ärgern, sich setzen, sich anziehen, sich duschen, sich erinnern an, sich fühlen, sich vorstellen, sich entschuldigen.</p>`,
exercises:[
 I('Ich freue ___ auf das Wochenende.','mich'), I('Setz ___, bitte! (ty)','dich'), I('Er interessiert ___ für Musik.','sich'),
 I('Wir treffen ___ vor dem Kino.','uns'), I('Habt ihr ___ schon angezogen?','euch'), C('Ich putze ___ die Zähne.',['mir','mich','sich']),
 C('Du wäschst ___ die Haare.',['dir','dich','sich']), C('Wie fühlen Sie ___?',['sich','Sie','Ihnen']),
 O('Ich muss mich beeilen.'), O('Erinnerst du dich an mich?')
]},
{ level:'A2', id:'imperativ', title:'Rozkazovací způsob', summary:'Komm! Kommt! Kommen Sie!',
html:`<table><tr><th>forma</th><th>tvoření</th><th>kommen</th><th>nehmen</th><th>aufstehen</th></tr>
<tr><td>du</td><td>kmen (bez -st a bez du)</td><td>Komm!</td><td>N<b>imm</b>!</td><td>Steh auf!</td></tr>
<tr><td>ihr</td><td>tvar ihr bez ihr</td><td>Kommt!</td><td>Nehmt!</td><td>Steht auf!</td></tr>
<tr><td>Sie</td><td>sloveso + Sie</td><td>Kommen Sie!</td><td>Nehmen Sie!</td><td>Stehen Sie auf!</td></tr>
<tr><td>wir</td><td>sloveso + wir</td><td>Kommen wir!</td><td>Nehmen wir!</td><td>Stehen wir auf!</td></tr></table>
<div class="tip">Změna <b>e → i/ie</b> zůstává (nimm!, lies!, sprich!, gib!), změna <b>a → ä</b> mizí: du fährst → <b>Fahr!</b><br>Kmen na -t/-d má -e: <b>Warte!</b> <b>Arbeite!</b></div>
<p><b>sein</b> je nepravidelné: <b>Sei</b> ruhig! <b>Seid</b> leise! <b>Seien</b> Sie so nett!</p>
<p>Zdvořile pomocí <b>bitte, doch, mal</b>: <i>Komm doch mal vorbei!</i> <i>Geben Sie mir bitte das Salz.</i></p>`,
exercises:[
 I('(du, kommen) ___ her!','Komm'), I('(du, lesen) ___ den Text!','Lies'), I('(ihr, sein) ___ bitte leise!','Seid'), I('(du, fahren) ___ langsam!','Fahr'),
 C('(Sie, warten) ___ bitte hier!',['Warten Sie','Wartet','Warte Sie']), C('(du, geben) ___ mir das Buch!',['Gib','Geb','Gibst']),
 C('(du, aufstehen) ___!',['Steh auf','Aufsteh','Stehst auf']), C('(du, sein) ___ nicht traurig!',['Sei','Bist','Sein']),
 O('Nehmen Sie bitte Platz!')
]},
{ level:'A2', id:'pridavna-pred', title:'Přídavná jména po členu (úvod)', summary:'der neue Film, ein neuer Film – základní koncovky.',
html:`<p>Přídavné jméno za slovesem (<i>Das Auto ist <b>neu</b>.</i>) se neskloňuje. Před podstatným jménem dostává koncovku.</p>
<h3>Po určitém členu (der, die, das)</h3><p>Jednoduché pravidlo: v nominativu j. č. a u ženského a středního rodu v akuzativu je koncovka <b>-e</b>, všude jinde <b>-en</b>.</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>mn. č.</th></tr>
<tr><td>nom.</td><td>der neu<b>e</b> Film</td><td>die neu<b>e</b> Jacke</td><td>das neu<b>e</b> Auto</td><td>die neu<b>en</b> Schuhe</td></tr>
<tr><td>akuz.</td><td>den neu<b>en</b> Film</td><td>die neu<b>e</b> Jacke</td><td>das neu<b>e</b> Auto</td><td>die neu<b>en</b> Schuhe</td></tr>
<tr><td>dat.</td><td>dem neu<b>en</b> Film</td><td>der neu<b>en</b> Jacke</td><td>dem neu<b>en</b> Auto</td><td>den neu<b>en</b> Schuhen</td></tr></table>
<h3>Po neurčitém členu (ein, kein, mein)</h3><p>Kde člen „neukáže“ rod (ein), převezme to přídavné jméno: ein neu<b>er</b> Film (der), ein neu<b>es</b> Auto (das).</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th></tr>
<tr><td>nom.</td><td>ein neu<b>er</b> Film</td><td>eine neu<b>e</b> Jacke</td><td>ein neu<b>es</b> Auto</td></tr>
<tr><td>akuz.</td><td>einen neu<b>en</b> Film</td><td>eine neu<b>e</b> Jacke</td><td>ein neu<b>es</b> Auto</td></tr>
<tr><td>dat.</td><td>einem neu<b>en</b> Film</td><td>einer neu<b>en</b> Jacke</td><td>einem neu<b>en</b> Auto</td></tr></table>
<div class="ex"><p><span class="de">Ich kaufe einen roten Pullover.</span> <em>– Kupuji červený svetr.</em></p><p><span class="de">Das ist ein schönes Haus.</span> <em>– To je pěkný dům.</em></p></div>`,
exercises:[
 C('Der ___ Mann ist mein Vater.',['alte','alten','alter']), C('Ich sehe den ___ Hund.',['kleinen','kleine','kleiner']),
 C('Das ist ein ___ Auto.',['schnelles','schnelle','schneller']), C('Er hat einen ___ Bruder.',['jüngeren','jüngere','jüngerer']),
 C('Mit dem ___ Zug fahren wir nach Berlin.',['neuen','neue','neuer']), C('Das ist ein ___ Tag.',['schöner','schöne','schönen']),
 C('Ich trage eine ___ Jacke.',['warme','warmen','warmer']), I('Die ___ Schuhe sind teuer. (neu)','neuen')
]}
);

;
/* js/data/grammar-b1.js */
LF.grammar.push(
{ level:'B1', id:'prateritum', title:'Préteritum všech sloves', summary:'Psaný minulý čas: machte, ging, fuhr.',
html:`<p>Préteritum je minulý čas <b>psaných textů</b> – vyprávění, zpráv, knih. V mluvené řeči se používá hlavně u sein, haben a modálních sloves.</p>
<h3>Pravidelná slovesa: kmen + -te + koncovka</h3>
<table><tr><th></th><th>machen</th><th>arbeiten</th></tr><tr><td>ich</td><td>mach<b>te</b></td><td>arbeit<b>ete</b></td></tr><tr><td>du</td><td>mach<b>test</b></td><td>arbeit<b>etest</b></td></tr><tr><td>er/sie/es</td><td>mach<b>te</b></td><td>arbeit<b>ete</b></td></tr><tr><td>wir</td><td>mach<b>ten</b></td><td>arbeit<b>eten</b></td></tr><tr><td>ihr</td><td>mach<b>tet</b></td><td>arbeit<b>etet</b></td></tr><tr><td>sie/Sie</td><td>mach<b>ten</b></td><td>arbeit<b>eten</b></td></tr></table>
<h3>Nepravidelná slovesa: změna kmene</h3>
<p>ich a er/sie/es nemají koncovku: <b>ich ging, er ging</b>, du ging<b>st</b>, wir ging<b>en</b>, ihr ging<b>t</b>, sie ging<b>en</b>.</p>
<table><tr><th>infinitiv</th><th>préteritum</th><th>infinitiv</th><th>préteritum</th></tr>
<tr><td>gehen</td><td>ging</td><td>kommen</td><td>kam</td></tr><tr><td>fahren</td><td>fuhr</td><td>sehen</td><td>sah</td></tr><tr><td>geben</td><td>gab</td><td>nehmen</td><td>nahm</td></tr><tr><td>schreiben</td><td>schrieb</td><td>finden</td><td>fand</td></tr><tr><td>sprechen</td><td>sprach</td><td>stehen</td><td>stand</td></tr></table>
<p><b>Smíšená slovesa</b> mají změnu kmene i -te: denken → <b>dachte</b>, bringen → <b>brachte</b>, kennen → <b>kannte</b>, wissen → <b>wusste</b>.</p>
<div class="ex"><p><span class="de">Es war einmal ein König, der hatte drei Töchter.</span> <em>– Byl jednou jeden král a ten měl tři dcery.</em></p><p><span class="de">Sie öffnete die Tür und sah einen Mann.</span> <em>– Otevřela dveře a uviděla muže.</em></p></div>
<p>Kompletní seznam najdeš v <a href="/slovesa">tabulce sloves</a>.</p>`,
exercises:[
 I('Er ___ die Tür. (öffnen)','öffnete'), I('Wir ___ den ganzen Tag. (arbeiten)','arbeiteten'), I('Sie ___ nach Hause. (gehen)','ging'),
 I('Ich ___ einen Brief. (schreiben)','schrieb'), I('Er ___ an seine Familie. (denken)','dachte'), I('Wir ___ mit dem Zug. (fahren)','fuhren'),
 C('Plötzlich ___ das Telefon.',['klingelte','klingt','klingelt']), C('Du ___ die Antwort nicht.',['wusstest','wisstest','weißt']),
 C('Sie ___ ihm ein Geschenk.',['gab','gebte','gibt']), C('Ich ___ meinen Schlüssel nicht.',['fand','findete','fund']),
 M([['kommen','kam'],['sehen','sah'],['nehmen','nahm'],['bringen','brachte'],['stehen','stand']])
]},
{ level:'B1', id:'adj-sklonovani', title:'Skloňování přídavných jmen (kompletně)', summary:'Slabé, smíšené a silné skloňování ve všech pádech.',
html:`<p>Koncovka přídavného jména závisí na tom, <b>co stojí před ním</b>. Pravidlo: <b>koncovku, která ukazuje rod a pád, musí mít buď člen, nebo přídavné jméno.</b></p>
<h3>1. Slabé skloňování – po der/die/das, dieser, jeder, welcher</h3>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr><tr><td>nom.</td><td>-e</td><td>-e</td><td>-e</td><td>-en</td></tr><tr><td>akuz.</td><td>-en</td><td>-e</td><td>-e</td><td>-en</td></tr><tr><td>dat.</td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr><tr><td>gen.</td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr></table>
<h3>2. Smíšené – po ein, kein, mein, dein…</h3>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl (keine, meine)</th></tr><tr><td>nom.</td><td><b>-er</b></td><td>-e</td><td><b>-es</b></td><td>-en</td></tr><tr><td>akuz.</td><td>-en</td><td>-e</td><td><b>-es</b></td><td>-en</td></tr><tr><td>dat.</td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr><tr><td>gen.</td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr></table>
<h3>3. Silné – bez členu</h3>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr><tr><td>nom.</td><td>-er</td><td>-e</td><td>-es</td><td>-e</td></tr><tr><td>akuz.</td><td>-en</td><td>-e</td><td>-es</td><td>-e</td></tr><tr><td>dat.</td><td>-em</td><td>-er</td><td>-em</td><td>-en</td></tr><tr><td>gen.</td><td>-en</td><td>-er</td><td>-en</td><td>-er</td></tr></table>
<div class="ex"><p><span class="de">Ich trinke gern kalten Kaffee.</span> <em>– Rád piju studenou kávu.</em></p><p><span class="de">Mit freundlichen Grüßen</span> <em>– S přátelským pozdravem</em></p><p><span class="de">Wir wohnen in einem alten Haus.</span> <em>– Bydlíme ve starém domě.</em></p><p><span class="de">Das ist das Auto meines besten Freundes.</span> <em>– To je auto mého nejlepšího kamaráda.</em></p></div>`,
exercises:[
 C('Ich wünsche dir einen ___ Tag!',['schönen','schöner','schönes']), C('Er trinkt ___ Kaffee.',['schwarzen','schwarzer','schwarze']),
 C('Mit ___ Grüßen',['herzlichen','herzliche','herzlicher']), C('Das ist ein ___ Problem.',['großes','großer','große']),
 C('Wir sprechen mit dem ___ Lehrer.',['neuen','neue','neuem']), C('Ich habe ___ Hunger!',['großen','großer','großes']),
 C('Sie wohnt in einer ___ Wohnung.',['kleinen','kleine','kleiner']), C('Bei ___ Wetter bleiben wir zu Hause.',['schlechtem','schlechten','schlechter']),
 I('Dieser ___ Wein kommt aus Italien. (rot)','rote'), I('Ich suche ein ___ Hotel. (günstig)','günstiges'), I('Wir haben ___ Freunde besucht. (alt, bez členu)','alte')
]},
{ level:'B1', id:'vztazne-vety', title:'Vztažné věty', summary:'der Mann, der… / die Frau, die… / das Buch, das…',
html:`<p>Vztažná věta blíže určuje podstatné jméno. Vztažné zájmeno má <b>rod a číslo</b> podle podstatného jména, ale <b>pád</b> podle své role ve vztažné větě. Sloveso je na konci.</p>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>nom.</td><td>der</td><td>die</td><td>das</td><td>die</td></tr><tr><td>akuz.</td><td><b>den</b></td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>dat.</td><td>dem</td><td>der</td><td>dem</td><td><b>denen</b></td></tr><tr><td>gen.</td><td><b>dessen</b></td><td><b>deren</b></td><td><b>dessen</b></td><td><b>deren</b></td></tr></table>
<div class="ex"><p><span class="de">Der Mann, der dort steht, ist mein Chef.</span> <em>– Muž, který tam stojí, je můj šéf. (nom.)</em></p><p><span class="de">Der Film, den ich gesehen habe, war toll.</span> <em>– Film, který jsem viděl, byl skvělý. (akuz.)</em></p><p><span class="de">Die Kollegin, der ich helfe, ist neu.</span> <em>– Kolegyně, které pomáhám, je nová. (dat.)</em></p><p><span class="de">Die Kinder, mit denen ich spiele, sind nett.</span> <em>– Děti, se kterými si hraji, jsou milé.</em></p><p><span class="de">Das ist die Frau, deren Sohn in Prag studiert.</span> <em>– To je žena, jejíž syn studuje v Praze.</em></p></div>
<div class="tip">Předložka stojí <b>před</b> vztažným zájmenem: <i>die Stadt, <b>in der</b> ich wohne</i>. Po <i>alles, etwas, nichts, das</i> se používá <b>was</b>: <i>Das ist alles, <b>was</b> ich weiß.</i> U míst lze použít <b>wo</b>: <i>die Stadt, wo ich wohne</i>.</div>`,
exercises:[
 C('Der Mann, ___ dort steht, ist mein Onkel.',['der','den','dem']), C('Das Buch, ___ ich lese, ist spannend.',['das','den','dem']),
 C('Die Frau, ___ ich geholfen habe, war dankbar.',['der','die','den']), C('Die Leute, mit ___ ich arbeite, sind nett.',['denen','den','die']),
 C('Der Freund, ___ Auto kaputt ist, fährt mit dem Bus.',['dessen','deren','der']), C('Das ist alles, ___ ich habe.',['was','das','welches']),
 C('Die Stadt, in ___ ich wohne, ist klein.',['der','die','dem']), C('Kennst du den Mann, ___ wir gestern gesehen haben?',['den','der','dem']),
 O('Das ist die Frau, die ich liebe.'), O('Der Laptop, den ich gekauft habe, ist sehr schnell.')
]},
{ level:'B1', id:'konjunktiv2', title:'Konjunktiv II – podmiňovací způsob', summary:'würde, wäre, hätte, könnte – přání, rady, zdvořilost.',
html:`<p>Konjunktiv II odpovídá českému <b>podmiňovacímu způsobu</b> (bych, bys…). Používá se pro <b>nereálné podmínky, přání, rady a zdvořilé prosby</b>.</p>
<h3>Tvoření</h3>
<table><tr><th></th><th>würde + inf.</th><th>sein</th><th>haben</th><th>können</th><th>müssen</th><th>sollen</th></tr>
<tr><td>ich</td><td>würde machen</td><td>wäre</td><td>hätte</td><td>könnte</td><td>müsste</td><td>sollte</td></tr>
<tr><td>du</td><td>würdest machen</td><td>wärst</td><td>hättest</td><td>könntest</td><td>müsstest</td><td>solltest</td></tr>
<tr><td>er/sie/es</td><td>würde machen</td><td>wäre</td><td>hätte</td><td>könnte</td><td>müsste</td><td>sollte</td></tr>
<tr><td>wir</td><td>würden machen</td><td>wären</td><td>hätten</td><td>könnten</td><td>müssten</td><td>sollten</td></tr></table>
<p>U většiny sloves se používá <b>würde + infinitiv</b>. U sein, haben, modálních sloves a několika častých sloves (wissen → wüsste, kommen → käme, geben → gäbe) se používá vlastní tvar.</p>
<div class="ex"><p><span class="de">Wenn ich Zeit hätte, würde ich mehr reisen.</span> <em>– Kdybych měl čas, cestoval bych víc.</em></p><p><span class="de">Ich wäre gern reich.</span> <em>– Rád bych byl bohatý.</em></p><p><span class="de">Könnten Sie mir bitte helfen?</span> <em>– Mohl byste mi prosím pomoct?</em></p><p><span class="de">Du solltest mehr schlafen.</span> <em>– Měl bys víc spát.</em></p><p><span class="de">Wenn ich du wäre, würde ich das nicht machen.</span> <em>– Být tebou, neudělal bych to.</em></p></div>
<div class="tip">Přání se dá vyjádřit i větou s <b>wenn … doch / nur</b>: <i>Wenn ich doch mehr Geld hätte!</i> – Kéž bych měl víc peněz!</div>`,
exercises:[
 C('Wenn ich reich ___, würde ich ein Haus kaufen.',['wäre','würde','war']), C('Wenn ich Zeit ___, käme ich mit.',['hätte','hatte','würde']),
 C('___ Sie mir bitte das Salz geben?',['Könnten','Können','Konnten']), C('Du ___ zum Arzt gehen.',['solltest','sollst','sollen']),
 I('Ich ___ gern in Wien wohnen. (würde – já)','würde'), I('Wenn er hier ___, wäre alles einfacher. (sein)','wäre'),
 I('Wir ___ gern ein Doppelzimmer. (hätten – my)','hätten'), O('Wenn ich du wäre, würde ich mehr lernen.'),
 O('Könntest du mir bitte helfen?'), C('Ich ___ es dir sagen, wenn ich es wüsste.',['würde','wurde','werde'])
]},
{ level:'B1', id:'pasiv', title:'Trpný rod (Passiv)', summary:'werden + Partizip II: Das Haus wird gebaut.',
html:`<p>Trpný rod (pasivum) používáme, když je důležitý <b>děj</b>, ne kdo ho dělá. Tvoří se pomocí <b>werden + Partizip II</b>.</p>
<table><tr><th>čas</th><th>tvar</th><th>příklad</th></tr>
<tr><td>přítomný</td><td>wird + PII</td><td>Das Auto <b>wird</b> repariert.</td></tr>
<tr><td>préteritum</td><td>wurde + PII</td><td>Das Auto <b>wurde</b> repariert.</td></tr>
<tr><td>perfektum</td><td>ist + PII + <b>worden</b></td><td>Das Auto <b>ist</b> repariert <b>worden</b>.</td></tr>
<tr><td>s modálním slovesem</td><td>modál + PII + werden</td><td>Das Auto <b>muss</b> repariert <b>werden</b>.</td></tr></table>
<p>Původce děje se vyjádří pomocí <b>von + dativ</b> (osoba) nebo <b>durch + akuzativ</b> (prostředek, příčina):</p>
<div class="ex"><p><span class="de">Die Brücke wurde 1357 gebaut.</span> <em>– Most byl postaven v roce 1357.</em></p><p><span class="de">Das Fenster wurde von dem Kind kaputt gemacht.</span> <em>– Okno rozbilo dítě.</em></p><p><span class="de">Hier wird Deutsch gesprochen.</span> <em>– Zde se mluví německy.</em></p><p><span class="de">Die Stadt wurde durch ein Erdbeben zerstört.</span> <em>– Město bylo zničeno zemětřesením.</em></p></div>
<div class="tip">Z akuzativu činné věty se stane nominativ trpné věty: <i>Der Mechaniker repariert <b>den</b> Wagen. → <b>Der</b> Wagen wird repariert.</i></div>`,
exercises:[
 C('Das Essen ___ gerade gekocht.',['wird','ist','hat']), C('Das Haus ___ 1900 gebaut.',['wurde','wird','würde']),
 C('Der Brief ist schon geschrieben ___.',['worden','geworden','werden']), C('Die Arbeit muss heute gemacht ___.',['werden','worden','wird']),
 I('In Österreich ___ Deutsch gesprochen. (werden)','wird'), I('Die Fenster ___ gestern geputzt. (werden – préteritum)','wurden'),
 C('Das Bild wurde ___ einem berühmten Maler gemalt.',['von','durch','mit']), O('Das Paket wird morgen geliefert.'),
 O('Der Dieb wurde von der Polizei gefasst.'), I('Der Mechaniker repariert den Wagen. → ___ Wagen wird repariert.','Der')
]},
{ level:'B1', id:'zu-infinitiv', title:'Infinitiv s zu, um…zu, ohne…zu', summary:'Ich habe keine Lust zu arbeiten.',
html:`<p>Po mnoha slovesech, podstatných a přídavných jménech následuje <b>zu + infinitiv</b> na konci věty.</p>
<div class="ex"><p><span class="de">Ich habe keine Lust, heute zu arbeiten.</span> <em>– Nemám chuť dnes pracovat.</em></p><p><span class="de">Es ist schwer, Deutsch zu lernen.</span> <em>– Je těžké učit se německy.</em></p><p><span class="de">Vergiss nicht, die Tür abzuschließen!</span> <em>– Nezapomeň zamknout dveře!</em></p></div>
<p>Typická slovesa: anfangen, aufhören, beginnen, versuchen, vergessen, vorhaben, hoffen, planen, Lust/Zeit haben, es ist wichtig/schwer/schön…</p>
<div class="warn">U odlučitelných sloves je <b>zu uprostřed</b>: anrufen → an<b>zu</b>rufen, aufstehen → auf<b>zu</b>stehen.<br>Po modálních slovesech a po <i>werden, lassen, gehen, sehen, hören</i> se zu <b>nepíše</b>.</div>
<h3>um … zu (abychom) a ohne … zu (aniž by)</h3>
<div class="ex"><p><span class="de">Ich lerne Deutsch, um in Deutschland zu studieren.</span> <em>– Učím se německy, abych mohl studovat v Německu.</em></p><p><span class="de">Er ging weg, ohne etwas zu sagen.</span> <em>– Odešel, aniž by něco řekl.</em></p><p><span class="de">Statt zu lernen, spielt er Computerspiele.</span> <em>– Místo učení hraje počítačové hry.</em></p></div>
<div class="tip"><b>um…zu</b> jen když mají obě věty stejný podmět. Jinak použijte <b>damit</b>: <i>Ich erkläre es dir, damit du es verstehst.</i></div>`,
exercises:[
 O('Ich habe keine Zeit, heute einzukaufen.'), O('Er spart Geld, um ein Auto zu kaufen.'),
 C('Vergiss nicht, mich ___!',['anzurufen','zu anrufen','anrufen']), C('Ich kann heute nicht ___.',['kommen','zu kommen','kommen zu']),
 C('Sie ging, ___ ein Wort zu sagen.',['ohne','um','statt']), C('Ich lerne viel, ___ die Prüfung zu bestehen.',['um','ohne','damit']),
 C('Ich gebe dir Geld, ___ du dir ein Eis kaufen kannst.',['damit','um','dass'],'Různé podměty → damit.'),
 I('Es ist wichtig, früh ___. (aufstehen)','aufzustehen'), I('Ich versuche, ruhig ___. (bleiben)','zu bleiben')
]},
{ level:'B1', id:'genitiv', title:'Genitiv a předložky s genitivem', summary:'das Auto des Vaters, wegen des Wetters.',
html:`<p>Genitiv vyjadřuje <b>vlastnictví a příslušnost</b> (čí?). Na rozdíl od češtiny stojí většinou <b>za</b> podstatným jménem.</p>
<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>pl</th></tr>
<tr><td>určitý člen</td><td>de<b>s</b> Vater<b>s</b></td><td>der Mutter</td><td>de<b>s</b> Kind<b>es</b></td><td>der Kinder</td></tr>
<tr><td>neurčitý člen</td><td>eine<b>s</b> Mann<b>es</b></td><td>einer Frau</td><td>eine<b>s</b> Haus<b>es</b></td><td>– </td></tr></table>
<p>Mužský a střední rod dostávají <b>-s</b> (víceslabičná slova) nebo <b>-es</b> (jednoslabičná a na -s, -ß, -z).</p>
<div class="ex"><p><span class="de">Das ist das Auto meines Vaters.</span> <em>– To je auto mého otce.</em></p><p><span class="de">Das Ende des Films war traurig.</span> <em>– Konec filmu byl smutný.</em></p><p><span class="de">Annas Bruder</span> <em>– Annin bratr (vlastní jména: -s bez apostrofu)</em></p></div>
<h3>Předložky s genitivem</h3><p><b>wegen</b> (kvůli), <b>trotz</b> (navzdory), <b>während</b> (během), <b>statt / anstatt</b> (místo), <b>innerhalb / außerhalb</b> (uvnitř / mimo), <b>aufgrund</b> (na základě).</p>
<div class="ex"><p><span class="de">Wegen des Regens bleiben wir zu Hause.</span> <em>– Kvůli dešti zůstaneme doma.</em></p><p><span class="de">Trotz der Kälte gehen wir spazieren.</span> <em>– Navzdory zimě jdeme na procházku.</em></p><p><span class="de">Während der Ferien arbeite ich.</span> <em>– Během prázdnin pracuji.</em></p></div>
<div class="tip">V hovorové řeči se místo genitivu často používá <b>von + dativ</b>: <i>das Auto von meinem Vater</i>.</div>`,
exercises:[
 C('Das ist das Haus ___ Eltern.',['meiner','meinen','meine']), C('Der Name ___ Hundes ist Rex.',['des','dem','der']),
 C('Wegen ___ Wetters fällt das Spiel aus.',['des','dem','das']), C('Trotz ___ Regens gehen wir raus.',['des','dem','den']),
 C('Während ___ Pause trinke ich Kaffee.',['der','die','dem']), I('Das Auto ___ Lehrers ist rot. (der)','des'),
 I('die Farbe des Haus___ (koncovka)','es'), C('___ Bruder heißt Max. (Anna)',['Annas',"Anna's",'Der Anna']),
 O('Das ist die Tasche meiner Schwester.')
]},
{ level:'B1', id:'plusquam', title:'Plusquamperfektum a als / wenn / nachdem', summary:'Nachdem ich gegessen hatte, ging ich spazieren.',
html:`<p><b>Plusquamperfektum</b> (předminulý čas) vyjadřuje děj, který proběhl <b>před jiným dějem v minulosti</b>. Tvoří se jako perfektum, ale pomocné sloveso je v préteritu: <b>hatte / war + Partizip II</b>.</p>
<div class="ex"><p><span class="de">Als ich ankam, war der Zug schon abgefahren.</span> <em>– Když jsem dorazil, vlak už odjel.</em></p><p><span class="de">Ich hatte das Buch schon gelesen.</span> <em>– Tu knihu jsem už (předtím) četl.</em></p></div>
<h3>Časové spojky</h3>
<table><tr><th>spojka</th><th>použití</th><th>příklad</th></tr>
<tr><td><b>als</b></td><td>jednou v minulosti</td><td>Als ich 18 war, machte ich den Führerschein.</td></tr>
<tr><td><b>wenn</b></td><td>opakovaně (kdykoli) nebo v přítomnosti/budoucnosti</td><td>Immer wenn ich in Wien war, besuchte ich sie.</td></tr>
<tr><td><b>nachdem</b></td><td>poté co (+ předčasnost)</td><td>Nachdem er gegessen hatte, schlief er ein.</td></tr>
<tr><td><b>bevor</b></td><td>předtím než</td><td>Bevor ich schlafen gehe, lese ich.</td></tr>
<tr><td><b>während</b></td><td>zatímco</td><td>Während ich koche, hört sie Musik.</td></tr>
<tr><td><b>seit(dem)</b></td><td>od té doby co</td><td>Seitdem er in Berlin wohnt, ist er glücklich.</td></tr>
<tr><td><b>bis</b></td><td>dokud ne, až</td><td>Warte, bis ich komme!</td></tr></table>
<div class="tip">Po <b>nachdem</b> se mění čas: hlavní věta v préteritu/perfektu → vedlejší v plusquamperfektu; hlavní v přítomném → vedlejší v perfektu.</div>`,
exercises:[
 C('___ ich ein Kind war, wohnten wir auf dem Land.',['Als','Wenn','Nachdem']), C('___ es regnet, nehme ich den Bus.',['Wenn','Als','Seit']),
 C('Nachdem er die Arbeit beendet ___, ging er nach Hause.',['hatte','hat','war']), C('Als wir ankamen, ___ der Film schon begonnen.',['hatte','war','hat']),
 C('Sie ___ schon gegangen, als ich kam.',['war','hatte','ist']), C('___ ich frühstücke, dusche ich.',['Bevor','Nachdem','Als']),
 C('Warte hier, ___ ich zurückkomme!',['bis','bevor','seit']), O('Nachdem wir gegessen hatten, gingen wir spazieren.'),
 I('Ich ___ den Film schon gesehen. (haben – plusquamperfektum)','hatte')
]},
{ level:'B1', id:'predlozkova-slovesa', title:'Slovesa s předložkou, da- a wo-', summary:'warten auf, sich freuen über – darauf, worauf?',
html:`<p>Mnoho sloves má pevnou předložku, která se liší od češtiny. Učte se je vcelku i s pádem!</p>
<table><tr><th>sloveso</th><th>česky</th></tr>
<tr><td>warten <b>auf</b> + A</td><td>čekat na</td></tr><tr><td>denken <b>an</b> + A</td><td>myslet na</td></tr><tr><td>sich freuen <b>auf</b> + A</td><td>těšit se na (budoucnost)</td></tr><tr><td>sich freuen <b>über</b> + A</td><td>mít radost z (přítomnost/minulost)</td></tr>
<tr><td>sich interessieren <b>für</b> + A</td><td>zajímat se o</td></tr><tr><td>sich ärgern <b>über</b> + A</td><td>zlobit se na/kvůli</td></tr><tr><td>Angst haben <b>vor</b> + D</td><td>bát se</td></tr><tr><td>träumen <b>von</b> + D</td><td>snít o</td></tr>
<tr><td>teilnehmen <b>an</b> + D</td><td>zúčastnit se</td></tr><tr><td>sprechen <b>mit</b> + D <b>über</b> + A</td><td>mluvit s kým o čem</td></tr><tr><td>sich kümmern <b>um</b> + A</td><td>starat se o</td></tr><tr><td>bitten <b>um</b> + A</td><td>prosit o</td></tr></table>
<h3>Zájmenná příslovce da- a wo-</h3>
<p>Pro <b>věci</b> se místo předložky + zájmena používá <b>da(r)- + předložka</b>, v otázce <b>wo(r)- + předložka</b>. -r- se vkládá před samohlásku.</p>
<div class="ex"><p><span class="de">Worauf wartest du? – Auf den Bus. – Ich warte auch darauf.</span> <em>– Na co čekáš? – Na autobus. – Já na něj čekám taky.</em></p><p><span class="de">Wofür interessierst du dich? – Für Politik.</span> <em>– O co se zajímáš? – O politiku.</em></p></div>
<p>Pro <b>osoby</b> zůstává předložka + zájmeno: <i>Auf <b>wen</b> wartest du? – Auf meinen Bruder. Ich warte auf <b>ihn</b>.</i></p>`,
exercises:[
 C('Ich warte ___ den Bus.',['auf','für','an']), C('Er interessiert sich ___ Fußball.',['für','über','an']), C('Ich denke oft ___ dich.',['an','über','auf']),
 C('Wir freuen uns ___ die Ferien. (budou)',['auf','über','für']), C('Sie hat Angst ___ Hunden.',['vor','von','für']),
 C('___ träumst du? – Von einem Haus am Meer.',['Wovon','Von was','Davon']), C('Ich ärgere mich ___. (o tom)',['darüber','über es','worüber']),
 C('___ wartest du? – Auf meine Freundin.',['Auf wen','Worauf','Darauf']), I('___ denkst du? – An die Prüfung. (o čem)','Woran'),
 I('Er kümmert sich ___ seine Oma.','um')
]}
);

;
/* js/data/grammar-b2.js */
LF.grammar.push(
{ level:'B2', id:'konjunktiv1', title:'Konjunktiv I – nepřímá řeč', summary:'Er sagt, er sei krank. Typické pro zprávy a noviny.',
html:`<p>Konjunktiv I se používá hlavně v <b>nepřímé řeči</b> ve zpravodajství a formálních textech. Mluvčí jím dává najevo, že jen <b>reprodukuje</b> cizí slova.</p>
<h3>Tvoření: kmen infinitivu + koncovky -e, -est, -e, -en, -et, -en</h3>
<table><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>kommen</th></tr>
<tr><td>ich</td><td>sei</td><td>(hätte)</td><td>könne</td><td>(käme)</td></tr><tr><td>du</td><td>sei(e)st</td><td>habest</td><td>könnest</td><td>kommest</td></tr>
<tr><td>er/sie/es</td><td><b>sei</b></td><td><b>habe</b></td><td><b>könne</b></td><td><b>komme</b></td></tr><tr><td>wir</td><td>seien</td><td>(hätten)</td><td>(könnten)</td><td>(kämen)</td></tr>
<tr><td>sie/Sie</td><td>seien</td><td>(hätten)</td><td>(könnten)</td><td>(kämen)</td></tr></table>
<div class="tip">Když se tvar Konjunktivu I shoduje s oznamovacím způsobem (ich habe, wir haben), použije se <b>Konjunktiv II</b> (ich hätte, wir hätten). V praxi se nejčastěji setkáte se 3. osobou j. č.</div>
<h3>Časy v nepřímé řeči</h3>
<table><tr><th>přímá řeč</th><th>nepřímá řeč</th></tr>
<tr><td>„Ich bin müde.“</td><td>Er sagt, er <b>sei</b> müde.</td></tr>
<tr><td>„Ich habe gearbeitet.“ / „Ich arbeitete.“</td><td>Er sagt, er <b>habe</b> gearbeitet.</td></tr>
<tr><td>„Ich bin gekommen.“</td><td>Er sagt, er <b>sei</b> gekommen.</td></tr>
<tr><td>„Ich werde kommen.“</td><td>Er sagt, er <b>werde</b> kommen.</td></tr></table>
<div class="ex"><p><span class="de">Der Minister erklärte, die Lage sei unter Kontrolle.</span> <em>– Ministr prohlásil, že situace je pod kontrolou.</em></p><p><span class="de">Die Polizei teilte mit, der Täter habe das Land verlassen.</span> <em>– Policie oznámila, že pachatel opustil zemi.</em></p></div>`,
exercises:[
 C('Er sagt, er ___ keine Zeit.',['habe','hat','hätte']), C('Sie behauptet, sie ___ krank.',['sei','ist','wäre']),
 C('Der Sprecher sagte, das Problem ___ gelöst worden.',['sei','habe','ist']), C('Er meint, er ___ morgen kommen.',['werde','wird','würde']),
 C('Sie sagten, sie ___ keine Lust. (wir/sie – shoda s indikativem)',['hätten','haben','habe']), I('„Ich kann nicht schwimmen.“ → Er sagt, er ___ nicht schwimmen.','könne'),
 I('„Ich bin in Rom gewesen.“ → Sie erzählt, sie ___ in Rom gewesen.','sei'), I('„Ich habe das Geld gefunden.“ → Er sagt, er ___ das Geld gefunden.','habe'),
 O('Der Präsident erklärte, er sei mit dem Ergebnis zufrieden.')
]},
{ level:'B2', id:'pasiv-pokrocily', title:'Pasivum: stavové a náhradní tvary', summary:'Zustandspassiv, Passiv s modály, sich lassen, -bar.',
html:`<h3>Dějové × stavové pasivum</h3>
<table><tr><th>Vorgangspassiv (děj)</th><th>Zustandspassiv (výsledný stav)</th></tr>
<tr><td>Die Tür <b>wird</b> geöffnet. <em>– Dveře se otevírají.</em></td><td>Die Tür <b>ist</b> geöffnet. <em>– Dveře jsou otevřené.</em></td></tr>
<tr><td>Das Geschäft <b>wurde</b> geschlossen.</td><td>Das Geschäft <b>war</b> geschlossen.</td></tr></table>
<h3>Pasivum s modálním slovesem v minulosti</h3>
<div class="ex"><p><span class="de">Das Problem hat gelöst werden müssen.</span> <em>– Problém musel být vyřešen. (perfektum – formální)</em></p><p><span class="de">Das Problem musste gelöst werden.</span> <em>– Problém musel být vyřešen. (préteritum – běžnější)</em></p></div>
<h3>Náhradní tvary pasiva</h3>
<table><tr><th>konstrukce</th><th>příklad</th><th>význam</th></tr>
<tr><td>sich lassen + inf.</td><td>Das Fenster <b>lässt sich</b> nicht öffnen.</td><td>Okno nejde otevřít.</td></tr>
<tr><td>sein + zu + inf.</td><td>Die Aufgabe <b>ist</b> leicht <b>zu lösen</b>.</td><td>Úloha se dá snadno vyřešit.</td></tr>
<tr><td>-bar / -lich</td><td>Das ist <b>machbar</b>. Das ist <b>unverständlich</b>.</td><td>To je proveditelné. To je nesrozumitelné.</td></tr>
<tr><td>man</td><td><b>Man</b> spricht hier Deutsch.</td><td>Mluví se tu německy.</td></tr>
<tr><td>bekommen + PII</td><td>Ich <b>bekam</b> das Paket <b>geschickt</b>.</td><td>Byl mi poslán balík.</td></tr></table>
<div class="tip"><b>sein + zu</b> může znamenat i nutnost: <i>Die Gebühr ist bis Freitag zu bezahlen.</i> – Poplatek musí být zaplacen do pátku.</div>`,
exercises:[
 C('Das Restaurant ___ schon seit Montag geschlossen. (stav)',['ist','wird','wurde']), C('Die Rechnung ___ bis Ende des Monats zu bezahlen.',['ist','wird','hat']),
 C('Dieses Problem lässt ___ leicht lösen.',['sich','es','man']), C('Das Formular muss heute ausgefüllt ___.',['werden','worden','sein']),
 C('Das Wasser ist nicht ___. (nelze pít)',['trinkbar','trinklich','getrunken']), I('Die Tür lässt sich nicht öffnen. = Die Tür kann nicht geöffnet ___.','werden'),
 I('Der Text ist leicht ___ verstehen.','zu'), O('Die Brücke musste gesperrt werden.'), C('Das Haus ___ 1980 renoviert worden.',['ist','wurde','hat'])
]},
{ level:'B2', id:'konjunktiv2-minuly', title:'Konjunktiv II minulý', summary:'Wenn ich das gewusst hätte… – nereálná minulost.',
html:`<p>Pro nereálné děje v <b>minulosti</b> (co se mohlo stát, ale nestalo) se používá <b>hätte / wäre + Partizip II</b>.</p>
<div class="ex"><p><span class="de">Wenn ich das gewusst hätte, wäre ich früher gekommen.</span> <em>– Kdybych to býval věděl, byl bych přišel dřív.</em></p><p><span class="de">Ich hätte gern studiert.</span> <em>– Rád bych byl studoval.</em></p><p><span class="de">Fast wäre ich gestürzt.</span> <em>– Málem jsem upadl.</em></p></div>
<h3>S modálními slovesy</h3><p><b>hätte + infinitiv + modální sloveso v infinitivu</b> (dvojitý infinitiv):</p>
<div class="ex"><p><span class="de">Du hättest mich anrufen sollen.</span> <em>– Měl jsi mi zavolat.</em></p><p><span class="de">Wir hätten früher losfahren müssen.</span> <em>– Měli jsme vyjet dřív.</em></p></div>
<div class="tip">Ve vedlejší větě stojí <b>hätte</b> před dvojitým infinitivem: <i>…, weil ich ihn <b>hätte</b> fragen sollen.</i></div>
<h3>Podmínka bez wenn</h3><p>Sloveso se dá na začátek: <i><b>Hätte</b> ich mehr Zeit gehabt, hätte ich dir geholfen.</i></p>
<h3>als ob / als wenn</h3><p><i>Er tut so, als ob er nichts gehört <b>hätte</b>.</i> – Dělá, jako by nic neslyšel.</p>`,
exercises:[
 C('Wenn ich Zeit gehabt ___, hätte ich dich besucht.',['hätte','wäre','würde']), C('Wenn du gekommen ___, hättest du ihn getroffen.',['wärst','hättest','würdest']),
 C('Ich ___ fast den Zug verpasst.',['hätte','wäre','würde']), C('Du hättest mir das sagen ___.',['sollen','gesollt','sollten']),
 C('Er tut so, als ob er krank ___.',['wäre','ist','sei gewesen']), I('Wenn ich das gewusst ___, hätte ich nichts gesagt.','hätte'),
 I('Wir ___ früher losfahren müssen.','hätten'), O('Wenn es nicht geregnet hätte, wären wir gewandert.'),
 O('Hätte ich das gewusst, wäre ich gekommen.')
]},
{ level:'B2', id:'dvojite-spojky', title:'Dvojité spojky a spojovací výrazy', summary:'sowohl…als auch, weder…noch, je…desto, zwar…aber.',
html:`<table><tr><th>spojka</th><th>význam</th><th>příklad</th></tr>
<tr><td><b>sowohl … als auch</b></td><td>jak … tak i</td><td>Sie spricht sowohl Englisch als auch Spanisch.</td></tr>
<tr><td><b>weder … noch</b></td><td>ani … ani</td><td>Ich habe weder Zeit noch Geld.</td></tr>
<tr><td><b>entweder … oder</b></td><td>buď … nebo</td><td>Entweder kommst du mit, oder du bleibst hier.</td></tr>
<tr><td><b>nicht nur … sondern auch</b></td><td>nejen … ale i</td><td>Er ist nicht nur klug, sondern auch witzig.</td></tr>
<tr><td><b>zwar … aber</b></td><td>sice … ale</td><td>Das Hotel ist zwar teuer, aber sehr schön.</td></tr>
<tr><td><b>je … desto / umso</b></td><td>čím … tím</td><td>Je mehr ich lerne, desto besser verstehe ich.</td></tr>
<tr><td><b>einerseits … andererseits</b></td><td>na jedné straně … na druhé</td><td>Einerseits will ich reisen, andererseits fehlt mir das Geld.</td></tr></table>
<div class="warn"><b>je … desto</b>: v části s <b>je</b> je sloveso na konci (vedlejší věta), po <b>desto</b> + 2. stupeň následuje hned sloveso: <i>Je älter er <b>wird</b>, desto ruhiger <b>wird</b> er.</i></div>
<h3>Další spojovací výrazy (konektory)</h3><p>Příslovce zaujímají 1. místo, sloveso následuje hned za nimi: <b>deshalb, deswegen, darum</b> (proto), <b>trotzdem</b> (přesto), <b>außerdem</b> (kromě toho), <b>sonst</b> (jinak), <b>dennoch</b> (nicméně), <b>folglich</b> (tudíž).</p>
<div class="ex"><p><span class="de">Es regnet, trotzdem gehen wir spazieren.</span> <em>– Prší, přesto jdeme na procházku.</em></p><p><span class="de">Ich war krank, deshalb bin ich zu Hause geblieben.</span> <em>– Byl jsem nemocný, proto jsem zůstal doma.</em></p></div>
<p>Vedlejší věty: <b>obwohl</b> (přestože), <b>sodass</b> (takže), <b>indem</b> (tím, že), <b>falls</b> (pokud), <b>solange</b> (dokud), <b>sobald</b> (jakmile).</p>`,
exercises:[
 C('Ich trinke ___ Kaffee noch Tee.',['weder','sowohl','entweder']), C('Er spielt sowohl Klavier ___ Gitarre.',['als auch','noch','oder']),
 C('Je länger ich warte, ___ nervöser werde ich.',['desto','als','so']), C('Das Auto ist zwar alt, ___ es fährt gut.',['aber','sondern','doch noch']),
 C('Es war kalt, ___ sind wir schwimmen gegangen.',['trotzdem','obwohl','deshalb']), C('___ es kalt war, sind wir schwimmen gegangen.',['Obwohl','Trotzdem','Deshalb']),
 C('Er lernt Deutsch, ___ er Bücher liest.',['indem','sodass','damit']), O('Je mehr ich übe, desto besser spreche ich.'),
 O('Ich habe weder Zeit noch Lust.'), I('Sie ist nicht nur intelligent, ___ auch sehr nett.','sondern')
]},
{ level:'B2', id:'participia', title:'Participiální konstrukce', summary:'das schlafende Kind, das gekaufte Auto, rozvitý přívlastek.',
html:`<h3>Partizip I (příčestí přítomné) = infinitiv + d</h3><p>Vyjadřuje <b>současný, probíhající děj v činném rodě</b>: <i>das schlafen<b>d</b>e Kind</i> – spící dítě, <i>die steigen<b>d</b>en Preise</i> – rostoucí ceny.</p>
<h3>Partizip II jako přídavné jméno</h3><p>Vyjadřuje <b>ukončený děj, často trpný</b>: <i>das gekochte Ei</i> – uvařené vejce, <i>die gestohlene Tasche</i> – ukradená taška.</p>
<p>Obě příčestí se skloňují jako přídavná jména.</p>
<h3>Rozvitý přívlastek (erweitertes Partizipialattribut)</h3>
<p>Typické pro odborné a novinové texty: mezi členem a podstatným jménem stojí celá „vtěsnaná“ vedlejší věta.</p>
<div class="ex"><p><span class="de">der seit Jahren in Berlin lebende Künstler</span> <em>= der Künstler, der seit Jahren in Berlin lebt</em></p><p><span class="de">das im letzten Jahr renovierte Gebäude</span> <em>= das Gebäude, das im letzten Jahr renoviert wurde</em></p><p><span class="de">die vom Ministerium geplanten Reformen</span> <em>= die Reformen, die vom Ministerium geplant werden</em></p></div>
<div class="tip">Při čtení: najdi člen, pak skoč na podstatné jméno, a teprve potom čti, co je mezi nimi – překládej jako vztažnou větu.</div>
<h3>Gerundivum: zu + Partizip I</h3><p>Vyjadřuje nutnost nebo možnost (trpně): <i>die <b>zu lösenden</b> Probleme</i> = die Probleme, die gelöst werden müssen.</p>`,
exercises:[
 C('das ___ Kind (které spí)',['schlafende','geschlafene','schlafene']), C('die ___ Tasche (která byla ukradena)',['gestohlene','stehlende','gestohlende']),
 C('Vorsicht vor dem ___ Hund! (který štěká)',['bellenden','gebellten','bellende']), C('die stark ___ Preise (rostou)',['steigenden','gestiegenden','steigende']),
 I('das ___ Ei (vařit – uvařené)','gekochte'), C('der seit Jahren hier ___ Arzt',['arbeitende','gearbeitete','arbeitenden']),
 C('„das im Jahr 1900 gebaute Haus“ znamená:',['das Haus, das 1900 gebaut wurde','das Haus, das 1900 baute','das Haus, das 1900 gebaut wird']),
 C('„die zu erledigenden Aufgaben“ znamená:',['úkoly, které je třeba vyřídit','vyřízené úkoly','úkoly, které vyřizují']),
 O('Das ist ein gut bezahlter Job.')
]},
{ level:'B2', id:'futur', title:'Futur I a II', summary:'Budoucnost a domněnky: Er wird krank sein.',
html:`<h3>Futur I: werden + infinitiv</h3><p>Pro budoucnost se v němčině často stačí přítomný čas s časovým údajem: <i>Morgen fahre ich nach Wien.</i> Futur I se používá pro:</p>
<ul><li><b>předpovědi a sliby</b>: <i>Es wird morgen regnen. Ich werde dir helfen.</i></li><li><b>domněnky o přítomnosti</b> (často s wohl, sicher, wahrscheinlich): <i>Er wird wohl krank sein.</i> – Asi je nemocný.</li><li><b>důrazné příkazy</b>: <i>Du wirst jetzt sofort ins Bett gehen!</i></li></ul>
<h3>Futur II: werden + Partizip II + haben/sein</h3>
<ul><li><b>děj ukončený v budoucnosti</b>: <i>Bis Freitag werde ich das Projekt abgeschlossen haben.</i> – Do pátku budu mít projekt hotový.</li><li><b>domněnka o minulosti</b>: <i>Er wird den Zug verpasst haben.</i> – Asi zmeškal vlak.</li></ul>
<table><tr><th>Futur I</th><td>ich werde machen</td><td>du wirst machen</td><td>er wird machen</td></tr>
<tr><th>Futur II</th><td>ich werde gemacht haben</td><td>du wirst gegangen sein</td><td>er wird gewesen sein</td></tr></table>
<div class="tip">Ve vedlejší větě je <b>werden</b> na konci: <i>Ich glaube, dass er bald kommen <b>wird</b>.</i></div>`,
exercises:[
 C('Morgen ___ es schneien.',['wird','werde','würde']), C('Er ist nicht da. Er wird wohl krank ___.',['sein','gewesen','werden']),
 C('Bis morgen werde ich den Bericht ___ haben.',['geschrieben','schreiben','geschriebt']), C('Sie wird den Bus verpasst ___.',['haben','sein','werden']),
 C('Bis 2030 werden wir nach Kanada ___ sein.',['gezogen','ziehen','gezogt']), I('Ich ___ dir morgen helfen. (Futur I)','werde'),
 I('Ihr ___ das schon schaffen!','werdet'), O('Ich glaube, dass er bald kommen wird.')
]},
{ level:'B2', id:'nominalni-styl', title:'Nominální styl a funkční slovesná spojení', summary:'zur Verfügung stellen, in Frage kommen, die Durchführung.',
html:`<p>Formální a odborná němčina dává přednost <b>podstatným jménům</b> před slovesy. Je to typické pro úřední dopisy, zprávy a akademické texty.</p>
<table><tr><th>verbální styl</th><th>nominální styl</th></tr>
<tr><td>Wenn man das Projekt durchführt, …</td><td>Bei der Durchführung des Projekts …</td></tr>
<tr><td>Weil es stark regnete, …</td><td>Wegen des starken Regens …</td></tr>
<tr><td>Nachdem er angekommen war, …</td><td>Nach seiner Ankunft …</td></tr>
<tr><td>Obwohl sie krank war, …</td><td>Trotz ihrer Krankheit …</td></tr>
<tr><td>Um Geld zu sparen, …</td><td>Zum Sparen von Geld … / Zur Einsparung …</td></tr></table>
<h3>Funkční slovesná spojení (Funktionsverbgefüge)</h3>
<table><tr><th>spojení</th><th>= sloveso</th><th>česky</th></tr>
<tr><td>eine Entscheidung treffen</td><td>entscheiden</td><td>učinit rozhodnutí</td></tr><tr><td>in Frage kommen</td><td>möglich sein</td><td>připadat v úvahu</td></tr>
<tr><td>zur Verfügung stellen</td><td>bereitstellen</td><td>dát k dispozici</td></tr><tr><td>Kritik üben an</td><td>kritisieren</td><td>kritizovat</td></tr>
<tr><td>in Kraft treten</td><td>gültig werden</td><td>vstoupit v platnost</td></tr><tr><td>zum Ausdruck bringen</td><td>ausdrücken</td><td>vyjádřit</td></tr>
<tr><td>Bescheid geben / sagen</td><td>informieren</td><td>dát vědět</td></tr><tr><td>in Anspruch nehmen</td><td>nutzen</td><td>využít</td></tr>
<tr><td>Rücksicht nehmen auf</td><td>berücksichtigen</td><td>brát ohled na</td></tr><tr><td>eine Rolle spielen</td><td>wichtig sein</td><td>hrát roli</td></tr></table>`,
exercises:[
 C('Das Gesetz tritt nächsten Monat in ___.',['Kraft','Gültigkeit','Macht']), C('Wir müssen eine Entscheidung ___.',['treffen','machen','tun']),
 C('Diese Lösung kommt nicht in ___.',['Frage','Betracht nehmen','Rede']), C('Die Firma stellt uns einen Raum zur ___.',['Verfügung','Benutzung','Hilfe']),
 C('Bitte geben Sie mir bis Freitag ___.',['Bescheid','Auskunft geben','Meldung']), C('Geld spielt keine ___.',['Rolle','Bedeutung','Sache']),
 C('Nach seiner ___ rief er uns an. (ankommen)',['Ankunft','Ankommung','Ankommen']), C('Bei der ___ des Projekts gab es Probleme. (durchführen)',['Durchführung','Durchführen','Durchfuhr']),
 I('Die Opposition übt scharfe ___ an der Regierung.','Kritik'), I('Trotz ___ Krankheit ging sie zur Arbeit. (její)','ihrer')
]},
{ level:'B2', id:'subjektivni-modalni', title:'Modální slovesa v subjektivním významu', summary:'Er soll reich sein. Sie muss krank sein. Das dürfte stimmen.',
html:`<p>Modální slovesa mohou vyjadřovat i <b>míru jistoty</b> mluvčího nebo převzatou informaci.</p>
<table><tr><th>sloveso</th><th>význam</th><th>příklad</th><th>česky</th></tr>
<tr><td><b>muss</b></td><td>téměř jisté (90 %)</td><td>Er muss zu Hause sein, das Licht brennt.</td><td>Určitě je doma.</td></tr>
<tr><td><b>dürfte</b></td><td>pravděpodobné (75 %)</td><td>Das dürfte stimmen.</td><td>To bude asi pravda.</td></tr>
<tr><td><b>kann / könnte</b></td><td>možné (50 % / méně)</td><td>Sie könnte im Büro sein.</td><td>Možná je v kanceláři.</td></tr>
<tr><td><b>kann nicht</b></td><td>vyloučené</td><td>Das kann nicht sein!</td><td>To není možné!</td></tr>
<tr><td><b>soll</b></td><td>údajně (říkají ostatní)</td><td>Er soll sehr reich sein.</td><td>Prý je velmi bohatý.</td></tr>
<tr><td><b>will</b></td><td>tvrdí o sobě</td><td>Sie will ihn nie gesehen haben.</td><td>Tvrdí, že ho nikdy neviděla.</td></tr></table>
<h3>V minulosti: modální sloveso + Partizip II + haben/sein</h3>
<div class="ex"><p><span class="de">Er muss den Schlüssel vergessen haben.</span> <em>– Musel zapomenout klíč (určitě zapomněl).</em></p><p><span class="de">Der Täter soll ins Ausland geflohen sein.</span> <em>– Pachatel prý uprchl do zahraničí.</em></p><p><span class="de">Sie kann das nicht gewusst haben.</span> <em>– To nemohla vědět.</em></p></div>`,
exercises:[
 C('Man sagt, er ist Millionär. = Er ___ Millionär sein.',['soll','will','muss']), C('Er behauptet, er war gestern zu Hause. = Er ___ gestern zu Hause gewesen sein.',['will','soll','darf']),
 C('Das Licht brennt – sie ___ zu Hause sein. (jsem si jistý)',['muss','soll','will']), C('Das ___ nicht stimmen! (vyloučené)',['kann','darf','soll']),
 C('Es ist 22 Uhr. Die Kinder ___ schon schlafen. (asi)',['dürften','dürfen','sollen']), C('Er muss den Bus verpasst ___.',['haben','sein','hat']),
 C('Der Dieb soll durch das Fenster geklettert ___.',['sein','haben','werden']), O('Der Politiker soll gelogen haben.')
]}
);

;
/* js/data/grammar-extra-a.js */
/* Další gramatická témata A1 a A2 */
LF.grammar.push(
{ level:'A1', id:'w-otazky', title:'Tázací slova (W-Fragen)', summary:'wer, was, wo, woher, wohin, wann, wie, warum…',
html:`<p>Otázka s tázacím slovem začíná <b>tázacím slovem</b>, na druhém místě je vždy <b>sloveso</b>, pak podmět.</p>
<table><tr><th>tázací slovo</th><th>česky</th><th>příklad</th></tr>
<tr><td><b>wer?</b></td><td>kdo?</td><td>Wer ist das?</td></tr>
<tr><td><b>wen?</b> / <b>wem?</b></td><td>koho? / komu?</td><td>Wen besuchst du? Wem hilfst du?</td></tr>
<tr><td><b>was?</b></td><td>co?</td><td>Was machst du?</td></tr>
<tr><td><b>wo?</b></td><td>kde?</td><td>Wo wohnst du?</td></tr>
<tr><td><b>woher?</b></td><td>odkud?</td><td>Woher kommen Sie?</td></tr>
<tr><td><b>wohin?</b></td><td>kam?</td><td>Wohin fährst du?</td></tr>
<tr><td><b>wann?</b></td><td>kdy?</td><td>Wann beginnt der Film?</td></tr>
<tr><td><b>wie?</b></td><td>jak?</td><td>Wie heißt du?</td></tr>
<tr><td><b>wie viel?</b> / <b>wie viele?</b></td><td>kolik?</td><td>Wie viel kostet das? Wie viele Kinder hast du?</td></tr>
<tr><td><b>wie lange?</b></td><td>jak dlouho?</td><td>Wie lange lernst du schon Deutsch?</td></tr>
<tr><td><b>warum?</b></td><td>proč?</td><td>Warum bist du traurig?</td></tr>
<tr><td><b>welcher / welche / welches?</b></td><td>který?</td><td>Welche Farbe magst du?</td></tr>
<tr><td><b>wie alt?</b></td><td>kolik let?</td><td>Wie alt bist du?</td></tr></table>
<div class="tip"><b>wie viel</b> se používá s nepočitatelnými věcmi (Geld, Zeit, Wasser), <b>wie viele</b> s množným číslem (Leute, Kinder). Pozor: „wer“ = kdo, „wo“ = kde. Čechy to často plete!</div>
<div class="ex"><p><span class="de">Woher kommst du? – Aus Tschechien.</span> <em>– Odkud jsi? – Z Česka.</em></p><p><span class="de">Wohin gehst du? – Nach Hause.</span> <em>– Kam jdeš? – Domů.</em></p></div>`,
exercises:[
 C('___ heißt du?',['Wie','Was','Wo']), C('___ wohnst du? – In Prag.',['Wo','Wer','Wohin']), C('___ ist das? – Das ist mein Bruder.',['Wer','Wo','Was']),
 C('___ kommst du? – Aus Brünn.',['Woher','Wohin','Wo']), C('___ fährst du im Sommer? – Nach Italien.',['Wohin','Woher','Wo']),
 C('___ Geschwister hast du?',['Wie viele','Wie viel','Wann'],'Geschwister je množné číslo → wie viele.'), C('___ kostet die Jacke?',['Wie viel','Wie viele','Wer']),
 I('___ beginnt der Kurs? – Um 9 Uhr. (kdy)','Wann'), I('___ lernst du Deutsch? – Weil ich in Wien arbeiten will. (proč)','Warum'),
 O('Wie lange wohnst du schon hier?'),
 M([['wer','kdo'],['wo','kde'],['wohin','kam'],['woher','odkud'],['warum','proč']])
]},
{ level:'A1', id:'mnozne-cislo', title:'Množné číslo podstatných jmen', summary:'-e, -er, -n, -en, -s a přehlásky. Člen je vždy die.',
html:`<p>V množném čísle mají <b>všechny rody stejný člen: die</b>. Koncovky jsou ale různé, proto se slovo vždy učte i s množným číslem.</p>
<table><tr><th>typ</th><th>kdy hlavně</th><th>příklady</th></tr>
<tr><td><b>-e</b> (často s přehláskou)</td><td>mnoho jednoslabičných der/das</td><td>der Tag → die Tag<b>e</b>, der Stuhl → die St<b>ü</b>hl<b>e</b></td></tr>
<tr><td><b>-er</b> (+ přehláska)</td><td>mnoho jednoslabičných das</td><td>das Kind → die Kind<b>er</b>, das Buch → die B<b>ü</b>ch<b>er</b></td></tr>
<tr><td><b>-n / -en</b></td><td>skoro všechna die, slova na -e</td><td>die Frau → die Frau<b>en</b>, die Lampe → die Lampe<b>n</b></td></tr>
<tr><td><b>-nen</b></td><td>ženské tvary na -in</td><td>die Lehrerin → die Lehrerin<b>nen</b></td></tr>
<tr><td><b>-s</b></td><td>cizí slova, zkratky, slova na -a, -o, -i</td><td>das Auto → die Auto<b>s</b>, das Handy → die Handy<b>s</b></td></tr>
<tr><td><b>beze změny</b> (někdy přehláska)</td><td>der/das na -er, -el, -en, -chen, -lein</td><td>der Lehrer → die Lehrer, das Mädchen → die Mädchen, der Vater → die V<b>ä</b>ter</td></tr></table>
<div class="tip">V 3. pádě množného čísla se přidává <b>-n</b>, pokud tam už není nebo slovo nekončí na -s: mit den Kinder<b>n</b>, aber mit den Autos.</div>
<div class="ex"><p><span class="de">Ich habe zwei Brüder und drei Schwestern.</span> <em>– Mám dva bratry a tři sestry.</em></p><p><span class="de">Die Äpfel sind sehr süß.</span> <em>– Ta jablka jsou velmi sladká.</em></p></div>`,
exercises:[
 C('das Kind → die ___',['Kinder','Kinde','Kinds']), C('die Frau → die ___',['Frauen','Fraue','Frauer']), C('das Auto → die ___',['Autos','Auten','Autoe']),
 C('der Lehrer → die ___',['Lehrer','Lehrern','Lehrers']), C('das Buch → die ___',['Bücher','Buche','Buchen']), C('die Freundin → die ___',['Freundinnen','Freundinen','Freundins']),
 C('Člen v množném čísle je vždy:',['die','der','das']), I('der Tisch → die ___','Tische'), I('die Blume → die ___','Blumen'), I('der Apfel → die ___','Äpfel'),
 I('Ich spiele mit den ___. (Kinder, 3. pád)','Kindern')
]},
{ level:'A1', id:'mochte-gern', title:'möchte, gern a lieber', summary:'Ich möchte einen Kaffee. Ich spiele gern Tennis.',
html:`<h3>möchte – chtěl(a) bych</h3><p>Zdvořilý tvar, který se hodí v obchodě, restauraci, všude. Za ním stojí buď podstatné jméno ve 4. pádě, nebo infinitiv na konci věty.</p>
<table><tr><th></th><th>möchten</th></tr><tr><td>ich</td><td>möchte</td></tr><tr><td>du</td><td>möchtest</td></tr><tr><td>er/sie/es</td><td>möchte</td></tr><tr><td>wir</td><td>möchten</td></tr><tr><td>ihr</td><td>möchtet</td></tr><tr><td>sie/Sie</td><td>möchten</td></tr></table>
<div class="ex"><p><span class="de">Ich möchte einen Tee, bitte.</span> <em>– Chtěl bych čaj, prosím.</em></p><p><span class="de">Wir möchten heute ins Kino gehen.</span> <em>– Chtěli bychom dnes jít do kina.</em></p></div>
<h3>gern – rád</h3><p>Česky „rád něco dělám“ se v němčině řekne slovesem a příslovcem <b>gern</b>: <i>Ich schwimme gern.</i> Stupňování: <b>gern – lieber – am liebsten</b>.</p>
<div class="ex"><p><span class="de">Ich trinke gern Kaffee, aber lieber Tee. Am liebsten trinke ich Kakao.</span> <em>– Rád piju kávu, ale radši čaj. Nejradši piju kakao.</em></p></div>
<div class="tip"><b>mögen</b> se používá hlavně s podstatným jménem: <i>Ich mag Pizza.</i> Pro činnosti použij <b>gern</b>: <i>Ich koche gern.</i> (ne „Ich mag kochen“ – to zní neobvykle).</div>`,
exercises:[
 C('Ich ___ einen Apfelsaft, bitte.',['möchte','möchtest','möchten']), C('___ du auch ein Eis?',['Möchtest','Möchte','Möchtet']), C('Wir ___ ein Zimmer reservieren.',['möchten','möchte','möchtet']),
 C('Ich spiele ___ Fußball. (rád)',['gern','lieber','mag']), C('Tee oder Kaffee? – ___ Tee. (radši)',['Lieber','Gern','Am liebsten']), C('Was machst du am ___? (nejradši)',['liebsten','lieber','gern']),
 I('Er ___ Schokolade. (mögen)','mag'), I('Ich ___ nach Hause gehen. (chtěl bych)','möchte'),
 O('Ich möchte einen Kaffee mit Milch.'), O('Am liebsten lese ich Bücher.')
]},
{ level:'A1', id:'hodiny', title:'Kolik je hodin? (Uhrzeit)', summary:'halb drei, Viertel nach, um acht Uhr.',
html:`<p>Otázka: <b>Wie spät ist es?</b> nebo <b>Wie viel Uhr ist es?</b> Odpověď: <b>Es ist …</b></p>
<table><tr><th>čas</th><th>oficiálně</th><th>hovorově</th></tr>
<tr><td>8:00</td><td>acht Uhr</td><td>acht</td></tr>
<tr><td>8:05</td><td>acht Uhr fünf</td><td>fünf nach acht</td></tr>
<tr><td>8:15</td><td>acht Uhr fünfzehn</td><td>Viertel nach acht</td></tr>
<tr><td>8:20</td><td>acht Uhr zwanzig</td><td>zwanzig nach acht / zehn vor halb neun</td></tr>
<tr><td>8:30</td><td>acht Uhr dreißig</td><td><b>halb neun</b></td></tr>
<tr><td>8:45</td><td>acht Uhr fünfundvierzig</td><td>Viertel vor neun</td></tr>
<tr><td>20:00</td><td>zwanzig Uhr</td><td>acht (abends)</td></tr></table>
<div class="tip">Pozor: <b>halb neun</b> je 8:30, ne 9:30! Stejně jako česky „půl deváté“. V jižním Německu a Rakousku se říká i „Viertel neun“ (8:15) a „drei viertel neun“ (8:45).</div>
<p>Kdy? <b>um</b> + čas: <i>Der Zug fährt um 7 Uhr.</i> Od–do: <b>von … bis</b>: <i>Ich arbeite von 9 bis 17 Uhr.</i></p>
<div class="ex"><p><span class="de">Wann beginnt der Film? – Um Viertel nach acht.</span> <em>– Kdy začíná film? – Ve čtvrt na devět.</em></p></div>`,
exercises:[
 C('8:30 hovorově je:',['halb neun','halb acht','acht halb']), C('7:15 hovorově je:',['Viertel nach sieben','Viertel vor sieben','halb sieben']), C('9:45 hovorově je:',['Viertel vor zehn','Viertel nach neun','halb zehn']),
 C('Der Kurs beginnt ___ 10 Uhr.',['um','am','im']), C('Ich arbeite ___ 8 ___ 16 Uhr.',['von … bis','um … bis','ab … um']), C('Jak se zeptáš, kolik je hodin?',['Wie spät ist es?','Wie alt ist es?','Wie lange ist es?']),
 I('6:30 = halb ___','sieben'), I('11:50 = zehn vor ___','zwölf'), O('Der Zug fährt um halb sechs.')
]},
{ level:'A1', id:'spojky-hlavni', title:'Spojky und, aber, oder, denn, sondern', summary:'Spojky, které nemění slovosled.',
html:`<p>Tyto spojky stojí na tzv. <b>nulté pozici</b>: po nich věta pokračuje normálně, sloveso je na 2. místě.</p>
<table><tr><th>spojka</th><th>česky</th><th>příklad</th></tr>
<tr><td><b>und</b></td><td>a</td><td>Ich trinke Kaffee <b>und</b> sie trinkt Tee.</td></tr>
<tr><td><b>aber</b></td><td>ale</td><td>Das Auto ist alt, <b>aber</b> es fährt gut.</td></tr>
<tr><td><b>oder</b></td><td>nebo</td><td>Kommst du mit <b>oder</b> bleibst du hier?</td></tr>
<tr><td><b>denn</b></td><td>protože, neboť</td><td>Ich bleibe zu Hause, <b>denn</b> ich bin krank.</td></tr>
<tr><td><b>sondern</b></td><td>ale (po záporu: ne A, ale B)</td><td>Ich komme nicht aus Polen, <b>sondern</b> aus Tschechien.</td></tr></table>
<div class="tip">Zapamatuj si <b>ADUSO</b>: aber, denn, und, sondern, oder. Tyhle spojky slovosled nemění. Naopak <b>weil</b> (A2) posílá sloveso na konec: …, weil ich krank <b>bin</b>.</div>
<div class="ex"><p><span class="de">Er ist nicht dumm, sondern faul.</span> <em>– Není hloupý, ale líný.</em></p></div>`,
exercises:[
 C('Ich bin müde, ___ ich gehe ins Bett.',['und','sondern','oder']), C('Das Essen ist teuer, ___ sehr gut.',['aber','sondern','denn']),
 C('Er wohnt nicht in Wien, ___ in Graz.',['sondern','aber','oder']), C('Möchtest du Tee ___ Kaffee?',['oder','denn','sondern']),
 C('Ich lerne Deutsch, ___ ich will in Berlin studieren.',['denn','oder','sondern']), C('Ich lerne Deutsch, denn ___',['ich will in Berlin studieren.','ich in Berlin studieren will.','will ich in Berlin studieren.']),
 I('Sie ist nicht Lehrerin, ___ Ärztin.','sondern'), O('Ich komme heute nicht, denn ich habe keine Zeit.'), O('Peter spielt Gitarre und Anna singt.')
]},
{ level:'A1', id:'kam-kde', title:'Kam a kde: nach, in, zu, bei, aus', summary:'nach Hause × zu Hause, nach Berlin × in die Schweiz.',
html:`<table><tr><th>otázka</th><th>země a města</th><th>osoby</th><th>místa, budovy</th><th>domov</th></tr>
<tr><td><b>Wohin?</b> kam</td><td><b>nach</b> Berlin, nach Österreich<br><b>in die</b> Schweiz, in die USA</td><td><b>zu</b> meiner Oma, zum Arzt</td><td><b>in die</b> Schule, <b>ins</b> Kino, <b>zur</b> Post</td><td><b>nach Hause</b></td></tr>
<tr><td><b>Wo?</b> kde</td><td><b>in</b> Berlin, in Österreich<br><b>in der</b> Schweiz</td><td><b>bei</b> meiner Oma, beim Arzt</td><td><b>in der</b> Schule, <b>im</b> Kino, <b>auf der</b> Post</td><td><b>zu Hause</b></td></tr>
<tr><td><b>Woher?</b> odkud</td><td><b>aus</b> Berlin, aus der Schweiz</td><td><b>von</b> meiner Oma, vom Arzt</td><td><b>aus</b> der Schule, aus dem Kino</td><td><b>von zu Hause</b></td></tr></table>
<div class="tip">Země bez členu: <b>nach</b>. Země se členem (die Schweiz, die Türkei, die Slowakei, die USA): <b>in + Akk.</b> Po <b>zu, bei, aus, von</b> je vždy 3. pád: zum (= zu dem), zur (= zu der), beim (= bei dem), vom (= von dem).</div>
<div class="ex"><p><span class="de">Ich fahre nach Wien. Ich bin in Wien. Ich komme aus Wien.</span></p><p><span class="de">Ich gehe zum Arzt. Ich bin beim Arzt. Ich komme vom Arzt.</span></p></div>`,
exercises:[
 C('Ich fahre ___ Deutschland.',['nach','in','zu']), C('Wir fliegen ___ Türkei.',['in die','nach','zur']), C('Ich gehe jetzt ___. (domů)',['nach Hause','zu Hause','zum Haus']),
 C('Ich bin heute ___. (doma)',['zu Hause','nach Hause','bei Hause']), C('Ich gehe ___ Arzt.',['zum','beim','vom']), C('Ich war gestern ___ Arzt.',['beim','zum','nach']),
 C('Sie kommt ___ Schweiz.',['aus der','von der','nach der']), I('Ich wohne ___ Prag.','in'), I('Er geht heute Abend ___ Kino. (do kina)','ins'),
 O('Am Wochenende fahre ich zu meinen Eltern.')
]},

{ level:'A2', id:'zajmena-pady', title:'Osobní zájmena ve 3. a 4. pádě', summary:'mich, mir, dich, dir, ihn, ihm…',
html:`<table><tr><th>1. pád</th><th>4. pád (koho, co)</th><th>3. pád (komu)</th></tr>
<tr><td>ich</td><td>mich</td><td>mir</td></tr><tr><td>du</td><td>dich</td><td>dir</td></tr>
<tr><td>er</td><td>ihn</td><td>ihm</td></tr><tr><td>sie</td><td>sie</td><td>ihr</td></tr><tr><td>es</td><td>es</td><td>ihm</td></tr>
<tr><td>wir</td><td>uns</td><td>uns</td></tr><tr><td>ihr</td><td>euch</td><td>euch</td></tr><tr><td>sie / Sie</td><td>sie / Sie</td><td>ihnen / Ihnen</td></tr></table>
<p>Slovesa se 3. pádem, která se v češtině liší: <b>helfen</b> (pomoct někomu), <b>danken</b>, <b>gefallen</b> (líbit se), <b>gehören</b> (patřit), <b>schmecken</b>, <b>passen</b>, <b>antworten</b>, <b>gratulieren</b>.</p>
<div class="tip">Když jsou ve větě dvě zájmena, jde <b>4. pád před 3. pád</b>: <i>Ich gebe <b>es ihm</b>.</i> Když je jedno podstatné jméno a jedno zájmeno, jde zájmeno dřív: <i>Ich gebe <b>ihm</b> das Buch.</i></div>
<div class="ex"><p><span class="de">Kannst du mir helfen?</span> <em>– Můžeš mi pomoct?</em></p><p><span class="de">Das Kleid gefällt mir.</span> <em>– Ty šaty se mi líbí.</em></p><p><span class="de">Ich liebe dich.</span> <em>– Miluju tě.</em></p></div>`,
exercises:[
 C('Kannst du ___ helfen? (mně)',['mir','mich','ich']), C('Ich sehe ___. (ho)',['ihn','ihm','er']), C('Das gehört ___. (jí)',['ihr','sie','ihm']),
 C('Wir besuchen ___ morgen. (vás – tykání mn. č.)',['euch','ihr','uns']), C('Ich danke ___ sehr. (Vám)',['Ihnen','Sie','ihnen']), C('Der Film hat ___ gefallen. (nám)',['uns','wir','unser']),
 C('Ich gebe ___. (to jemu)',['es ihm','ihm es','ihn es']), I('Ich rufe ___ später an. (tě)','dich'), I('Wie geht es ___? (tobě)','dir'),
 O('Ich schenke ihr eine Blume.')
]},
{ level:'A2', id:'predlozky-pady', title:'Předložky se 3. a se 4. pádem', summary:'aus, bei, mit, nach, seit, von, zu × durch, für, gegen, ohne, um.',
html:`<table><tr><th>vždy 3. pád (Dativ)</th><th>vždy 4. pád (Akkusativ)</th></tr>
<tr><td><b>aus</b> – z<br><b>bei</b> – u, při<br><b>mit</b> – s<br><b>nach</b> – po, do (zemí)<br><b>seit</b> – od (doby), už<br><b>von</b> – od, z<br><b>zu</b> – k, do<br><b>gegenüber</b> – naproti</td>
<td><b>durch</b> – skrz, přes<br><b>für</b> – pro<br><b>gegen</b> – proti, kolem (času)<br><b>ohne</b> – bez<br><b>um</b> – kolem, v (hodin)<br><b>bis</b> – do</td></tr></table>
<div class="tip">Pomůcka: řadu <b>aus, bei, mit, nach, seit, von, zu</b> si zopakuj párkrát nahlas jako říkanku, to je dativ. Akuzativ je <b>„dogfu“</b>: durch, ohne, gegen, für, um.</div>
<p>Stažené tvary: <b>zum</b> = zu dem, <b>zur</b> = zu der, <b>beim</b> = bei dem, <b>vom</b> = von dem, <b>fürs</b> = für das, <b>ums</b> = um das.</p>
<div class="ex"><p><span class="de">Ich fahre mit dem Bus zur Arbeit.</span> <em>– Jezdím do práce autobusem.</em></p><p><span class="de">Das Geschenk ist für dich.</span> <em>– Ten dárek je pro tebe.</em></p><p><span class="de">Seit einem Jahr lerne ich Deutsch.</span> <em>– Učím se německy už rok.</em></p></div>`,
exercises:[
 C('Ich fahre mit ___ Zug.',['dem','den','der']), C('Das ist für ___ Mutter.',['meine','meiner','meinem']), C('Er geht ohne ___ Jacke raus.',['seine','seiner','seinem']),
 C('Ich wohne seit ___ Jahren in Wien.',['zwei','zweien','zweiten']), C('Wir laufen durch ___ Park.',['den','dem','des']), C('Sie kommt gerade aus ___ Büro.',['dem','das','den']),
 C('Ich gehe ___ Bäcker. (k pekaři)',['zum','zur','beim']), I('Ich trinke Kaffee ___ Zucker. (bez)','ohne'), I('Er arbeitet ___ Siemens. (u firmy)','bei'),
 O('Nach dem Essen gehen wir spazieren.')
]},
{ level:'A2', id:'man-jemand', title:'man, jemand, niemand, etwas, nichts, alle', summary:'Neurčitá zájmena a „man“ místo českého „se“.',
html:`<h3>man – obecný podmět</h3><p>Česká věta „Tady se nekouří“ je německy <b>Hier raucht man nicht.</b> <b>man</b> má vždy sloveso ve 3. os. j. č.</p>
<div class="ex"><p><span class="de">Wie sagt man das auf Deutsch?</span> <em>– Jak se to řekne německy?</em></p><p><span class="de">In Österreich isst man viel Schnitzel.</span> <em>– V Rakousku se jí hodně řízků.</em></p></div>
<h3>Další neurčitá zájmena</h3>
<table><tr><th>německy</th><th>česky</th><th>příklad</th></tr>
<tr><td><b>jemand</b></td><td>někdo</td><td>Hat jemand meinen Schlüssel gesehen?</td></tr>
<tr><td><b>niemand</b></td><td>nikdo</td><td>Niemand war zu Hause.</td></tr>
<tr><td><b>etwas</b> (hovorově was)</td><td>něco</td><td>Möchtest du etwas trinken?</td></tr>
<tr><td><b>nichts</b></td><td>nic</td><td>Ich habe nichts gehört.</td></tr>
<tr><td><b>alle</b></td><td>všichni</td><td>Alle sind da.</td></tr>
<tr><td><b>alles</b></td><td>všechno</td><td>Alles ist gut.</td></tr>
<tr><td><b>viele / wenige</b></td><td>mnozí / málokdo</td><td>Viele kommen mit dem Auto.</td></tr>
<tr><td><b>irgendwo / nirgendwo</b></td><td>někde / nikde</td><td>Ich finde mein Handy nirgendwo.</td></tr>
<tr><td><b>immer / nie</b></td><td>vždy / nikdy</td><td>Er kommt nie pünktlich.</td></tr></table>
<div class="tip">V němčině je ve větě <b>jen jeden zápor</b>: „Nikdo nic neřekl“ = <i>Niemand hat etwas gesagt.</i> (ne „niemand hat nichts…“).</div>`,
exercises:[
 C('Hier ___ man nicht parken.',['darf','dürfen','darfst']), C('Wie schreibt ___ das?',['man','mann','men']), C('Ist ___ zu Hause? (někdo)',['jemand','niemand','man']),
 C('Ich habe ___ verstanden. (nic)',['nichts','niemand','nie']), C('Nikdo nic neviděl.',['Niemand hat etwas gesehen.','Niemand hat nichts gesehen.','Jemand hat nichts gesehen.']),
 C('___ ist in Ordnung. (všechno)',['Alles','Alle','All']), I('Möchtest du ___ essen? (něco)','etwas'), I('Er ist ___ pünktlich. (nikdy)','nie'),
 O('In Deutschland trinkt man viel Bier.')
]},
{ level:'A2', id:'legen-liegen', title:'liegen × legen, stehen × stellen, hängen', summary:'Kde něco je (3. pád) × kam to dáváme (4. pád).',
html:`<table><tr><th>stav – Wo? + 3. pád<br>(nepravidelná)</th><th>děj – Wohin? + 4. pád<br>(pravidelná)</th></tr>
<tr><td><b>liegen</b> – ležet<br>Das Buch liegt auf dem Tisch.<br><i>lag – hat gelegen</i></td><td><b>legen</b> – položit<br>Ich lege das Buch auf den Tisch.<br><i>legte – hat gelegt</i></td></tr>
<tr><td><b>stehen</b> – stát<br>Die Vase steht auf dem Regal.<br><i>stand – hat gestanden</i></td><td><b>stellen</b> – postavit<br>Ich stelle die Vase auf das Regal.<br><i>stellte – hat gestellt</i></td></tr>
<tr><td><b>sitzen</b> – sedět<br>Die Katze sitzt auf dem Sofa.<br><i>saß – hat gesessen</i></td><td><b>setzen (sich)</b> – posadit (se)<br>Ich setze mich auf das Sofa.<br><i>setzte – hat gesetzt</i></td></tr>
<tr><td><b>hängen</b> – viset<br>Das Bild hängt an der Wand.<br><i>hing – hat gehangen</i></td><td><b>hängen</b> – pověsit<br>Ich hänge das Bild an die Wand.<br><i>hängte – hat gehängt</i></td></tr></table>
<div class="tip">Ležící věci (talíř, kniha, telefon) <b>liegen</b>, stojící věci (láhev, skříň, sklenice) <b>stehen</b>. Hlavně si pamatuj: stav = 3. pád, pohyb = 4. pád.</div>`,
exercises:[
 C('Das Handy ___ auf dem Tisch.',['liegt','legt','stellt']), C('Ich ___ das Handy auf den Tisch.',['lege','liege','lag']), C('Die Flasche ___ im Kühlschrank.',['steht','stellt','legt']),
 C('Er ___ die Flasche in den Kühlschrank.',['stellt','steht','sitzt']), C('Das Bild hängt an ___ Wand.',['der','die','den']), C('Ich hänge das Bild an ___ Wand.',['die','der','dem']),
 C('Setz dich auf ___ Stuhl!',['den','dem','der']), I('Wo ___ meine Brille? (ležet)','liegt'), I('Wir haben lange im Café ___. (sitzen, perfektum)','gesessen'),
 O('Ich lege den Schlüssel in die Schublade.')
]},
{ level:'A2', id:'dieser-welcher', title:'dieser, jeder, welcher, alle', summary:'Ukazovací a tázací zájmena se skloňují jako der, die, das.',
html:`<p><b>dieser</b> (tento), <b>jeder</b> (každý), <b>welcher</b> (který), <b>mancher</b> (leckterý) a <b>alle</b> (všichni) mají stejné koncovky jako určitý člen.</p>
<table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné</th></tr>
<tr><td>1. pád</td><td>dies<b>er</b></td><td>dies<b>e</b></td><td>dies<b>es</b></td><td>dies<b>e</b></td></tr>
<tr><td>4. pád</td><td>dies<b>en</b></td><td>dies<b>e</b></td><td>dies<b>es</b></td><td>dies<b>e</b></td></tr>
<tr><td>3. pád</td><td>dies<b>em</b></td><td>dies<b>er</b></td><td>dies<b>em</b></td><td>dies<b>en</b></td></tr></table>
<div class="tip"><b>jeder</b> se používá jen v jednotném čísle: jeder Tag, jede Woche, jedes Jahr. Pro množné číslo je <b>alle</b>: alle Tage.</div>
<div class="ex"><p><span class="de">Welcher Bus fährt zum Bahnhof? – Dieser hier.</span> <em>– Který autobus jede na nádraží? – Tenhle.</em></p><p><span class="de">Ich gehe jeden Tag joggen.</span> <em>– Každý den chodím běhat.</em></p></div>`,
exercises:[
 C('___ Jacke gefällt dir? (která)',['Welche','Welcher','Welches']), C('Ich nehme ___ Pullover. (tento, 4. pád)',['diesen','dieser','diesem']), C('Ich lerne ___ Tag Deutsch.',['jeden','jeder','jedem']),
 C('Mit ___ Zug fährst du?',['welchem','welchen','welcher']), C('___ Jahr fahren wir nach Italien.',['Jedes','Jeder','Jeden']), C('In ___ Haus wohnt mein Onkel. (tento)',['diesem','diesen','dieses']),
 I('___ Kinder spielen draußen. (všechny)','Alle'), I('___ Buch liest du gerade? (které)','Welches'), O('Diese Schuhe sind zu teuer.')
]}
);

;
/* js/data/grammar-extra-b.js */
/* Další gramatická témata B1 a B2 */
LF.grammar.push(
{ level:'B1', id:'neprime-otazky', title:'Nepřímé otázky', summary:'Weißt du, wann der Zug fährt? Ich frage, ob…',
html:`<p>Nepřímá otázka je vedlejší věta, proto je <b>sloveso na konci</b>. Často je to zdvořilejší způsob, jak se na něco zeptat.</p>
<table><tr><th>přímá otázka</th><th>nepřímá otázka</th></tr>
<tr><td>Wann <b>fährt</b> der Zug?</td><td>Können Sie mir sagen, wann der Zug <b>fährt</b>?</td></tr>
<tr><td>Wo <b>ist</b> die Post?</td><td>Wissen Sie, wo die Post <b>ist</b>?</td></tr>
<tr><td><b>Kommst</b> du morgen?</td><td>Ich möchte wissen, <b>ob</b> du morgen <b>kommst</b>.</td></tr>
<tr><td><b>Hat</b> er angerufen?</td><td>Weißt du, <b>ob</b> er angerufen <b>hat</b>?</td></tr></table>
<div class="tip">Otázky bez tázacího slova (odpověď ano/ne) se uvozují spojkou <b>ob</b> (zda, jestli). Pozor: <b>ob</b> × <b>wenn</b>: „Nevím, jestli přijde“ = <i>Ich weiß nicht, ob er kommt.</i> (nikdy wenn!)</div>
<p>Typické úvody: Können Sie mir sagen, …? Wissen Sie, …? Ich frage mich, … Ich weiß nicht, … Darf ich fragen, …?</p>`,
exercises:[
 C('Weißt du, wann der Film ___?',['beginnt','beginnt er','er beginnt']), C('Ich weiß nicht, ___ er heute kommt.',['ob','wenn','dass']), C('Können Sie mir sagen, wo ___?',['der Bahnhof ist','ist der Bahnhof','der Bahnhof sein']),
 C('Sie fragt, ___ ich Hunger habe.',['ob','wenn','was']), C('Ich frage mich, warum er nicht ___.',['angerufen hat','hat angerufen','anruft hat']),
 I('„Wie viel kostet das?“ → Können Sie mir sagen, wie viel das ___?','kostet'), I('„Hast du Zeit?“ → Er fragt, ___ ich Zeit habe.','ob'),
 O('Wissen Sie, wo hier eine Apotheke ist?'), O('Ich möchte wissen, ob das Museum heute geöffnet ist.')
]},
{ level:'B1', id:'obwohl-trotzdem', title:'obwohl, trotzdem, deshalb, sonst', summary:'Spojky × příslovce: kam jde sloveso?',
html:`<p>Stejný význam se dá vyjádřit spojkou (vedlejší věta, sloveso na konci) nebo spojovacím příslovcem (stojí na 1. místě, sloveso hned po něm).</p>
<table><tr><th>význam</th><th>spojka – sloveso na konci</th><th>příslovce – sloveso na 2. místě</th></tr>
<tr><td>přípustka (i když)</td><td>Ich gehe spazieren, <b>obwohl</b> es <b>regnet</b>.</td><td>Es regnet. <b>Trotzdem gehe</b> ich spazieren.</td></tr>
<tr><td>důsledek (proto)</td><td>Ich bin müde, <b>weil</b> ich wenig <b>geschlafen habe</b>.</td><td>Ich habe wenig geschlafen. <b>Deshalb / Deswegen / Darum bin</b> ich müde.</td></tr>
<tr><td>jinak</td><td>–</td><td>Beeil dich, <b>sonst verpassen</b> wir den Zug.</td></tr>
<tr><td>potom</td><td><b>nachdem</b> ich gegessen <b>hatte</b></td><td><b>Danach / Dann gehe</b> ich schlafen.</td></tr>
<tr><td>naopak</td><td><b>während</b> er arbeitet (zatímco)</td><td>Er arbeitet viel. Sie <b>dagegen</b> faulenzt.</td></tr></table>
<div class="tip">Po <b>trotzdem, deshalb, sonst, dann, danach, außerdem</b> následuje sloveso hned, pak podmět (inverze): <i>Deshalb <b>bleibe ich</b> zu Hause.</i></div>`,
exercises:[
 C('Er kommt mit, ___ er keine Lust hat.',['obwohl','trotzdem','deshalb']), C('Er hat keine Lust. ___ kommt er mit.',['Trotzdem','Obwohl','Weil']),
 C('Es ist kalt. Deshalb ___ eine Jacke.',['ziehe ich','ich ziehe','ich ziehe an']), C('Nimm einen Schirm, ___ wirst du nass.',['sonst','obwohl','deshalb']),
 C('Obwohl ich krank war, ___ ich zur Arbeit gegangen.',['bin','habe','ich bin']), I('Ich hatte kein Geld. ___ bin ich zu Hause geblieben. (proto)','Deshalb'),
 I('Sie lernt viel, ___ sie die Prüfung schon bestanden hat. (ačkoli)','obwohl'), O('Trotzdem gehen wir heute ins Schwimmbad.'), O('Ich gehe joggen, obwohl es regnet.')
]},
{ level:'B1', id:'n-deklinace', title:'N-deklinace (slabé skloňování)', summary:'der Student – den Studenten, der Junge – dem Jungen.',
html:`<p>Některá podstatná jména mužského rodu dostávají <b>-(e)n</b> ve všech pádech kromě 1. pádu jednotného čísla.</p>
<table><tr><th></th><th>jednotné</th><th>množné</th></tr>
<tr><td>1. pád</td><td>der Student</td><td>die Student<b>en</b></td></tr>
<tr><td>4. pád</td><td>den Student<b>en</b></td><td>die Student<b>en</b></td></tr>
<tr><td>3. pád</td><td>dem Student<b>en</b></td><td>den Student<b>en</b></td></tr>
<tr><td>2. pád</td><td>des Student<b>en</b></td><td>der Student<b>en</b></td></tr></table>
<h3>Která slova to jsou?</h3>
<ul><li>mužská na <b>-e</b> (osoby, zvířata, národnosti): der Junge, der Kollege, der Kunde, der Neffe, der Löwe, der Affe, der Tscheche, der Franzose</li>
<li>cizí slova na <b>-ent, -ant, -ist, -at, -oge, -soph</b>: der Student, der Präsident, der Praktikant, der Polizist, der Journalist, der Soldat, der Kandidat, der Biologe, der Philosoph</li>
<li>některá další: der Mensch, der Herr (den Herr<b>n</b>), der Nachbar, der Bauer, der Held, der Prinz, der Bär</li></ul>
<div class="tip">Výjimky s -ns ve 2. pádě: der Name – des Namens, der Gedanke – des Gedankens, der Buchstabe, der Glaube. A das Herz – des Herzens, dem Herzen.</div>
<div class="ex"><p><span class="de">Ich habe den Polizisten gefragt.</span> <em>– Zeptal jsem se policisty.</em></p><p><span class="de">Kennst du meinen Nachbarn?</span> <em>– Znáš mého souseda?</em></p></div>`,
exercises:[
 C('Ich kenne den ___ nicht.',['Studenten','Student','Studente']), C('Wir helfen dem ___.',['Kollegen','Kollege','Kollegens']), C('Sie spricht mit ___ Herrn.',['dem','den','der']),
 C('Das ist das Auto des ___.',['Nachbarn','Nachbar','Nachbars']), C('Der Polizist fragt ___.',['den Jungen','den Junge','dem Jungen']), C('Wie ist Ihr ___? (jméno, 1. pád)',['Name','Namen','Namens']),
 I('Ich habe gestern den ___ gesehen. (Präsident)','Präsidenten'), I('Das ist die Idee eines ___. (Mensch, 2. pád)','Menschen'), O('Der Journalist interviewt den Präsidenten.')
]},
{ level:'B1', id:'lassen', title:'Sloveso lassen', summary:'nechat (si) něco udělat, nechat být, dovolit.',
html:`<table><tr><th>význam</th><th>příklad</th></tr>
<tr><td>nechat si něco udělat (někým)</td><td>Ich <b>lasse</b> mir die Haare <b>schneiden</b>. <em>– Nechávám si stříhat vlasy.</em></td></tr>
<tr><td>dovolit, nechat někoho</td><td>Meine Eltern <b>lassen</b> mich nicht allein <b>reisen</b>. <em>– Rodiče mě nenechají cestovat samotného.</em></td></tr>
<tr><td>nechat (někde, být)</td><td>Ich habe mein Handy im Auto <b>gelassen</b>. <em>– Nechal jsem telefon v autě.</em></td></tr>
<tr><td>přestat</td><td><b>Lass</b> das! <em>– Nech toho!</em></td></tr>
<tr><td>sich lassen = dá se</td><td>Das Fenster <b>lässt sich</b> nicht öffnen. <em>– Okno nejde otevřít.</em></td></tr>
<tr><td>návrh: pojďme</td><td><b>Lass uns</b> ins Kino gehen! <em>– Pojďme do kina!</em></td></tr></table>
<p>Tvary: ich lasse, du <b>lässt</b>, er <b>lässt</b> · ließ · hat gelassen.</p>
<div class="tip">S jiným infinitivem má perfektum <b>dva infinitivy</b>: <i>Ich habe mein Auto reparieren <b>lassen</b>.</i> (ne gelassen). Bez dalšího slovesa je <i>gelassen</i>: <i>Ich habe die Tasche zu Hause gelassen.</i></div>`,
exercises:[
 C('Ich ___ mein Auto reparieren.',['lasse','lässt','lassen']), C('Er ___ sich einen Anzug machen.',['lässt','lasst','lasse']), C('Ich habe meine Jacke im Restaurant ___.',['gelassen','lassen','gelasst']),
 C('Ich habe mir die Haare schneiden ___.',['lassen','gelassen','gelasst']), C('„Pojďme jít domů“ =',['Lass uns nach Hause gehen!','Lassen wir nach Hause!','Lass gehen nach Hause!']),
 C('Das Problem ___ sich leicht lösen.',['lässt','lasst','ist']), I('Meine Eltern ___ mich nicht auf die Party gehen. (lassen)','lassen'),
 O('Wir lassen das Bad renovieren.'), O('Lass mich bitte in Ruhe!')
]},
{ level:'B1', id:'damit-um-zu', title:'Účel: um … zu a damit', summary:'Ich lerne, um… × Ich erkläre es, damit du…',
html:`<p>Obě vyjadřují účel (aby). Rozhoduje <b>podmět</b>:</p>
<table><tr><th>stejný podmět v obou větách</th><th>různé podměty</th></tr>
<tr><td><b>um … zu</b> + infinitiv<br><b>Ich</b> lerne Deutsch, <b>um</b> in Wien <b>zu arbeiten</b>.</td><td><b>damit</b> + vedlejší věta<br><b>Ich</b> spreche langsam, <b>damit du</b> mich <b>verstehst</b>.</td></tr></table>
<p><b>damit</b> jde použít i při stejném podmětu (<i>Ich lerne, damit ich die Prüfung bestehe</i>), <b>um … zu</b> ale jen při stejném podmětu.</p>
<div class="tip">Odlučitelná slovesa mají <b>zu</b> uprostřed: um früh auf<b>zu</b>stehen. V otázce na účel se ptáš <b>Wozu?</b> nebo <b>Wofür?</b> (k čemu). Česky „abych“ nikdy nepřekládej jako „dass“!</div>
<div class="ex"><p><span class="de">Ich spare Geld, um mir ein Auto zu kaufen.</span> <em>– Šetřím, abych si koupil auto.</em></p><p><span class="de">Die Mutter kocht, damit die Kinder etwas essen.</span> <em>– Matka vaří, aby děti něco jedly.</em></p></div>`,
exercises:[
 C('Ich gehe ins Fitnessstudio, ___ fit zu bleiben.',['um','damit','dass']), C('Ich gebe dir Geld, ___ du ein Ticket kaufst.',['damit','um','dass']),
 C('Er fährt nach Berlin, um seine Oma ___.',['zu besuchen','besuchen','besucht']), C('Ich stehe früh auf, um den Bus nicht ___.',['zu verpassen','verpassen','zu verpasst']),
 C('Wir sprechen leise, damit das Baby ___.',['schläft','zu schlafen','schlafen']), I('Sie lernt viel, um die Prüfung zu ___. (bestehen)','bestehen'),
 I('Ich rufe dich an, ___ du nicht vergisst. (aby)','damit'), O('Ich mache das Fenster auf, um frische Luft zu bekommen.'), O('Er erklärt es zweimal, damit alle es verstehen.')
]},

{ level:'B2', id:'modalni-castice', title:'Modální částice: doch, ja, mal, eben, halt', summary:'Malá slova, která dodají větě emoce a přirozenost.',
html:`<p>Částice nemění obsah věty, ale její <b>tón</b>. Rodilí mluvčí je používají neustále a bez nich zní němčina strojeně.</p>
<table><tr><th>částice</th><th>funkce</th><th>příklad</th></tr>
<tr><td><b>doch</b></td><td>naléhání, výtka, „přece“</td><td>Komm <b>doch</b> mit! Das weißt du <b>doch</b>!</td></tr>
<tr><td><b>doch</b> (odpověď)</td><td>ano – na zápornou otázku</td><td>Kommst du nicht? – <b>Doch!</b></td></tr>
<tr><td><b>ja</b></td><td>známá věc, překvapení</td><td>Das ist <b>ja</b> toll! Er ist <b>ja</b> Arzt.</td></tr>
<tr><td><b>mal</b></td><td>změkčuje prosbu („jen“)</td><td>Kannst du <b>mal</b> kommen? Schau <b>mal</b>!</td></tr>
<tr><td><b>eben / halt</b></td><td>tak to prostě je</td><td>Das ist <b>eben</b> so. Dann gehen wir <b>halt</b> zu Fuß.</td></tr>
<tr><td><b>denn</b></td><td>zájem v otázce</td><td>Was machst du <b>denn</b> hier? Wie geht's <b>denn</b>?</td></tr>
<tr><td><b>wohl</b></td><td>domněnka</td><td>Er ist <b>wohl</b> krank. (asi)</td></tr>
<tr><td><b>schon</b></td><td>uklidnění</td><td>Das wird <b>schon</b> klappen.</td></tr>
<tr><td><b>bloß / nur</b></td><td>varování, přání</td><td>Mach das <b>bloß</b> nicht! Wenn ich <b>nur</b> Zeit hätte!</td></tr>
<tr><td><b>eigentlich</b></td><td>vlastně, mimochodem</td><td>Wie alt bist du <b>eigentlich</b>?</td></tr></table>
<div class="tip"><b>halt</b> je typické pro jih (Bavorsko, Rakousko), <b>eben</b> pro sever. Částice jsou nepřízvučné a stojí většinou hned za slovesem nebo zájmenem.</div>`,
exercises:[
 C('Hast du keinen Hunger? – ___, ich habe großen Hunger!',['Doch','Ja','Mal']), C('Kannst du ___ das Fenster aufmachen? (změkčení)',['mal','ja','eben']),
 C('Was ist ___ los? (zájem v otázce)',['denn','ja','halt']), C('Das ist ___ eine tolle Überraschung! (překvapení)',['ja','denn','mal']),
 C('Er antwortet nicht. Er schläft ___. (asi)',['wohl','doch','mal']), C('Keine Sorge, das schaffst du ___.',['schon','denn','eben']),
 C('Der Bus ist weg. Dann gehen wir ___ zu Fuß.',['halt','denn','ja']), I('Komm ___ mit! Es wird lustig! (přece)','doch'), O('Wie spät ist es denn?')
]},
{ level:'B2', id:'vztazne-pokrocile', title:'Vztažné věty s was, wo, wer a s předložkou', summary:'alles, was… · die Stadt, in der / wo… · Wer…, der…',
html:`<h3>was</h3><p>Po <b>alles, nichts, etwas, vieles, das</b>, po zpřídavnělých superlativech a když se vztahuje k celé větě:</p>
<div class="ex"><p><span class="de">Das ist alles, was ich weiß.</span> <em>– To je všechno, co vím.</em></p><p><span class="de">Das ist das Beste, was mir passiert ist.</span> <em>– To je to nejlepší, co se mi stalo.</em></p><p><span class="de">Er hat die Prüfung bestanden, was mich sehr freut.</span> <em>– Udělal zkoušku, což mě moc těší.</em></p></div>
<h3>wo a předložka + vztažné zájmeno</h3>
<table><tr><th>se zájmenem</th><th>s wo</th></tr>
<tr><td>Das ist die Stadt, <b>in der</b> ich geboren bin.</td><td>Das ist die Stadt, <b>wo</b> ich geboren bin.</td></tr>
<tr><td>Die Frau, <b>mit der</b> ich spreche, ist Ärztin.</td><td>–</td></tr>
<tr><td>Das ist etwas, <b>woran</b> ich oft denke.</td><td>(wo + předložka po was/etwas)</td></tr></table>
<h3>wer … (der)</h3><p>Obecný vztah „kdo…, ten…“: <i><b>Wer</b> zu spät kommt, (<b>der</b>) muss warten.</i> <i><b>Wer</b> A sagt, muss auch B sagen.</i></p>
<div class="tip">Vztažné zájmeno ve 2. pádě: <b>dessen</b> (m., s.), <b>deren</b> (ž., mn.): <i>der Mann, dessen Auto gestohlen wurde</i> · <i>die Frau, deren Sohn hier studiert</i>.</div>`,
exercises:[
 C('Das ist alles, ___ ich habe.',['was','das','der']), C('Er hat mir geholfen, ___ sehr nett war.',['was','das','der']), C('Wien ist die Stadt, ___ ich am liebsten wohne.',['in der','in die','in dem']),
 C('Das ist der Kollege, ___ ich oft arbeite.',['mit dem','mit den','mit der']), C('___ nicht arbeitet, soll auch nicht essen.',['Wer','Was','Der']), C('Das Kind, ___ Eltern verreist sind, bleibt bei uns.',['dessen','deren','dem']),
 C('Es gibt nichts, ___ ich mich mehr freue.',['worauf','was','auf was']), I('Das ist das Schönste, ___ ich je gesehen habe.','was'), O('Das ist das Haus, in dem ich aufgewachsen bin.')
]},
{ level:'B2', id:'podminky-pokrocile', title:'Podmínky: falls, sofern, es sei denn, vorausgesetzt', summary:'Pokročilé podmínkové věty i bez wenn.',
html:`<table><tr><th>výraz</th><th>význam</th><th>příklad</th></tr>
<tr><td><b>falls</b></td><td>pokud, v případě že</td><td><b>Falls</b> es regnet, bleiben wir zu Hause.</td></tr>
<tr><td><b>sofern</b></td><td>pokud, za předpokladu</td><td>Ich komme, <b>sofern</b> ich Zeit habe.</td></tr>
<tr><td><b>vorausgesetzt, (dass)</b></td><td>za předpokladu, že</td><td>Wir fahren, <b>vorausgesetzt</b>, das Wetter ist gut.</td></tr>
<tr><td><b>es sei denn</b></td><td>ledaže by</td><td>Ich komme morgen, <b>es sei denn</b>, ich bin krank.</td></tr>
<tr><td><b>im Falle</b> + Gen.</td><td>v případě</td><td><b>Im Falle eines</b> Brandes den Aufzug nicht benutzen.</td></tr>
<tr><td><b>bei</b> + Dat.</td><td>při</td><td><b>Bei</b> Regen fällt das Konzert aus.</td></tr>
<tr><td><b>ohne</b> + Akk.</td><td>bez (podmínka)</td><td><b>Ohne</b> deine Hilfe hätte ich es nicht geschafft.</td></tr></table>
<h3>Podmínka bez wenn</h3><p>Sloveso jde na <b>první místo</b>, druhá věta často začíná <b>dann / so</b>:</p>
<div class="ex"><p><span class="de">Hast du Fragen, (dann) ruf mich an.</span> = Wenn du Fragen hast, ruf mich an.</p><p><span class="de">Hätte ich das gewusst, wäre ich gekommen.</span> <em>– Kdybych to věděl, byl bych přišel.</em></p><p><span class="de">Sollten Sie Probleme haben, melden Sie sich.</span> <em>– Pokud byste měli problémy, ozvěte se.</em></p></div>
<div class="tip">Za <b>es sei denn</b> následuje věta s normálním slovosledem (sloveso na 2. místě), nebo vedlejší věta s <i>dass</i>.</div>`,
exercises:[
 C('Ich helfe dir, ___ ich Zeit habe.',['sofern','es sei denn','ohne']), C('Wir gehen baden, ___ es regnet.',['es sei denn','falls','sofern']),
 C('___ Sie Fragen haben, rufen Sie uns an.',['Sollten','Würden','Hätten']), C('___ ich mehr Geld, würde ich reisen.',['Hätte','Habe','Wäre']),
 C('___ Glatteis bitte langsam fahren.',['Bei','Falls','Mit']), C('Im Falle ___ Unfalls rufen Sie 112.',['eines','einem','einen']),
 I('___ du Hilfe brauchst, sag Bescheid. (pokud)','Falls'), O('Hätte ich mehr Zeit, würde ich Spanisch lernen.'), O('Wir fahren morgen, es sei denn, das Auto ist kaputt.')
]},
{ level:'B2', id:'slovotvorba', title:'Tvoření slov: předpony a přípony', summary:'-ung, -heit, -keit, -bar, -los, un-, ver-, ent-, miss-.',
html:`<h3>Přípony podstatných jmen (určují rod!)</h3>
<table><tr><th>přípona</th><th>rod</th><th>příklady</th></tr>
<tr><td>-ung, -heit, -keit, -schaft, -ion, -tät, -ei, -ik</td><td><b>die</b></td><td>die Wohnung, die Freiheit, die Möglichkeit, die Freundschaft, die Nation, die Qualität, die Bäckerei, die Musik</td></tr>
<tr><td>-chen, -lein, -um, -ment, -nis (většinou)</td><td><b>das</b></td><td>das Mädchen, das Zentrum, das Dokument, das Ergebnis</td></tr>
<tr><td>-er, -ling, -ismus, -or, -ant</td><td><b>der</b></td><td>der Lehrer, der Frühling, der Tourismus, der Motor, der Praktikant</td></tr></table>
<h3>Přípony přídavných jmen</h3>
<table><tr><th>přípona</th><th>význam</th><th>příklady</th></tr>
<tr><td><b>-bar</b></td><td>dá se</td><td>essbar (jedlý), machbar, lesbar</td></tr>
<tr><td><b>-los</b></td><td>bez</td><td>arbeitslos, kostenlos, hoffnungslos</td></tr>
<tr><td><b>-voll</b></td><td>plný</td><td>wertvoll, sinnvoll, liebevoll</td></tr>
<tr><td><b>-reich / -arm</b></td><td>bohatý / chudý na</td><td>erfolgreich, kalorienarm</td></tr>
<tr><td><b>-lich, -ig, -isch</b></td><td>vlastnost</td><td>freundlich, lustig, typisch</td></tr></table>
<h3>Předpony</h3>
<table><tr><th>předpona</th><th>význam</th><th>příklady</th></tr>
<tr><td><b>un-</b></td><td>ne-</td><td>unmöglich, unglücklich, die Unruhe</td></tr>
<tr><td><b>miss-</b></td><td>špatně, ne-</td><td>missverstehen, der Misserfolg</td></tr>
<tr><td><b>ver-</b></td><td>chyba, změna, spotřeba</td><td>sich verfahren (zabloudit), verschlafen, verbrauchen</td></tr>
<tr><td><b>ent-</b></td><td>odstranění, od-</td><td>entfernen, entkommen, entspannen</td></tr>
<tr><td><b>zer-</b></td><td>rozbití na kusy</td><td>zerbrechen, zerstören</td></tr>
<tr><td><b>be-</b></td><td>dělá sloveso přechodným</td><td>antworten auf → beantworten (+Akk.)</td></tr></table>`,
exercises:[
 C('Rod: ___ Erfahrung',['die','der','das']), C('Rod: ___ Ergebnis',['das','die','der']), C('Rod: ___ Gesundheit',['die','das','der']),
 C('Co se dá jíst?',['essbar','esslos','essvoll']), C('„bez práce“ =',['arbeitslos','arbeitsbar','unarbeit']), C('Ich habe dich ___. (špatně jsem tě pochopil)',['missverstanden','verstanden','unverstanden']),
 C('Ich habe heute ___ und kam zu spät. (zaspal)',['verschlafen','entschlafen','zerschlafen']), I('frei → die ___ (svoboda)','Freiheit'), I('möglich → ___ (nemožný)','unmöglich'),
 M([['die Zukunft','budoucnost'],['kostenlos','zdarma'],['zerstören','zničit'],['sinnvoll','smysluplný'],['die Möglichkeit','možnost']])
]}
);

;
/* js/data/ulohy.js */
/* Nadpis úlohy: o čem otázka je (souhrnný test, náhodná gramatika, moje chyby, dnešní plán).
   id tématu: [nadpis, krátké vysvětlení, výjimky?]
   Výjimky = { 'pořadí,pořadí': [nadpis, vysvětlení] } pro úlohy, které v tématu zkoušejí něco jiného (počítá se od 0).
   Pozor: nadpis ani vysvětlení nesmí prozradit odpověď. */
LF.tasks = {
  /* A1 */
  'sein-zajmena': ['Sloveso být (sein)', 'já jsem, ty jsi, on je…', { 5: ['Osobní zájmena', 'já, ty, on, vy…'], 9: ['Osobní zájmena', 'já, ty, on, vy…'] }],
  'casovani': ['Přítomný čas', 'Jakou koncovku má sloveso u téhle osoby?'],
  'haben-nepravidelna': ['Přítomný čas: nepravidelná slovesa', 'U některých osob se mění i samohláska ve slovese.'],
  'cleny-rod': ['Člen: der, die, nebo das?', 'Jaký rod má podstatné jméno?', { '6,7': ['Neurčitý člen', 'ein, eine, nebo einen?'], 9: ['Množné číslo', 'Jedna věc, víc věcí.'] }],
  'jak-poznat-rod': ['Člen: der, die, nebo das?', 'Rod často poznáš podle konce slova.', { '10,11,12,13': ['Člen ve větě', 'Určitý, neurčitý, nebo žádný?'], 14: ['Předložka spojená se členem', 'Dvě slova se zkrátí do jednoho.'] }],
  'akuzativ': ['4. pád (akuzativ)', 'Koho? Co? Vidím, mám, kupuju…', { 4: ['1., nebo 4. pád?', 'Kdo? Co? Nebo koho? Co?'], '5,6,7': ['Osobní zájmena ve 4. pádě', 'mě, tebe, jeho, vás…'] }],
  'slovosled': ['Pořadí slov ve větě', 'Kam patří sloveso?', { '4,5,6,9': ['Tázací slova', 'kdo, kde, odkud, kdy, jak…'], 8: ['Odpověď na zápornou otázku', 'ano, ne, nebo ale ano?'] }],
  'zapor': ['Zápor: nicht, nebo kein?', 'ne, nebo žádný?'],
  'modalni': ['Modální slovesa', 'moct, muset, smět, chtít…'],
  'privlastnovaci': ['Přivlastňovací zájmena', 'Čí to je? můj, tvůj, jeho, její…'],
  'odlucitelna': ['Slovesa s předponou', 'Předpona se někdy oddělí a jde na konec věty.'],
  'predlozky-casu': ['Předložky u času', 'Kdy? V kolik, který den, který měsíc…', { '3,4,7': ['Kolik je hodin?', 'čtvrt, půl, tři čtvrtě…'] }],
  'cisla': ['Čísla', 'Jak se číslo řekne německy?', { '6,7': ['Datum', 'Kolikátého je? první, druhý, třetí…'] }],
  'w-otazky': ['Tázací slova', 'kdo, kde, kam, kdy, proč…'],
  'mnozne-cislo': ['Množné číslo', 'Jedna věc, víc věcí.', { 10: ['Množné číslo ve 3. pádě', 's kým? s čím?'] }],
  'mochte-gern': ['Co chci a co mám rád', 'chtěl bych, rád, radši, nejradši'],
  'hodiny': ['Kolik je hodin?', 'čtvrt, půl, tři čtvrtě…', { '3,4': ['Předložky u času', 'V kolik? Od kdy do kdy?'] }],
  'spojky-hlavni': ['Spojky', 'a, ale, nebo, protože, nýbrž'],
  'kam-kde': ['Kam, kde a odkud', 'Která předložka se sem hodí?'],
  /* A2 */
  'perfektum': ['Minulý čas (perfektum)', 'Co se stalo? Jaký tvar má sloveso na konci?', { '6,7,8,9,10': ['Minulý čas (perfektum)', 'Pomocné sloveso: haben, nebo sein?'], '11,12': ['Minulý čas (perfektum)', 'Co se stalo? Pozor na pořadí slov.'] }],
  'dativ': ['3. pád (dativ)', 'Komu? Čemu? Také po některých předložkách.'],
  'wechsel': ['Kde, nebo kam?', 'Kde? = 3. pád. Kam? = 4. pád.', { '6,7': ['Stát, nebo postavit?', 'Věc někde je, nebo ji tam někdo dává?'] }],
  'prateritum-sein': ['Minulý čas (préteritum)', 'byl, měl, mohl, musel, chtěl…'],
  'vedlejsi-vety': ['Vedlejší věty', 'protože, že, když…: kam patří sloveso?', { '5,6': ['Spojky ve vedlejší větě', 'Která spojka sem patří podle významu?'] }],
  'stupnovani': ['Stupňování', 'malý, menší, nejmenší', { '5,6': ['Srovnávání', 'stejný jako, větší než'] }],
  'zvratna': ['Zvratná slovesa', 'Jak se řekne „se“ a „si“ u téhle osoby?'],
  'imperativ': ['Rozkazovací způsob', 'Pojď! Počkejte! Buďte zticha!'],
  'pridavna-pred': ['Koncovky přídavných jmen', 'Jakou koncovku má přídavné jméno po členu?'],
  'zajmena-pady': ['Osobní zájmena ve 3. a 4. pádě', 'mně, nebo mě? jemu, nebo jeho?'],
  'predlozky-pady': ['Předložky a pády', 'Která předložka sem patří a jaký pád je po ní?'],
  'man-jemand': ['Neurčitá a záporná zájmena', 'někdo, nikdo, něco, nic, všechno…'],
  'legen-liegen': ['Ležet, nebo položit?', 'Věc někde je, nebo ji tam někdo dává?', { '4,5,6': ['Kde, nebo kam?', 'Kde? = 3. pád. Kam? = 4. pád.'], 8: ['Minulý čas (perfektum)', 'Jaký tvar má sloveso na konci?'] }],
  'dieser-welcher': ['Který, tento, každý, všichni', 'Vyber zájmeno a jeho správnou koncovku.'],
  /* B1 */
  'prateritum': ['Minulý čas (préteritum)', 'Minulý čas z knih a vyprávění, sloveso je jen jedno slovo.'],
  'adj-sklonovani': ['Koncovky přídavných jmen', 'Rozhoduje člen, rod a pád.'],
  'vztazne-vety': ['Vztažné věty', 'Muž, který… Žena, které… Všechno, co…'],
  'konjunktiv2': ['Podmiňovací způsob (Konjunktiv II)', 'byl bych, měl bych, mohl byste, kdyby…'],
  'pasiv': ['Trpný rod (pasivum)', 'Něco se dělá, bylo uděláno. Kdo to dělá, není hlavní.'],
  'zu-infinitiv': ['Infinitiv: se zu, nebo bez?', 'Jak připojit druhé sloveso?', { '1,4,5,6': ['Účel a způsob', 'aby, aniž by'] }],
  'genitiv': ['2. pád (genitiv)', 'Koho? Čeho? Čí to je?', { '2,3,4': ['Předložky s 2. pádem', 'kvůli, navzdory, během'] }],
  'plusquam': ['Předminulý čas (plusquamperfektum)', 'Co se stalo ještě předtím?', { '0,1,5,6': ['Časové spojky', 'když, než, dokud…'] }],
  'predlozkova-slovesa': ['Slovesa s předložkou', 'Která předložka patří ke slovesu?', { '5,7,8': ['Otázky s předložkou', 'na koho? na co? o čem?'], 6: ['Zájmena s předložkou', 'na to, o tom, s tím…'] }],
  'neprime-otazky': ['Nepřímé otázky', 'Víš, kdy…? Ptá se, jestli…'],
  'obwohl-trotzdem': ['Ačkoli, přesto, proto, jinak', 'Která spojka sem patří a jaké je po ní pořadí slov?'],
  'n-deklinace': ['Mužská jména s koncovkou -n', 'N-deklinace: der Löwe, ale den Löwen'],
  'lassen': ['Sloveso lassen', 'nechat, nechat si něco udělat'],
  'damit-um-zu': ['Účel: aby', 'Za jakým účelem to někdo dělá?'],
  /* B2 */
  'konjunktiv1': ['Nepřímá řeč (Konjunktiv I)', 'Říká, že… Předáváš, co řekl někdo jiný.'],
  'pasiv-pokrocily': ['Trpný rod a jeho náhrady', 'je zavřeno, dá se vyřešit, musí se zaplatit'],
  'konjunktiv2-minuly': ['Podmiňovací způsob v minulosti', 'Co by se bývalo stalo, kdyby…', { 4: ['Jako by (als ob)', 'Dělá, jako by něco byla pravda.'] }],
  'dvojite-spojky': ['Dvojité spojky', 'ani – ani, jak – tak, čím – tím', { '4,5,6': ['Spojky', 'Která spojka sem patří podle významu?'] }],
  'participia': ['Příčestí jako přídavné jméno', 'spící, ukradený, uvařený'],
  'futur': ['Budoucí čas (Futur I)', 'Co bude, nebo co asi teď je.', { '2,3,4': ['Budoucí čas (Futur II)', 'Co už bude hotové, nebo co se asi stalo.'] }],
  'nominalni-styl': ['Ustálená spojení', 'Které slovo k těm ostatním patří?', { '6,7': ['Podstatné jméno ze slovesa', 'číst → čtení'], 9: ['Přivlastňovací zájmeno ve 2. pádě', 'Navzdory čemu?'] }],
  'subjektivni-modalni': ['Modální slovesa: domněnky', 'prý, určitě, asi, to není možné'],
  'modalni-castice': ['Částice', 'Malá slova, která dodají větě tón: přece, asi, prostě…', { 0: ['Odpověď na zápornou otázku', 'ano, ne, nebo ale ano?'] }],
  'vztazne-pokrocile': ['Vztažné věty', 'Všechno, co… Město, kde… Kolega, se kterým…'],
  'podminky-pokrocile': ['Podmínky', 'pokud, ledaže, kdyby, v případě…'],
  'slovotvorba': ['Tvoření slov', 'Předpony a přípony mění význam slova.', { '0,1,2': ['Člen: der, die, nebo das?', 'Rod poznáš podle přípony.'], 9: ['Význam slov', 'Co slovo znamená česky?'] }]
};
/* taskOf(id tématu, pořadí úlohy) → [nadpis, vysvětlení] nebo null */
LF.taskOf = (id, k) => {
  const t = LF.tasks[id]; if (!t) return null;
  for (const key in t[2] || {}) if (key.split(',').includes(String(k))) return t[2][key];
  return [t[0], t[1]];
};
/* Didaktické testy: co zkouší jednotlivé úlohy v doplňování a v gramatice.
   id testu: { cloze: [nadpis úlohy 1, 2…], mc: [nadpis úlohy 1, 2…] } – pořadí jako v testy.js */
LF.testTasks = {
  'a1-1': {
    cloze: ['Sloveso být (sein)', 'Předložka místa: kde?', 'Přítomný čas: koncovka slovesa', 'Osobní zájmeno: kdo?', 'Přítomný čas: koncovka slovesa', 'Přivlastňovací zájmeno: čí?'],
    mc: ['Přítomný čas: koncovka slovesa', 'Neurčitý člen', 'Přivlastňovací zájmeno: můj, moje', 'Předložka místa: kam?', 'Neurčitý člen ve 4. pádě', 'Modální sloveso: muset', 'Tázací slovo', 'Zápor: žádný, nebo ne?'] },
  'a1-2': {
    cloze: ['Ustálená fráze: jak se máš?', 'Předložka místa: kde?', 'Počasí: sloveso, nebo podstatné jméno?', 'Přítomný čas: koncovka slovesa', 'Předložka: u koho?', 'Slovní zásoba: rozloučení'],
    mc: ['Přítomný čas: koncovka slovesa', 'Přítomný čas: koncovka slovesa', 'Předložka místa: kde?', 'Neurčitý člen ve 4. pádě', 'Slovní zásoba: čas a kalendář', 'Tvar slovesa po modálním slovese', 'Slovní zásoba: nakupování oblečení', 'Předložka: čím jedu?'] },
  'a2-1': {
    cloze: ['Minulý čas (perfektum): pomocné sloveso', 'Předložka: o čem, odkud, kam?', 'Srovnávání dvou věcí', 'Předložka místa: kde?', 'Spojka: důvod', 'Minulý čas (perfektum): tvar slovesa'],
    mc: ['3. pád (dativ): komu?', 'Osobní zájmeno: komu?', 'Spojka ve vedlejší větě', 'Minulý čas (perfektum): tvar slovesa', 'Stupňování přídavných jmen', 'Kam? Předložka a pád', 'Minulý čas (préteritum)', 'Sloveso s předložkou: zajímat se o'] },
  'a2-2': {
    cloze: ['Srovnávání dvou věcí', 'Spojka podle významu věty', 'Sloveso polohy: kde co je?', 'Kam? Předložka a pád', 'Osobní zájmeno: komu?', 'Předložka: pozvat na co?'],
    mc: ['Minulý čas (perfektum): pomocné sloveso', 'Slovní zásoba: co mě bolí', 'Spojka ve vedlejší větě', 'Minulý čas (perfektum): ležet, nebo položit?', 'Sloveso s předložkou: těšit se na', 'Spojka: když', 'Stupňování přídavných jmen', 'Sloveso s odlučitelnou předponou'] },
  'b1-1': {
    cloze: ['Spojka: důvod', 'Spojka ve vedlejší větě', 'Zdvořilá prosba', 'Nepřímá otázka', 'Sloveso s předložkou: těšit se na', 'Slovní zásoba: podobná slovesa'],
    mc: ['Vztažná věta: který, kterému', 'Podmiňovací způsob: kdyby', 'Trpný rod: bylo uděláno', 'Infinitiv se zu', 'Předložka a pád po ní', 'Spojka: když', '3. pád (dativ) po předložce', 'Sloveso s předložkou: čekat na'] },
  'b1-2': {
    cloze: ['Slovní zásoba: podobná slovesa', 'Spojka: účel (aby)', 'Stupňování: rád, radši', 'Vztažná věta: ve kterých', 'Slovní zásoba: podobná slovesa', 'Modální sloveso: mělo by se'],
    mc: ['Sloveso s předložkou: ucházet se o', 'Spojka podle významu věty', 'Trpný rod v minulosti', 'Infinitiv: se zu, nebo bez?', 'Koncovka přídavného jména', 'Spojka: jako by', 'Nepřímá otázka: pořadí slov', 'Sloveso lassen: nechat si něco udělat'] },
  'b2-1': {
    cloze: ['Minulý čas (perfektum): tvar slovesa', 'Dvojitá spojka: nejen, ale i', 'Předložka: podle koho?', 'Spojka: podmínka', 'Modální sloveso: koncovka', 'Slovní zásoba: ukazuje se, že…'],
    mc: ['Nepřímá řeč (Konjunktiv I)', 'Podmiňovací způsob v minulosti', 'Příčestí jako přídavné jméno', 'Dvojitá spojka: čím, tím', 'Trpný rod s modálním slovesem', 'Domněnka: asi už je doma', 'Předložka s 2. pádem: důvod', 'Náhrada trpného rodu: dá se'] },
  'b2-2': {
    cloze: ['Předložka: v reakci na inzerát', 'Předložka: kdy?', 'Ustálené spojení: neztratit přehled', 'Spojka ve vedlejší větě', 'Tvar slovesa po „würde“', 'Ustálené spojení: být k dispozici'],
    mc: ['Nepřímá řeč (Konjunktiv I)', 'Předložka s 2. pádem podle významu', 'Náhrada trpného rodu: musí se podat', 'Dvojitá spojka: ani, ani', 'Spojka: ačkoli, nebo přesto?', 'Ustálené spojení: přijít na přetřes', 'Podmiňovací způsob v minulosti: měla přijmout', 'Slovní zásoba: ceny šly nahoru'] }
};

;
/* názvy témat slovíček (slova jsou v js/lf-words.js) */
LF.vocab.push(...[{"level":"A1","id":"pozdravy","icon":"message","title":"Pozdravy a fráze","n":201,"words":[]},{"level":"A1","id":"rodina","icon":"users","title":"Rodina","n":202,"words":[]},{"level":"A1","id":"jidlo","icon":"utensils","title":"Jídlo a pití","n":201,"words":[]},{"level":"A1","id":"dum","icon":"home","title":"Dům a byt","n":205,"words":[]},{"level":"A1","id":"cas","icon":"calendar","title":"Dny, měsíce a čas","n":202,"words":[]},{"level":"A1","id":"mesto","icon":"building","title":"Ve městě","n":201,"words":[]},{"level":"A1","id":"barvy-vlastnosti","icon":"palette","title":"Barvy a vlastnosti","n":203,"words":[]},{"level":"A1","id":"povolani","icon":"briefcase","title":"Povolání a škola","n":201,"words":[]},{"level":"A2","id":"obleceni","icon":"shirt","title":"Oblečení a nakupování","n":202,"words":[]},{"level":"A2","id":"telo-zdravi","icon":"pulse","title":"Tělo a zdraví","n":206,"words":[]},{"level":"A2","id":"cestovani","icon":"plane","title":"Cestování a doprava","n":204,"words":[]},{"level":"A2","id":"pocasi","icon":"cloud","title":"Počasí a příroda","n":203,"words":[]},{"level":"A2","id":"volny-cas","icon":"music","title":"Volný čas a koníčky","n":201,"words":[]},{"level":"A2","id":"prace-a2","icon":"laptop","title":"Práce a kancelář","n":203,"words":[]},{"level":"A2","id":"pocity","icon":"smile","title":"Pocity a lidé","n":202,"words":[]},{"level":"B1","id":"vzdelavani","icon":"cap","title":"Vzdělávání","n":203,"words":[]},{"level":"B1","id":"kariera","icon":"trend","title":"Práce a kariéra","n":204,"words":[]},{"level":"B1","id":"media","icon":"phone","title":"Média a technologie","n":201,"words":[]},{"level":"B1","id":"prostredi","icon":"leaf","title":"Životní prostředí","n":201,"words":[]},{"level":"B1","id":"vztahy","icon":"heart","title":"Vztahy a city","n":201,"words":[]},{"level":"B1","id":"bydleni","icon":"key","title":"Bydlení a stěhování","n":205,"words":[]},{"level":"B2","id":"politika","icon":"landmark","title":"Politika a společnost","n":210,"words":[]},{"level":"B2","id":"ekonomika","icon":"euro","title":"Ekonomika a finance","n":200,"words":[]},{"level":"B2","id":"veda","icon":"flask","title":"Věda a výzkum","n":202,"words":[]},{"level":"B2","id":"zdravotnictvi","icon":"cross","title":"Zdraví a medicína","n":202,"words":[]},{"level":"B2","id":"kultura","icon":"image","title":"Kultura a umění","n":201,"words":[]},{"level":"B2","id":"abstraktni","icon":"scale","title":"Abstraktní pojmy a diskuse","n":202,"words":[]},{"level":"A1","id":"zvirata","icon":"paw","title":"Zvířata","n":201,"words":[]},{"level":"A1","id":"nakupovani-a1","icon":"bag","title":"V obchodě","n":201,"words":[]},{"level":"A1","id":"slovesa-a1","icon":"pen","title":"Základní slovesa","n":202,"words":[]},{"level":"A1","id":"zeme-jazyky","icon":"globe","title":"Země, národnosti a jazyky","n":200,"words":[]},{"level":"A1","id":"denni-rezim","icon":"sun","title":"Denní režim","n":202,"words":[]},{"level":"A1","id":"kuchyne","icon":"utensils","title":"V kuchyni","n":201,"words":[]},{"level":"A2","id":"sport","icon":"dumbbell","title":"Sport a pohyb","n":202,"words":[]},{"level":"A2","id":"doprava","icon":"car","title":"Doprava ve městě","n":203,"words":[]},{"level":"A2","id":"domacnost","icon":"home","title":"Domácnost a úklid","n":203,"words":[]},{"level":"A2","id":"svatky","icon":"gift","title":"Svátky a oslavy","n":205,"words":[]},{"level":"A2","id":"vareni","icon":"utensils","title":"Vaření a recepty","n":204,"words":[]},{"level":"A2","id":"technika-doma","icon":"phone","title":"Telefon a počítač","n":202,"words":[]},{"level":"B1","id":"dovolena","icon":"plane","title":"Dovolená a ubytování","n":214,"words":[]},{"level":"B1","id":"zivotni-styl","icon":"pulse","title":"Zdraví a životní styl","n":200,"words":[]},{"level":"B1","id":"urady","icon":"clipboard","title":"Úřady a formuláře","n":200,"words":[]},{"level":"B1","id":"penize","icon":"wallet","title":"Peníze a banka","n":200,"words":[]},{"level":"B1","id":"auto","icon":"car","title":"Auto a cestování autem","n":202,"words":[]},{"level":"B1","id":"obchod-reklamace","icon":"bag","title":"Nakupování a reklamace","n":203,"words":[]},{"level":"B2","id":"pravo","icon":"scale","title":"Právo a kriminalita","n":201,"words":[]},{"level":"B2","id":"zurnalistika","icon":"message","title":"Média a žurnalistika","n":203,"words":[]},{"level":"B2","id":"psychologie","icon":"brain","title":"Psychologie a emoce","n":211,"words":[]},{"level":"B2","id":"management","icon":"briefcase","title":"Firma a management","n":205,"words":[]},{"level":"B2","id":"digitalizace","icon":"laptop","title":"Digitalizace a technologie","n":202,"words":[]},{"level":"B2","id":"idiomy","icon":"sparkle","title":"Ustálená spojení a idiomy","n":105,"words":[]},{"level":"A1","id":"cisla-mnozstvi","icon":"list","title":"Čísla a množství","n":107,"words":[]},{"level":"A1","id":"skola-trida","icon":"cap","title":"Škola a třída","n":200,"words":[]},{"level":"A1","id":"mala-slova","icon":"pin","title":"Malá slova: kde, kdy, jak","n":107,"words":[]},{"level":"A1","id":"ovoce-zelenina","icon":"leaf","title":"Ovoce, zelenina a snídaně","n":200,"words":[]},{"level":"A1","id":"lide-popis","icon":"smile","title":"Lidé, vzhled a popis","n":109,"words":[]},{"level":"A2","id":"priroda-krajina","icon":"leaf","title":"Příroda a krajina","n":200,"words":[]},{"level":"A2","id":"restaurace","icon":"utensils","title":"V restauraci","n":201,"words":[]},{"level":"A2","id":"komunikace","icon":"phone","title":"Telefon, e-mail a internet","n":201,"words":[]},{"level":"A2","id":"povaha","icon":"smile","title":"Povaha a vlastnosti","n":201,"words":[]},{"level":"A2","id":"hudba-film","icon":"music","title":"Hudba, film a zábava","n":200,"words":[]},{"level":"A2","id":"slovesa-a2","icon":"pen","title":"Důležitá slovesa A2","n":200,"words":[]},{"level":"A2","id":"zdravi-lekar","icon":"pulse","title":"U lékaře","n":202,"words":[]},{"level":"A2","id":"materialy-tvary","icon":"layers2","title":"Materiály, tvary a vlastnosti věcí","n":108,"words":[]},{"level":"A2","id":"zahrada","icon":"leaf","title":"Zahrada a rostliny","n":201,"words":[]},{"level":"B1","id":"kancelar","icon":"briefcase","title":"V kanceláři","n":201,"words":[]},{"level":"B1","id":"spolecnost","icon":"users","title":"Společnost a soužití","n":208,"words":[]},{"level":"B1","id":"vyziva","icon":"utensils","title":"Výživa a zdravé jídlo","n":203,"words":[]},{"level":"B1","id":"nazory","icon":"message","title":"Názory a diskuse","n":200,"words":[]},{"level":"B1","id":"slovesa-predlozky","icon":"layers2","title":"Slovesa s předložkami","n":108,"words":[]},{"level":"B1","id":"opravy-technika","icon":"key","title":"Opravy a technika doma","n":210,"words":[]},{"level":"B1","id":"spojky-prislovce","icon":"list","title":"Spojky a příslovce pro souvislý text","n":131,"words":[]},{"level":"B1","id":"slovesa-b1","icon":"pen","title":"Důležitá slovesa B1","n":211,"words":[]},{"level":"B1","id":"pridavna-b1","icon":"tag","title":"Přídavná jména B1","n":204,"words":[]},{"level":"B1","id":"sport-fitness","icon":"dumbbell","title":"Sport, fitness a soutěže","n":202,"words":[]},{"level":"B1","id":"povolani-b1","icon":"briefcase","title":"Povolání a řemesla","n":205,"words":[]},{"level":"B1","id":"emoce-b1","icon":"heart","title":"Emoce a pocity podrobně","n":200,"words":[]},{"level":"B1","id":"pocitac-b1","icon":"laptop","title":"Počítač a internet","n":200,"words":[]},{"level":"B2","id":"formalni-obraty","icon":"pen","title":"Formální obraty a konektory","n":107,"words":[]},{"level":"B2","id":"slovesa-b2","icon":"pen","title":"Pokročilá slovesa","n":202,"words":[]},{"level":"B2","id":"migrace","icon":"globe","title":"Migrace a multikulturní společnost","n":201,"words":[]},{"level":"B2","id":"klima-energie","icon":"sun","title":"Klima a energie","n":203,"words":[]},{"level":"B2","id":"etika","icon":"scale","title":"Etika a hodnoty","n":201,"words":[]},{"level":"B2","id":"vyjednavani","icon":"briefcase","title":"Jednání a obchod","n":201,"words":[]},{"level":"B2","id":"studium-veda","icon":"book","title":"Studium a akademická němčina","n":202,"words":[]},{"level":"B2","id":"abstraktni-b2","icon":"brain","title":"Abstraktní slova pro diskusi","n":200,"words":[]},{"level":"B2","id":"pridavna-b2","icon":"sparkle","title":"Přídavná jména B2","n":202,"words":[]},{"level":"B2","id":"umeni-literatura","icon":"palette","title":"Umění a literatura","n":203,"words":[]},{"level":"B2","id":"idiomy-plus","icon":"message","title":"Další ustálená spojení","n":104,"words":[]},{"level":"B2","id":"prislovce-b2","icon":"list","title":"Příslovce a částice B2","n":104,"words":[]},{"level":"B1","id":"remesla","icon":"building","title":"Řemesla a stavba","n":206,"words":[]}]);
LF.wordsSrc = '/js/lf-words.js?v=beec1f03a1';
LF._fill = d => {
  const rows = s => s ? s.split('\n').map(l => l.split('|')) : [];
  LF.vocab.forEach(t => { t.words = rows(d.v[t.id]).map(([de = '', pl = '', cz = '', ex = '']) => ({ de, pl, cz, ex })); });
  (LF.situations || []).forEach(t => { if (d.s[t.id]) t.variants = d.s[t.id].map(([title, roles, dl]) => ({ title, roles, dialog: rows(dl).map(([who = '', de = '', cz = '']) => ({ who, de, cz })) })); });
  LF.full = true;
};
;
/* js/data/situace.js */
S({ level:'A1', id:'kavarna', icon:'coffee', title:'V kavárně a pekárně', summary:'Objednat si kávu a croissant, zaplatit.',
roles:{V:'Prodavačka',Z:'Ty'},
dialog:`V|Guten Morgen! Was darf es sein?|Dobré ráno! Co si dáte?
Z|Guten Morgen! Einen Cappuccino, bitte.|Dobré ráno! Jedno cappuccino, prosím.
V|Groß oder klein?|Velké, nebo malé?
Z|Groß, bitte. Und ein Croissant.|Velké, prosím. A jeden croissant.
V|Zum Mitnehmen oder zum Hieressen?|S sebou, nebo tady?
Z|Zum Hieressen.|Tady.
V|Sonst noch etwas?|Ještě něco?
Z|Nein, danke. Das ist alles.|Ne, děkuji. To je všechno.
V|Das macht 5,40 Euro.|Dělá to 5,40 eura.
Z|Kann ich mit Karte zahlen?|Můžu platit kartou?
V|Ja, natürlich.|Ano, samozřejmě.`,
phrases:`Was darf es sein?|Co si dáte?
Ich hätte gern …|Dal(a) bych si …
Zum Mitnehmen, bitte.|S sebou, prosím.
Zum Hieressen.|Tady (na místě).
Sonst noch etwas?|Ještě něco?
Das ist alles.|To je všechno.
Was kostet das?|Kolik to stojí?
Das macht … Euro.|Dělá to … eur.
Kann ich mit Karte zahlen?|Můžu platit kartou?
Stimmt so.|To je v pořádku (zbytek si nechte).`,
tip:'„Ich hätte gern…“ je zdvořilejší než „Ich will…“. „Ich will“ zní v obchodě dost hrubě.',
exercises:[
 C('Chceš kávu s sebou. Co řekneš?',['Einen Kaffee zum Mitnehmen, bitte.','Einen Kaffee zum Hieressen, bitte.','Ich will Kaffee mitnehmen geben.']),
 C('Prodavačka se ptá „Sonst noch etwas?“. Co to znamená?',['Ještě něco?','Je to všechno?','Zaplatíte?']),
 C('Zdvořile si objednáš croissant:',['Ich hätte gern ein Croissant.','Ich will ein Croissant.','Gib mir Croissant.']),
 C('Chceš platit kartou:',['Kann ich mit Karte zahlen?','Kann ich Karte bezahlen machen?','Ich zahle mit dem Karte.']),
 O('Was kostet ein Cappuccino?'), O('Das ist alles, danke.'),
 M([['zum Mitnehmen','s sebou'],['Sonst noch etwas?','Ještě něco?'],['Das macht 5 Euro.','Dělá to 5 eur.'],['Stimmt so.','Zbytek si nechte.']])
]});

S({ level:'A1', id:'restaurace', icon:'utensils', title:'V restauraci', summary:'Stůl, objednávka, stížnost i placení.',
roles:{K:'Číšník',H:'Host'},
dialog:`K|Guten Abend! Haben Sie reserviert?|Dobrý večer! Máte rezervaci?
H|Nein. Haben Sie einen Tisch für zwei Personen?|Ne. Máte stůl pro dvě osoby?
K|Ja, hier am Fenster. Hier ist die Speisekarte.|Ano, tady u okna. Tady je jídelní lístek.
H|Danke. Was können Sie empfehlen?|Děkuji. Co můžete doporučit?
K|Das Schnitzel ist heute sehr gut.|Řízek je dnes velmi dobrý.
H|Dann nehme ich das Schnitzel mit Pommes.|Tak si dám řízek s hranolky.
K|Und was möchten Sie trinken?|A co si dáte k pití?
H|Ein Mineralwasser, bitte.|Minerálku, prosím.
K|Hat es Ihnen geschmeckt?|Chutnalo vám?
H|Ja, sehr gut. Die Rechnung, bitte.|Ano, moc. Zaplatím, prosím.
K|Zusammen oder getrennt?|Dohromady, nebo zvlášť?
H|Zusammen, bitte. 30 Euro, stimmt so.|Dohromady, prosím. 30 eur, zbytek si nechte.`,
phrases:`Einen Tisch für zwei, bitte.|Stůl pro dva, prosím.
Die Speisekarte, bitte.|Jídelní lístek, prosím.
Was können Sie empfehlen?|Co můžete doporučit?
Ich nehme …|Dám si …
Ich bin Vegetarier / Vegetarierin.|Jsem vegetarián / vegetariánka.
Ohne Zwiebeln, bitte.|Bez cibule, prosím.
Guten Appetit!|Dobrou chuť!
Die Rechnung, bitte. / Zahlen, bitte.|Zaplatím, prosím.
Zusammen oder getrennt?|Dohromady, nebo zvlášť?
Das Essen ist kalt.|Jídlo je studené.`,
tip:'Spropitné se v Německu a Rakousku dává hned při placení: řekneš částku i se spropitným, např. „30, stimmt so“ nebo „Machen Sie 30“. Obvykle 5–10 %.',
exercises:[
 C('Chceš zaplatit. Co řekneš číšníkovi?',['Die Rechnung, bitte.','Das Konto, bitte.','Ich will zahlen machen.']),
 C('Číšník se ptá „Zusammen oder getrennt?“. Platíte každý sám:',['Getrennt, bitte.','Zusammen, bitte.','Allein, bitte.']),
 C('Chceš jídlo bez cibule:',['Ohne Zwiebeln, bitte.','Mit keine Zwiebeln.','Nicht Zwiebeln, bitte.']),
 C('Co znamená „Hat es Ihnen geschmeckt?“',['Chutnalo vám?','Máte hlad?','Objednáte si dezert?']),
 C('Účet je 27,50 €, chceš dát spropitné a zaplatit 30 €:',['Machen Sie 30, bitte.','Ich gebe Trinkgeld 30.','Dreißig ist Rechnung.']),
 O('Haben Sie einen Tisch für zwei Personen?'), O('Ich nehme das Schnitzel mit Salat.'),
 M([['die Speisekarte','jídelní lístek'],['die Vorspeise','předkrm'],['die Hauptspeise','hlavní chod'],['der Nachtisch','dezert'],['das Trinkgeld','spropitné']])
]});

S({ level:'A1', id:'cesta', icon:'pin', title:'Ptaní se na cestu', summary:'Jak se zeptat a porozumět popisu cesty.',
roles:{T:'Turista',P:'Kolemjdoucí'},
dialog:`T|Entschuldigung, wie komme ich zum Bahnhof?|Promiňte, jak se dostanu na nádraží?
P|Gehen Sie hier geradeaus bis zur Ampel.|Jděte tady rovně až k semaforu.
P|Dann links in die Goethestraße.|Pak doleva do Goethovy ulice.
P|Nach 200 Metern sehen Sie den Bahnhof rechts.|Po 200 metrech uvidíte nádraží vpravo.
T|Ist das weit?|Je to daleko?
P|Nein, zu Fuß etwa zehn Minuten.|Ne, pěšky asi deset minut.
T|Gibt es hier in der Nähe eine Apotheke?|Je tady poblíž lékárna?
P|Ja, gleich um die Ecke, neben der Bank.|Ano, hned za rohem, vedle banky.
T|Vielen Dank!|Moc děkuju!
P|Gern geschehen!|Rádo se stalo!`,
phrases:`Wie komme ich zum / zur …?|Jak se dostanu k / na …?
Wo ist …?|Kde je …?
Gibt es hier in der Nähe …?|Je tu poblíž …?
geradeaus|rovně
links / rechts|vlevo / vpravo
an der Ampel|u semaforu
um die Ecke|za rohem
gegenüber|naproti
Ist das weit?|Je to daleko?
Ich habe mich verlaufen.|Zabloudil(a) jsem.`,
tip:'„zum“ = zu dem (mužský a střední rod): zum Bahnhof, zum Hotel. „zur“ = zu der (ženský rod): zur Post, zur Apotheke.',
exercises:[
 C('Wie komme ich ___ Post?',['zur','zum','zu']), C('Wie komme ich ___ Bahnhof?',['zum','zur','zu den']),
 C('„Gehen Sie geradeaus“ znamená:',['Jděte rovně.','Jděte doprava.','Vraťte se.']),
 C('Zabloudil jsi. Řekneš:',['Ich habe mich verlaufen.','Ich bin verloren gegangen.','Ich habe mich verloren.']),
 C('Lékárna je naproti bance:',['Die Apotheke ist gegenüber der Bank.','Die Apotheke ist hinter der Bank.','Die Apotheke ist neben der Bank.']),
 O('Entschuldigung, wo ist die nächste U-Bahn-Station?'),
 M([['links','vlevo'],['rechts','vpravo'],['geradeaus','rovně'],['um die Ecke','za rohem'],['gegenüber','naproti']])
]});

S({ level:'A1', id:'supermarket', icon:'bag', title:'Na trhu a v supermarketu', summary:'Množství, ceny a hledání zboží.',
roles:{Z:'Ty',V:'Prodavač'},
dialog:`Z|Guten Tag! Was kosten die Tomaten?|Dobrý den! Kolik stojí rajčata?
V|Ein Kilo kostet 2,90 Euro.|Kilo stojí 2,90 eura.
Z|Ich hätte gern ein halbes Kilo, bitte.|Dal bych si půl kila, prosím.
V|Gern. Noch etwas?|Rád. Ještě něco?
Z|Ja, sechs Eier und 200 Gramm Käse.|Ano, šest vajec a 200 gramů sýra.
V|Welchen Käse möchten Sie?|Jaký sýr si přejete?
Z|Den Gouda, bitte. In Scheiben.|Goudu, prosím. Nakrájenou na plátky.
V|Darf es etwas mehr sein? Es sind 230 Gramm.|Může to být trochu víc? Je to 230 gramů.
Z|Ja, kein Problem.|Ano, žádný problém.
Z|Entschuldigung, wo finde ich Reis?|Promiňte, kde najdu rýži?
V|In Gang 4, ganz oben.|V uličce 4, úplně nahoře.`,
phrases:`Was kosten …?|Kolik stojí …?
ein halbes Kilo|půl kila
200 Gramm|200 gramů
eine Flasche / eine Dose|láhev / plechovka
in Scheiben|na plátky
im Angebot|v akci
Wo finde ich …?|Kde najdu …?
Haben Sie …?|Máte …?
Brauchen Sie eine Tüte?|Potřebujete tašku?
Pfand|záloha (na láhve)`,
tip:'Na láhve a plechovky se v Německu platí záloha (Pfand) 8–25 centů. Vrátíš je do automatu a dostaneš lístek, který uplatníš u pokladny.',
exercises:[
 C('Chceš půl kila jablek:',['Ein halbes Kilo Äpfel, bitte.','Eine Hälfte Kilo Äpfel.','Halb Kilo Apfel, bitte.']),
 C('Hledáš mléko:',['Wo finde ich Milch?','Wo ist finden Milch?','Wo gibt Milch?']),
 C('„Im Angebot“ znamená:',['v akci','vyprodáno','nové zboží']),
 C('Co je „Pfand“?',['záloha na láhve','sleva','účtenka']),
 O('Haben Sie auch frisches Brot?'),
 M([['eine Flasche Wasser','láhev vody'],['eine Dose Cola','plechovka coly'],['ein Stück Kuchen','kus koláče'],['eine Packung Reis','balení rýže']])
]});

S({ level:'A2', id:'banka', icon:'wallet', title:'V bance', summary:'Založit účet, vybrat peníze, poslat platbu.',
roles:{B:'Bankovní poradkyně',Z:'Ty'},
dialog:`B|Guten Tag! Wie kann ich Ihnen helfen?|Dobrý den! Jak vám mohu pomoci?
Z|Ich möchte ein Konto eröffnen.|Chtěl bych si založit účet.
B|Gern. Haben Sie Ihren Ausweis dabei?|Ráda. Máte u sebe průkaz?
Z|Ja, hier ist mein Reisepass. Und meine Meldebescheinigung.|Ano, tady je můj pas. A potvrzení o pobytu.
B|Möchten Sie ein Girokonto mit Bankkarte?|Chcete běžný účet s platební kartou?
Z|Ja. Kostet das Konto etwas?|Ano. Stojí ten účet něco?
B|Die Kontoführung kostet 4 Euro im Monat.|Vedení účtu stojí 4 eura měsíčně.
Z|Und wann bekomme ich die Karte?|A kdy dostanu kartu?
B|Die Karte und die PIN kommen in etwa einer Woche per Post.|Karta a PIN přijdou zhruba za týden poštou.
Z|Kann ich online Überweisungen machen?|Můžu posílat platby online?
B|Ja, mit unserer App. Bitte unterschreiben Sie hier.|Ano, přes naši aplikaci. Podepište prosím tady.`,
phrases:`ein Konto eröffnen|založit účet
Geld abheben|vybrat peníze
Geld einzahlen|vložit peníze
eine Überweisung machen|poslat platbu
der Geldautomat|bankomat
die Kontoführungsgebühr|poplatek za vedení účtu
die IBAN|číslo účtu (IBAN)
Meine Karte wurde gestohlen.|Ukradli mi kartu.
Ich möchte die Karte sperren lassen.|Chci kartu zablokovat.
Geld wechseln|vyměnit peníze`,
tip:'Pro účet v Německu obvykle potřebuješ průkaz totožnosti a potvrzení o přihlášení k pobytu (Meldebescheinigung). Ztracenou kartu zablokuješ i na celostátní lince 116 116.',
exercises:[
 C('Chceš si založit účet:',['Ich möchte ein Konto eröffnen.','Ich möchte ein Konto aufmachen lassen machen.','Ich will Konto öffnen bitte.']),
 C('Potřebuješ vybrat peníze z bankomatu. Sloveso je:',['abheben','einzahlen','überweisen']),
 C('Ukradli ti kartu. Řekneš:',['Meine Karte wurde gestohlen.','Meine Karte hat gestohlen.','Ich habe die Karte gestohlen.']),
 C('„Bitte unterschreiben Sie hier“ znamená:',['Podepište prosím tady.','Vyplňte prosím tady.','Počkejte prosím tady.']),
 C('Chceš kartu zablokovat:',['Ich möchte die Karte sperren lassen.','Ich möchte die Karte schließen.','Ich will Karte stoppen.']),
 O('Wie hoch sind die Gebühren für das Konto?'), O('Ich möchte 200 Euro abheben.'),
 M([['überweisen','převést peníze'],['abheben','vybrat'],['einzahlen','vložit'],['sperren','zablokovat'],['der Kontoauszug','výpis z účtu']])
]});

S({ level:'A2', id:'lekar', icon:'pulse', title:'U lékaře', summary:'Objednat se, popsat potíže, rozumět radám.',
roles:{A:'Lékařka',P:'Pacient'},
dialog:`A|Guten Tag! Was fehlt Ihnen?|Dobrý den! Co vám chybí?
P|Ich habe seit drei Tagen Halsschmerzen und Fieber.|Tři dny mě bolí v krku a mám horečku.
A|Wie hoch ist das Fieber?|Jak vysokou máte horečku?
P|Gestern Abend hatte ich 38,5 Grad.|Včera večer jsem měl 38,5 stupně.
A|Husten Sie auch?|Kašlete taky?
P|Ja, ein bisschen. Und ich bin sehr müde.|Ano, trochu. A jsem hodně unavený.
A|Machen Sie bitte den Mund auf. … Sie haben eine Mandelentzündung.|Otevřete prosím pusu. … Máte zánět mandlí.
A|Ich verschreibe Ihnen ein Antibiotikum. Nehmen Sie dreimal täglich eine Tablette.|Předepíšu vám antibiotikum. Berte třikrát denně jednu tabletu.
P|Brauche ich eine Krankmeldung für die Arbeit?|Potřebuju neschopenku do práce?
A|Ja, ich schreibe Sie bis Freitag krank. Gute Besserung!|Ano, píšu vám neschopenku do pátku. Brzké uzdravení!`,
phrases:`Ich möchte einen Termin vereinbaren.|Chtěl(a) bych se objednat.
Was fehlt Ihnen?|Co vám chybí?
Mir tut … weh.|Bolí mě …
Ich habe Kopfschmerzen / Bauchschmerzen.|Bolí mě hlava / břicho.
Ich habe Fieber.|Mám horečku.
Mir ist schlecht.|Je mi špatně (na zvracení).
Ich bin allergisch gegen …|Jsem alergický na …
das Rezept|recept
die Krankmeldung|neschopenka
Gute Besserung!|Brzké uzdravení!`,
tip:'„Mir tut der Kopf weh“ používá dativ (mir). U množného čísla se mění sloveso: „Mir tun die Füße weh.“',
exercises:[
 C('Bolí tě hlava:',['Ich habe Kopfschmerzen.','Ich habe Kopf weh.','Mein Kopf hat Schmerzen.']),
 C('Mir ___ die Füße weh.',['tun','tut','tue'],'Die Füße = množné číslo → tun.'),
 C('Je ti špatně od žaludku:',['Mir ist schlecht.','Ich bin schlecht.','Ich habe schlecht.']),
 C('Lékař říká „dreimal täglich“. Znamená to:',['třikrát denně','třikrát týdně','tři tablety najednou']),
 C('Co popřeješ nemocnému kamarádovi?',['Gute Besserung!','Gesundheit!','Viel Glück!'],'„Gesundheit!“ se říká, když někdo kýchne.'),
 O('Ich möchte einen Termin beim Arzt vereinbaren.'),
 M([['der Husten','kašel'],['der Schnupfen','rýma'],['das Fieber','horečka'],['die Tablette','tableta'],['die Krankmeldung','neschopenka']])
]});

S({ level:'A2', id:'nadrazi', icon:'train', title:'Na nádraží', summary:'Jízdenka, nástupiště, přestup a zpoždění.',
roles:{Z:'Ty',M:'Pracovník'},
dialog:`Z|Guten Tag! Eine Fahrkarte nach München, bitte.|Dobrý den! Jednu jízdenku do Mnichova, prosím.
M|Einfach oder hin und zurück?|Jednosměrnou, nebo zpáteční?
Z|Hin und zurück, bitte. Ich fahre am Sonntag zurück.|Zpáteční, prosím. Vracím se v neděli.
M|Erste oder zweite Klasse?|První, nebo druhou třídu?
Z|Zweite Klasse. Muss ich umsteigen?|Druhou třídu. Musím přestupovat?
M|Ja, in Nürnberg. Sie haben zwölf Minuten Zeit.|Ano, v Norimberku. Máte dvanáct minut.
Z|Von welchem Gleis fährt der Zug ab?|Z které koleje vlak odjíždí?
M|Von Gleis 7. Der Zug hat aber zehn Minuten Verspätung.|Z koleje 7. Ale vlak má deset minut zpoždění.
Z|Bekomme ich dann den Anschluss noch?|Stihnu potom ještě přípoj?
M|Ja, der Anschlusszug wartet. Gute Reise!|Ano, navazující vlak počká. Šťastnou cestu!`,
phrases:`einfach / hin und zurück|jednosměrná / zpáteční
Muss ich umsteigen?|Musím přestupovat?
Von welchem Gleis …?|Z které koleje …?
der Anschluss|přípoj
Der Zug hat Verspätung.|Vlak má zpoždění.
Der Zug fällt aus.|Vlak je zrušený.
die Platzreservierung|místenka
Ist dieser Platz frei?|Je tohle místo volné?
der Fahrkartenautomat|automat na jízdenky
Nächster Halt: …|Příští zastávka: …`,
tip:'V Německu se říká „Gleis“ (kolej) i tam, kde bychom řekli nástupiště. „Bahnsteig“ je samotné nástupiště, na tabulích ale uvidíš „Gleis“.',
exercises:[
 C('Chceš zpáteční jízdenku:',['Hin und zurück, bitte.','Hin und her, bitte.','Zweimal Fahrkarte.']),
 C('„Der Zug fällt aus“ znamená:',['Vlak je zrušený.','Vlak vykolejil.','Vlak odjíždí.']),
 C('Ptáš se na kolej:',['Von welchem Gleis fährt der Zug ab?','Auf welchem Gleis kommt der Zug weg?','Wo ist Gleis von Zug?']),
 C('Ptáš se, jestli je místo volné:',['Ist dieser Platz frei?','Ist hier besetzt frei?','Kann ich sitzen hier?']),
 O('Muss ich in Nürnberg umsteigen?'), O('Der Zug hat zehn Minuten Verspätung.'),
 M([['das Gleis','kolej'],['die Abfahrt','odjezd'],['die Ankunft','příjezd'],['umsteigen','přestoupit'],['die Verspätung','zpoždění']])
]});

S({ level:'A2', id:'hotel', icon:'bed', title:'V hotelu', summary:'Ubytování, dotazy na recepci a stížnost.',
roles:{R:'Recepční',H:'Host'},
dialog:`R|Guten Abend! Willkommen im Hotel Alpenblick.|Dobrý večer! Vítejte v hotelu Alpenblick.
H|Guten Abend! Ich habe ein Doppelzimmer reserviert. Mein Name ist Novák.|Dobrý večer! Mám rezervovaný dvoulůžkový pokoj. Jmenuji se Novák.
R|Ja, für drei Nächte. Darf ich Ihren Ausweis sehen?|Ano, na tři noci. Mohu vidět váš průkaz?
H|Bitte schön. Ist das Frühstück inklusive?|Prosím. Je snídaně v ceně?
R|Ja, das Frühstück gibt es von 7 bis 10 Uhr im Erdgeschoss.|Ano, snídaně je od 7 do 10 v přízemí.
H|Wie ist das WLAN-Passwort?|Jaké je heslo k wifi?
R|Es steht auf Ihrer Schlüsselkarte. Ihr Zimmer ist Nummer 214 im zweiten Stock.|Je na vaší kartě od pokoje. Máte pokoj číslo 214 ve druhém patře.
H|Entschuldigung, die Heizung in meinem Zimmer funktioniert nicht.|Promiňte, v pokoji mi nefunguje topení.
R|Das tut mir leid. Ich schicke sofort jemanden.|To mě mrzí. Hned někoho pošlu.
H|Bis wann muss ich morgen auschecken?|Do kolika se musím zítra odhlásit?
R|Bis 11 Uhr. Sie können Ihr Gepäck aber hier lassen.|Do 11 hodin. Zavazadla tu ale můžete nechat.`,
phrases:`Ich habe ein Zimmer reserviert.|Mám rezervovaný pokoj.
das Einzelzimmer / Doppelzimmer|jednolůžkový / dvoulůžkový pokoj
Ist das Frühstück inklusive?|Je snídaně v ceně?
die Schlüsselkarte|karta od pokoje
… funktioniert nicht.|… nefunguje.
Das Zimmer ist zu laut.|Pokoj je moc hlučný.
Können Sie mir ein Taxi rufen?|Můžete mi zavolat taxi?
auschecken|odhlásit se (z hotelu)
Kann ich mein Gepäck hier lassen?|Můžu tu nechat zavazadla?
der Aufzug|výtah`,
exercises:[
 C('Máš rezervaci:',['Ich habe ein Zimmer reserviert.','Ich bin ein Zimmer reserviert.','Ich habe ein Zimmer gebucht machen.']),
 C('Ptáš se, jestli je snídaně v ceně:',['Ist das Frühstück inklusive?','Gibt es Frühstück gratis bezahlen?','Frühstück ist kostenlos?']),
 C('Nefunguje ti sprcha:',['Die Dusche funktioniert nicht.','Die Dusche geht kaputt nicht.','Die Dusche ist nicht funktioniert.']),
 C('„im zweiten Stock“ znamená:',['ve druhém patře','v přízemí','ve sklepě']),
 O('Können Sie mir bitte ein Taxi rufen?'),
 M([['der Aufzug','výtah'],['die Rezeption','recepce'],['das Doppelzimmer','dvoulůžkový pokoj'],['das Erdgeschoss','přízemí'],['auschecken','odhlásit se']])
]});

S({ level:'A2', id:'obleceni-obchod', icon:'shirt', title:'V obchodě s oblečením', summary:'Velikost, zkoušení, výměna.',
roles:{V:'Prodavačka',Z:'Ty'},
dialog:`V|Kann ich Ihnen helfen?|Můžu vám pomoct?
Z|Ja, ich suche eine Winterjacke.|Ano, hledám zimní bundu.
V|Welche Größe haben Sie?|Jakou máte velikost?
Z|Größe M, glaube ich.|M, myslím.
V|Wie gefällt Ihnen diese hier? Die gibt es in Schwarz und Blau.|Jak se vám líbí tahle? Je v černé a modré.
Z|Die blaue gefällt mir. Kann ich sie anprobieren?|Ta modrá se mi líbí. Můžu si ji zkusit?
V|Natürlich. Die Umkleidekabinen sind dort hinten.|Samozřejmě. Kabinky jsou tamhle vzadu.
Z|Sie ist leider ein bisschen zu klein. Haben Sie sie eine Nummer größer?|Je bohužel trochu malá. Máte ji o číslo větší?
V|Ja, hier ist L.|Ano, tady je L.
Z|Die passt perfekt. Kann ich sie umtauschen, wenn sie meiner Frau nicht gefällt?|Ta sedí perfektně. Můžu ji vyměnit, kdyby se ženě nelíbila?
V|Ja, innerhalb von 14 Tagen mit Kassenbon.|Ano, do 14 dnů s účtenkou.`,
phrases:`Ich suche …|Hledám …
Welche Größe haben Sie?|Jakou máte velikost?
Kann ich das anprobieren?|Můžu si to zkusit?
die Umkleidekabine|zkušební kabinka
Das ist zu groß / zu klein.|Je to moc velké / malé.
eine Nummer größer / kleiner|o číslo větší / menší
Das steht Ihnen gut.|To vám sluší.
Das passt (mir) nicht.|To mi nesedí.
umtauschen|vyměnit
Ich schaue nur.|Jen se dívám.`,
tip:'„passen“ = velikost sedí, „stehen“ = sluší, „gefallen“ = líbí se. Všechna tři slovesa mají dativ: Die Jacke passt mir.',
exercises:[
 C('Prodavač nabízí pomoc, ale ty se jen díváš:',['Danke, ich schaue nur.','Danke, ich sehe nur.','Nein, ich gucke nichts.']),
 C('Bunda je ti velká, chceš menší:',['Haben Sie die eine Nummer kleiner?','Haben Sie die ein Nummer weniger?','Gibt es kleiner Nummer?']),
 C('Das Kleid ___ dir sehr gut. (sluší)',['steht','passt','gefällt']),
 C('Die Schuhe ___ mir nicht. (nesedí velikostí)',['passen','stehen','gefallen']),
 O('Kann ich die Hose anprobieren?'),
 M([['anprobieren','vyzkoušet si'],['umtauschen','vyměnit'],['die Größe','velikost'],['der Kassenbon','účtenka'],['die Umkleidekabine','kabinka']])
]});

S({ level:'A2', id:'lekarna', icon:'pill', title:'V lékárně', summary:'Lék bez receptu, dávkování, otázky.',
roles:{L:'Lékárník',Z:'Ty'},
dialog:`Z|Guten Tag! Ich habe starken Schnupfen. Haben Sie etwas dagegen?|Dobrý den! Mám silnou rýmu. Máte na to něco?
L|Ja, dieses Nasenspray hilft gut. Haben Sie auch Fieber?|Ano, tenhle nosní sprej dobře pomáhá. Máte i horečku?
Z|Nein, aber Kopfschmerzen.|Ne, ale bolí mě hlava.
L|Dann empfehle ich Ihnen diese Tabletten gegen Schmerzen.|Pak vám doporučuji tyhle tablety proti bolesti.
Z|Wie oft muss ich sie nehmen?|Jak často je mám brát?
L|Maximal dreimal am Tag, nach dem Essen.|Maximálně třikrát denně, po jídle.
Z|Brauche ich dafür ein Rezept?|Potřebuju na to recept?
L|Nein, das ist rezeptfrei.|Ne, to je bez receptu.
Z|Gut, dann nehme ich beides.|Dobře, tak si vezmu obojí.`,
phrases:`Haben Sie etwas gegen …?|Máte něco proti / na …?
rezeptfrei|bez receptu
verschreibungspflichtig|na předpis
Wie oft muss ich das nehmen?|Jak často to mám brát?
vor / nach dem Essen|před / po jídle
die Nebenwirkung|vedlejší účinek
die Salbe|mast
das Pflaster|náplast
die Tropfen|kapky
Ich bin schwanger.|Jsem těhotná.`,
exercises:[
 C('Chceš něco proti bolesti hlavy:',['Haben Sie etwas gegen Kopfschmerzen?','Haben Sie etwas für Kopf weh?','Ich brauche Kopf Tabletten.']),
 C('„rezeptfrei“ znamená:',['bez receptu','na předpis','zdarma']),
 C('„nach dem Essen“ znamená:',['po jídle','před jídlem','místo jídla']),
 O('Wie oft muss ich die Tabletten nehmen?'),
 M([['die Salbe','mast'],['das Pflaster','náplast'],['die Tropfen','kapky'],['das Nasenspray','nosní sprej']])
]});

S({ level:'B1', id:'pohovor', icon:'briefcase', title:'Pracovní pohovor', summary:'Představit se, mluvit o zkušenostech a silných stránkách.',
roles:{P:'Personalistka',U:'Uchazeč'},
dialog:`P|Vielen Dank, dass Sie gekommen sind. Erzählen Sie uns bitte etwas über sich.|Děkujeme, že jste přišel. Řekněte nám prosím něco o sobě.
U|Gern. Ich habe Informatik in Brünn studiert und arbeite seit drei Jahren als Softwareentwickler.|Rád. Vystudoval jsem informatiku v Brně a tři roky pracuji jako vývojář softwaru.
P|Warum möchten Sie Ihre jetzige Stelle wechseln?|Proč chcete změnit současné místo?
U|Ich suche eine neue Herausforderung und möchte in einem internationalen Team arbeiten.|Hledám novou výzvu a chtěl bych pracovat v mezinárodním týmu.
P|Was sind Ihre Stärken?|Jaké jsou vaše silné stránky?
U|Ich bin zuverlässig, lerne schnell und arbeite gern im Team.|Jsem spolehlivý, rychle se učím a rád pracuji v týmu.
P|Und Ihre Schwächen?|A vaše slabé stránky?
U|Manchmal bin ich zu perfektionistisch, aber ich arbeite daran.|Někdy jsem příliš perfekcionista, ale pracuji na tom.
P|Welche Gehaltsvorstellungen haben Sie?|Jaké máte platové představy?
U|Ich stelle mir etwa 55.000 Euro brutto im Jahr vor.|Představuji si zhruba 55 000 eur hrubého ročně.
P|Haben Sie noch Fragen an uns?|Máte na nás ještě nějaké otázky?
U|Ja. Gibt es die Möglichkeit, im Homeoffice zu arbeiten?|Ano. Je možnost pracovat z domova?`,
phrases:`Erzählen Sie etwas über sich.|Řekněte něco o sobě.
Ich habe Erfahrung in …|Mám zkušenosti v …
Ich bin für … zuständig.|Mám na starosti …
meine Stärken / Schwächen|mé silné / slabé stránky
teamfähig / zuverlässig / belastbar|týmový / spolehlivý / odolný vůči stresu
die Gehaltsvorstellung|platová představa
brutto / netto|hrubého / čistého
die Probezeit|zkušební doba
Wann könnten Sie anfangen?|Kdy byste mohl nastoupit?
Ich freue mich auf Ihre Rückmeldung.|Těším se na vaši odpověď.`,
tip:'Na pohovoru v německy mluvících zemích se vyká (Sie), dokud ti nenabídnou tykání. Odpovídej konkrétně a s příklady.',
exercises:[
 C('Chceš říct, že máš zkušenosti s marketingem:',['Ich habe Erfahrung im Marketing.','Ich habe Erfahrungen mit Marketing gemacht haben.','Ich bin erfahren Marketing.']),
 C('„belastbar“ znamená:',['odolný vůči stresu','zatížený','spolehlivý']),
 C('Ptáš se na možnost práce z domova:',['Gibt es die Möglichkeit, im Homeoffice zu arbeiten?','Kann ich von Haus arbeiten machen?','Ist Homeoffice möglich zu arbeiten?']),
 C('Ich bin ___ die Buchhaltung zuständig.',['für','von','auf']),
 C('„die Probezeit“ je:',['zkušební doba','výpovědní lhůta','pracovní doba']),
 O('Ich arbeite seit drei Jahren als Krankenpfleger.'), O('Wann könnten Sie bei uns anfangen?'),
 M([['zuverlässig','spolehlivý'],['teamfähig','týmový hráč'],['die Stärke','silná stránka'],['die Schwäche','slabá stránka'],['das Gehalt','plat']])
]});

S({ level:'B1', id:'byt', icon:'key', title:'Prohlídka a pronájem bytu', summary:'Ptát se na nájem, poplatky a podmínky.',
roles:{V:'Pronajímatel',Z:'Zájemce'},
dialog:`Z|Guten Tag! Ich rufe wegen der Anzeige an. Ist die Wohnung noch frei?|Dobrý den! Volám kvůli inzerátu. Je byt ještě volný?
V|Ja. Möchten Sie sie besichtigen?|Ano. Chcete si ho prohlédnout?
Z|Gern. … Wie hoch ist die Miete?|Rád. … Kolik je nájem?
V|Die Kaltmiete beträgt 750 Euro, dazu kommen 180 Euro Nebenkosten.|Nájem bez služeb je 750 eur, k tomu 180 eur za služby.
Z|Ist der Strom in den Nebenkosten enthalten?|Je elektřina v poplatcích za služby?
V|Nein, den Strom zahlen Sie direkt an den Anbieter.|Ne, elektřinu platíte přímo dodavateli.
Z|Wie hoch ist die Kaution?|Jak vysoká je kauce?
V|Drei Kaltmieten, also 2.250 Euro.|Tři nájmy bez služeb, tedy 2 250 eur.
Z|Sind Haustiere erlaubt? Ich habe eine Katze.|Jsou povolená domácí zvířata? Mám kočku.
V|Eine Katze ist kein Problem.|Kočka není problém.
Z|Ab wann könnte ich einziehen?|Od kdy bych se mohl nastěhovat?
V|Ab dem 1. März. Bringen Sie bitte eine Schufa-Auskunft und Ihre Gehaltsnachweise mit.|Od 1. března. Přineste prosím výpis z registru dlužníků a doklady o příjmu.`,
phrases:`Ist die Wohnung noch frei?|Je byt ještě volný?
die Wohnung besichtigen|prohlédnout si byt
die Kaltmiete / Warmmiete|nájem bez / se službami
die Nebenkosten|poplatky za služby
die Kaution|kauce
Sind Haustiere erlaubt?|Jsou povolená zvířata?
einziehen / ausziehen|nastěhovat se / vystěhovat se
der Mietvertrag|nájemní smlouva
die Hausordnung|domovní řád
der Gehaltsnachweis|doklad o příjmu`,
tip:'Warmmiete = Kaltmiete + Nebenkosten (topení, voda, odpad). Elektřina se v Německu obvykle platí zvlášť. Kauce smí být nejvýš 3 nájmy bez služeb.',
exercises:[
 C('„Kaltmiete“ je:',['nájem bez poplatků za služby','nájem v zimě','nájem s topením']),
 C('Chceš byt vidět:',['Kann ich die Wohnung besichtigen?','Kann ich die Wohnung anschauen machen?','Ich will Wohnung sehen gehen.']),
 C('Ptáš se, od kdy se můžeš nastěhovat:',['Ab wann kann ich einziehen?','Seit wann kann ich einziehen?','Wann kann ich ausziehen?']),
 C('Die Nebenkosten sind in der Miete ___.',['enthalten','beinhaltet','gezählt']),
 O('Wie hoch sind die Nebenkosten?'), O('Sind Haustiere in der Wohnung erlaubt?'),
 M([['der Vermieter','pronajímatel'],['der Mieter','nájemník'],['die Kaution','kauce'],['der Mietvertrag','nájemní smlouva'],['einziehen','nastěhovat se']])
]});

S({ level:'B1', id:'urad', icon:'clipboard', title:'Na úřadě', summary:'Přihlášení k pobytu, formuláře a dokumenty.',
roles:{B:'Úřednice',Z:'Ty'},
dialog:`B|Guten Morgen. Ihre Wartenummer, bitte.|Dobré ráno. Vaše pořadové číslo, prosím.
Z|Die 47. Ich möchte meinen Wohnsitz anmelden. Ich bin letzte Woche umgezogen.|Číslo 47. Chci se přihlásit k pobytu. Minulý týden jsem se přestěhoval.
B|Haben Sie die Wohnungsgeberbestätigung von Ihrem Vermieter?|Máte potvrzení od pronajímatele?
Z|Ja, hier. Und mein Personalausweis.|Ano, tady. A můj občanský průkaz.
B|Haben Sie das Anmeldeformular schon ausgefüllt?|Už jste vyplnil přihlašovací formulář?
Z|Fast. Ich verstehe nicht, was ich bei „Familienstand“ eintragen soll.|Skoro. Nerozumím, co mám napsat u „rodinného stavu“.
B|Ob Sie ledig, verheiratet oder geschieden sind.|Jestli jste svobodný, ženatý, nebo rozvedený.
Z|Ach so, ledig. Kostet die Anmeldung etwas?|Aha, svobodný. Stojí přihlášení něco?
B|Nein, die ist kostenlos. Hier ist Ihre Meldebescheinigung.|Ne, je zdarma. Tady je vaše potvrzení o pobytu.
Z|Vielen Dank. Brauche ich noch etwas für das Finanzamt?|Moc děkuji. Potřebuju ještě něco pro finanční úřad?
B|Ihre Steuer-ID bekommen Sie automatisch per Post.|Daňové identifikační číslo dostanete automaticky poštou.`,
phrases:`einen Termin buchen|objednat se
die Wartenummer ziehen|vzít si pořadové číslo
ein Formular ausfüllen|vyplnit formulář
unterschreiben|podepsat
den Wohnsitz anmelden / abmelden|přihlásit / odhlásit trvalý pobyt
der Familienstand|rodinný stav
ledig / verheiratet / geschieden|svobodný / ženatý / rozvedený
die Meldebescheinigung|potvrzení o pobytu
Welche Unterlagen brauche ich?|Jaké dokumenty potřebuji?
Bis wann muss ich das abgeben?|Do kdy to musím odevzdat?`,
tip:'V Německu se musíš po přestěhování přihlásit k pobytu do 2 týdnů. Na úřad (Bürgeramt) se vyplatí objednat online předem.',
exercises:[
 C('Ptáš se, jaké dokumenty potřebuješ:',['Welche Unterlagen brauche ich?','Welche Papiere muss ich haben brauchen?','Was für Dokument ist nötig?']),
 C('„ledig“ znamená:',['svobodný','rozvedený','ovdovělý']),
 C('Ich möchte meinen Wohnsitz ___.',['anmelden','einmelden','anrufen']),
 C('Ptáš se na lhůtu:',['Bis wann muss ich das abgeben?','Seit wann muss ich das abgeben?','Wann bis muss abgeben?']),
 O('Ich habe das Formular schon ausgefüllt.'),
 M([['das Formular','formulář'],['die Unterschrift','podpis'],['die Frist','lhůta'],['der Familienstand','rodinný stav'],['die Gebühr','poplatek']])
]});

S({ level:'B1', id:'posta', icon:'mail', title:'Na poště a balíky', summary:'Poslat balík, vyzvednout zásilku, reklamovat.',
roles:{Z:'Ty',M:'Pracovnice pošty'},
dialog:`Z|Guten Tag! Ich möchte dieses Paket nach Tschechien schicken.|Dobrý den! Chtěl bych poslat tenhle balík do Česka.
M|Wie schwer ist es? Legen Sie es bitte auf die Waage.|Jak je těžký? Položte ho prosím na váhu.
M|3,2 Kilo. Möchten Sie es versichert verschicken?|3,2 kila. Chcete ho poslat pojištěný?
Z|Ja, es ist zerbrechlich. Wie lange dauert der Versand?|Ano, je křehký. Jak dlouho trvá doručení?
M|Etwa drei bis fünf Werktage. Mit Sendungsverfolgung kostet es 18,99 Euro.|Asi tři až pět pracovních dnů. Se sledováním zásilky to stojí 18,99 eur.
Z|In Ordnung. Ich habe noch eine Frage: Ich habe eine Benachrichtigungskarte bekommen.|Dobře. Mám ještě otázku: dostal jsem oznámení o zásilce.
M|Dann können Sie das Paket hier abholen. Haben Sie Ihren Ausweis dabei?|Pak si balík můžete vyzvednout tady. Máte u sebe průkaz?
Z|Ja, hier.|Ano, tady.
M|Hier ist Ihr Paket. Bitte quittieren Sie den Empfang.|Tady je váš balík. Potvrďte prosím převzetí.`,
phrases:`ein Paket verschicken|poslat balík
der Absender / Empfänger|odesílatel / příjemce
die Briefmarke|poštovní známka
das Einschreiben|doporučený dopis
zerbrechlich|křehký
die Sendungsverfolgung|sledování zásilky
die Benachrichtigungskarte|oznámení o zásilce
das Paket abholen|vyzvednout balík
die Packstation|výdejní box
Mein Paket ist nicht angekommen.|Můj balík nedorazil.`,
exercises:[
 C('Chceš poslat doporučený dopis:',['Ich möchte einen Brief per Einschreiben schicken.','Ich möchte einen empfohlenen Brief schicken.','Ein Brief mit Empfehlung, bitte.']),
 C('„zerbrechlich“ znamená:',['křehký','těžký','rozbitý']),
 C('Balík nedorazil:',['Mein Paket ist nicht angekommen.','Mein Paket hat nicht gekommen.','Mein Paket ist nicht gelangt an.']),
 O('Ich möchte das Paket abholen.'),
 M([['der Absender','odesílatel'],['der Empfänger','příjemce'],['die Briefmarke','známka'],['die Waage','váha'],['abholen','vyzvednout']])
]});

S({ level:'B1', id:'telefon', icon:'phone', title:'Telefonování a objednávání', summary:'Zavolat, objednat se, nechat vzkaz.',
roles:{S:'Sekretářka',Z:'Ty'},
dialog:`S|Praxis Dr. Weber, Schulz am Apparat. Was kann ich für Sie tun?|Ordinace dr. Webera, u telefonu Schulzová. Co pro vás mohu udělat?
Z|Guten Tag, hier spricht Jana Dvořáková. Ich hätte gern einen Termin.|Dobrý den, tady Jana Dvořáková. Chtěla bych se objednat.
S|Sind Sie schon Patientin bei uns?|Jste už naše pacientka?
Z|Nein, ich bin zum ersten Mal hier.|Ne, jdu sem poprvé.
S|Der nächste freie Termin wäre am Donnerstag um 9:30 Uhr.|Nejbližší volný termín by byl ve čtvrtek v 9:30.
Z|Das passt mir leider nicht. Geht es auch am Nachmittag?|To se mi bohužel nehodí. Šlo by to i odpoledne?
S|Freitag um 15 Uhr?|V pátek v 15 hodin?
Z|Ja, das passt gut. Könnten Sie das bitte wiederholen?|Ano, to se hodí. Mohla byste to prosím zopakovat?
S|Freitag, der 12., um 15 Uhr. Bringen Sie bitte Ihre Versichertenkarte mit.|Pátek 12., v 15 hodin. Přineste prosím kartičku pojištěnce.
Z|Vielen Dank. Auf Wiederhören!|Moc děkuji. Na slyšenou!`,
phrases:`… am Apparat.|… u telefonu.
Hier spricht …|Tady je …
Könnte ich bitte mit … sprechen?|Mohl(a) bych mluvit s …?
Er / Sie ist gerade nicht da.|Teď tu není.
Kann ich eine Nachricht hinterlassen?|Můžu nechat vzkaz?
Könnten Sie das bitte wiederholen?|Mohl(a) byste to zopakovat?
Könnten Sie bitte langsamer sprechen?|Mohl(a) byste mluvit pomaleji?
Das passt mir (nicht).|To se mi (ne)hodí.
Ich verbinde Sie.|Přepojím vás.
Auf Wiederhören!|Na slyšenou!`,
tip:'Do telefonu se neříká „Auf Wiedersehen“, ale „Auf Wiederhören“. Němci se do telefonu obvykle hlásí příjmením.',
exercises:[
 C('Loučíš se do telefonu:',['Auf Wiederhören!','Auf Wiedersehen!','Bis bald gehört!']),
 C('Chceš mluvit s paní Kleinovou:',['Könnte ich bitte mit Frau Klein sprechen?','Kann ich Frau Klein sprechen mit?','Ich will Frau Klein reden.']),
 C('Termín se ti nehodí:',['Das passt mir leider nicht.','Das passiert mir nicht.','Das geht mich nicht.']),
 C('Nerozumíš, protože druhý mluví rychle:',['Könnten Sie bitte langsamer sprechen?','Könnten Sie bitte leiser sprechen?','Sprechen Sie weniger, bitte.']),
 O('Kann ich eine Nachricht hinterlassen?'),
 M([['am Apparat','u telefonu'],['verbinden','přepojit'],['zurückrufen','zavolat zpět'],['besetzt','obsazeno'],['die Mailbox','hlasová schránka']])
]});

S({ level:'B2', id:'reklamace', icon:'bag', title:'Reklamace a stížnost', summary:'Formálně a důrazně vyřešit problém.',
roles:{Z:'Zákazník',K:'Zákaznický servis'},
dialog:`K|Kundenservice, mein Name ist Berger. Wie kann ich Ihnen behilflich sein?|Zákaznický servis, jmenuji se Berger. Jak vám mohu pomoci?
Z|Ich habe vor zwei Wochen eine Waschmaschine bei Ihnen bestellt, die bis heute nicht geliefert wurde.|Před dvěma týdny jsem u vás objednal pračku, která dodnes nebyla doručena.
K|Das tut mir sehr leid. Könnten Sie mir bitte Ihre Bestellnummer nennen?|To mě velmi mrzí. Mohl byste mi prosím říct číslo objednávky?
Z|Ja, 4471-X. Mir wurde eine Lieferung innerhalb von fünf Werktagen zugesichert.|Ano, 4471-X. Bylo mi slíbeno doručení do pěti pracovních dnů.
K|Ich sehe, dass es beim Spediteur zu Verzögerungen gekommen ist.|Vidím, že u přepravce došlo ke zpoždění.
Z|Das mag sein, aber ich erwarte eine verbindliche Lösung. Andernfalls trete ich vom Kaufvertrag zurück.|To možná ano, ale očekávám závazné řešení. Jinak od kupní smlouvy odstoupím.
K|Ich verstehe Ihren Ärger. Ich kann Ihnen eine Lieferung bis Freitag garantieren und die Versandkosten erstatten.|Rozumím vaší nespokojenosti. Mohu vám zaručit doručení do pátku a vrátit poštovné.
Z|Das ist ein akzeptabler Vorschlag. Bitte bestätigen Sie mir das schriftlich.|To je přijatelný návrh. Potvrďte mi to prosím písemně.
K|Selbstverständlich, Sie erhalten heute noch eine E-Mail.|Samozřejmě, ještě dnes dostanete e-mail.`,
phrases:`Ich möchte mich beschweren über …|Chci si stěžovat na …
Mir wurde zugesichert, dass …|Bylo mi slíbeno, že …
Ich erwarte eine Lösung bis …|Očekávám řešení do …
vom Vertrag zurücktreten|odstoupit od smlouvy
die Erstattung|vrácení peněz
die Gutschrift|dobropis
die Mängel (Pl.)|vady
Bitte bestätigen Sie mir das schriftlich.|Potvrďte mi to prosím písemně.
Ich behalte mir rechtliche Schritte vor.|Vyhrazuji si právní kroky.
Das ist für mich nicht akzeptabel.|To je pro mě nepřijatelné.`,
tip:'Ve formální stížnosti pomáhá pasivum a nominální styl: „Mir wurde zugesichert…“, „Die Lieferung ist nicht erfolgt.“ Zní to věcně a důrazně zároveň.',
exercises:[
 C('Chceš odstoupit od smlouvy:',['Ich trete vom Vertrag zurück.','Ich gehe vom Vertrag zurück.','Ich kündige mich vom Vertrag.']),
 C('Formálně: „Bylo mi slíbeno doručení do pátku.“',['Mir wurde eine Lieferung bis Freitag zugesichert.','Man hat mir gesagt Lieferung Freitag.','Ich wurde versprochen bis Freitag.']),
 C('„die Erstattung“ znamená:',['vrácení peněz','náhrada škody v naturáliích','stížnost']),
 C('Chceš písemné potvrzení:',['Bitte bestätigen Sie mir das schriftlich.','Bitte schreiben Sie mir das bestätigt.','Bitte geben Sie mir Papier.']),
 O('Ich möchte mich über den Service beschweren.'),
 M([['die Beschwerde','stížnost'],['die Gutschrift','dobropis'],['der Mangel','vada'],['verbindlich','závazný'],['erstatten','proplatit, vrátit']])
]});

S({ level:'B2', id:'porada', icon:'users', title:'Porada a diskuse v práci', summary:'Vyjádřit názor, nesouhlasit a navrhnout řešení.',
roles:{L:'Vedoucí',K:'Kolegyně',T:'Ty'},
dialog:`L|Wir müssen entscheiden, ob wir das Projekt verschieben oder mit weniger Personal weitermachen.|Musíme rozhodnout, jestli projekt odložíme, nebo budeme pokračovat s menším počtem lidí.
K|Meiner Meinung nach sollten wir verschieben. Das Risiko ist zu groß.|Podle mě bychom to měli odložit. Riziko je příliš velké.
T|Da muss ich widersprechen. Eine Verschiebung würde uns den Kunden kosten.|Tady musím oponovat. Odklad by nás stál zákazníka.
K|Das sehe ich anders. Wenn wir Fehler machen, verlieren wir ihn erst recht.|To vidím jinak. Když uděláme chyby, ztratíme ho tím spíš.
T|Das ist ein berechtigter Einwand. Wie wäre es, wenn wir die Prioritäten neu setzen und nur die Kernfunktionen liefern?|To je oprávněná námitka. Co kdybychom přehodnotili priority a dodali jen hlavní funkce?
L|Das klingt nach einem guten Kompromiss. Können Sie bis Montag einen Zeitplan erstellen?|To zní jako dobrý kompromis. Můžete do pondělí připravit harmonogram?
T|Ja, das übernehme ich.|Ano, to si vezmu na starost.
L|Gut, dann halten wir fest: Kernfunktionen bis Ende März, der Rest im zweiten Quartal.|Dobře, takže shrnuto: hlavní funkce do konce března, zbytek ve druhém čtvrtletí.`,
phrases:`Meiner Meinung nach …|Podle mého názoru …
Ich bin der Ansicht, dass …|Jsem toho názoru, že …
Da stimme ich Ihnen zu.|V tom s vámi souhlasím.
Da muss ich widersprechen.|Tady musím oponovat.
Das sehe ich anders.|To vidím jinak.
Das ist ein berechtigter Einwand.|To je oprávněná námitka.
Wie wäre es, wenn …?|Co kdybychom …?
Ich schlage vor, dass …|Navrhuji, aby …
Das übernehme ich.|To si vezmu na starost.
Halten wir fest: …|Shrňme: …`,
exercises:[
 C('Slušně nesouhlasíš:',['Das sehe ich anders.','Das ist falsch, was du sagst.','Nein, nicht so.']),
 C('Navrhuješ řešení:',['Wie wäre es, wenn wir das Budget erhöhen?','Was ist, wenn wir erhöhen Budget?','Wir müssen das Budget erhöhen machen.']),
 C('Souhlasíš:',['Da stimme ich Ihnen zu.','Da stimme ich Sie zu.','Ich bin Ihnen einverstanden.']),
 C('„Das übernehme ich.“ znamená:',['To si vezmu na starost.','To přeberu od vás.','S tím nesouhlasím.']),
 O('Ich schlage vor, dass wir das Treffen verschieben.'), O('Meiner Meinung nach ist das Risiko zu groß.'),
 M([['der Einwand','námitka'],['widersprechen','oponovat'],['der Kompromiss','kompromis'],['verschieben','odložit'],['der Zeitplan','harmonogram']])
]});

S({ level:'B2', id:'unfall', icon:'car', title:'Dopravní nehoda a pojišťovna', summary:'Popsat, co se stalo, a vyřídit škodu.',
roles:{P:'Pojišťovna',Z:'Ty'},
dialog:`P|Schadenabteilung, guten Tag. Worum geht es?|Oddělení škod, dobrý den. O co jde?
Z|Ich möchte einen Unfall melden. Gestern ist mir an einer Kreuzung jemand ins Heck gefahren.|Chci nahlásit nehodu. Včera do mě na křižovatce někdo zezadu narazil.
P|Wurde jemand verletzt?|Byl někdo zraněn?
Z|Zum Glück nicht, aber an meinem Wagen ist erheblicher Sachschaden entstanden.|Naštěstí ne, ale na mém autě vznikla značná škoda.
P|Wurde die Polizei hinzugezogen?|Byla přivolána policie?
Z|Ja, die Polizei hat den Unfall aufgenommen. Der Unfallverursacher hat seine Schuld eingeräumt.|Ano, policie nehodu sepsala. Viník přiznal vinu.
P|Haben Sie die Daten des Unfallgegners und seiner Versicherung?|Máte údaje druhého účastníka a jeho pojišťovny?
Z|Ja, wir haben einen Unfallbericht ausgefüllt und Fotos gemacht.|Ano, vyplnili jsme záznam o nehodě a pořídili fotky.
P|Sehr gut. Schicken Sie uns bitte alle Unterlagen. Ein Gutachter wird sich den Schaden ansehen.|Výborně. Pošlete nám prosím všechny podklady. Škodu si prohlédne odhadce.`,
phrases:`einen Unfall melden|nahlásit nehodu
Mir ist jemand ins Heck gefahren.|Někdo do mě narazil zezadu.
der Sachschaden / Personenschaden|škoda na majetku / na zdraví
der Unfallverursacher|viník nehody
die Schuld einräumen|přiznat vinu
der Unfallbericht|záznam o nehodě
der Gutachter|odhadce
die Haftpflichtversicherung|povinné ručení
für den Schaden aufkommen|uhradit škodu
die Selbstbeteiligung|spoluúčast`,
exercises:[
 C('„Wurde jemand verletzt?“ znamená:',['Byl někdo zraněn?','Kdo to zavinil?','Byla tam policie?']),
 C('„die Selbstbeteiligung“ je:',['spoluúčast','vlastní vina','sebeobrana']),
 C('Die Versicherung kommt für den Schaden ___.',['auf','an','zu']),
 C('Druhý řidič přiznal vinu:',['Der andere Fahrer hat seine Schuld eingeräumt.','Der andere Fahrer hat seine Schuld eingestanden worden.','Der andere Fahrer war Schuld gegeben.']),
 O('Ich möchte einen Unfall melden.'),
 M([['der Schaden','škoda'],['der Gutachter','odhadce'],['verletzt','zraněný'],['die Kreuzung','křižovatka'],['der Zeuge','svědek']])
]});

;
/* js/data/situace-2.js */
/* Další situace ze života – A1 a A2 */
S({ level:'A1', id:'pekarna', icon:'bag', title:'V pekárně', summary:'Rohlíky, chleba a kousek koláče s sebou.',
roles:{V:'Prodavač',Z:'Ty'},
dialog:`V|Hallo, was bekommen Sie?|Dobrý den, co si dáte?
Z|Ich hätte gern vier Brötchen, bitte.|Dal bych si čtyři housky, prosím.
V|Normale oder Vollkornbrötchen?|Obyčejné, nebo celozrnné?
Z|Zwei normale und zwei Vollkorn, bitte.|Dvě obyčejné a dvě celozrnné, prosím.
V|Gern. Noch etwas?|Rádo se stalo. Ještě něco?
Z|Ja, ein Stück Apfelkuchen. Ist der frisch?|Ano, kousek jablečného koláče. Je čerstvý?
V|Ja, von heute Morgen.|Ano, z dnešního rána.
Z|Super. Und ein halbes Brot, bitte.|Super. A půlku chleba, prosím.
V|Geschnitten?|Nakrájet?
Z|Ja, bitte.|Ano, prosím.
V|Das macht 7,20 Euro.|Dělá to 7,20 eura.
Z|Hier, bitte. Stimmt so.|Tady, prosím. To je dobré.`,
phrases:`Was bekommen Sie?|Co si dáte?
Ich hätte gern …|Dal(a) bych si …
ein Stück Kuchen|kousek koláče
ein halbes Brot|půlka chleba
Ist das frisch?|Je to čerstvé?
geschnitten|nakrájený
Noch etwas?|Ještě něco?
Das ist alles.|To je všechno.
Stimmt so.|To je dobré (zbytek si nechte).
eine Tüte|sáček, taška`,
tip:'V Německu se housce říká „Brötchen“, v Bavorsku „Semmel“ a v Berlíně „Schrippe“. Všechny znamenají totéž.',
exercises:[
 C('Chceš chleba nakrájený. Prodavač se ptá „Geschnitten?“. Odpovíš:',['Ja, bitte.','Nein, ganz.','Ja, geschnitten Brot.']),
 C('Jak řekneš „kousek koláče“?',['ein Stück Kuchen','ein Teil Kuchen','eine Stück Kuchen']),
 C('Co znamená „Noch etwas?“',['Ještě něco?','Ještě jednou?','Ještě chvíli?']),
 I('Ich ___ gern zwei Brötchen. (dal bych si)','hätte','Zdvořilá prosba: Ich hätte gern …'),
 O('Ich hätte gern ein halbes Brot.'),
 M([['Brötchen','houska'],['Vollkorn','celozrnný'],['frisch','čerstvý'],['Tüte','sáček']])
]});

S({ level:'A1', id:'seznameni', icon:'users', title:'Seznámení na party', summary:'Představit se, říct odkud jsi a co děláš.',
roles:{L:'Lena',Z:'Ty'},
dialog:`L|Hallo! Ich bin Lena. Und wer bist du?|Ahoj! Já jsem Lena. A kdo jsi ty?
Z|Hallo Lena, ich heiße Tomáš.|Ahoj Leno, jmenuji se Tomáš.
L|Woher kommst du, Tomáš?|Odkud jsi, Tomáši?
Z|Ich komme aus Tschechien, aus Brünn.|Jsem z Česka, z Brna.
L|Cool! Und was machst du hier in Wien?|Super! A co děláš tady ve Vídni?
Z|Ich studiere Informatik. Und du?|Studuju informatiku. A ty?
L|Ich arbeite als Grafikerin.|Pracuju jako grafička.
Z|Woher kennst du Max?|Odkud znáš Maxe?
L|Wir waren zusammen in der Schule.|Byli jsme spolu ve škole.
Z|Ah, schön. Möchtest du etwas trinken?|Aha, hezké. Dáš si něco k pití?
L|Gern, eine Cola, bitte.|Ráda, colu, prosím.`,
phrases:`Ich bin … / Ich heiße …|Jsem … / Jmenuji se …
Wer bist du?|Kdo jsi?
Woher kommst du?|Odkud jsi?
Ich komme aus …|Jsem z …
Was machst du?|Co děláš?
Ich studiere …|Studuju …
Ich arbeite als …|Pracuju jako …
Woher kennst du …?|Odkud znáš …?
Möchtest du etwas trinken?|Dáš si něco k pití?
Freut mich!|Těší mě!`,
tip:'Mezi mladými lidmi a na party si v Německu hned tykají (du). Vykání (Sie) používej u starších a neznámých lidí.',
exercises:[
 C('Jak se zeptáš „Odkud jsi?“',['Woher kommst du?','Wo kommst du?','Wohin kommst du?']),
 C('Doplň: Ich komme ___ Tschechien.',['aus','von','in']),
 C('Pracuješ jako učitel. Řekneš:',['Ich arbeite als Lehrer.','Ich arbeite wie Lehrer.','Ich bin arbeiten Lehrer.']),
 I('Ich ___ Tomáš. (jmenuji se)','heiße'),
 O('Woher kennst du Max?'),
 M([['Wer bist du?','Kdo jsi?'],['Freut mich!','Těší mě!'],['Was machst du?','Co děláš?'],['zusammen','spolu']])
]});

S({ level:'A1', id:'autobus', icon:'train', title:'Jízdenka na autobus', summary:'Koupit jízdenku a zeptat se, kde vystoupit.',
roles:{F:'Řidič',Z:'Ty'},
dialog:`Z|Guten Tag! Fährt dieser Bus zum Bahnhof?|Dobrý den! Jede tenhle autobus na nádraží?
F|Ja, der fährt zum Hauptbahnhof.|Ano, jede na hlavní nádraží.
Z|Eine Fahrkarte, bitte. Was kostet das?|Jednu jízdenku, prosím. Kolik to stojí?
F|Einzelfahrt 3 Euro, Tageskarte 8 Euro.|Jedna jízda 3 eura, celodenní 8 eur.
Z|Eine Einzelfahrt, bitte.|Jednu jízdu, prosím.
F|Bitte schön. Sie müssen nicht entwerten.|Tady máte. Nemusíte ji označovat.
Z|Wie viele Haltestellen sind es?|Kolik je to zastávek?
F|Sechs Haltestellen. Ich sage Bescheid.|Šest zastávek. Dám vám vědět.
Z|Danke, sehr nett!|Děkuji, to je moc milé!
F|Nächste Haltestelle: Hauptbahnhof.|Příští zastávka: hlavní nádraží.
Z|Danke, auf Wiedersehen!|Děkuji, na shledanou!`,
phrases:`Fährt dieser Bus zum …?|Jede tento autobus do/na …?
Eine Fahrkarte, bitte.|Jednu jízdenku, prosím.
die Einzelfahrt|jízdenka na jednu jízdu
die Tageskarte|celodenní jízdenka
entwerten|označit (jízdenku)
Wie viele Haltestellen?|Kolik zastávek?
Wo muss ich aussteigen?|Kde musím vystoupit?
die nächste Haltestelle|příští zastávka
umsteigen|přestoupit`,
tip:'V mnoha městech musíš jízdenku z automatu „entwerten“, tedy označit. Jízda bez platné jízdenky (Schwarzfahren) stojí obvykle 60 eur.',
exercises:[
 C('Chceš vědět, jestli autobus jede na nádraží:',['Fährt dieser Bus zum Bahnhof?','Fährt dieser Bus in Bahnhof?','Geht der Bus Bahnhof?']),
 C('Co je „Tageskarte“?',['celodenní jízdenka','jízdenka na jednu cestu','měsíční jízdenka']),
 C('Jak se zeptáš, kde máš vystoupit?',['Wo muss ich aussteigen?','Wo muss ich einsteigen?','Wo muss ich umsteigen?']),
 I('Wie viele ___ sind es? (zastávek)','Haltestellen'),
 O('Eine Fahrkarte zum Bahnhof, bitte.'),
 M([['einsteigen','nastoupit'],['aussteigen','vystoupit'],['umsteigen','přestoupit'],['entwerten','označit']])
]});

S({ level:'A1', id:'trh', icon:'leaf', title:'Na trhu', summary:'Ovoce a zelenina na kila, ochutnávka a placení.',
roles:{H:'Prodavačka',Z:'Ty'},
dialog:`H|Guten Morgen! Frische Erdbeeren, heute im Angebot!|Dobré ráno! Čerstvé jahody, dnes v akci!
Z|Guten Morgen! Was kosten die Erdbeeren?|Dobré ráno! Kolik stojí jahody?
H|Die Schale kostet 3 Euro.|Miska stojí 3 eura.
Z|Kann ich eine probieren?|Můžu jednu ochutnat?
H|Natürlich, bitte schön.|Samozřejmě, tady máte.
Z|Lecker! Dann eine Schale, bitte. Und ein Kilo Tomaten.|Výborné! Tak jednu misku, prosím. A kilo rajčat.
H|Sonst noch etwas?|Ještě něco?
Z|Ja, drei Zucchini und ein Bund Petersilie.|Ano, tři cukety a svazek petržele.
H|Zusammen 8,50 Euro.|Dohromady 8,50 eura.
Z|Haben Sie eine Tüte?|Máte tašku?
H|Ja, die kostet 20 Cent.|Ano, ta stojí 20 centů.`,
phrases:`Was kosten …?|Kolik stojí …?
ein Kilo / ein Pfund|kilo / půl kila
eine Schale|miska
ein Bund|svazek
Kann ich probieren?|Můžu ochutnat?
im Angebot|v akci
zusammen|dohromady
reif|zralý
Bio|bio`,
tip:'Na trhu je normální zeptat se „Kann ich probieren?“. Prodejci rádi nechají ochutnat.',
exercises:[
 C('Chceš ochutnat:',['Kann ich probieren?','Kann ich versuchen essen?','Darf ich kosten machen?']),
 C('„ein Pfund“ znamená:',['půl kila','libra peněz','jedno kilo']),
 C('Jak se zeptáš na cenu rajčat?',['Was kosten die Tomaten?','Was kostet die Tomaten?','Wie viel kosten Tomaten machen?']),
 I('ein ___ Petersilie (svazek)','Bund'),
 O('Ein Kilo Tomaten, bitte.'),
 M([['Erdbeere','jahoda'],['reif','zralý'],['Schale','miska'],['zusammen','dohromady']])
]});

S({ level:'A1', id:'imbiss', icon:'utensils', title:'V bistru (Imbiss)', summary:'Kebab, párek nebo hranolky rychle s sebou.',
roles:{V:'Prodavač',Z:'Ty'},
dialog:`V|Hallo! Was darf's sein?|Ahoj! Co to bude?
Z|Einen Döner, bitte.|Jeden kebab, prosím.
V|Mit allem?|Se vším?
Z|Ohne Zwiebeln, bitte. Und nicht so scharf.|Bez cibule, prosím. A ne moc pálivý.
V|Okay. Welche Soße? Knoblauch oder Kräuter?|Dobře. Jakou omáčku? Česnekovou, nebo bylinkovou?
Z|Kräuter, bitte.|Bylinkovou, prosím.
V|Zum Mitnehmen?|S sebou?
Z|Nein, zum Hieressen. Und eine Cola dazu.|Ne, tady. A k tomu colu.
V|Sechs Euro fünfzig, bitte.|Šest eur padesát, prosím.
Z|Kann ich mit Karte zahlen?|Můžu platit kartou?
V|Ja, kein Problem.|Ano, žádný problém.`,
phrases:`Was darf's sein?|Co to bude?
mit allem|se vším
ohne Zwiebeln|bez cibule
nicht so scharf|ne moc pálivé
die Currywurst|párek s kari omáčkou
Pommes rot-weiß|hranolky s kečupem a majonézou
dazu|k tomu
zum Mitnehmen|s sebou
zum Hieressen|na místě`,
tip:'„Pommes rot-weiß“ jsou hranolky s kečupem (rot) a majonézou (weiß). Typické berlínské jídlo je Currywurst.',
exercises:[
 C('Nechceš cibuli:',['Ohne Zwiebeln, bitte.','Mit keine Zwiebeln, bitte.','Nicht Zwiebeln, bitte.']),
 C('„Pommes rot-weiß“ jsou hranolky s…',['kečupem a majonézou','tatarkou a hořčicí','sýrem a šunkou']),
 C('Chceš jídlo s sebou:',['Zum Mitnehmen, bitte.','Zum Hieressen, bitte.','Mitnehmen ich, bitte.']),
 I('Einen Döner und eine Cola ___. (k tomu)','dazu'),
 O('Einen Döner ohne Zwiebeln, bitte.'),
 M([['scharf','pálivý'],['Soße','omáčka'],['Knoblauch','česnek'],['mit allem','se vším']])
]});

S({ level:'A1', id:'schuzka', icon:'calendar', title:'Domluvit si schůzku', summary:'Kdy a kde se sejdeme? Den, čas a místo.',
roles:{J:'Jonas',Z:'Ty'},
dialog:`J|Hast du am Samstag Zeit?|Máš v sobotu čas?
Z|Am Samstag Vormittag nicht. Aber am Nachmittag ja.|V sobotu dopoledne ne. Ale odpoledne ano.
J|Wollen wir ins Kino gehen?|Půjdeme do kina?
Z|Gute Idee! Welcher Film?|Dobrý nápad! Jaký film?
J|Eine Komödie. Sie beginnt um 17 Uhr.|Komedie. Začíná v 17 hodin.
Z|Super. Wann treffen wir uns?|Super. Kdy se sejdeme?
J|Um halb fünf vor dem Kino?|V půl páté před kinem?
Z|Okay. Und danach essen wir eine Pizza?|Dobře. A potom si dáme pizzu?
J|Ja, gern! Bis Samstag!|Jo, rád! Tak v sobotu!
Z|Bis dann! Tschüss!|Zatím! Ahoj!`,
phrases:`Hast du Zeit?|Máš čas?
am Samstag|v sobotu
am Nachmittag|odpoledne
Wollen wir … gehen?|Půjdeme …?
Gute Idee!|Dobrý nápad!
Wann treffen wir uns?|Kdy se sejdeme?
um halb fünf|v půl páté
vor dem Kino|před kinem
Leider kann ich nicht.|Bohužel nemůžu.
Bis Samstag!|Tak v sobotu!`,
tip:'Pozor na „halb“: halb fünf je půl páté (4:30), ne půl pátá. Němci počítají půlhodinu k další hodině stejně jako my.',
exercises:[
 C('„um halb fünf“ znamená:',['ve 4:30','v 5:30','v 5:00']),
 C('Doplň: ___ Samstag habe ich Zeit.',['Am','Im','Um']),
 C('Jak odmítneš?',['Leider kann ich nicht.','Leider ich kann nicht.','Ich nicht kann leider.']),
 I('Wann ___ wir uns? (sejdeme se)','treffen'),
 O('Wollen wir ins Kino gehen?'),
 M([['am Vormittag','dopoledne'],['am Nachmittag','odpoledne'],['danach','potom'],['Bis dann!','Zatím!']])
]});

S({ level:'A2', id:'hotel-stiznost', icon:'bed', title:'Problém v hotelovém pokoji', summary:'Nefunguje topení, je hluk a chceš jiný pokoj.',
roles:{R:'Recepční',Z:'Ty'},
dialog:`Z|Entschuldigung, ich habe ein Problem mit meinem Zimmer.|Promiňte, mám problém s pokojem.
R|Das tut mir leid. Was ist denn los?|To mě mrzí. Co se děje?
Z|Die Heizung funktioniert nicht. Es ist sehr kalt.|Nefunguje topení. Je tam velká zima.
R|Oh, ich schicke sofort den Techniker.|Ach, hned pošlu technika.
Z|Außerdem ist es sehr laut. Das Zimmer liegt direkt an der Straße.|Navíc je tam velký hluk. Pokoj je přímo u silnice.
R|Möchten Sie ein anderes Zimmer?|Chcete jiný pokoj?
Z|Ja, wenn das möglich ist. Am liebsten ein ruhiges Zimmer.|Ano, pokud je to možné. Nejradši tichý pokoj.
R|Ich habe noch ein Zimmer zum Innenhof. Im dritten Stock.|Mám ještě pokoj do dvora. Ve třetím patře.
Z|Perfekt. Und gibt es dort WLAN?|Perfektní. A je tam wifi?
R|Natürlich. Hier ist Ihr neuer Schlüssel. Entschuldigen Sie bitte.|Samozřejmě. Tady je váš nový klíč. Omlouváme se.
Z|Kein Problem, vielen Dank!|To nic, mnohokrát děkuji!`,
phrases:`Ich habe ein Problem mit …|Mám problém s …
… funktioniert nicht.|… nefunguje.
Es ist zu laut / zu kalt.|Je příliš hlučno / zima.
ein anderes Zimmer|jiný pokoj
ein ruhiges Zimmer|tichý pokoj
zum Innenhof|do dvora
Könnten Sie bitte …?|Mohl(a) byste prosím …?
Das Handtuch fehlt.|Chybí ručník.
Die Dusche ist kaputt.|Sprcha je rozbitá.
Wann ist das Frühstück?|Kdy je snídaně?`,
tip:'Stížnost začni zdvořile („Entschuldigung, ich habe ein Problem…“). S „Könnten Sie bitte…“ dosáhneš víc než s „Ich will…“.',
exercises:[
 C('Nefunguje topení:',['Die Heizung funktioniert nicht.','Die Heizung ist nicht funktioniert.','Die Heizung geht kaputt nicht.']),
 C('Chceš tichý pokoj:',['ein ruhiges Zimmer','ein ruhig Zimmer','ein ruhiger Zimmer']),
 C('„zum Innenhof“ znamená:',['do dvora','do ulice','u bazénu']),
 I('___ Sie bitte den Techniker schicken? (mohl byste)','Könnten'),
 O('Ich habe ein Problem mit meinem Zimmer.'),
 M([['Heizung','topení'],['Schlüssel','klíč'],['laut','hlučný'],['Handtuch','ručník']])
]});

S({ level:'A2', id:'rezervace-stolu', icon:'phone', title:'Rezervace stolu po telefonu', summary:'Zavolat do restaurace a zarezervovat stůl.',
roles:{K:'Restaurace',Z:'Ty'},
dialog:`K|Restaurant Lindenhof, guten Tag!|Restaurace Lindenhof, dobrý den!
Z|Guten Tag, ich möchte einen Tisch reservieren.|Dobrý den, chtěl bych zarezervovat stůl.
K|Gern. Für wann?|Rád. Na kdy?
Z|Für Freitag, den 12., um 19 Uhr.|Na pátek dvanáctého v 19 hodin.
K|Für wie viele Personen?|Pro kolik osob?
Z|Für vier Personen. Haben Sie einen Tisch auf der Terrasse?|Pro čtyři osoby. Máte stůl na terase?
K|Auf der Terrasse ist leider alles voll. Drinnen am Fenster geht.|Na terase je bohužel plno. Uvnitř u okna to jde.
Z|Gut, dann drinnen. Haben Sie auch vegetarische Gerichte?|Dobře, tak uvnitř. Máte i vegetariánská jídla?
K|Ja, mehrere. Auf welchen Namen?|Ano, několik. Na jaké jméno?
Z|Auf den Namen Horák. H-O-R-A-K.|Na jméno Horák. H-O-R-A-K.
K|Danke, Herr Horák. Bis Freitag!|Děkuji, pane Horáku. Na shledanou v pátek!`,
phrases:`Ich möchte einen Tisch reservieren.|Chtěl(a) bych zarezervovat stůl.
Für wann?|Na kdy?
Für wie viele Personen?|Pro kolik osob?
auf der Terrasse|na terase
drinnen / draußen|uvnitř / venku
Auf welchen Namen?|Na jaké jméno?
Auf den Namen …|Na jméno …
Ist noch etwas frei?|Je ještě něco volného?
Ich möchte die Reservierung absagen.|Chci zrušit rezervaci.`,
tip:'Jméno po telefonu hláskuj. Pro jistotu se nauč německou abecedu: A (á), E (é), I (í), J (jot), V (fau), W (vé), Y (ypsilon), Z (cet).',
exercises:[
 C('Chceš stůl pro čtyři:',['Für vier Personen.','Mit vier Personen.','In vier Personen.']),
 C('„Auf welchen Namen?“ znamená:',['Na jaké jméno?','Jak se jmenujete?','Na kterou adresu?']),
 C('Chceš sedět venku:',['draußen','drinnen','unten']),
 I('Ich möchte einen Tisch ___. (zarezervovat)','reservieren'),
 O('Ich möchte die Reservierung absagen.'),
 M([['drinnen','uvnitř'],['draußen','venku'],['absagen','zrušit'],['voll','plno']])
]});

S({ level:'A2', id:'kadernik', icon:'sparkle', title:'U kadeřníka', summary:'Objednat se a vysvětlit, jak tě má ostříhat.',
roles:{F:'Kadeřnice',Z:'Ty'},
dialog:`F|Hallo! Haben Sie einen Termin?|Dobrý den! Máte objednáno?
Z|Ja, um 15 Uhr bei Frau Klein.|Ano, v 15 hodin u paní Kleinové.
F|Das bin ich. Was möchten Sie machen lassen?|To jsem já. Co si přejete?
Z|Schneiden, bitte. Nur die Spitzen.|Ostříhat, prosím. Jen konečky.
F|Wie viel soll ab?|Kolik mám ubrat?
Z|Ungefähr zwei Zentimeter. Nicht zu kurz, bitte.|Asi dva centimetry. Ne moc nakrátko, prosím.
F|Möchten Sie auch waschen und föhnen?|Chcete i umýt a vyfoukat?
Z|Ja, gern.|Ano, ráda.
F|So, gefällt es Ihnen?|Tak, líbí se vám to?
Z|Ja, sehr schön! Was macht das?|Ano, moc hezké! Kolik to dělá?
F|35 Euro, bitte.|35 eur, prosím.`,
phrases:`Haben Sie einen Termin?|Máte objednáno?
schneiden|stříhat
nur die Spitzen|jen konečky
Nicht zu kurz, bitte.|Ne moc nakrátko, prosím.
waschen und föhnen|umýt a vyfoukat
färben|barvit
der Pony|ofina
Gefällt es Ihnen?|Líbí se vám to?
Was macht das?|Kolik to dělá?`,
tip:'„Ich lasse mir die Haare schneiden“ znamená „nechám se ostříhat“. Sloveso „lassen“ používáš, když něco dělá někdo jiný za tebe.',
exercises:[
 C('Chceš jen konečky:',['Nur die Spitzen, bitte.','Nur die Ende, bitte.','Nur kurz Spitze.']),
 C('„föhnen“ znamená:',['vyfoukat (fénem)','obarvit','umýt']),
 C('Nechávám se ostříhat:',['Ich lasse mir die Haare schneiden.','Ich schneide mir lassen die Haare.','Ich lasse schneiden mich Haare.']),
 I('Nicht zu ___, bitte. (krátké)','kurz'),
 O('Ich habe einen Termin um 15 Uhr.'),
 M([['schneiden','stříhat'],['färben','barvit'],['Pony','ofina'],['Spitzen','konečky']])
]});

S({ level:'A2', id:'kino', icon:'play', title:'V kině', summary:'Koupit lístky, vybrat místa a popcorn.',
roles:{K:'Pokladní',Z:'Ty'},
dialog:`Z|Zwei Karten für den Film um 20 Uhr, bitte.|Dva lístky na film ve 20 hodin, prosím.
K|Für „Der lange Weg“? Im Original oder auf Deutsch?|Na „Dlouhou cestu“? V originále, nebo německy?
Z|Auf Deutsch, bitte. Gibt es Untertitel?|Německy, prosím. Jsou tam titulky?
K|Nein, die deutsche Version hat keine Untertitel.|Ne, německá verze titulky nemá.
Z|Okay. Wo sind noch Plätze frei?|Dobře. Kde jsou ještě volná místa?
K|In Reihe 8 oder ganz vorne.|V řadě 8, nebo úplně vepředu.
Z|Reihe 8, bitte. In der Mitte.|Řadu 8, prosím. Uprostřed.
K|Gibt es eine Ermäßigung? Sind Sie Studenten?|Máte nárok na slevu? Jste studenti?
Z|Ja, hier sind unsere Studentenausweise.|Ano, tady jsou naše studentské průkazy.
K|Dann 18 Euro zusammen.|Tak dohromady 18 eur.
Z|Und einen großen Popcorn, bitte.|A jeden velký popcorn, prosím.`,
phrases:`zwei Karten für …|dva lístky na …
im Original|v originále
mit Untertiteln|s titulky
Wo sind noch Plätze frei?|Kde jsou ještě volná místa?
die Reihe|řada
in der Mitte|uprostřed
ganz vorne / hinten|úplně vepředu / vzadu
die Ermäßigung|sleva
der Studentenausweis|studentský průkaz
ausverkauft|vyprodáno`,
tip:'Filmy v Německu jsou většinou dabované. Originál hledej pod zkratkou „OV“ (Originalversion) nebo „OmU“ (originál s německými titulky).',
exercises:[
 C('„OmU“ znamená:',['originál s titulky','jen německý dabing','film pro děti']),
 C('Chceš sedět uprostřed:',['In der Mitte, bitte.','Im Mitte, bitte.','An die Mitte, bitte.']),
 C('Lístky už nejsou:',['ausverkauft','verkauft aus','alles weg verkauft']),
 I('Gibt es eine ___ für Studenten? (sleva)','Ermäßigung'),
 O('Zwei Karten für den Film um 20 Uhr, bitte.'),
 M([['Reihe','řada'],['vorne','vepředu'],['hinten','vzadu'],['Untertitel','titulky']])
]});

S({ level:'A2', id:'letiste', icon:'plane', title:'Na letišti', summary:'Check-in, zavazadla, bezpečnostní kontrola a gate.',
roles:{M:'Přepážka',Z:'Ty'},
dialog:`M|Guten Morgen! Ihren Pass, bitte.|Dobré ráno! Váš pas, prosím.
Z|Hier, bitte. Ich fliege nach Lissabon.|Tady, prosím. Letím do Lisabonu.
M|Haben Sie Gepäck aufzugeben?|Máte zavazadlo k odbavení?
Z|Ja, einen Koffer. Und ein Handgepäck.|Ano, jeden kufr. A příruční zavazadlo.
M|Stellen Sie den Koffer bitte auf das Band. 21 Kilo, das ist in Ordnung.|Položte prosím kufr na pás. 21 kilo, to je v pořádku.
Z|Kann ich einen Fensterplatz haben?|Můžu mít místo u okna?
M|Ja, Platz 14A. Hier ist Ihre Bordkarte.|Ano, místo 14A. Tady je vaše palubní vstupenka.
Z|Von welchem Gate fliegen wir ab?|Ze kterého gatu odlétáme?
M|Von Gate B12. Das Boarding beginnt um 9:20.|Z gatu B12. Nástup začíná v 9:20.
Z|Hat der Flug Verspätung?|Má let zpoždění?
M|Nein, alles pünktlich. Guten Flug!|Ne, všechno je včas. Šťastný let!`,
phrases:`Gepäck aufgeben|odbavit zavazadlo
das Handgepäck|příruční zavazadlo
das Band|pás
der Fensterplatz / Gangplatz|místo u okna / u uličky
die Bordkarte|palubní vstupenka
das Boarding|nástup do letadla
die Sicherheitskontrolle|bezpečnostní kontrola
Flüssigkeiten|tekutiny
Verspätung haben|mít zpoždění
Guten Flug!|Šťastný let!`,
tip:'Na bezpečnostní kontrole uslyšíš: „Bitte legen Sie Flüssigkeiten und Laptop in die Schale.“ To znamená tekutiny a notebook do přepravky.',
exercises:[
 C('Chceš sedět u uličky:',['Gangplatz','Fensterplatz','Mittelplatz']),
 C('„Bordkarte“ je:',['palubní vstupenka','mapa letiště','zavazadlový lístek']),
 C('Má let zpoždění?',['Hat der Flug Verspätung?','Ist der Flug verspätet haben?','Hat der Flug Pause?']),
 I('Haben Sie Gepäck ___? (odbavit)','aufzugeben'),
 O('Kann ich einen Fensterplatz haben?'),
 M([['Pass','pas'],['Koffer','kufr'],['pünktlich','včas'],['abfliegen','odlétat']])
]});

S({ level:'A2', id:'elektro', icon:'phone', title:'Nový telefon v obchodě', summary:'Vybrat mobil, zeptat se na baterii a záruku.',
roles:{V:'Prodavač',Z:'Ty'},
dialog:`V|Kann ich Ihnen helfen?|Můžu vám pomoct?
Z|Ja, ich suche ein neues Handy. Nicht zu teuer.|Ano, hledám nový mobil. Ne moc drahý.
V|Wie viel möchten Sie ausgeben?|Kolik chcete utratit?
Z|Maximal 300 Euro.|Maximálně 300 eur.
V|Dann empfehle ich dieses Modell. Es hat eine sehr gute Kamera.|Pak doporučuji tento model. Má velmi dobrý fotoaparát.
Z|Wie lange hält der Akku?|Jak dlouho vydrží baterie?
V|Ungefähr zwei Tage.|Zhruba dva dny.
Z|Und wie viel Speicher hat es?|A kolik má paměti?
V|128 Gigabyte. Es gibt auch eine Version mit 256.|128 gigabajtů. Je i verze s 256.
Z|Gibt es Garantie?|Je na to záruka?
V|Ja, zwei Jahre.|Ano, dva roky.
Z|Gut, ich nehme es. Haben Sie auch eine Hülle?|Dobře, beru si ho. Máte i obal?`,
phrases:`Kann ich Ihnen helfen?|Můžu vám pomoct?
Ich suche …|Hledám …
Wie viel möchten Sie ausgeben?|Kolik chcete utratit?
Ich empfehle …|Doporučuji …
Wie lange hält der Akku?|Jak dlouho vydrží baterie?
der Speicher|paměť
die Garantie|záruka
die Hülle|obal
das Ladekabel|nabíjecí kabel
Ich nehme es.|Beru si ho.`,
tip:'„Ich schaue nur, danke.“ (Jen se dívám, děkuji.) je ideální odpověď, když nechceš, aby ti prodavač pomáhal.',
exercises:[
 C('Jen se díváš:',['Ich schaue nur, danke.','Ich sehe nur an, danke.','Ich gucke nicht, danke.']),
 C('Jak dlouho vydrží baterie?',['Wie lange hält der Akku?','Wie lange ist der Akku?','Wie viel hält der Akku?']),
 C('„die Hülle“ je:',['obal','nabíječka','displej']),
 I('Gibt es ___? (záruka)','Garantie'),
 O('Ich suche ein neues Handy.'),
 M([['Speicher','paměť'],['Akku','baterie'],['Ladekabel','nabíjecí kabel'],['empfehlen','doporučit']])
]});

;
/* js/data/situace-3.js */
/* Další situace ze života – B1 a B2 */
S({ level:'B1', id:'autopujcovna', icon:'car', title:'V autopůjčovně', summary:'Půjčit auto, pojištění, palivo a vrácení.',
roles:{M:'Půjčovna',Z:'Ty'},
dialog:`M|Guten Tag! Haben Sie reserviert?|Dobrý den! Máte rezervaci?
Z|Ja, auf den Namen Malý. Ein Kleinwagen für fünf Tage.|Ano, na jméno Malý. Malé auto na pět dní.
M|Richtig. Ich bräuchte Ihren Führerschein und eine Kreditkarte.|Správně. Potřeboval bych váš řidičák a kreditní kartu.
Z|Hier, bitte. Ist eine Vollkaskoversicherung dabei?|Tady, prosím. Je v tom havarijní pojištění?
M|Nur Teilkasko. Vollkasko ohne Selbstbeteiligung kostet 12 Euro pro Tag extra.|Jen částečné. Plné bez spoluúčasti stojí 12 eur na den navíc.
Z|Das nehme ich, sicher ist sicher.|To beru, jistota je jistota.
M|Der Tank ist voll. Bitte geben Sie das Auto auch vollgetankt zurück.|Nádrž je plná. Vraťte prosím auto také s plnou nádrží.
Z|Und wenn ich nicht volltanke?|A když nenatankuju?
M|Dann berechnen wir den Kraftstoff plus eine Servicegebühr.|Pak účtujeme palivo plus servisní poplatek.
Z|Verstanden. Gibt es eine Kilometerbegrenzung?|Rozumím. Je tam omezení kilometrů?
M|Nein, unbegrenzte Kilometer. Hier ist der Schlüssel, der Wagen steht auf Platz 23.|Ne, kilometry neomezené. Tady je klíč, auto stojí na místě 23.
Z|Ich möchte vorher noch die Kratzer dokumentieren.|Chtěl bych předtím ještě zdokumentovat škrábance.`,
phrases:`Ich bräuchte …|Potřeboval(a) bych …
die Vollkaskoversicherung|havarijní pojištění (plné)
die Selbstbeteiligung|spoluúčast
vollgetankt zurückgeben|vrátit s plnou nádrží
die Kilometerbegrenzung|omezení kilometrů
unbegrenzt|neomezený
der Kratzer|škrábanec
die Kaution|záloha, kauce
das Navi|navigace
die Abgabe|vrácení (auta)`,
tip:'Před odjezdem auto vyfoť ze všech stran. Při vrácení se pak nikdo nebude hádat, jestli škrábanec udělal ty.',
exercises:[
 C('„Selbstbeteiligung“ je:',['spoluúčast','pojištění','kauce']),
 C('Auto vrátíš s plnou nádrží:',['vollgetankt','leer getankt','halb tankt']),
 C('Zdvořile: „Potřeboval bych…“',['Ich bräuchte …','Ich brauchte …','Ich gebraucht …'],'„bräuchte“ je konjunktiv II, „brauchte“ je minulý čas.'),
 I('Gibt es eine ___? (omezení kilometrů)','Kilometerbegrenzung'),
 O('Ich möchte die Kratzer dokumentieren.'),
 M([['Führerschein','řidičský průkaz'],['Kratzer','škrábanec'],['Kaution','kauce'],['unbegrenzt','neomezený']])
]});

S({ level:'B1', id:'zubar', icon:'pulse', title:'U zubaře', summary:'Bolest zubu, vyšetření a domluva dalšího termínu.',
roles:{A:'Zubařka',Z:'Ty'},
dialog:`A|Was führt Sie zu mir?|Co vás ke mně přivádí?
Z|Ich habe seit drei Tagen starke Zahnschmerzen unten links.|Tři dny mě silně bolí zub vlevo dole.
A|Ist es eher ein stechender oder ein pochender Schmerz?|Je to spíš bodavá, nebo pulzující bolest?
Z|Pochend. Und bei kalten Getränken wird es schlimmer.|Pulzující. A u studených nápojů je to horší.
A|Ich schaue mir das mal an. Bitte den Mund weit öffnen.|Podívám se na to. Otevřete prosím široce ústa.
Z|Ist es schlimm?|Je to zlé?
A|Sie haben ein Loch. Wir müssen eine Füllung machen.|Máte kaz. Musíme udělat plombu.
Z|Tut das weh?|Bude to bolet?
A|Keine Sorge, Sie bekommen eine Betäubung.|Nebojte, dostanete umrtvení.
Z|Übernimmt die Krankenkasse die Kosten?|Hradí to pojišťovna?
A|Die normale Füllung ja. Für eine Keramikfüllung zahlen Sie selbst.|Běžnou plombu ano. Keramickou si platíte sám.
Z|Dann die normale, bitte.|Tak tu běžnou, prosím.`,
phrases:`Was führt Sie zu mir?|Co vás ke mně přivádí?
Zahnschmerzen|bolest zubu
stechend / pochend|bodavý / pulzující
das Loch|kaz (díra)
die Füllung|plomba
die Betäubung|umrtvení
den Mund öffnen|otevřít ústa
ziehen|vytrhnout (zub)
das Zahnfleisch|dáseň
die Zahnreinigung|dentální hygiena`,
tip:'Bolest popisuj přesně: wo (kde), seit wann (od kdy), wie (jaká). Lékař tě pak rychleji pochopí.',
exercises:[
 C('Bolí tě zub tři dny:',['Ich habe seit drei Tagen Zahnschmerzen.','Ich habe vor drei Tagen Zahnschmerzen.','Ich habe für drei Tage Zahnschmerzen.']),
 C('„die Betäubung“ je:',['umrtvení','plomba','rentgen']),
 C('Hradí to pojišťovna?',['Übernimmt die Krankenkasse die Kosten?','Bezahlt die Krankenkasse das Kosten?','Nimmt die Krankenkasse über?']),
 I('Wir müssen eine ___ machen. (plomba)','Füllung'),
 O('Bei kalten Getränken wird es schlimmer.'),
 M([['Zahnfleisch','dáseň'],['ziehen','vytrhnout'],['pochend','pulzující'],['Loch','kaz']])
]});

S({ level:'B1', id:'ztrata', icon:'wallet', title:'Ztracená peněženka na policii', summary:'Nahlásit ztrátu, popsat věc a co v ní bylo.',
roles:{P:'Policista',Z:'Ty'},
dialog:`Z|Guten Tag, ich möchte einen Verlust melden. Ich habe meine Geldbörse verloren.|Dobrý den, chci nahlásit ztrátu. Ztratil jsem peněženku.
P|Wann und wo ist das passiert?|Kdy a kde se to stalo?
Z|Heute Vormittag, wahrscheinlich in der Straßenbahn Linie 6.|Dnes dopoledne, pravděpodobně v tramvaji číslo 6.
P|Kann es sein, dass sie gestohlen wurde?|Je možné, že vám ji ukradli?
Z|Das weiß ich nicht genau. Es war sehr voll.|To přesně nevím. Bylo tam hodně plno.
P|Wie sieht die Geldbörse aus?|Jak peněženka vypadá?
Z|Sie ist aus braunem Leder, ziemlich klein.|Je z hnědé kůže, docela malá.
P|Was war drin?|Co v ní bylo?
Z|Mein Personalausweis, zwei Bankkarten und ungefähr 50 Euro.|Občanka, dvě platební karty a asi 50 eur.
P|Haben Sie die Karten schon sperren lassen?|Už jste nechal karty zablokovat?
Z|Ja, sofort. Was muss ich wegen des Ausweises machen?|Ano, hned. Co mám udělat kvůli občance?
P|Wenden Sie sich an Ihre Botschaft. Hier ist die Bestätigung über die Anzeige.|Obraťte se na velvyslanectví. Tady je potvrzení o oznámení.`,
phrases:`einen Verlust melden|nahlásit ztrátu
verlieren – verloren|ztratit
stehlen – gestohlen|ukrást
die Geldbörse|peněženka
Wie sieht … aus?|Jak … vypadá?
aus Leder|z kůže
die Karte sperren lassen|nechat zablokovat kartu
die Anzeige|oznámení, trestní oznámení
das Fundbüro|ztráty a nálezy
die Botschaft|velvyslanectví`,
tip:'Ztracené věci se v Německu často dostanou do „Fundbüro“ (ztráty a nálezy). Zkus tam zavolat i za pár dní.',
exercises:[
 C('Chceš nahlásit ztrátu:',['Ich möchte einen Verlust melden.','Ich möchte einen Verlust machen.','Ich will verloren sagen.']),
 C('Peněženka je z kůže:',['Sie ist aus Leder.','Sie ist von Leder gemacht.','Sie ist mit Leder.']),
 C('„das Fundbüro“ je:',['ztráty a nálezy','policejní stanice','banka']),
 I('Ich habe die Karten ___ lassen. (zablokovat)','sperren'),
 O('Ich habe meine Geldbörse verloren.'),
 M([['stehlen','ukrást'],['verlieren','ztratit'],['Botschaft','velvyslanectví'],['Bestätigung','potvrzení']])
]});

S({ level:'B1', id:'sousede', icon:'home', title:'Hlučný soused', summary:'Zdvořile si postěžovat a najít společné řešení.',
roles:{N:'Soused',Z:'Ty'},
dialog:`Z|Hallo, entschuldigen Sie die Störung. Ich wohne direkt unter Ihnen.|Dobrý den, promiňte, že ruším. Bydlím přímo pod vámi.
N|Ah, hallo! Was gibt's?|Aha, dobrý den! Co se děje?
Z|Gestern war es bis zwei Uhr nachts sehr laut. Ich konnte nicht schlafen.|Včera byl až do dvou do rána velký hluk. Nemohl jsem spát.
N|Oh, das tut mir leid. Wir hatten eine Geburtstagsparty.|Ach, to mě mrzí. Měli jsme narozeninovou oslavu.
Z|Das verstehe ich natürlich. Aber ab 22 Uhr ist eigentlich Nachtruhe.|To samozřejmě chápu. Ale od 22 hodin je vlastně noční klid.
N|Sie haben recht. Das nächste Mal sage ich vorher Bescheid.|Máte pravdu. Příště dám předem vědět.
Z|Das wäre nett. Dann kann ich mich darauf einstellen.|To by bylo milé. Pak se na to můžu připravit.
N|Und wenn es wieder zu laut ist, klingeln Sie einfach.|A kdyby byl zase hluk, klidně zazvoňte.
Z|Mache ich. Danke für Ihr Verständnis!|To udělám. Děkuji za pochopení!
N|Gern. Und nochmals Entschuldigung.|Rádo se stalo. A ještě jednou se omlouvám.`,
phrases:`Entschuldigen Sie die Störung.|Promiňte, že ruším.
Es war sehr laut.|Byl velký hluk.
die Nachtruhe|noční klid
Sie haben recht.|Máte pravdu.
Bescheid sagen|dát vědět
Das wäre nett.|To by bylo milé.
sich auf etwas einstellen|připravit se na něco
Danke für Ihr Verständnis.|Děkuji za pochopení.
die Hausordnung|domovní řád`,
tip:'Noční klid (Nachtruhe) platí v Německu obvykle od 22 do 6 hodin, v neděli a o svátcích celý den (Sonntagsruhe).',
exercises:[
 C('Začneš zdvořile:',['Entschuldigen Sie die Störung.','Entschuldigen Sie die Stören.','Sie stören, Entschuldigung bitte.']),
 C('„Bescheid sagen“ znamená:',['dát vědět','poděkovat','omluvit se']),
 C('Souhlasíš: „Máte pravdu.“',['Sie haben recht.','Sie sind recht.','Sie haben richtig.']),
 I('Ab 22 Uhr ist ___. (noční klid)','Nachtruhe'),
 O('Ich konnte nicht schlafen.'),
 M([['laut','hlučný'],['klingeln','zazvonit'],['Verständnis','pochopení'],['vorher','předem']])
]});

S({ level:'B1', id:'stiznost-jidlo', icon:'utensils', title:'Reklamace jídla v restauraci', summary:'Jídlo je studené nebo špatně. Jak to říct slušně.',
roles:{K:'Číšnice',Z:'Ty'},
dialog:`Z|Entschuldigung! Könnten Sie bitte kurz kommen?|Promiňte! Mohla byste prosím na chvilku přijít?
K|Ja, natürlich. Stimmt etwas nicht?|Ano, samozřejmě. Je něco špatně?
Z|Das Steak ist leider nicht medium, sondern fast durch.|Steak bohužel není medium, ale skoro propečený.
K|Oh, das tut mir leid. Soll ich Ihnen ein neues bringen?|Ach, to mě mrzí. Mám vám přinést nový?
Z|Ja, bitte. Und die Pommes sind auch kalt.|Ano, prosím. A hranolky jsou taky studené.
K|Ich sage sofort in der Küche Bescheid.|Hned dám vědět do kuchyně.
Z|Und ich hatte eigentlich ein Wasser ohne Kohlensäure bestellt.|A objednal jsem si vlastně neperlivou vodu.
K|Ich bringe Ihnen gleich ein stilles Wasser. Das geht natürlich aufs Haus.|Hned vám přinesu neperlivou. Ta je samozřejmě na účet podniku.
Z|Danke, sehr freundlich.|Děkuji, to je velmi milé.
K|Hier ist Ihr neues Steak. Ist es jetzt so, wie Sie es wollten?|Tady je váš nový steak. Je teď takový, jak jste chtěl?
Z|Ja, perfekt. Vielen Dank!|Ano, perfektní. Mnohokrát děkuji!`,
phrases:`Stimmt etwas nicht?|Je něco špatně?
Das Essen ist kalt.|Jídlo je studené.
nicht …, sondern …|ne …, ale …
durch / medium / blutig|propečený / středně / krvavý
Ich hatte … bestellt.|Objednal(a) jsem si …
mit / ohne Kohlensäure|perlivá / neperlivá
stilles Wasser|neperlivá voda
aufs Haus|na účet podniku
Das ist nicht das, was ich bestellt habe.|To není to, co jsem si objednal(a).`,
tip:'„Sondern“ používáš po záporu: nicht medium, sondern durch. „Aber“ by tu bylo špatně.',
exercises:[
 C('Doplň: Das Steak ist nicht medium, ___ durch.',['sondern','aber','oder']),
 C('„aufs Haus“ znamená:',['na účet podniku','domů s sebou','do kuchyně']),
 C('Objednal sis vodu bez bublinek:',['Ich hatte ein Wasser ohne Kohlensäure bestellt.','Ich habe ein Wasser ohne Kohlensäure bestellen.','Ich hatte bestellt Wasser still.']),
 I('Die Pommes sind ___. (studené)','kalt'),
 O('Das ist nicht das, was ich bestellt habe.'),
 M([['blutig','krvavý'],['durch','propečený'],['stilles Wasser','neperlivá voda'],['Küche','kuchyně']])
]});

S({ level:'B1', id:'fitko', icon:'dumbbell', title:'Členství ve fitku', summary:'Ceny, smlouva, výpověď a zkušební trénink.',
roles:{T:'Trenér',Z:'Ty'},
dialog:`Z|Hallo, ich interessiere mich für eine Mitgliedschaft.|Ahoj, zajímám se o členství.
T|Super! Wir haben einen Monatsvertrag und einen Jahresvertrag.|Super! Máme měsíční a roční smlouvu.
Z|Was ist der Unterschied?|Jaký je rozdíl?
T|Der Jahresvertrag kostet 29 Euro im Monat, der Monatsvertrag 39 Euro.|Roční stojí 29 eur měsíčně, měsíční 39 eur.
Z|Und wie ist die Kündigungsfrist?|A jaká je výpovědní lhůta?
T|Beim Monatsvertrag vier Wochen, beim Jahresvertrag drei Monate vor Ende.|U měsíční čtyři týdny, u roční tři měsíce před koncem.
Z|Gibt es eine Anmeldegebühr?|Je tam registrační poplatek?
T|Ja, einmalig 19 Euro. Aber diese Woche entfällt sie.|Ano, jednorázově 19 eur. Ale tento týden odpadá.
Z|Kann ich vorher ein Probetraining machen?|Můžu si předtím udělat zkušební trénink?
T|Klar! Wann passt es dir?|Jasně! Kdy se ti to hodí?
Z|Am Donnerstag nach der Arbeit, so gegen 18 Uhr.|Ve čtvrtek po práci, tak kolem 18. hodiny.
T|Perfekt, ich trage dich ein.|Perfektní, zapíšu tě.`,
phrases:`die Mitgliedschaft|členství
sich interessieren für|zajímat se o
der Vertrag|smlouva
Was ist der Unterschied?|Jaký je rozdíl?
die Kündigungsfrist|výpovědní lhůta
kündigen|vypovědět
die Anmeldegebühr|registrační poplatek
einmalig|jednorázově
das Probetraining|zkušební trénink
Wann passt es dir?|Kdy se ti to hodí?`,
tip:'Smlouvy v Německu se často automaticky prodlužují. Vždy se zeptej na „Kündigungsfrist“ a výpověď pošli písemně.',
exercises:[
 C('Zajímáš se o členství:',['Ich interessiere mich für eine Mitgliedschaft.','Ich interessiere für eine Mitgliedschaft.','Ich bin interessiert an Mitgliedschaft machen.']),
 C('„einmalig“ znamená:',['jednorázově','jedinečně','jednou týdně']),
 C('„Wann passt es dir?“',['Kdy se ti to hodí?','Kdy ti to sedí (oblečení)?','Kdy máš volno v práci?']),
 I('Wie ist die ___? (výpovědní lhůta)','Kündigungsfrist'),
 O('Kann ich vorher ein Probetraining machen?'),
 M([['Vertrag','smlouva'],['kündigen','vypovědět'],['Gebühr','poplatek'],['eintragen','zapsat']])
]});

S({ level:'B2', id:'pojistovna', icon:'clipboard', title:'Pojistná událost', summary:'Nahlásit škodu (vytopený byt) a domluvit postup.',
roles:{V:'Pojišťovna',Z:'Ty'},
dialog:`V|Nordversicherung Schadenservice, mein Name ist Berger. Was kann ich für Sie tun?|Nordversicherung, služba škod, u telefonu Berger. Co pro vás mohu udělat?
Z|Ich möchte einen Wasserschaden melden. Bei mir ist eine Leitung geplatzt.|Chci nahlásit škodu vodou. Praskla mi trubka.
V|Das tut mir leid. Haben Sie Ihre Versicherungsnummer zur Hand?|To mě mrzí. Máte po ruce číslo pojistky?
Z|Ja, HR-4471-23. Der Schaden ist gestern Abend entstanden.|Ano, HR-4471-23. Škoda vznikla včera večer.
V|Welche Gegenstände sind betroffen?|Které věci jsou postižené?
Z|Der Parkettboden im Wohnzimmer und ein Sofa. Außerdem ist die Wand feucht.|Parkety v obýváku a gauč. Navíc je vlhká zeď.
V|Haben Sie bereits Maßnahmen ergriffen, um den Schaden zu begrenzen?|Už jste podnikl kroky k omezení škody?
Z|Ja, ich habe sofort das Wasser abgestellt und einen Installateur gerufen.|Ano, hned jsem zavřel vodu a zavolal instalatéra.
V|Sehr gut. Bitte machen Sie Fotos und bewahren Sie alle Rechnungen auf.|Velmi dobře. Udělejte prosím fotky a schovejte všechny účty.
Z|Wird ein Gutachter vorbeikommen?|Přijde odhadce?
V|Bei dieser Schadenshöhe voraussichtlich ja. Er meldet sich innerhalb von drei Werktagen.|Při této výši škody pravděpodobně ano. Ozve se do tří pracovních dnů.
Z|Gut. Bekomme ich eine schriftliche Bestätigung?|Dobře. Dostanu písemné potvrzení?
V|Selbstverständlich, per E-Mail mit Ihrer Schadennummer.|Samozřejmě, e-mailem s číslem škodní události.`,
phrases:`einen Schaden melden|nahlásit škodu
der Wasserschaden|škoda způsobená vodou
die Versicherungsnummer|číslo pojistky
betroffen sein|být postižen
Maßnahmen ergreifen|podniknout kroky
den Schaden begrenzen|omezit škodu
der Gutachter|odhadce, znalec
die Schadenshöhe|výše škody
aufbewahren|uschovat
voraussichtlich|pravděpodobně, předpokládaně`,
tip:'U pojišťovny vždy chtěj „schriftliche Bestätigung“ a „Schadennummer“. Bez čísla se pak těžko dohledává, kdo co slíbil.',
exercises:[
 C('„Maßnahmen ergreifen“ znamená:',['podniknout kroky','zaplatit škodu','podat žalobu']),
 C('„Gutachter“ je:',['odhadce, znalec','pojišťovací agent','instalatér']),
 C('Doplň: Der Schaden ist gestern ___.',['entstanden','entstehen','entstand']),
 I('Bitte bewahren Sie alle Rechnungen ___. (uschovejte)','auf'),
 O('Ich möchte einen Wasserschaden melden.'),
 M([['voraussichtlich','předpokládaně'],['feucht','vlhký'],['Werktag','pracovní den'],['betroffen','postižený']])
]});

S({ level:'B2', id:'overbooking', icon:'bed', title:'Přeplněný hotel', summary:'Hotel nemá tvůj rezervovaný pokoj. Vyjednej náhradu.',
roles:{R:'Recepční',Z:'Ty'},
dialog:`R|Es tut mir außerordentlich leid, aber wir sind heute leider überbucht.|Velice se omlouvám, ale dnes máme bohužel přeplněno.
Z|Wie bitte? Ich habe vor zwei Monaten gebucht und die Reservierung sogar bestätigt.|Prosím? Rezervoval jsem před dvěma měsíci a rezervaci jsem dokonce potvrdil.
R|Das ist uns bewusst. Wir haben Ihnen ein Zimmer in unserem Partnerhotel organisiert.|Jsme si toho vědomi. Zajistili jsme vám pokoj v našem partnerském hotelu.
Z|Wo befindet sich das Hotel? Ich habe morgen früh einen Termin hier in der Nähe.|Kde se ten hotel nachází? Zítra ráno mám schůzku tady poblíž.
R|Etwa zehn Minuten mit dem Taxi. Die Fahrt übernehmen selbstverständlich wir.|Asi deset minut taxíkem. Jízdu samozřejmě hradíme my.
Z|Und ist das Hotel mindestens gleichwertig?|A je ten hotel minimálně rovnocenný?
R|Es hat sogar vier Sterne. Zusätzlich erstatten wir Ihnen die erste Nacht.|Má dokonce čtyři hvězdičky. Navíc vám vrátíme peníze za první noc.
Z|Das klingt fair. Allerdings erwarte ich, dass ich morgen wieder hier einchecken kann.|To zní férově. Očekávám ovšem, že se zítra budu moct ubytovat zase tady.
R|Das garantiere ich Ihnen. Ich gebe Ihnen das auch schriftlich.|To vám garantuji. Dám vám to i písemně.
Z|Gut, unter diesen Umständen bin ich einverstanden.|Dobře, za těchto okolností souhlasím.`,
phrases:`überbucht|přeplněný (víc rezervací než pokojů)
Das ist uns bewusst.|Jsme si toho vědomi.
sich befinden|nacházet se
gleichwertig|rovnocenný
erstatten|vrátit (peníze)
die Entschädigung|odškodnění
Ich erwarte, dass …|Očekávám, že …
unter diesen Umständen|za těchto okolností
einverstanden sein|souhlasit
schriftlich|písemně`,
tip:'Při vyjednávání pomáhá věta „Ich erwarte, dass…“ (očekávám, že…). Je důrazná, ale stále zdvořilá.',
exercises:[
 C('„überbucht“ znamená:',['přeplněný rezervacemi','zrušený','rezervovaný předem']),
 C('Chceš, aby ti vrátili peníze:',['Ich möchte, dass Sie mir den Betrag erstatten.','Ich möchte, dass Sie mir den Betrag erstatten haben.','Ich möchte Sie erstatten mir Geld.']),
 C('„gleichwertig“ znamená:',['rovnocenný','levnější','stejně daleko']),
 I('Unter diesen ___ bin ich einverstanden. (okolností)','Umständen'),
 O('Ich erwarte eine schriftliche Bestätigung.'),
 M([['Entschädigung','odškodnění'],['sich befinden','nacházet se'],['einverstanden','souhlasící'],['außerordentlich','mimořádně']])
]});

S({ level:'B2', id:'rodicovska', icon:'cap', title:'Třídní schůzka', summary:'Rozhovor s učitelkou o prospěchu a chování dítěte.',
roles:{L:'Učitelka',Z:'Ty'},
dialog:`L|Schön, dass Sie Zeit gefunden haben. Ich möchte mit Ihnen über Jakubs Leistungen sprechen.|Jsem ráda, že jste si našel čas. Chtěla bych s vámi mluvit o Jakubových výsledcích.
Z|Gern. Gibt es Probleme?|Rád. Jsou nějaké problémy?
L|In Mathematik hat er sich deutlich verbessert. In Deutsch fällt ihm das Schreiben allerdings noch schwer.|V matematice se výrazně zlepšil. V němčině mu ale psaní ještě dělá potíže.
Z|Das habe ich mir gedacht. Zu Hause sprechen wir überwiegend Tschechisch.|To jsem si myslel. Doma mluvíme převážně česky.
L|Das ist völlig verständlich. Ich würde Ihnen eine Lese-Förderung am Nachmittag empfehlen.|To je naprosto pochopitelné. Doporučila bych vám odpolední podporu čtení.
Z|Wäre das kostenpflichtig?|Bylo by to zpoplatněné?
L|Nein, das bietet die Schule kostenlos an. Außerdem könnte er mehr deutsche Bücher lesen.|Ne, škola to nabízí zdarma. Kromě toho by mohl číst víc německých knih.
Z|Wie verhält er sich im Unterricht?|Jak se chová v hodinách?
L|Er ist aufmerksam und hilfsbereit, manchmal aber etwas unruhig.|Je pozorný a ochotný pomoct, někdy ale trochu neklidný.
Z|Ich werde mit ihm darüber reden. Sollen wir in zwei Monaten noch einmal sprechen?|Promluvím si s ním o tom. Promluvíme si znovu za dva měsíce?
L|Sehr gern. So können wir die Fortschritte gemeinsam beobachten.|Velmi ráda. Tak můžeme společně sledovat pokroky.`,
phrases:`die Leistungen|výsledky, výkony
sich verbessern|zlepšit se
Es fällt ihm schwer.|Dělá mu to potíže.
überwiegend|převážně
die Förderung|podpora, doučování
kostenpflichtig / kostenlos|zpoplatněný / zdarma
sich verhalten|chovat se
aufmerksam|pozorný
unruhig|neklidný
die Fortschritte beobachten|sledovat pokroky`,
tip:'„Es fällt mir schwer“ (dělá mi to potíže) a „Es fällt mir leicht“ (jde mi to snadno) jsou velmi užitečná spojení. Osoba je v dativu.',
exercises:[
 C('Psaní mu dělá potíže:',['Das Schreiben fällt ihm schwer.','Das Schreiben fällt er schwer.','Er fällt das Schreiben schwer.']),
 C('„kostenpflichtig“ znamená:',['zpoplatněný','bezplatný','povinný']),
 C('„Wie verhält er sich?“',['Jak se chová?','Jak se má?','Jak to zvládá?']),
 I('In Mathematik hat er sich deutlich ___. (zlepšil)','verbessert'),
 O('Zu Hause sprechen wir überwiegend Tschechisch.'),
 M([['aufmerksam','pozorný'],['unruhig','neklidný'],['überwiegend','převážně'],['Fortschritt','pokrok']])
]});

S({ level:'B2', id:'plat', icon:'briefcase', title:'Vyjednávání o platu', summary:'Argumentovat úspěchy a dohodnout zvýšení platu.',
roles:{C:'Vedoucí',Z:'Ty'},
dialog:`Z|Danke, dass Sie sich Zeit nehmen. Ich würde gern über mein Gehalt sprechen.|Děkuji, že si najdete čas. Rád bych mluvil o svém platu.
C|Natürlich. Worum geht es konkret?|Samozřejmě. O co konkrétně jde?
Z|Ich bin jetzt seit zwei Jahren im Unternehmen und habe zusätzliche Verantwortung übernommen.|Jsem ve firmě už dva roky a převzal jsem další odpovědnost.
C|Das stimmt, Sie leiten inzwischen das Projekt mit dem Kunden aus Wien.|To je pravda, mezitím vedete projekt s klientem z Vídně.
Z|Genau. Durch das Projekt konnten wir den Umsatz um 15 Prozent steigern.|Přesně. Díky projektu jsme mohli zvýšit obrat o 15 procent.
C|Was stellen Sie sich vor?|Jakou máte představu?
Z|Angesichts meiner Leistungen halte ich eine Erhöhung um zehn Prozent für angemessen.|Vzhledem k mým výkonům považuji zvýšení o deset procent za přiměřené.
C|Zehn Prozent sind im Moment schwierig. Ich könnte Ihnen sechs Prozent anbieten.|Deset procent je teď obtížné. Mohl bych vám nabídnout šest procent.
Z|Wäre es möglich, sechs Prozent jetzt und eine weitere Anpassung in einem halben Jahr zu vereinbaren?|Bylo by možné dohodnout šest procent teď a další úpravu za půl roku?
C|Das lässt sich einrichten, wenn das Projekt weiter so gut läuft.|To se dá zařídit, pokud projekt půjde dál tak dobře.
Z|Einverstanden. Könnten wir das bitte schriftlich festhalten?|Souhlasím. Mohli bychom to prosím písemně zaznamenat?`,
phrases:`über das Gehalt sprechen|mluvit o platu
Verantwortung übernehmen|převzít odpovědnost
den Umsatz steigern|zvýšit obrat
Was stellen Sie sich vor?|Jakou máte představu?
angesichts + Gen.|vzhledem k
etwas für angemessen halten|považovat něco za přiměřené
die Gehaltserhöhung|zvýšení platu
die Anpassung|úprava
Das lässt sich einrichten.|To se dá zařídit.
schriftlich festhalten|písemně zaznamenat`,
tip:'Na vyjednávání si připrav konkrétní čísla a úspěchy. Věta „Angesichts meiner Leistungen…“ zní profesionálně a sebevědomě.',
exercises:[
 C('„angesichts“ se pojí s pádem:',['genitiv','dativ','akuzativ']),
 C('„Was stellen Sie sich vor?“',['Jakou máte představu?','Jak se představíte?','Co jste si objednal?']),
 C('Považuji to za přiměřené:',['Ich halte das für angemessen.','Ich halte das als angemessen.','Ich finde das für angemessen.']),
 I('Wir konnten den Umsatz um 15 Prozent ___. (zvýšit)','steigern'),
 O('Ich würde gern über mein Gehalt sprechen.'),
 M([['Umsatz','obrat'],['Anpassung','úprava'],['vereinbaren','dohodnout'],['zusätzlich','dodatečný']])
]});

S({ level:'B2', id:'pronajimatel', icon:'key', title:'Závada v nájemním bytě', summary:'Požádat pronajímatele o opravu plísně a snížení nájmu.',
roles:{V:'Pronajímatel',Z:'Ty'},
dialog:`Z|Guten Tag, Herr Krüger. Ich melde mich wegen des Schimmels im Schlafzimmer.|Dobrý den, pane Krügere. Ozývám se kvůli plísni v ložnici.
V|Schimmel? Lüften Sie denn regelmäßig?|Plíseň? Větráte pravidelně?
Z|Ja, mehrmals täglich. Der Gutachter meint, die Ursache ist eine undichte Außenwand.|Ano, několikrát denně. Znalec tvrdí, že příčinou je netěsná obvodová zeď.
V|Hm. Das müsste ich mir erst selbst ansehen.|Hm. To bych se musel nejdřív sám podívat.
Z|Gern. Ich möchte Sie allerdings bitten, den Mangel bis Ende des Monats zu beheben.|Rád. Chtěl bych vás ovšem požádat, abyste závadu odstranil do konce měsíce.
V|Das hängt davon ab, wann ein Handwerker Zeit hat.|To záleží na tom, kdy bude mít řemeslník čas.
Z|Das verstehe ich. Solange das Zimmer nicht nutzbar ist, halte ich eine Mietminderung für gerechtfertigt.|To chápu. Dokud nejde pokoj používat, považuji snížení nájmu za oprávněné.
V|Darüber können wir reden, wenn ich mir den Schaden angesehen habe.|O tom můžeme mluvit, až si škodu prohlédnu.
Z|Einverstanden. Passt Ihnen Donnerstag um 17 Uhr?|Souhlasím. Hodí se vám čtvrtek v 17 hodin?
V|Ja, das passt. Ich bringe gleich jemanden mit.|Ano, to se hodí. Rovnou s sebou někoho vezmu.
Z|Sehr gut. Ich schicke Ihnen die Fotos und das Gutachten vorab per E-Mail.|Výborně. Fotky a posudek vám pošlu předem e-mailem.`,
phrases:`sich melden wegen + Gen.|ozvat se kvůli
der Schimmel|plíseň
lüften|větrat
die Ursache|příčina
undicht|netěsný
den Mangel beheben|odstranit závadu
Das hängt davon ab, …|To záleží na tom, …
die Mietminderung|snížení nájmu
gerechtfertigt|oprávněný
das Gutachten|posudek`,
tip:'V Německu má nájemník při vážné závadě právo na „Mietminderung“. Závadu ale vždy oznam písemně a se lhůtou.',
exercises:[
 C('„den Mangel beheben“ znamená:',['odstranit závadu','nahlásit závadu','zaplatit závadu']),
 C('Doplň: Ich melde mich ___ des Schimmels.',['wegen','trotz','während']),
 C('„Das hängt davon ab“',['To záleží na tom','To visí na zdi','To je nezávislé']),
 I('Ich halte eine ___ für gerechtfertigt. (snížení nájmu)','Mietminderung'),
 O('Lüften Sie regelmäßig?'),
 M([['Schimmel','plíseň'],['Ursache','příčina'],['undicht','netěsný'],['Handwerker','řemeslník']])
]});

;
/* js/data/situace-4.js */
/* Další situace ze života – A1 a A2 */
S({ level:'A1', id:'zmrzlina', icon:'smile', title:'U stánku se zmrzlinou', summary:'Vybrat příchuť, kornout nebo kelímek a zaplatit.',
roles:{V:'Prodavač',Z:'Ty'},
dialog:`V|Hallo! Was darf es sein?|Ahoj! Co to bude?
Z|Hallo! Welche Sorten haben Sie?|Ahoj! Jaké máte příchutě?
V|Schokolade, Vanille, Erdbeere, Zitrone und Pistazie.|Čokoládu, vanilku, jahodu, citron a pistácii.
Z|Ich nehme zwei Kugeln: Schokolade und Erdbeere.|Vezmu si dva kopečky: čokoládu a jahodu.
V|Im Becher oder in der Waffel?|Do kelímku, nebo do kornoutu?
Z|In der Waffel, bitte.|Do kornoutu, prosím.
V|Mit Sahne?|Se šlehačkou?
Z|Nein, danke. Was kostet das?|Ne, děkuju. Kolik to stojí?
V|Eine Kugel kostet 1,80 Euro. Das macht 3,60 Euro.|Jeden kopeček stojí 1,80 eura. To dělá 3,60 eura.
Z|Hier, bitte. Stimmt so.|Tady, prosím. To je dobré.`,
phrases:`Was darf es sein?|Co to bude?
Welche Sorten haben Sie?|Jaké máte příchutě?
die Kugel|kopeček
der Becher|kelímek
die Waffel|kornout
mit Sahne|se šlehačkou
Was kostet das?|Kolik to stojí?
Stimmt so.|To je dobré (bez vrácení).`,
tip:'V Německu a Rakousku se zmrzlina platí za kopeček (Kugel). Spropitné na stánku nikdo nečeká, ale zaokrouhlit nahoru je zdvořilé.',
exercises:[
 C('„kornout“ německy:',['die Waffel','der Becher','die Kugel']),
 C('Zmrzlina se šlehačkou:',['mit Sahne','ohne Sahne','von Sahne']),
 C('Prodavač se ptá:',['Was darf es sein?','Was bist du?','Wie heißt es?']),
 I('Ich nehme zwei ___. (kopečky)','Kugeln'),
 O('Ich nehme eine Kugel Vanille im Becher.'),
 M([['Erdbeere','jahoda'],['Zitrone','citron'],['Schokolade','čokoláda'],['Sahne','šlehačka']])
]});

S({ level:'A1', id:'kamarad-telefon', icon:'phone', title:'Zavolat kamarádovi', summary:'Domluvit se, co budeme dělat o víkendu.',
roles:{L:'Lukas',Z:'Ty'},
dialog:`L|Hallo?|Haló?
Z|Hallo Lukas, hier ist Petra. Wie geht's?|Ahoj Lukasi, tady Petra. Jak se máš?
L|Gut, danke! Und dir?|Dobře, díky! A ty?
Z|Auch gut. Hast du am Samstag Zeit?|Taky dobře. Máš v sobotu čas?
L|Am Vormittag nicht, aber am Nachmittag schon.|Dopoledne ne, ale odpoledne ano.
Z|Wollen wir ins Schwimmbad gehen?|Nechceš jít na koupaliště?
L|Gute Idee! Um wie viel Uhr?|Dobrý nápad! V kolik?
Z|Um drei? Wir treffen uns vor dem Eingang.|Ve tři? Sejdeme se před vchodem.
L|Super. Bringst du auch Anna mit?|Super. Vezmeš s sebou i Annu?
Z|Ja, ich frage sie. Bis Samstag!|Jo, zeptám se jí. Tak v sobotu!
L|Bis dann, tschüss!|Zatím, ahoj!`,
phrases:`Hier ist …|Tady je … (u telefonu)
Hast du am … Zeit?|Máš v … čas?
Wollen wir … gehen?|Nechceš jít …?
Gute Idee!|Dobrý nápad!
Um wie viel Uhr?|V kolik hodin?
Wir treffen uns …|Sejdeme se …
vor dem Eingang|před vchodem
Bis Samstag!|Tak v sobotu!`,
tip:'Když voláš, představ se slovy „Hier ist …“. Němci to dělají i v osobních hovorech, není to jen formalita.',
exercises:[
 C('Jak se představíš do telefonu?',['Hier ist Petra.','Ich bin hier Petra.','Das ist hier Petra.']),
 C('„Máš v sobotu čas?“',['Hast du am Samstag Zeit?','Hast du im Samstag Zeit?','Bist du Samstag Zeit?']),
 C('„Sejdeme se“:',['Wir treffen uns.','Wir treffen.','Uns treffen wir.']),
 I('Um wie viel ___? – Um drei.','Uhr'),
 O('Wollen wir am Sonntag ins Kino gehen?'),
 M([['Vormittag','dopoledne'],['Nachmittag','odpoledne'],['Eingang','vchod'],['Schwimmbad','koupaliště']])
]});

S({ level:'A1', id:'drogerie', icon:'bag', title:'V drogerii', summary:'Najít šampon, zubní pastu a zeptat se, kde co je.',
roles:{V:'Prodavačka',Z:'Ty'},
dialog:`Z|Entschuldigung, wo finde ich Shampoo?|Promiňte, kde najdu šampon?
V|Im zweiten Gang rechts, neben dem Duschgel.|Ve druhé uličce vpravo, vedle sprchového gelu.
Z|Danke. Und Zahnpasta?|Děkuju. A zubní pastu?
V|Zahnpasta und Zahnbürsten sind ganz hinten.|Zubní pasty a kartáčky jsou úplně vzadu.
Z|Haben Sie auch Sonnencreme?|Máte i opalovací krém?
V|Ja, aber nur im Sommer. Jetzt leider nicht.|Ano, ale jen v létě. Teď bohužel ne.
Z|Schade. Gibt es diese Creme auch in klein?|Škoda. Je tenhle krém i v malém balení?
V|Ja, die Reisegröße ist dort oben.|Ano, cestovní velikost je tamhle nahoře.
Z|Perfekt, danke schön!|Perfektní, děkuju moc!`,
phrases:`Wo finde ich …?|Kde najdu …?
das Shampoo|šampon
die Zahnpasta|zubní pasta
die Zahnbürste|zubní kartáček
das Duschgel|sprchový gel
die Sonnencreme|opalovací krém
im zweiten Gang|ve druhé uličce
ganz hinten / dort oben|úplně vzadu / tamhle nahoře`,
tip:'Typické německé drogerie jsou dm, Rossmann a Müller. Mají i jídlo, drobnosti pro domácnost a vlastní levnější značky.',
exercises:[
 C('„Kde najdu…?“',['Wo finde ich …?','Wo ist ich …?','Wohin finde ich …?']),
 C('„úplně vzadu“',['ganz hinten','ganz oben','ganz vorne']),
 C('Shampoo je:',['šampon','mýdlo','krém']),
 I('Ich brauche eine neue ___. (zubní kartáček)','Zahnbürste'),
 O('Wo finde ich hier Sonnencreme?'),
 M([['Zahnpasta','zubní pasta'],['Duschgel','sprchový gel'],['Seife','mýdlo'],['Creme','krém']])
]});

S({ level:'A1', id:'hotel-prijezd', icon:'bed', title:'Příjezd do hotelu', summary:'Ohlásit rezervaci, dostat klíč a zeptat se na snídani.',
roles:{R:'Recepce',Z:'Ty'},
dialog:`R|Guten Abend! Willkommen im Hotel Linde.|Dobrý večer! Vítejte v hotelu Linde.
Z|Guten Abend! Ich habe ein Zimmer reserviert. Mein Name ist Svoboda.|Dobrý večer! Mám rezervovaný pokoj. Jmenuji se Svoboda.
R|Einen Moment … Ja, ein Einzelzimmer für zwei Nächte.|Moment… Ano, jednolůžkový pokoj na dvě noci.
Z|Richtig.|Správně.
R|Ihren Ausweis, bitte. … Danke. Sie haben Zimmer 214 im zweiten Stock.|Váš průkaz, prosím. … Děkuju. Máte pokoj 214 ve druhém patře.
Z|Gibt es einen Aufzug?|Je tu výtah?
R|Ja, dort links. Hier ist Ihr Schlüssel.|Ano, tamhle vlevo. Tady je váš klíč.
Z|Wann gibt es Frühstück?|Kdy je snídaně?
R|Von 7 bis 10 Uhr im Restaurant im Erdgeschoss.|Od 7 do 10 v restauraci v přízemí.
Z|Und wie ist das WLAN-Passwort?|A jaké je heslo na wifi?
R|Es steht auf der Karte. Schönen Aufenthalt!|Je na kartičce. Příjemný pobyt!`,
phrases:`Ich habe ein Zimmer reserviert.|Mám rezervovaný pokoj.
das Einzelzimmer / Doppelzimmer|jednolůžkový / dvoulůžkový pokoj
für zwei Nächte|na dvě noci
Ihren Ausweis, bitte.|Váš průkaz, prosím.
der Aufzug|výtah
der Schlüssel|klíč
Wann gibt es Frühstück?|Kdy je snídaně?
Schönen Aufenthalt!|Příjemný pobyt!`,
tip:'Patra se v němčině počítají od přízemí (Erdgeschoss). „Im ersten Stock“ je tedy první patro nad přízemím, stejně jako u nás.',
exercises:[
 C('„jednolůžkový pokoj“',['das Einzelzimmer','das Doppelzimmer','das Eingangszimmer']),
 C('„přízemí“',['das Erdgeschoss','der erste Stock','der Keller']),
 C('„výtah“',['der Aufzug','die Treppe','der Flur']),
 I('Ich habe ein Zimmer ___. (rezervoval)','reserviert'),
 O('Wann gibt es hier Frühstück?'),
 M([['Schlüssel','klíč'],['Nacht','noc'],['Ausweis','průkaz'],['Stock','patro']])
]});

S({ level:'A1', id:'nemocny-kamarad', icon:'pulse', title:'Omluvit se, že jsem nemocný', summary:'Napsat zprávu učiteli nebo kamarádovi, že nepřijdu.',
roles:{U:'Učitelka',Z:'Ty'},
dialog:`Z|Guten Morgen, Frau Weber. Hier ist Tomáš Dvořák.|Dobré ráno, paní Weberová. Tady Tomáš Dvořák.
U|Guten Morgen, Tomáš! Was ist los?|Dobré ráno, Tomáši! Co se děje?
Z|Ich bin krank. Ich kann heute nicht zum Kurs kommen.|Jsem nemocný. Dnes nemůžu přijít na kurz.
U|Oh, das tut mir leid. Was hast du?|Ach, to je mi líto. Co ti je?
Z|Ich habe Fieber und Kopfschmerzen.|Mám horečku a bolí mě hlava.
U|Warst du schon beim Arzt?|Byl jsi už u lékaře?
Z|Nein, ich gehe heute Nachmittag.|Ne, jdu dnes odpoledne.
U|Gut. Die Hausaufgaben schicke ich dir per E-Mail.|Dobře. Úkoly ti pošlu e-mailem.
Z|Danke schön! Bis nächste Woche.|Děkuju moc! Na shledanou příští týden.
U|Gute Besserung!|Brzké uzdravení!`,
phrases:`Ich bin krank.|Jsem nemocný/á.
Ich kann heute nicht kommen.|Dnes nemůžu přijít.
Was ist los?|Co se děje?
Was hast du?|Co ti je?
Ich habe Fieber.|Mám horečku.
Ich habe Kopfschmerzen.|Bolí mě hlava.
beim Arzt|u lékaře
Gute Besserung!|Brzké uzdravení!`,
tip:'Bolesti se v němčině tvoří složeninou se -schmerzen: Kopfschmerzen, Bauchschmerzen, Zahnschmerzen, Halsschmerzen.',
exercises:[
 C('„Jsem nemocný.“',['Ich bin krank.','Ich habe krank.','Ich bin Krankheit.']),
 C('„Bolí mě zuby.“',['Ich habe Zahnschmerzen.','Ich bin Zahnschmerzen.','Mein Zahn hat Schmerzen.']),
 C('Co popřeješ nemocnému?',['Gute Besserung!','Guten Appetit!','Gute Reise!']),
 I('Ich habe ___. (horečka)','Fieber'),
 O('Ich kann heute leider nicht kommen.'),
 M([['Arzt','lékař'],['krank','nemocný'],['Hausaufgabe','úkol'],['heute','dnes']])
]});

S({ level:'A2', id:'pujcovna-kol', icon:'car', title:'V půjčovně kol', summary:'Půjčit si kolo na den, helmu a zámek.',
roles:{M:'Půjčovna',Z:'Ty'},
dialog:`Z|Hallo! Ich möchte ein Fahrrad für einen Tag mieten.|Dobrý den! Chtěl bych si půjčit kolo na den.
M|Gern. Ein normales Rad oder ein E-Bike?|Rádi. Normální kolo, nebo elektrokolo?
Z|Was kostet ein E-Bike?|Kolik stojí elektrokolo?
M|35 Euro pro Tag, ein normales Rad 15 Euro.|35 eur na den, normální kolo 15 eur.
Z|Dann nehme ich ein normales Rad. Ist ein Helm dabei?|Tak si vezmu normální kolo. Je v ceně helma?
M|Ja, Helm und Schloss sind inklusive. Wie groß sind Sie?|Ano, helma a zámek jsou v ceně. Jak jste vysoký?
Z|Ein Meter achtzig.|Metr osmdesát.
M|Dann passt dieses Rad. Ich brauche noch Ihren Ausweis als Pfand.|Tak vám sedne tohle kolo. Ještě potřebuju váš průkaz jako zálohu.
Z|Bis wann muss ich das Rad zurückbringen?|Do kdy musím kolo vrátit?
M|Bis 19 Uhr. Wir haben auch eine Karte mit schönen Radwegen.|Do 19 hodin. Máme i mapu s pěknými cyklostezkami.
Z|Super, die nehme ich gern mit.|Super, tu si rád vezmu.`,
phrases:`ein Fahrrad mieten|půjčit si kolo
das E-Bike|elektrokolo
der Helm|helma
das Schloss|zámek
inklusive|v ceně
als Pfand|jako záloha
zurückbringen|vrátit (přinést zpět)
der Radweg|cyklostezka`,
tip:'Rakousko i Německo mají spoustu značených cyklostezek, třeba kolem Dunaje (Donauradweg) z Pasova do Vídně.',
exercises:[
 C('„helma“',['der Helm','das Schloss','der Hut']),
 C('„v ceně“',['inklusive','exklusive','gratis']),
 C('„Do kdy musím kolo vrátit?“',['Bis wann muss ich das Rad zurückbringen?','Wann bis muss ich das Rad bringen zurück?','Bis wann ich muss das Rad zurückbringen?']),
 I('Ich möchte ein Fahrrad ___. (půjčit si)','mieten'),
 O('Helm und Schloss sind im Preis inklusive.'),
 M([['Radweg','cyklostezka'],['Pfand','záloha'],['Karte','mapa'],['Tag','den']])
]});

S({ level:'A2', id:'muzeum', icon:'landmark', title:'V muzeu', summary:'Koupit vstupenky, studentská sleva a audioprůvodce.',
roles:{K:'Pokladna',Z:'Ty'},
dialog:`Z|Guten Tag! Zwei Eintrittskarten, bitte.|Dobrý den! Dvě vstupenky, prosím.
K|Gern. Sind Sie Studenten? Dann gibt es eine Ermäßigung.|Rádi. Jste studenti? Pak je sleva.
Z|Ja, hier sind unsere Studentenausweise.|Ano, tady jsou naše studentské průkazy.
K|Dann kostet es zusammen 14 Euro.|Pak to stojí dohromady 14 eur.
Z|Gibt es einen Audioguide auf Tschechisch?|Máte audioprůvodce v češtině?
K|Leider nicht. Auf Deutsch oder Englisch. Er kostet 3 Euro.|Bohužel ne. V němčině nebo angličtině. Stojí 3 eura.
Z|Dann einen auf Deutsch, bitte. Das ist gutes Training!|Tak jednoho v němčině, prosím. To je dobrý trénink!
K|Hier, bitte. Die Garderobe ist unten. Rucksäcke darf man nicht mitnehmen.|Tady, prosím. Šatna je dole. Batohy se nesmí brát dovnitř.
Z|Darf man fotografieren?|Smí se fotit?
K|Ja, aber ohne Blitz.|Ano, ale bez blesku.
Z|Wie lange ist das Museum heute geöffnet?|Jak dlouho je dnes muzeum otevřené?
K|Bis 18 Uhr. Viel Spaß!|Do 18 hodin. Hezkou zábavu!`,
phrases:`die Eintrittskarte|vstupenka
die Ermäßigung|sleva
der Studentenausweis|studentský průkaz
der Audioguide|audioprůvodce
die Garderobe|šatna
Darf man fotografieren?|Smí se fotit?
ohne Blitz|bez blesku
geöffnet / geschlossen|otevřeno / zavřeno`,
tip:'Mnoho muzeí v Německu a Rakousku má jeden den v měsíci vstup zdarma nebo levnější večery. Studenti a děti platí skoro všude méně.',
exercises:[
 C('„sleva“',['die Ermäßigung','die Erhöhung','die Erlaubnis']),
 C('„šatna“',['die Garderobe','die Kasse','der Ausgang']),
 C('„Smí se fotit?“',['Darf man fotografieren?','Kann man fotografiert?','Muss man fotografieren?']),
 I('Zwei ___, bitte. (vstupenky)','Eintrittskarten'),
 O('Wie lange ist das Museum heute geöffnet?'),
 M([['Blitz','blesk'],['Ausstellung','výstava'],['Eingang','vchod'],['Ausgang','východ']])
]});

S({ level:'A2', id:'objednavka-telefon', icon:'phone', title:'Objednat jídlo po telefonu', summary:'Pizza domů: adresa, čas doručení a placení.',
roles:{P:'Pizzerie',Z:'Ty'},
dialog:`P|Pizzeria Napoli, guten Abend!|Pizzerie Napoli, dobrý večer!
Z|Guten Abend! Ich möchte etwas bestellen, bitte.|Dobrý večer! Chtěl bych si něco objednat.
P|Gern. Was möchten Sie?|Rádi. Co si přejete?
Z|Eine große Pizza Margherita und eine kleine Pizza mit Schinken und Pilzen.|Jednu velkou pizzu Margheritu a jednu malou se šunkou a houbami.
P|Möchten Sie etwas trinken?|Dáte si něco k pití?
Z|Ja, eine Flasche Cola, bitte.|Ano, jednu láhev coly, prosím.
P|Wie ist Ihre Adresse?|Jaká je vaše adresa?
Z|Gartenstraße 12, bei Novák. Dritter Stock.|Gartenstraße 12, u Nováků. Třetí patro.
P|Und Ihre Telefonnummer?|A vaše telefonní číslo?
Z|0176 2345678. Wie lange dauert es?|0176 2345678. Jak dlouho to bude trvat?
P|Ungefähr 40 Minuten. Zahlen Sie bar oder mit Karte?|Asi 40 minut. Platíte hotově, nebo kartou?
Z|Mit Karte, wenn das geht.|Kartou, jestli to jde.
P|Kein Problem, der Fahrer hat ein Kartenlesegerät.|Žádný problém, řidič má čtečku karet.`,
phrases:`Ich möchte etwas bestellen.|Chci si něco objednat.
Möchten Sie etwas trinken?|Dáte si něco k pití?
Wie ist Ihre Adresse?|Jaká je vaše adresa?
bei Novák|u Nováků (na zvonku)
Wie lange dauert es?|Jak dlouho to bude trvat?
ungefähr|přibližně
bar oder mit Karte|hotově, nebo kartou
die Lieferung|doručení`,
tip:'Na německých zvoncích jsou jména, ne čísla bytů. Proto se v adrese říká „bei Novák“, aby kurýr věděl, kde zazvonit.',
exercises:[
 C('„Jak dlouho to bude trvat?“',['Wie lange dauert es?','Wie viel dauert es?','Wann lange dauert es?']),
 C('„přibližně“',['ungefähr','genau','sofort']),
 C('Proč říkáš „bei Novák“?',['Kvůli jménu na zvonku','Je to číslo bytu','Je to název ulice']),
 I('Ich möchte etwas ___. (objednat)','bestellen'),
 O('Zahlen Sie bar oder mit Karte?'),
 M([['Pilz','houba'],['Schinken','šunka'],['Flasche','láhev'],['Fahrer','řidič']])
]});

S({ level:'A2', id:'prohlidka-mesta', icon:'pin', title:'Na prohlídce města', summary:'Ptát se průvodce na historii a pamětihodnosti.',
roles:{F:'Průvodkyně',Z:'Ty'},
dialog:`F|Herzlich willkommen zur Stadtführung durch Salzburg!|Srdečně vítejte na prohlídce Salcburku!
Z|Wie lange dauert die Führung?|Jak dlouho prohlídka trvá?
F|Ungefähr zwei Stunden. Wir beginnen hier am Mozartplatz.|Asi dvě hodiny. Začínáme tady na Mozartově náměstí.
Z|Hat Mozart hier gewohnt?|Bydlel tady Mozart?
F|Er wurde in der Getreidegasse geboren. Sein Geburtshaus besuchen wir später.|Narodil se v ulici Getreidegasse. Jeho rodný dům navštívíme později.
Z|Und was ist das große Gebäude dort oben?|A co je ta velká budova tamhle nahoře?
F|Das ist die Festung Hohensalzburg. Sie ist über 900 Jahre alt.|To je pevnost Hohensalzburg. Je jí přes 900 let.
Z|Kann man da hinaufgehen?|Dá se tam jít nahoru?
F|Ja, zu Fuß oder mit der Standseilbahn. Die Aussicht ist fantastisch.|Ano, pěšky nebo pozemní lanovkou. Výhled je fantastický.
Z|Haben wir auch eine Pause?|Budeme mít i přestávku?
F|Ja, nach einer Stunde machen wir eine Kaffeepause im Café Tomaselli.|Ano, po hodině uděláme kávovou přestávku v kavárně Tomaselli.`,
phrases:`die Stadtführung|prohlídka města
Wie lange dauert die Führung?|Jak dlouho trvá prohlídka?
geboren werden|narodit se
das Geburtshaus|rodný dům
die Festung|pevnost
hinaufgehen|jít nahoru
die Aussicht|výhled
eine Pause machen|udělat přestávku`,
tip:'Salcburk je rodiště Mozarta a známé je i díky filmu Za zvuky hudby. Café Tomaselli je jedna z nejstarších kaváren v Rakousku.',
exercises:[
 C('„narodil se“',['Er wurde geboren.','Er ist geboren worden.','Er hat geboren.']),
 C('„výhled“',['die Aussicht','die Ansicht','die Absicht']),
 C('„pevnost“',['die Festung','das Fest','die Feste']),
 I('Wie lange ___ die Führung? (trvá)','dauert'),
 O('Kann man da zu Fuß hinaufgehen?'),
 M([['Gebäude','budova'],['Platz','náměstí'],['Gasse','ulička'],['Pause','přestávka']])
]});

S({ level:'A2', id:'ztraty-nalezy', icon:'bag', title:'Ztracené věci ve vlaku', summary:'Nahlásit, že jsem nechal tašku ve vlaku.',
roles:{B:'Úřednice',Z:'Ty'},
dialog:`Z|Guten Tag! Ich habe meine Tasche im Zug vergessen.|Dobrý den! Zapomněl jsem tašku ve vlaku.
B|Oh je. In welchem Zug waren Sie?|Ach jo. Ve kterém vlaku jste byl?
Z|Im ICE aus München. Er ist um 14:10 Uhr hier angekommen.|V ICE z Mnichova. Přijel sem ve 14:10.
B|Wie sieht die Tasche aus?|Jak ta taška vypadá?
Z|Sie ist blau, aus Stoff, mit einem kleinen Schlüsselanhänger.|Je modrá, látková, s malou klíčenkou.
B|Was war in der Tasche?|Co v tašce bylo?
Z|Ein Laptop, ein Buch und meine Brille.|Notebook, kniha a moje brýle.
B|Wo saßen Sie ungefähr?|Kde jste zhruba seděl?
Z|In Wagen 7, am Fenster.|Ve voze 7, u okna.
B|Ich gebe die Meldung ein. Bitte füllen Sie dieses Formular aus. Wir rufen Sie an, wenn wir die Tasche finden.|Zadám hlášení. Vyplňte prosím tento formulář. Zavoláme vám, když tašku najdeme.
Z|Vielen Dank für Ihre Hilfe!|Moc děkuju za pomoc!`,
phrases:`Ich habe … vergessen.|Zapomněl(a) jsem …
das Fundbüro|ztráty a nálezy
Wie sieht … aus?|Jak … vypadá?
aus Stoff / aus Leder|látkový / kožený
der Schlüsselanhänger|klíčenka
der Wagen|vůz (vlaku)
ein Formular ausfüllen|vyplnit formulář
die Meldung|hlášení`,
tip:'Ztracené věci z vlaků Deutsche Bahn se dají hledat i online přes „Fundservice“. U zapomenutých věcí v městě pomáhá městské Fundbüro.',
exercises:[
 C('„ztráty a nálezy“',['das Fundbüro','das Findamt','die Verlustkasse']),
 C('„Jak vypadá ta taška?“',['Wie sieht die Tasche aus?','Wie aussieht die Tasche?','Was sieht die Tasche?']),
 C('„látkový“',['aus Stoff','von Stoff','mit Stoff']),
 I('Ich habe meine Tasche im Zug ___. (zapomněl)','vergessen'),
 O('Bitte füllen Sie dieses Formular aus.'),
 M([['Brille','brýle'],['Fenster','okno'],['Wagen','vůz'],['Laptop','notebook']])
]});

S({ level:'A2', id:'pozvani-na-obed', icon:'utensils', title:'Na návštěvě u rodiny', summary:'Poděkovat za pozvání, pochválit jídlo, přidat si.',
roles:{H:'Paní Huber',Z:'Ty'},
dialog:`H|Schön, dass du da bist! Komm rein.|Hezky, že jsi tu! Pojď dál.
Z|Vielen Dank für die Einladung! Die Blumen sind für Sie.|Moc děkuju za pozvání! Ty květiny jsou pro vás.
H|Oh, wie schön! Das wäre doch nicht nötig gewesen. Setz dich bitte.|Ach, ty jsou krásné! To jsi nemusel. Posaď se, prosím.
Z|Hier riecht es aber gut!|Tady to ale voní!
H|Es gibt Rinderbraten mit Knödeln und Rotkohl.|Je hovězí pečeně s knedlíky a červeným zelím.
Z|Mmm, das schmeckt wirklich ausgezeichnet!|Mmm, to je opravdu vynikající!
H|Danke! Möchtest du noch etwas?|Děkuju! Dáš si ještě?
Z|Ja, gern, noch ein bisschen Soße, bitte.|Ano, rád, ještě trochu omáčky, prosím.
H|Und zum Nachtisch gibt es Apfelstrudel.|A jako dezert je jablečný štrúdl.
Z|Danke, aber ich bin wirklich satt. Vielleicht später ein kleines Stück.|Děkuju, ale už jsem opravdu sytý. Možná později malý kousek.
H|Kein Problem. Trinkst du einen Kaffee mit?|Žádný problém. Dáš si se mnou kávu?
Z|Sehr gern!|Velmi rád!`,
phrases:`Vielen Dank für die Einladung!|Moc děkuju za pozvání!
Komm rein.|Pojď dál.
Das wäre nicht nötig gewesen.|To jsi nemusel/a.
Es riecht gut.|Voní to.
Das schmeckt ausgezeichnet!|To je vynikající!
Möchtest du noch etwas?|Dáš si ještě?
Ich bin satt.|Jsem sytý/á.
zum Nachtisch|jako dezert`,
tip:'Když jdeš na návštěvu, vezmi malý dárek: květiny, víno nebo čokoládu. Přijď přesně, ani dřív, ani o hodně později.',
exercises:[
 C('„Jsem sytý.“',['Ich bin satt.','Ich habe satt.','Ich bin voll.'],'„Ich bin voll“ je hovorově „jsem opilý“!'),
 C('„Dáš si ještě?“',['Möchtest du noch etwas?','Willst du noch was haben?','Möchtest du mehr nicht?']),
 C('Pochvala jídla:',['Das schmeckt ausgezeichnet!','Das riecht schlecht!','Das ist satt!']),
 I('Vielen Dank für die ___! (pozvání)','Einladung'),
 O('Zum Nachtisch gibt es Apfelstrudel.'),
 M([['Rotkohl','červené zelí'],['Soße','omáčka'],['Knödel','knedlík'],['Braten','pečeně']])
]});

;
/* js/data/situace-5.js */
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

;
/* js/data/verbs.js */
/* Slovesa: [úroveň, infinitiv, význam, přítomný čas (ich du er wir ihr sie), préteritum (er), perfektum (er), nepravidelné?] */
[
 ['A1','sein','být','bin bist ist sind seid sind','war','ist gewesen',1],
 ['A1','haben','mít','habe hast hat haben habt haben','hatte','hat gehabt',1],
 ['A1','werden','stát se, být (budoucí)','werde wirst wird werden werdet werden','wurde','ist geworden',1],
 ['A1','können','moci, umět','kann kannst kann können könnt können','konnte','hat gekonnt',1],
 ['A1','müssen','muset','muss musst muss müssen müsst müssen','musste','hat gemusst',1],
 ['A1','wollen','chtít','will willst will wollen wollt wollen','wollte','hat gewollt',1],
 ['A1','mögen','mít rád','mag magst mag mögen mögt mögen','mochte','hat gemocht',1],
 ['A2','dürfen','smět','darf darfst darf dürfen dürft dürfen','durfte','hat gedurft',1],
 ['A2','sollen','mít (povinnost)','soll sollst soll sollen sollt sollen','sollte','hat gesollt',1],
 ['A1','wissen','vědět','weiß weißt weiß wissen wisst wissen','wusste','hat gewusst',1],
 ['A1','machen','dělat','mache machst macht machen macht machen','machte','hat gemacht',0],
 ['A1','spielen','hrát','spiele spielst spielt spielen spielt spielen','spielte','hat gespielt',0],
 ['A1','wohnen','bydlet','wohne wohnst wohnt wohnen wohnt wohnen','wohnte','hat gewohnt',0],
 ['A1','lernen','učit se','lerne lernst lernt lernen lernt lernen','lernte','hat gelernt',0],
 ['A1','kaufen','kupovat','kaufe kaufst kauft kaufen kauft kaufen','kaufte','hat gekauft',0],
 ['A1','arbeiten','pracovat','arbeite arbeitest arbeitet arbeiten arbeitet arbeiten','arbeitete','hat gearbeitet',0],
 ['A1','heißen','jmenovat se','heiße heißt heißt heißen heißt heißen','hieß','hat geheißen',1],
 ['A1','kommen','přijít, pocházet','komme kommst kommt kommen kommt kommen','kam','ist gekommen',1],
 ['A1','gehen','jít','gehe gehst geht gehen geht gehen','ging','ist gegangen',1],
 ['A1','fahren','jet','fahre fährst fährt fahren fahrt fahren','fuhr','ist gefahren',1],
 ['A1','essen','jíst','esse isst isst essen esst essen','aß','hat gegessen',1],
 ['A1','trinken','pít','trinke trinkst trinkt trinken trinkt trinken','trank','hat getrunken',1],
 ['A1','sprechen','mluvit','spreche sprichst spricht sprechen sprecht sprechen','sprach','hat gesprochen',1],
 ['A1','lesen','číst','lese liest liest lesen lest lesen','las','hat gelesen',1],
 ['A1','sehen','vidět','sehe siehst sieht sehen seht sehen','sah','hat gesehen',1],
 ['A1','schlafen','spát','schlafe schläfst schläft schlafen schlaft schlafen','schlief','hat geschlafen',1],
 ['A1','nehmen','vzít','nehme nimmst nimmt nehmen nehmt nehmen','nahm','hat genommen',1],
 ['A1','geben','dát','gebe gibst gibt geben gebt geben','gab','hat gegeben',1],
 ['A1','finden','najít, považovat','finde findest findet finden findet finden','fand','hat gefunden',1],
 ['A1','schreiben','psát','schreibe schreibst schreibt schreiben schreibt schreiben','schrieb','hat geschrieben',1],
 ['A1','laufen','běžet, chodit','laufe läufst läuft laufen lauft laufen','lief','ist gelaufen',1],
 ['A2','helfen','pomáhat','helfe hilfst hilft helfen helft helfen','half','hat geholfen',1],
 ['A2','treffen','potkat','treffe triffst trifft treffen trefft treffen','traf','hat getroffen',1],
 ['A2','bleiben','zůstat','bleibe bleibst bleibt bleiben bleibt bleiben','blieb','ist geblieben',1],
 ['A2','beginnen','začít','beginne beginnst beginnt beginnen beginnt beginnen','begann','hat begonnen',1],
 ['A2','verstehen','rozumět','verstehe verstehst versteht verstehen versteht verstehen','verstand','hat verstanden',1],
 ['A2','bringen','přinést','bringe bringst bringt bringen bringt bringen','brachte','hat gebracht',1],
 ['A2','denken','myslet','denke denkst denkt denken denkt denken','dachte','hat gedacht',1],
 ['A2','kennen','znát','kenne kennst kennt kennen kennt kennen','kannte','hat gekannt',1],
 ['A2','fliegen','letět','fliege fliegst fliegt fliegen fliegt fliegen','flog','ist geflogen',1],
 ['A2','schwimmen','plavat','schwimme schwimmst schwimmt schwimmen schwimmt schwimmen','schwamm','ist geschwommen',1],
 ['A2','tragen','nosit','trage trägst trägt tragen tragt tragen','trug','hat getragen',1],
 ['A2','waschen','prát, mýt','wasche wäschst wäscht waschen wascht waschen','wusch','hat gewaschen',1],
 ['A2','vergessen','zapomenout','vergesse vergisst vergisst vergessen vergesst vergessen','vergaß','hat vergessen',1],
 ['A2','bekommen','dostat','bekomme bekommst bekommt bekommen bekommt bekommen','bekam','hat bekommen',1],
 ['A2','anrufen','zavolat','rufe an rufst an ruft an rufen an ruft an rufen an','rief an','hat angerufen',1],
 ['A2','aufstehen','vstávat','stehe auf stehst auf steht auf stehen auf steht auf stehen auf','stand auf','ist aufgestanden',1],
 ['A2','einkaufen','nakupovat','kaufe ein kaufst ein kauft ein kaufen ein kauft ein kaufen ein','kaufte ein','hat eingekauft',0],
 ['A2','warten','čekat','warte wartest wartet warten wartet warten','wartete','hat gewartet',0],
 ['A2','reisen','cestovat','reise reist reist reisen reist reisen','reiste','ist gereist',0],
 ['A2','liegen','ležet','liege liegst liegt liegen liegt liegen','lag','hat gelegen',1],
 ['A2','sitzen','sedět','sitze sitzt sitzt sitzen sitzt sitzen','saß','hat gesessen',1],
 ['A2','stehen','stát','stehe stehst steht stehen steht stehen','stand','hat gestanden',1],
 ['B1','gewinnen','vyhrát','gewinne gewinnst gewinnt gewinnen gewinnt gewinnen','gewann','hat gewonnen',1],
 ['B1','verlieren','ztratit, prohrát','verliere verlierst verliert verlieren verliert verlieren','verlor','hat verloren',1],
 ['B1','sterben','zemřít','sterbe stirbst stirbt sterben sterbt sterben','starb','ist gestorben',1],
 ['B1','werfen','hodit','werfe wirfst wirft werfen werft werfen','warf','hat geworfen',1],
 ['B1','fallen','padat','falle fällst fällt fallen fallt fallen','fiel','ist gefallen',1],
 ['B1','halten','držet, zastavit','halte hältst hält halten haltet halten','hielt','hat gehalten',1],
 ['B1','lassen','nechat','lasse lässt lässt lassen lasst lassen','ließ','hat gelassen',1],
 ['B1','ziehen','táhnout, stěhovat se','ziehe ziehst zieht ziehen zieht ziehen','zog','hat gezogen',1],
 ['B1','steigen','stoupat','steige steigst steigt steigen steigt steigen','stieg','ist gestiegen',1],
 ['B1','singen','zpívat','singe singst singt singen singt singen','sang','hat gesungen',1],
 ['B1','empfehlen','doporučit','empfehle empfiehlst empfiehlt empfehlen empfehlt empfehlen','empfahl','hat empfohlen',1],
 ['B1','entscheiden','rozhodnout','entscheide entscheidest entscheidet entscheiden entscheidet entscheiden','entschied','hat entschieden',1],
 ['B1','vergleichen','srovnat','vergleiche vergleichst vergleicht vergleichen vergleicht vergleichen','verglich','hat verglichen',1],
 ['B1','erziehen','vychovávat','erziehe erziehst erzieht erziehen erzieht erziehen','erzog','hat erzogen',1],
 ['B1','schneiden','stříhat, krájet','schneide schneidest schneidet schneiden schneidet schneiden','schnitt','hat geschnitten',1],
 ['B1','leihen','půjčit','leihe leihst leiht leihen leiht leihen','lieh','hat geliehen',1],
 ['B2','erwerben','získat, nabýt','erwerbe erwirbst erwirbt erwerben erwerbt erwerben','erwarb','hat erworben',1],
 ['B2','betreffen','týkat se','betreffe betriffst betrifft betreffen betrefft betreffen','betraf','hat betroffen',1],
 ['B2','beweisen','dokázat','beweise beweist beweist beweisen beweist beweisen','bewies','hat bewiesen',1],
 ['B2','unterscheiden','rozlišovat','unterscheide unterscheidest unterscheidet unterscheiden unterscheidet unterscheiden','unterschied','hat unterschieden',1],
 ['B2','verbieten','zakázat','verbiete verbietest verbietet verbieten verbietet verbieten','verbot','hat verboten',1],
 ['B2','zwingen','nutit','zwinge zwingst zwingt zwingen zwingt zwingen','zwang','hat gezwungen',1],
 ['B2','verschwinden','zmizet','verschwinde verschwindest verschwindet verschwinden verschwindet verschwinden','verschwand','ist verschwunden',1],
 ['B2','geschehen','stát se, přihodit se','– – geschieht – – geschehen','geschah','ist geschehen',1],
 ['B2','ausweichen','vyhnout se','weiche aus weichst aus weicht aus weichen aus weicht aus weichen aus','wich aus','ist ausgewichen',1],
 ['B2','hervorheben','zdůraznit','hebe hervor hebst hervor hebt hervor heben hervor hebt hervor heben hervor','hob hervor','hat hervorgehoben',1],
 ['A1','brauchen','potřebovat','brauche brauchst braucht brauchen braucht brauchen','brauchte','hat gebraucht',0],
 ['A1','fragen','ptát se','frage fragst fragt fragen fragt fragen','fragte','hat gefragt',0],
 ['A1','sagen','říct','sage sagst sagt sagen sagt sagen','sagte','hat gesagt',0],
 ['A1','hören','slyšet, poslouchat','höre hörst hört hören hört hören','hörte','hat gehört',0],
 ['A1','kochen','vařit','koche kochst kocht kochen kocht kochen','kochte','hat gekocht',0],
 ['A1','öffnen','otevřít','öffne öffnest öffnet öffnen öffnet öffnen','öffnete','hat geöffnet',0],
 ['A1','tanzen','tančit','tanze tanzt tanzt tanzen tanzt tanzen','tanzte','hat getanzt',0],
 ['A1','studieren','studovat','studiere studierst studiert studieren studiert studieren','studierte','hat studiert',0],
 ['A1','schmecken','chutnat','schmecke schmeckst schmeckt schmecken schmeckt schmecken','schmeckte','hat geschmeckt',0],
 ['A1','mitkommen','jít s někým','komme mit kommst mit kommt mit kommen mit kommt mit kommen mit','kam mit','ist mitgekommen',1],
 ['A1','fernsehen','dívat se na televizi','sehe fern siehst fern sieht fern sehen fern seht fern sehen fern','sah fern','hat ferngesehen',1],
 ['A1','gefallen','líbit se','gefalle gefällst gefällt gefallen gefallt gefallen','gefiel','hat gefallen',1],
 ['A2','einladen','pozvat','lade ein lädst ein lädt ein laden ein ladet ein laden ein','lud ein','hat eingeladen',1],
 ['A2','umziehen','stěhovat se','ziehe um ziehst um zieht um ziehen um zieht um ziehen um','zog um','ist umgezogen',1],
 ['A2','vorschlagen','navrhnout','schlage vor schlägst vor schlägt vor schlagen vor schlagt vor schlagen vor','schlug vor','hat vorgeschlagen',1],
 ['A2','aussehen','vypadat','sehe aus siehst aus sieht aus sehen aus seht aus sehen aus','sah aus','hat ausgesehen',1],
 ['A2','anfangen','začít','fange an fängst an fängt an fangen an fangt an fangen an','fing an','hat angefangen',1],
 ['A2','ankommen','přijet, dorazit','komme an kommst an kommt an kommen an kommt an kommen an','kam an','ist angekommen',1],
 ['A2','abfahren','odjet','fahre ab fährst ab fährt ab fahren ab fahrt ab fahren ab','fuhr ab','ist abgefahren',1],
 ['A2','verbringen','strávit (čas)','verbringe verbringst verbringt verbringen verbringt verbringen','verbrachte','hat verbracht',1],
 ['A2','erklären','vysvětlit','erkläre erklärst erklärt erklären erklärt erklären','erklärte','hat erklärt',0],
 ['A2','bestellen','objednat','bestelle bestellst bestellt bestellen bestellt bestellen','bestellte','hat bestellt',0],
 ['A2','rennen','běžet','renne rennst rennt rennen rennt rennen','rannte','ist gerannt',1],
 ['A2','nennen','nazvat, jmenovat','nenne nennst nennt nennen nennt nennen','nannte','hat genannt',1],
 ['A2','abbiegen','zahnout','biege ab biegst ab biegt ab biegen ab biegt ab biegen ab','bog ab','ist abgebogen',1],
 ['B1','bitten','prosit','bitte bittest bittet bitten bittet bitten','bat','hat gebeten',1],
 ['B1','bieten','nabízet','biete bietest bietet bieten bietet bieten','bot','hat geboten',1],
 ['B1','schließen','zavřít','schließe schließt schließt schließen schließt schließen','schloss','hat geschlossen',1],
 ['B1','schieben','strkat, posunout','schiebe schiebst schiebt schieben schiebt schieben','schob','hat geschoben',1],
 ['B1','streiten','hádat se','streite streitest streitet streiten streitet streiten','stritt','hat gestritten',1],
 ['B1','leiden','trpět','leide leidest leidet leiden leidet leiden','litt','hat gelitten',1],
 ['B1','raten','radit, hádat','rate rätst rät raten ratet raten','riet','hat geraten',1],
 ['B1','fliehen','utéct','fliehe fliehst flieht fliehen flieht fliehen','floh','ist geflohen',1],
 ['B1','wachsen','růst','wachse wächst wächst wachsen wachst wachsen','wuchs','ist gewachsen',1],
 ['B1','messen','měřit','messe misst misst messen messt messen','maß','hat gemessen',1],
 ['B1','senden','poslat','sende sendest sendet senden sendet senden','sandte / sendete','hat gesandt / gesendet',1],
 ['B1','sich beschweren','stěžovat si','beschwere mich beschwerst dich beschwert sich beschweren uns beschwert euch beschweren sich','beschwerte sich','hat sich beschwert',0],
 ['B2','befehlen','přikázat','befehle befiehlst befiehlt befehlen befehlt befehlen','befahl','hat befohlen',1],
 ['B2','gelten','platit, být považován','gelte giltst gilt gelten geltet gelten','galt','hat gegolten',1],
 ['B2','schwören','přísahat','schwöre schwörst schwört schwören schwört schwören','schwor','hat geschworen',1],
 ['B2','verzeihen','odpustit','verzeihe verzeihst verzeiht verzeihen verzeiht verzeihen','verzieh','hat verziehen',1],
 ['B2','gelingen','podařit se','– – gelingt – – gelingen','gelang','ist gelungen',1],
 ['B2','betrügen','podvádět','betrüge betrügst betrügt betrügen betrügt betrügen','betrog','hat betrogen',1],
 ['B2','genießen','užívat si','genieße genießt genießt genießen genießt genießen','genoss','hat genossen',1]
].forEach(([level, inf, cz, pres, prat, perf, irr]) => {
  // přítomný čas: odlučitelná slovesa mají 2 slova na osobu
  const t = pres.split(' '), per = t.length === 12 ? 2 : 1, forms = [];
  for (let i = 0; i < 6; i++) forms.push(t.slice(i * per, i * per + per).join(' '));
  window.LF.verbs.push({ level, inf, cz, pres: forms, prat, perf, irr: !!irr });
});

;
/* js/data/zemepis.js */
/* Zeměpis a reálie německy mluvících zemí
 * Řádky v textových blocích: pole oddělená znakem |  */
window.GEO = (() => {
  const rows = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));

  const countries = [
    {
      id: 'nemecko', de: 'Deutschland', cz: 'Německo', art: '', official: 'Bundesrepublik Deutschland (BRD)',
      flag: 'de', capital: 'Berlin', capitalCz: 'Berlín',
      facts: rows(`
        Hlavní město|Berlin (Berlín)
        Rozloha|cca 357 600 km² (asi 4,5× Česko)
        Obyvatelé|cca 83,5 milionu (nejlidnatější země EU)
        Úřední jazyk|němčina (regionálně uznané: dánština, lužická srbština, fríština, romština)
        Měna|euro (€), dříve Deutsche Mark (do roku 2001)
        Státní zřízení|spolková parlamentní republika
        Hlava státu|Bundespräsident (spolkový prezident), volený na 5 let
        Vláda|Bundeskanzler / Bundeskanzlerin (spolkový kancléř/ka)
        Parlament|Bundestag (sněm) a Bundesrat (zástupci spolkových zemí)
        Státní svátek|3. října – Tag der Deutschen Einheit (den německé jednoty, 1990)
        Hymna|Das Lied der Deutschen, 3. sloka („Einigkeit und Recht und Freiheit“)
        Členství|EU (zakládající člen), NATO, Schengen, eurozóna
        Mezinárodní kód|D / DE, předvolba +49, doména .de`),
      regionsTitle: '16 spolkových zemí (Bundesländer)',
      regions: rows(`
        Baden-Württemberg|Bádensko-Württembersko|Stuttgart
        Bayern|Bavorsko|München (Mnichov)
        Berlin|Berlín|Berlin
        Brandenburg|Braniborsko|Potsdam (Postupim)
        Bremen|Brémy|Bremen
        Hamburg|Hamburk|Hamburg
        Hessen|Hesensko|Wiesbaden
        Mecklenburg-Vorpommern|Meklenbursko-Přední Pomořansko|Schwerin (Zvěřín)
        Niedersachsen|Dolní Sasko|Hannover
        Nordrhein-Westfalen|Severní Porýní-Vestfálsko|Düsseldorf
        Rheinland-Pfalz|Porýní-Falc|Mainz (Mohuč)
        Saarland|Sársko|Saarbrücken
        Sachsen|Sasko|Dresden (Drážďany)
        Sachsen-Anhalt|Sasko-Anhaltsko|Magdeburg
        Schleswig-Holstein|Šlesvicko-Holštýnsko|Kiel
        Thüringen|Durynsko|Erfurt`),
      regionsNote: 'Berlín, Hamburk a Brémy jsou městské státy (Stadtstaaten). Největší spolková země rozlohou je Bavorsko, nejlidnatější Severní Porýní-Vestfálsko. Pozor: hlavní město spolkové země není vždy to největší město (Hesensko: Wiesbaden, ne Frankfurt).',
      cities: rows(`
        Berlin|Berlín|hlavní a největší město (cca 3,8 mil.), Braniborská brána, Reichstag, zbytky Berlínské zdi
        Hamburg|Hamburk|druhé největší město, velký přístav na Labi, Elbphilharmonie
        München|Mnichov|hlavní město Bavorska, Oktoberfest, BMW
        Köln|Kolín nad Rýnem|katedrála Kölner Dom, karneval
        Frankfurt am Main|Frankfurt nad Mohanem|finanční centrum, Evropská centrální banka, největší letiště
        Stuttgart|Stuttgart|Mercedes-Benz a Porsche
        Düsseldorf|Düsseldorf|hlavní město Severního Porýní-Vestfálska, móda
        Leipzig|Lipsko|veletrhy, Bach, „Wir sind das Volk“ (1989)
        Dresden|Drážďany|Frauenkirche, Zwinger, „Florencie na Labi“
        Bonn|Bonn|hlavní město západního Německa 1949–1990, rodiště Beethovena
        Nürnberg|Norimberk|vánoční trh Christkindlesmarkt, perník Lebkuchen
        Heidelberg|Heidelberg|nejstarší univerzita v Německu (1386)`),
      nature: rows(`
        Řeky|Rhein (Rýn), Donau (Dunaj), Elbe (Labe), Main (Mohan), Weser (Vezera), Mosel (Mosela), Neckar, Spree (Spréva, Berlín), Isar (Mnichov), Oder (Odra, hranice s Polskem)
        Nejdelší řeka v Německu|Rhein – na území Německa cca 865 km
        Moře|Nordsee (Severní moře) a Ostsee (Baltské moře)
        Ostrovy|Rügen (Rujána, největší), Sylt, Usedom, Helgoland
        Jezera|Bodensee (Bodamské, sdílené s Rakouskem a Švýcarskem), Müritz (největší jen německé), Chiemsee
        Nejvyšší hora|Zugspitze – 2 962 m (Bavorské Alpy)
        Pohoří|Alpen (Alpy), Schwarzwald (Černý les), Harz (Brocken 1 141 m), Erzgebirge (Krušné hory), Bayerischer Wald (Bavorský les), Sächsische Schweiz (Saské Švýcarsko)
        Sousedé (9)|Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien, Niederlande`),
      trivia: [
        'Německo má 9 sousedních států, nejvíc ze všech zemí EU.',
        'Na dálnicích (Autobahn) není na mnoha úsecích pevný rychlostní limit, doporučená rychlost je 130 km/h.',
        'V letech 1949–1990 existovaly dva německé státy: BRD (západ) a DDR (východ). Berlínská zeď padla 9. listopadu 1989.',
        'Německo má přes 3 000 druhů chleba a jeho chlebová kultura je zapsaná na národním seznamu nehmotného dědictví UNESCO.',
        'Labe pramení v Krkonoších v Česku a ústí do Severního moře u Cuxhavenu.'
      ]
    },
    {
      id: 'rakousko', de: 'Österreich', cz: 'Rakousko', art: '', official: 'Republik Österreich',
      flag: 'at', capital: 'Wien', capitalCz: 'Vídeň',
      facts: rows(`
        Hlavní město|Wien (Vídeň)
        Rozloha|cca 83 900 km² (o něco větší než Česko)
        Obyvatelé|cca 9,2 milionu (ve Vídni žije asi pětina)
        Úřední jazyk|němčina (rakouská němčina), regionálně chorvatština, slovinština, maďarština
        Měna|euro (€), dříve Schilling
        Státní zřízení|spolková parlamentní republika
        Hlava státu|Bundespräsident (spolkový prezident), volený přímo na 6 let
        Vláda|Bundeskanzler (spolkový kancléř)
        Parlament|Nationalrat (Národní rada) a Bundesrat (Spolková rada)
        Státní svátek|26. října – Nationalfeiertag (zákon o trvalé neutralitě, 1955)
        Členství|EU od roku 1995, eurozóna, Schengen; Rakousko je neutrální a není v NATO
        Mezinárodní kód|A / AT, předvolba +43, doména .at`),
      regionsTitle: '9 spolkových zemí (Bundesländer)',
      regions: rows(`
        Burgenland|Burgenland|Eisenstadt
        Kärnten|Korutany|Klagenfurt (Celovec)
        Niederösterreich|Dolní Rakousy|St. Pölten
        Oberösterreich|Horní Rakousy|Linz (Linec)
        Salzburg|Salcbursko|Salzburg (Salcburk)
        Steiermark|Štýrsko|Graz (Štýrský Hradec)
        Tirol|Tyrolsko|Innsbruck
        Vorarlberg|Vorarlbersko|Bregenz
        Wien|Vídeň|Wien`),
      regionsNote: 'S Českem sousedí Horní a Dolní Rakousy. Vídeň je zároveň město i spolková země. Největší spolková země je Dolní Rakousy, nejmenší Vídeň.',
      cities: rows(`
        Wien|Vídeň|hlavní město (cca 2 mil.), Stephansdom, Schönbrunn, Prater, kavárny
        Graz|Štýrský Hradec|druhé největší město, univerzity
        Linz|Linec|průmysl, Ars Electronica, Linzer Torte
        Salzburg|Salcburk|rodiště Mozarta, festival Salzburger Festspiele
        Innsbruck|Innsbruck|Alpy, dvakrát hostil zimní olympiádu (1964, 1976)
        Klagenfurt|Celovec|hlavní město Korutan u jezera Wörthersee
        Hallstatt|Hallstatt|vesnice u jezera, památka UNESCO
        Krems|Kremže|údolí Wachau, víno a meruňky`),
      nature: rows(`
        Řeky|Donau (Dunaj), Inn, Mur, Drau (Dráva), Enns, Salzach, Thaya (Dyje, hranice s Českem)
        Jezera|Neusiedler See (Neziderské, sdílené s Maďarskem), Attersee (největší jen rakouské), Bodensee, Wolfgangsee, Traunsee, Wörthersee
        Nejvyšší hora|Großglockner – 3 798 m (Vysoké Taury)
        Pohoří|Alpen (asi 60 % území), Hohe Tauern (Vysoké Taury), Ötztaler Alpen, Dachstein, Böhmerwald (Šumava)
        Ledovec|Pasterze pod Großglocknerem – největší v Rakousku
        Sousedé (8)|Deutschland, Tschechien, Slowakei, Ungarn, Slowenien, Italien, Schweiz, Liechtenstein`),
      trivia: [
        'Rakousko nemá moře, ale skoro dvě třetiny území tvoří Alpy.',
        'Do roku 1918 tvořilo Rakousko s Českými zeměmi jednu monarchii (Rakousko-Uhersko, od 1867).',
        'Ve Vídni je nejstarší zoo na světě: Tiergarten Schönbrunn (1752).',
        'Typické jídlo: Wiener Schnitzel, Tafelspitz, Kaiserschmarrn, Sachertorte, Apfelstrudel.',
        'Pozdrav „Grüß Gott“ je typický pro Rakousko a Bavorsko, mezi přáteli se říká „Servus“.'
      ]
    },
    {
      id: 'svycarsko', de: 'die Schweiz', cz: 'Švýcarsko', art: 'die', official: 'Schweizerische Eidgenossenschaft (CH = Confoederatio Helvetica)',
      flag: 'ch', capital: 'Bern', capitalCz: 'Bern',
      facts: rows(`
        Spolkové město|Bern – oficiálně „Bundesstadt“, ústava hlavní město neurčuje
        Rozloha|cca 41 300 km² (asi polovina Česka)
        Obyvatelé|cca 9 milionů
        Úřední jazyky|němčina (cca 62 %), francouzština (cca 23 %), italština (cca 8 %), rétorománština (méně než 1 %)
        Měna|švýcarský frank (CHF, Franken)
        Státní zřízení|spolková republika s přímou demokracií (časté referendum, Volksabstimmung)
        Vláda|Bundesrat – 7 rovnocenných členů; prezident se střídá každý rok
        Parlament|Bundesversammlung: Nationalrat a Ständerat
        Státní svátek|1. srpna – Bundesfeiertag (spojenectví kantonů v roce 1291)
        Členství|není v EU ani v NATO, je v Schengenu; trvalá neutralita
        Mezinárodní kód|CH, předvolba +41, doména .ch`),
      regionsTitle: '26 kantonů (Kantone)',
      regions: rows(`
        Zürich|Curych|Zürich
        Bern|Bern|Bern
        Luzern|Lucern|Luzern
        Uri|Uri|Altdorf
        Schwyz|Schwyz|Schwyz
        Obwalden|Obwalden|Sarnen
        Nidwalden|Nidwalden|Stans
        Glarus|Glarus|Glarus
        Zug|Zug|Zug
        Freiburg (Fribourg)|Fribourg|Freiburg
        Solothurn|Solothurn|Solothurn
        Basel-Stadt|Basilej-město|Basel (Basilej)
        Basel-Landschaft|Basilej-venkov|Liestal
        Schaffhausen|Schaffhausen|Schaffhausen
        Appenzell Ausserrhoden|Appenzell Ausserrhoden|Herisau
        Appenzell Innerrhoden|Appenzell Innerrhoden|Appenzell
        St. Gallen|St. Gallen|St. Gallen
        Graubünden|Graubünden|Chur
        Aargau|Aargau|Aarau
        Thurgau|Thurgau|Frauenfeld
        Tessin (Ticino)|Ticino|Bellinzona
        Waadt (Vaud)|Vaud|Lausanne
        Wallis (Valais)|Valais|Sitten (Sion)
        Neuenburg (Neuchâtel)|Neuchâtel|Neuenburg
        Genf (Genève)|Ženeva|Genf
        Jura|Jura|Delsberg (Delémont)`),
      regionsNote: 'Uri, Schwyz a Unterwalden (dnes Obwalden a Nidwalden) jsou tři „pra-kantony“, které se v roce 1291 spojily. V kantonu Graubünden se mluví i rétorománsky, v Ticinu italsky.',
      cities: rows(`
        Zürich|Curych|největší město, finanční centrum, ETH Zürich
        Genf|Ženeva|sídlo OSN v Evropě a Červeného kříže, mluví se francouzsky
        Basel|Basilej|na Rýně u hranic s Německem a Francií, chemie a farmacie
        Bern|Bern|spolkové město, Zytglogge (orloj), medvědi
        Lausanne|Lausanne|sídlo Mezinárodního olympijského výboru
        Luzern|Lucern|Kapellbrücke, Vierwaldstättersee
        Zermatt|Zermatt|pod Matterhornem, bez aut
        Davos|Davos|Světové ekonomické fórum (WEF)`),
      nature: rows(`
        Řeky|Rhein (Rýn, pramení ve Švýcarsku), Rhone (Rhôna), Aare (nejdelší řeka jen ve Švýcarsku), Inn, Ticino, Reuss
        Jezera|Genfersee (Ženevské, největší), Bodensee, Neuenburgersee (největší jen švýcarské), Vierwaldstättersee (Lucernské), Zürichsee, Lago Maggiore
        Nejvyšší hora|Dufourspitze – 4 634 m (masiv Monte Rosa)
        Známé hory|Matterhorn (4 478 m), Eiger, Mönch, Jungfrau, Pilatus, Säntis
        Krajina|Alpy (cca 60 %), Mittelland (náhorní plošina, kde žije většina lidí), Jura
        Vodopád|Rheinfall u Schaffhausenu – největší vodopád ve střední Evropě
        Sousedé (5)|Deutschland, Frankreich, Italien, Österreich, Liechtenstein`),
      trivia: [
        'Ve Švýcarsku se nepíše ß: místo „Straße“ píšou „Strasse“.',
        'Švýcaři mluví švýcarskou němčinou (Schwiizerdütsch); písemně ale používají spisovnou němčinu.',
        'Gotthardský úpatní tunel (57 km, 2016) je nejdelší železniční tunel na světě.',
        'Švýcarské symboly: čokoláda, sýr (Emmentaler, Gruyère), hodinky, kapesní nože, Wilhelm Tell.',
        'Švýcaři hlasují o zákonech v referendech i několikrát do roka.'
      ]
    },
    {
      id: 'lichtenstejnsko', de: 'Liechtenstein', cz: 'Lichtenštejnsko', art: '', official: 'Fürstentum Liechtenstein',
      flag: 'li', capital: 'Vaduz', capitalCz: 'Vaduz',
      facts: rows(`
        Hlavní město|Vaduz (největší obcí je ale Schaan)
        Rozloha|160 km² (menší než Praha)
        Obyvatelé|cca 40 000
        Úřední jazyk|němčina
        Měna|švýcarský frank (CHF)
        Státní zřízení|konstituční dědičná monarchie, knížectví (Fürstentum)
        Hlava státu|Fürst (kníže) z rodu Lichtenštejnů
        Parlament|Landtag (25 poslanců)
        Státní svátek|15. srpna – Staatsfeiertag
        Členství|EHP, Schengen; není v EU
        Mezinárodní kód|FL / LI, předvolba +423, doména .li`),
      regionsTitle: '11 obcí (Gemeinden)',
      regions: rows(`
        Vaduz|Vaduz|hlavní město
        Schaan|Schaan|největší obec
        Balzers|Balzers|hrad Gutenberg
        Triesen|Triesen|
        Triesenberg|Triesenberg|horská obec
        Eschen|Eschen|
        Mauren|Mauren|
        Gamprin|Gamprin|
        Ruggell|Ruggell|nejsevernější obec
        Schellenberg|Schellenberg|
        Planken|Planken|nejmenší obec`),
      regionsNote: 'Země se dělí na dvě historická území: Oberland (horní) a Unterland (dolní).',
      cities: rows(`
        Vaduz|Vaduz|zámek knížete nad městem, muzea umění
        Schaan|Schaan|největší obec, průmysl
        Malbun|Malbun|lyžařské středisko`),
      nature: rows(`
        Řeka|Rhein (Rýn) – tvoří hranici se Švýcarskem
        Nejvyšší hora|Grauspitz – 2 599 m (Rätikon)
        Krajina|údolí Rýna a Alpy
        Sousedé (2)|Schweiz, Österreich`),
      trivia: [
        'Lichtenštejnsko je jedna ze dvou zemí na světě, které jsou „dvojnásobně vnitrozemské“ (druhá je Uzbekistán).',
        'Rod Lichtenštejnů dlouho vlastnil velké statky na Moravě, například Lednici a Valtice.',
        'Země nemá vlastní armádu (od roku 1868).',
        'Je jedním z největších výrobců zubních náhrad na světě.'
      ]
    },
    {
      id: 'lucembursko', de: 'Luxemburg', cz: 'Lucembursko', art: '', official: 'Großherzogtum Luxemburg',
      flag: 'lu', capital: 'Luxemburg', capitalCz: 'Lucemburk',
      facts: rows(`
        Hlavní město|Luxemburg (Lucemburk)
        Rozloha|cca 2 590 km²
        Obyvatelé|cca 680 000, skoro polovina jsou cizinci
        Úřední jazyky|lucemburština (národní jazyk), francouzština a němčina
        Měna|euro (€)
        Státní zřízení|konstituční monarchie, velkovévodství (Großherzogtum)
        Hlava státu|Großherzog (velkovévoda)
        Parlament|Chambre des Députés (Poslanecká sněmovna)
        Státní svátek|23. června – Nationalfeiertag (oficiální narozeniny velkovévody)
        Členství|EU (zakládající člen), NATO, Schengen, eurozóna
        Mezinárodní kód|L / LU, předvolba +352, doména .lu`),
      regionsTitle: '12 kantonů (Kantone)',
      regions: rows(`
        Luxemburg|Lucemburk|
        Esch an der Alzette|Esch-sur-Alzette|druhé největší město
        Capellen|Capellen|
        Clerf|Clervaux|
        Diekirch|Diekirch|
        Echternach|Echternach|
        Grevenmacher|Grevenmacher|
        Mersch|Mersch|
        Redingen|Redange|
        Remich|Remich|vinařství u Mosely
        Vianden|Vianden|hrad Vianden
        Wiltz|Wiltz|`),
      regionsNote: 'Sever země se jmenuje Ösling (Éislek), jih Gutland.',
      cities: rows(`
        Luxemburg|Lucemburk|sídlo Evropského soudního dvora a Evropské investiční banky
        Esch an der Alzette|Esch-sur-Alzette|bývalé centrum ocelářství
        Schengen|Schengen|vesnice, kde byla v roce 1985 podepsána Schengenská dohoda
        Vianden|Vianden|hrad nad řekou Our`),
      nature: rows(`
        Řeky|Mosel (Mosela, hranice s Německem), Sauer (Sûre), Alzette, Our
        Nejvyšší bod|Kneiff – 560 m
        Krajina|Ardeny na severu (Ösling), zemědělský a vinařský jih (Gutland)
        Sousedé (3)|Belgien, Deutschland, Frankreich`),
      trivia: [
        'Lucembursko je jediné velkovévodství na světě.',
        'Od roku 2020 je veškerá veřejná doprava v celé zemi zdarma.',
        'Patří mezi země s nejvyšším HDP na obyvatele na světě.',
        'Lucemburkové měli i českého krále: Jan Lucemburský byl otcem Karla IV.'
      ]
    }
  ];

  const other = rows(`
    Südtirol (Jižní Tyrolsko)|Itálie|cca 70 % obyvatel mluví německy, hlavní město Bozen (Bolzano), do roku 1919 součást Rakouska
    Ostbelgien (Východní Belgie)|Belgie|Deutschsprachige Gemeinschaft, centrum Eupen; němčina je v Belgii úředním jazykem
    Elsass a Lothringen (Alsasko a Lotrinsko)|Francie|dialekty němčiny (elsässisch), dnes převládá francouzština
    Nordschleswig (Severní Šlesvicko)|Dánsko|německá menšina
    Opolské Slezsko|Polsko|německá menšina, dvojjazyčné názvy obcí
    Česko|Česko|německá menšina; do roku 1945 žily v Česku asi 3 miliony Němců (Sudety)`);

  const people = rows(`
    Johann Wolfgang von Goethe|1749–1832|Deutschland|básník a spisovatel (Faust), podle něj se jmenuje Goethe-Institut
    Friedrich Schiller|1759–1805|Deutschland|básník a dramatik, Óda na radost (hymna EU)
    Wolfgang Amadeus Mozart|1756–1791|Österreich|skladatel ze Salcburku, Don Giovanni měl premiéru v Praze
    Ludwig van Beethoven|1770–1827|Deutschland|skladatel z Bonnu, 9. symfonie
    Johann Sebastian Bach|1685–1750|Deutschland|barokní skladatel, působil v Lipsku
    Franz Kafka|1883–1924|Česko|pražský spisovatel, psal německy (Proměna, Proces)
    Sigmund Freud|1856–1939|Österreich|zakladatel psychoanalýzy, narodil se v Příboře
    Albert Einstein|1879–1955|Deutschland|fyzik z Ulmu, teorie relativity; učil i v Praze
    Martin Luther|1483–1546|Deutschland|reformace (1517), přeložil Bibli do němčiny
    Johannes Gutenberg|kolem 1400–1468|Deutschland|knihtisk s pohyblivými literami, Mohuč
    Brüder Grimm|19. století|Deutschland|sbírka pohádek (Sněhurka, Popelka) a německý slovník
    Karl Benz|1844–1929|Deutschland|první automobil (1886)
    Immanuel Kant|1724–1804|Deutschland|filozof z Královce
    Karl Marx|1818–1883|Deutschland|filozof a ekonom (Kapitál)
    Johann Strauss (syn)|1825–1899|Österreich|„král valčíku“, Na krásném modrém Dunaji
    Gustav Klimt|1862–1918|Österreich|malíř vídeňské secese (Polibek)
    Ferdinand Porsche|1875–1951|Česko / Österreich|konstruktér aut, narodil se ve Vratislavicích u Liberce
    Wilhelm Tell|legenda|Schweiz|národní hrdina, výstřel na jablko
    Henri Dunant|1828–1910|Schweiz|zakladatel Červeného kříže, první Nobelova cena míru
    Roger Federer|*1981|Schweiz|tenista, 20 grandslamových titulů
    Arnold Schwarzenegger|*1947|Österreich|herec a kulturista ze Štýrska, guvernér Kalifornie`);

  const history = rows(`
    800|Karel Veliký (Karl der Große) korunován císařem
    962|Ota I. – začátek Svaté říše římské (Heiliges Römisches Reich)
    1291|Spojenectví kantonů Uri, Schwyz a Unterwalden – vznik Švýcarska
    1348|Karel IV. zakládá v Praze první univerzitu ve střední Evropě
    kolem 1450|Gutenberg vynalézá knihtisk
    1517|Martin Luther a začátek reformace
    1618–1648|Třicetiletá válka (začala pražskou defenestrací)
    1806|Zánik Svaté říše římské
    1815|Vídeňský kongres
    1867|Vznik Rakouska-Uherska
    1871|Sjednocení Německa, Německé císařství (Bismarck)
    1914–1918|První světová válka, rozpad Rakouska-Uherska
    1918|Vznik Republiky Rakousko (a Československa)
    1933|Hitler se stává kancléřem
    1938|Anšlus Rakouska a Mnichovská dohoda
    1939–1945|Druhá světová válka
    1949|Vznik dvou německých států: BRD a DDR
    1955|Rakouská státní smlouva a neutralita
    1961|Stavba Berlínské zdi
    1989|9. listopadu pád Berlínské zdi
    1990|3. října sjednocení Německa
    1995|Rakousko vstupuje do EU
    2002|Euro v hotovosti v Německu, Rakousku a Lucembursku`);

  const holidays = rows(`
    Silvester / Neujahr|31. 12. / 1. 1.|ohňostroje, lití olova nebo vosku (Bleigießen), přání „Guten Rutsch!“
    Heilige Drei Könige|6. 1.|Tři králové; v Rakousku a části Německa státní svátek
    Karneval / Fasching / Fastnacht|leden až únor|masopust: Köln, Mainz, Düsseldorf, Basler Fasnacht, „Helau!“ a „Alaaf!“
    Ostern|březen nebo duben|Velikonoce: Osterhase (velikonoční zajíček) nosí vajíčka, Ostereier suchen
    Tag der Arbeit / Maibaum|1. 5.|svátek práce, stavění máje
    Muttertag|2. neděle v květnu|Den matek
    Pfingsten|50 dní po Velikonocích|Letnice, dvoudenní svátek
    Bundesfeiertag (CH)|1. 8.|švýcarský státní svátek, ohně a lampiony
    Oktoberfest|konec září – začátek října|Mnichov, největší pivní slavnost na světě (od 1810)
    Tag der Deutschen Einheit|3. 10.|německý státní svátek
    Nationalfeiertag (AT)|26. 10.|rakouský státní svátek
    Sankt Martin|11. 11.|lampionové průvody dětí (Laternenumzug), pečená husa
    Advent|4 neděle před Vánoci|Adventskranz, Adventskalender, vánoční trhy (Weihnachtsmarkt)
    Nikolaustag|6. 12.|Mikuláš nadělí do bot; v Rakousku a Bavorsku chodí Krampus
    Weihnachten|24.–26. 12.|Heiligabend (Štědrý večer); dárky nosí Christkind (jih) nebo Weihnachtsmann (sever)`);

  /* němčina v Německu, Rakousku a Švýcarsku */
  const variants = rows(`
    Kartoffel|Erdapfel|Kartoffel (Härdöpfel)|brambora
    Tomate|Paradeiser|Tomate|rajče
    Sahne|Schlagobers / Obers|Rahm|smetana
    Brötchen|Semmel|Brötchen / Weggli|houska, žemle
    Aprikose|Marille|Aprikose|meruňka
    Quark|Topfen|Quark|tvaroh
    Pfannkuchen|Palatschinke|Omelette / Crêpe|palačinka
    Hackfleisch|Faschiertes|Hackfleisch|mleté maso
    Blumenkohl|Karfiol|Blumenkohl|květák
    Johannisbeere|Ribisel|Johannisbeere / Meertrübeli|rybíz
    Mais|Kukuruz|Mais|kukuřice
    Januar|Jänner|Januar|leden
    Tüte|Sackerl|Sack / Säckli|sáček, taška
    Fahrrad|Fahrrad / Radl|Velo|jízdní kolo
    Krankenhaus|Spital / Krankenhaus|Spital|nemocnice
    Bürgersteig|Gehsteig|Trottoir|chodník
    Geldbeutel|Geldbörse / Börserl|Portemonnaie|peněženka
    Abitur|Matura|Matura|maturita
    Treppe|Stiege|Treppe|schody
    Schrank|Kasten|Schrank / Kasten|skříň
    parken|parken|parkieren|parkovat
    grillen|grillen|grillieren|grilovat
    Guten Tag / Hallo|Grüß Gott / Servus|Grüezi / Hoi|dobrý den / ahoj
    Tschüss|Servus / Baba|Uf Wiederluege / Ade / Tschau|nashle, čau
    Danke|Danke|Merci / Danke|děkuju
    Straße|Straße|Strasse (bez ß)|ulice`);

  /* obyvatelé a přídavná jména */
  const nations = rows(`
    Deutschland|der Deutsche|die Deutsche|deutsch|Deutsch
    Österreich|der Österreicher|die Österreicherin|österreichisch|Deutsch
    die Schweiz|der Schweizer|die Schweizerin|schweizerisch|Deutsch, Französisch, Italienisch, Rätoromanisch
    Liechtenstein|der Liechtensteiner|die Liechtensteinerin|liechtensteinisch|Deutsch
    Luxemburg|der Luxemburger|die Luxemburgerin|luxemburgisch|Luxemburgisch, Französisch, Deutsch
    Tschechien|der Tscheche|die Tschechin|tschechisch|Tschechisch
    die Slowakei|der Slowake|die Slowakin|slowakisch|Slowakisch
    Polen|der Pole|die Polin|polnisch|Polnisch
    Ungarn|der Ungar|die Ungarin|ungarisch|Ungarisch
    Frankreich|der Franzose|die Französin|französisch|Französisch
    Italien|der Italiener|die Italienerin|italienisch|Italienisch
    Dänemark|der Däne|die Dänin|dänisch|Dänisch
    die Niederlande|der Niederländer|die Niederländerin|niederländisch|Niederländisch
    Belgien|der Belgier|die Belgierin|belgisch|Niederländisch, Französisch, Deutsch
    Slowenien|der Slowene|die Slowenin|slowenisch|Slowenisch
    Spanien|der Spanier|die Spanierin|spanisch|Spanisch
    England|der Engländer|die Engländerin|englisch|Englisch
    Russland|der Russe|die Russin|russisch|Russisch
    die Ukraine|der Ukrainer|die Ukrainerin|ukrainisch|Ukrainisch
    die Türkei|der Türke|die Türkin|türkisch|Türkisch`);

  /* česká místa německy */
  const czech = rows(`
    Tschechien|Česko
    Böhmen|Čechy
    Mähren|Morava
    Schlesien|Slezsko
    Prag|Praha
    Brünn|Brno
    Pilsen|Plzeň
    Ostrau|Ostrava
    Olmütz|Olomouc
    Budweis|České Budějovice
    Reichenberg|Liberec
    Karlsbad|Karlovy Vary
    Marienbad|Mariánské Lázně
    Eger|Cheb
    Aussig|Ústí nad Labem
    Iglau|Jihlava
    Znaim|Znojmo
    Krumau|Český Krumlov
    Königgrätz|Hradec Králové
    Moldau|Vltava
    Elbe|Labe
    March|Morava (řeka)
    Thaya|Dyje
    Oder|Odra
    Riesengebirge|Krkonoše
    Böhmerwald|Šumava
    Erzgebirge|Krušné hory
    Schneekoppe|Sněžka`);

  const phrases = rows(`
    Ich komme aus Tschechien.|Jsem z Česka.
    Ich wohne in Prag.|Bydlím v Praze.
    Ich fahre nach Deutschland / nach Österreich.|Jedu do Německa / do Rakouska.
    Ich fahre in die Schweiz.|Jedu do Švýcarska. (země se členem: in die)
    Ich war in der Schweiz.|Byl(a) jsem ve Švýcarsku.
    Er kommt aus der Slowakei.|Je ze Slovenska.
    Wien liegt an der Donau.|Vídeň leží na Dunaji.
    Hamburg liegt im Norden Deutschlands.|Hamburk leží na severu Německa.
    München ist die Hauptstadt von Bayern.|Mnichov je hlavní město Bavorska.
    Österreich grenzt an Tschechien.|Rakousko sousedí s Českem.
    Die Zugspitze ist der höchste Berg Deutschlands.|Zugspitze je nejvyšší hora Německa.
    Deutschland hat etwa 83 Millionen Einwohner.|Německo má asi 83 milionů obyvatel.
    Im Süden gibt es die Alpen.|Na jihu jsou Alpy.
    Die Schweiz hat vier Landessprachen.|Švýcarsko má čtyři národní jazyky.`);

  const geoWords = rows(`
    das Land, die Länder|země, stát
    das Bundesland|spolková země
    der Kanton|kanton
    die Hauptstadt|hlavní město
    die Grenze|hranice
    der Nachbar / das Nachbarland|soused / sousední země
    der Einwohner|obyvatel
    die Fläche|rozloha
    der Fluss|řeka
    der See|jezero
    die See / das Meer|moře
    die Insel|ostrov
    die Küste|pobřeží
    der Berg / das Gebirge|hora / pohoří
    der Gipfel|vrchol
    das Tal|údolí
    der Wald|les
    die Ebene|rovina, nížina
    der Gletscher|ledovec
    der Norden / Süden / Osten / Westen|sever / jih / východ / západ
    nördlich von|severně od
    liegen an + Dat.|ležet na (řece, moři)
    grenzen an + Akk.|sousedit s
    fließen|téct
    münden in + Akk.|ústit do`);

  return { countries, other, people, history, holidays, variants, nations, czech, phrases, geoWords };
})();

/* Témata zeměpisu (stránky /zemepis/t/…) */
window.GEO_TOPICS = [
  { id: 'nemcina-v-zemich', icon: 'message', title: 'Němčina v Rakousku a ve Švýcarsku', summary: 'Paradeiser, Grüezi, Velo: slova, která se liší podle země.' },
  { id: 'obyvatele', icon: 'users', title: 'Země, obyvatelé a jazyky', summary: 'der Österreicher, die Französin, in die Schweiz.' },
  { id: 'cesko-nemecky', icon: 'pin', title: 'Česko německy', summary: 'Prag, Brünn, Moldau, Riesengebirge a další.' },
  { id: 'svatky', icon: 'gift', title: 'Svátky a tradice', summary: 'Advent, Nikolaus, Fasching, Oktoberfest, St. Martin.' },
  { id: 'historie', icon: 'clock', title: 'Historie v kostce', summary: 'Od Karla Velikého po sjednocení Německa.' },
  { id: 'osobnosti', icon: 'star', title: 'Slavné osobnosti', summary: 'Goethe, Mozart, Kafka, Einstein, Federer.' },
  { id: 'slovicka', icon: 'globe', title: 'Zeměpisná slovíčka a věty', summary: 'der Fluss, die Grenze, liegen an, grenzen an.' },
  { id: 'dalsi-oblasti', icon: 'landmark', title: 'Kde dalšího se mluví německy', summary: 'Jižní Tyrolsko, Východní Belgie, Alsasko.' }
];

;
/* js/data/zemepis-plus.js */
/* Rozšíření zeměpisu: další města, fakta, osobnosti, svátky a slovíčka */
(() => {
  const G = window.GEO; if (!G) return;
  const rows = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
  const add = (arr, s) => arr.push(...rows(s));
  const C = id => G.countries.find(c => c.id === id);

  add(C('nemecko').cities, `
    Bremen|Brémy|hanzovní město, Brémští muzikanti
    Hannover|Hannover|hlavní město Dolního Saska, veletrhy
    Essen|Essen|Porúří, bývalé centrum těžby uhlí, Zollverein (UNESCO)
    Dortmund|Dortmund|fotbal (Borussia Dortmund), pivo
    Freiburg im Breisgau|Freiburg|„zelené město“ v Černém lese, univerzita
    Potsdam|Postupim|zámek Sanssouci, Postupimská konference 1945
    Weimar|Výmar|Goethe a Schiller, Bauhaus, Výmarská republika
    Rostock|Rostock|přístav u Baltského moře
    Regensburg|Řezno|středověké staré město, Kamenný most přes Dunaj
    Aachen|Cáchy|sídlo Karla Velikého, katedrála (UNESCO)`);
  add(C('nemecko').nature, `
    Národní parky|Bayerischer Wald (nejstarší, 1970), Sächsische Schweiz, Wattenmeer (Waddenské moře, UNESCO), Harz
    Kanál|Nord-Ostsee-Kanal (Kielský průplav) – nejfrekventovanější umělá vodní cesta na světě`);
  C('nemecko').trivia.push(
    'Berlín je hlavním městem znovu od roku 1990, vláda se z Bonnu přestěhovala v roce 1999.',
    'Kolínská katedrála se stavěla přes 600 let (1248–1880).',
    'Německo má nejvíc obyvatel z celé EU a je její největší ekonomikou.',
    'Na Velikonoce, Vánoce i Silvestr má většina obchodů v Německu zavřeno, v neděli také.',
    'Nejvyšší budova Německa je Commerzbank Tower ve Frankfurtu, nejvyšší stavba berlínská televizní věž (368 m).');

  add(C('rakousko').cities, `
    Bregenz|Bregenz|hlavní město Vorarlberska, festival na jezerní scéně
    Eisenstadt|Eisenstadt|hlavní město Burgenlandu, skladatel Joseph Haydn
    St. Pölten|Sankt Pölten|nejmladší zemské hlavní město (od 1986)
    Melk|Melk|barokní klášter nad Dunajem
    Kitzbühel|Kitzbühel|lyžování, závod Hahnenkamm
    Wels|Wels|druhé největší město Horních Rakous
    Villach|Beljak|Korutany, blízko hranic s Itálií a Slovinskem`);
  add(C('rakousko').nature, `
    Národní parky|Hohe Tauern (největší ve střední Evropě), Neusiedler See – Seewinkel, Donau-Auen, Thayatal (navazuje na české Podyjí)
    Vinařské oblasti|Wachau, Weinviertel, Burgenland, Steiermark`);
  C('rakousko').trivia.push(
    'Habsburkové vládli z Vídně přes 600 let, Marie Terezie byla i českou královnou.',
    'Vídeň pravidelně vyhrává žebříčky měst s nejvyšší kvalitou života.',
    'Rakouský Silvestr patří Vídeňským filharmonikům: jejich Novoroční koncert sleduje celý svět.',
    'Rakousko a Česko spojuje přes 460 km společné hranice.',
    'Vídeňská kavárenská kultura je zapsaná na seznamu nehmotného dědictví UNESCO v Rakousku.');

  add(C('svycarsko').cities, `
    Winterthur|Winterthur|šesté největší město, průmysl a muzea
    St. Gallen|St. Gallen|klášterní knihovna (UNESCO)
    Lugano|Lugano|italsky mluvící Ticino, jezero Lugano
    Interlaken|Interlaken|mezi dvěma jezery, výchozí bod do Alp (Jungfrau)
    Montreux|Montreux|jazzový festival u Ženevského jezera
    Grindelwald|Grindelwald|horská vesnice pod Eigerem`);
  add(C('svycarsko').nature, `
    Národní park|Schweizerischer Nationalpark v Graubündenu (jediný, od 1914)
    Ledovec|Aletschgletscher – největší ledovec v Alpách (UNESCO)`);
  C('svycarsko').trivia.push(
    'Švýcarsko nemá jednu hlavu státu: sedmičlenná vláda (Bundesrat) se rozhoduje společně.',
    'V Ženevě sídlí CERN, kde vznikl World Wide Web (1989).',
    'Švýcarsko má jednu z nejhustších železničních sítí a vlaky jezdí na minutu přesně.',
    'Ženy získaly ve Švýcarsku volební právo na celostátní úrovni až v roce 1971.',
    'Švýcarská garda chrání papeže ve Vatikánu už od roku 1506.');

  add(C('lichtenstejnsko').nature, `
    Pohoří|Rätikon (část Alp)
    Lyžování|Malbun – jediné lyžařské středisko země`);
  C('lichtenstejnsko').trivia.push(
    'Lichtenštejnsko je šestá nejmenší země světa.',
    'Je to jedna z mála zemí, kde je víc registrovaných firem než obyvatel.',
    'Celou zemi lze projet autem asi za půl hodiny.');

  add(C('lucembursko').nature, `
    Údolí|Müllerthal – „Malé lucemburské Švýcarsko“ se skalami
    Víno|Údolí Mosely – suchá bílá vína a crémant`);
  C('lucembursko').trivia.push(
    'Lucemburk je spolu s Bruselem a Štrasburkem jedním ze tří sídel institucí EU.',
    'Většina obyvatel mluví třemi i čtyřmi jazyky: lucembursky, francouzsky, německy a často i anglicky.',
    'Staré město a opevnění Lucemburku jsou na seznamu UNESCO.');

  add(G.people, `
    Joseph Haydn|1732–1809|Österreich|skladatel, autor melodie dnešní německé hymny
    Franz Schubert|1797–1828|Österreich|skladatel písní, Nedokončená symfonie
    Richard Wagner|1813–1883|Deutschland|operní skladatel, festival v Bayreuthu
    Gregor Mendel|1822–1884|Česko|zakladatel genetiky, působil v Brně a psal německy
    Rainer Maria Rilke|1875–1926|Česko|básník narozený v Praze
    Bertha von Suttner|1843–1914|Österreich|první žena s Nobelovou cenou míru, narozená v Praze
    Thomas Mann|1875–1955|Deutschland|spisovatel (Buddenbrookovi), Nobelova cena
    Hermann Hesse|1877–1962|Deutschland / Schweiz|spisovatel (Siddhártha, Stepní vlk)
    Max Planck|1858–1947|Deutschland|fyzik, kvantová teorie
    Wilhelm Conrad Röntgen|1845–1923|Deutschland|objevil rentgenové záření
    Hildegard von Bingen|1098–1179|Deutschland|abatyše, lékařka a skladatelka
    Marlene Dietrich|1901–1992|Deutschland|herečka a zpěvačka
    Konrad Adenauer|1876–1967|Deutschland|první spolkový kancléř
    Paracelsus|1493–1541|Schweiz|lékař a alchymista`);

  add(G.history, `
    1386|Založena univerzita v Heidelbergu
    1555|Augsburský náboženský mír
    1740–1780|Vláda Marie Terezie
    1848|Revoluce v německých zemích a v Rakousku
    1919|Výmarská republika a Saint-Germainská smlouva
    1957|Římské smlouvy: Německo a Lucembursko zakládají EHS
    1972|Olympijské hry v Mnichově
    2004|Česko vstupuje do EU, hranice s Německem a Rakouskem se otevírají
    2007|Česko vstupuje do Schengenu, konec kontrol na hranicích
    2014|Německo vyhrává mistrovství světa ve fotbale (Brazílie)`);

  add(G.holidays, `
    Fronleichnam|květen nebo červen (čtvrtek)|Boží tělo, procesí; svátek v katolických oblastech
    Christi Himmelfahrt|40 dní po Velikonocích|Nanebevstoupení Páně, v Německu i „Vatertag“
    Allerheiligen|1. 11.|Všech svatých, návštěva hřbitovů; svátek na jihu
    Reformationstag|31. 10.|Den reformace, svátek v protestantských zemích
    Almabtrieb|září|slavnostní sehnání krav z hor, krávy ozdobené květinami
    Krampuslauf|začátek prosince|průvody čertů Krampusů v Rakousku a Bavorsku
    Sechseläuten|duben|curyšský jarní svátek, pálení sněhuláka Böögg
    Walpurgisnacht|30. 4.|Valpuržina noc, slavnosti v pohoří Harz`);

  add(G.variants, `
    Brathähnchen|Brathendl / Grillhendl|Poulet|pečené kuře
    Meerrettich|Kren|Meerrettich|křen
    Stuhl|Sessel|Stuhl|židle
    Sessel|Fauteuil|Sessel / Fauteuil|křeslo
    Tischler|Tischler|Schreiner|truhlář
    Sprudel|Soda / Mineralwasser|Mineralwasser|minerálka
    Frikadelle|Fleischlaibchen|Hacktätschli|karbanátek
    Mülleimer|Mistkübel|Kübel / Abfalleimer|odpadkový koš
    Kneipe|Beisl|Beiz|hospoda
    Ausweis|Ausweis|Identitätskarte (ID)|průkaz
    Handy|Handy|Natel / Handy|mobil
    Topf|Häfen|Pfanne / Topf|hrnec
    zu Hause|daheim|daheim|doma`);

  add(G.czech, `
    Mährisch-Ostrau|Moravská Ostrava
    Troppau|Opava
    Teplitz|Teplice
    Gablonz|Jablonec nad Nisou
    Leitmeritz|Litoměřice
    Kuttenberg|Kutná Hora
    Pardubitz|Pardubice
    Komotau|Chomutov
    Brüx|Most
    Trautenau|Trutnov
    Nikolsburg|Mikulov
    Joachimsthal|Jáchymov
    Iser|Jizera
    Eger (Fluss)|Ohře
    Altvatergebirge|Jeseníky`);

  add(G.geoWords, `
    die Halbinsel|poloostrov
    die Bucht|záliv, zátoka
    die Mündung|ústí
    die Quelle|pramen
    der Kanal|průplav, kanál
    der Pass|průsmyk
    die Hochebene|náhorní plošina
    der Vulkan|sopka
    die Landschaft|krajina
    die Region|oblast
    die Bevölkerung|obyvatelstvo
    dicht besiedelt|hustě osídlený
    die Himmelsrichtung|světová strana`);

  add(G.phrases, `
    Der Rhein fließt in die Nordsee.|Rýn se vlévá do Severního moře.
    Die Elbe entspringt in Tschechien.|Labe pramení v Česku.
    Bayern ist das größte Bundesland.|Bavorsko je největší spolková země.
    Die Schweiz ist kein Mitglied der EU.|Švýcarsko není členem EU.
    Liechtenstein liegt zwischen der Schweiz und Österreich.|Lichtenštejnsko leží mezi Švýcarskem a Rakouskem.
    In Luxemburg spricht man drei Sprachen.|V Lucembursku se mluví třemi jazyky.
    Wien ist die Hauptstadt Österreichs.|Vídeň je hlavní město Rakouska.`);

  add(G.other, `
    Namibie|Namibie|němčina je jazyk menšiny, německé názvy měst (Lüderitz, Swakopmund)
    Jižní Amerika|Brazílie, Argentina, Chile, Paraguay|potomci německých přistěhovalců, např. dialekt Riograndenser Hunsrückisch
    USA|USA|Amišové v Pensylvánii mluví „Pennsylvania Dutch“, starou formou němčiny`);
})();

;
/* js/data/zemepis-jednoduse.js */
/* Zeměpis jednoduše: krátké věty, kterým rozumí dítě i dospělý, a mapa každé země.
 * lines: [ikona, text]; map: [západ, jih, východ, sever] (bbox pro OpenStreetMap), pin: [šířka, délka] hlavního města */
window.GEO_SIMPLE = {
  overview: {
    map: [2.5, 45.6, 17.6, 55.2],
    lines: [
      ['globe', 'Německy se mluví v pěti zemích, které leží hned vedle sebe uprostřed Evropy.'],
      ['pin', 'Německo a Rakousko jsou naši sousedé. Do Německa to máme z Prahy autem asi dvě hodiny.'],
      ['users', 'Dohromady tam žije přes 100 milionů lidí. To je skoro desetkrát víc než u nás v Česku.'],
      ['sparkle', 'Dvě z těch zemí jsou tak malé, že je projedete autem za necelou hodinu: Lichtenštejnsko a Lucembursko.'],
    ],
  },
  nemecko: {
    map: [5.6, 47.2, 15.3, 55.1], pin: [52.52, 13.405],
    lines: [
      ['pin', 'Německo je náš soused. Leží na sever a na západ od Česka.'],
      ['layers2', 'Je to velká země, asi čtyřikrát a půlkrát větší než Česko.'],
      ['users', 'Žije tam asi 83 milionů lidí. To je osmkrát víc než u nás.'],
      ['landmark', 'Hlavní město je Berlín. Žije v něm skoro třikrát víc lidí než v Praze.'],
      ['euro', 'Platí se tam eurem, stejně jako na Slovensku.'],
      ['leaf', 'Na severu je moře a pláže, na jihu vysoké hory, kterým se říká Alpy.'],
      ['message', 'Ahoj se tam řekne „Hallo“ a děkuji se řekne „Danke“.'],
      ['sparkle', 'Němci mají rádi chleba. Peče se tam přes 3 000 druhů!'],
    ],
  },
  rakousko: {
    map: [9.3, 46.3, 17.3, 49.1], pin: [48.208, 16.373],
    lines: [
      ['pin', 'Rakousko je náš soused na jihu. Z Brna do Vídně je to autem jen asi hodina a půl.'],
      ['layers2', 'Je skoro stejně velké jako Česko.'],
      ['users', 'Žije tam asi 9 milionů lidí, tedy o něco méně než u nás.'],
      ['landmark', 'Hlavní město je Vídeň. Kdysi tam vládli císaři a dodnes tam stojí krásné zámky.'],
      ['euro', 'Platí se tam eurem.'],
      ['leaf', 'Velkou část země zabírají hory. V zimě se tam hodně lyžuje.'],
      ['message', 'Místo „Hallo“ tam lidé často říkají „Servus“ nebo „Grüß Gott“.'],
      ['sparkle', 'Narodil se tam slavný skladatel Mozart. Jeho město Salcburk je plné hudby.'],
    ],
  },
  svycarsko: {
    map: [5.8, 45.75, 10.6, 47.9], pin: [46.948, 7.447],
    lines: [
      ['pin', 'Švýcarsko leží v horách, kousek pod Německem. S Českem nesousedí.'],
      ['layers2', 'Je asi o polovinu menší než Česko.'],
      ['users', 'Žije tam asi 9 milionů lidí.'],
      ['landmark', 'Hlavní město je Bern. Největší město je ale Curych.'],
      ['euro', 'Neplatí se tam eurem, ale švýcarským frankem.'],
      ['message', 'Mluví se tam čtyřmi jazyky: německy, francouzsky, italsky a rétorománsky. Ahoj se německy řekne „Grüezi“.'],
      ['leaf', 'Jsou tam vysoké hory s ledovci a spousta čistých jezer.'],
      ['sparkle', 'Švýcarsko je známé čokoládou, sýrem s dírami a hodinkami.'],
    ],
  },
  lichtenstejnsko: {
    map: [9.35, 47.0, 9.75, 47.3], pin: [47.141, 9.521],
    lines: [
      ['pin', 'Lichtenštejnsko je malinká země mezi Švýcarskem a Rakouskem.'],
      ['layers2', 'Je menší než Praha. Celé ho projedete autem asi za půl hodiny.'],
      ['users', 'Žije tam jen asi 40 tisíc lidí, to je jako jedno menší české město.'],
      ['landmark', 'Hlavní město je Vaduz. Na kopci nad ním stojí hrad, kde bydlí kníže.'],
      ['euro', 'Platí se tam švýcarským frankem.'],
      ['leaf', 'Je tam řeka Rýn a kolem dokola hory.'],
      ['sparkle', 'Knížata z Lichtenštejna dřív žila i u nás. Patřil jim třeba zámek Lednice na jižní Moravě.'],
    ],
  },
  lucembursko: {
    map: [5.6, 49.4, 6.6, 50.2], pin: [49.611, 6.13],
    lines: [
      ['pin', 'Lucembursko je malá země mezi Německem, Francií a Belgií.'],
      ['layers2', 'Je menší než Liberecký kraj. Projedete ho autem asi za hodinu.'],
      ['users', 'Žije tam asi 670 tisíc lidí, to je asi jako Brno a Ostrava dohromady.'],
      ['landmark', 'Hlavní město se jmenuje stejně jako země: Lucemburk.'],
      ['euro', 'Platí se tam eurem.'],
      ['message', 'Lidé tam mluví lucembursky, německy i francouzsky. Ahoj se řekne „Moien“.'],
      ['sparkle', 'Český král a císař Karel IV. pocházel z rodu Lucemburků.'],
    ],
  },
};

;
/* js/data/testy.js */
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

;
/* js/data/clanky.js */
/* Články pro lidi, kteří hledají, jak a kde se učit němčinu (vyhledávače).
   A({ id, title, h1, desc, lead, html }) – html je obyčejné HTML, odkazy vedou na stránky webu. */
(() => {
  const list = (window.LF = window.LF || {}).articles = [];
  const A = o => list.push(o);
  const cta = `<div class="art-cta"><a class="btn primary" href="/test-urovne">Zjistit svoji úroveň</a><a class="btn" href="/gramatika">Začít s gramatikou</a></div>`;

  A({
    id: 'aplikace-na-nemcinu',
    title: 'Aplikace a weby na učení němčiny: co opravdu funguje',
    desc: 'Srovnání, jak se učit němčinu přes aplikace a weby: Duolingo a podobné aplikace, weby s gramatikou v češtině, videa a doučování. Co se hodí na začátek a co na maturitu nebo práci.',
    lead: 'Aplikací na jazyky je spousta a každá umí něco jiného. Tady je přehled, jak je zkombinovat, aby ses opravdu domluvil(a).',
    html: `
<h2>Aplikace s krátkými lekcemi (Duolingo a podobné)</h2>
<p>Duolingo a podobné aplikace jsou skvělé na každodenní návyk. Lekce trvá pár minut, aplikace tě hlídá sérií dní a slovíčka opakuje. Hodí se hlavně na začátek a na udržení kontaktu s jazykem.</p>
<p>Slabší bývá vysvětlení gramatiky. Naučíš se věty, ale často nevíš, proč je tam zrovna <i>den</i> a ne <i>der</i>. U němčiny, kde jsou pády, členy a slovosled, to brzy začne chybět.</p>
<h2>Weby s gramatikou vysvětlenou česky</h2>
<p>Tady dává smysl <a href="/gramatika">LangFanatic</a>: každé téma je vysvětlené česky, s tabulkou, příklady a hned s cvičením. Je tu přes 17 000 <a href="/slovicka">slovíček podle témat</a> s výslovností, <a href="/situace">dialogy ze života</a> a <a href="/testy">testy jako u maturity</a>. Je to zdarma a jde to v mobilu i v počítači.</p>
<h2>Videa, seriály a podcasty</h2>
<p>Od úrovně A2 pomáhá poslouchat. Krátká videa s titulky, německé seriály nebo podcasty pro studenty. Rozumět všemu nemusíš, stačí si zvykat na rychlost a melodii jazyka.</p>
<h2>Doučování a mluvení</h2>
<p>Žádná aplikace tě nenaučí mluvit tak dobře jako rozhovor s člověkem. Pokud se chystáš do práce v Německu nebo k maturitě, vyplatí se aspoň pár hodin s někým, kdo tě opraví. <a href="/kalendar">První hodina doučování na LangFanatic je zdarma.</a></p>
<h2>Jak to zkombinovat</h2>
<ol><li>Každý den 10 minut slovíčka (aplikace nebo <a href="/cviceni/opakovani">opakování na LangFanatic</a>).</li><li>Dvakrát týdně jedno téma gramatiky s cvičením.</li><li>Jednou týdně něco poslechnout nebo přečíst.</li><li>Jednou za čas si to vyzkoušet v rozhovoru.</li></ol>`
  });

  A({
    id: 'alternativa-k-duolingu',
    title: 'Alternativa k Duolingu pro Čechy: němčina vysvětlená česky',
    desc: 'Hledáš alternativu k Duolingu na němčinu? LangFanatic je zdarma, vysvětluje gramatiku česky, má 17 000+ slovíček s výslovností, hry, testy jako u maturity a doučování.',
    lead: 'Duolingo je fajn na návyk, ale u němčiny lidi často narazí na gramatiku. Pokud chceš rozumět tomu, proč se co říká, zkus to jinak.',
    html: `
<h2>Proč lidi hledají něco jiného</h2>
<ul><li>Chtějí, aby jim někdo gramatiku vysvětlil česky.</li><li>Potřebují konkrétní cíl: maturitu, zkoušku Goethe nebo práci v Německu.</li><li>Chtějí slovíčka podle témat, která opravdu použijí.</li></ul>
<h2>Co najdeš na LangFanatic</h2>
<ul>
<li><a href="/gramatika">Gramatika A1 až B2</a> česky: členy, pády, perfektum, slovosled, vedlejší věty a další, vždy s tabulkou a cvičením.</li>
<li><a href="/slovicka">Přes 17 000 slovíček</a> v 90 tématech s výslovností a kartičkami.</li>
<li><a href="/situace">Situace ze života</a>: u doktora, na úřadě, v práci, v restauraci.</li>
<li><a href="/hry">Hry</a>: pexeso, der/die/das na čas a slovní fotbal proti počítači, se žebříčkem.</li>
<li><a href="/testy">Didaktické testy</a> s poslechem a vyhodnocením a <a href="/materialy">PDF učebnice</a> ke stažení.</li>
<li>Série dní, XP a <a href="/pokrok">přehled pokroku</a> jako v aplikaci.</li>
</ul>
<h2>Můžu používat obojí?</h2>
<p>Klidně. Hodně lidí dělá v aplikaci denní lekci a na LangFanatic si dohledá a procvičí gramatiku, kterou v aplikaci nepochopili. Začni <a href="/test-urovne">rozřazovacím testem</a>, za 5 až 10 minut zjistíš, kde začít.</p>`
  });

  A({
    id: 'jak-se-naucit-nemecky',
    title: 'Jak se naučit německy: plán od nuly do B1',
    desc: 'Jak se naučit německy rychle a bez stresu: praktický plán od úplných začátků až po úroveň B1. Co se učit nejdřív, kolik času to zabere a jak si to procvičovat zdarma online.',
    lead: 'Za rok pravidelného učení se dá dostat z nuly na B1, tedy domluvit se v běžných situacích. Rozhoduje pravidelnost víc než talent.',
    html: `
<h2>1. Zjisti, kde jsi</h2>
<p>Pokud jsi němčinu měl(a) ve škole, nezačínej úplně od nuly. <a href="/test-urovne">Rozřazovací test</a> ti za pár minut řekne, jestli jsi na A1, A2, B1 nebo B2.</p>
<h2>2. A1: základy (zhruba 2 až 3 měsíce)</h2>
<p>Výslovnost, čísla, představení se, <a href="/gramatika">časování sloves</a>, členy der, die, das a slovosled. Ke každému tématu se nauč 20 až 30 slovíček, třeba <a href="/slovicka">jídlo, rodina nebo bydlení</a>.</p>
<h2>3. A2: běžný život (3 až 4 měsíce)</h2>
<p>Perfektum, způsobová slovesa, předložky se 3. a 4. pádem. Procvičuj <a href="/situace">situace</a> jako nákup, lékař nebo cesta vlakem.</p>
<h2>4. B1: domluvíš se (4 až 6 měsíců)</h2>
<p>Vedlejší věty, préteritum, přídavná jména se skloňováním. V tuhle chvíli už pomáhá hodně poslouchat a mluvit.</p>
<h2>Kolik času denně?</h2>
<p>Stačí 15 až 30 minut, ale každý den. Pomáhá mít sérii dní, proto ji LangFanatic počítá. Slovíčka si opakuj v <a href="/cviceni/opakovani">opakování</a>, které ti ukáže přesně ta, která zapomínáš.</p>
<h2>Nejčastější chyby</h2>
<ul><li>Učit se slovíčka bez členu. Vždy <i>der Tisch</i>, ne jen <i>Tisch</i>.</li><li>Jen číst a nemluvit. Čti nahlas a používej výslovnost u slovíček.</li><li>Přeskakovat gramatiku. Bez pádů se v němčině daleko nedostaneš.</li></ul>`
  });

  A({
    id: 'nemcina-online-zdarma',
    title: 'Němčina online zdarma: kde se učit a co všechno jde',
    desc: 'Němčina online zdarma pro Čechy: gramatika, slovíčka s výslovností, dialogy, cvičení, hry, testy a PDF pracovní listy. Od A1 do B2, v mobilu i v počítači.',
    lead: 'Na němčinu nepotřebuješ drahý kurz. Online se dá zdarma naučit hodně, když víš, kde a jak.',
    html: `
<h2>Co se dá zdarma naučit online</h2>
<ul>
<li><b>Gramatika</b>: na LangFanatic je 59 témat od A1 do B2, česky a s cvičením. <a href="/gramatika">Přehled gramatiky</a></li>
<li><b>Slovíčka</b>: přes 17 000 slov podle témat, s výslovností a kartičkami. <a href="/slovicka">Slovíčka</a></li>
<li><b>Dialogy</b>: situace ze života, které si můžeš pustit nahlas. <a href="/situace">Situace</a></li>
<li><b>Procvičování</b>: náhodné testy, opakování chyb a <a href="/slovesa">tabulka sloves</a>.</li>
<li><b>Hry</b>: <a href="/hry">pexeso, členy na čas a slovní fotbal</a>.</li>
</ul>
<h2>S účtem zdarma navíc</h2>
<p>Po registraci (zdarma, i přes Google) se ti ukládá pokrok na mobilu i v počítači a máš přístup k <a href="/testy">didaktickým testům</a> a <a href="/materialy">učebnicím a pracovním listům v PDF</a>.</p>
<h2>Kdy se vyplatí zaplatit</h2>
<p>Hlavně za mluvení s člověkem. Na LangFanatic je <a href="/kalendar">první hodina doučování zdarma</a>, další stojí 250 Kč / 10 €.</p>`
  });

  A({
    id: 'nemcina-pro-praci-v-nemecku',
    title: 'Němčina pro práci v Německu a Rakousku',
    desc: 'Jedeš pracovat do Německa nebo Rakouska? Jaká němčina se hodí do práce, na úřad a k doktorovi, a jak se ji rychle naučit online zdarma. Fráze, slovíčka a dialogy česky.',
    lead: 'Do práce v Německu nepotřebuješ dokonalou gramatiku. Potřebuješ rozumět pokynům, domluvit se s kolegy a zvládnout úřady.',
    html: `
<h2>Co se naučit jako první</h2>
<ol><li>Představit se a říct, co umíš a odkud jsi.</li><li>Čísla, čas a dny v týdnu, kvůli směnám.</li><li>Slovíčka z tvého oboru: nářadí, sklad, kuchyně, péče.</li><li>Fráze typu „Können Sie das bitte wiederholen?“ a „Ich habe das nicht verstanden.“</li></ol>
<h2>Situace, které tě čekají</h2>
<p>Na LangFanatic najdeš <a href="/situace">dialogy ze života</a> s českým překladem a výslovností: pohovor, první den v práci, lékař, úřad, banka, hledání bytu. Pusť si je nahlas a opakuj po nich.</p>
<h2>Z vlastní zkušenosti</h2>
<p>Web dělá David, který skoro tři roky pracuje v Německu. Když tam jel poprvé, skoro se nedomluvil. Proto je tu důraz na věci, které v práci opravdu použiješ. <a href="/o-projektu">Víc o projektu</a></p>
<h2>Rychlá cesta</h2>
<p>Udělej si <a href="/test-urovne">rozřazovací test</a>, pak každý den jedno téma slovíček a jednu situaci. Pokud potřebuješ rychle mluvit, <a href="/kalendar">první hodina doučování je zdarma</a>.</p>`
  });

  A({
    id: 'maturita-z-nemciny',
    title: 'Maturita z němčiny: jak se připravit online',
    desc: 'Příprava na maturitu z němčiny online zdarma: didaktické testy s poslechem a čtením, gramatika B1 česky, slovíčka podle témat a pracovní listy v PDF s klíčem.',
    lead: 'Maturita z němčiny je na úrovni B1. Kdo zvládá gramatiku B1, má dost slovíček a je zvyklý na formát testu, nemusí se bát.',
    html: `
<h2>Didaktický test</h2>
<p>Má části na poslech, čtení s porozuměním a jazykové prostředky. Nejlíp se na něj připravíš tak, že si formát vyzkoušíš. Na LangFanatic jsou <a href="/testy">testy ve stylu maturity</a> s časomírou a na konci vidíš, co máš dobře, co špatně a proč.</p>
<h2>Gramatika, která se na maturitě opakuje</h2>
<ul><li>Pády a předložky</li><li>Perfektum a préteritum</li><li>Vedlejší věty a slovosled</li><li>Skloňování přídavných jmen</li><li>Konjunktiv II a pasivum</li></ul>
<p>Všechno najdeš v <a href="/gramatika">gramatice A1 až B2</a> česky a s cvičením.</p>
<h2>Slovíčka k maturitním tématům</h2>
<p>Rodina, bydlení, škola, práce, cestování, zdraví, životní prostředí. <a href="/slovicka">Slovíčka podle témat</a> mají výslovnost i kartičky.</p>
<h2>Ústní část</h2>
<p>Tady nejvíc pomůže mluvit. <a href="/kalendar">První hodina doučování je zdarma</a> a dá se zaměřit přímo na maturitní témata.</p>
<h2>Na tisk</h2>
<p><a href="/materialy">Pracovní listy a učebnice v PDF</a> s klíčem, zdarma po registraci.</p>`
  });

  A({
    id: 'nemcina-pro-zacatecniky',
    title: 'Němčina pro začátečníky online zdarma: kde začít a co dělat první týden',
    desc: 'Němčina pro začátečníky zdarma a online: co se naučit jako první, v jakém pořadí jít na gramatiku a slovíčka a jak to stihnout za 15 minut denně. Česky a od nuly.',
    lead: 'Úplně od nuly? Nejtěžší je první týden. Tady je přesně, co dělat, ať se nezasekneš hned na začátku.',
    html: `
<h2>Začni výslovností a pár větami</h2>
<p>Na začátku nemusíš znát všechny pády. Potřebuješ se umět pozdravit, představit a zeptat se, jak se má druhý. Začni situací <a href="/situace/seznameni">Seznámení na party</a>: pusť si dialog nahlas a opakuj po něm. Němčina se čte skoro tak, jak se píše, takže výslovnost chytneš rychle.</p>
<h2>Plán na první týden (15 minut denně)</h2>
<ol>
<li><b>1. den:</b> <a href="/slovicka/pozdravy">pozdravy a fráze</a>, stačí prvních 20.</li>
<li><b>2. den:</b> <a href="/gramatika/sein-zajmena">zájmena a sloveso sein</a> (ich bin, du bist…).</li>
<li><b>3. den:</b> <a href="/gramatika/casovani">časování pravidelných sloves</a>, tedy koncovky -e, -st, -t.</li>
<li><b>4. den:</b> <a href="/gramatika/cleny-rod">členy der, die, das</a> a <a href="/gramatika/jak-poznat-rod">jak poznat rod</a>.</li>
<li><b>5. den:</b> <a href="/gramatika/cisla">čísla</a> a <a href="/slovicka/rodina">rodina</a>.</li>
<li><b>6. den:</b> <a href="/gramatika/w-otazky">otázky</a> (wer, was, wo…) a <a href="/gramatika/slovosled">slovosled</a>.</li>
<li><b>7. den:</b> zopakuj si všechno v <a href="/cviceni">procvičování</a> a zahraj si <a href="/hry">hru</a>.</li>
</ol>
<h2>Nejčastější chyby začátečníků</h2>
<ul>
<li>Učí se slovíčka bez členu. Vždycky se uč <i>der Tisch</i>, ne jen <i>Tisch</i>.</li>
<li>Chtějí všechno naráz. Lepší je 15 minut každý den než dvě hodiny v neděli.</li>
<li>Bojí se mluvit. Dialogy čti nahlas, i když tě nikdo neslyší.</li>
</ul>
<h2>Nevíš, jestli jsi úplný začátečník?</h2>
<p>Udělej si <a href="/test-urovne">rozřazovací test</a>. Za pár minut ukáže, jestli začít na A1, nebo můžeš skočit dál.</p>`
  });

  A({
    id: 'nemcina-pro-samouky',
    title: 'Němčina pro samouky: jak se ji naučit sám a nevzdat to',
    desc: 'Jak se naučit německy sám, bez kurzu a zdarma. Co funguje, co ne, kolik času to zabere a jak si udržet motivaci. Praktické tipy od člověka, který to sám zažil.',
    lead: 'Sám se němčinu naučit jde. Já jsem to tak dělal taky. Jen to chce systém a trochu trpělivosti.',
    html: `
<h2>Co funguje</h2>
<ul>
<li><b>Krátce a každý den.</b> Co často opakuješ, pamatuješ si líp než to, co se naučíš za jeden dlouhý večer. Na LangFanatic ti web sám připomene slovíčka, která je potřeba zopakovat.</li>
<li><b>Gramatika až když ji potřebuješ.</b> Nejdřív věty, pak pravidlo, proč to tak je. Každé <a href="/gramatika">téma gramatiky</a> má krátký výklad česky a hned cvičení.</li>
<li><b>Mluvit nahlas.</b> Pusť si <a href="/situace">dialog ze života</a> a opakuj po něm. Zní to hloupě, ale funguje to.</li>
<li><b>Číst a poslouchat věci, které tě baví.</b> Seriál s německými titulky, písničky, YouTube o tom, co tě zajímá.</li>
</ul>
<h2>Co nefunguje</h2>
<ul>
<li>Přepisovat si celé tabulky skloňování do sešitu a nikdy je nepoužít.</li>
<li>Stahovat desátou aplikaci místo toho, abys tu jednu pořádně používal(a).</li>
<li>Čekat, až budeš „připravený(á)“ mluvit. Nikdy nebudeš, tak začni hned.</li>
</ul>
<h2>Kolik to trvá</h2>
<p>Když se učíš zhruba půl hodiny denně, za 3 až 4 měsíce zvládneš A1, za rok se dá dostat na B1. Podrobný plán je v článku <a href="/nemcina/jak-se-naucit-nemecky">Jak se naučit německy: plán od nuly do B1</a>.</p>
<h2>Když se zasekneš</h2>
<p>Zeptej se v <a href="/diskuze">diskuzi</a>, tam ti poradí ostatní, kteří se učí taky. A když si nevíš rady vůbec, je tu <a href="/kalendar">doučování 1 na 1</a>. První hodina je zdarma.</p>`
  });

  A({
    id: 'procvicovani-nemciny',
    title: 'Procvičování němčiny online zdarma: cvičení, testy a hry',
    desc: 'Procvičování němčiny zdarma a online: cvičení ke gramatice, der/die/das, slovesa, didaktické testy A1–B2 a hry se slovíčky. Vyhodnocení hned a česky.',
    lead: 'Výklad si přečteš za pět minut, ale zapamatuješ si ho, až když si ho vyzkoušíš. Tady je, kde a jak procvičovat.',
    html: `
<h2>Cvičení ke gramatice</h2>
<p>Pod každým <a href="/gramatika">tématem gramatiky</a> je deset úloh: výběr z možností, doplňování a skládání vět. Hned vidíš, co je špatně a proč. Témata, ve kterých máš pod 70 %, se ti ukážou k opakování.</p>
<h2>der, die, das a slovesa</h2>
<ul>
<li><a href="/cviceni">Trenažér členů</a>: rychle tipuješ der, die, nebo das a web ti řekne pravidlo, podle kterého se to dá poznat.</li>
<li><a href="/slovesa">Tabulka sloves</a> s préteritem a perfektem a k ní cvičení na nepravidelná slovesa.</li>
</ul>
<h2>Testy jako u maturity</h2>
<p><a href="/testy">Didaktické testy</a> mají poslech, čtení, doplňování a gramatiku, s časomírou a vyhodnocením. Hodí se před písemkou i maturitou.</p>
<h2>Hry, když už tě nic nebaví</h2>
<p><a href="/hry">Pexeso, přesmyčky, slovní fotbal a členy na čas</a>. Pár minut v tramvaji a slovíčka se učí skoro sama.</p>
<h2>Slovíčka s opakováním</h2>
<p>U každého <a href="/slovicka">tématu slovíček</a> jsou kartičky a kvíz. Co nevíš, to se ti vrátí za den, za tři dny a za týden, než si to zapamatuješ.</p>`
  });

  list.forEach(a => { a.html += cta; });
})();

;
/* js/data/faq.js */
/* Časté otázky ke gramatice a delší popisy přehledových stránek.
   Používá je aplikace i scripts/build-pages.mjs (statické HTML + strukturovaná data FAQPage). */
window.LF_FAQ = {
  'cleny-rod': [
    ['Jak poznám, jestli je slovo der, die, nebo das?', 'Rod se většinou neodvodí z češtiny, proto se učí spolu se slovem. Pomáhají koncovky: -ung, -heit, -keit, -schaft a -ion jsou vždy die, -chen a -lein vždy das, -ling a -ismus der.'],
    ['Kdy se používá ein a kdy der?', 'Ein (neurčitý člen) použiješ, když o věci mluvíš poprvé nebo je jedna z mnoha: Ich habe einen Hund. Der (určitý člen) použiješ pro konkrétní, už známou věc: Der Hund heißt Bello.'],
    ['Jaký člen má množné číslo?', 'V množném čísle mají všechna podstatná jména v 1. pádě člen die, bez ohledu na rod: der Tisch → die Tische, das Kind → die Kinder.']
  ],
  'jak-poznat-rod': [
    ['Proč je das Mädchen střední rod, když je to holka?', 'Rozhoduje koncovka, ne význam. Zdrobňující koncovka -chen dělá ze slova vždy střední rod: das Mädchen, das Brötchen, das Häuschen.'],
    ['Které koncovky mají vždy ženský rod?', 'Slova na -ung, -heit, -keit, -schaft, -ion, -tät a -ik jsou ženského rodu: die Zeitung, die Freiheit, die Freundschaft, die Station, die Universität.'],
    ['Má smysl učit se rod zpaměti?', 'Ano. Nejlíp funguje učit se každé podstatné jméno rovnou se členem a množným číslem, třeba der Tisch, die Tische. Na webu má každý člen svou barvu, takže si ho zapamatuješ i očima.']
  ],
  'akuzativ': [
    ['Kdy se v němčině používá akuzativ?', 'Akuzativ odpovídá českému 4. pádu (koho? co?). Používá se pro přímý předmět po většině sloves (haben, sehen, kaufen, brauchen), po es gibt a po předložkách für, durch, gegen, ohne, um.'],
    ['Co se v akuzativu mění?', 'Mění se jen mužský rod: der → den, ein → einen, kein → keinen. Ženský rod, střední rod a množné číslo zůstávají stejné jako v 1. pádě.'],
    ['Proč se po sein nepoužívá akuzativ?', 'Po slovesech sein, werden a heißen stojí 1. pád (nominativ), protože nejde o předmět, ale o to, kdo nebo co podmět je: Das ist der Lehrer. Er wird ein guter Arzt.']
  ],
  'dativ': [
    ['Kdy se používá dativ?', 'Dativ odpovídá českému 3. pádu (komu? čemu?). Používá se pro nepřímý předmět (Ich gebe dem Kind ein Buch), po slovesech helfen, danken, gefallen, gehören a po předložkách aus, bei, mit, nach, seit, von, zu.'],
    ['Jaké jsou členy v dativu?', 'der → dem, die → der, das → dem, množné číslo die → den. Neurčitý člen: einem, einer, einem. V množném čísle se k podstatnému jménu většinou přidává -n: mit den Kindern.'],
    ['Jak si zapamatovat předložky s dativem?', 'Pomáhá říkanka „aus, bei, mit, nach, seit, von, zu“. Po těchto předložkách je vždy dativ: mit dem Bus, nach der Arbeit, zum (= zu dem) Arzt.']
  ],
  'perfektum': [
    ['Kdy se v perfektu používá haben a kdy sein?', 'Sein se používá u sloves pohybu a změny stavu bez předmětu (fahren, gehen, kommen, einschlafen, sterben) a u sein a bleiben. Všechna ostatní slovesa mají haben: Ich habe gegessen, Ich bin gefahren.'],
    ['Jak se tvoří příčestí minulé (Partizip II)?', 'Pravidelná slovesa: ge- + kmen + -t (machen → gemacht). Nepravidelná: ge- + kmen + -en, často se změnou samohlásky (sprechen → gesprochen). Slovesa na -ieren a s neodlučitelnou předponou ge- nemají (studiert, besucht).'],
    ['Jaký je rozdíl mezi perfektem a préteritem?', 'Význam je stejný. Perfektum se používá hlavně v mluvené řeči, préteritum v psaném textu. U sein, haben a modálních sloves se préteritum (war, hatte, konnte) běžně používá i v mluvené řeči.']
  ],
  'prateritum': [
    ['Kdy se používá préteritum?', 'Préteritum je typické pro psané texty: knihy, články, zprávy a vyprávění. V mluvené řeči se místo něj používá perfektum, kromě sein, haben a modálních sloves.'],
    ['Jak se tvoří préteritum pravidelných sloves?', 'Ke kmeni se přidá -te a osobní koncovka: ich machte, du machtest, er machte, wir machten, ihr machtet, sie machten. 1. a 3. osoba jednotného čísla mají stejný tvar.'],
    ['Jak se naučit nepravidelná slovesa?', 'Nepravidelná slovesa mění kmen (gehen → ging, sehen → sah) a je potřeba se je naučit. Nejlíp ve trojici infinitiv, préteritum, perfektum. Pomůže tabulka sloves na webu.']
  ],
  'modalni': [
    ['Která slovesa jsou v němčině modální?', 'Modální slovesa jsou können (moct, umět), müssen (muset), dürfen (smět), sollen (mít povinnost), wollen (chtít) a mögen (mít rád). Patří sem i möchte (chtěl bych).'],
    ['Kam patří infinitiv s modálním slovesem?', 'Modální sloveso stojí na 2. místě a infinitiv druhého slovesa na konci věty: Ich kann heute nicht kommen. Ich muss morgen früh aufstehen.'],
    ['Jaký je rozdíl mezi müssen nicht a dürfen nicht?', 'Müssen nicht znamená „nemuset“ (Du musst nicht kommen = nemusíš přijít). Dürfen nicht znamená „nesmět“ (Du darfst nicht rauchen = nesmíš kouřit). Tady se Češi často pletou.']
  ],
  'slovosled': [
    ['Kde stojí sloveso v německé větě?', 'V oznamovací větě stojí sloveso vždy na 2. místě: Ich lerne heute Deutsch. Heute lerne ich Deutsch. Když větu začneš něčím jiným než podmětem, podmět jde až za sloveso.'],
    ['Jak se tvoří otázka bez tázacího slova?', 'Sloveso se dá na první místo: Kommst du morgen? Hast du Zeit? Odpovídá se ja, nein nebo doch.'],
    ['Co je větná závorka?', 'Když má věta dvě slovesné části, první stojí na 2. místě a druhá na konci: Ich habe gestern einen Film gesehen. Ich will morgen nach Berlin fahren.']
  ],
  'vedlejsi-vety': [
    ['Proč je po weil sloveso na konci?', 'Weil, dass, wenn, ob a další podřadicí spojky uvozují vedlejší větu. Ve vedlejší větě stojí určité sloveso vždy na konci: Ich lerne Deutsch, weil ich in Wien arbeiten will.'],
    ['Jaký je rozdíl mezi weil a denn?', 'Obě znamenají „protože“. Po weil jde sloveso na konec (weil ich müde bin), po denn je normální slovosled se slovesem na 2. místě (denn ich bin müde).'],
    ['Kdy se používá ob a kdy wenn?', 'Ob znamená „jestli“ v nepřímé otázce: Ich weiß nicht, ob er kommt. Wenn znamená „když“ nebo „jestli“ v podmínce: Wenn es regnet, bleibe ich zu Hause.']
  ],
  'wechsel': [
    ['Které předložky mají 3. i 4. pád?', 'Jsou to in, an, auf, über, unter, vor, hinter, neben a zwischen. Pád záleží na tom, jestli jde o místo, nebo o směr.'],
    ['Jak poznám, jestli použít dativ, nebo akuzativ?', 'Na otázku wo? (kde) se odpovídá dativem: Das Buch liegt auf dem Tisch. Na otázku wohin? (kam) akuzativem: Ich lege das Buch auf den Tisch.'],
    ['Proč je im Kino, ale ins Kino?', 'Im = in dem (dativ, kde: Ich bin im Kino). Ins = in das (akuzativ, kam: Ich gehe ins Kino). Je to stejné pravidlo kde/kam, jen ve stažené podobě.']
  ],
  'adj-sklonovani': [
    ['Proč mají přídavná jména v němčině různé koncovky?', 'Koncovka přídavného jména závisí na tom, co stojí před ním: určitý člen (der gute Wein), neurčitý člen (ein guter Wein), nebo nic (guter Wein). Informace o rodu a pádu musí být vidět aspoň jednou.'],
    ['Jaká je nejjednodušší pomůcka na koncovky?', 'Po určitém členu je skoro vždy -e nebo -en. Po neurčitém členu přebírá přídavné jméno koncovku, kterou člen „nemá“: ein guter Mann (-er jako der), ein gutes Kind (-es jako das).'],
    ['Skloňuje se přídavné jméno za slovesem sein?', 'Ne. Za sein, werden a bleiben je přídavné jméno bez koncovky: Der Wein ist gut. Das Wetter wird schön.']
  ],
  'konjunktiv2': [
    ['Jak se tvoří Konjunktiv II?', 'U většiny sloves se používá würde + infinitiv: Ich würde gern reisen. U sein, haben a modálních sloves se používají vlastní tvary: wäre, hätte, könnte, müsste, dürfte, sollte.'],
    ['Kdy se Konjunktiv II používá?', 'Pro nereálné podmínky (Wenn ich Zeit hätte, würde ich kommen), přání (Ich wäre gern am Meer), zdvořilé prosby (Könnten Sie mir helfen?) a rady (Du solltest mehr schlafen).'],
    ['Jak zdvořile objednat v restauraci?', 'Místo „Ich will“ se říká „Ich hätte gern …“ nebo „Ich möchte …“: Ich hätte gern ein Wasser, bitte. Zní to přirozeně a slušně.']
  ],
  'pasiv': [
    ['Jak se tvoří trpný rod v němčině?', 'Trpný rod (Vorgangspassiv) se tvoří pomocí werden + Partizip II: Das Haus wird gebaut. V minulosti: Das Haus wurde gebaut (préteritum) nebo Das Haus ist gebaut worden (perfektum).'],
    ['Jak v pasivu říct, kdo děj dělá?', 'Původce se vyjádří předložkou von + dativ: Das Buch wurde von Goethe geschrieben. U příčiny nebo prostředku se používá durch: Die Stadt wurde durch ein Erdbeben zerstört.'],
    ['Jaký je rozdíl mezi „wird geöffnet“ a „ist geöffnet“?', 'Wird geöffnet popisuje děj (právě se otevírá). Ist geöffnet popisuje stav (je otevřeno). Tomu druhému se říká stavový pasiv.']
  ],
  'zvratna': [
    ['Co jsou zvratná slovesa v němčině?', 'Slovesa se zvratným zájmenem sich, podobně jako česká slovesa se „se“ nebo „si“: sich waschen, sich freuen, sich erinnern. Zájmeno se mění podle osoby: ich wasche mich, du wäschst dich.'],
    ['Kdy je mich a kdy mir?', 'Mich (akuzativ) se používá, když ve větě není jiný předmět: Ich wasche mich. Mir (dativ) se používá, když je ve větě ještě předmět v akuzativu: Ich wasche mir die Hände.'],
    ['Jsou zvratná slovesa stejná jako v češtině?', 'Často ne. Některá česká zvratná slovesa nejsou v němčině zvratná (smát se = lachen) a naopak (sich beeilen = pospíšit si). Proto je dobré učit se je se zájmenem sich.']
  ],
  'odlucitelna': [
    ['Co jsou odlučitelná slovesa?', 'Slovesa s předponou, která se ve větě oddělí a jde na konec: aufstehen → Ich stehe um 7 Uhr auf. Typické předpony jsou an-, auf-, aus-, ein-, mit-, vor-, zu- a zurück-.'],
    ['Jak poznám, jestli je předpona odlučitelná?', 'Odlučitelné předpony jsou přízvučné (ANrufen, AUFstehen). Předpony be-, ge-, er-, ver-, zer-, ent-, emp- a miss- se nikdy neoddělují (besuchen, verstehen).'],
    ['Jak vypadá odlučitelné sloveso v perfektu?', 'Ge- se vloží mezi předponu a kmen: aufstehen → aufgestanden, einkaufen → eingekauft, anrufen → angerufen.']
  ],
  'mnozne-cislo': [
    ['Jak se tvoří množné číslo v němčině?', 'Pravidlo pro všechna slova neexistuje. Typické koncovky jsou -e (Tische), -en/-n (Frauen), -er s přehláskou (Kinder, Häuser), -s (Autos) a žádná koncovka (Lehrer). Množné číslo se proto učí spolu se slovem.'],
    ['Které podstatné jméno má množné číslo na -s?', 'Hlavně slova z cizích jazyků a slova končící na samohlásku: das Auto → die Autos, das Hotel → die Hotels, das Handy → die Handys, die Oma → die Omas.'],
    ['Jaký člen má množné číslo?', 'V 1. a 4. pádě vždy die, ve 3. pádě den (a k podstatnému jménu se přidává -n: mit den Kindern), ve 2. pádě der.']
  ],
  'zapor': [
    ['Kdy se používá nicht a kdy kein?', 'Kein zapírá podstatné jméno s neurčitým členem nebo bez členu: Ich habe kein Auto, Ich habe keine Zeit. Nicht zapírá sloveso, přídavné jméno nebo podstatné jméno s určitým členem: Ich komme nicht, Das ist nicht das Problem.'],
    ['Kam patří nicht ve větě?', 'Když zapírá celou větu, stojí nicht většinou na konci nebo před druhou částí slovesa: Ich verstehe dich nicht. Ich habe das Buch nicht gelesen. Když zapírá jedno slovo, stojí přímo před ním.'],
    ['Jak odpovědět „ale ano“ na zápornou otázku?', 'Na zápornou otázku se kladně odpovídá doch, ne ja: Kommst du nicht mit? – Doch, ich komme mit.']
  ],
  'futur': [
    ['Jak se tvoří Futur I?', 'Futur I se tvoří pomocí werden + infinitiv na konci věty: Ich werde morgen arbeiten. Er wird uns helfen.'],
    ['Musím pro budoucnost vždy použít Futur?', 'Ne. Pro budoucnost se v němčině velmi často používá přítomný čas s časovým údajem: Morgen fahre ich nach Wien. Futur se používá hlavně pro předpovědi, sliby a domněnky.'],
    ['K čemu slouží Futur II?', 'Futur II (werden + Partizip II + haben/sein) vyjadřuje děj ukončený v budoucnosti (Bis Freitag werde ich es geschafft haben) nebo domněnku o minulosti (Er wird den Zug verpasst haben = asi zmeškal vlak).']
  ],
  'genitiv': [
    ['Používá se genitiv ještě v mluvené řeči?', 'V hovorové řeči se genitiv často nahrazuje von + dativ: das Auto von meinem Vater místo das Auto meines Vaters. V psaném textu a v ustálených předložkách se ale používá běžně.'],
    ['Jaké jsou členy v genitivu?', 'der → des, die → der, das → des, množné číslo die → der. U mužského a středního rodu se k podstatnému jménu přidává -s nebo -es: des Mannes, des Kindes.'],
    ['Které předložky mají genitiv?', 'Nejčastější jsou wegen (kvůli), trotz (navzdory), während (během) a statt (místo): wegen des Wetters, während der Arbeit.']
  ],
  'predlozky-pady': [
    ['Které předložky mají vždy dativ?', 'Aus, bei, mit, nach, seit, von, zu (a také gegenüber): mit dem Auto, nach der Schule, seit einem Jahr.'],
    ['Které předložky mají vždy akuzativ?', 'Durch, für, gegen, ohne, um (a také bis): für meinen Bruder, ohne dich, um den Tisch herum.'],
    ['A co předložky jako in nebo auf?', 'In, an, auf, über, unter, vor, hinter, neben a zwischen mají 3. pád na otázku kde a 4. pád na otázku kam: Ich bin im Park × Ich gehe in den Park.']
  ]
};
window.LF_INFO = {
  cviceni: `<h2>Jak procvičování funguje</h2>
<p>Každé cvičení se vyhodnotí hned. U chyby uvidíš správnou odpověď a krátké vysvětlení česky, takže víš, proč to tak je. Úlohy, ve kterých se spleteš, se uloží do sešitu <a href="/cviceni/moje-chyby">Moje chyby</a> a můžeš si je zopakovat, dokud je nebudeš umět.</p>
<h2>Pro koho to je</h2>
<p>Procvičování je pro začátečníky i pokročilé od A1 do B2. Hodí se pro studenty před písemkou nebo maturitou a pro dospělé, kteří se chystají pracovat v Německu nebo v Rakousku. Úroveň si nastavíš nahoře a cvičení se jí přizpůsobí.</p>
<h2>Co si tu procvičíš</h2>
<p>Členy der, die, das, časování sloves v přítomném čase, préteritum a perfektum nepravidelných sloves, mix slovíček, souhrnné testy podle úrovně a <a href="/cviceni/vyslovnost">výslovnost s mikrofonem</a>. Když nevíš, kde začít, otevři si <a href="/plan">dnešní plán</a> na 10 minut.</p>`,
  'test-urovne': `<h2>Jak rozřazovací test funguje</h2>
<p>Test začíná jednoduchými otázkami z úrovně A1 a postupně přidává těžší z A2, B1 a B2. Když se v nějaké úrovni začneš často plést, test skončí a ukáže ti, kde jsi. Většina lidí ho má hotový za 5 až 10 minut.</p>
<h2>Co se dozvíš</h2>
<p>Na konci uvidíš svou úroveň podle Společného evropského referenčního rámce (A1, A2, B1 nebo B2) a doporučení, kterými tématy gramatiky a slovíček začít. Web si úroveň zapamatuje a podle ní ti nabízí cvičení i denní plán.</p>
<h2>Komu se test hodí</h2>
<p>Pro každého, kdo se němčinu už nějakou dobu učí a neví, kde přesně je: studenty před maturitou, lidi, kteří se k němčině vrací po letech, i ty, kdo se chystají na zkoušku Goethe-Zertifikat. Test je zdarma a nemusíš se registrovat.</p>`,
  materialy: `<h2>Co si můžeš stáhnout</h2>
<p>Ke každému tématu gramatiky a slovíček je pracovní list v PDF s cvičeními a klíčem na konci. Jsou tu i didaktické testy A1 až B2 ve stylu maturity a učebnice, které shrnují celou úroveň na jednom místě.</p>
<h2>Pro učitele i samouky</h2>
<p>Učitelé můžou listy volně tisknout a používat v hodinách nebo jako domácí úkol. Samoukům poslouží jako opakování bez obrazovky. Všechno je vysvětlené česky a odpovídá výkladu na webu, takže se k tématu můžeš kdykoli vrátit online.</p>
<h2>Jak materiály používat</h2>
<p>Nejlíp funguje nejdřív si přečíst výklad tématu na webu, udělat online cvičení a pak si stáhnout pracovní list na upevnění. Materiály jsou zdarma, pro stažení PDF stačí bezplatný účet.</p>`
};

/* Časté otázky na úvodní stránce: [otázka, odpověď, odkaz, text odkazu].
   Odpověď je čistý text (jde i do strukturovaných dat FAQPage pro Google). */
window.LF_FAQ_HOME = [
  ['Je to opravdu zdarma?', 'Ano, celý web je zdarma: gramatika, slovíčka, cvičení, testy, hry i materiály v PDF.', '/gramatika', 'Začít s gramatikou'],
  ['Musím se registrovat?', 'Ne hned. Bez účtu zvládneš 20 cvičení, pak si vytvoříš bezplatný účet. Pokrok se ti uloží a uvidíš ho na mobilu i na počítači. Účet je potřeba i na testy a materiály v PDF.', '/ucet?rezim=registrace', 'Vytvořit účet zdarma'],
  ['Nevím, jakou mám úroveň. Kde začít?', 'Udělej si rozřazovací test. Zabere pár minut a podle výsledku ti doporučí, čím začít.', '/test-urovne', 'Zjistit svoji úroveň'],
  ['Pomůže mi to s maturitou?', 'Ano. Didaktické testy mají poslech, čtení a gramatiku jako u maturity, s časomírou, vyhodnocením a vysvětlením správných odpovědí. Témata odpovídají úrovním A1 až B2.', '/testy', 'Otevřít testy'],
  ['Jak funguje doučování?', 'Lekce trvá 60 minut a termíny jsou v pondělí a úterý od 13:00 do 18:00. Vybereš si čas v kalendáři a já se ti ozvu e-mailem, abychom se domluvili na detailech.', '/kalendar', 'Vybrat termín'],
  ['Kolik stojí doučování a jak se platí?', 'První hodina je zdarma, každá další stojí 250 Kč / 10 €. Platí se převodem po hodině a zrušení termínu je bez poplatku.', '/kalendar', 'Rezervovat první hodinu zdarma'],
  ['Funguje to na mobilu?', 'Ano, web je udělaný i na mobil. Můžeš si ho přidat na plochu a otevírat jako aplikaci.'],
  ['Kdo za tím stojí?', 'Já, David Rauk. Je mi 23 let a skoro tři roky žiju a pracuju v Německu. LangFanatic jsem začal psát, když jsem se tam chystal a nenašel jsem gramatiku vysvětlenou normálně česky.', '/o-projektu', 'Víc o mně'],
  ['Můžou materiály používat učitelé?', 'Ano. Pracovní listy v PDF mají na konci klíč se správnými odpověďmi a učitelé je můžou volně používat ve výuce.', '/materialy', 'Materiály ke stažení']
];

;
/* js/data/tipy.js */
/* Tipy od Fandy (maskot) pro blok s postavičkou na hlavní stránce. [text, odkaz, popisek odkazu] */
window.LF_TIPS = [
  ['Podstatná jména se uč vždycky i se členem. Ne „Tisch“, ale „der Tisch“. Ušetříš si spoustu hádání později.', '/cviceni/clen', 'Procvič der/die/das'],
  ['Radši 10 minut každý den než dvě hodiny jednou za týden. Mozek si to líp uloží a ty to spíš vydržíš.', '/plan', 'Dnešní plán na 10 minut'],
  ['Slovíčka, co nejdou do hlavy, si nalep na lísteček tam, kde je uvidíš. Já měl „der Kühlschrank“ přímo na lednici.', null, null],
  ['Nahlas mluv, i když jsi sám. Zní to divně, ale pusa si musí na němčinu zvyknout stejně jako hlava.', '/cviceni/vyslovnost', 'Zkus výslovnost'],
  ['Chyby jsou v pohodě. Každou chybu, kterou uděláš ve cvičení, si web zapamatuje a dá ti ji znovu, dokud ji nedáš.', '/cviceni/moje-chyby', 'Můj sešit chyb'],
  ['Sloveso jde ve větě na druhé místo. „Heute gehe ich…“, ne „Heute ich gehe…“. Tohle pravidlo tě zachrání nejčastěji.', '/gramatika/slovosled', 'Slovosled'],
  ['Pusť si německý seriál s německými titulky. Na začátku nebudeš rozumět všemu, ale ucho si zvyká rychleji, než čekáš.', null, null],
  ['Když nevíš rod, tipni si: slova na -ung, -heit, -keit a -schaft jsou skoro vždycky „die“.', '/gramatika/jak-poznat-rod', 'Jak poznat rod'],
  ['Neuč se slova po jednom, uč se celé fráze. „Ich hätte gern…“ ti v restauraci pomůže víc než deset samostatných slov.', '/situace', 'Fráze ze života'],
  ['Na telefonu si přepni jazyk do němčiny. Ze začátku je to otrava, ale za týden budeš znát slovíčka, co bys jinak nehledal.', null, null],
  ['Nejdřív si udělej rozřazovací test. Zjistíš, kde jsi, a nebudeš ztrácet čas tím, co už umíš.', '/test-urovne', 'Zjistit svoji úroveň'],
  ['Perfektum s „sein“ mají hlavně slovesa pohybu a změny: gehen, fahren, kommen, werden. Ostatní skoro vždycky s „haben“.', '/gramatika/perfektum', 'Perfektum'],
  ['Opakuj slovíčka těsně předtím, než je zapomeneš. Přesně to dělá opakování na webu, stačí ho jednou denně otevřít.', '/cviceni/opakovani', 'Opakování slovíček'],
  ['Najdi si parťáka na učení. Když se domluvíte, že si každý den napíšete jednu větu německy, vydržíte oba déle.', '/diskuze', 'Diskuze'],
  ['Nepřekládej v hlavě slovo od slova z češtiny. Němci mají spoustu věcí jinak, tak se uč, jak to říkají oni.', null, null],
  ['Akuzativ mění jen mužský rod: der → den, ein → einen. Ženský a střední rod zůstává stejný. Je to jednodušší, než to vypadá.', '/gramatika/akuzativ', 'Akuzativ'],
  ['Když něčemu nerozumíš, napiš to do diskuze. Žádná otázka není hloupá, já jsem se ptal na úplně všechno.', '/diskuze', 'Zeptat se'],
  ['Zahraj si pár minut hru místo dalšího cvičení. Pexeso nebo der/die/das na čas taky učí, jen to tolik nebolí.', '/hry', 'Hry'],
  ['Piš si krátký deník německy. Stačí tři věty denně o tom, co jsi dělal. Za měsíc uvidíš obrovský rozdíl.', null, null],
  ['Nepravidelná slovesa se nedají odvodit, ty se prostě musíš naučit. Dej si každý den pět a za měsíc máš ty nejdůležitější.', '/slovesa', 'Tabulka sloves'],
  ['„Doch“ je odpověď „ale ano“ na zápornou otázku. „Kommst du nicht?“ – „Doch!“ Češi to často pletou s „ja“.', null, null],
  ['Nauč se nejdřív slova, která opravdu použiješ. Jídlo, práce, nákupy, cesta. Exotická slovíčka počkají.', '/slovicka', 'Slovíčka podle témat'],
  ['U nového slovesa se hned podívej, jestli není odlučitelné. „Ich stehe um sieben auf“, předpona letí na konec.', '/gramatika/odlucitelna', 'Odlučitelná slovesa'],
  ['Neboj se mluvit s Němci, i když to nebude dokonalé. Většina z nich ocení, že to zkoušíš, a rádi ti pomůžou.', null, null],
  ['Vytiskni si přehled, který potřebuješ, a měj ho u stolu. Na papíře si to člověk pamatuje jinak než z obrazovky.', '/materialy', 'Ke stažení'],
];

;
/* js/data/nemecko.js */
/* Život v Německu: zajímavosti a kvíz „Přežil(a) bys v Německu?“
   Pro všechny, i pro ty, kdo se německy neučí. Ke každé zajímavosti patří jedno slovíčko.
   facts: { cat, icon, title, text, de, cz }   quiz: { q, a, opts, note } (a je mezi opts) */
(() => {
  const D = (window.LF = window.LF || {}).germany = { cats: [], facts: [], quiz: [] };
  D.cats = [
    { id: 'pravidla', title: 'Pravidla, která se opravdu dodržují', icon: 'scale' },
    { id: 'prace', title: 'V práci', icon: 'briefcase' },
    { id: 'jidlo', title: 'Jídlo a pití', icon: 'utensils' },
    { id: 'zvyky', title: 'Zvyky a svátky', icon: 'gift' },
    { id: 'sousede', title: 'Rakousko a Švýcarsko', icon: 'globe' },
  ];
  const F = (cat, icon, title, text, de, cz) => D.facts.push({ cat, icon, title, text, de, cz });

  F('pravidla', 'bag', 'V neděli je zavřeno', 'Obchody mají v neděli a o svátcích zavřeno. Nakoupit jde hlavně na velkých nádražích, letištích a benzínkách (a ráno pár hodin v pekárnách), takže velký nákup se dělá v sobotu.', 'der Sonntag', 'neděle');
  F('pravidla', 'refresh', 'Záloha na lahve', 'Na plastové lahve a plechovky je záloha 25 centů, na skleněné vratné lahve 8 nebo 15 centů. Vrací se do automatu v obchodě a lidé si za to klidně koupí svačinu.', 'das Pfand', 'záloha');
  F('pravidla', 'trash', 'Třídění odpadu je věda', 'Papír, plasty a obaly do žlutého pytle, bioodpad, sklo podle barev a zbytek zvlášť. V domě s nepořádkem v popelnicích se sousedé ozvou.', 'der Müll', 'odpadky');
  F('pravidla', 'bed', 'Noční klid', 'Od 22 do 6 hodin je noční klid a v mnoha domech i v neděli. Vrtání nebo hlasitá hudba v tu dobu může skončit stížností nebo návštěvou policie.', 'die Ruhe', 'klid');
  F('pravidla', 'building', 'Přihlášení na úřadě', 'Kdo se do Německa přestěhuje, musí se do 14 dnů přihlásit na úřadě. Bez potvrzení o bydlišti nejde ani založit účet v bance.', 'die Anmeldung', 'přihlášení k pobytu');
  F('pravidla', 'calendar', 'Bez termínu nic', 'Na úřad, k lékaři i do opravny se chodí s předem domluveným termínem. Na některé úřady se čeká na termín i týdny.', 'der Termin', 'termín, schůzka');
  F('pravidla', 'car', 'Dálnice bez omezení', 'Na velké části dálnic není pevně daný rychlostní limit. Doporučená rychlost je 130 km/h a kdo jede rychleji, nese při nehodě větší vinu.', 'die Autobahn', 'dálnice');
  F('pravidla', 'pin', 'Na červenou se nechodí', 'I když nic nejede, většina lidí na červenou počká. Za přecházení na červenou hrozí pokuta, a hlavně se to nedělá před dětmi.', 'die Ampel', 'semafor');
  F('pravidla', 'wallet', 'Hotovost pořád vede', 'Kartou se dá platit čím dál víc, ale v pekárnách, malých hospodách nebo na trzích pořád platí: jen hotově. Drobné se vyplatí mít u sebe.', 'das Bargeld', 'hotovost');
  F('pravidla', 'mail', 'Poplatek za rozhlas a televizi', 'Každá domácnost platí měsíční poplatek za veřejnoprávní rozhlas a televizi, i když televizi vůbec nemá. Dopis přijde brzy po přihlášení k pobytu.', 'der Rundfunkbeitrag', 'rozhlasový a televizní poplatek');

  F('prace', 'clock', 'Feierabend je svatý', 'Po konci pracovní doby se v práci obvykle nevolá ani nepíše. Pro volno po práci má němčina jedno slovo a lidé ho opravdu používají.', 'der Feierabend', 'konec práce, volno po práci');
  F('prace', 'utensils', 'Mahlzeit!', 'Kolem poledne se kolegové na chodbě zdraví slovem „Mahlzeit!“, i když zrovna nejí. Odpovídá se taky „Mahlzeit!“.', 'die Mahlzeit', 'jídlo (a polední pozdrav)');
  F('prace', 'users', 'Vykání, nebo tykání?', 'Ve velkých firmách se tradičně vyká (Sie), v mladších firmách a na stavbě se tyká skoro hned (du). Kdo komu nabídne tykání, má svá pravidla: obvykle starší nebo nadřízený.', 'duzen', 'tykat');
  F('prace', 'sun', 'Dovolená', 'Zákonné minimum je 20 dní dovolené při pětidenním pracovním týdnu, většina firem dává 25 až 30. Brát si ji v kuse na dva nebo tři týdny je normální.', 'der Urlaub', 'dovolená');
  F('prace', 'gift', 'Na narozeniny nosí dort oslavenec', 'Kdo má narozeniny, přinese do práce dort nebo snídani pro kolegy. Ne naopak.', 'der Kuchen', 'koláč, dort');

  F('jidlo', 'coffee', 'Kaffee und Kuchen', 'Odpoledne kolem třetí, hlavně o víkendu, se sedá ke kávě a koláči. Pozvání „auf Kaffee und Kuchen“ znamená přijít odpoledne, ne na večeři.', 'der Kaffee', 'káva');
  F('jidlo', 'utensils', 'Studená večeře', 'Večeře je v mnoha rodinách studená: chleba, sýr, salám a zelenina. Teplé jídlo bývá k obědu.', 'das Abendbrot', 'večeře (chleba a studené jídlo)');
  F('jidlo', 'flame', 'Döner jako národní jídlo', 'Döner kebab v chlebové plackě se v podobě, jakou známe, podle většiny zdrojů zrodil v Berlíně. Patří k nejoblíbenějším rychlým jídlům v zemi. Hned vedle je currywurst.', 'der Döner', 'kebab');
  F('jidlo', 'leaf', 'Pivo podle zákona z roku 1516', 'Bavorský zákon o čistotě piva z roku 1516 povoloval jen vodu, slad a chmel (kvasnice se přidaly později). Pivovary se jím chlubí dodnes.', 'das Reinheitsgebot', 'zákon o čistotě piva');
  F('jidlo', 'sparkle', 'Pekárna na každém rohu', 'Ráno se chodí pro čerstvé housky a preclíky. Pekáren a druhů chleba je v Německu víc než skoro kdekoli jinde.', 'das Brötchen', 'houska, rohlík');

  F('zvyky', 'gift', 'Nepřej předem!', 'K narozeninám se nepřeje dopředu, ani o den. Věří se, že to nosí smůlu. Přát se může až v ten den, třeba o půlnoci.', 'der Geburtstag', 'narozeniny');
  F('zvyky', 'star', 'Vánoční trhy', 'Vánoční trhy začínají koncem listopadu a lidé na ně chodí s kolegy i přáteli na svařák. Hrnek se vrací a dostaneš zálohu zpátky.', 'der Weihnachtsmarkt', 'vánoční trh');
  F('zvyky', 'bulb', 'Svatý Martin s lampiony', '11. listopadu chodí děti večer s lampiony a zpívají. V tentýž den v 11:11 začíná v Porýní karnevalová sezóna.', 'die Laterne', 'lampion');
  F('zvyky', 'play', 'Silvestr s Dinner for One', 'Na Silvestra běží v televizi už desítky let stejná krátká britská scénka v angličtině. Skoro každý zná větu „The same procedure as every year“.', 'das Silvester', 'Silvestr');
  F('zvyky', 'cap', 'Kornout do první třídy', 'Prvňáci dostanou první školní den velký kornout plný sladkostí a drobností. Fotka s ním patří do každého rodinného alba.', 'die Schultüte', 'kornout pro prvňáčky');

  F('sousede', 'globe', 'Grüß Gott a Servus', 'V Rakousku a Bavorsku se v obchodě zdraví „Grüß Gott“, mezi kamarády „Servus“. „Servus“ znamená ahoj i čau na rozloučenou.', 'Servus', 'ahoj, čau');
  F('sousede', 'message', 'Rakouská slova', 'Rakušané mají pro spoustu věcí vlastní slova: rajče je Paradeiser, brambora Erdapfel a leden Jänner.', 'der Paradeiser', 'rajče (rakousky)');
  F('sousede', 'users', 'Švýcarská němčina', 'Ve Švýcarsku se píše spisovnou němčinou, ale mluví se švýcarskými nářečími, kterým nerozumí ani mnoho Němců. A místo „ß“ se všude píše „ss“.', 'das Schweizerdeutsch', 'švýcarská němčina');

  const Q = (q, a, wrong, note) => D.quiz.push({ q, a, opts: [a, ...wrong], note });
  Q('Je neděle odpoledne a došlo ti jídlo. Kde nakoupíš?', 'V obchodě na velkém nádraží', ['V běžném supermarketu', 'V drogerii', 'Na poště'], 'Obchody mají v neděli zavřeno. Otevřeno je hlavně na velkých nádražích, letištích a benzínkách.');
  Q('Dopil(a) jsi plastovou lahev se značkou zálohy. Co s ní?', 'Vrátím ji do automatu v obchodě', ['Do žlutého pytle', 'Do papíru', 'Do skla'], 'Na plastovou lahev je záloha (Pfand) 25 centů. Automat ti vydá lísteček, který uplatníš u pokladny.');
  Q('Kolega tě v poledne na chodbě pozdraví „Mahlzeit!“. Co odpovíš?', 'Mahlzeit!', ['Danke, ich habe keinen Hunger.', 'Guten Appetit, ich esse nicht.', 'Nic, to nebylo na mě'], 'Mahlzeit je polední pozdrav mezi kolegy. Odpovídá se stejně.');
  Q('Kolega má narozeniny zítra. Kdy mu popřeješ?', 'Až zítra, dopředu se nepřeje', ['Dnes, ať na to nezapomenu', 'Kdykoli tento týden', 'Vůbec, to se v práci nedělá'], 'Přát předem nosí podle pověry smůlu. Popřej mu až v den narozenin.');
  D.quiz[D.quiz.length - 1].video = true; // otázka z aktuálního videa, v kvízu je vždy první
  Q('Máš narozeniny a jdeš do práce. Kdo přinese dort?', 'Já sám (sama)', ['Šéf', 'Kolegové se složí', 'Nikdo, dorty se do práce nenosí'], 'V Německu oslavenec pohostí kolegy: přinese dort, koláč nebo snídani.');
  Q('Přestěhoval(a) ses do Německa. Do kdy se musíš přihlásit na úřadě?', 'Do 14 dnů', ['Do 3 měsíců', 'Do 1 roku', 'Nemusím, jsem z EU'], 'Přihlášení k pobytu (Anmeldung) je povinné do dvou týdnů i pro občany EU.');
  Q('Je 23:00 a chceš pověsit poličku. Co uděláš?', 'Počkám na zítřek', ['Vrtám, jsem doma', 'Vrtám, ale rychle', 'Zeptám se souseda, jestli mu to nevadí'], 'Od 22 do 6 hodin platí noční klid. Vrtání v noci nebo v neděli je spolehlivý způsob, jak si znepřátelit sousedy.');
  Q('Jedeš po dálnici, kde není žádná cedule s limitem. Jaká je doporučená rychlost?', '130 km/h', ['100 km/h', '150 km/h', 'Žádná'], 'Je to doporučená rychlost (Richtgeschwindigkeit). Kdo jede rychleji a bourá, může nést větší díl viny.');
  Q('Kam patří prázdný kelímek od jogurtu?', 'Do žlutého pytle nebo popelnice', ['Do bioodpadu', 'Do papíru', 'Do zbytkového odpadu'], 'Žlutý pytel (Gelber Sack) je na obaly z plastu, kovu a kompozitů.');
  Q('Kamarád tě pozve „auf Kaffee und Kuchen“. Kdy přijdeš?', 'Odpoledne kolem třetí', ['Ráno na snídani', 'Večer na večeři', 'Kdykoli, je to jedno'], 'Káva a koláč je odpolední tradice, hlavně o víkendu.');
  Q('Co znamená „Feierabend“?', 'Konec práce a volno po ní', ['Oslava v pátek večer', 'Hasičský ples', 'Večerní směna'], 'Feierabend je čas po práci. „Schönen Feierabend!“ je běžné rozloučení s kolegy.');
  Q('Chceš si něco vyřídit na úřadě. Co potřebuješ nejdřív?', 'Domluvený termín', ['Nic, prostě přijdu', 'Doporučení od šéfa', 'Kolek'], 'Na většinu úřadů se chodí jen s předem rezervovaným termínem (Termin).');
  Q('Na přechodu svítí červená, ale nic nejede. Co udělá většina lidí?', 'Počká na zelenou', ['Přejde', 'Přejde, jen když nejsou děti', 'Zmáčkne tlačítko a přejde'], 'Přecházení na červenou je přestupek s pokutou a před dětmi je to společensky skoro nepřípustné.');
  Q('V rakouském obchodě tě pozdraví „Grüß Gott“. Co odpovíš?', 'Grüß Gott', ['Amen', 'Guten Abend', 'Tschüss'], 'Grüß Gott je běžný pozdrav v Rakousku a Bavorsku, nic náboženského na něm nehledej.');
  Q('Jak se v Rakousku řekne rajče?', 'Paradeiser', ['Tomate', 'Rotapfel', 'Paradies'], 'V Německu je to die Tomate, v Rakousku der Paradeiser.');
  Q('Přijde ti dopis, že máš platit „Rundfunkbeitrag“. Co to je?', 'Poplatek za rozhlas a televizi', ['Pokuta za hluk', 'Daň z rádia v autě', 'Pojištění domácnosti'], 'Platí ho každá domácnost, i bez televize.');
  Q('Kolik dní dovolené ti v Německu musí dát zaměstnavatel nejméně (pětidenní týden)?', '20 dní', ['10 dní', '25 dní', '30 dní'], 'Zákonné minimum je 20 pracovních dní, většina firem dává 25 až 30.');
  Q('Co dostanou prvňáci v Německu první školní den?', 'Velký kornout se sladkostmi', ['Aktovku od starosty', 'Diplom', 'Nic, to je normální den'], 'Kornout (Schultüte) je tradice, na kterou se děti těší celé prázdniny.');
})();

;
/* js/data/pravni.js */
/* Právní stránky: Zásady ochrany osobních údajů (/ochrana-soukromi) a Podmínky (/podminky).
   Údaje provozovatele se mění jen v objektu OP níže, propíšou se do obou stránek i do patičky.
   POZOR: položky v hranatých závorkách [DOPLNIT …] musí provozovatel vyplnit před zveřejněním. */
(() => {
  const LF = (window.LF = window.LF || {});
  const OP = LF.operator = {
    name: 'David Rauk',
    address: '', // adresa pro doručování, pokud ji chceš uvést; jinak nech prázdné
    id: '', // IČO nebo německé Steuernummer/USt-IdNr., pokud je; jinak nech prázdné
    email: 'langfanatic@outlook.com'
  };
  const mail = OP.email.includes('@') ? `<a href="mailto:${OP.email}">${OP.email}</a>` : OP.email;
  const opBox = `<div class="card legal-op"><p><b>Provozovatel:</b> ${OP.name}${OP.address ? `<br><b>Adresa:</b> ${OP.address}` : ''}${OP.id ? `<br><b>IČO / daňové číslo:</b> ${OP.id}` : ''}<br><b>E-mail:</b> ${mail}</p></div>`;
  const UPDATED = '23. 12. 2026';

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
  <li>Účet i všechny údaje si můžeš kdykoli stáhnout nebo smazat v <a href="/ucet">Můj účet</a>.</li>
</ul>

<h2>Co ukládáme a proč</h2>
<h3>1. Účet</h3>
<p>Když si vytvoříš účet, ukládáme jméno, e-mail, heslo (jen jako bezpečný otisk, samotné heslo neznáme), datum registrace a tvůj pokrok v učení (XP, výsledky cvičení, testů a her, naučená slovíčka, úroveň). Při přihlášení přes Google navíc dostaneme od Googlu tvoje jméno, e-mail, identifikátor účtu Google a odkaz na profilový obrázek.</p>
<p>U přihlášených uživatelů si web také pamatuje, kdy jsi byl(a) naposledy aktivní, ve které části webu a kdy jsi naposledy získal(a) body. Každý záznam přepíše ten předchozí, historii nevedeme. Lektor díky tomu vidí, kdo je zrovna na webu a kdo se učí.</p>
<p><b>Proč:</b> abychom ti mohli poskytovat účet a ukládat pokrok, o který sis řekl(a) (plnění smlouvy, čl. 6 odst. 1 písm. b) GDPR). <b>Jak dlouho:</b> dokud účet nesmažeš.</p>

<h3>2. Žebříček a diskuze</h3>
<p>V žebříčku se ostatním ukazuje tvoje křestní jméno s iniciálou příjmení a počet bodů nebo rekord ve hře. U příspěvků v <a href="/diskuze">diskuzi</a> se zobrazuje tvoje jméno a profilový obrázek a příspěvek si může přečíst kdokoli na internetu. Ukládáme také, čemu jsi dal(a) „líbí se“ a které příspěvky jsi nahlásil(a).</p>
<p><b>Proč:</b> jsou to funkce, které používáš (plnění smlouvy) a ochrana diskuze před nevhodným obsahem (oprávněný zájem, čl. 6 odst. 1 písm. f) GDPR). <b>Jak dlouho:</b> příspěvek můžeš kdykoli smazat, se smazáním účtu zmizí všechny.</p>

<h3>3. Rezervace doučování</h3>
<p>Při rezervaci ukládáme jméno, e-mail, úroveň, poznámku a termín. Pošleme ti potvrzení e-mailem a lektorovi upozornění.</p>
<p><b>Proč:</b> abychom se mohli domluvit a doučování uskutečnit (plnění smlouvy). <b>Jak dlouho:</b> nejdéle 3 roky od termínu kvůli případným reklamacím. Pokud jde o placenou hodinu, uchováváme doklady o platbě tak dlouho, jak ukládají daňové předpisy.</p>

<h3>4. Statistika návštěvnosti</h3>
<p>Počítáme jen, kolik návštěv bylo v daný den z které země a města. Město odhadne náš poskytovatel Cloudflare z IP adresy, my IP adresu neukládáme a jednotlivé návštěvníky nerozlišujeme. Aby se jedna návštěva nepočítala vícekrát, uloží si prohlížeč do zavření okna značku <code>lf_hit</code>.</p>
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
  <li>Místní úložiště prohlížeče (localStorage): tvůj pokrok, nastavení úrovně a světlého nebo tmavého režimu. Zůstává jen ve tvém zařízení, dokud se nepřihlásíš, a smažeš ho v <a href="/pokrok">Můj pokrok</a> nebo v nastavení prohlížeče.</li>
  <li><code>lf_hit</code> (sessionStorage, do zavření okna): viz statistika návštěvnosti výše.</li>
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
  <li>Rezervace v kalendáři je nezávazná. Placenou hodinu si potvrdíme e-mailem, kde se domluvíme i na způsobu platby: převodem po hodině.</li>
  <li><b>Zrušení:</b> termín můžeš zrušit nebo přesunout odpovědí na potvrzovací e-mail. Zrušení i méně než 24 hodin předem je bez poplatku.</li>
  <li><b>Odstoupení od smlouvy:</b> placenou hodinu objednanou na dálku můžeš zrušit bez udání důvodu do 14 dnů od jejího potvrzení. Pokud chceš, aby hodina proběhla už v této lhůtě, výslovně o to žádáš, a jakmile proběhne celá, právo odstoupit u ní zaniká. Odstoupit můžeš e-mailem na ${mail}, peníze za neodučenou hodinu vrátím do 14 dnů.</li>
  <li><b>Reklamace a stížnosti:</b> napiš na ${mail}, vyřídím je do 30 dnů. Pokud se nedohodneme, můžeš se jako spotřebitel obrátit na <a href="https://adr.coi.cz" rel="noopener">Českou obchodní inspekci</a> (mimosoudní řešení sporů).</li>
  <li>Nezletilým doučování domlouvám vždy i s rodičem, placenou hodinu potvrzuje rodič.</li>
</ul>
<p class="muted small">Poslední změna: ${UPDATED}</p>`
    }
  };
})();

;
/* js/seo.js */
/* Titulky a popisy stránek pro vyhledávače.
   Používá je aplikace (document.title při přechodu) i skript scripts/build-pages.mjs,
   který z nich generuje statické HTML stránky. */
window.LF_SEO = (() => {
  const SITE = 'https://langfanatic.eu';
  const BRAND = 'LangFanatic';
  const cut = (s, n = 158) => {
    s = String(s).replace(/\s+/g, ' ').trim(); if (s.length <= n) return s;
    const sent = s.match(/[^.!?]+[.!?]+(\s|$)/g) || [s]; let out = '';
    for (const x of sent) { if ((out + x).trim().length > n) break; out += x; }
    if (out.trim().length >= 70) return out.trim();
    let w = s.slice(0, n); w = w.slice(0, w.lastIndexOf(' ')).replace(/[,;:–(-]+$/, '').trim();
    return w + '.';
  };
  const lower1 = s => s.charAt(0).toLowerCase() + s.slice(1);
  const strip = html => String(html).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, '').replace(/\s+/g, ' ').trim();
  const LEVEL_NAME = { A1: 'pro začátečníky', A2: 'pro mírně pokročilé', B1: 'pro středně pokročilé', B2: 'pro pokročilé' };

  const cnt = (n, a, b, c) => n === 1 ? a : n < 5 ? b : c;
  const gramDesc = t => {
    const what = t.summary.replace(/\s+/g, ' ').trim().replace(/[.…]+$/, '');
    const end = `S tabulkami, příklady a ${t.exercises.length} ${cnt(t.exercises.length, 'cvičením', 'cvičeními', 'cvičeními')} zdarma.`;
    const full = `${t.title} v němčině vysvětleno česky: ${what}. ${end}`;
    return full.length <= 158 ? full : `${t.title} v němčině vysvětleno česky, úroveň ${t.level}. ${end}`;
  };
  function meta(parts) {
    const LF = window.LF, GEO = window.GEO, TOPICS = window.GEO_TOPICS || [];
    const [page, a, b] = parts || [];
    const path = '/' + (parts || []).join('/');
    const r = (title, description, extra = {}) => ({ title, description: cut(description), url: SITE + (path === '/' ? '/' : path), ...extra });
    const words = LF.vocab.reduce((n, t) => n + (t.words.length || t.n || 0), 0);

    if (!page) return r('Němčina zdarma online od A1 do B2, vše na jednom místě | LangFanatic',
      `Všechno, co k němčině potřebuješ, na jednom místě a zdarma: gramatika od A1 do B2, přes ${Math.floor(words / 1000) * 1000} slovíček s výslovností, cvičení a testy. Začni se učit hned.`);

    if (page === 'gramatika' && !a) return r(`Německá gramatika A1–B2 česky – ${LF.grammar.length} témat s cvičeními | ${BRAND}`,
      `Německá gramatika česky a srozumitelně: ${LF.grammar.length} témat od A1 do B2 s tabulkami, příklady a cvičeními. Pády, slovesa, perfektum i konjunktiv.`);
    if (page === 'gramatika') {
      const t = LF.grammar.find(x => x.id === a); if (!t) return null;
      return r(`${t.title} – německá gramatika ${t.level} | ${BRAND}`,
        gramDesc(t),
        { h1: t.title, level: t.level, kind: 'Gramatika' });
    }

    if (page === 'slovicka' && !a) return r(`Německá slovíčka podle témat A1–B2 – ${words} slov s výslovností | ${BRAND}`,
      `Přes ${Math.floor(words / 1000) * 1000} německých slovíček podle témat A1–B2, se členem, množným číslem, příklady a výslovností. Uč se slovíčka online zdarma.`);
    if (page === 'slovicka' && !b) {
      const t = LF.vocab.find(x => x.id === a); if (!t) return null;
      const ex = t.words.slice(0, 5).map(w => `${w.de} (${w.cz})`).join(', ');
      return r(`Slovíčka němčina: ${t.title} (${t.level}) | ${BRAND}`,
        `Německá slovíčka – ${lower1(t.title)}, úroveň ${t.level}: ${ex} a dalších ${Math.max(t.words.length - 5, 0)}. Se členy, příklady a výslovností, kartičky a kvíz zdarma.`,
        { h1: t.title, level: t.level, kind: 'Slovíčka' });
    }

    if (page === 'situace' && !a) return r(`Němčina pro běžné situace – dialogy a fráze s překladem | ${BRAND}`,
      `Německé dialogy ze života s překladem a výslovností: v kavárně, v restauraci, u lékaře, na úřadě, v obchodě, na nádraží. Užitečné fráze a cvičení zdarma.`);
    if (page === 'situace') {
      const t = (LF.situations || []).find(x => x.id === a); if (!t) return null;
      return r(`${t.title} německy – dialog a fráze (${t.level}) | ${BRAND}`,
        `${t.title} německy: ${lower1(t.summary.replace(/\.$/, ''))}. Dialog s českým překladem a výslovností, ${t.phrases.length} užitečných frází a cvičení. Úroveň ${t.level}.`,
        { h1: t.title, level: t.level, kind: 'Situace' });
    }

    if (page === 'zemepis' && !a) return r(`Zeměpis a reálie německy mluvících zemí – Německo, Rakousko, Švýcarsko | ${BRAND}`,
      `Reálie pro výuku němčiny: Německo, Rakousko, Švýcarsko, Lichtenštejnsko a Lucembursko. Spolkové země, města, řeky, svátky, historie a rozdíly v jazyce. S kvízem.`);
    if (page === 'zemepis' && a === 't') {
      const t = TOPICS.find(x => x.id === b); if (!t) return null;
      return r(`${t.title} – reálie německy mluvících zemí | ${BRAND}`, `${t.title}: ${t.summary} Reálie pro výuku němčiny česky, s výslovností a kvízem.`, { h1: t.title, kind: 'Zeměpis' });
    }
    if (page === 'zemepis' && a !== 'kviz') {
      const c = GEO.countries.find(x => x.id === a); if (!c) return null;
      return r(`${c.cz} (${c.de}) – zeměpis a reálie pro němčinu | ${BRAND}`,
        `${c.cz} německy: ${c.official}, hlavní město ${c.capital}. ${c.regionsTitle}, důležitá města, řeky, hory a zajímavosti s výslovností. Reálie pro maturitu i výuku.`,
        { h1: c.cz, kind: 'Zeměpis' });
    }

    if (page === 'nemecko' && !a) return r(`Život v Německu: ${(LF.germany || { facts: [] }).facts.length} věcí, které Čechy překvapí | ${BRAND}`,
      `Neděle bez obchodů, záloha na lahve, Feierabend, Mahlzeit a narozeniny v práci. Zajímavosti ze života v Německu, Rakousku a Švýcarsku česky, s kvízem.`);
    if (page === 'nemecko' && a === 'kviz') return r(`Kvíz: Přežil(a) bys v Německu? 10 otázek ze života | ${BRAND}`,
      `Zábavný kvíz o životě v Německu i pro ty, kdo neumí německy: nakupování v neděli, třídění odpadu, úřady, práce a zvyky. Výsledek hned a s vysvětlením.`);

    if (page === 'slovesa') return r(`Tabulka německých sloves: préteritum a perfektum | ${BRAND}`,
      `Přehled ${LF.verbs.length} nejdůležitějších německých sloves: přítomný čas, préteritum a perfektum. Nepravidelná slovesa zvýrazněná, s výslovností a českým významem.`);
    if (page === 'cviceni' && !a) return r(`Cvičení z němčiny online zdarma – testy, der/die/das, slovesa | ${BRAND}`,
      `Procvič si němčinu zdarma: der/die/das, časování sloves, perfektum, préteritum, výslovnost a testy A1–B2. Vyhodnocení hned, všechno na jednom místě.`);
    if (page === 'testy' && !a) return r(`Didaktické testy z němčiny online – jako u maturity, A1–B2 | ${BRAND}`,
      `Didaktické testy z němčiny zdarma: poslech, čtení s porozuměním, doplňování a gramatika. ${(LF.tests || []).length} testů od A1 do B2 s časomírou, vyhodnocením a vysvětlením.`);
    if (page === 'testy') {
      const t = (LF.tests || []).find(x => x.id === a); if (!t) return null;
      return r(`Test z němčiny ${t.level}: ${t.title} – didaktický test online | ${BRAND}`,
        `Didaktický test z němčiny ${t.level} (${t.title}): ${t.parts.map(p => (p.title || '').toLowerCase()).filter(Boolean).join(', ')}. ${t.minutes} minut, vyhodnocení a vysvětlení chyb zdarma.`,
        { h1: t.title, level: t.level, kind: 'Test' });
    }
    if (page === 'materialy') return r(`Pracovní listy a učebnice němčiny ke stažení zdarma (PDF) | ${BRAND}`,
      `Pracovní listy z němčiny v PDF zdarma: cvičení s klíčem ke každému tématu, didaktické testy a učebnice A1–B2. Do hodin i na doma.`);
    if (page === 'test-urovne') return r(`Rozřazovací test z němčiny zdarma – zjisti svou úroveň A1–B2 | ${BRAND}`,
      `Zjisti za 5–10 minut, jestli máš z němčiny A1, A2, B1 nebo B2. Rozřazovací test zdarma s okamžitým výsledkem a tipem, kde začít.`);
    if (page === 'hry' && !a) return r(`Hry na učení němčiny zdarma – pexeso, der/die/das, přesmyčky | ${BRAND}`,
      `Němčina hrou: pexeso se slovíčky, členová smršť der/die/das na čas, přesmyčky, kvíz pravda/lež a Poznáš město? s fotkami. Zdarma, od A1 do B2.`);
    if (page === 'nemcina' && !a) return r(`Jak se učit němčinu – aplikace, weby zdarma, maturita i práce | ${BRAND}`,
      `Jak se naučit německy: srovnání aplikací jako Duolingo a webů zdarma, plán od nuly do B1, příprava na maturitu a němčina pro práci v Německu.`);
    if (page === 'nemcina') {
      const t = (LF.articles || []).find(x => x.id === a); if (!t) return null;
      return r(`${t.title} | ${BRAND}`, t.desc, { h1: t.title });
    }
    if (page === 'foto-prekladac' && !a) return r(`Překladač z fotky: z němčiny do češtiny i naopak | ${BRAND}`,
      `Vyfoť německý nebo český text, třeba menu, ceduli či dopis. Vyber si překlad do češtiny, nebo do němčiny, a hned uvidíš i vysvětlení. Zdarma.`);
    if (page === 'diskuze') return r(`Diskuze o němčině – otázky, tipy a parťáci na učení | ${BRAND}`,
      `Veřejná diskuze pro všechny, kdo se učí německy. Zeptej se na gramatiku, nech si opravit větu, poraď ostatním nebo si najdi parťáka na učení.`);
    if (LF.legal && LF.legal[page] && !a) return r(`${LF.legal[page].title} | ${BRAND}`, LF.legal[page].lead);
    if (page === 'o-projektu') return r(`O projektu – proč vznikl LangFanatic | ${BRAND}`,
      `Kdo stojí za LangFanatic: David Rauk, Čech, který žije a pracuje v Německu. Proč web vznikl, jak se tvoří obsah a jak ho můžeš podpořit.`);
    if (page === 'kalendar' && !a) return r(`Doučování němčiny online 1 na 1 – rezervace termínu | ${BRAND}`,
      `Doučování němčiny 1 na 1 od A1 do B2: příprava na písemky, maturitu i konverzaci. Vyber si volný termín v kalendáři.`);
    return null;
  }
  return { SITE, BRAND, meta, cut, strip, LEVEL_NAME };
})();
