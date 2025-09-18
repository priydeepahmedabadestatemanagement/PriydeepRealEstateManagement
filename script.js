// Mobile nav, smooth scroll, reveal animations, counters, parallax, and ripple effect
document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    // Accessible toggle for mobile nav (defensive)
    if (burger) {
        try {
            burger.addEventListener('click', () => {
                const expanded = burger.getAttribute('aria-expanded') === 'true';
                burger.setAttribute('aria-expanded', String(!expanded));
                if (nav) nav.classList.toggle('nav-active');
                burger.classList.toggle('toggle');

                navLinks.forEach((link, index) => {
                    try {
                        link.style.animation = link.style.animation ? '' : `navLinkFade 0.45s ease forwards ${index / 8 + 0.12}s`;
                    } catch (err) {
                        // ignore individual link animation errors
                        console.warn('nav link animation error', err);
                    }
                });
            });
        } catch (err) {
            console.warn('burger init failed', err);
        }
    } else {
        console.info('No .burger element found — mobile nav toggle disabled');
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            const href = a.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Reveal on scroll using IntersectionObserver (defensive)
    try {
        const reveals = document.querySelectorAll('.reveal');
        if (reveals && reveals.length) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('show');
                        try { observer.unobserve(entry.target); } catch(e){}
                    }
                });
            }, { threshold: 0.15 });
            reveals.forEach(r => observer.observe(r));
        }
    } catch (err) { console.warn('reveal observer failed', err); }

    // Animated counters (defensive)
    try {
        const counters = document.querySelectorAll('.stat-number');
        const runCounter = (el) => {
            const target = +el.dataset.target || 0;
            if (!target) { el.textContent = target; return; }
            const duration = 1400;
            let start = 0;
            const stepTime = Math.max(20, Math.floor(duration / target));
            const step = () => {
                start += Math.ceil(target / (duration / stepTime));
                if (start >= target) {
                    el.textContent = target;
                } else {
                    el.textContent = start;
                    setTimeout(step, stepTime);
                }
            };
            step();
        };

        const hero = document.querySelector('.hero');
        if (hero && counters && counters.length) {
            const heroObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        counters.forEach(c => runCounter(c));
                        try { heroObserver.unobserve(hero); } catch(e){}
                    }
                });
            }, { threshold: 0.3 });
            heroObserver.observe(hero);
        }
    } catch (err) { console.warn('counters failed', err); }

    // Parallax subtle movement for hero overlay
    // Parallax subtle movement for hero overlay (defensive)
    try {
        const heroOverlay = document.querySelector('.hero-overlay');
        let lastScroll = 0;
        let rafPending = false;
        function onScroll(){
            lastScroll = window.scrollY || window.pageYOffset;
            if (rafPending) return;
            rafPending = true;
            requestAnimationFrame(() => {
                if (heroOverlay) heroOverlay.style.transform = `translateY(${lastScroll * 0.04}px) scale(1.04)`;
                rafPending = false;
            });
        }
        window.addEventListener('scroll', onScroll, { passive: true });
    } catch (err) { console.warn('parallax init failed', err); }

    // Ripple effect for buttons with .ripple
    // Ripple effect for buttons with .ripple (defensive)
    try {
        function createRipple(e) {
            const btn = e.currentTarget;
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            btn.style.setProperty('--x', `${x - 50}px`);
            btn.style.setProperty('--y', `${y - 50}px`);
            btn.classList.remove('animate');
            // Force reflow
            // eslint-disable-next-line no-unused-expressions
            btn.offsetWidth;
            btn.classList.add('animate');
            setTimeout(() => btn.classList.remove('animate'), 600);
        }
        const rippleBtns = document.querySelectorAll('.btn.ripple');
        if (rippleBtns && rippleBtns.length) rippleBtns.forEach(b => b.addEventListener('click', createRipple));
    } catch (err) { console.warn('ripple init failed', err); }

    // Make listing cards clickable: if a link with target _blank present, open it
    // Listing items: clickable and tilt (defensive)
    try {
        const listingCards = document.querySelectorAll('.listing-item');
        if (listingCards && listingCards.length) {
            listingCards.forEach(card => {
                try {
                    card.setAttribute('tabindex', '0');
                    // wrap inner content for tilt animation
                    if (!card.querySelector('.tilt-inner')){
                        const inner = document.createElement('div');
                        inner.className = 'tilt-inner';
                        while (card.firstChild) inner.appendChild(card.firstChild);
                        card.appendChild(inner);
                    }
                    card.addEventListener('click', (e) => {
                        // don't override clicks on actual links or buttons inside
                        if (e.target.closest('a') || e.target.closest('button')) return;
                        const link = card.querySelector('a[href*="maps.app"]');
                        if (link) window.open(link.href, '_blank', 'noopener');
                    });
                    card.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            const link = card.querySelector('a[href*="maps.app"]');
                            if (link) window.open(link.href, '_blank', 'noopener');
                        }
                    });
                    // Tilt effect on pointer movement (opt-in via data-tilt attribute)
                    if (card.hasAttribute('data-tilt')){
                        const inner = card.querySelector('.tilt-inner');
                        card.addEventListener('pointermove', (ev) => {
                            const r = card.getBoundingClientRect();
                            if (!r.width || !r.height) return;
                            const px = (ev.clientX - r.left) / r.width;
                            const py = (ev.clientY - r.top) / r.height;
                            const rx = (py - 0.5) * 8; // rotateX
                            const ry = (px - 0.5) * -10; // rotateY
                            inner.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
                        });
                        card.addEventListener('pointerleave', () => {
                            const inner = card.querySelector('.tilt-inner');
                            if (inner) inner.style.transform = '';
                        });
                    }
                } catch (err) {
                    console.warn('listing card init failed', err);
                }
            });
        }
    } catch (err) { console.warn('listing items failed', err); }

    /* Simple client-side search for listings */
    const heroSearchBtn = document.getElementById('heroSearch');
    const searchInput = document.querySelector('.search-bar input');
    const listingGrid = document.querySelector('.listing-grid');
    const listingItems = Array.from(document.querySelectorAll('.listing-item'));

    function normalizeText(s){ return (s||'').toString().toLowerCase().normalize(); }

    function performSearch(){
        const q = normalizeText(searchInput.value.trim());
        if (!q) {
            // show all
            listingItems.forEach(it => it.style.display = 'flex');
            return;
        }
        let any = false;
        listingItems.forEach(it => {
            const title = normalizeText(it.querySelector('h3')?.textContent);
            const loc = normalizeText(it.querySelector('a')?.textContent);
            const txt = title + ' ' + loc + ' ' + normalizeText(it.textContent);
            if (txt.indexOf(q) !== -1) {
                it.style.display = 'flex';
                any = true;
            } else {
                it.style.display = 'none';
            }
        });
        if (!any) {
            // show a tiny no-results indicator
            const no = document.querySelector('.no-results');
            if (!no) {
                const nr = document.createElement('div');
                nr.className = 'no-results container';
                nr.textContent = 'No listings match your search.';
                nr.style.padding = '12px'; nr.style.color = '#b44'; nr.style.fontWeight='700'; nr.style.textAlign='center';
                listingGrid.parentNode.insertBefore(nr, listingGrid.nextSibling);
                setTimeout(()=>{ nr.remove(); }, 3000);
            }
        }
        // scroll to first visible result
        const first = listingItems.find(it => it.style.display !== 'none');
        if (first) first.scrollIntoView({behavior:'smooth', block:'center'});
    }

    if (heroSearchBtn && searchInput){
        heroSearchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keydown', (e)=>{ if (e.key === 'Enter') performSearch(); });
    }

    /* Stagger reveal elements: apply small incremental delays for nicer entrance */
    (function staggerReveals(){
        const items = Array.from(document.querySelectorAll('.reveal'));
        items.forEach((it, idx) => {
            const delay = idx * 90; // ms
            it.style.setProperty('--reveal-delay', `${delay}ms`);
            // ensure the observer adds .show when intersecting (existing observer handles it)
        });
    })();
});

// Contact form handling: optional Google Form POST or mailto fallback
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('cf-status');

    if (!form) return;

    // CONFIGURATION: If you create a Google Form, copy the form's action URL
    // (the form's `action` attribute when you inspect the HTML) and the
    // entry IDs for each field. Example mapping below:
    // const GOOGLE_FORM_ACTION = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse';
    // const GOOGLE_FORM_FIELDS = {
    //   name: 'entry.1234567890',
    //   email: 'entry.0987654321',
    //   phone: 'entry.1122334455',
    //   message: 'entry.5566778899'
    // };
    // If you don't want to use Google Forms, leave GOOGLE_FORM_ACTION = null
    const GOOGLE_FORM_ACTION = null;
    const GOOGLE_FORM_FIELDS = {};

    const sendMailToOwner = (data) => {
        // mailto fallback pre-fills an email to the provided address
        const to = 'bharuchatirth1794@gmail.com';
        const subject = encodeURIComponent('New enquiry from website');
        const bodyLines = [
            `Name: ${data.name || ''}`,
            `Email: ${data.email || ''}`,
            `Phone: ${data.phone || ''}`,
            '',
            `Message:`,
            `${data.message || ''}`
        ];
        const body = encodeURIComponent(bodyLines.join('\n'));
        // open default mail client
        window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = {
            name: document.getElementById('cf-name').value.trim(),
            email: document.getElementById('cf-email').value.trim(),
            phone: document.getElementById('cf-phone').value.trim(),
            message: document.getElementById('cf-message').value.trim()
        };

        // Basic validation
        if (!formData.name || !formData.email || !formData.message) {
            status.textContent = 'Please fill in your name, email and message.';
            status.style.color = 'crimson';
            return;
        }

        // Disable submit while processing
        const submitBtn = document.getElementById('cf-submit');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        if (GOOGLE_FORM_ACTION) {
            // Build payload matching Google Form field entry IDs
            const payload = new URLSearchParams();
            Object.keys(GOOGLE_FORM_FIELDS).forEach(k => {
                const entryName = GOOGLE_FORM_FIELDS[k];
                if (entryName) payload.append(entryName, formData[k] || '');
            });

            fetch(GOOGLE_FORM_ACTION, {
                method: 'POST',
                mode: 'no-cors', // Google Forms requires no-cors for direct form posts from client
                body: payload
            }).then(() => {
                status.textContent = 'Thanks! Your enquiry was submitted.';
                status.style.color = 'green';
                form.reset();
            }).catch((err) => {
                console.error('Google Form post failed', err);
                status.textContent = 'Submission failed — using email fallback.';
                status.style.color = 'crimson';
                sendMailToOwner(formData);
            }).finally(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
            });
        } else {
            // No Google Form configured: use mailto fallback to owner email
            status.textContent = 'Opening your email client to send the enquiry...';
            status.style.color = 'black';
            sendMailToOwner(formData);
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
            form.reset();
        }
    });
});
