/* LangFanatic – API pro rezervace doučování (Cloudflare Worker + D1)
 * Veřejné:  GET  /api/slots?from=YYYY-MM-DD&to=YYYY-MM-DD   volné a obsazené termíny (bez osobních údajů)
 *           POST /api/book  {slot_id | start, name, email, level, note}  (start = libovolná celá hodina 13–18)
 * Správa:   (hlavička Authorization: Bearer <ADMIN_PASSWORD>)
 *           GET    /api/admin/slots?from=&to=   termíny včetně rezervací
 *           POST   /api/admin/slots  {starts:["2026-12-10T16:00", …], duration:60}
 *           DELETE /api/admin/slots/:id           smaže termín
 *           POST   /api/admin/slots/:id/release   zruší rezervaci (termín je zase volný)
 *           GET    /api/admin/online              kdo je právě na webu a kdo se zrovna učí
 *           POST   /api/admin/test-email          pošle ukázkové e-maily o rezervaci na NOTIFY_EMAILS
 * Účty a přihlášení: viz src/auth.js · Diskuze: viz src/forum.js · Překladač z fotky: viz src/foto.js
 * Časy se ukládají jako místní čas (Praha) ve tvaru YYYY-MM-DDTHH:MM.
 */
import { AUTH_SCHEMA, handleAuth, currentUser } from './auth.js';
import { FORUM_SCHEMA, handleForum } from './forum.js';
import { FOTO_SCHEMA, handleFoto } from './foto.js';
import { LIMITS_SCHEMA, clientIp, takeTry, giveBackTry, purgeTries } from './limits.js';

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS visits (
     day TEXT NOT NULL, country TEXT NOT NULL, city TEXT NOT NULL,
     lat REAL, lon REAL, n INTEGER NOT NULL DEFAULT 0,
     PRIMARY KEY (day, country, city))`,
  `CREATE TABLE IF NOT EXISTS slots (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     start TEXT NOT NULL UNIQUE,
     duration INTEGER NOT NULL DEFAULT 60,
     status TEXT NOT NULL DEFAULT 'free',
     name TEXT, email TEXT, level TEXT, note TEXT, booked_at TEXT,
     created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
  `CREATE INDEX IF NOT EXISTS slots_start ON slots(start)`
];
let ready = null;
async function migrate(env) {
  await env.DB.batch([...SCHEMA, ...AUTH_SCHEMA, ...FORUM_SCHEMA, ...FOTO_SCHEMA, ...LIMITS_SCHEMA].map(s => env.DB.prepare(s)));
  const cols = (await env.DB.prepare('PRAGMA table_info(slots)').all()).results.map(c => c.name);
  if (!cols.includes('user_id')) await env.DB.prepare('ALTER TABLE slots ADD COLUMN user_id INTEGER').run();
  /* Kdo je právě online a kdo se učí: jen poslední čas a sekce webu (každá aktualizace přepíše předchozí, žádná historie). */
  const ucols = (await env.DB.prepare('PRAGMA table_info(users)').all()).results.map(c => c.name);
  for (const c of ['last_seen', 'last_page', 'last_learn']) if (!ucols.includes(c)) await env.DB.prepare(`ALTER TABLE users ADD COLUMN ${c} TEXT`).run();
  /* Den a stav XP na jeho začátku: podle toho server hlídá, kolik bodů smí za den přibýt (src/auth.js). */
  if (!ucols.includes('xp_day')) await env.DB.prepare('ALTER TABLE users ADD COLUMN xp_day TEXT').run();
  if (!ucols.includes('xp_base')) await env.DB.prepare('ALTER TABLE users ADD COLUMN xp_base INTEGER NOT NULL DEFAULT 0').run();
}
const ensureSchema = env => ready ??= migrate(env).catch(e => { ready = null; throw e; });

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
});
const err = (msg, status = 400) => json({ error: msg }, status);

/* ---------- e-maily o rezervaci (Cloudflare Email Service, vazba EMAIL) ---------- */
const DAYS_CZ = ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'];
const escH = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function whenCz(start, duration) {
  const [y, mo, d] = start.slice(0, 10).split('-').map(Number), hm = start.slice(11, 16);
  const end = new Date(Date.UTC(2000, 0, 1, +hm.slice(0, 2), +hm.slice(3) + duration)).toISOString().slice(11, 16);
  return `${DAYS_CZ[new Date(Date.UTC(y, mo - 1, d)).getUTCDay()]} ${d}. ${mo}. ${y}, ${hm}–${end}`;
}
/* Vzhled e-mailů podle BRAND.md: tabulky + inline styly, aby to vypadalo stejně v Gmailu, Outlooku i na mobilu.
   Logo je PNG (SVG Gmail nezobrazí), servíruje se z public/brand/logo-mark-email.png. */
const SITE = 'https://langfanatic.eu';
// Tmavý vzhled – stejné barvy jako web v tmavém režimu (public/css, prefers-color-scheme: dark).
const C = { brand: '#E5383B', ink: '#ECEEF2', paper: '#181B21', fog: '#0F1115', grey: '#9AA1AD', line: '#2A2E37', soft: '#3A1718' };
const FONT = "Inter,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
function mailLayout({ preheader, title, intro, rows, note, button, outro }) {
  const rowsHtml = rows.map(([k, v], i) => `<tr><td style="padding:12px 16px;${i ? `border-top:1px solid ${C.line};` : ''}font:400 14px/20px ${FONT};color:${C.grey};width:96px;vertical-align:top">${escH(k)}</td><td style="padding:12px 16px;${i ? `border-top:1px solid ${C.line};` : ''}font:600 15px/20px ${FONT};color:${C.ink};vertical-align:top">${v}</td></tr>`).join('');
  return `<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>${escH(title)}</title></head>
<body bgcolor="${C.fog}" style="margin:0;padding:0;background:${C.fog};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.fog}">${escH(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.fog}" style="background:${C.fog}"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px">
<tr><td style="padding:0 4px 20px"><a href="${SITE}" style="text-decoration:none"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="vertical-align:middle"><img src="${SITE}/brand/logo-mark-email.png" width="36" height="36" alt="" style="display:block;border:0;border-radius:9px"></td>
<td style="vertical-align:middle;padding-left:10px;font:800 22px/1 ${FONT};letter-spacing:-0.5px;color:${C.ink}">lang<span style="color:${C.brand}">fanatic</span></td>
</tr></table></a></td></tr>
<tr><td bgcolor="${C.paper}" style="background:${C.paper};border:1px solid ${C.line};border-radius:14px;border-top:4px solid ${C.brand};padding:32px 28px">
<h1 style="margin:0 0 12px;font:800 24px/30px ${FONT};letter-spacing:-0.4px;color:${C.ink}">${escH(title)}</h1>
<p style="margin:0 0 24px;font:400 16px/24px ${FONT};color:${C.ink}">${intro}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${C.line};border-radius:12px;border-collapse:separate">${rowsHtml}</table>
${note ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:16px"><tr><td style="background:${C.soft};border-radius:12px;padding:14px 16px;font:400 15px/22px ${FONT};color:${C.ink}"><span style="font-weight:600">Poznámka:</span> ${note}</td></tr></table>` : ''}
${button ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px"><tr><td style="background:${C.brand};border-radius:10px"><a href="${button.href}" style="display:inline-block;padding:13px 22px;font:600 15px/1 ${FONT};color:#FFFFFF;text-decoration:none">${escH(button.label)}</a></td></tr></table>` : ''}
${outro ? `<p style="margin:24px 0 0;font:400 15px/22px ${FONT};color:${C.grey}">${outro}</p>` : ''}
</td></tr>
<tr><td style="padding:20px 4px 0;font:400 13px/20px ${FONT};color:${C.grey}">LangFanatic – němčina pro Čechy od A1 do B2<br><a href="${SITE}" style="color:${C.grey};text-decoration:underline">langfanatic.eu</a></td></tr>
</table></td></tr></table></body></html>`;
}

async function sendBookingMails(env, b) {
  if (!env.EMAIL || typeof env.EMAIL.send !== 'function') return ['E-maily nejsou zapnuté (chybí vazba EMAIL).'];
  const from = { email: env.MAIL_FROM || 'doucovani@langfanatic.eu', name: 'LangFanatic' };
  const when = whenCz(b.start, b.duration);
  const send = async msg => {
    try { await env.EMAIL.send({ from, ...msg }); }
    catch (e) { console.error('E-mail se nepodařilo odeslat:', e.code || '', e.message); return `${e.code || ''} ${e.message}`.trim(); }
  };
  const admins = notifyEmails(env);
  const jobs = [];
  if (admins.length) jobs.push(send({
    to: admins, replyTo: { email: b.email, name: b.name },
    subject: `Nová rezervace: ${b.name}, ${when}`,
    text: `Nová rezervace doučování\n\nKdy: ${when}\nJméno: ${b.name}\nE-mail: ${b.email}\nÚroveň: ${b.level}\nPoznámka: ${b.note || '–'}\n\nVšechny rezervace: https://langfanatic.eu/ucet`,
    html: mailLayout({
      preheader: `${b.name} si zarezervoval(a) doučování – ${when}`,
      title: 'Nová rezervace doučování',
      intro: `<b>${escH(b.name)}</b> si právě zarezervoval(a) termín. Odpovědí na tento e&#8209;mail píšeš rovnou studentovi.`,
      rows: [['Kdy', escH(when)], ['Jméno', escH(b.name)], ['E-mail', `<a href="mailto:${escH(b.email)}" style="color:${C.brand};text-decoration:none">${escH(b.email)}</a>`], ['Úroveň', escH(b.level)]],
      note: b.note ? escH(b.note) : '',
      button: { href: `${SITE}/ucet`, label: 'Všechny rezervace' }
    })
  }));
  jobs.push(send({
    to: { email: b.email, name: b.name }, ...(admins.length ? { replyTo: admins[0] } : {}),
    subject: `Rezervace doučování potvrzena: ${when}`,
    text: `Ahoj ${b.name},\n\ntvoje doučování němčiny je zarezervované.\n\nKdy: ${when}\nÚroveň: ${b.level}\n\nPrvní hodina je zdarma, každá další stojí 250 Kč / 10 € a předem se na ní domluvíme e-mailem.\nPokud termín potřebuješ zrušit nebo změnit, stačí odpovědět na tento e-mail, je to bez poplatku.\nPodmínky doučování: https://langfanatic.eu/podminky\n\nTěším se!\nLangFanatic\nhttps://langfanatic.eu`,
    html: mailLayout({
      preheader: `Tvoje doučování němčiny: ${when}`,
      title: 'Termín je tvůj!',
      intro: `Ahoj ${escH(b.name)}, tvoje doučování němčiny je zarezervované. Těším se na tebe!`,
      rows: [['Kdy', escH(when)], ['Délka', `${Number(b.duration) || 60} minut`], ['Úroveň', escH(b.level)]],
      button: { href: `${SITE}/kalendar`, label: 'Otevřít kalendář' },
      outro: `První hodina je zdarma, každá další stojí 250&nbsp;Kč / 10&nbsp;€ a předem se na ní domluvíme e&#8209;mailem. Potřebuješ termín zrušit nebo změnit? Stačí odpovědět na tento e&#8209;mail, je to bez poplatku. <a href="${SITE}/podminky" style="color:${C.grey};text-decoration:underline">Podmínky doučování</a>`
    })
  }));
  return (await Promise.all(jobs)).filter(Boolean); // seznam chyb (prázdný = vše odešlo)
}

const START_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const PICK_FROM = 13, PICK_TO = 18;
const PICK_DAYS = [1, 2]; // 0 = neděle … 1 = pondělí, 2 = úterý; jen v tyto dny si lze vybrat libovolný čas
const ONLINE_MIN = 3, LEARN_MIN = 5; // „online“ = aktivní za poslední 3 min, „učí se“ = získal XP za posledních 5 min
const BOOK_IP = 5, BOOK_EMAIL = 3; // rezervací z jedné sítě za den a nadcházejících termínů na jeden e-mail
/* Jméno jde do e-mailu z naší domény, proto v něm nesmí být odkaz (jinak by šlo rozesílat podvodné zprávy). */
const LINK_RE = /[\/@<>]|www\.|\.(com|cz|eu|net|org|de|sk|info|xyz|io|ru|top|shop|online|site|app|link)\b/i;
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'nevím'];

/* aktuální čas v Praze jako YYYY-MM-DDTHH:MM */
function pragueNow() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Prague', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

async function safeEqual(a, b) {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))]);
  const x = new Uint8Array(ha), y = new Uint8Array(hb);
  let d = 0; for (let i = 0; i < x.length; i++) d |= x[i] ^ y[i];
  return d === 0;
}
// Kam chodí upozornění na rezervace a odpovědi studentů (Cloudflare proměnná NOTIFY_EMAILS, jinak výchozí adresa).
const NOTIFY_DEFAULT = 'langfanatic@outlook.com';
const notifyEmails = env => String(env.NOTIFY_EMAILS || NOTIFY_DEFAULT).toLowerCase().split(/[,;\s]+/).filter(Boolean);
const adminEmails = env => String(env.ADMIN_EMAILS || '').toLowerCase().split(/[,;\s]+/).filter(Boolean);
export const isAdminUser = (u, env) => !!u && adminEmails(env).includes(String(u.email).toLowerCase());
const ADMIN_TRIES = 10;
/* Co zásady ochrany údajů slibují smazat: osobní údaje u rezervací starších než 3 roky a prošlá přihlášení. */
const purgeOld = env => env.DB.batch([
  env.DB.prepare(`UPDATE slots SET name = NULL, email = NULL, level = NULL, note = NULL, user_id = NULL
    WHERE start < date('now', '-3 years') AND email IS NOT NULL`),
  env.DB.prepare('DELETE FROM sessions WHERE expires_at <= ?1').bind(new Date().toISOString())
]);
/* true = správce, false = ne, null = moc špatných pokusů o heslo */
async function isAdmin(req, env) {
  const h = req.headers.get('authorization') || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : '';
  if (token && env.ADMIN_PASSWORD) {
    const key = ['admin', clientIp(req)];
    if (!await takeTry(env, key, ADMIN_TRIES, 15 * 60)) return null; // moc špatných hesel
    if (await safeEqual(token, env.ADMIN_PASSWORD)) { await giveBackTry(env, key); return true; }
  }
  return isAdminUser(await currentUser(req, env), env);
}

function range(url) {
  const from = url.searchParams.get('from'), to = url.searchParams.get('to');
  if (!DAY_RE.test(from || '') || !DAY_RE.test(to || '')) return null;
  return [from + 'T00:00', to + 'T23:59'];
}

async function handleApi(req, env, url, ctx) {
  if (!env.DB) return err('Databáze není připojená.', 503);
  await ensureSchema(env);
  const path = url.pathname.replace(/\/+$/, '');
  const m = req.method;

  const authRes = await handleAuth(req, env, url);
  if (authRes) return authRes;

  if (path.startsWith('/api/forum')) {
    const user = await currentUser(req, env);
    return handleForum(req, env, url, { user, admin: isAdminUser(user, env) });
  }

  if (path === '/api/foto-prekladac') {
    const user = await currentUser(req, env);
    return handleFoto(req, env, { user, admin: isAdminUser(user, env), today: pragueNow().slice(0, 10), to: url.searchParams.get('to') === 'de' ? 'de' : 'cs' });
  }

  // Návštěva webu: ukládá jen součty po dnech, zemích a městech (žádná IP ani identifikace).
  if (path === '/api/hit' && m === 'POST') {
    const ua = req.headers.get('user-agent') || '';
    const cf = req.cf || {};
    if (!/bot|crawl|spider|slurp|preview|headless|lighthouse/i.test(ua)) {
      const day = pragueNow().slice(0, 10);
      const country = String(cf.country || '??').slice(0, 2), city = String(cf.city || '').slice(0, 80);
      const lat = Number(cf.latitude) || null, lon = Number(cf.longitude) || null;
      const q = env.DB.prepare(`INSERT INTO visits (day, country, city, lat, lon, n) VALUES (?1, ?2, ?3, ?4, ?5, 1)
        ON CONFLICT (day, country, city) DO UPDATE SET n = n + 1`).bind(day, country, city, lat, lon).run().then(() => purgeTries(env)).then(() => purgeOld(env));
      if (ctx && ctx.waitUntil) ctx.waitUntil(q.catch(e => console.error(e))); else await q;
    }
    return new Response(null, { status: 204 });
  }

  if (path === '/api/slots' && m === 'GET') {
    const r = range(url); if (!r) return err('Chybí rozsah from/to.');
    const now = pragueNow();
    const { results } = await env.DB.prepare(
      `SELECT id, start, duration, status FROM slots WHERE start BETWEEN ?1 AND ?2 AND start > ?3 ORDER BY start`
    ).bind(r[0], r[1], now).all();
    return json({ slots: results, now });
  }

  if (path === '/api/book' && m === 'POST') {
    let b; try { b = await req.json(); } catch { return err('Neplatný požadavek.'); }
    if (b.website) return json({ ok: true }); // past na roboty
    let id = Number(b.slot_id) || 0;
    const name = String(b.name || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    const email = String(b.email || '').trim().slice(0, 120);
    const level = LEVELS.includes(b.level) ? b.level : 'nevím';
    const note = String(b.note || '').trim().slice(0, 500);
    const start = START_RE.test(String(b.start || '')) ? b.start : null;
    if (!id && !start) return err('Vyber prosím termín.');
    if (name.length < 2) return err('Vyplň prosím jméno.');
    if (LINK_RE.test(name)) return err('Do jména prosím nepiš odkaz ani e-mail.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return err('Zadej prosím platný e-mail.');
    const user = await currentUser(req, env), staff = isAdminUser(user, env);
    if (!staff) {
      const mine = await env.DB.prepare(`SELECT COUNT(*) AS n FROM slots WHERE status = 'booked' AND start > ?1 AND lower(email) = lower(?2)`).bind(pragueNow(), email).first();
      if (mine.n >= BOOK_EMAIL) return err(`Na tento e-mail už jsou ${BOOK_EMAIL} nadcházející termíny. Další si domluv e-mailem na ${NOTIFY_DEFAULT}.`, 429);
    }
    if (!id) {
      /* návštěvník si vybral libovolný čas (celé hodiny 13–18, max. 90 dní dopředu) */
      const now = pragueNow(), h = Number(start.slice(11, 13));
      const max = new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10);
      if (start <= now || start.slice(0, 10) > max || start.slice(14) !== '00' || h < PICK_FROM || h > PICK_TO || !PICK_DAYS.includes(new Date(start.slice(0, 10) + 'T12:00:00Z').getUTCDay())) return err('Tento čas nejde zarezervovat. Vyber si prosím jiný.');
      const day = start.slice(0, 10);
      const { results } = await env.DB.prepare(`SELECT start, duration, status FROM slots WHERE start BETWEEN ?1 AND ?2`).bind(day + 'T00:00', day + 'T23:59').all();
      const mins = t => Number(t.slice(11, 13)) * 60 + Number(t.slice(14, 16)), a = mins(start);
      const clash = results.some(x => x.start !== start && x.status === 'booked' && mins(x.start) < a + 60 && a < mins(x.start) + x.duration);
      if (clash || results.some(x => x.start === start && x.status !== 'free')) return err('Tento termín už bohužel někdo zabral. Vyber si prosím jiný.', 409);
      await env.DB.prepare(`INSERT OR IGNORE INTO slots (start, duration) VALUES (?1, 60)`).bind(start).run();
      const row = await env.DB.prepare('SELECT id FROM slots WHERE start=?1').bind(start).first();
      id = row.id;
    }
    const tries = ['book', clientIp(req)];
    if (!staff && !await takeTry(env, tries, BOOK_IP, 86400)) return err(`Dnes už od tebe přišlo hodně rezervací. Zkus to zítra, nebo napiš na ${NOTIFY_DEFAULT}.`, 429);
    const res = await env.DB.prepare(
      `UPDATE slots SET status='booked', name=?1, email=?2, level=?3, note=?4, booked_at=datetime('now'), user_id=?7
       WHERE id=?5 AND status='free' AND start > ?6`
    ).bind(name, email, level, note, id, pragueNow(), user ? user.id : null).run();
    if (!res.meta.changes && !staff) await giveBackTry(env, tries);
    if (!res.meta.changes) return err('Tento termín už bohužel někdo zabral. Vyber si prosím jiný.', 409);
    const slot = await env.DB.prepare('SELECT id, start, duration FROM slots WHERE id=?1').bind(id).first();
    const mails = sendBookingMails(env, { start: slot.start, duration: slot.duration, name, email, level, note });
    if (ctx && ctx.waitUntil) ctx.waitUntil(mails); else await mails;
    return json({ ok: true, slot });
  }

  if (path.startsWith('/api/admin')) {
    if (!env.ADMIN_PASSWORD && !adminEmails(env).length) return err('Správa ještě není nastavená: na Cloudflare přidej proměnnou ADMIN_EMAILS (tvůj e-mail) nebo ADMIN_PASSWORD.', 503);
    const admin = await isAdmin(req, env);
    if (admin === null) return err('Moc špatných pokusů. Zkus to prosím za 15 minut.', 429);
    if (!admin) return err('Nemáš oprávnění ke správě. Přihlas se účtem lektora nebo zadej heslo.', 401);

    // Testovací e-mail: pošle oba e-maily o rezervaci s ukázkovými údaji jen na NOTIFY_EMAILS. Nic neukládá.
    if (path === '/api/admin/test-email' && m === 'POST') {
      const admins = notifyEmails(env);
      const errors = await sendBookingMails(env, { start: pragueNow().slice(0, 11) + '16:00', duration: 60, name: 'Ukázkový student', email: admins[0], level: 'B1', note: 'Toto je testovací e-mail – žádná rezervace nevznikla.' });
      return errors.length ? err('Odeslání selhalo: ' + errors.join('; '), 502) : json({ ok: true, to: admins });
    }
    // Odkud chodí návštěvníci (jen pro lektora)
    if (path === '/api/admin/visits' && m === 'GET') {
      const days = Math.min(365, Math.max(1, Number(url.searchParams.get('days')) || 30));
      const since = new Date(Date.now() - (days - 1) * 864e5).toISOString().slice(0, 10);
      const { results: places } = await env.DB.prepare(`SELECT country, city, AVG(lat) AS lat, AVG(lon) AS lon, SUM(n) AS n FROM visits WHERE day >= ?1 GROUP BY country, city ORDER BY n DESC LIMIT 400`).bind(since).all();
      const { results: perDay } = await env.DB.prepare(`SELECT day AS d, SUM(n) AS n FROM visits WHERE day >= ?1 GROUP BY day ORDER BY day`).bind(new Date(Date.now() - 13 * 864e5).toISOString().slice(0, 10)).all();
      return json({ days, places, perDay });
    }
    // Statistiky registrací (jen pro lektora)
    if (path === '/api/admin/stats' && m === 'GET') {
      await ensureSchema(env);
      const one = q => env.DB.prepare(q).first();
      const [tot, d1, d7, d30, g, act] = await Promise.all([
        one(`SELECT COUNT(*) AS n FROM users`),
        one(`SELECT COUNT(*) AS n FROM users WHERE created_at >= datetime('now', '-1 day')`),
        one(`SELECT COUNT(*) AS n FROM users WHERE created_at >= datetime('now', '-7 days')`),
        one(`SELECT COUNT(*) AS n FROM users WHERE created_at >= datetime('now', '-30 days')`),
        one(`SELECT COUNT(*) AS n FROM users WHERE google_sub IS NOT NULL`),
        one(`SELECT COUNT(*) AS n FROM users WHERE xp > 0`)]);
      const { results: days } = await env.DB.prepare(`SELECT date(created_at, '+1 hour') AS d, COUNT(*) AS n FROM users WHERE created_at >= datetime('now', '-14 days') GROUP BY d ORDER BY d`).all();
      const { results: last } = await env.DB.prepare(`SELECT name, created_at, google_sub IS NOT NULL AS google FROM users ORDER BY id DESC LIMIT 8`).all();
      return json({ total: tot.n, day: d1.n, week: d7.n, month: d30.n, google: g.n, active: act.n, days, last });
    }
    // Kdo je právě na webu (aktivní za posledních pár minut) a kdo zrovna získává XP (jen pro lektora)
    if (path === '/api/admin/online' && m === 'GET') {
      const { results } = await env.DB.prepare(
        `SELECT name, avatar, xp, last_page AS page, last_seen AS seen, last_learn AS learn,
           last_learn >= datetime('now', '-${LEARN_MIN} minutes') AS learning
         FROM users WHERE last_seen >= datetime('now', '-${ONLINE_MIN} minutes') OR last_learn >= datetime('now', '-${LEARN_MIN} minutes')
         ORDER BY learning DESC, last_seen DESC LIMIT 100`).all();
      const today = await env.DB.prepare(`SELECT COUNT(*) AS n FROM users WHERE last_seen >= datetime('now', '-1 day')`).first();
      return json({ onlineMin: ONLINE_MIN, learnMin: LEARN_MIN, now: new Date().toISOString(), day: today.n,
        users: results.map(u => ({ ...u, learning: !!u.learning })) });
    }
    if (path === '/api/admin/slots' && m === 'GET') {
      const r = range(url); if (!r) return err('Chybí rozsah from/to.');
      const { results } = await env.DB.prepare(`SELECT * FROM slots WHERE start BETWEEN ?1 AND ?2 ORDER BY start`).bind(r[0], r[1]).all();
      return json({ slots: results, now: pragueNow() });
    }
    if (path === '/api/admin/slots' && m === 'POST') {
      let b; try { b = await req.json(); } catch { return err('Neplatný požadavek.'); }
      const starts = (Array.isArray(b.starts) ? b.starts : []).filter(s => START_RE.test(s)).slice(0, 200);
      const duration = [30, 45, 60, 90, 120].includes(Number(b.duration)) ? Number(b.duration) : 60;
      if (!starts.length) return err('Žádné platné časy.');
      await env.DB.batch(starts.map(s => env.DB.prepare(`INSERT OR IGNORE INTO slots (start, duration) VALUES (?1, ?2)`).bind(s, duration)));
      return json({ ok: true, added: starts.length });
    }
    const mm = path.match(/^\/api\/admin\/slots\/(\d+)(\/release)?$/);
    if (mm && m === 'DELETE' && !mm[2]) {
      await env.DB.prepare('DELETE FROM slots WHERE id=?1').bind(Number(mm[1])).run();
      return json({ ok: true });
    }
    if (mm && m === 'POST' && mm[2]) {
      await env.DB.prepare(`UPDATE slots SET status='free', name=NULL, email=NULL, level=NULL, note=NULL, booked_at=NULL, user_id=NULL WHERE id=?1`).bind(Number(mm[1])).run();
      return json({ ok: true });
    }
  }
  return err('Nenalezeno.', 404);
}

/* Fotky měst a regionů na mapě (public/js/data/geo-foto.js) jsou z Wikimedia Commons.
   Posíláme je přes náš server, aby prohlížeč návštěvníka nekontaktoval Wikimedii (stejně jako písma a avatary).
   Povolené jsou jen náhledy JPG ve třech šířkách; Cloudflare je drží v mezipaměti 30 dní. */
const FOTO_RE = /^\/api\/foto\/([0-9a-f])\/([0-9a-f]{2})\/([^/]+\.jpe?g)\/(330|960|1280)px-([^/]+)$/i;
async function foto(req, url, ctx) {
  const m = url.pathname.match(FOTO_RE);
  if (!m || m[3] !== m[5] || req.method !== 'GET') return new Response('Nenalezeno.', { status: 404 });
  const cache = caches.default, key = new Request(url.origin + url.pathname);
  let res = await cache.match(key);
  if (res) return res;
  const up = await fetch(`https://upload.wikimedia.org/wikipedia/commons/thumb/${m[1]}/${m[2]}/${m[3]}/${m[4]}px-${m[5]}`, {
    headers: { 'User-Agent': 'LangFanatic/1.0 (+https://langfanatic.eu)' },
    cf: { cacheTtl: 2592000, cacheEverything: true }
  });
  if (!up.ok || !/^image\//.test(up.headers.get('content-type') || '')) return new Response('Fotku se nepodařilo načíst.', { status: 502 });
  res = new Response(up.body, { headers: { 'Content-Type': up.headers.get('content-type'), 'Cache-Control': 'public, max-age=2592000, immutable' } });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

/* Statické stránky mají bezpečnostní hlavičky v public/_headers, odpovědi serveru je dostanou tady. */
function secured(res) {
  const out = new Response(res.body, res);
  out.headers.set('X-Content-Type-Options', 'nosniff');
  out.headers.set('X-Frame-Options', 'DENY');
  out.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  out.headers.set('Strict-Transport-Security', 'max-age=31536000');
  return out;
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/foto/')) return secured(await foto(req, url, ctx));
    if (url.pathname.startsWith('/api/')) {
      try { return secured(await handleApi(req, env, url, ctx)); }
      catch (e) { console.error(e); return secured(err('Chyba serveru. Zkus to prosím znovu.', 500)); }
    }
    // PDF materiály jen pro přihlášené (jinak přesměruje na registraci)
    if (/^\/materialy\/.+\.pdf$/i.test(url.pathname)) {
      let user = null;
      try { user = await currentUser(req, env); } catch (e) { console.error(e); }
      if (!user) return Response.redirect(`${url.origin}/materialy?prihlaseni=1`, 302);
      const r = await env.ASSETS.fetch(req);
      const out = new Response(r.body, r);
      out.headers.set('Cache-Control', 'private, max-age=3600');
      return out;
    }
    return env.ASSETS.fetch(req);
  }
};
