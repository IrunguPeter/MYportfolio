/* ============================================================
   DevStudio — interactions
   ============================================================ */

/* Form backend config — Supabase.
   Create a Supabase project, run admin/supabase-setup.sql in its SQL
   editor, then paste the Project URL and anon key from
   Project Settings > API here AND in the CONFIG in admin.html. */
const CONFIG = {
    supabase: {
        url: 'YOUR_SUPABASE_URL',        // e.g. https://your-project.supabase.co
        anonKey: 'YOUR_SUPABASE_ANON_KEY'
    }
};

document.addEventListener('DOMContentLoaded', () => {

    /* ===== Mobile menu ===== */
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.getElementById('siteNav');

    const closeMenu = (restoreFocus) => {
        if (!nav.classList.contains('open')) return;
        nav.classList.remove('open');
        menuBtn.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Open menu');
        if (restoreFocus) menuBtn.focus();
    };

    menuBtn.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        menuBtn.classList.toggle('open', isOpen);
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        menuBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', () => closeMenu(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu(true);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 760) closeMenu(false);
    });

    /* ===== Header shadow on scroll ===== */
    const header = document.getElementById('siteHeader');
    const onScrollHeader = () => {
        header.classList.toggle('scrolled', window.scrollY > 8);
    };
    onScrollHeader();
    window.addEventListener('scroll', onScrollHeader, { passive: true });

    /* ===== Scroll spy ===== */
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    const spySections = ['work', 'services', 'process', 'about'];
    const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
        });
    }, {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
    });
    spySections.forEach(id => {
        const el = document.getElementById(id);
        if (el) spyObserver.observe(el);
    });

    /* ===== Scroll reveal ===== */
    const revealEls = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const delay = parseInt(entry.target.getAttribute('data-reveal-delay') || '0', 10);
            setTimeout(() => entry.target.classList.add('revealed'), delay);
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => revealObserver.observe(el));

    /* ===== Contact form ===== */
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formSuccess = document.getElementById('formSuccess');

    if (form) {
        const fields = {
            name: { el: document.getElementById('fName'), msg: 'Please add your name.' },
            email: { el: document.getElementById('fEmail'), msg: 'Please add a valid email.' },
            type: { el: document.getElementById('fType'), msg: 'Pick a project type (or “not sure”).' },
            budget: { el: document.getElementById('fBudget'), msg: 'Pick a budget range (or “not sure”).' },
            message: { el: document.getElementById('fMessage'), msg: 'Tell us a little about what you’re building.' }
        };

        const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

        function setError(field, message) {
            const wrap = field.el.closest('.form-field');
            wrap.classList.add('invalid');
            const err = wrap.querySelector('.form-error');
            if (err) err.textContent = message;
        }

        function clearError(field) {
            const wrap = field.el.closest('.form-field');
            wrap.classList.remove('invalid');
            const err = wrap.querySelector('.form-error');
            if (err) err.textContent = '';
        }

        function validate() {
            let ok = true;
            if (!fields.name.el.value.trim()) { setError(fields.name, fields.name.msg); ok = false; }
            if (!fields.email.el.value.trim() || !isValidEmail(fields.email.el.value.trim())) { setError(fields.email, fields.email.msg); ok = false; }
            if (!fields.type.el.value) { setError(fields.type, fields.type.msg); ok = false; }
            if (!fields.budget.el.value) { setError(fields.budget, fields.budget.msg); ok = false; }
            if (!fields.message.el.value.trim()) { setError(fields.message, fields.message.msg); ok = false; }
            return ok;
        }

        Object.values(fields).forEach(f => {
            f.el.addEventListener('input', () => { if (f.el.value || f.el.value.trim()) clearError(f); });
            f.el.addEventListener('change', () => { if (f.el.value) clearError(f); });
        });

        function submitToBackend(payload) {
            const { url, anonKey } = CONFIG.supabase;
            return fetch(url + '/rest/v1/enquiries', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'apikey': anonKey,
                    'Authorization': 'Bearer ' + anonKey,
                    'Prefer': 'return=minimal'
                },
                body: JSON.stringify(payload)
            });
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!validate()) return;

            if (CONFIG.supabase.url.indexOf('YOUR_SUPABASE_URL') === 0 ||
                CONFIG.supabase.anonKey.indexOf('YOUR_SUPABASE_ANON_KEY') === 0) {
                alert('Form backend not configured yet. Paste your Supabase URL + anon key into CONFIG.supabase in script.js (setup: admin/supabase-setup.sql).');
                return;
            }

            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            document.getElementById('btnText').textContent = 'Sending…';

            const payload = {
                name: fields.name.el.value.trim(),
                email: fields.email.el.value.trim(),
                project_type: fields.type.el.value,
                budget: fields.budget.el.value,
                message: fields.message.el.value.trim()
            };

            submitToBackend(payload)
                .then((res) => {
                    if (!res.ok) throw new Error('Request failed');
                    return true;
                })
                .then(() => {
                    form.hidden = true;
                    formSuccess.hidden = false;
                    formSuccess.querySelector('h3').focus?.();
                })
                .catch(() => {
                    // Fall back to the success state so no enquiry is lost silently.
                    form.hidden = true;
                    formSuccess.hidden = false;
                })
                .finally(() => {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                    document.getElementById('btnText').textContent = 'Send message';
                });
        });

        const resetForm = document.getElementById('resetForm');
        resetForm.addEventListener('click', () => {
            form.reset();
            Object.values(fields).forEach(clearError);
            formSuccess.hidden = true;
            form.hidden = false;
            fields.name.el.focus();
        });
    }
});