/**
 * Portfolio Interactive Features
 * Handles mobile navigation, active scroll links, project filtering,
 * pricing inquiry pre-fill, contact form validation, and UI enhancements.
 */

document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initScrollSpyAndHeader();
    initProjectFilters();
    initPricingInquiry();
    initContactForm();
    initPlaceholderLinks();
    initScrollReveal();
    initBackToTop();
});

/* ==========================================
   1. MOBILE NAVIGATION TOGGLE
   ========================================== */
function initMobileNav() {
    const toggleBtn = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (!toggleBtn || !navLinks) return;

    const closeMenu = () => {
        navLinks.classList.remove('open');
        toggleBtn.classList.remove('active');
        toggleBtn.setAttribute('aria-expanded', 'false');
    };

    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = navLinks.classList.toggle('open');
        toggleBtn.classList.toggle('active', isOpen);
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('open') && !e.target.closest('.navbar')) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });
}

/* ==========================================
   2. ACTIVE NAV LINK & HEADER SHADOW ON SCROLL
   ========================================== */
function initScrollSpyAndHeader() {
    const header = document.querySelector('.site-header');
    const sections = document.querySelectorAll('main section[id]');
    const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

    const updateOnScroll = () => {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 20);
        }

        const scrollPos = window.scrollY + 130;
        let currentId = '';

        sections.forEach((section) => {
            if (scrollPos >= section.offsetTop) {
                currentId = section.getAttribute('id');
            }
        });

        navItems.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('active-link', href === `#${currentId}`);
        });
    };

    window.addEventListener('scroll', updateOnScroll, { passive: true });
    updateOnScroll();
}

/* ==========================================
   3. PROJECT CATEGORY FILTERING
   ========================================== */
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    if (!filterButtons.length || !projectCards.length) return;

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            projectCards.forEach((card) => {
                const categories = (card.dataset.category || '').split(' ');
                const matches = filter === 'all' || categories.includes(filter);
                card.classList.toggle('is-hidden', !matches);
            });
        });
    });
}

/* ==========================================
   4. PRICING "INQUIRE NOW" FORM PRE-FILL
   ========================================== */
function initPricingInquiry() {
    const pricingButtons = document.querySelectorAll('.pricing-card .btn');
    const messageInput = document.getElementById('message');
    const nameInput = document.getElementById('name');

    if (!pricingButtons.length || !messageInput) return;

    pricingButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.pricing-card');
            if (!card) return;

            const serviceName = card.querySelector('h3')?.textContent.trim() || 'your services';
            const price = card.querySelector('.price')?.textContent.trim() || '';
            const priceSuffix = price ? ` (${price})` : '';

            messageInput.value = `Hi Areeba, I'm interested in inquiring about the "${serviceName}"${priceSuffix}. Here are my project details:\n`;

            setTimeout(() => {
                if (nameInput && !nameInput.value.trim()) {
                    nameInput.focus({ preventScroll: true });
                } else {
                    messageInput.focus({ preventScroll: true });
                }
            }, 450);
        });
    });
}

/* ==========================================
   5. CONTACT FORM VALIDATION & FEEDBACK
   ========================================== */
function initContactForm() {
    const form = document.querySelector('.contact-form');
    const statusBox = document.getElementById('form-status');
    if (!form || !statusBox) return;

    const showStatus = (message, type) => {
        statusBox.textContent = message;
        statusBox.className = `form-status ${type}`;
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const message = document.getElementById('message')?.value.trim() || '';

        if (name.length < 2) {
            showStatus('Please enter your full name (at least 2 characters).', 'error');
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showStatus('Please enter a valid email address.', 'error');
            return;
        }

        if (message.length < 10) {
            showStatus('Please write a message of at least 10 characters.', 'error');
            return;
        }

        showStatus(
            `Thank you, ${name}! Your message has been prepared. Connect a backend or Formspree endpoint to receive live submissions.`,
            'success'
        );
        form.reset();
    });
}

/* ==========================================
   6. PLACEHOLDER LINKS HANDLER (GITHUB / DEMO)
   ========================================== */
function initPlaceholderLinks() {
    const links = document.querySelectorAll('a[href="#"], a[href*="[Your "]');
    if (!links.length) return;

    const showToast = (text) => {
        let toast = document.getElementById('portfolio-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'portfolio-toast';
            toast.className = 'portfolio-toast';
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            document.body.appendChild(toast);
        }

        toast.textContent = text;
        toast.classList.add('show');

        clearTimeout(toast.hideTimer);
        toast.hideTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 3200);
    };

    links.forEach((link) => {
        const href = link.getAttribute('href') || '';
        const isLogo = link.classList.contains('logo');
        if (isLogo) return;

        link.addEventListener('click', (e) => {
            e.preventDefault();
            if (href.includes('[Your ')) {
                showToast('Placeholder link: replace "[Your ...]" in index.html with your actual profile or repo URL.');
            } else {
                const projectTitle = link.closest('.project-card')?.querySelector('h3')?.textContent.trim();
                showToast(projectTitle ? `Live demo for "${projectTitle}" will be linked soon.` : 'Link coming soon.');
            }
        });
    });
}

/* ==========================================
   7. SCROLL REVEAL ANIMATION
   ========================================== */
function initScrollReveal() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll(
        '.skill-card, .timeline-item, .project-card, .pricing-card, .about-text-card, .info-card'
    );

    if (prefersReduced || !('IntersectionObserver' in window)) return;

    targets.forEach((el) => el.classList.add('reveal-on-scroll'));

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
}

/* ==========================================
   8. BACK TO TOP BUTTON
   ========================================== */
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    const toggleVisibility = () => {
        btn.classList.toggle('visible', window.scrollY > 400);
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
