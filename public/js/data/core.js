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
