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
