document.addEventListener('DOMContentLoaded', () => {

    // --- Footer Year ---
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // --- Theme Management ---
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle?.querySelector('i');
    const currentTheme = localStorage.getItem('theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    themeToggle?.addEventListener('click', () => {
        const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (!themeIcon) return;
        if (theme === 'dark') {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        } else {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }

    // --- Mobile Menu ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenu?.addEventListener('click', () => {
        navLinks?.classList.toggle('active');
        mobileMenu.classList.toggle('open');
    });

    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks?.classList.remove('active');
            mobileMenu?.classList.remove('open');
        });
    });

    // --- Scroll Reveal ---
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el, index) => {
        el.style.transitionDelay = `${Math.min(index % 6, 5) * 60}ms`;
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Count-Up Animation for Stats ---
    function animateCountUp(el) {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1800; // ms
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            el.textContent = current.toLocaleString('en-US') + (progress >= 1 ? suffix : '');
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                statNumbers.forEach((el, i) => {
                    setTimeout(() => animateCountUp(el), i * 200);
                });
                statsObserver.disconnect();
            }
        });
    }, { threshold: 0.4 });

    if (statNumbers.length > 0) {
        statsObserver.observe(statNumbers[0].closest('.about-stats'));
    }

    // --- Active Nav Link ---
    const sections = document.querySelectorAll('section');
    let navTicking = false;
    window.addEventListener('scroll', () => {
        if (navTicking) return;
        navTicking = true;
        requestAnimationFrame(() => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (pageYOffset >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });

            document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').slice(1) === current) {
                    link.classList.add('active');
                }
            });
            navTicking = false;
        });
    });

    // ===============================
    // 🔥 Contact Form with EmailJS
    // ===============================

    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('contact-submit');

    if (contactForm) {

        // ✅ Initialize EmailJS
        emailjs.init('aslQqka-0VMbWw_GD');

        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            formStatus.style.display = 'none';
            formStatus.className = 'form-status';

            const name = this.from_name.value.trim();
            const email = this.reply_to.value.trim();
            const message = this.message.value.trim();

            if (!name || !email || !message) {
                showStatus('Please fill in all required fields.', 'error');
                resetBtn();
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showStatus('Please enter a valid email address.', 'error');
                resetBtn();
                return;
            }

            // ✅ Send Email
            emailjs.sendForm('service_20nkq1r', 'template_oxylqrk', this)
                .then(() => {
                    showStatus('Message sent successfully! I will get back to you soon.', 'success');
                    contactForm.reset();
                    resetBtn();
                })
                .catch((error) => {
                    console.error('EmailJS Error:', error);
                    showStatus('Failed to send message. Please try again later.', 'error');
                    resetBtn();
                });
        });
    }

    // --- Project Modals Logic ---
    const projectData = {
        '18': {
            title: 'AI Agent Testing (Chat &amp; Voice)',
            content: `
                <ul>
                    <li>QA for a bilingual (Arabic/English) AI assistant on a services-marketplace app: a text chat that turns a free-form request into structured data, and a real-time voice call mode.</li>
                    <li><strong>Hallucination testing:</strong> checking the assistant's structured output (price, address, item details) only ever reflects what the user actually said, never invented or assumed data.</li>
                    <li><strong>Acceptance-criteria validation:</strong> translating a written SRS of thousands of linked, versioned requirements into concrete, repeatable test cases, one rule at a time.</li>
                    <li><strong>Language-switch testing:</strong> verifying the conversation's language changes correctly when the user switches mid-conversation, and stays correct across dialects.</li>
                    <li><strong>Real-time conversation testing:</strong> live voice calls — transcript accuracy, response latency, and no repeated or dropped turns.</li>
                    <li><strong>Reliability &amp; recovery testing:</strong> behavior when a call drops, a response times out, or the model returns a malformed/incomplete reply.</li>
                    <li>Paired with a Swagger-contract API test suite (Postman/Newman, happy/negative/edge/security cases per user role) and a structured defect-tracking process.</li>
                </ul>
                <p style="margin-top: 16px;">I also wrote this product's SRS from its raw requirements.</p>
                <a class="btn btn-outline" style="margin-top: 10px;" href="assets/srs/Sanad_SRS_Summary.pdf" target="_blank" rel="noopener noreferrer">
                    <i class="fas fa-file-pdf"></i> View Sample SRS (PDF)
                </a>
            `
        },
        '11': {
            title: 'Petrolife – Fuel Services Management Platform',
            content: `
                <ul>
                    <li>Multi-role platform connecting companies (drivers, cars, branches, wallets), fuel service providers (stations, fuel delivery, car wash, store), and a Petrolife admin, with Person, Driver, and Worker mobile apps.</li>
                    <li>End-to-end UI automation with Selenium WebDriver, Java, TestNG, POM, and ExtentReports (migrated from Cypress), covering users, permissions, wallets, orders, and stations.</li>
                    <li>Postman/Newman API suite testing 100% of backend endpoints with positive, negative, authorization, edge-case, and security cases.</li>
                    <li>OWASP API Top 10 security testing (injection, XSS, broken access control), RBAC, cross-tenant isolation, and financial concurrency tests on wallets and orders.</li>
                    <li>Identified 50+ Critical defects before production.</li>
                </ul>
            `
        },
        '12': {
            title: 'PentaFlow – HR &amp; Workforce Management SaaS',
            content: `
                <ul>
                    <li>HR SaaS product customized per client: attendance, leave requests and balances, payroll, internal email, chat, notifications, and ClickUp-style task boards.</li>
                    <li>Automated the full web system with Selenium WebDriver, Java, TestNG, and POM, including leave requests with balance deduction and task creation and assignment.</li>
                    <li>Validated role-based permissions (e.g., Project Managers create and assign tasks; HR views attendance and payroll) and automated API tests.</li>
                </ul>
            `
        },
        '13': {
            title: 'Buy &amp; Go – Installment (BNPL) Mobile App',
            content: `
                <ul>
                    <li>Consumer-finance app in Egypt enabling customers to buy products such as iPhones and electronics in installments using only a national ID, through partner merchants and branches.</li>
                    <li>Full functional coverage on Android and iOS, from onboarding, OTP, and E-KYC to credit limits, loan applications, amortization schedules, and repayments.</li>
                    <li>Owned end-to-end regression before every release.</li>
                </ul>
            `
        },
        '14': {
            title: 'FTS – Travel &amp; Tourism Booking Platform',
            content: `
                <ul>
                    <li>Automated booking flows for trips, cruises, and special offers, covering search, availability, reservation, and booking confirmation.</li>
                    <li>Load-tested booking and search flows with Apache JMeter to determine the maximum number of concurrent users the website can handle, analyzing response times, throughput, and error rates.</li>
                </ul>
            `
        },
        '15': {
            title: 'HighHigh – Creator &amp; Social Platform',
            content: `
                <ul>
                    <li>Cross-platform (Android &amp; iOS) social app for creators and marketing, with stories, reels, live streaming, and real-time chat.</li>
                    <li>Tested live streaming, real-time messaging, media upload, and feed behavior across devices and network conditions.</li>
                </ul>
            `
        },
        '16': {
            title: 'Rescounts – Restaurant Ordering &amp; Booking',
            content: `
                <ul>
                    <li>Cross-platform (Android &amp; iOS) app for restaurant ordering, table booking, and preorders.</li>
                    <li>Tested Stripe payment flows, booking and preorder scenarios, and Google Maps location features.</li>
                </ul>
            `
        },
        '17': {
            title: 'Sovio – Premium E-commerce App',
            content: `
                <ul>
                    <li>Cross-platform (Android &amp; iOS) high-end e-commerce app with live stock updates.</li>
                    <li>Tested product browsing, cart, Stripe checkout, payment edge cases, and real-time stock updates.</li>
                </ul>
            `
        },
        '7': {
            title: 'Automation Testing – OrangeHRM',
            content: `
                <ul>
                    <li>Built a scalable automation framework using Selenium WebDriver, Java, TestNG, and Maven.</li>
                    <li>Implemented Page Object Model (POM) for maintainable and reusable test architecture.</li>
                    <li>Automated critical workflows including login, employee management, and validation scenarios.</li>
                                    </ul>
            `
        },
        '9': {
            title: 'Database Testing – OpenCart',
            content: `
                <ul>
                    <li>Executed SQL-based database validation for OpenCart backend data integrity.</li>
                    <li>Verified CRUD operations and consistency of customer, product, and order records.</li>
                    <li>Cross-checked UI actions with database state to identify data-layer issues early.</li>
                </ul>
            `
        }
    };

    const modalContainer = document.getElementById('modal-container');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.querySelector('.close-modal-v2');
    let lastFocusedEl = null;

    function openModal(html, triggerEl) {
        if (!modalContainer || !modalBody) return;
        modalBody.innerHTML = html;
        lastFocusedEl = triggerEl || document.activeElement;
        modalContainer.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        document.querySelector('.modal-content-v2')?.focus();
    }

    function closeModalFn() {
        if (!modalContainer) return;
        modalContainer.style.display = 'none';
        document.body.style.overflow = 'auto';
        lastFocusedEl?.focus();
    }

    // --- Sample Bug Report Modal Trigger ---
    const openBugBtn = document.getElementById('open-bug-sample-btn');
    openBugBtn?.addEventListener('click', (e) => {
        openModal(`
            <div class="jira-bug-sample">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
                    <span style="background: rgba(var(--danger-rgb), 0.15); color: var(--danger); font-weight: 700; padding: 4px 12px; border-radius: 6px; font-size: 0.85rem;">
                        <i class="fas fa-exclamation-triangle"></i> JIRA ISSUE: BUG-1042
                    </span>
                    <span style="background: var(--primary-light); color: var(--primary); font-weight: 600; padding: 4px 12px; border-radius: 6px; font-size: 0.85rem;">
                        Severity: High (P1)
                    </span>
                </div>
                <h2 style="font-size: 1.35rem; margin-bottom: 16px; color: var(--text-primary); line-height: 1.4;">
                    [Checkout API] HTTP 500 Internal Server Error when applying multi-item discount coupon during concurrent transactions
                </h2>

                <div style="background: var(--bg-secondary); padding: 16px; border-radius: 10px; margin-bottom: 20px; font-size: 0.88rem; line-height: 1.6; border: 1px solid var(--border-color);">
                    <strong>Environment:</strong> Staging / v2.4.1-rc3 <br>
                    <strong>Browser/Device:</strong> Chrome 124 / Pixel 7 (Android 14) <br>
                    <strong>Component:</strong> Payment &amp; Cart API Service <br>
                    <strong>Reporter:</strong> Yousef Onsy (Software QA Engineer)
                </div>

                <h4 style="color: var(--primary); margin-bottom: 8px;"><i class="fas fa-align-left"></i> Bug Description:</h4>
                <p style="font-size: 0.9rem; line-height: 1.6; color: var(--text-secondary); margin-bottom: 20px; background: rgba(var(--primary-rgb), 0.05); padding: 12px 16px; border-radius: 8px; border-left: 3px solid var(--primary);">
                    During checkout flow testing for multi-item orders, applying promo code <code>SUMMER50</code> triggers an unhandled <code>NullPointerException</code> in the backend discount calculator service. The UI enters an infinite loading state without presenting an error alert to the user, completely blocking purchase completion.
                </p>

                <h4 style="color: var(--primary); margin-bottom: 8px;"><i class="fas fa-list-ol"></i> Steps to Reproduce:</h4>
                <ol style="margin-left: 20px; margin-bottom: 20px; font-size: 0.9rem; line-height: 1.7; color: var(--text-secondary);">
                    <li>Add 2 or more items to shopping cart.</li>
                    <li>Proceed to Checkout step 2 (Payment method selection).</li>
                    <li>Enter coupon code <code>SUMMER50</code> and click Apply.</li>
                    <li>Observe API response status code and UI toast state.</li>
                </ol>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px;">
                    <div style="background: rgba(var(--danger-rgb), 0.08); padding: 14px; border-radius: 8px; border-left: 4px solid var(--danger);">
                        <strong style="color: var(--danger); display: block; margin-bottom: 4px;">Expected Result:</strong>
                        <span style="font-size: 0.86rem; color: var(--text-secondary);">API returns 200 OK with updated cart total and discount breakdown.</span>
                    </div>
                    <div style="background: rgba(var(--accent-rgb), 0.08); padding: 14px; border-radius: 8px; border-left: 4px solid var(--accent);">
                        <strong style="color: var(--accent); display: block; margin-bottom: 4px;">Actual Result:</strong>
                        <span style="font-size: 0.86rem; color: var(--text-secondary);">API returns HTTP 500 error payload; cart freezes without user feedback.</span>
                    </div>
                </div>

                <h4 style="color: var(--primary); margin-bottom: 8px;">Attachment &amp; Payload Logs:</h4>
                <div style="background: var(--bg-dark); color: #5fd4d6; padding: 12px 16px; border-radius: 8px; font-family: 'IBM Plex Mono', monospace; font-size: 0.82rem; line-height: 1.5; overflow-x: auto;">
                    POST /api/v2/cart/apply-coupon -> { "coupon": "SUMMER50" } <br>
                    Response: { "status": 500, "error": "NullPointerInCouponDiscountCalculator.java:42" }
                </div>
            </div>
        `, e.currentTarget);
    });

    // --- Sample Test Cases Modal Trigger ---
    const openTestCasesBtn = document.getElementById('open-testcases-sample-btn');
    openTestCasesBtn?.addEventListener('click', (e) => {
        openModal(`
            <h2 style="margin-bottom: 12px; color: var(--primary);">Sample Mobile Test Suites — Petrolife</h2>
            <p style="line-height: 1.6; color: var(--text-secondary); margin-bottom: 20px;">
                Real QA test suites I wrote for Petrolife's three mobile apps (Driver, Person, Worker), covering every
                screen plus the API each app uses. Each case has a Test Case ID, Priority, Preconditions, Test Data,
                Steps, Expected Result, separate Android/iOS status, Test Type, and Automation feasibility.
            </p>
            <div style="display: flex; flex-direction: column; gap: 12px;">
                <a class="btn btn-outline" style="justify-content: flex-start;" href="assets/test-cases/Petrolife_Driver_Mobile_Test_Cases.xlsx" download>
                    <i class="fas fa-file-excel"></i> Driver App Test Cases (.xlsx)
                </a>
                <a class="btn btn-outline" style="justify-content: flex-start;" href="assets/test-cases/Petrolife_Person_Mobile_Test_Cases.xlsx" download>
                    <i class="fas fa-file-excel"></i> Person App Test Cases (.xlsx)
                </a>
                <a class="btn btn-outline" style="justify-content: flex-start;" href="assets/test-cases/Petrolife_Worker_Mobile_Test_Cases.xlsx" download>
                    <i class="fas fa-file-excel"></i> Worker App Test Cases (.xlsx)
                </a>
            </div>
        `, e.currentTarget);
    });

    // --- Project Cards: click + keyboard activation ---
    document.querySelectorAll('.project-card-v2').forEach(card => {
        const title = card.querySelector('h3')?.textContent.trim() || 'project';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `View details: ${title}`);

        function openProject(e) {
            const projectId = card.getAttribute('data-project');
            const data = projectData[projectId];
            if (data) {
                openModal(`
                    <h2 style="margin-bottom: 20px; color: var(--primary);">${data.title}</h2>
                    <div style="line-height: 1.6; color: var(--text-primary);">${data.content}</div>
                `, e.currentTarget);
            }
        }

        card.addEventListener('click', openProject);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openProject(e);
            }
        });
    });

    // --- Certifications: click opens what the credential covers ---
    const certData = {
        'depi-testing': 'Government-backed national training program (Digital Egypt Pioneers Initiative). Covered manual testing fundamentals, test case design, and defect lifecycle management.',
        'depi-java': 'DEPI track covering core Java syntax, OOP principles, and collections — the language foundation behind the Selenium/TestNG automation framework used in production projects.',
        'istqb': 'Internationally recognized certification (ISTQB CTFL) covering fundamental testing concepts, test design techniques, and test management across the SDLC.',
        'selenium-udemy': 'Hands-on course on building Selenium WebDriver automation frameworks with Java, TestNG, and the Page Object Model.',
        'testing-udemy': 'Covered manual testing fundamentals: test case writing, bug reporting, and QA processes in Agile teams.',
        'manual-testing': "Mahara-Tech (Egypt's ITIDA-backed learning platform). Covered black-box testing techniques and manual test execution.",
        'database': 'Mahara-Tech track covering relational database concepts and SQL fundamentals used for backend/database validation.'
    };

    document.querySelectorAll('.cert-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const key = btn.getAttribute('data-cert');
            const desc = certData[key];
            const title = btn.querySelector('strong')?.textContent.trim() || btn.textContent.trim();
            if (desc) {
                openModal(`
                    <h2 style="margin-bottom: 16px; color: var(--primary);">${title}</h2>
                    <p style="line-height: 1.6; color: var(--text-secondary);">${desc}</p>
                `, e.currentTarget);
            }
        });
    });

    // --- Stat Cards: click/keyboard navigates to the related section ---
    document.querySelectorAll('.stat-card').forEach(card => {
        const label = card.querySelector('p')?.textContent.trim() || 'section';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Go to ${label}`);

        function goToTarget() {
            const target = document.querySelector(card.getAttribute('data-goto'));
            target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        card.addEventListener('click', goToTarget);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                goToTarget();
            }
        });
    });

    closeModal?.addEventListener('click', closeModalFn);

    window.addEventListener('click', (e) => {
        if (e.target === modalContainer) closeModalFn();
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalContainer?.style.display === 'flex') closeModalFn();
    });

    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
        formStatus.style.display = 'block';
    }

    function resetBtn() {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
    }

});