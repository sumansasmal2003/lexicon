import { NextResponse } from "next/server";

const CACHE_NAME = "lexicon-offline-v2";

const SW_SOURCE = `
const CACHE_NAME = "lexicon-offline-v1";
const STATIC_ASSETS = [
  "/",
  "/manifest.webmanifest",
  "/icon.svg",
  "/pwa-icon/192",
  "/pwa-icon/512"
];

const OFFLINE_FALLBACK_HTML = \`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Offline · Lexicon</title>
  <style>
    body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070707;color:#fafafa;font-family:system-ui,-apple-system,sans-serif;padding:24px;}
    .card{max-width:420px;border:1px solid rgba(255,255,255,.14);border-radius:24px;padding:28px;background:#121212;text-align:center;}
    h1{margin:0 0 10px;font-size:20px;letter-spacing:-0.02em;}
    p{margin:0 0 20px;font-size:13px;line-height:1.6;color:#a1a1aa;}
    a,button{display:inline-block;padding:10px 18px;border-radius:999px;background:#fafafa;color:#070707;font-size:12px;font-weight:700;text-decoration:none;border:0;cursor:pointer;}
  </style>
</head>
<body>
  <div class="card">
    <h1>You are offline</h1>
    <p>This chapter was not cached yet. Any lessons, writing guides, or cheat sheets you visited earlier remain available offline, and your local progress will auto-sync when you reconnect.</p>
    <button onclick="location.reload()">Try Again</button>
  </div>
</body>
</html>\`;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never cache admin, user sync state, or live AI/PDF endpoints
  if (
    url.pathname.startsWith("/api/admin") ||
    url.pathname.startsWith("/api/user") ||
    url.pathname.startsWith("/admin") ||
    url.pathname.startsWith("/sw.js")
  ) {
    return;
  }

  // Static Next.js assets & icons -> Stale-While-Revalidate
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/pwa-icon/") ||
    url.pathname === "/icon.svg" ||
    url.pathname === "/icon.png"
  ) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          const networkFetch = fetch(req)
            .then((res) => {
              if (res && res.ok) cache.put(req, res.clone());
              return res;
            })
            .catch(() => cached);
          return cached || networkFetch;
        })
      )
    );
    return;
  }

  // HTML page navigations & read-only grammar/writing APIs -> Network-First with Cache Fallback
  const isNav = req.mode === "navigate";
  const isReadOnlyApi =
    url.pathname === "/api/grammar/meta" ||
    url.pathname.startsWith("/api/grammar/lessons/") ||
    url.pathname === "/api/writing" ||
    url.pathname.startsWith("/api/writing/") ||
    url.pathname === "/api/dictionary";

  if (isNav || isReadOnlyApi) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((cached) => {
            if (cached) return cached;
            if (isNav) {
              return new Response(OFFLINE_FALLBACK_HTML, {
                status: 200,
                headers: { "Content-Type": "text/html; charset=utf-8" },
              });
            }
            return new Response(JSON.stringify({ ok: false, offline: true }), {
              status: 503,
              headers: { "Content-Type": "application/json" },
            });
          })
        )
    );
  }
});
`;

const DEV_CLEANUP_SW = `
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
  );
});
`;

export function GET() {
  const body = process.env.NODE_ENV === "production" ? SW_SOURCE : DEV_CLEANUP_SW;
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Service-Worker-Allowed": "/",
      "Cache-Control": "no-cache, no-store, must-revalidate",
    },
  });
}
