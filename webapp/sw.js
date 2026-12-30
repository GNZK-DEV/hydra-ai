/* Shell-only cache. Never cache API responses, conversations or credentials. */
const SHELL = "hydra-shell-v5";
const ASSETS = [
  "/app/",
  "/app/index.html",
  "/app/styles.css",
  "/app/app.js",
  "/app/i18n.js",
  "/app/manifest.webmanifest",
  "/app/icons/icon.svg",
  "/app/icons/icon-192.png",
  "/app/icons/icon-512.png",
  "/app/icons/icon-maskable-512.png",
  "/app/icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(SHELL).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== SHELL).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.pathname.startsWith("/assistant/api/") || url.pathname.startsWith("/admin/api/") ||
      url.pathname.startsWith("/v1/")) {
    return; // never touch API traffic
  }
  if (event.request.method !== "GET") return;
  // Network first so an updated host always wins; fall back to the cached shell
  // when offline. Query strings (?v=6) are ignored on the cache lookup, because
  // the precached keys have no version suffix.
  event.respondWith(
    fetch(event.request).then((res) => {
      if (res && res.ok && url.origin === self.location.origin) {
        const copy = res.clone();
        caches.open(SHELL).then((c) => c.put(event.request, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(event.request, { ignoreSearch: true }).then((hit) =>
      hit || (event.request.mode === "navigate" ? caches.match("/app/index.html") : Response.error())
    ))
  );
});
/* ---------- Web Push ---------- */
self.addEventListener("push", (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { title: "HYDRA", body: "" }; }
  const title = data.title || "HYDRA";
  const body = data.body || "";
  event.waitUntil(self.registration.showNotification(title, {
    body,
    icon: "/app/icons/icon-192.png",
    badge: "/app/icons/icon-192.png",
    tag: data.id ? `hydra-${data.id}` : undefined,
    data: { url: data.url || "/app/", id: data.id || null },
    silent: false,
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/app/";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if (c.url.includes("/app/")) { c.navigate(url); return c.focus(); }
      }
      return self.clients.openWindow(url);
    })
  );
});