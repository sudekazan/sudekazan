// ============================================================
//  SUDE KAZAN — Portfolio Shared Script
//  Features: navbar scroll, hamburger, active link,
//            fade-up animations, typing effect,
//            dark/light theme toggle, TR/EN language toggle,
//            contact form validation
// ============================================================

(function () {

    const html = document.documentElement;
    const T = window.TRANSLATIONS || {};
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // localStorage can throw (private mode, file/data URLs); never let it break the page
    const store = {
        get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
        set(key, val) { try { localStorage.setItem(key, val); } catch (e) { /* ignore */ } },
    };

    const ICON_ATTRS = 'class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    const ICONS = {
        moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
        loader: '<path d="M21 12a9 9 0 1 1-6.22-8.56"/>',
    };
    const icon = name => `<svg ${ICON_ATTRS}>${ICONS[name]}</svg>`;

    let currentLang = store.get('sk-lang') || 'tr';
    const t = (ns, key, fallback) => (T[ns] && T[ns][key] && T[ns][key][currentLang]) || fallback;

    /* ─────────────────────────────────────────
       1. THEME TOGGLE (dark / light)
    ───────────────────────────────────────── */
    const themeBtn = document.getElementById('theme-toggle');
    const THEME_KEY = 'sk-theme';
    let currentTheme = store.get(THEME_KEY) || 'dark';

    function applyTheme(theme) {
        currentTheme = theme;
        if (theme === 'light') {
            html.setAttribute('data-theme', 'light');
            if (themeBtn) themeBtn.innerHTML = icon('sun');
        } else {
            html.removeAttribute('data-theme');
            if (themeBtn) themeBtn.innerHTML = icon('moon');
        }
        store.set(THEME_KEY, theme);
    }

    applyTheme(currentTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
    }

    /* ─────────────────────────────────────────
       2. LANGUAGE TOGGLE (tr / en)
    ───────────────────────────────────────── */
    const langBtn = document.getElementById('lang-toggle');
    const LANG_KEY = 'sk-lang';
    const langListeners = [];

    function lookup(key) {
        const [ns, k] = key.split('.');
        const entry = T[ns] && T[ns][k];
        return entry ? entry[currentLang] : undefined;
    }

    function applyLang(lang) {
        currentLang = lang;
        if (langBtn) langBtn.textContent = lang === 'tr' ? 'EN' : 'TR';
        store.set(LANG_KEY, lang);

        // Use innerHTML for strings that may contain HTML tags (<span>, <strong>…)
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const val = lookup(el.getAttribute('data-i18n'));
            if (val !== undefined) el.innerHTML = val;
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const val = lookup(el.getAttribute('data-i18n-placeholder'));
            if (val !== undefined) el.setAttribute('placeholder', val);
        });
        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const val = lookup(el.getAttribute('data-i18n-aria'));
            if (val !== undefined) el.setAttribute('aria-label', val);
        });

        html.setAttribute('lang', lang === 'tr' ? 'tr' : 'en');
        langListeners.forEach(fn => fn(lang));
    }

    applyLang(currentLang);

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            applyLang(currentLang === 'tr' ? 'en' : 'tr');
        });
    }

    /* ─────────────────────────────────────────
       3. NAVBAR — scroll state
    ───────────────────────────────────────── */
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 20);
        }, { passive: true });
    }

    /* ─────────────────────────────────────────
       4. HAMBURGER MENU
    ───────────────────────────────────────── */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        const setOpen = open => {
            hamburger.classList.toggle('open', open);
            navLinks.classList.toggle('open', open);
            hamburger.setAttribute('aria-expanded', String(open));
        };
        hamburger.addEventListener('click', () => setOpen(!navLinks.classList.contains('open')));
        navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
        document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    }

    /* ─────────────────────────────────────────
       5. ACTIVE NAV LINK
    ───────────────────────────────────────── */
    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(a => {
        if (a.getAttribute('href') === page) {
            a.classList.add('active');
            a.setAttribute('aria-current', 'page');
        }
    });

    /* ─────────────────────────────────────────
       6. SCROLL FADE-UP ANIMATIONS
    ───────────────────────────────────────── */
    const fadeEls = document.querySelectorAll('.fade-up');
    if (reduceMotion || !('IntersectionObserver' in window)) {
        fadeEls.forEach(el => el.classList.add('visible'));
    } else {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(e => {
                    if (e.isIntersecting) {
                        e.target.classList.add('visible');
                        observer.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        fadeEls.forEach(el => observer.observe(el));
    }

    /* ─────────────────────────────────────────
       7. TYPING EFFECT (hero page)
    ───────────────────────────────────────── */
    const typingEl = document.getElementById('typing-text');
    if (typingEl) {
        const phrases = () => t('index', 'typingPhrases', ['Yazılım Mühendisi']);

        if (reduceMotion) {
            // Show a static phrase instead of animating
            const showStatic = () => { typingEl.textContent = phrases()[0]; };
            showStatic();
            langListeners.push(showStatic);
        } else {
            let phraseIdx = 0, charIdx = 0, deleting = false;
            const type = () => {
                const list = phrases();
                if (phraseIdx >= list.length) phraseIdx = 0;
                const current = list[phraseIdx];
                typingEl.textContent = current.substring(0, charIdx);
                if (!deleting) {
                    charIdx++;
                    if (charIdx > current.length) { deleting = true; setTimeout(type, 1500); return; }
                } else {
                    charIdx--;
                    if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % list.length; }
                }
                setTimeout(type, deleting ? 50 : 90);
            };
            type();
        }
    }

    /* ─────────────────────────────────────────
       8. CONTACT FORM
    ───────────────────────────────────────── */
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let valid = true;

            form.querySelectorAll('[required]').forEach(field => {
                const err = field.parentElement.querySelector('.form-error');
                if (!field.value.trim()) {
                    if (err) { err.style.display = 'block'; }
                    field.style.borderColor = '#f87171';
                    field.setAttribute('aria-invalid', 'true');
                    valid = false;
                } else {
                    if (err) err.style.display = 'none';
                    field.style.borderColor = '';
                    field.removeAttribute('aria-invalid');
                }
            });

            // Email validation
            const emailField = form.querySelector('#email');
            if (emailField && emailField.value.trim()) {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                const emailErr = emailField.parentElement.querySelector('.form-error');
                if (!re.test(emailField.value.trim())) {
                    if (emailErr) {
                        emailErr.textContent = t('contact', 'errEmail', 'Lütfen geçerli bir e-posta girin.');
                        emailErr.style.display = 'block';
                    }
                    emailField.style.borderColor = '#f87171';
                    emailField.setAttribute('aria-invalid', 'true');
                    valid = false;
                }
            }

            if (!valid) {
                const firstInvalid = form.querySelector('[aria-invalid="true"]');
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            // Submit to Formspree
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = `<span class="spinner">${icon('loader')}</span> <span>${t('contact', 'sending', 'Gönderiliyor...')}</span>`;
            submitBtn.disabled = true;

            const formError = document.getElementById('form-send-error');
            if (formError) formError.style.display = 'none';

            fetch(form.action, {
                method: form.method,
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            }).then(response => {
                if (response.ok) {
                    const success = document.getElementById('form-success');
                    if (success) {
                        success.style.display = 'flex';
                        form.reset();
                        setTimeout(() => { success.style.display = 'none'; }, 5000);
                    }
                } else if (formError) {
                    formError.textContent = t('contact', 'errSend', 'Mesaj gönderilemedi. Lütfen biraz sonra tekrar deneyin.');
                    formError.style.display = 'block';
                }
            }).catch(() => {
                if (formError) {
                    formError.textContent = t('contact', 'errNetwork', 'Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.');
                    formError.style.display = 'block';
                }
            }).finally(() => {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            });
        });

        form.querySelectorAll('input, textarea').forEach(field => {
            field.addEventListener('input', () => {
                const err = field.parentElement.querySelector('.form-error');
                if (err) err.style.display = 'none';
                field.style.borderColor = '';
                field.removeAttribute('aria-invalid');
            });
        });
    }

    window.SK_READY = true;

})();
