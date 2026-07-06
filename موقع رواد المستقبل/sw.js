// ═══════════════════════════════════════════════════════════
//  Service Worker — رواد المستقبل PWA
//  Strategy:
//    • Static assets  → Cache First (fast loads)
//    • HTML pages     → Network First (always fresh content)
//    • Firebase/CDN   → Network Only (real-time data)
// ═══════════════════════════════════════════════════════════

const CACHE_NAME = 'rwad-v9';

// Static assets to pre-cache on install
const PRECACHE_URLS = [
    './',
    './index.html',
    './login.html',
    './register.html',
    './participant.html',
    './organizer.html',
    './leaderboard.html',
    './media.html',
    './wheel.html',
    './edit-wheel.html',
    './admin/login.html',
    './admin/dashboard.html',
    './css/style.css',
    './css/redesign.css',
    './js/db.js',
    './js/main.js',
    './js/admin.js',
    './images/logo.png',
    './images/icon-192.png',
    './images/icon-512.png',
    './offline.html'
];

// URLs that should always go to network (Firebase & Google CDN)
const NETWORK_ONLY_PATTERNS = [
    'firebasejs',
    'firebaseio.com',
    'firebase.google.com',
    'googleapis.com',
    'gstatic.com',
    'fonts.googleapis.com',
    'fonts.gstatic.com'
];

// ── Install: pre-cache static assets ────────────────────────
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            console.log('[SW] Pre-caching static assets...');
            // Cache what's available, ignore failures (some files may not exist yet)
            return Promise.allSettled(
                PRECACHE_URLS.map(url =>
                    cache.add(url).catch(() => {}) // Ignore individual failures
                )
            );
        }).then(() => {
            console.log('[SW] Install complete.');
            return self.skipWaiting(); // Activate immediately
        })
    );
});

// ── Activate: clean up old caches ───────────────────────────
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => {
                        console.log('[SW] Deleting old cache:', key);
                        return caches.delete(key);
                    })
            )
        ).then(() => {
            console.log('[SW] Activated. Claiming clients...');
            return self.clients.claim();
        })
    );
});

// ── Fetch: routing strategy ──────────────────────────────────
self.addEventListener('fetch', event => {
    const url = event.request.url;

    // 1. Network-only for Firebase and external CDNs
    if (NETWORK_ONLY_PATTERNS.some(p => url.includes(p))) {
        event.respondWith(fetch(event.request));
        return;
    }

    // 2. Only handle GET requests
    if (event.request.method !== 'GET') return;

    // 3. HTML pages → Network First (always try to get latest page)
    if (event.request.headers.get('accept')?.includes('text/html') || url.endsWith('.html') || url.endsWith('/')) {
        event.respondWith(networkFirstWithFallback(event.request));
        return;
    }

    // 4. Static assets (CSS, JS, images) → Cache First
    event.respondWith(cacheFirstWithNetworkFallback(event.request));
});

// ── Strategy: Network First ──────────────────────────────────
async function networkFirstWithFallback(request) {
    const cache = await caches.open(CACHE_NAME);
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            cache.put(request, networkResponse.clone()); // Update cache
        }
        return networkResponse;
    } catch {
        // Network failed → try cache
        const cached = await cache.match(request);
        if (cached) return cached;
        // Nothing in cache → show offline page
        return cache.match('./offline.html') || new Response(
            '<h1 style="font-family:sans-serif;text-align:center;margin-top:50px;color:#d90429;">تنبيه: لا يوجد اتصال بالإنترنت</h1>',
            { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
    }
}

// ── Strategy: Cache First ────────────────────────────────────
async function cacheFirstWithNetworkFallback(request) {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;

    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            cache.put(request, networkResponse.clone());
        }
        return networkResponse;
    } catch {
        return new Response('', { status: 503 });
    }
}

// ── Background Sync (for future offline form submissions) ────
self.addEventListener('sync', event => {
    if (event.tag === 'sync-registrations') {
        console.log('[SW] Background sync triggered: sync-registrations');
        // Firebase handles its own sync, so this is a no-op for now
    }
});

// ── Push Notifications (future feature) ─────────────────────
self.addEventListener('push', event => {
    if (!event.data) return;
    const data = event.data.json();
    event.waitUntil(
        self.registration.showNotification(data.title || 'رواد المستقبل', {
            body: data.body || '',
            icon: './images/icon-192.png',
            badge: './images/icon-192.png',
            dir: 'rtl',
            lang: 'ar'
        })
    );
});
