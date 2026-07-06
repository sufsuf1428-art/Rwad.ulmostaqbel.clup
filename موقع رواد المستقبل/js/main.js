// Main JavaScript for Rowad Al-Mustaqbal Website
document.addEventListener('DOMContentLoaded', async () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Change icon if using material symbols font icon, otherwise plain text character toggle
            const iconSpan = menuToggle.querySelector('.material-symbols-outlined');
            if (iconSpan) {
                if (navMenu.classList.contains('active')) {
                    iconSpan.textContent = 'close';
                } else {
                    iconSpan.textContent = 'menu';
                }
            } else {
                if (navMenu.classList.contains('active')) {
                    menuToggle.innerHTML = '✕';
                } else {
                    menuToggle.innerHTML = '☰';
                }
            }
        });
    }

    // Close menu when clicking links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '☰';
            }
        });
    });

    // 2. Initialize IndexedDB default settings
    let isRegistrationOpen = await db.get('registrationOpen');
    if (isRegistrationOpen === undefined || isRegistrationOpen === null) {
        await db.set('registrationOpen', true); // Default open
        isRegistrationOpen = true;
    }
    
    // Seed mock data for demo if localStorage is empty or contains the old 3-student set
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

    // Initialize registrations array if not set (seed default data for demo if empty)
    let parsedRegs = await db.get('registrations');
    if (!parsedRegs) {
        const confirmedSeeds = seedRegistrations.map(r => ({ ...r, isConfirmed: true }));
        await db.set('registrations', confirmedSeeds);
        parsedRegs = confirmedSeeds;
    } else {
        // Ensure all existing/seeded students have isConfirmed: true if not set
        let updated = false;
        parsedRegs = parsedRegs.map(r => {
            if (r.isConfirmed === undefined) {
                r.isConfirmed = true; // Auto-confirm existing demo data
                updated = true;
            }
            return r;
        });
        if (updated) {
            await db.set('registrations', parsedRegs);
        }
    }
    // 3. Dynamic Registration Status on Home Page
    const statusContainer = document.getElementById('registration-status-container');
    const heroRegBtn = document.getElementById('hero-reg-btn');

    if (statusContainer) {
        if (isRegistrationOpen) {
            statusContainer.innerHTML = `
                <div class="status-card">
                    <div class="status-info">
                        <div class="status-title">التسجيل في برنامج رواد المستقبل</div>
                        <div class="status-desc">المقاعد محدودة، بادر بالتسجيل الآن لضمان مقعد لطفلك في برامجنا التربوية المتميزة.</div>
                    </div>
                    <div class="status-badge open">التسجيل متاح الآن</div>
                </div>
            `;
        } else {
            statusContainer.innerHTML = `
                <div class="status-card" style="border-right-color: var(--danger-color)">
                    <div class="status-info">
                        <div class="status-title">التسجيل في برنامج رواد المستقبل</div>
                        <div class="status-desc">نأسف، تم إغلاق التسجيل حالياً لاكتمال العدد. انتظرونا في الفصل القادم أو تابعوا لوحة التحكم لمتابعة التحديثات.</div>
                    </div>
                    <div class="status-badge closed">التسجيل مغلق حالياً</div>
                </div>
            `;
            if (heroRegBtn) {
                heroRegBtn.textContent = 'التسجيل مغلق حالياً';
                heroRegBtn.style.opacity = '0.7';
                heroRegBtn.style.cursor = 'not-allowed';
                heroRegBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    showAlert('التسجيل مغلق حالياً!', 'نعتذر منكم، لقد اكتملت المقاعد المتاحة لهذه الفترة.', 'error');
                });
            }
        }
    }

    // If registration is closed, check if user is on the registration page and redirect/notify them
    if (window.location.pathname.includes('register.html')) {
        const regForm = document.getElementById('registration-form');
        if (!isRegistrationOpen) {
            showAlert('التسجيل مغلق!', 'نعتذر منكم، التسجيل غير متاح حالياً. سيتم تحويلك إلى الصفحة الرئيسية.', 'error');
            if (regForm) {
                // Disable all form inputs
                const inputs = regForm.querySelectorAll('input, select, textarea, button');
                inputs.forEach(input => input.disabled = true);
                regForm.innerHTML = `
                    <div style="text-align: center; padding: 40px 20px;">
                        <h2 style="color: var(--danger-color); margin-bottom: 20px;">التسجيل مغلق حالياً!</h2>
                        <p style="color: var(--text-muted); margin-bottom: 30px;">نظراً لاكتمال الطاقة الاستيعابية للبرامج، تم إغلاق باب التسجيل لهذه الفترة. نرجو منكم متابعتنا عبر قنواتنا ليصلكم جديد دوراتنا.</p>
                        <a href="index.html" class="btn btn-primary">العودة للرئيسية</a>
                    </div>
                `;
            }
        }
    }

    // 4. Registration Page Logic & Validation (Multi-step Wizard)
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm && isRegistrationOpen) {
        // Toggle selected styling on radio card divisions
        const divisionRadios = document.querySelectorAll('input[name="division"]');
        const radioCards = document.querySelectorAll('.radio-card');
        
        let isQimamFull = false;
        let isHamatFull = false;

        async function checkCapacityLimits() {
            const registrations = await db.get('registrations') || [];
            const limits = await db.get('registration_limits') || { qimam: '', hamat: '' };

            const qimamCount = registrations.filter(r => r.division === 'قمم').length;
            const hamatCount = registrations.filter(r => r.division === 'هامات').length;

            isQimamFull = limits.qimam !== '' && limits.qimam !== undefined && qimamCount >= parseInt(limits.qimam);
            isHamatFull = limits.hamat !== '' && limits.hamat !== undefined && hamatCount >= parseInt(limits.hamat);

            if (isQimamFull) {
                const qimamRadio = document.getElementById('div-qimam');
                if (qimamRadio) {
                    qimamRadio.disabled = true;
                    qimamRadio.checked = false;
                    const card = qimamRadio.closest('.radio-card');
                    if (card) {
                        card.style.opacity = '0.6';
                        card.style.pointerEvents = 'none';
                        card.classList.remove('selected');
                        if (!card.querySelector('.capacity-alert')) {
                            const alertDiv = document.createElement('div');
                            alertDiv.className = 'capacity-alert';
                            alertDiv.style.color = 'var(--danger-color)';
                            alertDiv.style.fontWeight = 'bold';
                            alertDiv.style.fontSize = '0.9rem';
                            alertDiv.style.marginTop = '8px';
                            alertDiv.innerHTML = '<span class="material-symbols-outlined align-middle icon-red icon-filled" style="font-size:1.1rem;margin-left:4px;">warning</span> اكتمل عدد المسجلين نراكم في برامج قادمة';
                            card.querySelector('.radio-card-content').appendChild(alertDiv);
                        }
                    }
                }
            }

            if (isHamatFull) {
                const hamatRadio = document.getElementById('div-hamat');
                if (hamatRadio) {
                    hamatRadio.disabled = true;
                    hamatRadio.checked = false;
                    const card = hamatRadio.closest('.radio-card');
                    if (card) {
                        card.style.opacity = '0.6';
                        card.style.pointerEvents = 'none';
                        card.classList.remove('selected');
                        if (!card.querySelector('.capacity-alert')) {
                            const alertDiv = document.createElement('div');
                            alertDiv.className = 'capacity-alert';
                            alertDiv.style.color = 'var(--danger-color)';
                            alertDiv.style.fontWeight = 'bold';
                            alertDiv.style.fontSize = '0.9rem';
                            alertDiv.style.marginTop = '8px';
                            alertDiv.innerHTML = '<span class="material-symbols-outlined align-middle icon-red icon-filled" style="font-size:1.1rem;margin-left:4px;">warning</span> اكتمل عدد المسجلين نراكم في برامج قادمة';
                            card.querySelector('.radio-card-content').appendChild(alertDiv);
                        }
                    }
                }
            }

            if (isQimamFull && isHamatFull) {
                const radioOptions = document.querySelector('.radio-options');
                if (radioOptions && !document.getElementById('all-full-alert')) {
                    const alertDiv = document.createElement('div');
                    alertDiv.id = 'all-full-alert';
                    alertDiv.style.backgroundColor = 'rgba(220, 53, 69, 0.1)';
                    alertDiv.style.color = 'var(--danger-color)';
                    alertDiv.style.border = '1px solid var(--danger-color)';
                    alertDiv.style.padding = '15px';
                    alertDiv.style.borderRadius = '8px';
                    alertDiv.style.textAlign = 'center';
                    alertDiv.style.fontWeight = 'bold';
                    alertDiv.style.marginTop = '20px';
                    alertDiv.style.gridColumn = 'span 2';
                    alertDiv.innerHTML = '<span class="material-symbols-outlined align-middle icon-red icon-filled" style="font-size:1.1rem;margin-left:4px;">warning</span> نعتذر منكم، تم اكتمال عدد المسجلين في جميع البرامج. نراكم في برامج قادمة.';
                    radioOptions.parentNode.insertBefore(alertDiv, radioOptions.nextSibling);
                }
                
                const nextBtn = document.getElementById('btn-next-3');
                const submitBtn = document.getElementById('btn-submit-direct');
                if (nextBtn) nextBtn.style.display = 'none';
                if (submitBtn) submitBtn.style.display = 'none';
            } else {
                if (isQimamFull) {
                    const hamatRadio = document.getElementById('div-hamat');
                    if (hamatRadio && !isHamatFull) {
                        hamatRadio.checked = true;
                        hamatRadio.closest('.radio-card').classList.add('selected');
                    }
                } else if (isHamatFull) {
                    const qimamRadio = document.getElementById('div-qimam');
                    if (qimamRadio && !isQimamFull) {
                        qimamRadio.checked = true;
                        qimamRadio.closest('.radio-card').classList.add('selected');
                    }
                }
            }
        }

        // Pre-select division based on URL parameter
        const urlParams = new URLSearchParams(window.location.search);
        const queryDiv = urlParams.get('division');
        if (queryDiv === 'qimam') {
            document.getElementById('div-qimam').checked = true;
        } else if (queryDiv === 'hamat') {
            document.getElementById('div-hamat').checked = true;
        }

        divisionRadios.forEach(radio => {
            radio.addEventListener('change', () => {
                radioCards.forEach(card => card.classList.remove('selected'));
                if (radio.checked) {
                    radio.closest('.radio-card').classList.add('selected');
                }
            });
        });

        // Set initial state for active radio card
        divisionRadios.forEach(radio => {
            if (radio.checked) {
                radio.closest('.radio-card').classList.add('selected');
            }
        });

        // Auto-select division based on school stage or age helper
        const stageSelect = document.getElementById('stage');
        const ageInput = document.getElementById('age');

        function suggestDivision() {
            const stage = stageSelect.value;
            const age = parseInt(ageInput.value);
            
            if (stage === 'ابتدائي' || (age >= 7 && age <= 11)) {
                if (!isQimamFull) {
                    document.getElementById('div-qimam').checked = true;
                    radioCards.forEach(card => card.classList.remove('selected'));
                    document.getElementById('div-qimam').closest('.radio-card').classList.add('selected');
                } else if (!isHamatFull) {
                    document.getElementById('div-hamat').checked = true;
                    radioCards.forEach(card => card.classList.remove('selected'));
                    document.getElementById('div-hamat').closest('.radio-card').classList.add('selected');
                }
            } else if (stage === 'متوسط' || stage === 'ثانوي' || (age >= 12 && age <= 18)) {
                if (!isHamatFull) {
                    document.getElementById('div-hamat').checked = true;
                    radioCards.forEach(card => card.classList.remove('selected'));
                    document.getElementById('div-hamat').closest('.radio-card').classList.add('selected');
                } else if (!isQimamFull) {
                    document.getElementById('div-qimam').checked = true;
                    radioCards.forEach(card => card.classList.remove('selected'));
                    document.getElementById('div-qimam').closest('.radio-card').classList.add('selected');
                }
            }
        }

        if (stageSelect) stageSelect.addEventListener('change', suggestDivision);
        if (ageInput) ageInput.addEventListener('input', suggestDivision);

        // Load custom questions and announcements
        let activeQuestions = [];
        let hasCustomQuestions = false;

        async function initRegistrationSettings() {
            await checkCapacityLimits();
            // Check and show popup announcement
            const popupSettings = await db.get('registration_popup');
            if (popupSettings && popupSettings.enabled && popupSettings.title && popupSettings.content) {
                const modal = document.getElementById('announcement-popup-modal');
                const titleEl = document.getElementById('announcement-title');
                const contentEl = document.getElementById('announcement-content');
                if (modal && titleEl && contentEl) {
                    titleEl.textContent = popupSettings.title;
                    contentEl.textContent = popupSettings.content;
                    modal.style.display = 'flex';
                }
            }

            // Load and render registration policy (acknowledgment)
            const policySettings = await db.get('registration_policy');
            const defaultRules = [
                "التزام الطالب التام بحضور الأنشطة الأسبوعية واللقاءات المقررة في المواعيد المحددة.",
                "المحافظة على السلوك القويم والآداب الإسلامية العامة، واحترام الزملاء والمشرفين القائمين على البرنامج.",
                "التعاون والمشاركة الفعالة في الأنشطة المهارية، الفكرية والرياضية الفردية والجماعية.",
                "سداد مبلغ الاشتراك الرمزي المخصص لكل مسار للمساهمة في تغطية تكاليف الأنشطة والمستلزمات.",
                "يحق لإدارة البرنامج اتخاذ الإجراءات التربوية المناسبة في حال تكرار الغياب بدون عذر مقبول أو الإخلال بالنظام.",
                "موافقة ولي الأمر على تصوير لقطات من مشاركات الطالب لاستخدامها في التقارير الدورية والفيديوهات التوثيقية للبرنامج."
            ];

            const policyTitle = policySettings ? (policySettings.title || "شروط وبنود التسجيل في برنامج رواد المستقبل:") : "شروط وبنود التسجيل في برنامج رواد المستقبل:";
            const policyAgreeText = policySettings ? (policySettings.agreeText || "أقر بصفتي ولي أمر الطالب المذكور، بموافقتي على كافة الشروط والالتزامات الواردة أعلاه والالتزام بمتطلباتها. *") : "أقر بصفتي ولي أمر الطالب المذكور، بموافقتي على كافة الشروط والالتزامات الواردة أعلاه والالتزام بمتطلباتها. *";
            const policyRules = policySettings ? (policySettings.rules || defaultRules) : defaultRules;

            const policyTitleEl = document.getElementById('policy-title');
            const policyAgreeTextEl = document.getElementById('policy-agree-text');
            const policyListEl = document.getElementById('policy-list');

            if (policyTitleEl) policyTitleEl.textContent = policyTitle;
            if (policyAgreeTextEl) policyAgreeTextEl.textContent = policyAgreeText;
            if (policyListEl) {
                policyListEl.innerHTML = '';
                policyRules.forEach(rule => {
                    const li = document.createElement('li');
                    li.textContent = rule;
                    policyListEl.appendChild(li);
                });
            }

            // Load and render custom questions
            const questions = await db.get('registration_questions') || [];
            activeQuestions = questions.filter(q => q.status !== 'disabled');
            hasCustomQuestions = activeQuestions.length > 0;

            const line3 = document.getElementById('line-step-3');
            const progress4 = document.getElementById('progress-step-4');
            const next3 = document.getElementById('btn-next-3');
            const submitDirect = document.getElementById('btn-submit-direct');

            if (!hasCustomQuestions) {
                if (line3) line3.style.display = 'none';
                if (progress4) progress4.style.display = 'none';
                if (next3) next3.style.display = 'none';
                if (submitDirect) submitDirect.style.display = 'inline-block';
            } else {
                if (line3) line3.style.display = 'block';
                if (progress4) progress4.style.display = 'flex';
                if (next3) next3.style.display = 'inline-block';
                if (submitDirect) submitDirect.style.display = 'none';

                // Render questions html
                const placeholder = document.getElementById('custom-questions-placeholder');
                if (placeholder) {
                    placeholder.innerHTML = '';
                    activeQuestions.forEach(q => {
                        const requiredStar = q.required ? ' <span style="color: var(--danger-color)">*</span>' : '';
                        let inputHtml = '';
                        if (q.type === 'text') {
                            inputHtml = `<input type="text" id="custom-q-${q.id}" class="form-control" placeholder="اكتب إجابتك هنا" ${q.required ? 'required' : ''}>`;
                        } else if (q.type === 'select') {
                            let optionsHtml = '<option value="" disabled selected>اختر الإجابة المناسبة</option>';
                            const opts = q.options || [];
                            opts.forEach(opt => {
                                optionsHtml += `<option value="${opt}">${opt}</option>`;
                            });
                            inputHtml = `<select id="custom-q-${q.id}" class="form-control" ${q.required ? 'required' : ''}>${optionsHtml}</select>`;
                        }
                        
                        placeholder.innerHTML += `
                            <div class="form-group">
                                <label class="form-label" for="custom-q-${q.id}">${q.text}${requiredStar}</label>
                                ${inputHtml}
                            </div>
                        `;
                    });
                }
            }
        }

        initRegistrationSettings();

        // Step progress navigation
        const ackCheck = document.getElementById('acknowledgment-check');
        const btnNext1 = document.getElementById('btn-next-1');
        if (ackCheck && btnNext1) {
            // Enable/disable next button based on acknowledgment checkbox
            ackCheck.addEventListener('change', () => {
                btnNext1.disabled = !ackCheck.checked;
            });
            // Handle next button click for step 1
            btnNext1.addEventListener('click', () => {
                if (ackCheck.checked) {
                    goToStep(2);
                } else {
                    showAlert('يرجى الإقرار', 'يجب عليك الموافقة على الشروط والأحكام للمتابعة.', 'error');
                }
            });
        }

        let currentStep = 1;
        
        function goToStep(stepNum) {
            // Hide all step containers
            document.querySelectorAll('.step-container').forEach(c => {
                c.classList.remove('active');
                c.classList.add('hidden');
            });
            // Show target step
            const target = document.getElementById(`step-${stepNum}`);
            if (target) {
                target.classList.add('active');
                target.classList.remove('hidden');
            }
            
            // Update progress bar
            document.querySelectorAll('.step-progress-item').forEach((item, idx) => {
                const itemNum = idx + 1;
                item.classList.remove('active', 'completed');
                if (itemNum === stepNum) {
                    item.classList.add('active');
                } else if (itemNum < stepNum) {
                    item.classList.add('completed');
                }
            });
            
            document.querySelectorAll('.step-progress-line').forEach((line, idx) => {
                const lineNum = idx + 1;
                line.classList.remove('active', 'completed');
                if (lineNum === stepNum - 1) {
                    line.classList.add('active');
                } else if (lineNum < stepNum - 1) {
                    line.classList.add('completed');
                }
            });
            
            currentStep = stepNum;
            window.scrollTo({ top: 150, behavior: 'smooth' });
        }

        // Navigation button listeners

        const btnPrev2_el = document.getElementById('btn-prev-2');
        if (btnPrev2_el) btnPrev2_el.onclick = () => goToStep(1);
        
        const btnNext2_el = document.getElementById('btn-next-2');
        if (btnNext2_el) {
            btnNext2_el.onclick = () => {
                // Validate step 2 fields
                const fullName = document.getElementById('full-name').value.trim();
                const age = parseInt(document.getElementById('age').value);
                const stage = document.getElementById('stage').value;
                const residence = document.getElementById('residence').value.trim();
                const parentPhone = document.getElementById('parent-phone').value.trim();
                const studentPhone = document.getElementById('student-phone').value.trim();

                if (fullName.split(/\s+/).length < 3) {
                    showAlert('خطأ في الاسم', 'يرجى إدخال الاسم الثلاثي أو الرباعي كاملاً.', 'error');
                    return;
                }
                if (isNaN(age) || age < 7 || age > 18) {
                    showAlert('عمر غير مسموح به', 'البرنامج يستهدف الفئات العمرية من 7 إلى 18 سنة فقط.', 'error');
                    return;
                }
                if (!stage) {
                    showAlert('المرحلة الدراسية مطلوبة', 'يرجى اختيار المرحلة الدراسية للطالب.', 'error');
                    return;
                }
                if (!residence) {
                    showAlert('الحي السكني مطلوب', 'يرجى كتابة مكان السكن الحالي.', 'error');
                    return;
                }
                const phonePattern = /^05\d{8}$/;
                if (!phonePattern.test(parentPhone)) {
                    showAlert('رقم جوال ولي الأمر', 'يرجى إدخال رقم جوال سعودي صحيح يبدأ بـ 05 ويتكون من 10 أرقام.', 'error');
                    return;
                }
                if (studentPhone && !phonePattern.test(studentPhone)) {
                    showAlert('رقم جوال الطالب', 'يرجى إدخال رقم جوال سعودي صحيح أو تركه فارغاً.', 'error');
                    return;
                }
                
                goToStep(3);
            };
        }

        const btnPrev3_el = document.getElementById('btn-prev-3');
        if (btnPrev3_el) btnPrev3_el.onclick = () => goToStep(2);
        
        const btnNext3_el = document.getElementById('btn-next-3');
        if (btnNext3_el) {
            btnNext3_el.onclick = () => {
                // Check division selected
                const divisionRadio = document.querySelector('input[name="division"]:checked');
                if (!divisionRadio) {
                    showAlert('اختيار المسار', 'يرجى تحديد مسار التسجيل (قمم أو هامات).', 'error');
                    return;
                }
                
                // Division-Stage validation warning
                const stage = document.getElementById('stage').value;
                const division = divisionRadio.value;
                if (stage === 'ابتدائي' && division === 'هامات') {
                    if (isQimamFull) {
                        showAlert('تنبيه توافق المسار', 'مسار هامات مخصص للمرحلة المتوسطة والثانوية، ومسار قمم مخصص للابتدائي ولكنه مكتمل حالياً. يرجى التواصل مع الإدارة.', 'error');
                        return;
                    }
                    showAlert('تنبيه توافق المسار', 'مسار هامات مخصص للمرحلة المتوسطة والثانوية. تم تعديل الاختيار لـ "قمم" ليناسب المرحلة الابتدائية.', 'error');
                    document.getElementById('div-qimam').checked = true;
                    radioCards.forEach(card => card.classList.remove('selected'));
                    document.getElementById('div-qimam').closest('.radio-card').classList.add('selected');
                    return;
                }
                if (stage === 'متوسط' || stage === 'ثانوي') {
                    if (division === 'قمم') {
                        if (isHamatFull) {
                            showAlert('تنبيه توافق المسار', 'مسار قمم مخصص للمرحلة الابتدائية، ومسار هامات مخصص للمرحلة المتقدمة ولكنه مكتمل حالياً. يرجى التواصل مع الإدارة.', 'error');
                            return;
                        }
                        showAlert('تنبيه توافق المسار', 'مسار قمم مخصص للمرحلة الابتدائية. تم تعديل الاختيار لـ "هامات" ليناسب المرحلة المتقدمة.', 'error');
                        document.getElementById('div-hamat').checked = true;
                        radioCards.forEach(card => card.classList.remove('selected'));
                        document.getElementById('div-hamat').closest('.radio-card').classList.add('selected');
                        return;
                    }
                }
                
                if (hasCustomQuestions) {
                    // Go to step 4 (custom questions)
                    goToStep(4);
                } else {
                    // No custom questions: trigger form submit directly
                    registrationForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
                }
            };
        }

        const btnPrev4_el = document.getElementById('btn-prev-4');
        if (btnPrev4_el) btnPrev4_el.onclick = () => goToStep(3);

        // Form Submission
        registrationForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Validate Step 2 & 3 fields before submitting
            const fullName = document.getElementById('full-name').value.trim();
            const age = parseInt(document.getElementById('age').value);
            const stage = document.getElementById('stage').value;
            const residence = document.getElementById('residence').value.trim();
            const studentPhone = document.getElementById('student-phone').value.trim();
            const parentPhone = document.getElementById('parent-phone').value.trim();
            const healthIssues = document.getElementById('health-issues').value.trim() || 'لا يوجد';
            const divisionRadio = document.querySelector('input[name="division"]:checked');

            if (fullName.split(/\s+/).length < 3) {
                showAlert('خطأ في الاسم', 'يرجى إدخال الاسم الثلاثي أو الرباعي كاملاً.', 'error');
                goToStep(2);
                return;
            }
            if (isNaN(age) || age < 7 || age > 18) {
                showAlert('عمر غير مسموح به', 'البرنامج يستهدف الفئات العمرية من 7 إلى 18 سنة فقط.', 'error');
                goToStep(2);
                return;
            }
            if (!stage) {
                showAlert('المرحلة الدراسية مطلوبة', 'يرجى اختيار المرحلة الدراسية للطالب.', 'error');
                goToStep(2);
                return;
            }
            if (!residence) {
                showAlert('الحي السكني مطلوب', 'يرجى كتابة مكان السكن الحالي.', 'error');
                goToStep(2);
                return;
            }
            const phonePattern = /^05\d{8}$/;
            if (!phonePattern.test(parentPhone)) {
                showAlert('رقم جوال ولي الأمر', 'يرجى إدخال رقم جوال سعودي صحيح يبدأ بـ 05 ويتكون من 10 أرقام.', 'error');
                goToStep(2);
                return;
            }
            if (!divisionRadio) {
                showAlert('اختيار المسار', 'يرجى تحديد مسار التسجيل (قمم أو هامات).', 'error');
                goToStep(3);
                return;
            }

            const division = divisionRadio.value;

            if (division === 'قمم' && isQimamFull) {
                showAlert('مسار مكتمل', 'نعتذر منك، اكتمل عدد المسجلين في برنامج قمم. نراكم في برامج قادمة.', 'error');
                goToStep(3);
                return;
            }
            if (division === 'هامات' && isHamatFull) {
                showAlert('مسار مكتمل', 'نعتذر منك، اكتمل عدد المسجلين في برنامج هامات. نراكم في برامج قادمة.', 'error');
                goToStep(3);
                return;
            }

            // Collect custom questions answers
            const answers = {};
            if (hasCustomQuestions) {
                let questionsValid = true;
                activeQuestions.forEach(q => {
                    const input = document.getElementById(`custom-q-${q.id}`);
                    if (input) {
                        const val = input.value.trim();
                        if (q.required && !val) {
                            showAlert('إجابة مطلوبة', `يرجى الإجابة على السؤال: ${q.text}`, 'error');
                            questionsValid = false;
                        }
                        answers[q.id] = val;
                    }
                });
                if (!questionsValid) {
                    goToStep(4);
                    return;
                }
            }

            // Store Data in IndexedDB
            const registrations = await db.get('registrations') || [];

            // Generate a unique activation code (starts with 00 for قمم and 01 for هامات)
            let activationCode;
            let codeExists = true;
            const prefix = (division === 'قمم') ? '00' : '01';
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

            const newReg = {
                id: Date.now(),
                name: fullName,
                age: age,
                stage: stage,
                residence: residence,
                studentPhone: studentPhone,
                parentPhone: parentPhone,
                healthIssues: healthIssues,
                division: division,
                activationCode: activationCode,
                stars: 0,
                spins: 0,
                date: new Date().toISOString(),
                notes: '', // Notes field
                answers: answers // Custom questions answers
            };

            registrations.push(newReg);
            await db.set('registrations', registrations);

            showAlert('تم التسجيل بنجاح', 'تم التسجيل بنجاح، وسيتم التواصل معكم قريباً عبر الجوال للتأكيد.', 'success');
            
            // Reset form
            registrationForm.reset();
            if (ackCheck) ackCheck.checked = false;
            if (btnNext1) btnNext1.disabled = true;
            radioCards.forEach(card => card.classList.remove('selected'));
            document.getElementById('div-qimam').closest('.radio-card').classList.add('selected');
            document.getElementById('div-qimam').checked = true;
            goToStep(1);
        });
    }



    // 6. Media Page Filter & Lightbox Logic
    const galleryItems = document.querySelectorAll('.gallery-item');
    const filterButtons = document.querySelectorAll('.filter-btn');

    if (filterButtons.length > 0 && galleryItems.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Lightbox Popup
    const imagesToExpand = document.querySelectorAll('.expandable-img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    if (imagesToExpand.length > 0 && lightbox && lightboxImg) {
        imagesToExpand.forEach(img => {
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', () => {
                const src = img.getAttribute('src');
                lightboxImg.setAttribute('src', src);
                lightbox.classList.add('show');
            });
        });

        // Close functions
        const closeLightbox = () => {
            lightbox.classList.remove('show');
            setTimeout(() => {
                lightboxImg.setAttribute('src', '');
            }, 300);
        };

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
                closeLightbox();
            }
        });

        // Escape key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('show')) {
                closeLightbox();
            }
        });
    }
});

// Helper function to display custom beautiful toast alert
function showAlert(title, message, type = 'success') {
    // Check if there is already an alert on screen, remove it
    const existingAlert = document.querySelector('.alert-popup');
    if (existingAlert) {
        existingAlert.remove();
    }

    // Create container
    const alertBox = document.createElement('div');
    alertBox.className = `alert-popup ${type}`;

    let icon = '✓';
    if (type === 'error') {
        icon = '✕';
    }

    alertBox.innerHTML = `
        <div class="alert-icon" style="font-weight: bold; border: 2px solid; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.1rem;">${icon}</div>
        <div class="alert-content">
            <div class="alert-msg-title">${title}</div>
            <div class="alert-msg-desc">${message}</div>
        </div>
    `;

    document.body.appendChild(alertBox);

    // Fade in
    setTimeout(() => {
        alertBox.classList.add('show');
    }, 50);

    // Auto fade out
    setTimeout(() => {
        alertBox.classList.remove('show');
        setTimeout(() => {
            alertBox.remove();
        }, 500);
    }, 4000);
}

// Init Dark/Light Theme & 3D Tilt on Page Load
document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    init3DTilt();
    initLoginTransition();
});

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

function triggerCelebrationAnimation() {
    // Prevent multiple canvases
    if (document.getElementById('celebration-canvas')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'celebration-canvas';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
    
    const particles = [];
    const colors = ['#f59e0b', '#fbbf24', '#065446', '#2d6a4f', '#e63946', '#3b82f6', '#ec4899', '#a855f7'];
    
    // Add initial confetti
    for (let i = 0; i < 150; i++) {
        particles.push({
            type: 'confetti',
            x: Math.random() * width,
            y: Math.random() * -height - 20,
            r: Math.random() * 6 + 4,
            d: Math.random() * height,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 5,
            tiltAngleIncremental: Math.random() * 0.07 + 0.02,
            tiltAngle: 0,
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1
        });
    }
    
    // Add firework launch
    const fireworks = [];
    function launchFirework() {
        if (fireworks.length < 5) {
            fireworks.push({
                x: Math.random() * (width - 200) + 100,
                y: height,
                targetY: Math.random() * (height / 2),
                speedY: Math.random() * 4 + 6,
                color: colors[Math.floor(Math.random() * colors.length)],
                exploded: false
            });
        }
    }
    
    // Launch fireworks periodically
    const fireworkTimer = setInterval(launchFirework, 600);
    
    let animationFrameId;
    let startTime = Date.now();
    const duration = 5000; // 5 seconds
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        const elapsed = Date.now() - startTime;
        if (elapsed > duration && particles.length === 0 && fireworks.length === 0) {
            clearInterval(fireworkTimer);
            cancelAnimationFrame(animationFrameId);
            canvas.remove();
            return;
        }
        
        // Draw and update particles
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            
            if (p.type === 'confetti') {
                p.tiltAngle += p.tiltAngleIncremental;
                p.y += p.speedY;
                p.x += p.speedX;
                p.tilt = Math.sin(p.tiltAngle) * 12;
                
                ctx.beginPath();
                ctx.lineWidth = p.r;
                ctx.strokeStyle = p.color;
                ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
                ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
                ctx.stroke();
                
                if (p.y > height) {
                    if (elapsed < duration) {
                        // Recycle
                        p.x = Math.random() * width;
                        p.y = -20;
                    } else {
                        particles.splice(i, 1);
                    }
                }
            } else if (p.type === 'spark') {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.1; // gravity
                p.alpha -= 0.015;
                
                if (p.alpha <= 0) {
                    particles.splice(i, 1);
                    continue;
                }
                
                ctx.save();
                ctx.globalAlpha = p.alpha;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();
                ctx.restore();
            }
        }
        
        // Draw and update fireworks
        for (let i = fireworks.length - 1; i >= 0; i--) {
            const f = fireworks[i];
            if (!f.exploded) {
                f.y -= f.speedY;
                
                // Trail
                ctx.beginPath();
                ctx.arc(f.x, f.y, 3, 0, Math.PI * 2);
                ctx.fillStyle = '#ffffff';
                ctx.fill();
                
                if (f.y <= f.targetY) {
                    f.exploded = true;
                    // Create sparks
                    const sparkCount = Math.floor(Math.random() * 30) + 40;
                    for (let j = 0; j < sparkCount; j++) {
                        const angle = Math.random() * Math.PI * 2;
                        const speed = Math.random() * 5 + 2;
                        particles.push({
                            type: 'spark',
                            x: f.x,
                            y: f.y,
                            vx: Math.cos(angle) * speed,
                            vy: Math.sin(angle) * speed,
                            r: Math.random() * 2 + 1,
                            color: f.color,
                            alpha: 1
                        });
                    }
                    fireworks.splice(i, 1);
                }
            }
        }
        
        animationFrameId = requestAnimationFrame(animate);
    }
    
    animate();
}


window.triggerCelebrationAnimation = triggerCelebrationAnimation;


// ═══════════════════════════════════════════════════════
//  PWA — Service Worker Registration & Install Prompt
// ═══════════════════════════════════════════════════════
(function initPWA() {
    // 1. Register Service Worker
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js', { scope: './' })
                .then(reg => {
                    console.log('[PWA] Service Worker registered. Scope:', reg.scope);

                    // Check for SW updates every 60 seconds
                    setInterval(() => reg.update(), 60000);

                    // Notify user when new SW is waiting
                    reg.addEventListener('updatefound', () => {
                        const newWorker = reg.installing;
                        newWorker.addEventListener('statechange', () => {
                            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                showPWAUpdateBanner();
                            }
                        });
                    });
                })
                .catch(err => console.warn('[PWA] Service Worker registration failed:', err));
        });
    }

    // 2. Capture the install prompt (beforeinstallprompt)
    let _deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', e => {
        e.preventDefault();
        _deferredPrompt = e;
        showInstallBanner();
    });

    // 3. Show Install Banner
    function showInstallBanner() {
        if (document.getElementById('pwa-install-banner')) return;

        const banner = document.createElement('div');
        banner.id = 'pwa-install-banner';
        banner.style.cssText = `
            position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%);
            z-index: 9999; background: #065446; color: white;
            padding: 14px 20px; border-radius: 16px; display: flex;
            align-items: center; gap: 12px; box-shadow: 0 8px 30px rgba(0,0,0,0.3);
            font-family: 'Cairo', sans-serif; font-size: 0.95rem; font-weight: 600;
            max-width: 90vw; animation: slideUpBanner 0.4s ease;
        `;
        banner.innerHTML = `
            <span style="font-size:1.4rem">📲</span>
            <span>ثبّت التطبيق على جهازك</span>
            <button id="pwa-install-btn" style="background:#FADCAC;color:#03322a;border:none;padding:8px 16px;border-radius:10px;font-weight:800;cursor:pointer;font-family:'Cairo',sans-serif;font-size:0.9rem;">تثبيت</button>
            <button id="pwa-dismiss-btn" style="background:transparent;border:none;color:rgba(255,255,255,0.7);font-size:1.2rem;cursor:pointer;padding:4px 8px;line-height:1;">✕</button>
        `;

        // Add animation keyframe if not already added
        if (!document.getElementById('pwa-anim-style')) {
            const style = document.createElement('style');
            style.id = 'pwa-anim-style';
            style.textContent = `@keyframes slideUpBanner { from { opacity:0; transform:translateX(-50%) translateY(20px); } to { opacity:1; transform:translateX(-50%) translateY(0); } }`;
            document.head.appendChild(style);
        }

        document.body.appendChild(banner);

        document.getElementById('pwa-install-btn').addEventListener('click', async () => {
            if (_deferredPrompt) {
                _deferredPrompt.prompt();
                const { outcome } = await _deferredPrompt.userChoice;
                console.log('[PWA] Install outcome:', outcome);
                _deferredPrompt = null;
            }
            banner.remove();
        });

        document.getElementById('pwa-dismiss-btn').addEventListener('click', () => {
            banner.remove();
            sessionStorage.setItem('pwa-banner-dismissed', '1');
        });

        // Auto-dismiss after 15 seconds
        setTimeout(() => { if (banner.isConnected) banner.remove(); }, 15000);
    }

    // 4. Update available banner
    function showPWAUpdateBanner() {
        if (document.getElementById('pwa-update-banner')) return;

        const banner = document.createElement('div');
        banner.id = 'pwa-update-banner';
        banner.style.cssText = `
            position: fixed; top: 0; left: 0; right: 0;
            z-index: 9999; background: #065446; color: white;
            padding: 12px 20px; display: flex; align-items: center;
            justify-content: center; gap: 16px; font-family: 'Cairo', sans-serif;
            font-size: 0.95rem; font-weight: 600; box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        `;
        banner.innerHTML = `
            <span>🔄 يوجد تحديث جديد للتطبيق</span>
            <button onclick="window.location.reload()" style="background:#FADCAC;color:#03322a;border:none;padding:7px 18px;border-radius:8px;font-weight:800;cursor:pointer;font-family:'Cairo',sans-serif;">تحديث الآن</button>
        `;
        document.body.prepend(banner);
    }

    // 5. Track app installed event
    window.addEventListener('appinstalled', () => {
        console.log('[PWA] App installed successfully! 🎉');
        _deferredPrompt = null;
    });
})();

// ═══════════════════════════════════════════════════════
//  GLOBAL INITIALIZERS (VISIBLE OUTSIDE PWA IIFE)
// ═══════════════════════════════════════════════════════

// 3D Hover & Perspective Tilt Effect for youth-engaging cards
function init3DTilt() {
    // تطبيق فوري وتلقائي لتأثير الإمالة على كافة عناصر المعرض المكتوبة بصيغة HTML
    document.querySelectorAll('.gallery-item').forEach(el => {
        el.classList.add('tilt-card');
        
        // تغليف المحتوى الداخلي لحفظ التنسيق العام ودعم تأثير البعد البصري
        if (el.children.length > 0 && !el.querySelector('.tilt-card-inner')) {
            const inner = document.createElement('div');
            inner.className = 'tilt-card-inner';
            inner.style.height = '100%';
            inner.style.display = 'flex';
            inner.style.flexDirection = 'column';
            while (el.firstChild) {
                inner.appendChild(el.firstChild);
            }
            el.appendChild(inner);
        }
    });

    const cards = document.querySelectorAll('.tilt-card');
    cards.forEach(card => {
        // Create shiny glass reflection overlay (Glint Effect) dynamically
        if (!card.querySelector('.glint-effect')) {
            const glint = document.createElement('div');
            glint.className = 'glint-effect';
            card.appendChild(glint);
        }
        
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate tilt degree (max 10 degrees)
            const rotateX = ((centerY - y) / centerY) * 10;
            const rotateY = ((x - centerX) / centerX) * -10;
            
            // Track mouse coordinates as percentage for background radial-gradient shift
            const px = (x / rect.width) * 100;
            const py = (y / rect.height) * 100;
            card.style.setProperty('--glint-x', `${px}%`);
            card.style.setProperty('--glint-y', `${py}%`);
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.025, 1.025, 1.025)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });
}

// Custom cinematic logo transition to login page
function initLoginTransition() {
    const loginLinks = document.querySelectorAll('a[href="login.html"]');
    loginLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            // Create transit backdrop overlay
            const overlay = document.createElement('div');
            overlay.className = 'login-transition-overlay';
            
            overlay.innerHTML = `
                <div class="logo-animation-wrapper">
                    <svg viewBox="0 0 600 600" class="logo-svg-animation">
                        <!-- 1. Yellow Arc (Comet Trail) -->
                        <path id="svg-yellow-arc" class="svg-yellow-arc" d="M 210,480 C 130,360 160,200 330,130 C 270,165 190,250 220,400 Z" fill="#FADCAC" />
                        
                        <!-- 2. Green Person -->
                        <g id="svg-green-person" class="svg-green-person">
                            <!-- Head -->
                            <circle cx="282" cy="275" r="28" fill="#003527" />
                            <!-- Body/R-shape -->
                            <path d="M 243,330 C 265,335 295,300 325,225 C 330,265 335,320 330,390 C 315,445 285,505 272,485 C 290,440 295,370 288,348 C 265,360 250,380 258,410 C 248,390 235,360 215,362 C 220,358 235,340 243,330 Z" fill="#003527" />
                        </g>
                        
                        <!-- 3. Stars -->
                        <g id="svg-stars" class="svg-stars">
                            <!-- Star 1 (Big center-right) -->
                            <path d="M 335,160 L 340,172 L 353,174 L 343,183 L 346,196 L 335,188 L 324,196 L 327,183 L 317,174 L 330,172 Z" fill="#FBBF24" />
                            <!-- Star 2 (Top) -->
                            <path d="M 310,115 L 312,121 L 318,122 L 313,126 L 315,132 L 310,128 L 305,132 L 307,126 L 302,122 L 308,121 Z" fill="#FADCAC" />
                            <!-- Star 3 (Top-right) -->
                            <path d="M 380,120 L 382,125 L 388,126 L 383,130 L 385,136 L 380,132 L 375,136 L 377,130 L 372,126 L 378,125 Z" fill="#FADCAC" />
                            <!-- Star 4 (Bottom-right) -->
                            <path d="M 370,200 L 372,205 L 378,206 L 373,210 L 375,216 L 370,212 L 365,216 L 367,210 L 362,206 L 368,205 Z" fill="#FADCAC" />
                        </g>
                    </svg>
                </div>
                <div class="transition-bg-expand"></div>
            `;
            
            document.body.appendChild(overlay);
            
            // Allow browser to register layout and start CSS animations
            requestAnimationFrame(() => {
                overlay.classList.add('active');
            });
            
            // Redirect to login page at the peak of full yellow coverage (1.9 seconds)
            setTimeout(() => {
                window.location.href = 'login.html?transition=active';
            }, 1900);
        });
    });
}
