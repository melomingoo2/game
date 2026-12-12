/* 어린이 놀이터 — offline service worker (hand-written, hub level; files.json is made by
 * .claude/scripts/six-year-publish.sh).
 *
 * Once a page has been opened here, it plays without the internet:
 * - installing saves the hub (its page, game list, icons and card pictures);
 * - opening a game saves every file of that game first (from files.json), not only the ones the
 *   first screen happened to load, so later screens, voices and rewards work offline too;
 * - then, quietly in the background, every other game is saved too, so after one visit online
 *   the whole playground works offline (a few MB a game);
 * - every visit online compares files.json's hashes with what is saved and fetches only the
 *   files that changed, so a new publish reaches the tablet on its next visit.
 * Pages are answered from the cache first (fast, and the same offline), the network second.
 */
const CACHE = 'playground-v1';
const SCOPE = self.registration.scope;              // ends with '/', e.g. https://x.github.io/game/
const abs = p => new URL(p, SCOPE).href;

/** files.json: fresh from the network when it can, otherwise the saved copy. */
async function manifest(fresh) {
  const c = await caches.open(CACHE);
  if (fresh) {
    try {
      const r = await fetch(abs('files.json'), { cache: 'no-store' });
      if (r.ok) { await c.put(abs('files.json'), r.clone()); return await r.json(); }
    } catch (e) { /* offline: use the saved copy */ }
  }
  const saved = await c.match(abs('files.json'));
  return saved ? saved.json() : null;
}

/** Saves the listed files ([path, hash] pairs) that are missing or changed. Each saved copy
 * carries its hash in an X-Saved-Hash header, so saves can run side by side safely. */
async function save(list) {
  const c = await caches.open(CACHE);
  for (const [p, h] of list) {
    const old = await c.match(abs(p));
    if (old && old.headers.get('X-Saved-Hash') === h) continue;
    try {
      const r = await fetch(abs(p), { cache: 'no-cache' });
      if (!r.ok) continue;
      const headers = new Headers(r.headers); headers.set('X-Saved-Hash', h);
      await c.put(abs(p), new Response(await r.blob(), { status: 200, headers }));
    } catch (e) { /* offline: try again on the next visit */ }
  }
}

/** The game folder a page belongs to ('cake-kitchen'), or '' for the hub. */
function gameOf(url) {
  const rest = url.slice(SCOPE.length).split(/[?#]/)[0];
  return rest.includes('/') ? rest.split('/')[0] : '';
}

const lastCheck = {};
let allRunning = false;
/** On a visit: bring the hub and the game being opened up to date first (at most once a minute
 * each), then every other game in the background (one pass at a time). */
async function refresh(game) {
  const now = Date.now(), key = game || '_hub';
  if (lastCheck[key] && now - lastCheck[key] < 60000) return;
  lastCheck[key] = now;
  const m = await manifest(true);
  if (!m) return;
  if (game && m.games[game]) await save(m.games[game]);
  await save(m.hub);
  if (allRunning) return;
  allRunning = true;
  try { for (const g of Object.keys(m.games)) if (g !== game) await save(m.games[g]); } finally { allRunning = false; }
}

self.addEventListener('install', e => {
  e.waitUntil(manifest(true).then(m => m && save(m.hub)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => {  // a page asks to save a game: { type: 'refresh', game }
  if (e.data && e.data.type === 'refresh') e.waitUntil(refresh(e.data.game || ''));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(SCOPE)) return;
  const nav = req.mode === 'navigate';
  let url = req.url.split('#')[0];
  if (nav && url.split('?')[0].endsWith('/')) url = url.split('?')[0] + 'index.html';
  if (nav) e.waitUntil(refresh(gameOf(url)));
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(url, { ignoreSearch: true });  // ?lang=en and other settings share one copy
    if (hit) return hit;
    try {
      const r = await fetch(req);
      if (r.ok && r.type === 'basic') c.put(url.split('?')[0], r.clone());
      return r;
    } catch (err) {
      if (nav) { const hub = await c.match(abs('index.html')); if (hub) return hub; }
      return new Response('', { status: 504, statusText: 'offline' });
    }
  })());
});
