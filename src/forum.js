/* LangFanatic – Diskuze (veřejná nástěnka pro všechny)
 *   GET    /api/forum?topic=&before=        příspěvky (nejnovější nahoře) i s odpověďmi
 *   POST   /api/forum  {body, topic, parent_id?}   nový příspěvek / odpověď (jen přihlášení)
 *   DELETE /api/forum/:id                   smazat vlastní příspěvek (lektor může smazat jakýkoli)
 *   POST   /api/forum/:id/like              to se mi líbí / zrušit
 *   POST   /api/forum/:id/report            nahlásit nevhodný příspěvek (3 nahlášení = skryje se)
 */
import { avatarUrl } from './auth.js';

export const FORUM_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS posts (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     user_id INTEGER NOT NULL,
     parent_id INTEGER,
     topic TEXT NOT NULL DEFAULT 'pokec',
     body TEXT NOT NULL,
     status INTEGER NOT NULL DEFAULT 0,
     created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
  `CREATE INDEX IF NOT EXISTS posts_parent ON posts(parent_id, id)`,
  `CREATE INDEX IF NOT EXISTS posts_user ON posts(user_id, id)`,
  `CREATE TABLE IF NOT EXISTS post_likes (post_id INTEGER NOT NULL, user_id INTEGER NOT NULL, PRIMARY KEY (post_id, user_id))`,
  `CREATE TABLE IF NOT EXISTS post_reports (post_id INTEGER NOT NULL, user_id INTEGER NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')), PRIMARY KEY (post_id, user_id))`
];
// status: 0 = viditelný, 1 = smazaný autorem nebo lektorem, 2 = skrytý po nahlášení
export const TOPICS = { otazka: 'Otázka', tip: 'Tip', pokec: 'Pokec', hledam: 'Hledám parťáka' };
const PAGE = 15, MAX_LEN = 1500, REPORTS_TO_HIDE = 3;

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
});
const err = (msg, status = 400) => json({ error: msg }, status);
const cleanBody = s => String(s || '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/\n{3,}/g, '\n\n').trim();

export async function handleForum(req, env, url, { user, admin }) {
  const path = url.pathname.replace(/\/+$/, ''), m = req.method;
  if (!path.startsWith('/api/forum')) return null;
  const uid = user ? user.id : 0;

  if (path === '/api/forum' && m === 'GET') {
    const topic = TOPICS[url.searchParams.get('topic')] ? url.searchParams.get('topic') : null;
    const before = Number(url.searchParams.get('before')) || 1e12;
    const q = `SELECT p.id, p.parent_id, p.topic, p.body, p.status, p.created_at, p.user_id, u.name, u.avatar,
        (SELECT COUNT(*) FROM post_likes l WHERE l.post_id = p.id) AS likes,
        EXISTS(SELECT 1 FROM post_likes l WHERE l.post_id = p.id AND l.user_id = ?1) AS liked,
        (SELECT COUNT(*) FROM post_reports r WHERE r.post_id = p.id) AS reports
      FROM posts p JOIN users u ON u.id = p.user_id`;
    const top = (await env.DB.prepare(`${q} WHERE p.parent_id IS NULL AND p.status = 0 AND p.id < ?2 ${topic ? 'AND p.topic = ?3' : ''} ORDER BY p.id DESC LIMIT ${PAGE + 1}`)
      .bind(uid, before, ...(topic ? [topic] : [])).all()).results;
    const more = top.length > PAGE; if (more) top.pop();
    let replies = [];
    if (top.length) {
      const ids = top.map(p => p.id);
      replies = (await env.DB.prepare(`${q} WHERE p.parent_id IN (${ids.map(() => '?').join(',')}) AND p.status = 0 ORDER BY p.id LIMIT 600`).bind(uid, ...ids).all()).results;
    }
    const out = p => ({ id: p.id, parent_id: p.parent_id, topic: p.topic, body: p.body, at: p.created_at.replace(' ', 'T') + 'Z',
      author: { name: p.name, avatar: avatarUrl(p.user_id, p.avatar) }, likes: p.likes, liked: !!p.liked, mine: !!uid && p.user_id === uid,
      ...(admin ? { reports: p.reports } : {}) });
    return json({ posts: top.map(p => ({ ...out(p), replies: replies.filter(r => r.parent_id === p.id).map(out) })), more, topics: TOPICS });
  }

  if (!user) return err('Pro psaní do diskuze se prosím přihlas.', 401);

  if (path === '/api/forum' && m === 'POST') {
    let b; try { b = await req.json(); } catch { return err('Neplatný požadavek.'); }
    const body = cleanBody(b.body);
    if (body.length < 2) return err('Příspěvek je prázdný.');
    if (body.length > MAX_LEN) return err(`Příspěvek je moc dlouhý (max. ${MAX_LEN} znaků).`);
    const parent = Number(b.parent_id) || null;
    let topic = TOPICS[b.topic] ? b.topic : 'pokec';
    if (parent) {
      const p = await env.DB.prepare('SELECT id, topic FROM posts WHERE id = ?1 AND parent_id IS NULL AND status = 0').bind(parent).first();
      if (!p) return err('Příspěvek, na který odpovídáš, už neexistuje.', 404);
      topic = p.topic;
    }
    if (!admin) {
      const last = await env.DB.prepare(`SELECT
          (SELECT COUNT(*) FROM posts WHERE user_id = ?1 AND created_at >= datetime('now', '-20 seconds')) AS recent,
          (SELECT COUNT(*) FROM posts WHERE user_id = ?1 AND created_at >= datetime('now', '-1 day')) AS day,
          (SELECT COUNT(*) FROM posts WHERE user_id = ?1 AND body = ?2 AND created_at >= datetime('now', '-1 hour')) AS dup`).bind(user.id, body).first();
      if (last.recent) return err('Píšeš moc rychle. Chvilku počkej a zkus to znovu.', 429);
      if (last.day >= 40) return err('Na dnešek už jsi napsal(a) hodně příspěvků. Zkus to prosím zítra.', 429);
      if (last.dup) return err('Tenhle příspěvek už jsi poslal(a).', 409);
    }
    const r = await env.DB.prepare('INSERT INTO posts (user_id, parent_id, topic, body) VALUES (?1, ?2, ?3, ?4)').bind(user.id, parent, topic, body).run();
    return json({ ok: true, id: r.meta.last_row_id });
  }

  const mm = path.match(/^\/api\/forum\/(\d+)(?:\/(like|report))?$/);
  if (!mm) return err('Nenalezeno.', 404);
  const id = Number(mm[1]);
  const post = await env.DB.prepare('SELECT id, user_id, status FROM posts WHERE id = ?1').bind(id).first();
  if (!post || post.status === 1) return err('Příspěvek neexistuje.', 404);

  if (!mm[2] && m === 'DELETE') {
    if (post.user_id !== user.id && !admin) return err('Smazat můžeš jen svůj příspěvek.', 403);
    await env.DB.batch([
      env.DB.prepare('UPDATE posts SET status = 1 WHERE id = ?1 OR parent_id = ?1').bind(id)
    ]);
    return json({ ok: true });
  }
  if (mm[2] === 'like' && m === 'POST') {
    const del = await env.DB.prepare('DELETE FROM post_likes WHERE post_id = ?1 AND user_id = ?2').bind(id, user.id).run();
    if (!del.meta.changes) await env.DB.prepare('INSERT OR IGNORE INTO post_likes (post_id, user_id) VALUES (?1, ?2)').bind(id, user.id).run();
    const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM post_likes WHERE post_id = ?1').bind(id).first();
    return json({ ok: true, liked: !del.meta.changes, likes: n.n });
  }
  if (mm[2] === 'report' && m === 'POST') {
    if (post.user_id === user.id) return err('Vlastní příspěvek nahlásit nejde.');
    await env.DB.prepare('INSERT OR IGNORE INTO post_reports (post_id, user_id) VALUES (?1, ?2)').bind(id, user.id).run();
    const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM post_reports WHERE post_id = ?1').bind(id).first();
    if (n.n >= REPORTS_TO_HIDE) await env.DB.prepare('UPDATE posts SET status = 2 WHERE id = ?1 AND status = 0').bind(id).run();
    return json({ ok: true });
  }
  return err('Nenalezeno.', 404);
}
