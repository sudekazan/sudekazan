// ============================================================
//  SUDE KAZAN — Site script
//  Theme (system / light / dark), TR/EN language, nav state,
//  reveal on scroll, contact form
// ============================================================

(function () {

    const html = document.documentElement;
    const T = window.TRANSLATIONS || {};
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // localStorage can throw (private mode, file URLs); never let it break the page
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

    let currentLang = store.get('sk-lang') === 'en' ? 'en' : 'tr';
    const t = (ns, key, fallback) => (T[ns] && T[ns][key] && T[ns][key][currentLang]) || fallback;

    /* ── 1. Theme ── */
    const themeBtn = document.getElementById('theme-toggle');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
    const isDark = () => {
        const set = html.getAttribute('data-theme');
        return set ? set === 'dark' : systemDark.matches;
    };
    const syncThemeIcon = () => { if (themeBtn) themeBtn.innerHTML = icon(isDark() ? 'sun' : 'moon'); };

    syncThemeIcon();
    systemDark.addEventListener('change', syncThemeIcon);
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const next = isDark() ? 'light' : 'dark';
            html.setAttribute('data-theme', next);
            store.set('sk-theme', next);
            syncThemeIcon();
        });
    }

    /* ── 2. Language ── */
    const langBtn = document.getElementById('lang-toggle');

    function lookup(key) {
        const [ns, k] = key.split('.');
        const entry = T[ns] && T[ns][k];
        return entry ? entry[currentLang] : undefined;
    }

    function applyLang(lang) {
        currentLang = lang;
        if (langBtn) langBtn.textContent = lang === 'tr' ? 'EN' : 'TR';
        store.set('sk-lang', lang);

        // innerHTML: some strings carry markup (<span class="serif">)
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const val = lookup(el.getAttribute('data-i18n'));
            if (val !== undefined) el.innerHTML = val;
        });
        [['data-i18n-placeholder', 'placeholder'], ['data-i18n-aria', 'aria-label'], ['data-i18n-alt', 'alt']]
            .forEach(([attr, target]) => {
                document.querySelectorAll(`[${attr}]`).forEach(el => {
                    const val = lookup(el.getAttribute(attr));
                    if (val !== undefined) el.setAttribute(target, val);
                });
            });

        html.setAttribute('lang', lang);
    }

    if (currentLang !== 'tr') applyLang(currentLang);
    else if (langBtn) langBtn.textContent = 'EN';

    if (langBtn) {
        langBtn.addEventListener('click', () => applyLang(currentLang === 'tr' ? 'en' : 'tr'));
    }

    /* ── 3. Nav: border on scroll + active section ── */
    const nav = document.getElementById('nav');
    if (nav) {
        const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    if ('IntersectionObserver' in window && navLinks.length) {
        const byId = new Map(navLinks.map(a => [a.getAttribute('href').slice(1), a]));
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(e => {
                const link = byId.get(e.target.id);
                if (!link) return;
                if (e.isIntersecting) {
                    navLinks.forEach(a => { a.classList.remove('active'); a.removeAttribute('aria-current'); });
                    link.classList.add('active');
                    link.setAttribute('aria-current', 'true');
                } else {
                    link.classList.remove('active');
                    link.removeAttribute('aria-current');
                }
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        byId.forEach((_, id) => { const s = document.getElementById(id); if (s) sectionObserver.observe(s); });
    }

    /* ── 4. Reveal on scroll ── */
    const revealEls = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach(el => el.classList.add('in'));
    } else {
        const io = new IntersectionObserver(entries => entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        }), { threshold: 0.1 });
        revealEls.forEach(el => io.observe(el));
    }

    /* ── 5. Contact form ── */
    const form = document.getElementById('contact-form');
    if (form) {
        const success = document.getElementById('form-success');
        const sendError = document.getElementById('form-send-error');
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const setInvalid = (field, invalid) => {
            const err = field.parentElement.querySelector('.form-error');
            if (err) err.style.display = invalid ? 'block' : 'none';
            if (invalid) field.setAttribute('aria-invalid', 'true');
            else field.removeAttribute('aria-invalid');
        };

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let firstInvalid = null;

            form.querySelectorAll('[required]').forEach(field => {
                const value = field.value.trim();
                const invalid = !value || (field.type === 'email' && !emailRe.test(value));
                setInvalid(field, invalid);
                if (invalid && !firstInvalid) firstInvalid = field;
            });

            if (firstInvalid) { firstInvalid.focus(); return; }

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtn = submitBtn.innerHTML;
            submitBtn.innerHTML = `<span class="spinner">${icon('loader')}</span><span>${t('contact', 'sending', 'Gönderiliyor...')}</span>`;
            submitBtn.disabled = true;
            if (success) success.hidden = true;
            if (sendError) sendError.hidden = true;

            const showError = key => {
                if (!sendError) return;
                sendError.textContent = t('contact', key, '');
                sendError.hidden = false;
            };

            fetch(form.action, {
                method: form.method,
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            }).then(response => {
                if (response.ok) {
                    form.reset();
                    if (success) {
                        success.hidden = false;
                        setTimeout(() => { success.hidden = true; }, 6000);
                    }
                } else {
                    showError('errSend');
                }
            }).catch(() => showError('errNetwork'))
                .finally(() => {
                    submitBtn.innerHTML = originalBtn;
                    submitBtn.disabled = false;
                });
        });

        form.querySelectorAll('input, textarea').forEach(field => {
            field.addEventListener('input', () => setInvalid(field, false));
        });
    }

    window.SK_READY = true;

})();
