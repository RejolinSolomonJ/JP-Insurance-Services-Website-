// Intersection Observer for Reveal Animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal, .card').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
});

// Dark Mode Toggle
const body = document.body;
const themeToggle = document.querySelector('.theme-toggle');

if (themeToggle) {
    // Check for saved preference
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark');
        updateToggleIcon(true);
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark');
        const isDark = body.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateToggleIcon(isDark);
    });
}

function updateToggleIcon(isDark) {
    const icon = themeToggle.querySelector('i');
    if (isDark) {
        icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
    }
}

// Mobile Menu Toggle
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-times');
            body.style.overflow = 'hidden'; // Prevent scroll when menu is open
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
            body.style.overflow = '';
        }
    });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (menuBtn) menuBtn.querySelector('i').classList.replace('fa-times', 'fa-bars');
        body.style.overflow = '';
    });
});

// WhatsApp Form Submission Handler
window.submitToWhatsApp = function(event, planType) {
    event.preventDefault();
    const form = event.target;
    let message = "Hello JP Insurance! I have a new enquiry regarding " + planType + ":%0A%0A";
    
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        if(input.value) {
            const label = input.previousElementSibling ? input.previousElementSibling.innerText : (input.placeholder || input.name);
            message += "*" + label + "*: " + input.value + "%0A";
        }
    });
    
    window.open("https://wa.me/919442451140?text=" + message, "_blank");
};
