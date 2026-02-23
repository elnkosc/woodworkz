/* ===========================
   WoodWorkz — Main JavaScript
   =========================== */

(function () {
    'use strict';

    /* ---------- Header scroll effect ---------- */
    const header = document.getElementById('header');

    function onScroll() {
        if (window.scrollY > 40) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    /* ---------- Mobile nav toggle ---------- */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    navToggle.addEventListener('click', function () {
        navMenu.classList.toggle('nav__menu--open');
        navToggle.classList.toggle('nav__toggle--active');
    });

    // Close menu when a nav link is clicked
    navMenu.querySelectorAll('.nav__link').forEach(function (link) {
        link.addEventListener('click', function () {
            navMenu.classList.remove('nav__menu--open');
            navToggle.classList.remove('nav__toggle--active');
        });
    });

    /* ---------- Active nav link on scroll ---------- */
    const sections = document.querySelectorAll('section[id]');

    function highlightNav() {
        var scrollY = window.scrollY + 120;
        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');
            var link = document.querySelector('.nav__link[href="#' + id + '"]');
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    link.classList.add('nav__link--active');
                } else {
                    link.classList.remove('nav__link--active');
                }
            }
        });
    }

    window.addEventListener('scroll', highlightNav, { passive: true });

    /* ---------- Scroll-reveal animation ---------- */
    var animatedElements = document.querySelectorAll(
        '.service-card, .about__content, .contact__grid'
    );

    animatedElements.forEach(function (el) {
        el.classList.add('fade-in');
    });

    var observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in--visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    animatedElements.forEach(function (el) {
        observer.observe(el);
    });

    /* ---------- Contact form handling ---------- */
    var form = document.getElementById('contact-form');
    var feedback = document.getElementById('form-feedback');
    var modalOverlay = document.getElementById('modal-overlay');
    var modalClose = document.getElementById('modal-close');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Collect form data
        var naam = document.getElementById('naam').value.trim();
        var email = document.getElementById('email').value.trim();
        var telefoon = document.getElementById('telefoon').value.trim();
        var bericht = document.getElementById('bericht').value.trim();
        var bijlageInput = document.getElementById('bijlage');

        // Basic validation
        if (!naam || !email || !bericht) {
            showFeedback('Vul alle verplichte velden in.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showFeedback('Vul een geldig e-mailadres in.', 'error');
            return;
        }

        // File type validation
        var bijlageNaam = '';
        if (bijlageInput.files.length > 0) {
            bijlageNaam = bijlageInput.files[0].name;
            var ext = bijlageNaam.split('.').pop().toLowerCase();
            var allowedExts = ['jpg', 'jpeg', 'pdf', 'doc', 'docx', 'ppt', 'pptx'];
            if (allowedExts.indexOf(ext) === -1) {
                showFeedback('Ongeldig bestandstype. Toegestaan: JPG, PDF, DOC, DOCX, PPT, PPTX.', 'error');
                return;
            }
        }

        // Build and open mailto link
        var subject = 'Informatieformulier WoodWorkz — ' + naam;
        var body =
            'Naam: ' + naam + '\n' +
            'E-mail: ' + email + '\n' +
            'Telefoon: ' + (telefoon || 'Niet opgegeven') + '\n' +
            '\nBericht:\n' + bericht +
            (bijlageNaam ? '\n\nBijlage: ' + bijlageNaam : '');

        var mailtoLink = 'mailto:woodwork@woodworkz.nl' +
            '?subject=' + encodeURIComponent(subject) +
            '&body=' + encodeURIComponent(body);

        window.location.href = mailtoLink;

        // Reset and show success modal
        form.reset();
        showModal();
    });

    function showModal() {
        modalOverlay.classList.add('modal-overlay--visible');
        modalOverlay.setAttribute('aria-hidden', 'false');
        modalClose.focus();
    }

    function hideModal() {
        modalOverlay.classList.remove('modal-overlay--visible');
        modalOverlay.setAttribute('aria-hidden', 'true');
    }

    modalClose.addEventListener('click', hideModal);

    modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) {
            hideModal();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('modal-overlay--visible')) {
            hideModal();
        }
    });

    function showFeedback(message, type) {
        feedback.textContent = message;
        feedback.className = 'form__feedback';
        feedback.classList.add('form__feedback--' + type);

        // Auto-hide after 6 seconds
        setTimeout(function () {
            feedback.className = 'form__feedback';
        }, 6000);
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    /* ---------- Smooth scroll for Safari fallback ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
})();
