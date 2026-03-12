// ==========================================================================
// Mobile Navigation Toggle
// ==========================================================================

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mainNav = document.getElementById('main-nav');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');

        const isExpanded = mainNav.classList.contains('active');
        mobileMenuBtn.setAttribute('aria-expanded', String(isExpanded));
    });
}

// ==========================================================================
// Contact Form Validation
// ==========================================================================

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const nameInput = document.getElementById('name').value.trim();
        const emailInput = document.getElementById('email').value.trim();
        const messageInput = document.getElementById('message').value.trim();

        let isValid = true;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nameInput === '') {
            alert('Please enter your name.');
            isValid = false;
        } else if (!emailPattern.test(emailInput)) {
            alert('Please enter a valid email address.');
            isValid = false;
        } else if (messageInput === '') {
            alert('Please enter a message.');
            isValid = false;
        }

        if (isValid) {
            alert(`Thank you, ${nameInput}! Your message has been sent successfully.`);
            contactForm.reset();
        }
    });
}