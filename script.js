// DOM Elements
const navbar = document.getElementById('navbar');
const themeToggle = document.getElementById('theme-toggle');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const backToTopBtn = document.getElementById('back-to-top');
const htmlEl = document.documentElement;

// --- Theme Toggle ---
// Check for saved user preference, if any, on load of the website
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    htmlEl.setAttribute('data-theme', savedTheme);
} else {
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        htmlEl.setAttribute('data-theme', 'light');
    }
}

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// --- Mobile Menu ---
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.remove('fa-xmark');
        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
    });
});

// --- Scroll Effects ---
window.addEventListener('scroll', () => {
    // Sticky Navbar
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Back to top button
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// --- Active Nav Link Highlighting ---
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').substring(1) === current) {
            item.classList.add('active');
        }
    });
});

// --- Typing Animation Removed ---

// --- Scroll Reveal Animation ---
const revealElements = document.querySelectorAll('[data-reveal]');

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            const el = entry.target;
            const delay = el.getAttribute('data-delay');
            if (delay) {
                el.style.transitionDelay = delay + 'ms';
            }
            el.classList.add('revealed');
            observer.unobserve(el);
        }
    });
}, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Progress Bar Animation on Scroll
const progressBars = document.querySelectorAll('.progress');
const skillsSection = document.getElementById('skills');

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 300);
            });
            progressObserver.unobserve(skillsSection);
        }
    });
}, { threshold: 0.3 });

if (skillsSection) {
    progressObserver.observe(skillsSection);
}

// --- EmailJS Contact Form ---
// SETUP: Replace the 3 values below with your EmailJS credentials
// 1. Go to https://www.emailjs.com/ and create a FREE account
// 2. Add a Gmail Email Service → copy the Service ID
// 3. Create an Email Template → copy the Template ID
// 4. Go to Account > API Keys → copy your Public Key
const EMAILJS_PUBLIC_KEY  = 'plvhtoRRncJ2XCOGd';   // ← replace
const EMAILJS_SERVICE_ID  = 'service_gcx3jzt';   // ← replace
const EMAILJS_TEMPLATE_ID = 'template_l2tuhw3';  // ← replace

emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

const contactForm  = document.getElementById('contact-form');
const submitBtn    = document.getElementById('submit-btn');
const formStatus   = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Basic guard – warn if keys not set
        if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
            formStatus.textContent = '⚠️ Please configure EmailJS credentials in script.js';
            formStatus.className = 'form-status error';
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending… <i class="fa-solid fa-spinner fa-spin"></i>';
        formStatus.className = 'form-status';
        formStatus.textContent = '';

        emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm)
            .then(() => {
                formStatus.textContent = '✅ Message sent! I will get back to you soon.';
                formStatus.className = 'form-status success';
                contactForm.reset();
            })
            .catch((err) => {
                console.error('EmailJS error:', err);
                formStatus.textContent = '❌ Something went wrong. Please try again or email directly.';
                formStatus.className = 'form-status error';
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
            });
    });
}
