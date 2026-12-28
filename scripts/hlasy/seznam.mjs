/* Vypíše seznam nahrávek k namluvení: [{ key, text, voice, speed }] (JSON na výstup).
 * Obsazení postav je v obsazeni.json, klíč nahrávky počítá stejná funkce jako v aplikaci
 * (sndKey v public/js/app.js). Když se text změní, změní se i klíč a stačí namluvit novou větu.
 *
 * node scripts/hlasy/seznam.mjs > /tmp/seznam.json
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, '..', '..');
const read = f => fs.readFileSync(f, 'utf8');
const cast = JSON.parse(read(path.join(HERE, 'obsazeni.json')));
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
for (const s of JSON.parse(read(path.join(ROOT, 'scripts', 'js-files.json')))) vm.runInContext(read(path.join(ROOT, 'public', s)), ctx, { filename: s });
const src = read(path.join(ROOT, 'public', 'js', 'app.js')).match(/function sndKey[\s\S]*?\n}/);
if (!src) throw new Error('V app.js chybí funkce sndKey');
const sndKey = vm.runInNewContext(`(${src[0]})`);

const num = s => [...s].reduce((a, c) => (a * 31 + c.codePointAt(0)) >>> 0, 7);
const pick = (pool, seed, not) => { const p = pool.filter(v => v !== not); return p[num(seed) % p.length]; };
const out = new Map();
const add = (key, text, voice, level) => { if (voice == null) throw new Error('Chybí hlas: ' + text); if (!out.has(key)) out.set(key, { key, text, voice, speed: cast.speed[level] }); };

const missing = new Set();
ctx.LF.situations.forEach((t, si) => {
  [{ title: 'Základní dialog', roles: t.roles, dialog: t.dialog }, ...(t.variants || [])].forEach((v, vi) => {
    const keys = Object.keys(v.roles), me = keys.find(k => v.roles[k] === 'Ty'), id = `${t.id}/${vi}`;
    const sexOf = r => { const s = cast.roles[`${t.id}/${r}`] ?? cast.roles[r]; if (s == null) missing.add(r); return s; };
    const voices = {};
    // Nejdřív ostatní postavy (stejná postava má v celé situaci stejný hlas), „Ty“ až nakonec, aby zněl jinak.
    for (const k of keys.filter(k => v.roles[k] !== 'Ty')) {
      const role = v.roles[k].replace(/ \(.*\)$/, '');
      const taken = Object.values(voices);
      const sex = sexOf(role), pool = typeof sex === 'number' ? [sex] : cast.voices[sex]; let voice = pick(pool, t.id + role);
      if (taken.includes(voice) && pool.length > 1) voice = pick(pool.filter(x => !taken.includes(x)), t.id + role);
      voices[k] = voice;
    }
    if (me) {
      const sex = cast.me[id] ?? ((si + vi) % 2 ? 'm' : 'f');
      voices[me] = typeof sex === 'number' ? sex : pick(cast.voices[sex].filter(x => !Object.values(voices).includes(x)), id);
    }
    for (const l of v.dialog) add(sndKey(t.id, v.title, l.who, l.de), l.de, voices[l.who], t.level);
  });
  t.phrases.forEach((p, i) => add(sndKey('f', p.de), p.de, pick(cast.voices[(si + i) % 2 ? 'm' : 'f'], p.de), t.level));
});
if (missing.size) throw new Error('V obsazeni.json chybí postavy: ' + [...missing].join(', '));
for (const t of ctx.LF.tests) t.parts.forEach((p, pi) => {
  if (!p.audio) return;
  const c = cast.tests[`${t.id}/${pi}`]; if (!c) throw new Error('Chybí obsazení testu ' + t.id);
  // Víc hlasů: repliky v textu odděluje „ – “.
  const parts = c.length > 1 ? p.audio.split(' – ') : [p.audio];
  out.set(sndKey('t', p.audio), { key: sndKey('t', p.audio), parts: parts.map((text, i) => ({ text, voice: c.length > 2 ? c[i] : c[i % c.length] })), speed: cast.speed[t.level] });
});
console.log(JSON.stringify([...out.values()]));
