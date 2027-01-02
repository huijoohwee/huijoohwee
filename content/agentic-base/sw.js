const CACHE = 'agentic-base-route-b57df8863efb667d3ce28a5ce0ba1bc0e7b1eaf4';
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest?v=32",
  "./styles.css?v=35",
  "./panel-section.css",
  "./browser-data-view.css?v=36",
  "./toolbar.css",
  "./app.mjs?v=36",
  "./browser-data-view.js?v=36",
  "./dropdown-menus.js?v=31",
  "./src/adapters/indexeddb.mjs",
  "./src/adapters/memory.mjs",
  "./src/engine.mjs",
  "./src/errors.mjs",
  "./src/index.mjs",
  "./src/projectors.mjs",
  "./src/query.mjs",
  "./src/record-changes.mjs",
  "./src/record-field-controls.mjs",
  "./src/record-fields.mjs",
  "./src/record-history.mjs",
  "./src/record-links.mjs",
  "./src/record-workspace.mjs",
  "./src/relational-table.mjs",
  "./src/saved-views.mjs",
  "./src/schema.mjs",
  "./src/value-rules.mjs"
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('agentic-base-') && key !== CACHE)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const url = new URL(request.url);
    const cached = await cache.match(request) ?? (request.mode === 'navigate'
      ? await cache.match(url.pathname, { ignoreSearch: true }) : null);
    return cached ?? fetch(request);
  }));
});
