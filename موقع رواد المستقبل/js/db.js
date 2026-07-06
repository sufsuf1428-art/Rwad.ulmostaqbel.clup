// ═══════════════════════════════════════════════════════
//  Database Helper — Firebase Realtime Database Only
//  Project: Rowad Al-Mustaqbal (رواد المستقبل)
// ═══════════════════════════════════════════════════════
(function (global) {

    // ── Firebase Configuration ──────────────────────────
    const FIREBASE_CONFIG = {
        apiKey: "AIzaSyBcVfNpVxaQctGkPr4ZLzXs3dBc4hoWwmY",
        authDomain: "rwad-ulmustaqbel.firebaseapp.com",
        databaseURL: "https://rwad-ulmustaqbel-default-rtdb.firebaseio.com",
        projectId: "rwad-ulmustaqbel",
        storageBucket: "rwad-ulmustaqbel.firebasestorage.app",
        messagingSenderId: "883977842394",
        appId: "1:883977842394:web:9a89fd85d198a6a84c3fe3",
        measurementId: "G-FN746VZDV4"
    };

    // ── Helper: load a CDN script tag ───────────────────
    function loadScript(url) {
        return new Promise((resolve, reject) => {
            if (document.querySelector(`script[src="${url}"]`)) {
                resolve();
                return;
            }
            const s = document.createElement('script');
            s.src = url;
            s.onload = () => resolve();
            s.onerror = () => reject(new Error('Failed to load: ' + url));
            document.head.appendChild(s);
        });
    }

    // ── DB Object ───────────────────────────────────────
    const db = {
        _ready: null,       // Promise that resolves when Firebase is ready
        _initialized: false,

        // Initialize Firebase (called automatically on first use)
        init() {
            if (this._ready) return this._ready;

            this._ready = (async () => {
                try {
                    // Load Firebase compat SDK (works on file:// and https://)
                    await loadScript('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
                    await loadScript('https://www.gstatic.com/firebasejs/10.14.1/firebase-database-compat.js');

                    if (!firebase.apps.length) {
                        firebase.initializeApp(FIREBASE_CONFIG);
                    }

                    this._initialized = true;
                    console.log('✅ Firebase Realtime Database connected.');
                } catch (err) {
                    console.error('❌ Firebase failed to initialize:', err);
                    throw err; // Let callers handle failure
                }
            })();

            return this._ready;
        },

        // ── Public API ──────────────────────────────────

        /** Read a value from Firebase */
        async get(key) {
            await this.init();
            const snapshot = await firebase.database().ref(key).once('value');
            return snapshot.val();
        },

        /** Write a value to Firebase */
        async set(key, value) {
            await this.init();
            await firebase.database().ref(key).set(value);
        },

        /** Delete a key from Firebase */
        async remove(key) {
            await this.init();
            await firebase.database().ref(key).remove();
        },

        /**
         * Listen for real-time changes on a key.
         * Fires callback immediately with current value, then on every change.
         * Returns an unsubscribe function.
         */
        async listen(key, callback) {
            await this.init();
            const ref = firebase.database().ref(key);
            ref.on('value', snapshot => callback(snapshot.val()));
            // Return unsubscribe function
            return () => ref.off('value');
        },

        /** Stop listening to a key */
        unlisten(key) {
            if (this._initialized) {
                try { firebase.database().ref(key).off(); } catch (e) {}
            }
        }
    };

    // ── Auto-init & cleanup on page load ────────────────
    db.init().then(async () => {
        try {
            // Remove target organizer if they exist
            const organizers = await db.get('organizers') || [];
            const filtered = organizers.filter(o => {
                if (o.name && (
                    o.name.includes('اللسب') ||
                    o.name.includes('اللّسب') ||
                    o.name.includes('اللس') ||
                    o.name.includes('اللب')
                )) return false;
                return true;
            });
            if (filtered.length !== organizers.length) {
                await db.set('organizers', filtered);
                // Logout if currently logged in as the removed organizer
                const storedName = sessionStorage.getItem('organizerName') || localStorage.getItem('organizerName') || '';
                if (storedName.includes('اللسب') || storedName.includes('اللّسب') ||
                    storedName.includes('اللس') || storedName.includes('اللب')) {
                    sessionStorage.clear();
                    ['organizerLoggedIn','organizerEmail','organizerName','organizerPermissions']
                        .forEach(k => localStorage.removeItem(k));
                    window.location.href = 'login.html';
                }
            }
        } catch (err) {
            console.error('DB cleanup error:', err);
        }
    }).catch(() => {
        // Firebase failed — show a visible error to the user
        console.error('❌ Could not connect to Firebase. Please check your internet connection.');
        const banner = document.createElement('div');
        banner.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:#e63946;color:#fff;text-align:center;padding:12px 20px;font-size:1rem;font-weight:700;';
        banner.innerHTML = '<span class="material-symbols-outlined align-middle icon-filled" style="font-size:1.2rem;margin-left:6px;color:#fff;">warning</span> تعذّر الاتصال بقاعدة البيانات. يرجى التحقق من اتصالك بالإنترنت وإعادة تحميل الصفحة.';
        document.body.prepend(banner);
    });

    // Expose globally
    global.db = db;
    global.GOOGLE_SHEETS_CSV_URL = "https://docs.google.com/spreadsheets/d/1In7HgA9Mw-aV0g36o_Hwk8UtriLjEBYpbVlIDI6jhXI/export?format=csv";

})(window);
