const CACHE_PREFIX = "wapst-shell:" + new URL(self.registration.scope).pathname + ":";
const CACHE_NAME = CACHE_PREFIX + "v3";
const LEGACY_CACHE_NAMES = ["wapst-shell-v1"];
const APP_SHELL_PATHS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/icons/wapst.svg",
  "./src/core/config.js",
  "./src/services/supabase.js",
  "./src/features/chats/demo-data.js",
  "./src/features/contacts/contact-store.js",
  "./src/features/settings/settings-panel.js",
  "./src/app/bootstrap.js",
  "./src/app/pwa.js",
  "./src/app/zoom-guard.js",
  "./src/styles/tokens.css",
  "./src/styles/app.css",
  "./src/styles/settings.css",
  "./src/styles/features.css"
];
const APP_SHELL_URL = new URL("./index.html", self.registration.scope).href;
const API_PATH_PATTERNS = [
  /\\/functions\\/v1\\//,
  /\\/rest\\/v1\\//,
  /\\/storage\\/v1\\//,
  /\\/realtime\\/v1\\//,
  /\\/api\\//
];
function isApiRequest(url) { return API_PATH_PATTERNS.some(pattern => pattern.test(url.pathname)); }
function isWithinScope(url) { return url.pathname.startsWith(new URL(self.registration.scope).pathname); }
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL_PATHS.map(path => new URL(path, self.registration.scope).href));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const obsolete = keys.filter(key => (key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME) || LEGACY_CACHE_NAMES.includes(key));
    await Promise.all(obsolete.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || !isWithinScope(url) || isApiRequest(url)) return;
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok && response.type === "basic") {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(APP_SHELL_URL, response.clone());
        }
        return response;
      } catch {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match(APP_SHELL_URL)) || Response.error();
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok && response.type === "basic") await cache.put(request, response.clone());
    return response;
  })());
});
