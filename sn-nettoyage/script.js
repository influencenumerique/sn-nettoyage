// ==========================================
// NAVIGATION MOBILE
// ==========================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fermer le menu mobile au clic sur un lien
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ==========================================
// SMOOTH SCROLL
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==========================================
// ANIMATED COUNTERS (STATS SECTION)
// ==========================================
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = Math.round(target) + (target === 100 ? '%' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.round(start);
        }
    }, 16);
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-number').forEach(stat => {
    statsObserver.observe(stat);
});

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
const scrollAnimElements = document.querySelectorAll('.service-card, .textile-card, .avantage-card, .gallery-item');

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            scrollObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

scrollAnimElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    scrollObserver.observe(el);
});

// ==========================================
// FORMULAIRE DE CONTACT
// ==========================================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Récupérer les données
    const formData = {
        nom: document.getElementById('nom').value,
        email: document.getElementById('email').value,
        telephone: document.getElementById('telephone').value,
        prestation: document.getElementById('prestation').value,
        message: document.getElementById('message').value
    };

    // Validation basique
    if (!formData.nom || !formData.email || !formData.telephone || !formData.prestation || !formData.message) {
        showMessage('Veuillez remplir tous les champs requis.', 'error');
        return;
    }

    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showMessage('Veuillez entrer une adresse email valide.', 'error');
        return;
    }

    // Validation téléphone français
    const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
    if (!phoneRegex.test(formData.telephone)) {
        showMessage('Veuillez entrer un numéro de téléphone valide.', 'error');
        return;
    }

    try {
        // Désactiver le bouton
        const submitBtn = contactForm.querySelector('.btn-submit');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Envoi en cours...</span> <span class="btn-arrow">⌛</span>';

        // Simuler l'envoi (2 secondes)
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Succès
        showMessage('Merci ! Votre demande a été envoyée avec succès. Nous vous contacterons dans les 24h.', 'success');
        contactForm.reset();

        // Réactiver le bouton
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Envoyer ma demande</span> <span class="btn-arrow">→</span>';

        // Log pour la démo
        console.log('📧 Demande de devis reçue:', formData);

    } catch (error) {
        showMessage('Une erreur est survenue. Veuillez réessayer ou nous appeler directement.', 'error');

        // Réactiver le bouton
        const submitBtn = contactForm.querySelector('.btn-submit');
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Envoyer ma demande</span> <span class="btn-arrow">→</span>';
    }
});

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';

    // Scroll vers le message
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Masquer après 7 secondes
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 7000);
}

// ==========================================
// PARALLAX EFFECT (HERO BACKGROUND)
// ==========================================
const heroBackground = document.querySelector('.hero-background img');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ==========================================
// LAZY LOADING IMAGES
// ==========================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==========================================
// CURSOR TRACKING (OPTIONAL - DESKTOP ONLY)
// ==========================================
if (window.innerWidth > 768) {
    const cards = document.querySelectorAll('.service-card, .textile-card, .avantage-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ==========================================
// ACTIVE NAV LINK ON SCROLL
// ==========================================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ==========================================
// PHONE NUMBER CLICK TRACKING
// ==========================================
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => {
        console.log('📞 Appel téléphonique initié vers:', link.textContent);
        // Ici vous pouvez ajouter du tracking analytics
    });
});

document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', () => {
        console.log('✉️ Email initié vers:', link.textContent);
        // Ici vous pouvez ajouter du tracking analytics
    });
});

// ==========================================
// CONSOLE MESSAGE
// ==========================================
console.log('%c🧹 S.N NETTOYAGE', 'color: #0052A3; font-size: 28px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);');
console.log('%cSite web professionnel créé pour S.N NETTOYAGE', 'color: #666; font-size: 14px;');
console.log('%cBasé à L\'Haÿ-les-Roses | Interventions en Île-de-France', 'color: #999; font-size: 12px;');
console.log('%c📞 06 44 77 14 44', 'color: #0052A3; font-size: 16px; font-weight: bold;');
console.log('%c───────────────────────────────────────', 'color: #ddd;');
console.log('%cTechnologies: HTML5, CSS3, JavaScript (Vanilla)', 'color: #10b981; font-size: 12px;');
console.log('%cVersion: 2.0.0 - Dynamique', 'color: #10b981; font-size: 12px;');

// ==========================================
// PAGE LOAD ANIMATION
// ==========================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    console.log('✅ Page entièrement chargée et prête !');
});

// ==========================================
// EASTER EGG - KONAMI CODE
// ==========================================
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiPattern.length - 1, konamiCode.length - konamiPattern.length);

    if (konamiCode.join('') === konamiPattern.join('')) {
        console.log('%c🎉 KONAMI CODE ACTIVÉ!', 'color: #FFD700; font-size: 24px; font-weight: bold;');
        console.log('%c✨ Vous avez trouvé le code secret de S.N NETTOYAGE!', 'color: #0052A3; font-size: 16px;');

        // Animation spéciale
        document.querySelectorAll('.sparkle').forEach((sparkle, index) => {
            setTimeout(() => {
                sparkle.style.animation = 'float 1s ease-in-out infinite, spin 2s linear infinite';
                sparkle.style.opacity = '1';
                sparkle.style.width = '40px';
                sparkle.style.height = '40px';
            }, index * 100);
        });

        // Réinitialiser après 5 secondes
        setTimeout(() => {
            location.reload();
        }, 5000);
    }
});
