(function() {
    'use strict';

    // ---------- TYPING EFFECT ----------
    const words = ['MERN Stack Developer', 'CSE Student', 'Full-stack Dev', 'Problem Solver'];
    let wordIndex = 0,
        charIndex = 0,
        isDeleting = false;
    const typingEl = document.getElementById('typingText');

    function typeEffect() {
        const current = words[wordIndex];
        if (isDeleting) {
            typingEl.textContent = current.substring(0, charIndex--);
            if (charIndex < 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                setTimeout(typeEffect, 400);
                return;
            }
            setTimeout(typeEffect, 50);
        } else {
            typingEl.textContent = current.substring(0, charIndex++);
            if (charIndex > current.length) {
                isDeleting = true;
                setTimeout(typeEffect, 600);
                return;
            }
            setTimeout(typeEffect, 90);
        }
    }
    typeEffect();

    // ---------- SCROLL REVEAL (Intersection Observer) ----------
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });
    reveals.forEach(el => revealObserver.observe(el));

    // ---------- BACK TO TOP ----------
    const backBtn = document.getElementById('backTop');
    backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ---------- ACTIVE NAV HIGHLIGHT ----------
    const navLinks = document.querySelectorAll('.nav-links a');
    const sectionIds = ['home', 'about', 'skills', 'projects', 'education', 'profiles', 'contact'];

    function updateActiveNav() {
        let currentId = '';
        sectionIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                const rect = el.getBoundingClientRect();
                if (rect.top <= 120) currentId = id;
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentId) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);
    window.addEventListener('load', updateActiveNav);

    // ---------- CONTACT FORM (simple alert) ----------
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you, Sifat! Your message has been sent (demo).');
        this.reset();
    });

})();