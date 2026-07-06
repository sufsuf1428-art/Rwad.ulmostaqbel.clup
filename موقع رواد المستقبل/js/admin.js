// Admin JavaScript for Rowad Al-Mustaqbal Dashboard & Login
document.addEventListener('DOMContentLoaded', async () => {
    
    // Check if on login page vs dashboard page
    const loginForm = document.getElementById('admin-login-form');
    const isDashboard = document.getElementById('admin-sidebar') !== null;

    // 1. Auth Guard for Admin Dashboard
    if (isDashboard) {
        const isLoggedIn = sessionStorage.getItem('adminLoggedIn') === 'true' || localStorage.getItem('adminLoggedIn') === 'true';
        if (!isLoggedIn) {
            // Redirect immediately to login page
            window.location.href = 'login.html';
            return;
        }
    }

    // 2. Admin Login Action
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = document.getElementById('email').value.trim();
            const passwordInput = document.getElementById('password').value.trim();
            const remember = document.getElementById('admin-remember') ? document.getElementById('admin-remember').checked : false;

            if (emailInput === 'sufsuf1428@gmail.com' && passwordInput === '123456') {
                const allPerms = ['qimam_stars', 'hamat_stars', 'registration', 'surveys', 'attendance_qimam', 'attendance_hamat', 'announcements'];
                if (remember) {
                    localStorage.setItem('adminLoggedIn', 'true');
                    localStorage.setItem('adminEmail', emailInput);
                    localStorage.setItem('organizerLoggedIn', 'true');
                    localStorage.setItem('organizerEmail', emailInput);
                    localStorage.setItem('organizerName', 'المشرف العام');
                    localStorage.setItem('organizerPermissions', JSON.stringify(allPerms));
                    
                    sessionStorage.removeItem('adminLoggedIn');
                    sessionStorage.removeItem('adminEmail');
                    sessionStorage.removeItem('organizerLoggedIn');
                    sessionStorage.removeItem('organizerEmail');
                    sessionStorage.removeItem('organizerName');
                    sessionStorage.removeItem('organizerPermissions');
                } else {
                    sessionStorage.setItem('adminLoggedIn', 'true');
                    sessionStorage.setItem('adminEmail', emailInput);
                    sessionStorage.setItem('organizerLoggedIn', 'true');
                    sessionStorage.setItem('organizerEmail', emailInput);
                    sessionStorage.setItem('organizerName', 'المشرف العام');
                    sessionStorage.setItem('organizerPermissions', JSON.stringify(allPerms));
                    
                    localStorage.removeItem('adminLoggedIn');
                    localStorage.removeItem('adminEmail');
                    localStorage.removeItem('organizerLoggedIn');
                    localStorage.removeItem('organizerEmail');
                    localStorage.removeItem('organizerName');
                    localStorage.removeItem('organizerPermissions');
                }
                // Success redirect
                showAdminToast('تم تسجيل الدخول بنجاح', 'جاري تحويلك للوحة التحكم...', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                showAdminToast('فشل تسجيل الدخول', 'البريد الإلكتروني أو كلمة المرور غير صحيحة.', 'error');
            }
        });
    }

    // 3. Admin Logout Action
    const logoutBtn = document.getElementById('admin-logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            sessionStorage.removeItem('adminLoggedIn');
            sessionStorage.removeItem('adminEmail');
            localStorage.removeItem('adminLoggedIn');
            localStorage.removeItem('adminEmail');
            sessionStorage.removeItem('organizerLoggedIn');
            sessionStorage.removeItem('organizerEmail');
            sessionStorage.removeItem('organizerName');
            sessionStorage.removeItem('organizerPermissions');
            localStorage.removeItem('organizerLoggedIn');
            localStorage.removeItem('organizerEmail');
            localStorage.removeItem('organizerName');
            localStorage.removeItem('organizerPermissions');
            showAdminToast('تم تسجيل الخروج', 'نأمل رؤيتك قريباً.', 'success');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1000);
        });
    }

    // 4. Panel Switching / Navigation & Liquid Indicator
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const panels = document.querySelectorAll('.dashboard-panel');
    const indicator = document.getElementById('sidebar-indicator');
    
    let previousActiveIndex = 0;
    
    function getLinkIndex(link) {
        return Array.from(sidebarLinks).indexOf(link);
    }
    
    function updateSidebarIndicator(activeLink, isInitial = false) {
        if (!indicator || !activeLink) return;
        
        const newActiveIndex = getLinkIndex(activeLink);
        
        // تطبيق تأثير التمدد السائل عند الانتقال (Stretch Liquid Effect)
        if (!isInitial && newActiveIndex !== previousActiveIndex && previousActiveIndex !== -1) {
            const isMovingDown = newActiveIndex > previousActiveIndex;
            indicator.classList.remove('moving-up', 'moving-down');
            indicator.classList.add(isMovingDown ? 'moving-down' : 'moving-up');
            
            // إزالة تأثير التمدد بعد اكتمال الحركة
            setTimeout(() => {
                indicator.classList.remove('moving-up', 'moving-down');
            }, 350);
        }
        
        previousActiveIndex = newActiveIndex;
        
        // حساب الموقع الفعلي للرابط المحدد بالنسبة للقائمة
        const navMenu = activeLink.parentNode;
        const navRect = navMenu.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        
        const top = linkRect.top - navRect.top + navMenu.scrollTop;
        const height = linkRect.height;
        
        indicator.style.top = `${top}px`;
        indicator.style.height = `${height}px`;
    }

    function switchPanel(targetPanelId) {
        // Hide all panels
        panels.forEach(p => p.classList.remove('active'));
        // Deactivate all links
        sidebarLinks.forEach(link => link.classList.remove('active'));

        // Show targets
        const targetPanel = document.getElementById(targetPanelId);
        if (targetPanel) {
            targetPanel.classList.add('active');
        }

        const matchingLink = document.querySelector(`.sidebar-link[data-target="${targetPanelId}"]`);
        if (matchingLink) {
            matchingLink.classList.add('active');
            updateSidebarIndicator(matchingLink);
        }

        // Close sidebar on mobile
        const sidebar = document.getElementById('admin-sidebar');
        if (sidebar && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        }

        // If leaderboard panel, render it
        if (targetPanelId === 'panel-leaderboard') {
            renderAdminLeaderboard();
            if (typeof window.triggerCelebrationAnimation === 'function') {
                window.triggerCelebrationAnimation();
            }
        }

        // Show stats charts grid only on home & registrations panels
        const statsGrid = document.getElementById('stats-charts-grid');
        if (statsGrid) {
            const showOnPanels = ['panel-home', 'panel-registrations'];
            statsGrid.style.display = showOnPanels.includes(targetPanelId) ? 'grid' : 'none';
        }
    }

    // Bind link clicks
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            const target = link.getAttribute('data-target');
            switchPanel(target);
        });
    });

    // ضبط الموضع الأولي للمؤشر عند تحميل الصفحة
    const initialActiveLink = document.querySelector('.sidebar-link.active');
    if (initialActiveLink) {
        setTimeout(() => {
            updateSidebarIndicator(initialActiveLink, true);
        }, 150);
    }

    // إعادة حساب موضع المؤشر السائل عند تغيير حجم الشاشة (Resize)
    window.addEventListener('resize', () => {
        const currentActiveLink = document.querySelector('.sidebar-link.active');
        if (currentActiveLink) {
            updateSidebarIndicator(currentActiveLink, true);
        }
    });

    // Make switchPanel globally available (used in quick action buttons)
    window.switchPanel = switchPanel;

    // 5. Mobile Sidebar Hamburger Menu
    const adminHamburger = document.getElementById('admin-hamburger');
    const adminSidebar = document.getElementById('admin-sidebar');

    if (adminHamburger && adminSidebar) {
        adminHamburger.addEventListener('click', (e) => {
            e.stopPropagation(); // منع انتشار الحدث لعدم تفعيل مستمع المستند فوراً
            adminSidebar.classList.toggle('active');
        });
        
        // Close sidebar if clicking outside on mobile/tablet (screen width < 1024px)
        document.addEventListener('click', (e) => {
            if (window.innerWidth < 1024) {
                if (!adminSidebar.contains(e.target) && !adminHamburger.contains(e.target) && adminSidebar.classList.contains('active')) {
                    adminSidebar.classList.remove('active');
                }
            }
        });
    }

    // 6. Data Management & Rendering (Dashboard Core)
    let registrationsData = [];
    let consultationsData = [];
    
    // Sorting State
    let regSortColumn = 'date';
    let regSortOrder = 'desc'; // 'asc' or 'desc'

    async function loadDashboardData() {
        const seedRegistrations = [
            {
                id: 1,
                name: "محمد عبد الرحمن الحربي",
                age: 10,
                stage: "ابتدائي",
                residence: "مكة المكرمة - حي أم الكتاد",
                studentPhone: "0554443322",
                parentPhone: "0545818270",
                healthIssues: "لا يوجد",
                division: "قمم",
                activationCode: "1111",
                stars: 120,
                spins: 3,
                paidAmount: 150,
                isPaid: true,
                date: "2026-06-12T14:30:00.000Z"
            },
            {
                id: 2,
                name: "خالد وليد العتيبي",
                age: 15,
                stage: "متوسط",
                residence: "مكة المكرمة - حي الشوقية",
                studentPhone: "0569876543",
                parentPhone: "0545818270",
                healthIssues: "حساسية من الفول السوداني",
                division: "هامات",
                activationCode: "2222",
                stars: 85,
                spins: 2,
                paidAmount: 200,
                isPaid: true,
                date: "2026-06-13T09:15:00.000Z"
            },
            {
                id: 3,
                name: "يوسف فهد الشمري",
                age: 17,
                stage: "ثانوي",
                residence: "مكة المكرمة - حي بطحاء قريش",
                studentPhone: "0543210987",
                parentPhone: "0545818270",
                healthIssues: "ربو خفيف",
                division: "هامات",
                activationCode: "3333",
                stars: 210,
                spins: 5,
                paidAmount: 200,
                isPaid: false,
                date: "2026-06-14T11:00:00.000Z"
            },
            {
                id: 4,
                name: "عبد الله علي الغامدي",
                age: 9,
                stage: "ابتدائي",
                residence: "مكة المكرمة - حي العوالي",
                studentPhone: "0556667778",
                parentPhone: "0545818270",
                healthIssues: "لا يوجد",
                division: "قمم",
                activationCode: "4444",
                stars: 95,
                spins: 2,
                paidAmount: 150,
                isPaid: true,
                date: "2026-06-14T12:00:00.000Z"
            },
            {
                id: 5,
                name: "فيصل سعود الدوسري",
                age: 11,
                stage: "ابتدائي",
                residence: "مكة المكرمة - حي النسيم",
                studentPhone: "0561112223",
                parentPhone: "0545818270",
                healthIssues: "لا يوجد",
                division: "قمم",
                activationCode: "5555",
                stars: 60,
                spins: 1,
                paidAmount: 150,
                isPaid: false,
                date: "2026-06-14T14:00:00.000Z"
            },
            {
                id: 6,
                name: "سعد عمر الزهراني",
                age: 8,
                stage: "ابتدائي",
                residence: "مكة المكرمة - حي النزهة",
                studentPhone: "0542223334",
                parentPhone: "0545818270",
                healthIssues: "لا يوجد",
                division: "قمم",
                activationCode: "6666",
                stars: 45,
                spins: 0,
                paidAmount: 0,
                isPaid: false,
                date: "2026-06-15T08:30:00.000Z"
            },
            {
                id: 7,
                name: "ريان صالح القحطاني",
                age: 14,
                stage: "متوسط",
                residence: "مكة المكرمة - حي الكعكية",
                studentPhone: "0533334445",
                parentPhone: "0545818270",
                healthIssues: "لا يوجد",
                division: "هامات",
                activationCode: "7777",
                stars: 150,
                spins: 4,
                paidAmount: 200,
                isPaid: true,
                date: "2026-06-15T10:00:00.000Z"
            },
            {
                id: 8,
                name: "تركي مساعد المطيري",
                age: 16,
                stage: "ثانوي",
                residence: "مكة المكرمة - حي الزايدي",
                studentPhone: "0558889990",
                parentPhone: "0545818270",
                healthIssues: "لا يوجد",
                division: "هامات",
                activationCode: "8888",
                stars: 180,
                spins: 4,
                paidAmount: 250,
                isPaid: true,
                date: "2026-06-15T13:45:00.000Z"
            },
            {
                id: 9,
                name: "باسل عبد العزيز النفيعي",
                age: 12,
                stage: "متوسط",
                residence: "مكة المكرمة - حي الهجرة",
                studentPhone: "0564445556",
                parentPhone: "0545818270",
                healthIssues: "لا يوجد",
                division: "هامات",
                activationCode: "9999",
                stars: 30,
                spins: 1,
                paidAmount: 0,
                isPaid: false,
                date: "2026-06-15T15:20:00.000Z"
            },
            {
                id: 10,
                name: "عادل فواز الحارثي",
                age: 10,
                stage: "ابتدائي",
                residence: "مكة المكرمة - حي الشوقية",
                studentPhone: "0547778889",
                parentPhone: "0545818270",
                healthIssues: "حساسية من الغبار",
                division: "قمم",
                activationCode: "1010",
                stars: 110,
                spins: 3,
                paidAmount: 150,
                isPaid: true,
                date: "2026-06-16T11:10:00.000Z"
            }
        ];

        let parsed = await db.get('registrations');
        if (!parsed) {
            const confirmedSeeds = seedRegistrations.map(r => ({ ...r, isConfirmed: true }));
            await db.set('registrations', confirmedSeeds);
            registrationsData = confirmedSeeds;
        } else {
            // Ensure all existing/seeded students have isConfirmed: true if not set
            let updated = false;
            parsed = parsed.map(r => {
                if (r.isConfirmed === undefined) {
                    r.isConfirmed = true; // Auto-confirm existing demo data
                    updated = true;
                }
                return r;
            });
            if (updated) {
                await db.set('registrations', parsed);
            }
            registrationsData = parsed;
        }
        
        // Update supervisor info dynamically based on logged in email
        const adminEmail = sessionStorage.getItem('adminEmail');
        const adminNameEl = document.querySelector('.admin-user-info div div:first-child');
        const adminAvatarEl = document.querySelector('.admin-avatar');
        const welcomeTitleEl = document.getElementById('admin-welcome-title');
        
        if (adminEmail && adminNameEl && adminAvatarEl) {
            if (adminEmail === 'sufsuf1428@gmail.com') {
                adminNameEl.textContent = 'أ. يوسف عبدالحكيم';
                adminAvatarEl.textContent = 'Y';
                if (welcomeTitleEl) welcomeTitleEl.textContent = 'مرحباً بك أ. يوسف عبدالحكيم في لوحة الإدارة';
            }
        }
        updateStats();
        await renderRegistrationsTable();
        await syncSettingsUI();
        if (document.getElementById('organizers-table-body')) {
            await renderOrganizersTable();
        }
        if (document.getElementById('admin-surveys-stats-container')) {
            await renderAdminSurveysList();
        }
        
        // Initialize Admin Attendance date and table
        const adminAttDateEl = document.getElementById('admin-attendance-date');
        if (adminAttDateEl) {
            if (!adminAttDateEl.value) {
                const today = new Date().toISOString().split('T')[0];
                adminAttDateEl.value = today;
            }
            await renderAdminAttendanceTable();
        }

        // Initialize Admin Wheel
        if (document.getElementById('admin-spin-student-select')) {
            await loadAdminWheelStudents();
        }

        // Initialize Admin Leaderboard
        if (document.getElementById('admin-leaderboard-tbody')) {
            await renderAdminLeaderboard();
        }

        // Initialize Announcements Real-Time Sync
        db.listen('announcements', (data) => {
            renderAdminAnnouncements(data);
        });

        // ─── Real-Time Sync: Listen for new registrations from Firebase ────────────
        // This ensures the dashboard updates automatically when a student registers
        // from a mobile device or another computer without needing a page refresh.
        let _initialLoad = true;
        db.listen('registrations', async (data) => {
            const newData = Array.isArray(data) ? data : (data ? Object.values(data) : []);
            if (_initialLoad) {
                _initialLoad = false;
                return; // Skip the first fire which is the initial load
            }
            const prevCount = registrationsData.length;
            registrationsData = newData;
            updateStats();
            await renderRegistrationsTable();
            if (newData.length > prevCount) {
                showAdminToast('تسجيل جديد! 🎉', `تم استلام ${newData.length - prevCount} تسجيل جديد. تم تحديث الجدول تلقائياً.`, 'success');
            }
        });
        // Hide Splash Screen
        const splash = document.getElementById('dashboard-splash');
        if (splash) {
            splash.style.opacity = '0';
            splash.style.visibility = 'hidden';
            setTimeout(() => splash.remove(), 600);
        }
    }


    // Profile photo cache (studentId -> base64 photo)
    const _profileCache = {};

    // ── Hover Card ──────────────────────────────────────────────────────────────
    // Inject hover card element once into DOM
    if (!document.getElementById('admin-hover-card')) {
        const card = document.createElement('div');
        card.id = 'admin-hover-card';
        card.style.cssText = `
            position:fixed; display:none; z-index:9999;
            background:white; border-radius:16px;
            box-shadow:0 8px 32px rgba(0,0,0,0.2);
            padding:18px 20px; min-width:240px; max-width:280px;
            pointer-events:none; animation:fadeIn 0.2s ease;
            border-top:4px solid var(--primary-color);
            font-family:'Cairo',sans-serif;
        `;
        document.body.appendChild(card);
    }

    window.showStudentProfileCard = async function(event, studentId) {
        const card = document.getElementById('admin-hover-card');
        const student = registrationsData.find(r => String(r.id) === String(studentId));
        if (!student || !card) return;

        // Load photo from cache or Firebase
        if (!_profileCache[studentId]) {
            const profile = await db.get(`profiles/student_${studentId}`);
            _profileCache[studentId] = profile || {};
        }
        const profile = _profileCache[studentId];
        const photo = profile.photo
            ? `<img src="${profile.photo}" style="width:60px;height:60px;border-radius:50%;object-fit:cover;margin-bottom:10px;border:2px solid var(--primary-color);">`
            : `<div style="width:60px;height:60px;border-radius:50%;background:var(--primary-bg);display:flex;align-items:center;justify-content:center;margin-bottom:10px;"><span class="material-symbols-outlined align-middle" style="font-size:1.8rem;color:var(--primary-color);">person</span></div>`;

        const divisionColor = student.division === 'قمم' ? '#065446' : '#7b2d8b';

        card.innerHTML = `
            <div style="text-align:center;">${photo}</div>
            <div style="font-weight:800;font-size:1rem;color:var(--primary-dark);text-align:center;margin-bottom:12px;">${student.name}</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:0.82rem;">
                <div style="color:var(--text-muted);"><span class="material-symbols-outlined align-middle icon-orange icon-filled" style="font-size:1.1rem;margin-left:4px;">cake</span> العمر</div>
                <div style="font-weight:700;">${profile.age || student.age || '-'} سنة</div>
                <div style="color:var(--text-muted);"><span class="material-symbols-outlined align-middle icon-blue icon-filled" style="font-size:1.1rem;margin-left:4px;">menu_book</span> الصف</div>
                <div style="font-weight:700;">${profile.grade || student.stage || '-'}</div>
                <div style="color:var(--text-muted);"><span class="material-symbols-outlined align-middle icon-teal" style="font-size:1.1rem;margin-left:4px;">school</span> المدرسة</div>
                <div style="font-weight:700;text-overflow:ellipsis;overflow:hidden;white-space:nowrap;">${profile.school || '-'}</div>
                <div style="color:var(--text-muted);"><span class="material-symbols-outlined align-middle icon-emerald" style="font-size:1.1rem;margin-left:4px;">call</span> الجوال</div>
                <div style="font-weight:700;">${profile.phone || student.studentPhone || '-'}</div>
                <div style="color:var(--text-muted);"><span class="material-symbols-outlined align-middle" style="font-size:1rem;color:#fe932c;margin-left:4px;">label</span> المسار</div>
                <div style="font-weight:700;color:${divisionColor}">${student.division}</div>
                <div style="color:var(--text-muted);"><span class="material-symbols-outlined align-middle icon-gold icon-filled" style="font-size:1rem;margin-left:4px;">star</span> النجوم</div>
                <div style="font-weight:700;color:#b7931a;">${student.stars || 0}</div>
            </div>
        `;

        // Position near cursor
        const x = event.clientX + 15;
        const y = event.clientY - 20;
        card.style.left = Math.min(x, window.innerWidth - 300) + 'px';
        card.style.top  = Math.min(y, window.innerHeight - 320) + 'px';
        card.style.display = 'block';
    };

    window.hideStudentProfileCard = function() {
        const card = document.getElementById('admin-hover-card');
        if (card) card.style.display = 'none';
    };
    // ────────────────────────────────────────────────────────────────────────────

    function updateStats() {
        const total = registrationsData.length;
        const qimam = registrationsData.filter(r => r.division === 'قمم').length;
        const hamat = registrationsData.filter(r => r.division === 'هامات').length;

        // Subscriptions count (where student has a paid amount or is marked as paid)
        const qimamSubscribers = registrationsData.filter(r => r.division === 'قمم' && ((r.paidAmount && r.paidAmount > 0) || r.isPaid)).length;
        const hamatSubscribers = registrationsData.filter(r => r.division === 'هامات' && ((r.paidAmount && r.paidAmount > 0) || r.isPaid)).length;

        // Paid count (where isPaid is true)
        const qimamPaid = registrationsData.filter(r => r.division === 'قمم' && r.isPaid).length;
        const hamatPaid = registrationsData.filter(r => r.division === 'هامات' && r.isPaid).length;

        // Total Subscription Revenues (Total expected vs actual collected)
        const qimamExpectedRevenue = registrationsData.filter(r => r.division === 'قمم').reduce((sum, r) => sum + (Number(r.paidAmount) || 0), 0);
        const qimamCollectedRevenue = registrationsData.filter(r => r.division === 'قمم' && r.isPaid).reduce((sum, r) => sum + (Number(r.paidAmount) || 0), 0);
        
        const hamatExpectedRevenue = registrationsData.filter(r => r.division === 'هامات').reduce((sum, r) => sum + (Number(r.paidAmount) || 0), 0);
        const hamatCollectedRevenue = registrationsData.filter(r => r.division === 'هامات' && r.isPaid).reduce((sum, r) => sum + (Number(r.paidAmount) || 0), 0);

        const elTotal = document.getElementById('stat-total-regs');
        const elQimam = document.getElementById('stat-qimam-regs');
        const elHamat = document.getElementById('stat-hamat-regs');
        const elQimamSubscribers = document.getElementById('stat-qimam-subscribers');
        const elHamatSubscribers = document.getElementById('stat-hamat-subscribers');
        const elQimamRevenue = document.getElementById('stat-qimam-revenue');
        const elHamatRevenue = document.getElementById('stat-hamat-revenue');

        if (elTotal) elTotal.textContent = total;
        if (elQimam) elQimam.textContent = qimam;
        if (elHamat) elHamat.textContent = hamat;
        if (elQimamSubscribers) elQimamSubscribers.textContent = qimamSubscribers;
        if (elHamatSubscribers) elHamatSubscribers.textContent = hamatSubscribers;
        if (elQimamRevenue) elQimamRevenue.innerHTML = `<span class="revenue-main">${qimamExpectedRevenue} ر.س</span><span class="revenue-sub">المحصل: ${qimamCollectedRevenue} ر.س</span>`;
        if (elHamatRevenue) elHamatRevenue.innerHTML = `<span class="revenue-main">${hamatExpectedRevenue} ر.س</span><span class="revenue-sub">المحصل: ${hamatCollectedRevenue} ر.س</span>`;

        // Animate donut chart rings (circumference = 2 * π * r = 2 * 3.14159 * 18 ≈ 113.1)
        const CIRC = 113.1;
        function animateRing(ringId, value, maxValue) {
            const ring = document.getElementById(ringId);
            if (!ring) return;
            const ratio = maxValue > 0 ? Math.min(value / maxValue, 1) : 0;
            const offset = CIRC - (ratio * CIRC);
            setTimeout(() => { ring.style.strokeDashoffset = offset; }, 150);
        }
        const maxVal = Math.max(total, 1);
        animateRing('chart-total-ring', total, Math.max(total + 2, 1));
        animateRing('chart-qimam-ring', qimam, maxVal);
        animateRing('chart-hamat-ring', hamat, maxVal);
        animateRing('chart-qimam-sub-ring', qimamSubscribers, Math.max(qimam, 1));
        animateRing('chart-hamat-sub-ring', hamatSubscribers, Math.max(hamat, 1));

        // Update Tracks Distribution Chart & Bars
        const distTotalEl = document.getElementById('dist-total-val');
        if (distTotalEl) distTotalEl.textContent = total;

        const qimamRatio = total > 0 ? qimam / total : 0;
        const hamatRatio = total > 0 ? hamat / total : 0;

        const qimamTextEl = document.getElementById('dist-qimam-text');
        const hamatTextEl = document.getElementById('dist-hamat-text');
        if (qimamTextEl) qimamTextEl.textContent = qimam === 1 ? '1 طالب' : `${qimam} طلاب`;
        if (hamatTextEl) hamatTextEl.textContent = hamat === 1 ? '1 طالب' : `${hamat} طلاب`;

        const qimamBarEl = document.getElementById('dist-qimam-bar');
        const hamatBarEl = document.getElementById('dist-hamat-bar');
        if (qimamBarEl) qimamBarEl.style.width = `${qimamRatio * 100}%`;
        if (hamatBarEl) hamatBarEl.style.width = `${hamatRatio * 100}%`;

        const distQimamRing = document.getElementById('dist-qimam-ring');
        const distHamatRing = document.getElementById('dist-hamat-ring');
        if (distQimamRing && distHamatRing) {
            distQimamRing.style.strokeDashoffset = CIRC - (qimamRatio * CIRC);
            
            distHamatRing.style.strokeDashoffset = CIRC - (hamatRatio * CIRC);
            // Rotate the second segment by the angle of the first segment to lay it adjacent to it
            distHamatRing.style.transform = `rotate(${qimamRatio * 360}deg)`;
            distHamatRing.style.transformOrigin = 'center';
            distHamatRing.style.transformBox = 'fill-box';
        }
    }

    // Render registrations table with search, filter, and sorting
    async function renderRegistrationsTable() {
        const tableBody = document.getElementById('registrations-table-body');
        if (!tableBody) return;

        const searchQuery = document.getElementById('reg-search').value.toLowerCase().trim();
        const filterDivision = document.getElementById('reg-filter-division').value;
        const filterStage = document.getElementById('reg-filter-stage').value;

        // Apply filters
        let filtered = registrationsData.filter(student => {
            const matchesSearch = student.name.toLowerCase().includes(searchQuery);
            const matchesDivision = filterDivision ? student.division === filterDivision : true;
            const matchesStage = filterStage ? student.stage === filterStage : true;
            return matchesSearch && matchesDivision && matchesStage;
        });

        const attendanceLogs = await db.get('attendance_logs') || [];

        // Apply sorting
        filtered.sort((a, b) => {
            let valA, valB;

            if (regSortColumn === 'rank') {
                const rankA = registrationsData.filter(r => r.division === a.division)
                    .sort((x, y) => (y.stars || 0) - (x.stars || 0))
                    .findIndex(r => String(r.id) === String(a.id)) + 1;
                const rankB = registrationsData.filter(r => r.division === b.division)
                    .sort((x, y) => (y.stars || 0) - (x.stars || 0))
                    .findIndex(r => String(r.id) === String(b.id)) + 1;
                valA = rankA;
                valB = rankB;
            } else if (regSortColumn === 'attendanceDays') {
                valA = attendanceLogs.filter(l => String(l.studentId) === String(a.id) && l.status === 'present').length;
                valB = attendanceLogs.filter(l => String(l.studentId) === String(b.id) && l.status === 'present').length;
            } else {
                valA = a[regSortColumn] !== undefined ? a[regSortColumn] : '';
                valB = b[regSortColumn] !== undefined ? b[regSortColumn] : '';
            }

            // Normalize for comparison
            if (typeof valA === 'string') {
                valA = valA.toLowerCase();
                valB = valB.toLowerCase();
            }

            if (valA < valB) return regSortOrder === 'asc' ? -1 : 1;
            if (valA > valB) return regSortOrder === 'asc' ? 1 : -1;
            return 0;
        });

        // Clear previous entries
        tableBody.innerHTML = '';

        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="14" class="no-data">لا توجد بيانات تطابق شروط البحث والفلترة.</td></tr>`;
            return;
        }

        // Render rows
        filtered.forEach(student => {
            const tr = document.createElement('tr');
            
            // Health notes truncation / clickable
            let healthCellHtml = '<span>لا يوجد</span>';
            if (student.healthIssues && student.healthIssues !== 'لا يوجد') {
                healthCellHtml = `
                    <div class="health-notes" style="cursor: pointer; text-decoration: underline;" onclick="viewHealthIssues(${student.id})">
                        <span class="material-symbols-outlined align-middle icon-red icon-filled" style="font-size: 1.1rem;">warning</span> ${student.healthIssues}
                    </div>
                `;
            }

            const divisionBadgeClass = student.division === 'قمم' ? 'table-badge qimam' : 'table-badge hamat';

            // Calculate rank
            const allInDiv = registrationsData.filter(r => r.division === student.division);
            allInDiv.sort((a, b) => (b.stars || 0) - (a.stars || 0));
            const rankIndex = allInDiv.findIndex(r => String(r.id) === String(student.id));
            const rank = rankIndex !== -1 ? rankIndex + 1 : '--';

            // Calculate attendance days
            const attDays = attendanceLogs.filter(l => String(l.studentId) === String(student.id) && l.status === 'present').length;

            const paidAmountInput = `
                <input type="number" class="form-control" style="width: 70px; padding: 4px; font-size: 0.85rem; text-align: center;" value="${student.paidAmount || 0}" min="0" onchange="updateStudentPaidAmount(${student.id}, this.value)">
            `;

            const paymentStatusButton = student.isPaid
                ? `<button class="btn btn-sm" style="background-color: #2d6a4f; color: white; border: none; border-radius: 6px; padding: 4px 8px; font-size: 0.8rem; cursor: pointer; font-weight: 700; display:inline-flex; align-items:center; gap:3px;" onclick="toggleStudentPaymentStatus(${student.id})"><span class="material-symbols-outlined" style="font-size:0.9rem;font-variation-settings:'FILL' 1;">check_circle</span> تم الدفع</button>`
                : `<button class="btn btn-sm btn-outline" style="border: 1px solid #d90429; color: #d90429; background: transparent; border-radius: 6px; padding: 4px 8px; font-size: 0.8rem; cursor: pointer; font-weight: 700; display:inline-flex; align-items:center; gap:3px;" onclick="toggleStudentPaymentStatus(${student.id})"><span class="material-symbols-outlined" style="font-size:0.9rem;">help_outline</span> تم الدفع؟</button>`;

            const confirmStatusButton = student.isConfirmed
                ? `<button class="btn btn-sm" style="background-color: #0c8872; color: white; border: none; border-radius: 6px; padding: 4px 8px; font-size: 0.8rem; cursor: pointer; font-weight: 700; display:inline-flex; align-items:center; gap:3px;" onclick="toggleStudentConfirmation(${student.id})"><span class="material-symbols-outlined" style="font-size:0.9rem;font-variation-settings:'FILL' 1;">verified</span> مؤكد</button>`
                : `<button class="btn btn-sm btn-outline" style="border: 1px solid #dc2626; color: #dc2626; background: transparent; border-radius: 6px; padding: 4px 8px; font-size: 0.8rem; cursor: pointer; font-weight: 700; display:inline-flex; align-items:center; gap:3px;" onclick="toggleStudentConfirmation(${student.id})"><span class="material-symbols-outlined" style="font-size:0.9rem;">pending</span> تأكيد الآن</button>`;

            const activationCodeHtml = student.isConfirmed
                ? `<span style="font-weight: 700; letter-spacing: 1px; color: var(--primary-color);">${student.activationCode || '--'}</span>`
                : `<span style="color: var(--text-muted); font-size: 0.85rem;">بانتظار التأكيد</span>`;

            tr.innerHTML = `
                <td>
                    <div style="display:flex;align-items:center;gap:8px;cursor:default;"
                         onmouseenter="showStudentProfileCard(event, ${student.id})"
                         onmouseleave="hideStudentProfileCard()">
                        <div id="avatar-${student.id}" style="width:32px;height:32px;border-radius:50%;background:var(--primary-bg);display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;border:1.5px solid var(--border-color);"><span class="material-symbols-outlined align-middle" style="font-size:1.1rem;color:var(--primary-color);">person</span></div>
                        <strong>${student.name}</strong>
                    </div>
                </td>
                <td>${student.age} سنة</td>
                <td>${student.stage}</td>
                <td>${student.residence}</td>
                <td>${student.studentPhone || '<span style="color: var(--text-muted)">-</span>'}</td>
                <td>${student.parentPhone}</td>
                <td>${healthCellHtml}</td>
                <td><span class="${divisionBadgeClass}">${student.division}</span></td>
                <td style="text-align: center;">${confirmStatusButton}</td>
                <td style="font-weight: 700; letter-spacing: 1px;">${activationCodeHtml}</td>
                <td>${paidAmountInput}</td>
                <td style="text-align: center;">${paymentStatusButton}</td>
                <td>
                    <input type="text" class="form-control" style="width: 120px; padding: 4px; font-size: 0.85rem;" value="${student.notes || ''}" placeholder="ملاحظات..." onchange="updateStudentNotes(${student.id}, this.value)">
                </td>
                <td style="font-weight: 700; text-align: center;">${rank}</td>
                <td style="font-weight: 700; text-align: center; background-color: rgba(6, 84, 70, 0.12); color: #065446;">${student.stars || 0}</td>
                <td style="font-weight: 700;">${student.spins || 0}</td>
                <td style="font-weight: 700; text-align: center; background-color: rgba(250, 220, 172, 0.4); color: #73531b;">${attDays} أيام</td>
                <td>
                    <div style="display: flex; gap: 4px;">
                        <button class="action-icon action-view" title="عرض التفاصيل الكاملة" onclick="viewStudentFullDetails(${student.id})" style="display:inline-flex;align-items:center;justify-content:center;"><span class="material-symbols-outlined" style="font-size:1.15rem;">visibility</span></button>
                        <button class="action-icon action-delete" title="حذف السجل" onclick="deleteStudentRegistration(${student.id})" style="display:inline-flex;align-items:center;justify-content:center;"><span class="material-symbols-outlined" style="font-size:1.15rem;">delete</span></button>
                    </div>
                </td>
            `;
            tableBody.appendChild(tr);
        });

        updateTableSortHeaders();

        // Lazily load profile photos into avatar cells
        filtered.forEach(student => {
            (async () => {
                if (!_profileCache[student.id]) {
                    const profile = await db.get(`profiles/student_${student.id}`);
                    _profileCache[student.id] = profile || {};
                }
                const photo = _profileCache[student.id]?.photo;
                if (photo) {
                    const avatarEl = document.getElementById(`avatar-${student.id}`);
                    if (avatarEl) {
                        avatarEl.innerHTML = `<img src="${photo}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`;
                    }
                }
            })();
        });
    }

    // Handle sorting by clicking column headers
    const tableHeaders = document.querySelectorAll('#registrations-table th[data-sort]');
    tableHeaders.forEach(th => {
        th.addEventListener('click', () => {
            const column = th.getAttribute('data-sort');
            if (regSortColumn === column) {
                // Toggle sorting direction
                regSortOrder = regSortOrder === 'asc' ? 'desc' : 'asc';
            } else {
                regSortColumn = column;
                regSortOrder = 'asc';
            }
            renderRegistrationsTable();
        });
    });

    function updateTableSortHeaders() {
        tableHeaders.forEach(th => {
            th.classList.remove('sort-asc', 'sort-desc');
            if (th.getAttribute('data-sort') === regSortColumn) {
                th.classList.add(regSortOrder === 'asc' ? 'sort-asc' : 'sort-desc');
            }
        });
    }

    // Dynamic Filter triggers
    const regSearchInput = document.getElementById('reg-search');
    const filterDivSelect = document.getElementById('reg-filter-division');
    const filterStageSelect = document.getElementById('reg-filter-stage');

    if (regSearchInput) regSearchInput.addEventListener('input', renderRegistrationsTable);
    if (filterDivSelect) filterDivSelect.addEventListener('change', renderRegistrationsTable);
    if (filterStageSelect) filterStageSelect.addEventListener('change', renderRegistrationsTable);

    // 7. Deletion Actions
    window.deleteStudentRegistration = async function(id) {
        if (confirm('هل أنت متأكد من رغبتك في حذف هذا المسجل نهائياً؟')) {
            registrationsData = registrationsData.filter(r => r.id !== id);
            await db.set('registrations', registrationsData);
            showAdminToast('تم حذف السجل', 'تم إزالة مسجل الطالب بنجاح.', 'success');
            await loadDashboardData(); // Reload stats and tables
        }
    };

    window.updateStudentSubscription = async function(studentId, subscriptionType) {
        const registrations = await db.get('registrations') || [];
        const studentIndex = registrations.findIndex(r => String(r.id) === String(studentId));
        if (studentIndex !== -1) {
            registrations[studentIndex].subscription = subscriptionType;
            await db.set('registrations', registrations);
            
            // Sync local memory and refresh table if in admin view
            if (typeof registrationsData !== 'undefined') {
                registrationsData = registrations;
                await renderRegistrationsTable();
            }
            // Refresh table if in organizer view
            if (typeof renderOrgTable === 'function') {
                renderOrgTable();
            }
            
            showAdminToast('تحديث الاشتراك', 'تم تحديث نوع الاشتراك بنجاح.', 'success');
        }
    };

    window.updateStudentPaidAmount = async function(studentId, paidAmount) {
        const registrations = await db.get('registrations') || [];
        const studentIndex = registrations.findIndex(r => String(r.id) === String(studentId));
        if (studentIndex !== -1) {
            registrations[studentIndex].paidAmount = Number(paidAmount) || 0;
            await db.set('registrations', registrations);
            
            // Sync local memory and refresh table if in admin view
            if (typeof registrationsData !== 'undefined') {
                registrationsData = registrations;
                await renderRegistrationsTable();
            }
            // Refresh table if in organizer view
            if (typeof renderOrgTable === 'function') {
                renderOrgTable();
            }
            
            showAdminToast('تحديث المبلغ', 'تم تحديث المبلغ المدفوع بنجاح.', 'success');
        }
    };

    window.toggleStudentPaymentStatus = async function(studentId) {
        const registrations = await db.get('registrations') || [];
        const studentIndex = registrations.findIndex(r => String(r.id) === String(studentId));
        if (studentIndex !== -1) {
            const currentStatus = registrations[studentIndex].isPaid || false;
            registrations[studentIndex].isPaid = !currentStatus;
            await db.set('registrations', registrations);
            
            // Sync local memory and refresh table if in admin view
            if (typeof registrationsData !== 'undefined') {
                registrationsData = registrations;
                await renderRegistrationsTable();
            }
            // Refresh table if in organizer view
            if (typeof renderOrgTable === 'function') {
                renderOrgTable();
            }
            
            const statusMsg = registrations[studentIndex].isPaid ? 'تم تسجيل الدفع بنجاح.' : 'تم إلغاء حالة الدفع.';
            showAdminToast('حالة الدفع', statusMsg, 'success');
        }
    };

    window.toggleStudentConfirmation = async function(studentId) {
        const registrations = await db.get('registrations') || [];
        const studentIndex = registrations.findIndex(r => String(r.id) === String(studentId));
        if (studentIndex !== -1) {
            const currentStatus = registrations[studentIndex].isConfirmed || false;
            registrations[studentIndex].isConfirmed = !currentStatus;
            await db.set('registrations', registrations);
            
            // Sync local memory and refresh table if in admin view
            if (typeof registrationsData !== 'undefined') {
                registrationsData = registrations;
                await renderRegistrationsTable();
            }
            // Refresh table if in organizer view
            if (typeof renderOrgTable === 'function') {
                renderOrgTable();
            }
            
            const statusMsg = registrations[studentIndex].isConfirmed ? 'تم تأكيد الاشتراك بنجاح.' : 'تم إلغاء تأكيد الاشتراك.';
            showAdminToast('تأكيد الاشتراك', statusMsg, 'success');
        }
    };

    window.updateStudentNotes = async function(studentId, notes) {
        const registrations = await db.get('registrations') || [];
        const studentIndex = registrations.findIndex(r => String(r.id) === String(studentId));
        if (studentIndex !== -1) {
            registrations[studentIndex].notes = notes;
            await db.set('registrations', registrations);
            
            // Sync local memory and refresh table if in admin view
            if (typeof registrationsData !== 'undefined') {
                registrationsData = registrations;
            }
            
            // Refresh table if in organizer view
            if (typeof renderOrgTable === 'function') {
                renderOrgTable();
            }
            
            if (typeof showAdminToast === 'function') {
                showAdminToast('تم الحفظ', 'تم تحديث الملاحظات بنجاح.', 'success');
            } else if (typeof showAlert === 'function') {
                showAlert('تم الحفظ', 'تم تحديث الملاحظات بنجاح.', 'success');
            }
        }
    };



    // 9. Details Popups (Modals)
    const detailModal = document.getElementById('admin-detail-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body-content');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalOkBtn = document.getElementById('modal-ok-btn');

    function showModal(title, htmlContent) {
        if (detailModal && modalTitle && modalBody) {
            modalTitle.textContent = title;
            modalBody.innerHTML = htmlContent;
            detailModal.classList.add('show');
        }
    }

    const hideModal = () => {
        if (detailModal) {
            detailModal.classList.remove('show');
        }
    };

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', hideModal);
    if (modalOkBtn) modalOkBtn.addEventListener('click', hideModal);
    if (detailModal) {
        detailModal.addEventListener('click', (e) => {
            if (e.target === detailModal) hideModal();
        });
    }

    // Modal view specialized triggers
    window.viewHealthIssues = function(studentId) {
        const student = registrationsData.find(r => r.id === studentId);
        if (student) {
            showModal('المشاكل والاحتياطات الصحية للطالب', `
                <div style="padding: 10px;">
                    <p style="margin-bottom: 10px;"><strong>اسم الطالب:</strong> ${student.name}</p>
                    <p style="margin-bottom: 10px;"><strong>المسار:</strong> ${student.division}</p>
                    <hr style="margin: 15px 0; border: none; border-top: 1px solid var(--border-color);">
                    <div style="background-color: var(--danger-light); border: 1px solid rgba(217, 4, 41, 0.2); padding: 15px; border-radius: 8px; color: var(--danger-color);">
                        <strong style="display: block; margin-bottom: 5px;">الحالة الصحية المرصودة:</strong>
                        <p>${student.healthIssues}</p>
                    </div>
                </div>
            `);
        }
    };

    window.viewStudentFullDetails = async function(studentId) {
        const student = registrationsData.find(r => r.id === studentId);
        if (student) {
            const regDate = new Date(student.date).toLocaleString('ar-SA');
            
            // Generate custom questions responses HTML
            let customAnswersHtml = '';
            const questions = await db.get('registration_questions') || [];
            const activeQuestions = questions.filter(q => q.status !== 'disabled');
            if (activeQuestions.length > 0) {
                customAnswersHtml = `
                    <div style="grid-column: span 2; border-top: 1px dashed var(--border-color); padding-top: 10px; margin-top: 10px;">
                        <h4 style="margin: 0 0 10px 0; color: var(--primary-dark); font-weight: 800;">إجابات الأسئلة الإضافية:</h4>
                        <div class="responsive-details-grid" style="gap: 10px;">
                `;
                activeQuestions.forEach(q => {
                    const ans = (student.answers && student.answers[q.id] !== undefined) ? student.answers[q.id] : '<span style="color: var(--text-muted)">لم يُجب</span>';
                    customAnswersHtml += `<p style="grid-column: span 2;"><strong>${q.text}:</strong> ${ans}</p>`;
                });
                customAnswersHtml += `
                        </div>
                    </div>
                `;
            }

            showModal('تفاصيل استمارة تسجيل الطالب', `
                <div class="responsive-details-grid">
                    <p style="grid-column: span 2;"><strong>الاسم الرباعي:</strong> ${student.name}</p>
                    <p><strong>العمر:</strong> ${student.age} سنة</p>
                    <p><strong>المرحلة الدراسية:</strong> ${student.stage}</p>
                    <p><strong>السكن/الحي:</strong> ${student.residence}</p>
                    <p><strong>المسار المختار:</strong> ${student.division}</p>
                    <p><strong>جوال الطالب:</strong> ${student.studentPhone || 'غير مدرج'}</p>
                    <p><strong>جوال ولي الأمر:</strong> ${student.parentPhone}</p>
                    <p><strong>كود التفعيل (سرّي):</strong> <span style="font-weight: 700; color: var(--primary-color); letter-spacing: 1px;">${student.activationCode || '--'}</span></p>
                    <p><strong>الاشتراك:</strong> ${(student.paidAmount > 0 || student.isPaid) ? 'مشترك' : 'بدون'}</p>
                    <p><strong>المبلغ المدفوع:</strong> ${student.paidAmount || 0} ريال</p>
                    <p><strong>حالة الدفع:</strong> ${student.isPaid ? '<span style="color: var(--success-color); font-weight: bold;">تم الدفع ✓</span>' : '<span style="color: var(--danger-color); font-weight: bold;">غير مدفوع</span>'}</p>
                    <p><strong>النجوم الحالية:</strong> <span style="font-weight: 700; color: var(--secondary-hover); display:inline-flex; align-items:center; gap:4px;"><span class="material-symbols-outlined align-middle icon-gold icon-filled" style="font-size:1.1rem;">star</span> ${student.stars || 0}</span></p>
                    <p><strong>عدد اللفات:</strong> <span style="display:inline-flex; align-items:center; gap:4px;"><span class="material-symbols-outlined align-middle icon-orange icon-filled" style="font-size:1.1rem;">casino</span> ${student.spins || 0}</span></p>
                    <p style="grid-column: span 2; margin-top: 5px;"><strong>الملاحظات:</strong> <br><span style="color: var(--primary-color); font-weight: 600;">${student.notes || 'لا يوجد ملاحظات'}</span></p>
                    <p style="grid-column: span 2; margin-top: 5px;"><strong>المشاكل الصحية:</strong> <br><span style="color: var(--danger-color);">${student.healthIssues || 'لا يوجد'}</span></p>
                    ${customAnswersHtml}
                    <p style="grid-column: span 2; font-size: 0.8rem; color: var(--text-muted); border-top: 1px solid var(--border-color); padding-top: 10px; margin-top: 10px;"><strong>تاريخ تعبئة الاستمارة:</strong> ${regDate}</p>
                </div>
            `);
        }
    };



    // 10. System Settings Actions & Storage
    async function syncSettingsUI() {
        const settingsRegCheckbox = document.getElementById('settings-reg-status-checkbox');
        const settingsLeaderboardCheckbox = document.getElementById('settings-leaderboard-checkbox');
        const quickStatusBadge = document.getElementById('quick-status-badge');

        const isOpen = await db.get('registrationOpen') === true;
        const isLeaderboardVisible = await db.get('show_leaderboard') !== false;

        if (settingsRegCheckbox) {
            settingsRegCheckbox.checked = isOpen;
        }

        if (settingsLeaderboardCheckbox) {
            settingsLeaderboardCheckbox.checked = isLeaderboardVisible;
        }

        const settingsHideStarsCheckbox = document.getElementById('settings-hide-stars-checkbox');
        const isStarsHidden = await db.get('hide_participant_stars') === true;
        if (settingsHideStarsCheckbox) {
            settingsHideStarsCheckbox.checked = isStarsHidden;
        }

        if (quickStatusBadge) {
            if (isOpen) {
                quickStatusBadge.textContent = 'التسجيل متاح';
                quickStatusBadge.className = 'badge badge-success';
            } else {
                quickStatusBadge.textContent = 'التسجيل مغلق';
                quickStatusBadge.className = 'badge badge-danger';
            }
        }

        // Update System Status Section in panel-home
        const statusBadgeReg = document.getElementById('status-badge-reg');
        const statusDotReg = document.getElementById('status-dot-reg');
        if (statusBadgeReg) {
            if (isOpen) {
                statusBadgeReg.textContent = 'مفتوح';
                statusBadgeReg.className = 'bg-success-green/10 text-success-green text-xs font-black px-3.5 py-1.5 rounded-lg';
                if (statusDotReg) statusDotReg.className = 'w-2.5 h-2.5 rounded-full bg-success-green';
            } else {
                statusBadgeReg.textContent = 'مغلق';
                statusBadgeReg.className = 'bg-rose-100 text-red-600 text-xs font-black px-3.5 py-1.5 rounded-lg';
                if (statusDotReg) statusDotReg.className = 'w-2.5 h-2.5 rounded-full bg-red-500';
            }
        }

        const statusBadgeLeaderboard = document.getElementById('status-badge-leaderboard');
        const statusDotLeaderboard = document.getElementById('status-dot-leaderboard');
        if (statusBadgeLeaderboard) {
            if (isLeaderboardVisible) {
                statusBadgeLeaderboard.textContent = 'مفعل';
                statusBadgeLeaderboard.className = 'bg-success-green/10 text-success-green text-xs font-black px-3.5 py-1.5 rounded-lg';
                if (statusDotLeaderboard) statusDotLeaderboard.className = 'w-2.5 h-2.5 rounded-full bg-success-green';
            } else {
                statusBadgeLeaderboard.textContent = 'معطل';
                statusBadgeLeaderboard.className = 'bg-gray-150 text-gray-500 text-xs font-black px-3.5 py-1.5 rounded-lg';
                if (statusDotLeaderboard) statusDotLeaderboard.className = 'w-2.5 h-2.5 rounded-full bg-gray-400';
            }
        }

        const statusBadgeStars = document.getElementById('status-badge-stars');
        const statusDotStars = document.getElementById('status-dot-stars');
        if (statusBadgeStars) {
            if (isStarsHidden) {
                statusBadgeStars.textContent = 'مفعل';
                statusBadgeStars.className = 'bg-success-green/10 text-success-green text-xs font-black px-3.5 py-1.5 rounded-lg';
                if (statusDotStars) statusDotStars.className = 'w-2.5 h-2.5 rounded-full bg-success-green';
            } else {
                statusBadgeStars.textContent = 'معطل';
                statusBadgeStars.className = 'bg-gray-150 text-gray-500 text-xs font-black px-3.5 py-1.5 rounded-lg';
                if (statusDotStars) statusDotStars.className = 'w-2.5 h-2.5 rounded-full bg-gray-400';
            }
        }
        
        await renderQuestionsTable();
        await loadPopupSettings();
        await loadPolicySettings();
        await loadLimitsSettings();
    }

    const saveSettingsBtn = document.getElementById('save-settings-btn');
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', async () => {
            const regCheckbox = document.getElementById('settings-reg-status-checkbox');
            const leaderboardCheckbox = document.getElementById('settings-leaderboard-checkbox');
            
            if (regCheckbox) {
                const status = regCheckbox.checked;
                await db.set('registrationOpen', status);
            }
            
            if (leaderboardCheckbox) {
                const leaderboardStatus = leaderboardCheckbox.checked;
                await db.set('show_leaderboard', leaderboardStatus);
            }
            
            const hideStarsCheckbox = document.getElementById('settings-hide-stars-checkbox');
            if (hideStarsCheckbox) {
                await db.set('hide_participant_stars', hideStarsCheckbox.checked);
            }
            
            showAdminToast('تم حفظ الإعدادات', 'تم تعديل وحفظ إعدادات المنصة بنجاح.', 'success');
            await loadDashboardData();
        });
    }

    // Reset Database back to original seeds
    const resetDatabaseBtn = document.getElementById('reset-database-btn');
    if (resetDatabaseBtn) {
        resetDatabaseBtn.addEventListener('click', async () => {
            if (confirm('هل أنت متأكد من رغبتك في إعادة تهيئة قاعدة البيانات المحلية؟ سيؤدي ذلك لحذف كافة الطلبات الجديدة المضافة وإعادة تعيين الحالات للبداية.')) {
                const confirmedSeeds = seedRegistrations.map(r => ({ ...r, isConfirmed: true }));
                await db.set('registrations', confirmedSeeds);
                await db.remove('consultations');
                await db.set('registrationOpen', true);
                showAdminToast('تمت إعادة التهيئة', 'تم مسح الذاكرة بنجاح واستدعاء البيانات التوضيحية.', 'success');
                setTimeout(() => {
                    location.reload();
                }, 1000);
            }
        });
    }

    // 11. Data Exports (XLSX Download using SheetJS)
    const exportRegBtn = document.getElementById('export-registrations-btn');
    if (exportRegBtn) {
        exportRegBtn.addEventListener('click', async () => {
            if (registrationsData.length === 0) {
                showAdminToast('لا يوجد بيانات', 'لا توجد تسجيلات لتصديرها.', 'error');
                return;
            }
            await openExportColumnsModal();
        });
    }

    // ================= Organizer Management =================
    async function renderOrganizersTable() {
        const tbody = document.getElementById('organizers-table-body');
        if (!tbody) return;

        const organizers = await db.get('organizers') || [];
        tbody.innerHTML = '';

        if (organizers.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" class="no-data">لا يوجد منظمين مسجلين حالياً.</td></tr>`;
            return;
        }

        organizers.forEach(org => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--border-color)';
            
            const isAccepted = org.status === 'accepted';
            const statusBadge = isAccepted 
                ? '<span class="badge badge-success">مقبول</span>' 
                : '<span class="badge badge-danger" style="background-color:var(--danger-light); color:var(--danger-color)">معلق</span>';

            const acceptButton = !isAccepted 
                ? `<button class="action-icon action-check" style="display:inline-flex;align-items:center;justify-content:center;" title="قبول المنظم" onclick="acceptOrganizer('${org.email}')"><span class="material-symbols-outlined" style="font-size:1.15rem;">check</span></button>` 
                : '';

            const perms = org.permissions || [];

            tr.innerHTML = `
                <td style="padding:12px; font-weight:700;">${org.name}</td>
                <td style="padding:12px;">${org.email}</td>
                <td style="padding:12px;">${statusBadge}</td>
                
                <td style="padding:12px; text-align:center;">
                    <input type="checkbox" ${perms.includes('qimam_stars') ? 'checked' : ''} ${!isAccepted ? 'disabled' : ''} onchange="updateOrganizerPermission('${org.email}', 'qimam_stars', this.checked)" style="width:18px; height:18px; accent-color:var(--primary-color);">
                </td>
                <td style="padding:12px; text-align:center;">
                    <input type="checkbox" ${perms.includes('hamat_stars') ? 'checked' : ''} ${!isAccepted ? 'disabled' : ''} onchange="updateOrganizerPermission('${org.email}', 'hamat_stars', this.checked)" style="width:18px; height:18px; accent-color:var(--primary-color);">
                </td>
                <td style="padding:12px; text-align:center;">
                    <input type="checkbox" ${perms.includes('registration') ? 'checked' : ''} ${!isAccepted ? 'disabled' : ''} onchange="updateOrganizerPermission('${org.email}', 'registration', this.checked)" style="width:18px; height:18px; accent-color:var(--primary-color);">
                </td>
                <td style="padding:12px; text-align:center;">
                    <input type="checkbox" ${perms.includes('surveys') ? 'checked' : ''} ${!isAccepted ? 'disabled' : ''} onchange="updateOrganizerPermission('${org.email}', 'surveys', this.checked)" style="width:18px; height:18px; accent-color:var(--primary-color);">
                </td>
                <td style="padding:12px; text-align:center;">
                    <input type="checkbox" ${perms.includes('attendance_qimam') ? 'checked' : ''} ${!isAccepted ? 'disabled' : ''} onchange="updateOrganizerPermission('${org.email}', 'attendance_qimam', this.checked)" style="width:18px; height:18px; accent-color:var(--primary-color);">
                </td>
                <td style="padding:12px; text-align:center;">
                    <input type="checkbox" ${perms.includes('attendance_hamat') ? 'checked' : ''} ${!isAccepted ? 'disabled' : ''} onchange="updateOrganizerPermission('${org.email}', 'attendance_hamat', this.checked)" style="width:18px; height:18px; accent-color:var(--primary-color);">
                </td>
                <td style="padding:12px; text-align:center;">
                    <input type="checkbox" ${perms.includes('announcements') ? 'checked' : ''} ${!isAccepted ? 'disabled' : ''} onchange="updateOrganizerPermission('${org.email}', 'announcements', this.checked)" style="width:18px; height:18px; accent-color:var(--primary-color);">
                </td>

                <td style="padding:12px;">
                    <div style="display: flex; gap: 4px;">
                        ${acceptButton}
                        <button class="action-icon action-delete" title="حذف الحساب" onclick="deleteOrganizer('${org.email}')" style="display:inline-flex;align-items:center;justify-content:center;"><span class="material-symbols-outlined" style="font-size:1.15rem;">delete</span></button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    async function acceptOrganizer(email) {
        const organizers = await db.get('organizers') || [];
        const idx = organizers.findIndex(o => o.email.toLowerCase() === email.toLowerCase());
        if (idx !== -1) {
            organizers[idx].status = 'accepted';
            organizers[idx].permissions = ['qimam_stars', 'hamat_stars', 'attendance_qimam', 'attendance_hamat']; // default roles
            await db.set('organizers', organizers);
            showAdminToast('تم قبول المنظم', `تم تنشيط حساب ${organizers[idx].name} بنجاح.`, 'success');
            await renderOrganizersTable();
        }
    }

    async function deleteOrganizer(email) {
        if (confirm('هل أنت متأكد من رغبتك في حذف حساب هذا المنظم نهائياً؟')) {
            const organizers = await db.get('organizers') || [];
            const filtered = organizers.filter(o => o.email.toLowerCase() !== email.toLowerCase());
            await db.set('organizers', filtered);
            showAdminToast('تم حذف المنظم', 'تم إزالة الحساب بنجاح.', 'success');
            await renderOrganizersTable();
        }
    }

    async function updateOrganizerPermission(email, permType, isChecked) {
        const organizers = await db.get('organizers') || [];
        const idx = organizers.findIndex(o => o.email.toLowerCase() === email.toLowerCase());
        if (idx !== -1) {
            if (!organizers[idx].permissions) organizers[idx].permissions = [];
            
            if (isChecked) {
                if (!organizers[idx].permissions.includes(permType)) {
                    organizers[idx].permissions.push(permType);
                }
            } else {
                organizers[idx].permissions = organizers[idx].permissions.filter(p => p !== permType);
            }
            await db.set('organizers', organizers);
            showAdminToast('تحديث الصلاحيات', 'تم تحديث صلاحيات المنظم بنجاح.', 'success');
        }
    }

    // ================= Survey Management =================
    function adminAddNewQuestionToSurvey() {
        const container = document.getElementById('admin-survey-questions-build-container');
        const qId = Date.now() + Math.random().toString(36).substr(2, 5);
        
        const questionDiv = document.createElement('div');
        questionDiv.className = 'admin-question-builder';
        questionDiv.style.backgroundColor = 'var(--primary-bg)';
        questionDiv.style.border = '1px solid var(--border-color)';
        questionDiv.style.borderRadius = '8px';
        questionDiv.style.padding = '15px';
        questionDiv.style.marginTop = '15px';
        questionDiv.setAttribute('id', `admin-qbuilder-${qId}`);

        questionDiv.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <span style="font-weight:700; color:var(--primary-color);">سؤال جديد</span>
                <span style="color:var(--danger-color); cursor:pointer; font-weight:bold; font-size:0.9rem; display:inline-flex; align-items:center; gap:3px;" onclick="adminRemoveQuestionFromBuilder('${qId}')"><span class="material-symbols-outlined" style="font-size:1rem;">delete</span> حذف السؤال</span>
            </div>
            <div class="form-group">
                <label class="form-label" style="font-size:0.85rem;">نص السؤال <span>*</span></label>
                <input type="text" class="form-control q-text" placeholder="اكتب السؤال هنا..." required>
            </div>
            <div class="form-group" style="margin-top:10px;">
                <label class="form-label" style="font-size:0.85rem;">نوع الإجابة <span>*</span></label>
                <select class="form-control q-type" onchange="adminOnQuestionTypeChange(this, '${qId}')" required>
                    <option value="text">نص مفتوح (كتابة)</option>
                    <option value="choice">اختيار من متعدد</option>
                </select>
            </div>
            <div class="q-options-container" id="admin-opts-${qId}" style="display:none; margin-top:10px; padding:10px; background-color:var(--white); border-radius:6px; border:1px solid var(--border-color);">
                <label class="form-label" style="font-size:0.8rem;">خيارات الإجابة (تفصل بفاصلة كوما ,) <span>*</span></label>
                <input type="text" class="form-control q-options-input" placeholder="مثال: ممتاز, جيد جداً, مقبول">
            </div>
        `;
        container.appendChild(questionDiv);
    }

    window.adminOnQuestionTypeChange = function(selectEl, qId) {
        const optsContainer = document.getElementById(`admin-opts-${qId}`);
        if (selectEl.value === 'choice') {
            optsContainer.style.display = 'block';
            optsContainer.querySelector('.q-options-input').setAttribute('required', 'true');
        } else {
            optsContainer.style.display = 'none';
            optsContainer.querySelector('.q-options-input').removeAttribute('required');
        }
    };

    function adminRemoveQuestionFromBuilder(qId) {
        const div = document.getElementById(`admin-qbuilder-${qId}`);
        if (div) div.remove();
    }

    async function adminCreateSurvey(e) {
        e.preventDefault();
        const title = document.getElementById('admin-survey-title').value.trim();
        const duration = parseInt(document.getElementById('admin-survey-duration').value);

        const qBuilders = document.querySelectorAll('.admin-question-builder');
        if (qBuilders.length === 0) {
            showAdminToast('لا توجد أسئلة', 'يرجى إضافة سؤال واحد على الأقل للاستبيان.', 'error');
            return;
        }

        const questions = [];
        let valid = true;

        qBuilders.forEach(qb => {
            const text = qb.querySelector('.q-text').value.trim();
            const type = qb.querySelector('.q-type').value;
            let options = [];

            if (type === 'choice') {
                const optInput = qb.querySelector('.q-options-input').value.trim();
                options = optInput.split(',').map(o => o.trim()).filter(o => o.length > 0);
                if (options.length < 2) {
                    valid = false;
                    showAdminToast('خيارات غير كافية', 'يرجى كتابة خيارين على الأقل مفصولين بفاصلة لأسئلة الاختيار من متعدد.', 'error');
                }
            }

            questions.push({
                id: Date.now() + Math.random().toString(36).substr(2, 5),
                text: text,
                type: type,
                options: options
            });
        });

        if (!valid) return;

        // Save survey
        const surveys = await db.get('surveys') || [];
        const now = new Date();
        const expiresAt = new Date(now.getTime() + duration * 60000).toISOString();

        const newSurvey = {
            id: Date.now(),
            title: title,
            durationMinutes: duration,
            createdAt: now.toISOString(),
            expiresAt: expiresAt,
            questions: questions,
            responses: [],
            createdBy: 'المشرف العام'
        };

        surveys.push(newSurvey);
        await db.set('surveys', surveys);

        showAdminToast('تم النشر', 'تم إصدار الاستبيان بنجاح وهو متاح للمشاركين الآن.', 'success');
        
        // Reset form
        document.getElementById('admin-create-survey-form').reset();
        document.getElementById('admin-survey-questions-build-container').innerHTML = '';
        await renderAdminSurveysList();
    }

    async function renderAdminSurveysList() {
        const container = document.getElementById('admin-surveys-stats-container');
        if (!container) return;

        const surveys = await db.get('surveys') || [];
        container.innerHTML = '';

        if (surveys.length === 0) {
            container.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding:20px; background-color:var(--primary-bg); border-radius:12px; border:1px solid var(--border-color);">لا توجد استبيانات مصدرة حالياً.</p>`;
            return;
        }

        const now = new Date();

        surveys.forEach(s => {
            const expiresDate = new Date(s.expiresAt);
            const isActive = expiresDate > now;
            const statusBadge = isActive ? '<span class="badge badge-success">نشط</span>' : '<span class="badge badge-danger">منتهي</span>';

            const card = document.createElement('div');
            card.style.backgroundColor = 'var(--primary-bg)';
            card.style.border = '1px solid var(--border-color)';
            card.style.borderRadius = '12px';
            card.style.padding = '18px';
            card.style.marginBottom = '15px';

            card.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <h4 style="font-weight:700; color:var(--primary-dark);">${s.title}</h4>
                    ${statusBadge}
                </div>
                <div style="font-size:0.85rem; color:var(--text-muted); margin-bottom:10px;">
                    <span>بواسطة: ${s.createdBy || 'المشرف العام'}</span>
                    <span style="margin-right:15px;">الردود: ${s.responses ? s.responses.length : 0} حل</span>
                </div>
                <div style="display:flex; gap:10px; margin-top:15px;">
                    <button class="btn btn-outline" style="flex:1; padding:6px 12px; font-size:0.85rem; background-color:var(--white); display:inline-flex; align-items:center; justify-content:center; gap:4px;" onclick="viewAdminSurveyResponses(${s.id})"><span class="material-symbols-outlined align-middle" style="font-size:1.1rem;">visibility</span> استعراض الردود</button>
                    <button class="btn btn-outline" style="padding:6px 12px; border-color:var(--danger-color); color:var(--danger-color); font-size:0.85rem; background-color:var(--white);" onclick="deleteAdminSurvey(${s.id})">حذف</button>
                </div>
            `;
            container.appendChild(card);
        });
    }

    async function deleteAdminSurvey(surveyId) {
        if (confirm('هل أنت متأكد من رغبتك في حذف هذا الاستبيان وجميع إجاباته؟')) {
            const surveys = await db.get('surveys') || [];
            const filtered = surveys.filter(s => String(s.id) !== String(surveyId));
            await db.set('surveys', filtered);
            showAdminToast('تم الحذف', 'تم حذف الاستبيان بنجاح.', 'success');
            await renderAdminSurveysList();
        }
    }

    async function viewAdminSurveyResponses(surveyId) {
        const surveys = await db.get('surveys') || [];
        const survey = surveys.find(s => String(s.id) === String(surveyId));

        if (!survey) return;

        let responsesHtml = `
            <div class="panel-card" style="margin-top:20px; background-color: var(--white); border-radius: 20px; padding: 30px; box-shadow: var(--card-shadow);">
                <h3 style="color:var(--primary-dark); margin-bottom:20px; font-weight:700; border-bottom:2px solid var(--border-color); padding-bottom:12px; display:inline-flex; align-items:center; gap:8px;"><span class="material-symbols-outlined align-middle icon-blue" style="font-size:1.4rem;">bar_chart</span> الردود المستلمة على استبيان: ${survey.title}</h3>
        `;

        if (!survey.responses || survey.responses.length === 0) {
            responsesHtml += `<p style="color:var(--text-muted); text-align:center; padding:15px;">لم يقم أي طالب بالحل بعد.</p></div>`;
            showAdminToast('لا توجد ردود', 'لا تتوفر أي إجابات لهذا الاستبيان حالياً.', 'error');
            return;
        }

        survey.responses.forEach(resp => {
            responsesHtml += `
                <div style="background-color:var(--primary-bg); border:1px solid var(--border-color); padding:15px; border-radius:10px; margin-bottom:15px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:0.9rem; font-weight:700; color:var(--primary-dark);">
                        <span>الطالب: ${resp.studentName} (المسار: ${resp.division === 'قمم' ? 'قمم' : 'هامات'})</span>
                        <span style="font-weight:normal; font-size:0.8rem; color:var(--text-muted);">${new Date(resp.submittedAt).toLocaleTimeString('ar-SA')}</span>
                    </div>
                    <ul style="padding-right:15px; list-style-type:disc; font-size:0.95rem;">
            `;

            survey.questions.forEach(q => {
                const ans = resp.answers[q.id] || 'لم يجب';
                responsesHtml += `
                    <li style="margin-bottom:5px;">
                        <strong>السؤال:</strong> ${q.text} <br>
                        <span style="color:var(--primary-color); font-weight:600;">الإجابة:</span> ${ans}
                    </li>
                `;
            });

            responsesHtml += `</ul></div>`;
        });

        responsesHtml += `</div>`;

        const detailBox = document.getElementById('admin-survey-details-view-box');
        if (detailBox) {
            detailBox.innerHTML = responsesHtml;
            detailBox.scrollIntoView({ behavior: 'smooth' });
        }
    }

    window.activeAdminAttendanceTab = 'قمم';

    window.switchAdminAttendanceTab = async function(program) {
        window.activeAdminAttendanceTab = program;
        const qimamTab = document.getElementById('admin-att-tab-qimam');
        const hamatTab = document.getElementById('admin-att-tab-hamat');
        if (qimamTab && hamatTab) {
            if (program === 'قمم') {
                qimamTab.classList.add('active');
                hamatTab.classList.remove('active');
            } else {
                qimamTab.classList.remove('active');
                hamatTab.classList.add('active');
            }
        }
        await renderAdminAttendanceTable();
    };

    async function renderAdminAttendanceTable() {
        const tbody = document.getElementById('admin-attendance-tbody');
        if (!tbody) return;

        const dateVal = document.getElementById('admin-attendance-date').value;
        if (!dateVal) return;

        const registrations = await db.get('registrations') || [];
        const attendanceLogs = await db.get('attendance_logs') || [];

        tbody.innerHTML = '';

        let presentCount = 0;
        let absentCount = 0;

        const activeProgram = window.activeAdminAttendanceTab || 'قمم';
        const filteredRegs = registrations.filter(r => r.division === activeProgram && r.isConfirmed);

        filteredRegs.forEach(r => {
            const log = attendanceLogs.find(l => l.date === dateVal && String(l.studentId) === String(r.id));
            const status = log ? log.status : 'unset';

            if (status === 'present') presentCount++;
            if (status === 'absent') absentCount++;

            const tr = document.createElement('tr');
            tr.setAttribute('data-id', r.id);
            tr.style.borderBottom = '1px solid var(--border-color)';
            tr.innerHTML = `
                <td style="padding:12px; font-weight:700;"><strong>${r.name}</strong></td>
                <td style="padding:12px;"><span class="badge ${r.division === 'قمم' ? 'open' : 'closed'}" style="background-color: ${r.division === 'قمم' ? 'rgba(45,106,79,0.12)' : 'rgba(212,175,55,0.12)'}; color: ${r.division === 'قمم' ? 'var(--primary-color)' : 'var(--secondary-hover)'};">${r.division}</span></td>
                <td style="padding:12px;">${r.stage}</td>
                <td style="padding:12px; text-align:center;">
                    <div class="attendance-btn-group" style="display:flex; justify-content:center; gap:8px;">
                        <label class="att-status-label" style="cursor:pointer; margin:0;">
                            <input type="radio" name="admin-status-${r.id}" value="present" ${status === 'present' ? 'checked' : ''} style="display:none;" onchange="recalculateAdminAttendanceSummary()">
                            <span class="att-status-btn btn-present" style="padding:4px 10px; border-radius:4px; font-weight:bold; border:1px solid var(--border-color); background-color:var(--white); color:var(--text-muted); display:inline-block; transition:all 0.2s; font-size:0.8rem;">حاضر ✓</span>
                        </label>
                        <label class="att-status-label" style="cursor:pointer; margin:0;">
                            <input type="radio" name="admin-status-${r.id}" value="absent" ${status === 'absent' ? 'checked' : ''} style="display:none;" onchange="recalculateAdminAttendanceSummary()">
                            <span class="att-status-btn btn-absent" style="padding:4px 10px; border-radius:4px; font-weight:bold; border:1px solid var(--border-color); background-color:var(--white); color:var(--text-muted); display:inline-block; transition:all 0.2s; font-size:0.8rem;">غائب ✕</span>
                        </label>
                        <label class="att-status-label" style="cursor:pointer; margin:0;">
                            <input type="radio" name="admin-status-${r.id}" value="unset" ${status === 'unset' ? 'checked' : ''} style="display:none;" onchange="recalculateAdminAttendanceSummary()">
                            <span class="att-status-btn btn-unset" style="padding:4px 10px; border-radius:4px; font-weight:bold; border:1px solid var(--border-color); background-color:var(--white); color:var(--text-muted); display:inline-block; transition:all 0.2s; font-size:0.8rem;">لم يتم</span>
                        </label>
                    </div>
                </td>
                <td style="padding:12px;">${log ? (log.recordedBy || 'النظام') : '--'}</td>
                <td style="padding:12px;">${log ? new Date(log.recordedAt).toLocaleTimeString('ar-SA') : '--'}</td>
            `;
            tbody.appendChild(tr);
        });

        // Update summary
        const total = filteredRegs.length;
        document.getElementById('admin-att-present-count').textContent = presentCount;
        document.getElementById('admin-att-absent-count').textContent = absentCount;
        const ratio = total > 0 ? Math.round((presentCount / total) * 100) : 0;
        document.getElementById('admin-att-ratio').textContent = `${ratio}%`;
    }

    async function saveAdminAttendance() {
        const dateVal = document.getElementById('admin-attendance-date').value;
        if (!dateVal) {
            showAdminToast('خطأ', 'يرجى تحديد التاريخ أولاً.', 'error');
            return;
        }

        const tbody = document.getElementById('admin-attendance-tbody');
        if (!tbody) return;

        const rows = tbody.querySelectorAll('tr');
        if (rows.length === 0) return;

        const registrations = await db.get('registrations') || [];
        let attendanceLogs = await db.get('attendance_logs') || [];

        rows.forEach(row => {
            const studentId = row.getAttribute('data-id');
            if (!studentId) return;

            const checkedRadio = row.querySelector(`input[name="admin-status-${studentId}"]:checked`);
            if (!checkedRadio) return;

            const status = checkedRadio.value;
            const student = registrations.find(r => String(r.id) === String(studentId));

            if (!student) return;

            // Remove existing log for this student and date
            attendanceLogs = attendanceLogs.filter(l => !(l.date === dateVal && String(l.studentId) === String(studentId)));

            if (status !== 'unset') {
                attendanceLogs.push({
                    date: dateVal,
                    studentId: student.id,
                    studentName: student.name,
                    division: student.division,
                    status: status,
                    recordedBy: 'المشرف العام (' + (sessionStorage.getItem('adminName') || 'أ. يوسف عبدالحكيم') + ')',
                    recordedAt: new Date().toISOString()
                });
            }
        });

        await db.set('attendance_logs', attendanceLogs);
        showAdminToast('تم حفظ التحضير', 'تم تسجيل وتحديث حضور الطلاب بنجاح بواسطة المشرف.', 'success');
        
        await renderAdminAttendanceTable();
    }

    function recalculateAdminAttendanceSummary() {
        const tbody = document.getElementById('admin-attendance-tbody');
        if (!tbody) return;

        let present = 0;
        let absent = 0;

        const rows = tbody.querySelectorAll('tr');
        rows.forEach(row => {
            const studentId = row.getAttribute('data-id');
            if (!studentId) return;
            const checkedRadio = row.querySelector(`input[name="admin-status-${studentId}"]:checked`);
            if (checkedRadio) {
                if (checkedRadio.value === 'present') present++;
                if (checkedRadio.value === 'absent') absent++;
            }
        });

        const total = rows.length;
        document.getElementById('admin-att-present-count').textContent = present;
        document.getElementById('admin-att-absent-count').textContent = absent;
        const ratio = total > 0 ? Math.round((present / total) * 100) : 0;
        document.getElementById('admin-att-ratio').textContent = `${ratio}%`;
    }

    // Bind date change listener
    const adminAttDateEl = document.getElementById('admin-attendance-date');
    if (adminAttDateEl) {
        adminAttDateEl.addEventListener('change', async () => {
            await renderAdminAttendanceTable();
        });
    }

    // Export Excel listener
    const exportAttBtn = document.getElementById('export-attendance-btn');
    if (exportAttBtn) {
        exportAttBtn.addEventListener('click', async () => {
            const dateVal = document.getElementById('admin-attendance-date').value;
            const registrations = await db.get('registrations') || [];
            const attendanceLogs = await db.get('attendance_logs') || [];

            const activeProgram = window.activeAdminAttendanceTab || 'قمم';
            const filteredRegs = registrations.filter(r => r.division === activeProgram);

            if (filteredRegs.length === 0) {
                showAdminToast('لا يوجد طلاب', 'لا توجد سجلات طلاب لتصديرها.', 'error');
                return;
            }

            const formatted = filteredRegs.map((r, idx) => {
                const log = attendanceLogs.find(l => l.date === dateVal && String(l.studentId) === String(r.id));
                let statusText = 'لم يحضر بعد';
                if (log) {
                    statusText = log.status === 'present' ? 'حاضر' : 'غائب';
                }
                return {
                    "م": idx + 1,
                    "اسم الطالب": r.name,
                    "المسار": r.division,
                    "المرحلة الدراسية": r.stage,
                    "تاريخ التحضير": dateVal,
                    "حالة الحضور": statusText,
                    "سجل بواسطة": log ? (log.recordedBy || 'النظام') : '--',
                    "وقت التسجيل": log ? new Date(log.recordedAt).toLocaleTimeString('ar-SA') : '--'
                };
            });

            const worksheet = XLSX.utils.json_to_sheet(formatted);
            if (!worksheet['!views']) worksheet['!views'] = [];
            worksheet['!views'].push({ RTL: true });

            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, "دفتر التحضير");
            XLSX.writeFile(workbook, `Attendance_${activeProgram}_Report_${dateVal}.xlsx`);
        });
    }

    // Attach to window
    window.renderOrganizersTable = renderOrganizersTable;
    window.acceptOrganizer = acceptOrganizer;
    window.deleteOrganizer = deleteOrganizer;
    window.updateOrganizerPermission = updateOrganizerPermission;
    window.adminAddNewQuestionToSurvey = adminAddNewQuestionToSurvey;
    window.adminRemoveQuestionFromBuilder = adminRemoveQuestionFromBuilder;
    window.adminCreateSurvey = adminCreateSurvey;
    window.renderAdminSurveysList = renderAdminSurveysList;
    window.deleteAdminSurvey = deleteAdminSurvey;
    window.viewAdminSurveyResponses = viewAdminSurveyResponses;
    window.renderAdminAttendanceTable = renderAdminAttendanceTable;
    window.saveAdminAttendance = saveAdminAttendance;
    window.recalculateAdminAttendanceSummary = recalculateAdminAttendanceSummary;
    
    // Admin Wheel Function Bindings
    window.drawAdminWheel = drawAdminWheel;
    window.renderWheelConfigBadges = renderWheelConfigBadges;
    window.addWheelValue = addWheelValue;
    window.removeWheelValue = removeWheelValue;
    window.resetWheelValues = resetWheelValues;
    window.loadAdminWheelStudents = loadAdminWheelStudents;
    window.onAdminStudentSelectChange = onAdminStudentSelectChange;
    window.goToAdminWheelPage = goToAdminWheelPage;
    window.adminSpinWheel = adminSpinWheel;

    let cachedWheelValues = [];
    const defaultWheelValues = [10, 15, 20, 30, 50, 75, 100, 150, 10, 25, 40, 50, 75, 100, 120, 150];
    function getWheelColors(length) {
        const baseColors = ['#065446', '#FADCAC', '#03322a', '#e3be8c'];
        const colors = [];
        for (let i = 0; i < length; i++) {
            colors.push(baseColors[i % baseColors.length]);
        }
        return colors;
    }

    let adminStartAngle = 0;
    let adminSpinTimeout = null;
    let adminSpinAngleStart = 10;
    let adminSpinTime = 0;
    let adminSpinTimeTotal = 0;
    let adminCanvas, adminCtx;

    function drawAdminWheel() {
        adminCanvas = document.getElementById("admin-wheel-canvas");
        if (!adminCanvas) return;
        adminCtx = adminCanvas.getContext("2d");

        const wheelValues = cachedWheelValues.length > 0 ? cachedWheelValues : defaultWheelValues;
        const wheelColors = getWheelColors(wheelValues.length);
        const arc = Math.PI / (wheelValues.length / 2);

        const outsideRadius = 160;
        const insideRadius = 35;

        adminCtx.clearRect(0, 0, 340, 340);
        adminCtx.strokeStyle = "#fff";
        adminCtx.lineWidth = 2;

        for (let i = 0; i < wheelValues.length; i++) {
            const angle = adminStartAngle + i * arc;
            adminCtx.fillStyle = wheelColors[i];

            adminCtx.beginPath();
            adminCtx.arc(170, 170, outsideRadius, angle, angle + arc, false);
            adminCtx.arc(170, 170, insideRadius, angle + arc, angle, true);
            adminCtx.stroke();
            adminCtx.fill();

            adminCtx.save();
            adminCtx.fillStyle = "#fff";
            adminCtx.translate(170, 170);
            adminCtx.rotate(angle + arc / 2);
            adminCtx.textAlign = "right";
            adminCtx.textBaseline = "middle";
            adminCtx.font = 'bold 14px Cairo';
            const text = wheelValues[i].toString();
            adminCtx.fillText(text, 140, 0);
            adminCtx.restore();
        }
    }

    async function renderWheelConfigBadges() {
        const container = document.getElementById('wheel-values-badges-container');
        if (!container) return;

        cachedWheelValues = await db.get('wheel_values') || defaultWheelValues;
        container.innerHTML = '';

        if (cachedWheelValues.length === 0) {
            container.innerHTML = '<p style="color:var(--text-muted);">لا توجد أرقام مضافة حالياً.</p>';
            return;
        }

        cachedWheelValues.forEach((val, idx) => {
            const badge = document.createElement('span');
            badge.style.display = 'inline-flex';
            badge.style.alignItems = 'center';
            badge.style.gap = '6px';
            badge.style.backgroundColor = 'var(--white)';
            badge.style.border = '1px solid var(--border-color)';
            badge.style.padding = '5px 12px';
            badge.style.borderRadius = '20px';
            badge.style.fontSize = '0.9rem';
            badge.style.fontWeight = '700';
            badge.style.color = 'var(--primary-color)';
            badge.style.cursor = 'pointer';
            badge.style.transition = 'all 0.2s';
            
            badge.innerHTML = `${val} <span class="material-symbols-outlined" style="color:var(--danger-color);font-size:0.85rem;vertical-align:middle;">close</span>`;
            badge.setAttribute('title', 'اضغط لحذف هذا الرقم');
            
            badge.addEventListener('click', async () => {
                await removeWheelValue(idx);
            });
            
            container.appendChild(badge);
        });
    }

    async function addWheelValue(e) {
        e.preventDefault();
        const input = document.getElementById('new-wheel-val');
        if (!input) return;

        const val = parseInt(input.value);
        if (isNaN(val) || val <= 0) return;

        cachedWheelValues = await db.get('wheel_values') || defaultWheelValues;
        if (cachedWheelValues.length >= 24) {
            showAdminToast('خطأ', 'لا يمكن إضافة أكثر من 24 قيمة لتفادي تشويه شكل العجلة.', 'error');
            return;
        }

        cachedWheelValues.push(val);
        
        await db.set('wheel_values', cachedWheelValues);
        input.value = '';
        
        showAdminToast('تمت الإضافة', `تم إضافة الرقم ${val} إلى عجلة الحظ بنجاح.`, 'success');
        await renderWheelConfigBadges();
        drawAdminWheel();
    }

    async function removeWheelValue(idx) {
        cachedWheelValues = await db.get('wheel_values') || defaultWheelValues;
        if (cachedWheelValues.length <= 4) {
            showAdminToast('لا يمكن الحذف', 'يجب أن تحتوي عجلة الحظ على 4 قيم على الأقل.', 'error');
            return;
        }

        const removed = cachedWheelValues.splice(idx, 1)[0];
        await db.set('wheel_values', cachedWheelValues);
        
        showAdminToast('تم الحذف', `تم إزالة الرقم ${removed} من العجلة.`, 'success');
        await renderWheelConfigBadges();
        drawAdminWheel();
    }

    async function resetWheelValues() {
        if (confirm('هل أنت متأكد من رغبتك في إعادة تعيين قيم العجلة للقيم الافتراضية؟')) {
            cachedWheelValues = defaultWheelValues;
            await db.set('wheel_values', defaultWheelValues);
            showAdminToast('تم إعادة التعيين', 'تمت إعادة قيم العجلة للوضع الافتراضي.', 'success');
            await renderWheelConfigBadges();
            drawAdminWheel();
        }
    }

    async function loadAdminWheelStudents(searchQuery = '') {
        const select = document.getElementById('admin-spin-student-select');
        if (!select) return;
        const currentValue = select.value;
        select.innerHTML = '<option value="" disabled selected>اختر طالباً من القائمة</option>';
        const registrations = await db.get('registrations') || [];
        const q = searchQuery.toLowerCase().trim();

        const filtered = registrations.filter(s => {
            if (!s.isConfirmed) return false;
            if (q) {
                return s.name.toLowerCase().includes(q);
            }
            return true;
        });

        filtered.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.id;
            opt.textContent = `${s.name} (${s.division === 'قمم' ? 'قمم' : 'هامات'})`;
            if (String(s.id) === String(currentValue)) {
                opt.selected = true;
            }
            select.appendChild(opt);
        });
    }

    async function onAdminStudentSelectChange() {
        const select = document.getElementById('admin-spin-student-select');
        if (!select) return;
        const studentId = select.value;
        if (!studentId) return;

        const registrations = await db.get('registrations') || [];
        const student = registrations.find(r => String(r.id) === String(studentId));

        if (student) {
            document.getElementById('admin-selected-student-stats').style.display = 'block';
            document.getElementById('admin-selected-student-name').textContent = student.name;
            document.getElementById('admin-selected-student-div').textContent = student.division === 'قمم' ? 'قمم (الابتدائي)' : 'هامات (المتوسط/الثانوي)';
            document.getElementById('admin-selected-student-stars').textContent = student.stars || 0;
            document.getElementById('admin-selected-student-spins').textContent = student.spins || 0;
            
            const goBtn = document.getElementById('admin-go-to-wheel-btn');
            if (goBtn) goBtn.disabled = false;
        }
    }

    function goToAdminWheelPage() {
        const select = document.getElementById('admin-spin-student-select');
        const studentId = select.value;
        if (studentId) {
            window.location.href = `../wheel.html?studentId=${studentId}`;
        }
    }

    function adminSpinWheel() {
        document.getElementById('admin-spin-btn').disabled = true;
        document.getElementById('admin-spin-student-select').disabled = true;
        document.getElementById('admin-win-announcement').style.display = 'none';

        const container = document.getElementById('admin-wheel-container');
        if (container) {
            container.classList.add('spinning');
        }

        adminSpinAngleStart = Math.random() * 10 + 10;
        adminSpinTime = 0;
        adminSpinTimeTotal = Math.random() * 3000 + 4000;
        rotateAdminWheel();
    }

    function rotateAdminWheel() {
        adminSpinTime += 30;
        if (adminSpinTime >= adminSpinTimeTotal) {
            stopRotateAdminWheel();
            return;
        }
        const spinAngle = adminSpinAngleStart - easeOut(adminSpinTime, 0, adminSpinAngleStart, adminSpinTimeTotal);
        adminStartAngle += (spinAngle * Math.PI / 180);
        drawAdminWheel();
        adminSpinTimeout = setTimeout(rotateAdminWheel, 30);
    }

    async function stopRotateAdminWheel() {
        clearTimeout(adminSpinTimeout);
        
        cachedWheelValues = await db.get('wheel_values') || defaultWheelValues;
        const arc = Math.PI / (cachedWheelValues.length / 2);

        const degrees = adminStartAngle * 180 / Math.PI + 90;
        const arcd = arc * 180 / Math.PI;
        const index = Math.floor((360 - degrees % 360) / arcd);
        
        const finalIndex = (index + cachedWheelValues.length) % cachedWheelValues.length;
        const wonStars = cachedWheelValues[finalIndex];

        const studentId = document.getElementById('admin-spin-student-select').value;
        const registrations = await db.get('registrations') || [];
        const studentIndex = registrations.findIndex(r => String(r.id) === String(studentId));

        if (studentIndex !== -1) {
            const student = registrations[studentIndex];
            student.stars = (student.stars || 0) + wonStars;
            student.spins = (student.spins || 0) + 1;

            registrations[studentIndex] = student;
            await db.set('registrations', registrations);

            document.getElementById('admin-selected-student-stars').textContent = student.stars;
            document.getElementById('admin-selected-student-spins').textContent = student.spins;

            document.getElementById('admin-winner-student-name').textContent = student.name;
            document.getElementById('admin-win-stars-val').textContent = wonStars;
            document.getElementById('admin-win-announcement').style.display = 'block';

            showAdminToast('ربح نقاط!', `حصل الطالب ${student.name} على ${wonStars} نجمة إضافية!`, 'success');
            
            if (typeof renderRegistrationsTable === 'function') {
                await renderRegistrationsTable();
            }
        }

        document.getElementById('admin-spin-btn').disabled = false;
        document.getElementById('admin-spin-student-select').disabled = false;
    }

    window.closeAdminFullscreenWheel = function() {
        const container = document.getElementById('admin-wheel-container');
        if (container) {
            container.classList.remove('spinning');
        }
    };

    function easeOut(t, b, c, d) {
        const ts = (t /= d) * t;
        const tc = ts * t;
        return b + c * (tc + -3 * ts + 3 * t);
    }

    // Admin Leaderboard Functions
    let currentAdminLeaderboardFilter = 'all'; // 'all', 'قمم', 'هامات'
    
    window.setAdminLeaderboardFilter = async function(filterValue) {
        currentAdminLeaderboardFilter = filterValue;
        
        // Toggle active classes on buttons
        document.getElementById('btn-admin-lbl-all').classList.remove('active');
        document.getElementById('btn-admin-lbl-qimam').classList.remove('active');
        document.getElementById('btn-admin-lbl-hamat').classList.remove('active');
        
        if (filterValue === 'all') {
            document.getElementById('btn-admin-lbl-all').classList.add('active');
        } else if (filterValue === 'قمم') {
            document.getElementById('btn-admin-lbl-qimam').classList.add('active');
        } else if (filterValue === 'هامات') {
            document.getElementById('btn-admin-lbl-hamat').classList.add('active');
        }
        
        await renderAdminLeaderboard();
    };

    window.renderAdminLeaderboard = async function() {
        const tbody = document.getElementById('admin-leaderboard-tbody');
        if (!tbody) return;

        const registrations = await db.get('registrations') || [];
        tbody.innerHTML = '';

        const podiumContainer = document.getElementById('admin-leaderboard-podium');
        if (podiumContainer) podiumContainer.innerHTML = '';

        let filtered = registrations.filter(r => r.isConfirmed);
        if (currentAdminLeaderboardFilter !== 'all') {
            filtered = filtered.filter(r => r.division === currentAdminLeaderboardFilter);
        }

        // Sort students descending by stars count
        filtered.sort((a, b) => (b.stars || 0) - (a.stars || 0));

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:20px; color:var(--text-muted);">لا توجد تسجيلات لعرضها.</td></tr>`;
            return;
        }

        // Render Podium for Top 3
        const podiumStudents = filtered.slice(0, 3);
        const remainingStudents = filtered.slice(3);

        if (podiumContainer && podiumStudents.length > 0) {
            const medalSymbols = [
                '<span class="material-symbols-outlined icon-filled icon-gold" style="font-size:2rem;">workspace_premium</span>',
                '<span class="material-symbols-outlined icon-filled icon-silver" style="font-size:2rem;">workspace_premium</span>',
                '<span class="material-symbols-outlined icon-filled icon-bronze" style="font-size:2rem;">workspace_premium</span>'
            ];
            const cardClasses = ['first', 'second', 'third'];
            
            podiumStudents.forEach((student, idx) => {
                const stepWrapper = document.createElement('div');
                stepWrapper.className = `podium-step-wrapper podium-${cardClasses[idx]}`;
                
                stepWrapper.innerHTML = `
                    <div class="podium-user-card">
                        <div class="podium-avatar" style="display:flex;align-items:center;justify-content:center;">${medalSymbols[idx]}</div>
                        <div class="podium-name" title="${student.name}">${student.name}</div>
                        <div class="podium-stars" style="display:inline-flex;align-items:center;gap:4px;justify-content:center;width:100%;"><span class="material-symbols-outlined align-middle icon-gold icon-filled" style="font-size:1.1rem;">star</span> ${student.stars || 0}</div>
                        <div style="font-size:0.8rem; color:var(--text-muted); margin-top:5px;">${student.spins || 0} لفة</div>
                    </div>
                    <div class="podium-block">
                        <div class="podium-number">${idx === 0 ? '1' : idx === 1 ? '2' : '3'}</div>
                    </div>
                `;
                podiumContainer.appendChild(stepWrapper);
            });
        }

        // Render all students in the table (starts from rank 1)
        filtered.forEach((r, idx) => {
            const rank = idx + 1;
            const tr = document.createElement('tr');
            tr.setAttribute('data-id', r.id);
            tr.style.borderBottom = '1px solid var(--border-color)';
            
            tr.innerHTML = `
                <td style="padding:12px; text-align:center;">
                    <span class="badge" style="width:28px; height:28px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; font-weight:bold; background-color:var(--primary-bg); color:var(--primary-color);">${rank}</span>
                </td>
                <td style="padding:12px; font-weight:600;">${r.name}</td>
                <td style="padding:12px;"><span class="badge ${r.division === 'قمم' ? 'open' : 'closed'}" style="background-color: ${r.division === 'قمم' ? 'rgba(45,106,79,0.12)' : 'rgba(212,175,55,0.12)'}; color: ${r.division === 'قمم' ? 'var(--primary-color)' : 'var(--secondary-hover)'};">${r.division}</span></td>
                <td style="padding:12px;">${r.stage}</td>
                <td style="padding:12px; font-weight:700; text-align:center; background-color: rgba(6, 84, 70, 0.12); color: #065446;"><span class="material-symbols-outlined align-middle icon-gold icon-filled" style="font-size:1.1rem;margin-left:4px;">star</span> ${r.stars || 0}</td>
                <td style="padding:12px; font-weight:700; text-align:center; color: var(--text-muted);">${r.spins || 0}</td>
            `;
            tbody.appendChild(tr);
        });
    };

    window.filterAdminLeaderboard = function() {
        const q = document.getElementById('admin-leaderboard-search').value.toLowerCase().trim();
        const tbody = document.getElementById('admin-leaderboard-tbody');
        if (!tbody) return;

        const rows = tbody.querySelectorAll('tr');

        rows.forEach(row => {
            const rId = row.getAttribute('data-id');
            const reg = registrationsData.find(item => String(item.id) === String(rId));

            if (reg) {
                const matchesSearch = reg.name.toLowerCase().includes(q);
                if (matchesSearch) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            }
        });
    };

    // === Registration Questions & Announcement & Excel Columns Export ===

    const standardColumns = [
        { id: 'name', label: 'الاسم الرباعي' },
        { id: 'age', label: 'العمر' },
        { id: 'stage', label: 'المرحلة الدراسية' },
        { id: 'residence', label: 'السكن / الحي' },
        { id: 'studentPhone', label: 'جوال الطالب' },
        { id: 'parentPhone', label: 'جوال ولي الأمر' },
        { id: 'healthIssues', label: 'المشاكل الصحية' },
        { id: 'division', label: 'المسار' },
        { id: 'activationCode', label: 'كود التفعيل' },
        { id: 'paidAmount', label: 'الاشتراك المدفوع' },
        { id: 'isPaid', label: 'حالة الدفع' },
        { id: 'notes', label: 'الملاحظات' },
        { id: 'stars', label: 'عدد النجوم' },
        { id: 'spins', label: 'عدد اللفات' },
        { id: 'attendanceDays', label: 'أيام الحضور' },
        { id: 'date', label: 'تاريخ التسجيل' }
    ];

    async function renderQuestionsTable() {
        const tbody = document.getElementById('admin-questions-tbody');
        if (!tbody) return;

        const questions = await db.get('registration_questions') || [];
        tbody.innerHTML = '';

        if (questions.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="no-data">لا توجد أسئلة مضافة حالياً.</td></tr>`;
            return;
        }

        questions.forEach(q => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--border-color)';

            const typeText = q.type === 'text' ? 'نص مفتوح' : 'خيارات متعددة';
            const optionsText = q.type === 'select' ? (q.options || []).join('٫ ') : '<span class="text-muted">-</span>';
            const requiredText = q.required ? '<span style="color:var(--danger-color); font-weight:bold;">نعم</span>' : 'لا';
            const statusBadge = q.status !== 'disabled'
                ? '<span class="badge badge-success">نشط</span>'
                : '<span class="badge badge-danger">معطل</span>';

            tr.innerHTML = `
                <td style="padding:12px; font-weight:700;">${q.text}</td>
                <td style="padding:12px;">${typeText}</td>
                <td style="padding:12px;">${optionsText}</td>
                <td style="padding:12px; text-align:center;">${requiredText}</td>
                <td style="padding:12px; text-align:center;">${statusBadge}</td>
                <td style="padding:12px;">
                    <div style="display:flex; gap:5px;">
                        <button class="action-icon action-view" title="تعديل السؤال" onclick="openEditQuestionModal('${q.id}')" style="display:inline-flex;align-items:center;justify-content:center;"><span class="material-symbols-outlined" style="font-size:1.15rem;">edit</span></button>
                        <button class="action-icon action-delete" title="حذف السؤال" onclick="deleteQuestion('${q.id}')" style="display:inline-flex;align-items:center;justify-content:center;"><span class="material-symbols-outlined" style="font-size:1.15rem;">delete</span></button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    window.openAddQuestionModal = function() {
        const modal = document.getElementById('admin-question-modal');
        if (!modal) return;
        
        document.getElementById('question-modal-title').textContent = 'إضافة سؤال جديد';
        document.getElementById('modal-question-id').value = '';
        document.getElementById('question-text').value = '';
        document.getElementById('question-type').value = 'text';
        document.getElementById('question-options').value = '';
        document.getElementById('question-required').checked = false;
        document.getElementById('question-status').checked = true;
        
        document.getElementById('question-options-group').style.display = 'none';
        
        modal.style.display = 'flex';
        setTimeout(() => modal.classList.add('show'), 50);
    };

    window.closeQuestionModal = function() {
        const modal = document.getElementById('admin-question-modal');
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => modal.style.display = 'none', 300);
        }
    };

    window.openEditQuestionModal = async function(id) {
        const questions = await db.get('registration_questions') || [];
        const q = questions.find(item => String(item.id) === String(id));
        if (!q) return;

        const modal = document.getElementById('admin-question-modal');
        if (!modal) return;

        document.getElementById('question-modal-title').textContent = 'تعديل السؤال';
        document.getElementById('modal-question-id').value = q.id;
        document.getElementById('question-text').value = q.text;
        document.getElementById('question-type').value = q.type;
        document.getElementById('question-options').value = q.type === 'select' ? (q.options || []).join('٫ ') : '';
        document.getElementById('question-required').checked = !!q.required;
        document.getElementById('question-status').checked = q.status !== 'disabled';

        window.onQuestionTypeChange();

        modal.style.display = 'flex';
        setTimeout(() => modal.classList.add('show'), 50);
    };

    window.onQuestionTypeChange = function() {
        const type = document.getElementById('question-type').value;
        const optsGroup = document.getElementById('question-options-group');
        if (type === 'select') {
            optsGroup.style.display = 'block';
        } else {
            optsGroup.style.display = 'none';
        }
    };

    window.saveQuestion = async function() {
        const id = document.getElementById('modal-question-id').value;
        const text = document.getElementById('question-text').value.trim();
        const type = document.getElementById('question-type').value;
        const optionsStr = document.getElementById('question-options').value.trim();
        const required = document.getElementById('question-required').checked;
        const active = document.getElementById('question-status').checked;

        if (!text) {
            showAdminToast('خطأ في المدخلات', 'يرجى إدخال نص السؤال.', 'error');
            return;
        }

        let options = [];
        if (type === 'select') {
            if (!optionsStr) {
                showAdminToast('خطأ في المدخلات', 'يرجى إدخال الخيارات المتاحة لأسئلة الاختيار المتعدد.', 'error');
                return;
            }
            options = optionsStr.split(/[،,٫]/).map(o => o.trim()).filter(o => o.length > 0);
            if (options.length < 2) {
                showAdminToast('خطأ في المدخلات', 'يرجى إدخال خيارين على الأقل.', 'error');
                return;
            }
        }

        const questions = await db.get('registration_questions') || [];
        const status = active ? 'active' : 'disabled';

        if (id) {
            // Edit mode
            const idx = questions.findIndex(q => String(q.id) === String(id));
            if (idx !== -1) {
                questions[idx] = {
                    id: questions[idx].id,
                    text,
                    type,
                    options,
                    required,
                    status
                };
            }
        } else {
            // Add mode
            questions.push({
                id: Date.now(),
                text,
                type,
                options,
                required,
                status
            });
        }

        await db.set('registration_questions', questions);
        showAdminToast('تم حفظ السؤال', 'تم حفظ التعديلات على أسئلة استمارة التسجيل بنجاح.', 'success');
        closeQuestionModal();
        await renderQuestionsTable();
    };

    window.deleteQuestion = async function(id) {
        if (confirm('هل أنت متأكد من رغبتك في حذف هذا السؤال نهائياً؟ قد يؤدي هذا لعدم ظهور إجاباته في التفاصيل.')) {
            const questions = await db.get('registration_questions') || [];
            const filtered = questions.filter(q => String(q.id) !== String(id));
            await db.set('registration_questions', filtered);
            showAdminToast('تم حذف السؤال', 'تم إزالة السؤال بنجاح.', 'success');
            await renderQuestionsTable();
        }
    };

    async function loadPopupSettings() {
        const popup = await db.get('registration_popup');
        if (popup) {
            if (document.getElementById('settings-popup-enabled')) {
                document.getElementById('settings-popup-enabled').checked = !!popup.enabled;
            }
            if (document.getElementById('settings-popup-title')) {
                document.getElementById('settings-popup-title').value = popup.title || '';
            }
            if (document.getElementById('settings-popup-content')) {
                document.getElementById('settings-popup-content').value = popup.content || '';
            }
        }
    }

    async function savePopupSettings() {
        const enabled = document.getElementById('settings-popup-enabled').checked;
        const title = document.getElementById('settings-popup-title').value.trim();
        const content = document.getElementById('settings-popup-content').value.trim();

        if (enabled && (!title || !content)) {
            showAdminToast('خطأ في البيانات', 'في حال تفعيل الإعلان المنبثق، يجب إدخال العنوان والمحتوى.', 'error');
            return;
        }

        const popup = { enabled, title, content };
        await db.set('registration_popup', popup);
        showAdminToast('تم حفظ الإعلان', 'تم تحديث إعدادات الإعلان المنبثق بنجاح.', 'success');
    }

    const savePopupBtn = document.getElementById('save-popup-settings-btn');
    if (savePopupBtn) {
        savePopupBtn.addEventListener('click', savePopupSettings);
    }

    // ================= Registration Policy & Acknowledgment Management =================
    let activePolicyRules = [];

    async function loadPolicySettings() {
        const policy = await db.get('registration_policy');
        const defaultRules = [
            "التزام الطالب التام بحضور الأنشطة الأسبوعية واللقاءات المقررة في المواعيد المحددة.",
            "المحافظة على السلوك القويم والآداب الإسلامية العامة، واحترام الزملاء والمشرفين القائمين على البرنامج.",
            "التعاون والمشاركة الفعالة في الأنشطة المهارية، الفكرية والرياضية الفردية والجماعية.",
            "سداد مبلغ الاشتراك الرمزي المخصص لكل مسار للمساهمة في تغطية تكاليف الأنشطة والمستلزمات.",
            "يحق لإدارة البرنامج اتخاذ الإجراءات التربوية المناسبة في حال تكرار الغياب بدون عذر مقبول أو الإخلال بالنظام.",
            "موافقة ولي الأمر على تصوير لقطات من مشاركات الطالب لاستخدامها في التقارير الدورية والفيديوهات التوثيقية للبرنامج."
        ];

        const title = policy ? (policy.title || "شروط وبنود التسجيل في برنامج رواد المستقبل:") : "شروط وبنود التسجيل في برنامج رواد المستقبل:";
        const agreeText = policy ? (policy.agreeText || "أقر بصفتي ولي أمر الطالب المذكور، بموافقتي على كافة الشروط والالتزامات الواردة أعلاه والالتزام بمتطلباتها. *") : "أقر بصفتي ولي أمر الطالب المذكور، بموافقتي على كافة الشروط والالتزامات الواردة أعلاه والالتزام بمتطلباتها. *";
        activePolicyRules = policy ? (policy.rules || defaultRules) : defaultRules;

        if (document.getElementById('settings-policy-title')) {
            document.getElementById('settings-policy-title').value = title;
        }
        if (document.getElementById('settings-policy-agree-text')) {
            document.getElementById('settings-policy-agree-text').value = agreeText;
        }

        renderPolicyRulesList();
    }

    function renderPolicyRulesList() {
        const listEl = document.getElementById('settings-policy-rules-list');
        if (!listEl) return;

        listEl.innerHTML = '';
        activePolicyRules.forEach((rule, idx) => {
            const div = document.createElement('div');
            div.style.display = 'flex';
            div.style.alignItems = 'center';
            div.style.gap = '10px';
            div.style.backgroundColor = 'var(--white)';
            div.style.padding = '8px 12px';
            div.style.borderRadius = '6px';
            div.style.border = '1px solid var(--border-color)';

            div.innerHTML = `
                <span style="font-weight: bold; color: var(--primary-color); min-width: 20px;">${idx + 1}.</span>
                <span style="flex: 1; font-size: 0.9rem; color: var(--text-dark);">${rule}</span>
                <button type="button" class="action-icon action-delete" title="حذف البند" onclick="deletePolicyRule(${idx})" style="border: none; background: transparent; cursor: pointer; color: var(--danger-color); width: auto; height: auto; display: inline-flex; align-items: center; justify-content: center;"><span class="material-symbols-outlined" style="font-size:1.15rem;">delete</span></button>
            `;
            listEl.appendChild(div);
        });
    }

    window.addPolicyRule = function() {
        const input = document.getElementById('settings-policy-new-rule');
        if (!input) return;
        
        const val = input.value.trim();
        if (!val) {
            showAdminToast('خطأ في المدخلات', 'يرجى كتابة نص البند أولاً.', 'error');
            return;
        }

        activePolicyRules.push(val);
        input.value = '';
        renderPolicyRulesList();
    };

    window.deletePolicyRule = function(idx) {
        activePolicyRules.splice(idx, 1);
        renderPolicyRulesList();
    };

    async function savePolicySettings() {
        const title = document.getElementById('settings-policy-title').value.trim();
        const agreeText = document.getElementById('settings-policy-agree-text').value.trim();

        if (!title || !agreeText) {
            showAdminToast('خطأ في البيانات', 'يجب إدخال عنوان الشروط ونص التعهد والموافقة.', 'error');
            return;
        }

        if (activePolicyRules.length === 0) {
            showAdminToast('شروط فارغة', 'يرجى إدراج بند شروط واحد على الأقل.', 'error');
            return;
        }

        const policy = {
            title: title,
            agreeText: agreeText,
            rules: activePolicyRules
        };

        await db.set('registration_policy', policy);
        showAdminToast('تم حفظ الإقرار', 'تم تحديث شروط وبنود الإقرار والتعهد بنجاح.', 'success');
        
        // Refresh
        await loadDashboardData();
    }

    const savePolicySettingsBtn = document.getElementById('save-policy-settings-btn');
    if (savePolicySettingsBtn) {
        savePolicySettingsBtn.addEventListener('click', savePolicySettings);
    }

    // ================= Program Capacity Limits Settings =================
    async function loadLimitsSettings() {
        const limits = await db.get('registration_limits') || { qimam: '', hamat: '' };
        if (document.getElementById('settings-qimam-limit')) {
            document.getElementById('settings-qimam-limit').value = limits.qimam !== undefined ? limits.qimam : '';
        }
        if (document.getElementById('settings-hamat-limit')) {
            document.getElementById('settings-hamat-limit').value = limits.hamat !== undefined ? limits.hamat : '';
        }
    }

    async function saveLimitsSettings() {
        const qimamInput = document.getElementById('settings-qimam-limit');
        const hamatInput = document.getElementById('settings-hamat-limit');
        if (!qimamInput || !hamatInput) return;

        const qimamVal = qimamInput.value.trim();
        const hamatVal = hamatInput.value.trim();

        const limits = {
            qimam: qimamVal !== '' ? parseInt(qimamVal) : '',
            hamat: hamatVal !== '' ? parseInt(hamatVal) : ''
        };

        if ((qimamVal !== '' && (isNaN(limits.qimam) || limits.qimam < 0)) ||
            (hamatVal !== '' && (isNaN(limits.hamat) || limits.hamat < 0))) {
            showAdminToast('خطأ في البيانات', 'يرجى إدخال أرقام صحيحة أكبر من أو تساوي الصفر.', 'error');
            return;
        }

        await db.set('registration_limits', limits);
        showAdminToast('تم حفظ حدود التسجيل', 'تم تحديث سعة البرامج بنجاح.', 'success');
        await loadDashboardData();
    }

    const saveLimitsSettingsBtn = document.getElementById('save-limits-settings-btn');
    if (saveLimitsSettingsBtn) {
        saveLimitsSettingsBtn.addEventListener('click', saveLimitsSettings);
    }

    window.loadLimitsSettings = loadLimitsSettings;


    window.openExportColumnsModal = async function() {
        const modal = document.getElementById('export-columns-modal');
        const listContainer = document.getElementById('export-columns-list');
        if (!modal || !listContainer) return;

        listContainer.innerHTML = '';

        standardColumns.forEach(col => {
            listContainer.innerHTML += `
                <label style="cursor: pointer; display: flex; align-items: center; gap: 8px;">
                    <input type="checkbox" class="export-col-checkbox" data-id="${col.id}" data-type="standard" checked style="width: 16px; height: 16px; accent-color: var(--primary-color);">
                    <span>${col.label}</span>
                </label>
            `;
        });

        const questions = await db.get('registration_questions') || [];
        const activeQuestions = questions.filter(q => q.status !== 'disabled');
        activeQuestions.forEach(q => {
            listContainer.innerHTML += `
                <label style="cursor: pointer; display: flex; align-items: center; gap: 8px;">
                    <input type="checkbox" class="export-col-checkbox" data-id="${q.id}" data-type="custom" checked style="width: 16px; height: 16px; accent-color: var(--primary-color);">
                    <span>السؤال: ${q.text}</span>
                </label>
            `;
        });

        const selectAllCheckbox = document.getElementById('export-select-all-cols');
        if (selectAllCheckbox) {
            selectAllCheckbox.checked = true;
            selectAllCheckbox.onclick = () => {
                const checkboxes = listContainer.querySelectorAll('.export-col-checkbox');
                checkboxes.forEach(cb => cb.checked = selectAllCheckbox.checked);
            };
        }

        modal.style.display = 'flex';
        setTimeout(() => modal.classList.add('show'), 50);
    };

    const btnConfirmExport = document.getElementById('btn-confirm-export');
    if (btnConfirmExport) {
        btnConfirmExport.onclick = async () => {
            const checkboxes = document.querySelectorAll('.export-col-checkbox:checked');
            if (checkboxes.length === 0) {
                showAdminToast('تحديد الأعمدة', 'يرجى اختيار عمود واحد على الأقل للتصدير.', 'error');
                return;
            }

            const selectedCols = Array.from(checkboxes).map(cb => ({
                id: cb.getAttribute('data-id'),
                type: cb.getAttribute('data-type')
            }));

            await performExcelExport(selectedCols);
            
            const modal = document.getElementById('export-columns-modal');
            if (modal) {
                modal.classList.remove('show');
                setTimeout(() => modal.style.display = 'none', 300);
            }
        };
    }

    async function performExcelExport(selectedCols) {
        const registrations = [...registrationsData];
        const attendanceLogs = await db.get('attendance_logs') || [];
        const questions = await db.get('registration_questions') || [];

        const exportData = registrations.map((student, idx) => {
            const row = {};
            
            selectedCols.forEach(col => {
                if (col.type === 'standard') {
                    const matchedCol = standardColumns.find(sc => sc.id === col.id);
                    const colLabel = matchedCol ? matchedCol.label : col.id;
                    
                    let val = '';
                    if (col.id === 'date') {
                        val = new Date(student.date).toLocaleDateString('ar-SA');
                    } else if (col.id === 'isPaid') {
                        val = student.isPaid ? 'تم الدفع' : 'غير مدفوع';
                    } else if (col.id === 'attendanceDays') {
                        val = attendanceLogs.filter(l => String(l.studentId) === String(student.id) && l.status === 'present').length;
                    } else {
                        val = student[col.id] !== undefined ? student[col.id] : '';
                    }
                    row[colLabel] = val;
                } else if (col.type === 'custom') {
                    const q = questions.find(item => String(item.id) === String(col.id));
                    const colLabel = q ? `سؤال: ${q.text}` : `سؤال ${col.id}`;
                    const val = (student.answers && student.answers[col.id] !== undefined) ? student.answers[col.id] : '';
                    row[colLabel] = val;
                }
            });

            return row;
        });

        const worksheet = XLSX.utils.json_to_sheet(exportData);
        if (!worksheet['!views']) worksheet['!views'] = [];
        worksheet['!views'].push({ RTL: true });

        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "الطلاب المسجلين");
        XLSX.writeFile(workbook, `Future_Rowad_Registrations_${new Date().toISOString().split('T')[0]}.xlsx`);

        showAdminToast('تم التصدير بنجاح', 'تم تحميل ملف Excel بنجاح.', 'success');
    }

    // ================= Announcements Management =================
    async function publishAnnouncement() {
        const titleEl = document.getElementById('announcement-title');
        const contentEl = document.getElementById('announcement-content');
        const targetEl = document.getElementById('announcement-target');
        const startDateEl = document.getElementById('announcement-start-date');
        const endDateEl = document.getElementById('announcement-end-date');
        
        if (!titleEl || !contentEl || !targetEl) return;
        
        const title = titleEl.value.trim();
        const content = contentEl.value.trim();
        const target = targetEl.value;
        const startDate = startDateEl ? startDateEl.value : '';
        const endDate = endDateEl ? endDateEl.value : '';
        
        if (!title || !content) {
            showAdminToast('تنبيه', 'يرجى ملء جميع الحقول المطلوبة.', 'error');
            return;
        }
        
        const id = 'ann_' + Date.now();
        const timestamp = new Date().toISOString();
        
        const newAnnouncement = {
            id,
            title,
            content,
            target,
            startDate,
            endDate,
            date: timestamp
        };
        
        try {
            const announcements = await db.get('announcements') || [];
            announcements.push(newAnnouncement);
            await db.set('announcements', announcements);
            
            titleEl.value = '';
            contentEl.value = '';
            targetEl.value = 'all';
            if (startDateEl) startDateEl.value = '';
            if (endDateEl) endDateEl.value = '';
            
            showAdminToast('تم النشر', 'تم نشر الإعلان بنجاح في جميع الشاشات المتصلة.', 'success');
        } catch (error) {
            console.error('Error publishing announcement:', error);
            showAdminToast('خطأ', 'فشل نشر الإعلان. يرجى المحاولة مرة أخرى.', 'error');
        }
    }

    async function deleteAnnouncement(id) {
        try {
            const announcements = await db.get('announcements') || [];
            const filtered = announcements.filter(a => a.id !== id);
            await db.set('announcements', filtered);
            showAdminToast('تم الحذف', 'تم حذف الإعلان بنجاح.', 'success');
        } catch (error) {
            console.error('Error deleting announcement:', error);
            showAdminToast('خطأ', 'فشل حذف الإعلان.', 'error');
        }
    }

    function renderAdminAnnouncements(data) {
        const tbody = document.getElementById('admin-announcements-tbody');
        if (!tbody) return;
        
        const list = Array.isArray(data) ? data : (data ? Object.values(data) : []);
        
        if (list.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="p-4 text-center text-on-surface-variant">لا توجد إعلانات نشطة حالياً</td>
                </tr>
            `;
            return;
        }
        
        list.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        tbody.innerHTML = list.map(ann => {
            const dateStr = new Date(ann.date).toLocaleString('ar-SA', {
                year: 'numeric', month: 'short', day: 'numeric',
                hour: '2-digit', minute: '2-digit'
            });
            
            let targetText = 'الجميع';
            if (ann.target === 'organizers') targetText = 'المنظمون فقط';
            if (ann.target === 'participants') targetText = 'المشاركون فقط';
            
            let durationText = '<span class="text-[#bfc9c3]/70 font-normal">مفتوح</span>';
            if (ann.startDate || ann.endDate) {
                const start = ann.startDate ? new Date(ann.startDate).toLocaleDateString('ar-SA') : 'مفتوح';
                const end = ann.endDate ? new Date(ann.endDate).toLocaleDateString('ar-SA') : 'مفتوح';
                durationText = `من ${start} إلى ${end}`;
            }
            
            return `
                <tr class="hover:bg-surface-container-low transition-colors duration-150">
                    <td class="p-4 whitespace-nowrap font-bold text-primary">${dateStr}</td>
                    <td class="p-4 max-w-xs truncate" title="${ann.title}">${ann.title}</td>
                    <td class="p-4 whitespace-nowrap font-semibold text-primary/80">${durationText}</td>
                    <td class="p-4 whitespace-nowrap">${targetText}</td>
                    <td class="p-4 text-center whitespace-nowrap">
                        <button class="bg-rose-50 hover:bg-rose-100 text-[#dc2626] font-bold py-1.5 px-4 rounded-xl transition-all duration-150 text-[11px] inline-flex items-center gap-1" onclick="deleteAnnouncement('${ann.id}')">
                            حذف <span class="material-symbols-outlined" style="font-size:1rem;">delete</span>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    window.publishAnnouncement = publishAnnouncement;
    window.deleteAnnouncement = deleteAnnouncement;
    window.renderAdminAnnouncements = renderAdminAnnouncements;

    window.renderQuestionsTable = renderQuestionsTable;
    window.loadPopupSettings = loadPopupSettings;

    // --- Google Sheets Sync Logic ---
    function parseCSV(text) {
        const result = [];
        let row = [];
        let entry = '';
        let inQuotes = false;
        
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            const nextChar = text[i + 1];
            
            if (char === '"') {
                if (inQuotes && nextChar === '"') {
                    entry += '"';
                    i++; // Skip next quote
                } else {
                    inQuotes = !inQuotes;
                }
            } else if (char === ',' && !inQuotes) {
                row.push(entry.trim());
                entry = '';
            } else if ((char === '\n' || char === '\r') && !inQuotes) {
                if (char === '\r' && nextChar === '\n') {
                    i++;
                }
                row.push(entry.trim());
                if (row.some(cell => cell !== '')) {
                    result.push(row);
                }
                row = [];
                entry = '';
            } else {
                entry += char;
            }
        }
        if (entry || row.length > 0) {
            row.push(entry.trim());
            if (row.some(cell => cell !== '')) {
                result.push(row);
            }
        }
        return result;
    }

    window.syncWithGoogleSheets = async function(options = {}) {
        const silent = options.silent === true;
        const sheetsUrl = window.GOOGLE_SHEETS_CSV_URL || 'https://docs.google.com/spreadsheets/d/1In7HgA9Mw-aV0g36o_Hwk8UtriLjEBYpbVlIDI6jhXI/export?format=csv';
        
        if (window.isSyncingSheets) return null;
        window.isSyncingSheets = true;
        
        if (!silent) {
            showMsg('جاري المزامنة', 'جاري جلب البيانات من جدول Excel...', 'info');
        }
        
        try {
            // إضافة معامل لمنع التخزين المؤقت (Cache-busting) لضمان جلب البيانات اللحظية ومباشرة من إكسل
            const cacheBustUrl = sheetsUrl + (sheetsUrl.includes('?') ? '&' : '?') + 't=' + Date.now();
            const response = await fetch(cacheBustUrl);
            if (!response.ok) throw new Error('Failed to fetch spreadsheet');
            const csvText = await response.text();
            
            const rows = parseCSV(csvText);
            if (rows.length < 2) {
                if (!silent) {
                    showMsg('تنبيه', 'لم يتم العثور على بيانات في جدول إكسل.', 'warning');
                }
                window.isSyncingSheets = false;
                return null;
            }
            
            const registrations = await db.get('registrations') || [];
            
            function normalizeName(name) {
                if (!name) return '';
                return name.trim()
                           .toLowerCase()
                           .replace(/\s+/g, ' ')
                           .replace(/[أإآا]/g, 'ا')
                           .replace(/[ةه]/g, 'ه');
            }
            
            const existingNames = new Set(registrations.map(r => normalizeName(r.name)));
            
            let newStudentsCount = 0;
            let indexOffset = 0;
            const parsedStudents = [];
            
            for (let i = 1; i < rows.length; i++) {
                const row = rows[i];
                if (!row || row.length < 2) continue;
                
                const name = row[1] ? row[1].trim() : '';
                if (name.length < 3) continue; // Skip headers/empty rows
                
                const normName = normalizeName(name);
                if (existingNames.has(normName)) continue;
                
                const rawStage = row[2] || '';
                let stage = 'ابتدائي';
                if (rawStage.includes('متوسط')) {
                    stage = 'متوسط';
                } else if (rawStage.includes('ثانوي')) {
                    stage = 'ثانوي';
                }
                
                const rawDivision = row[9] || '';
                let division = 'قمم';
                if (rawDivision.includes('قمم')) {
                    division = 'قمم';
                } else if (rawDivision.includes('هامات')) {
                    division = 'هامات';
                } else {
                    division = (stage === 'ابتدائي') ? 'قمم' : 'هامات';
                }
                
                const hasHealth = row[5] || '';
                const healthDetail = row[6] || '';
                let healthIssues = 'لا يوجد';
                if (hasHealth.includes('نعم')) {
                    healthIssues = healthDetail ? `نعم - ${healthDetail}` : 'نعم';
                }
                
                let dateISO = new Date().toISOString();
                const rawDate = row[0] || '';
                if (rawDate) {
                    try {
                        let cleanedDate = rawDate.replace('م', 'PM').replace('ص', 'AM').replace(/\//g, '-');
                        const d = new Date(cleanedDate);
                        if (!isNaN(d.getTime())) {
                            dateISO = d.toISOString();
                        }
                    } catch (e) {}
                }
                
                parsedStudents.push({
                    name,
                    age: parseInt(row[3]) || 0,
                    stage,
                    residence: row[4] || '',
                    studentPhone: row[7] || '',
                    parentPhone: row[8] || '',
                    healthIssues,
                    division,
                    dateISO
                });
            }
            
            if (parsedStudents.length === 0) {
                if (!silent) {
                    showMsg('اكتملت المزامنة', 'لم يتم العثور على طلاب جدد لإضافتهم. قاعدة البيانات محدثة بالفعل.', 'success');
                }
                window.isSyncingSheets = false;
                return registrations;
            }
            
            for (const student of parsedStudents) {
                const prefix = (student.division === 'قمم') ? '00' : '01';
                let activationCode;
                let codeExists = true;
                let attempts = 0;
                while (codeExists) {
                    let randPart;
                    if (attempts < 90) {
                        randPart = String(Math.floor(Math.random() * 100)).padStart(2, '0');
                    } else {
                        randPart = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
                    }
                    activationCode = prefix + randPart;
                    codeExists = registrations.some(r => r.activationCode === activationCode);
                    attempts++;
                }
                
                const newStudent = {
                    id: Date.now() + indexOffset,
                    name: student.name,
                    age: student.age,
                    stage: student.stage,
                    residence: student.residence,
                    studentPhone: student.studentPhone,
                    parentPhone: student.parentPhone,
                    healthIssues: student.healthIssues,
                    division: student.division,
                    activationCode: activationCode,
                    stars: 0,
                    spins: 0,
                    paidAmount: 0,
                    isPaid: false,
                    isConfirmed: false, // Default to pending
                    date: student.dateISO,
                    notes: ''
                };
                
                registrations.push(newStudent);
                existingNames.add(normalizeName(newStudent.name));
                newStudentsCount++;
                indexOffset++;
            }
            
            await db.set('registrations', registrations);
            
            // Sync local cache
            registrationsData = registrations;
            
            if (typeof renderRegistrationsTable === 'function') {
                await renderRegistrationsTable();
            }
            if (typeof updateStats === 'function') {
                updateStats();
            }
            
            const successMsg = `تم استيراد (${newStudentsCount}) طلاب جدد من جدول البيانات بنجاح.`;
            showMsg('تمت المزامنة بنجاح 🎉', successMsg, 'success');
            
            return registrations;
            
        } catch (error) {
            console.error('Error syncing sheet:', error);
            if (!silent) {
                showMsg('خطأ في المزامنة', 'فشل جلب أو معالجة البيانات من Excel. يرجى التحقق من اتصال الإنترنت.', 'error');
            }
            return null;
        } finally {
            window.isSyncingSheets = false;
        }
        
        function showMsg(title, desc, type) {
            if (typeof showAdminToast === 'function') {
                showAdminToast(title, desc, type);
            } else if (typeof showAlert === 'function') {
                showAlert(title, desc, type);
            } else {
                alert(`${title}: ${desc}`);
            }
        }
    };

    window.syncSheetsFromAdmin = async function() {
        const btn = document.getElementById('admin-sync-sheets-btn');
        let originalHtml = '';
        if (btn) {
            originalHtml = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = `<span class="material-symbols-outlined text-sm animate-spin">sync</span> <span>جاري المزامنة...</span>`;
        }
        try {
            await window.syncWithGoogleSheets({ silent: false });
        } catch (e) {
            console.error(e);
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = originalHtml;
            }
        }
    };

    // 12. Load dashboard data initially on load
    if (isDashboard) {
        loadDashboardData();
        // Background silent sync with Google Sheets on load after 3 seconds
        setTimeout(() => {
            if (typeof window.syncWithGoogleSheets === 'function') {
                window.syncWithGoogleSheets({ silent: true });
            }
        }, 3000);
    }
    initThemeToggle();
});

// Admin Toast Alerts
function showAdminToast(title, message, type = 'success') {
    const existing = document.querySelector('.alert-popup');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `alert-popup ${type}`;
    
    let icon = '<span class="material-symbols-outlined" style="font-size:1.2rem;font-variation-settings:\' FILL\' 1;">check_circle</span>';
    if (type === 'error') icon = '<span class="material-symbols-outlined" style="font-size:1.2rem;">error</span>';
    if (type === 'warning') icon = '<span class="material-symbols-outlined" style="font-size:1.2rem;">warning</span>';

    toast.innerHTML = `
        <div class="alert-icon" style="display: flex; align-items: center; justify-content: center; font-size: 1.1rem;">${icon}</div>
        <div class="alert-content">
            <div class="alert-msg-title">${title}</div>
            <div class="alert-msg-desc">${message}</div>
        </div>
    `;

    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 50);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 500);
    }, 3500);
}

function initThemeToggle() {
    const savedTheme = localStorage.getItem('theme');
    
    // Determine initial theme (default to light mode)
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        document.documentElement.classList.add('dark');
    } else {
        document.body.classList.remove('dark-theme');
        document.documentElement.classList.remove('dark');
    }

    // Create the floating theme toggle button
    const toggleBtn = document.createElement('div');
    toggleBtn.className = 'theme-toggle-btn';
    toggleBtn.setAttribute('title', 'تبديل المظهر (فاتح / داكن)');
    toggleBtn.setAttribute('id', 'global-theme-toggle');
    
    // Set initial icon
    updateThemeToggleIcon(toggleBtn);
    
    toggleBtn.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-theme');
        document.documentElement.classList.toggle('dark', isDark);
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateThemeToggleIcon(toggleBtn);
    });

    document.body.appendChild(toggleBtn);
}

function updateThemeToggleIcon(btn) {
    const isDark = document.body.classList.contains('dark-theme');
    btn.innerHTML = isDark 
        ? '<span class="material-symbols-outlined icon-filled icon-orange" style="font-size:1.4rem;">light_mode</span>' 
        : '<span class="material-symbols-outlined icon-filled icon-blue" style="font-size:1.4rem;">dark_mode</span>';
}
