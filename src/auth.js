/* LangFanatic – uživatelské účty: registrace e-mailem, přihlášení přes Google, relace, ukládání pokroku
 *   GET  /api/auth/config               {google: true/false}
 *   GET  /api/auth/me                   přihlášený uživatel + uložený pokrok
 *   POST /api/auth/register             {name, email, password}
 *   POST /api/auth/login                {email, password}
 *   POST /api/auth/logout
 *   GET  /api/auth/google               přesměrování na Google
 *   GET  /api/auth/google/callback      návrat z Googlu
 *   PUT  /api/me/progress               {progress}
 *   POST /api/me/ping                   {page} „jsem tu“ – jednou za minutu, když je stránka otevřená (pro přehled online v adminu)
 *   GET  /api/me/bookings               moje rezervace doučování
 *   GET  /api/me/export                 stažení všech mých údajů (GDPR čl. 15 a 20)
 *   DELETE /api/me                      smazání účtu i se všemi údaji (GDPR čl. 17)
 *   GET  /api/avatar/:id                profilový obrázek přes náš server (návštěvníci tak nekontaktují Google)
 *   GET  /api/leaderboard[?game=id]     žebříček podle XP nebo rekordů ve hře
 * Tajné proměnné na Cloudflare: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
 */
import { clientIp, takeTry, giveBackTry } from './limits.js';

export const AUTH_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     email TEXT NOT NULL UNIQUE,
     name TEXT NOT NULL,
     pass_hash TEXT, pass_salt TEXT,
     google_sub TEXT UNIQUE,
     avatar TEXT,
     progress TEXT,
     xp INTEGER NOT NULL DEFAULT 0,
     created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
  `CREATE TABLE IF NOT EXISTS sessions (
     token_hash TEXT PRIMARY KEY,
     user_id INTEGER NOT NULL,
     expires_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id)`
];

/* hry v žebříčku: povolený rozsah výsledků (ochrana proti nesmyslným číslům), asc = menší je lepší */
const GAME_RULES = {
  'clenova-smrst': { min: 1, max: 3000 },
  'pravda-lez': { min: 1, max: 3000 },
  'poznas-mesto': { min: 1, max: 200 },
  'presmycky': { min: 1, max: 100 },
  'slovni-fotbal': { min: 1, max: 1000 },
  'pexeso': { min: 5, max: 3600, asc: true }
};
/* Body posílá prohlížeč, takže se jim nedá slepě věřit: do žebříčku přibude nejvýš tolik XP za den (500 správných odpovědí).
   Uložený pokrok se nemění. Kdo nasbírá víc (třeba bez připojení), tomu se zbytek připíše další dny. */
const XP_PER_DAY = 5000;
const MAX_PROGRESS = 600000;
const LOGIN_TRIES = 10, LOGIN_TRIES_IP = 60, LOGIN_WINDOW = 15 * 60; // na jeden účet a na celou síť (např. škola) za 15 minut
const REGISTER_IP = 60; // nových účtů z jedné sítě za hodinu (celá třída se vejde)
const COOKIE = 'lf_session';
const SESSION_DAYS = 60;
const enc = new TextEncoder();
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const randomHex = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha256 = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));

const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers }
});
const err = (msg, status = 400) => json({ error: msg }, status);

async function hashPassword(password, saltHex) {
  const salt = saltHex ? Uint8Array.from(saltHex.match(/../g), h => parseInt(h, 16)) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100000 }, key, 256);
  return { hash: hex(bits), salt: hex(salt) };
}
function sameHex(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

function getCookie(req, name) {
  const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? decodeURIComponent(m[1]) : null;
}
const cookie = (name, value, maxAge) => `${name}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;

async function createSession(env, userId) {
  const token = randomHex(32);
  const expires = new Date(Date.now() + SESSION_DAYS * 864e5).toISOString();
  await env.DB.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?1, ?2, ?3)').bind(await sha256(token), userId, expires).run();
  return cookie(COOKIE, token, SESSION_DAYS * 86400);
}

export async function currentUser(req, env) {
  const token = getCookie(req, COOKIE);
  if (!token) return null;
  return await env.DB.prepare(
    `SELECT u.id, u.email, u.name, u.avatar, u.progress, u.xp, u.xp_day, u.xp_base, u.google_sub, u.pass_hash IS NOT NULL AS has_password
     FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?1 AND s.expires_at > ?2`
  ).bind(await sha256(token), new Date().toISOString()).first();
}
/* Profilové obrázky z Googlu posíláme přes vlastní adresu, aby prohlížeče návštěvníků nestahovaly nic přímo od Googlu. */
export const avatarUrl = (id, avatar) => avatar ? `/api/avatar/${id}` : null;
const publicUser = u => ({ id: u.id, name: u.name, email: u.email, avatar: avatarUrl(u.id, u.avatar), google: !!u.google_sub, password: !!u.has_password || !!u.pass_hash });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const cleanName = s => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 60);
const adminList = env => String(env.ADMIN_EMAILS || '').toLowerCase().split(/[,;\s]+/).filter(Boolean);
const today = () => new Date().toISOString().slice(0, 10);
const cleanEmail = s => String(s || '').trim().toLowerCase().slice(0, 120);

function xpOf(progressJson) {
  try { const p = JSON.parse(progressJson); return Math.max(0, Math.min(1e9, Number(p.xp) || 0)); } catch { return 0; }
}

export async function handleAuth(req, env, url) {
  const path = url.pathname.replace(/\/+$/, ''), m = req.method;

  if (path === '/api/auth/config') return json({ google: !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET) });

  if (path === '/api/auth/me' && m === 'GET') {
    const u = await currentUser(req, env);
    if (!u) return json({ user: null });
    let progress = null; try { progress = u.progress ? JSON.parse(u.progress) : null; } catch {}
    return json({ user: { ...publicUser(u), admin: adminList(env).includes(u.email) }, progress });
  }

  if (path === '/api/auth/register' && m === 'POST') {
    let b; try { b = await req.json(); } catch { return err('Neplatný požadavek.'); }
    const name = cleanName(b.name), email = cleanEmail(b.email), password = String(b.password || '');
    if (name.length < 2) return err('Vyplň prosím jméno.');
    if (!EMAIL_RE.test(email)) return err('Zadej prosím platný e-mail.');
    if (password.length < 8) return err('Heslo musí mít aspoň 8 znaků.');
    const exists = await env.DB.prepare('SELECT id, pass_hash FROM users WHERE email = ?1').bind(email).first();
    if (exists) return err(exists.pass_hash ? 'Účet s tímto e-mailem už existuje. Přihlas se.' : 'Tento e-mail už je registrovaný přes Google. Přihlas se tlačítkem Google.', 409);
    /* E-mail při registraci neověřujeme, proto si účet lektora nejde založit heslem, jen přes Google (ten e-mail ověřuje). */
    if (adminList(env).includes(email)) return err('Pro tento e-mail použij přihlášení přes Google.', 403);
    if (!await takeTry(env, ['register', clientIp(req)], REGISTER_IP, 3600)) return err('Z tvé sítě teď vzniklo moc nových účtů. Zkus to prosím za hodinu.', 429);
    const { hash, salt } = await hashPassword(password);
    let progress = b.progress && typeof b.progress === 'object' ? JSON.stringify(b.progress) : null;
    if (progress && progress.length > MAX_PROGRESS) progress = null; // uříznutý JSON by rozbil žebříčky her
    const r = await env.DB.prepare('INSERT INTO users (email, name, pass_hash, pass_salt, progress, xp, xp_day, xp_base) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, 0)')
      .bind(email, name, hash, salt, progress, progress ? Math.min(XP_PER_DAY, xpOf(progress)) : 0, today()).run();
    const setCookie = await createSession(env, r.meta.last_row_id);
    return json({ ok: true }, 200, { 'set-cookie': setCookie });
  }

  if (path === '/api/auth/login' && m === 'POST') {
    let b; try { b = await req.json(); } catch { return err('Neplatný požadavek.'); }
    const email = cleanEmail(b.email), password = String(b.password || '');
    const ip = clientIp(req), one = ['login', ip, email], net = ['login', ip];
    if (!await takeTry(env, one, LOGIN_TRIES, LOGIN_WINDOW) || !await takeTry(env, net, LOGIN_TRIES_IP, LOGIN_WINDOW)) return err('Moc pokusů o přihlášení. Zkus to prosím za 15 minut.', 429);
    const u = await env.DB.prepare('SELECT id, pass_hash, pass_salt FROM users WHERE email = ?1').bind(email).first();
    if (!u || !u.pass_hash) {
      await hashPassword(password); // stejná doba odpovědi
      return err(u ? 'Tento účet používá přihlášení přes Google.' : 'Špatný e-mail nebo heslo.', 401);
    }
    const { hash } = await hashPassword(password, u.pass_salt);
    if (!sameHex(hash, u.pass_hash)) return err('Špatný e-mail nebo heslo.', 401);
    await Promise.all([giveBackTry(env, one), giveBackTry(env, net)]);
    return json({ ok: true }, 200, { 'set-cookie': await createSession(env, u.id) });
  }

  if (path === '/api/auth/logout' && m === 'POST') {
    const token = getCookie(req, COOKIE);
    if (token) {
      const h = await sha256(token);
      await env.DB.batch([
        env.DB.prepare('UPDATE users SET last_seen = NULL, last_page = NULL, last_learn = NULL WHERE id = (SELECT user_id FROM sessions WHERE token_hash = ?1)').bind(h),
        env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?1').bind(h)]);
    }
    return json({ ok: true }, 200, { 'set-cookie': cookie(COOKIE, '', 0) });
  }

  /* ---- Google OAuth ---- */
  const redirectUri = `${url.origin}/api/auth/google/callback`;
  if (path === '/api/auth/google' && m === 'GET') {
    if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) return Response.redirect(`${url.origin}/ucet?chyba=google-neni-nastaven`, 302);
    const state = randomHex(16);
    const q = new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, redirect_uri: redirectUri, response_type: 'code', scope: 'openid email profile', state, prompt: 'select_account' });
    return new Response(null, { status: 302, headers: { location: 'https://accounts.google.com/o/oauth2/v2/auth?' + q, 'set-cookie': cookie('lf_oauth', state, 600) } });
  }
  if (path === '/api/auth/google/callback' && m === 'GET') {
    const fail = reason => new Response(null, { status: 302, headers: { location: `${url.origin}/ucet?chyba=${reason}`, 'set-cookie': cookie('lf_oauth', '', 0) } });
    const code = url.searchParams.get('code'), state = url.searchParams.get('state');
    if (!code || !state || state !== getCookie(req, 'lf_oauth')) return fail('google');
    const tr = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ code, client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, redirect_uri: redirectUri, grant_type: 'authorization_code' })
    });
    if (!tr.ok) return fail('google');
    const tok = await tr.json();
    const ur = await fetch('https://openidconnect.googleapis.com/v1/userinfo', { headers: { authorization: 'Bearer ' + tok.access_token } });
    if (!ur.ok) return fail('google');
    const g = await ur.json();
    if (!g.sub || !g.email || String(g.email_verified) !== 'true') return fail('google');
    const email = cleanEmail(g.email), name = cleanName(g.name || email.split('@')[0]), avatar = String(g.picture || '').slice(0, 500) || null;
    let u = await env.DB.prepare('SELECT id, pass_hash FROM users WHERE google_sub = ?1').bind(g.sub).first()
      || await env.DB.prepare('SELECT id, pass_hash FROM users WHERE email = ?1').bind(email).first();
    if (u) {
      const link = [env.DB.prepare('UPDATE users SET google_sub = ?1, avatar = COALESCE(avatar, ?2), pass_hash = NULL, pass_salt = NULL WHERE id = ?3').bind(g.sub, avatar, u.id)];
      /* Účet s heslem mohl na cizí e-mail založit kdokoli. Google teď potvrdil majitele, takže staré heslo i všechna stará přihlášení končí. */
      if (u.pass_hash) link.push(env.DB.prepare('DELETE FROM sessions WHERE user_id = ?1').bind(u.id));
      await env.DB.batch(link);
    }
    else {
      const r = await env.DB.prepare('INSERT INTO users (email, name, google_sub, avatar) VALUES (?1, ?2, ?3, ?4)').bind(email, name, g.sub, avatar).run();
      u = { id: r.meta.last_row_id, isNew: true };
    }
    const headers = new Headers({ location: `${url.origin}${u.isNew ? '/test-urovne?vitej=1' : '/ucet?vitej=1'}` });
    headers.append('set-cookie', await createSession(env, u.id));
    headers.append('set-cookie', cookie('lf_oauth', '', 0));
    return new Response(null, { status: 302, headers });
  }

  /* ---- data přihlášeného uživatele ---- */
  if (path === '/api/leaderboard' && m === 'GET') {
    /* ?game=<id> = rekordy ve hře (z uloženého pokroku), jinak celkové XP */
    const short = n => n.split(' ')[0] + (n.split(' ')[1] ? ' ' + n.split(' ')[1][0] + '.' : '');
    const me = await currentUser(req, env).catch(() => null);
    const game = new URL(req.url).searchParams.get('game');
    if (game) {
      const g = GAME_RULES[game]; if (!g) return err('Neznámá hra.');
      const col = `CASE WHEN json_valid(progress) THEN json_extract(progress, '$.games."${game}"') END`;
      const where = `progress IS NOT NULL AND ${col} IS NOT NULL AND ${col} BETWEEN ${g.min} AND ${g.max}`;
      const { results } = await env.DB.prepare(`SELECT id, name, ${col} AS s FROM users WHERE ${where} ORDER BY s ${g.asc ? 'ASC' : 'DESC'}, id LIMIT 10`).all();
      let mine = null;
      if (me) {
        const r = await env.DB.prepare(`SELECT ${col} AS s FROM users WHERE id = ?1 AND ${where}`).bind(me.id).first();
        if (r) { const c = await env.DB.prepare(`SELECT COUNT(*) AS n FROM users WHERE ${where} AND ${col} ${g.asc ? '<' : '>'} ?1`).bind(r.s).first(); mine = { rank: c.n + 1, score: r.s }; }
      }
      const total = (await env.DB.prepare(`SELECT COUNT(*) AS n FROM users WHERE ${where}`).first()).n;
      return json({ game, total, mine, top: results.map(r => ({ name: short(r.name), score: r.s, me: !!me && r.id === me.id })) });
    }
    const { results } = await env.DB.prepare('SELECT id, name, xp FROM users WHERE xp > 0 ORDER BY xp DESC LIMIT 10').all();
    let mine = null;
    if (me && me.xp > 0) mine = { rank: (await env.DB.prepare('SELECT COUNT(*) AS n FROM users WHERE xp > ?1').bind(me.xp).first()).n + 1, score: me.xp };
    const total = (await env.DB.prepare('SELECT COUNT(*) AS n FROM users WHERE xp > 0').first()).n;
    return json({ total, mine, top: results.map(r => ({ name: short(r.name), xp: r.xp, score: r.xp, me: !!me && r.id === me.id })) });
  }
  const av = path.match(/^\/api\/avatar\/(\d+)$/);
  if (av && m === 'GET') {
    const row = await env.DB.prepare('SELECT avatar FROM users WHERE id = ?1').bind(Number(av[1])).first();
    let src; try { src = row && row.avatar ? new URL(row.avatar) : null; } catch { src = null; }
    if (!src || src.protocol !== 'https:' || !/(^|\.)googleusercontent\.com$/.test(src.hostname)) return new Response(null, { status: 404 });
    const r = await fetch(src.toString(), { cf: { cacheTtl: 86400, cacheEverything: true } });
    const type = r.headers.get('content-type') || '';
    if (!r.ok || !type.startsWith('image/')) return new Response(null, { status: 404 });
    return new Response(r.body, { headers: { 'content-type': type, 'cache-control': 'public, max-age=86400', 'x-content-type-options': 'nosniff' } });
  }

  if (path === '/api/me' && m === 'DELETE') {
    const u = await currentUser(req, env);
    if (!u) return err('Nejsi přihlášený.', 401);
    await env.DB.batch([
      env.DB.prepare('DELETE FROM post_likes WHERE user_id = ?1').bind(u.id),
      env.DB.prepare('DELETE FROM post_reports WHERE user_id = ?1').bind(u.id),
      env.DB.prepare('DELETE FROM post_likes WHERE post_id IN (SELECT id FROM posts WHERE user_id = ?1)').bind(u.id),
      env.DB.prepare('DELETE FROM post_reports WHERE post_id IN (SELECT id FROM posts WHERE user_id = ?1)').bind(u.id),
      env.DB.prepare('DELETE FROM posts WHERE user_id = ?1').bind(u.id),
      env.DB.prepare('DELETE FROM photo_uses WHERE user_id = ?1').bind(u.id),
      // Rezervace doučování zůstávají lektorovi (jméno a e-mail z formuláře), jen se odpojí od účtu.
      env.DB.prepare('UPDATE slots SET user_id = NULL WHERE user_id = ?1').bind(u.id),
      env.DB.prepare('DELETE FROM sessions WHERE user_id = ?1').bind(u.id),
      env.DB.prepare('DELETE FROM users WHERE id = ?1').bind(u.id)
    ]);
    return json({ ok: true }, 200, { 'set-cookie': cookie(COOKIE, '', 0) });
  }

  if (path.startsWith('/api/me/')) {
    const u = await currentUser(req, env);
    if (!u) return err('Nejsi přihlášený.', 401);
    if (path === '/api/me/progress' && m === 'PUT') {
      const body = await req.text();
      if (body.length > MAX_PROGRESS) return err('Pokrok je příliš velký.', 413);
      let p; try { p = JSON.parse(body).progress; } catch { return err('Neplatný požadavek.'); }
      if (!p || typeof p !== 'object') return err('Chybí pokrok.');
      const s = JSON.stringify(p);
      const day = today(), base = u.xp_day === day ? u.xp_base : u.xp;
      const xp = Math.min(xpOf(s), base + XP_PER_DAY);
      /* přibylo XP = člověk se právě něco naučil → poznamenáme si jen čas (pro „kdo se zrovna učí“ v adminu) */
      await env.DB.prepare(`UPDATE users SET progress = ?1, xp = ?2, last_learn = CASE WHEN ?2 > xp THEN datetime('now') ELSE last_learn END,
        last_seen = CASE WHEN ?2 > xp THEN datetime('now') ELSE last_seen END, xp_day = ?4, xp_base = ?5 WHERE id = ?3`).bind(s, xp, u.id, day, base).run();
      return json({ ok: true });
    }
    if (path === '/api/me/ping' && m === 'POST') {
      let b = {}; try { b = await req.json(); } catch {}
      /* jen sekce webu (např. /gramatika/akuzativ), bez parametrů za otazníkem */
      const page = String(b.page || '').split(/[?#]/)[0].toLowerCase().replace(/[^a-z0-9\-\/]/g, '').split('/').filter(Boolean).slice(0, 2).join('/').slice(0, 80);
      await env.DB.prepare(`UPDATE users SET last_seen = datetime('now'), last_page = ?1 WHERE id = ?2`).bind(page, u.id).run();
      return json({ ok: true });
    }
    if (path === '/api/me/export' && m === 'GET') {
      const full = await env.DB.prepare('SELECT id, email, name, avatar, google_sub IS NOT NULL AS google, xp, progress, created_at FROM users WHERE id = ?1').bind(u.id).first();
      let progress = null; try { progress = full.progress ? JSON.parse(full.progress) : null; } catch {}
      const [{ results: bookings }, { results: posts }, { results: photos }] = await Promise.all([
        env.DB.prepare('SELECT start, duration, name, email, level, note, booked_at FROM slots WHERE user_id = ?1 ORDER BY start').bind(u.id).all(),
        env.DB.prepare('SELECT id, parent_id, topic, body, status, created_at FROM posts WHERE user_id = ?1 ORDER BY id').bind(u.id).all(),
        env.DB.prepare('SELECT day, n FROM photo_uses WHERE user_id = ?1 ORDER BY day').bind(u.id).all()]);
      const data = { exported_at: new Date().toISOString(), account: { ...full, progress: undefined, google: !!full.google }, progress, bookings, forum_posts: posts, photo_translations_per_day: photos };
      return new Response(JSON.stringify(data, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'content-disposition': 'attachment; filename="langfanatic-moje-udaje.json"' } });
    }
    if (path === '/api/me/bookings' && m === 'GET') {
      const { results } = await env.DB.prepare(`SELECT id, start, duration, note FROM slots WHERE user_id = ?1 ORDER BY start DESC LIMIT 50`).bind(u.id).all();
      return json({ bookings: results });
    }
  }
  return null;
}
