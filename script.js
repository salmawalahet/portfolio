/* =============================================
   Het Salmawala Portfolio — JavaScript
   GSAP Animations + Interactions
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
    // ——— Mobile Navigation ———
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile nav when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ——— Navbar Scroll Effect ———
    const navbar = document.getElementById('navbar');
    let lastScrollY = 0;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScrollY = currentScrollY;
    }, { passive: true });

    // ——— Active Nav Link Tracking ———
    const sections = document.querySelectorAll('.section, .hero');
    const navLinkElements = document.querySelectorAll('.nav-links a');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinkElements.forEach(link => {
                    link.style.color = '';
                    if (link.getAttribute('href') === `#${id}`) {
                        link.style.color = 'var(--accent)';
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));

    // ——— GSAP Animations ———
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Respect reduced motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            // Just reveal everything instantly
            gsap.set('.hero-pill, .hero-name, .hero-rotator, .hero-subtitle, .hero-actions, .hero-contact, .hero-stats, .hero-portrait-wrap', {
                opacity: 1
            });
            return;
        }

        // ——— Hero Entrance ———
        const heroTl = gsap.timeline({ delay: 0.15 });

        heroTl
            .to('.hero-pill', {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: 'power2.out'
            })
            .fromTo('.hero-name', {
                opacity: 0,
                y: 22,
                clipPath: 'inset(100% 0 0 0)'
            }, {
                opacity: 1,
                y: 0,
                clipPath: 'inset(0% 0 0 0)',
                duration: 0.65,
                ease: 'power3.out'
            }, '-=0.2')
            .to('.hero-rotator', {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: 'power2.out'
            }, '-=0.35')
            .to('.hero-subtitle', {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: 'power2.out'
            }, '-=0.3')
            .to('.hero-actions', {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: 'power2.out'
            }, '-=0.2')
            .to('.hero-contact', {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: 'power2.out'
            }, '-=0.25')
            .to('.hero-stats', {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: 'power2.out'
            }, '-=0.2')
            .to('.hero-portrait-wrap', {
                opacity: 1,
                y: 0,
                duration: 0.65,
                ease: 'power2.out'
            }, 0.3);

        // Set initial states for hero elements that use "to" tweens
        gsap.set('.hero-pill', { opacity: 0, y: 14 });
        gsap.set('.hero-rotator', { opacity: 0, y: 14 });
        gsap.set('.hero-subtitle', { opacity: 0, y: 14 });
        gsap.set('.hero-actions', { opacity: 0, y: 14 });
        gsap.set('.hero-contact', { opacity: 0, y: 14 });
        gsap.set('.hero-stats', { opacity: 0, y: 14 });
        gsap.set('.hero-portrait-wrap', { opacity: 0, y: 20 });

        // ——— Stat Counter Animation ———
        document.querySelectorAll('.stat-number').forEach(el => {
            const target = parseFloat(el.dataset.target);
            const isDecimal = target % 1 !== 0;

            gsap.to(el, {
                textContent: target,
                duration: 1.5,
                delay: 1.2,
                ease: 'power2.out',
                snap: isDecimal ? { textContent: 0.01 } : { textContent: 1 },
                onUpdate: function() {
                    if (isDecimal) {
                        el.textContent = parseFloat(el.textContent).toFixed(2);
                    }
                }
            });
        });

        // ——— Section Pills ———
        gsap.utils.toArray('.section-pill').forEach(label => {
            gsap.fromTo(label, {
                opacity: 0,
                y: 12
            }, {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                    trigger: label,
                    start: 'top 92%',
                    once: true
                }
            });
        });

        // ——— Section Headings ———
        gsap.utils.toArray('.section-heading').forEach(heading => {
            gsap.fromTo(heading, {
                opacity: 0,
                y: 24
            }, {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                    trigger: heading,
                    start: 'top 92%',
                    once: true
                }
            });
        });

        // ——— About Bento ———
        gsap.fromTo('.about-dark-card', {
            opacity: 0,
            y: 24
        }, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '.about-bento',
                start: 'top 90%',
                once: true
            }
        });

        gsap.fromTo('.about-bio-card', {
            opacity: 0,
            y: 24
        }, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '.about-bento',
                start: 'top 90%',
                once: true
            }
        });

        gsap.fromTo('.highlight-item', {
            opacity: 0,
            y: 16
        }, {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '.about-highlights',
                start: 'top 92%',
                once: true
            }
        });

        // ——— Timeline Items ———
        gsap.utils.toArray('.timeline-item').forEach(item => {
            gsap.fromTo(item, {
                opacity: 0,
                y: 24
            }, {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 92%',
                    once: true
                }
            });
        });

        // ——— Project Cards ———
        gsap.fromTo('.project-card', {
            opacity: 0,
            scale: 0.95,
            y: 20
        }, {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.5,
            stagger: {
                each: 0.08,
                from: 'start'
            },
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '.projects-grid',
                start: 'top 92%',
                once: true
            }
        });

        // ——— Skill Groups ———
        gsap.fromTo('.skill-group', {
            opacity: 0,
            y: 20
        }, {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: {
                each: 0.06,
                from: 'start',
                grid: 'auto'
            },
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '.skills-grid',
                start: 'top 92%',
                once: true
            }
        });

        // ——— Education ———
        gsap.fromTo('.edu-main', {
            opacity: 0,
            x: -20
        }, {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '.edu-grid',
                start: 'top 90%',
                once: true
            }
        });

        gsap.fromTo('.cert-card', {
            opacity: 0,
            x: 20
        }, {
            opacity: 1,
            x: 0,
            duration: 0.4,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '.edu-grid',
                start: 'top 90%',
                once: true
            }
        });

        // ——— Contact ———
        gsap.fromTo('.contact-link', {
            opacity: 0,
            y: 16
        }, {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '#contact',
                start: 'top 90%',
                once: true
            }
        });

        window.addEventListener('load', () => {
            ScrollTrigger.refresh();
        });
    } else {
        // Fallback: reveal everything if GSAP isn't loaded
        document.querySelectorAll('.hero-pill, .hero-name, .hero-rotator, .hero-subtitle, .hero-actions, .hero-contact, .hero-stats, .hero-portrait-wrap').forEach(el => {
            el.style.opacity = '1';
        });
    }

    // ——— Rotating Role Text (respects reduced motion) ———
    const typedRoleEl = document.getElementById('hero-typed-role');
    if (typedRoleEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const roles = [
            'ML Forecasting Systems',
            'LLM Agents & Automation',
            'Computer Vision Models',
            'Full-Stack AI Apps'
        ];
        let roleIndex = 0;
        setInterval(() => {
            roleIndex = (roleIndex + 1) % roles.length;
            typedRoleEl.style.opacity = '0';
            setTimeout(() => {
                typedRoleEl.textContent = roles[roleIndex];
                typedRoleEl.style.opacity = '1';
            }, 220);
        }, 3200);
    }

    // ——— Smooth Scroll for Anchor Links ———
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
