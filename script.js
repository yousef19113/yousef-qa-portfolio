document.addEventListener('DOMContentLoaded', () => {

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
            el.textContent = current + (progress >= 1 ? suffix : '');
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
    window.addEventListener('scroll', () => {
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
        '1': {
            title: 'Web E-Commerce Platforms',
            content: `
                <ul>
                    <li>Full-cycle functional testing for core shopping flows (catalog, cart, checkout).</li>
                    <li>Validation of admin panels for inventory and order management.</li>
                    <li>Cross-browser compatibility testing (Chrome, Firefox, Safari, Edge).</li>
                    <li>Responsive design testing across desktop and tablet viewpoints.</li>
                    <li>Regression testing for payment gateway integrations.</li>
                </ul>
                <p class="project-note" style="margin-top: 20px; font-style: italic; font-size: 0.9rem; color: var(--text-secondary);">
                    Detailed test cases and reports are available upon request.
                </p>
            `
        },
        '2': {
            title: 'Android Mobile Applications',
            content: `
                <ul>
                    <li>Extensive testing on diverse Android device ecosystems (Samsung, Pixel, Xiaomi).</li>
                    <li>Validation of app performance, battery consumption, and resource usage.</li>
                    <li>Testing of native features like push notifications, GPS, and camera integration.</li>
                    <li>UI/UX validation based on Material Design guidelines.</li>
                    <li>Compatibility testing across multiple Android OS versions.</li>
                </ul>
                <p class="project-note" style="margin-top: 20px; font-style: italic; font-size: 0.9rem; color: var(--text-secondary);">
                    Detailed test cases and reports are available upon request.
                </p>
            `
        },
        '3': {
            title: 'iOS Mobile Applications',
            content: `
                <ul>
                    <li>Rigorous testing on iPhone and iPad models for platform-specific stability.</li>
                    <li>Validation of iOS-specific UI components and Human Interface Guidelines.</li>
                    <li>Testing of app store submission readiness and compliance.</li>
                    <li>Performance testing under varied network conditions (5G, 4G, Wi-Fi).</li>
                    <li>User acceptance testing (UAT) for final sign-off.</li>
                </ul>
                <p class="project-note" style="margin-top: 20px; font-style: italic; font-size: 0.9rem; color: var(--text-secondary);">
                    Detailed test cases and reports are available upon request.
                </p>
            `
        },
        '4': {
            title: 'FinTech & Payment Systems',
            content: `
                <ul>
                    <li>Security and vulnerability testing for sensitive financial data.</li>
                    <li>Transaction accuracy validation for multiple currencies and payment methods.</li>
                    <li>Compliance testing for financial regulations and standards.</li>
                    <li>End-to-end testing of refund and dispute management workflows.</li>
                    <li>Load testing for high-traffic transaction periods.</li>
                </ul>
                <p class="project-note" style="margin-top: 20px; font-style: italic; font-size: 0.9rem; color: var(--text-secondary);">
                    Detailed test cases and reports are available upon request.
                </p>
            `
        },
        '5': {
            title: 'RESTful APIs & Backend Services',
            content: `
                <ul>
                    <li>Structured API testing using Postman for endpoint validation.</li>
                    <li>Validation of request/response payloads, status codes, and headers.</li>
                    <li>Integrity testing for database interactions and data consistency.</li>
                    <li>Security testing for authentication and authorization (OAuth2, JWT).</li>
                    <li>Performance benchmarking for API response times.</li>
                </ul>
                <p class="project-note" style="margin-top: 20px; font-style: italic; font-size: 0.9rem; color: var(--text-secondary);">
                    Detailed test cases and reports are available upon request.
                </p>
            `
        },
        '6': {
            title: 'Admin Dashboards & Internal Systems',
            content: `
                <ul>
                    <li>Comprehensive testing of role-based access control (RBAC).</li>
                    <li>Validation of complex data filtering and reporting functionalities.</li>
                    <li>UI testing for management interfaces and internal tools.</li>
                    <li>Workflow testing for user management and system configuration.</li>
                    <li>Usability testing for internal operations staff.</li>
                </ul>
                <p class="project-note" style="margin-top: 20px; font-style: italic; font-size: 0.9rem; color: var(--text-secondary);">
                    Detailed test cases and reports are available upon request.
                </p>
            `
        },
        '7': {
            title: 'Automation Testing – OrangeHRM',
            content: `
                <ul>
                    <li>Built a scalable automation framework using Selenium WebDriver, Java, TestNG, and Maven.</li>
                    <li>Implemented Page Object Model (POM) for maintainable and reusable test architecture.</li>
                    <li>Automated critical workflows including login, employee management, and validation scenarios.</li>
                    <li>Improved regression coverage and reduced repetitive manual effort across core modules.</li>
                </ul>
            `
        },
        '8': {
            title: 'REST API Testing Project',
            content: `
                <ul>
                    <li>Performed REST API testing with Postman across positive, negative, and edge-case scenarios.</li>
                    <li>Validated authentication, payloads, status codes, headers, and error handling.</li>
                    <li>Created structured test collections to ensure repeatable API validation workflows.</li>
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
        },
        '10': {
            title: 'Performance Testing – Apache JMeter',
            content: `
                <ul>
                    <li>Performed load and performance testing using Apache JMeter under concurrent user traffic.</li>
                    <li>Analyzed response times, throughput, and stability metrics across test runs.</li>
                    <li>Identified performance bottlenecks and provided actionable optimization feedback.</li>
                </ul>
            `
        }
    };

    const modalContainer = document.getElementById('modal-container');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.querySelector('.close-modal-v2');

    // --- Sample Bug Report Modal Trigger ---
    const openBugBtn = document.getElementById('open-bug-sample-btn');
    openBugBtn?.addEventListener('click', () => {
        if (!modalContainer || !modalBody) return;
        modalBody.innerHTML = `
            <div class="jira-bug-sample">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
                    <span style="background: rgba(225, 29, 72, 0.15); color: #e11d48; font-weight: 700; padding: 4px 12px; border-radius: 6px; font-size: 0.85rem;">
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
                <p style="font-size: 0.9rem; line-height: 1.6; color: var(--text-secondary); margin-bottom: 20px; background: rgba(59, 130, 246, 0.05); padding: 12px 16px; border-radius: 8px; border-left: 3px solid var(--primary);">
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
                    <div style="background: rgba(225, 29, 72, 0.08); padding: 14px; border-radius: 8px; border-left: 4px solid #e11d48;">
                        <strong style="color: #e11d48; display: block; margin-bottom: 4px;">Expected Result:</strong>
                        <span style="font-size: 0.86rem; color: var(--text-secondary);">API returns 200 OK with updated cart total and discount breakdown.</span>
                    </div>
                    <div style="background: rgba(16, 185, 129, 0.08); padding: 14px; border-radius: 8px; border-left: 4px solid #10b981;">
                        <strong style="color: #10b981; display: block; margin-bottom: 4px;">Actual Result:</strong>
                        <span style="font-size: 0.86rem; color: var(--text-secondary);">API returns HTTP 500 error payload; cart freezes without user feedback.</span>
                    </div>
                </div>

                <h4 style="color: var(--primary); margin-bottom: 8px;">Attachment &amp; Payload Logs:</h4>
                <div style="background: #0f172a; color: #38bdf8; padding: 12px 16px; border-radius: 8px; font-family: monospace; font-size: 0.82rem; line-height: 1.5; overflow-x: auto;">
                    POST /api/v2/cart/apply-coupon -> { "coupon": "SUMMER50" } <br>
                    Response: { "status": 500, "error": "NullPointerInCouponDiscountCalculator.java:42" }
                </div>
            </div>
        `;
        modalContainer.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });

    document.querySelectorAll('.project-card-v2').forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project');
            const data = projectData[projectId];

            if (data) {
                modalBody.innerHTML = `
                    <h2 style="margin-bottom: 20px; color: var(--primary);">${data.title}</h2>
                    <div style="line-height: 1.6; color: var(--text-primary);">${data.content}</div>
                `;
                modalContainer.style.display = 'flex';
                document.body.style.overflow = 'hidden'; // Prevent scroll
            }
        });
    });

    closeModal?.addEventListener('click', () => {
        modalContainer.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable scroll
    });

    window.addEventListener('click', (e) => {
        if (e.target === modalContainer) {
            modalContainer.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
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