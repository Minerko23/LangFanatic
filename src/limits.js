/* LangFanatic – omezení počtu pokusů (hádání hesel, hromadné registrace a rezervace)
 * V databázi je jen otisk klíče (např. „login“ + IP adresa), počet pokusů a kdy limit vyprší. Vypršené záznamy se mažou.
 */
export const LIMITS_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS rate_limits (key TEXT PRIMARY KEY, n INTEGER NOT NULL, until INTEGER NOT NULL)`
];

/* U IPv6 má jeden člověk celý rozsah /64, proto se počítají jen první čtyři skupiny. */
export function clientIp(req) {
  const ip = req.headers.get('cf-connecting-ip') || '?';
  if (!ip.includes(':')) return ip;
  const [a, b] = ip.split('::'), head = a.split(':').filter(Boolean), tail = b ? b.split(':') : [];
  const full = ip.includes('::') ? [...head, ...Array(Math.max(0, 8 - head.length - tail.length)).fill('0'), ...tail] : head;
  return full.slice(0, 4).map(x => x.replace(/^0+(?=.)/, '').toLowerCase()).join(':');
}
const otisk = async parts => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('lf|' + parts.join('|'))))]
  .slice(0, 16).map(b => b.toString(16).padStart(2, '0')).join('');

/* Započítá pokus; false = limit je vyčerpaný. Počítá se před ověřením, aby nepomohlo poslat hodně pokusů najednou. */
export async function takeTry(env, parts, max, seconds) {
  const now = Math.floor(Date.now() / 1000);
  const r = await env.DB.prepare(`INSERT INTO rate_limits (key, n, until) VALUES (?1, 1, ?2)
    ON CONFLICT (key) DO UPDATE SET n = CASE WHEN until <= ?3 THEN 1 ELSE n + 1 END, until = CASE WHEN until <= ?3 THEN ?2 ELSE until END
    RETURNING n`).bind(await otisk(parts), now + seconds, now).first();
  return r.n <= max;
}
/* Úspěšný pokus se do limitu nepočítá. */
export const giveBackTry = async (env, parts) =>
  env.DB.prepare('UPDATE rate_limits SET n = n - 1 WHERE key = ?1 AND n > 0').bind(await otisk(parts)).run();
export const purgeTries = env =>
  env.DB.prepare('DELETE FROM rate_limits WHERE until <= ?1').bind(Math.floor(Date.now() / 1000)).run();
