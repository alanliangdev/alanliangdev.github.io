// Keeps the whole game on the phone, so it opens with no internet. web/page.ts fills in the two blanks.
// Kept for the whole website, so the folder is in the name.
const OURS = `nod-if-you-know-${new URL(self.registration.scope).pathname}-`;
const NAME = `${OURS}0e2fc4185e50`;
const FILES = JSON.parse('["./","./assets/familjen-grotesk-latin-DHszBIP7.woff2","./assets/anybody-latin-ext-CgSYRcCv.woff2","./assets/anybody-latin-CxzYSWEJ.woff2","./assets/anybody-vietnamese-CzZcz2ux.woff2","./assets/familjen-grotesk-vietnamese-DigPtK6w.woff2","./assets/familjen-grotesk-latin-ext-ylE9KFuY.woff2","./assets/index-TrEg8wQG.css","./assets/index-CQ6-3-xF.js","./assets/web-CjF9q3c-.js","./icon.svg","./licences.txt","./icon-180.png","./icon-192.png","./icon-512.png","./app.webmanifest"]');

const fresh = (f) => new Request(f, { cache: 'reload' });
// All of it or none of it. A website may still hand out its last page for a while after a change, and that one would be
// kept for good next to files it doesn't know. Then this fails, and the browser tries again on a later visit.
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const [page, ...rest] = FILES;
    const answer = await fetch(fresh(page));
    const html = await answer.clone().text();
    const named = html.match(/\.\/assets\/[^"]+/g) ?? [];
    if (!answer.ok || !named.length || !named.every((f) => rest.includes(f))) throw new Error('The page is from another version');
    const cache = await caches.open(NAME);
    await cache.addAll(rest.map(fresh));
    await cache.put(page, answer);
  })());
});
// A new version waits until the page is opened again and asks for it (src/app/offline.ts), so nothing changes in the middle of a round.
self.addEventListener('message', (e) => {
  if (e.data === 'now') self.skipWaiting();
});
// Other pages of the same website may keep files of their own.
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((names) => Promise.all(names.filter((n) => n.startsWith(OURS) && n !== NAME).map((n) => caches.delete(n)))));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const page = new URL(self.registration.scope);
  if (url.origin !== page.origin) return;
  // Only the game's own page. A page in a folder below it is somebody else's.
  const wanted = e.request.mode !== 'navigate' ? e.request : [page.pathname, `${page.pathname}index.html`].includes(url.pathname) ? page.href : null;
  // Servers may say a file depends on who asked for it. None of these do.
  if (wanted) e.respondWith(caches.open(NAME).then((cache) => cache.match(wanted, { ignoreVary: true })).then((kept) => kept ?? fetch(e.request)));
});
