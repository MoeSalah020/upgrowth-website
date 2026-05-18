document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            nav.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    const fadeEls = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    fadeEls.forEach(el => observer.observe(el));

    const statNumbers = document.querySelectorAll('.stat-item h3');
    if (statNumbers.length > 0) {
        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(counter => {
                        const target = parseInt(counter.textContent.replace(/[+,]/g, ''));
                        if (isNaN(target)) return;
                        const increment = target / 50;
                        let current = 0;
                        const updateCounter = () => {
                            current += increment;
                            if (current < target) {
                                counter.textContent = Math.ceil(current) + '+';
                                requestAnimationFrame(updateCounter);
                            } else {
                                counter.textContent = target + '+';
                            }
                        };
                        updateCounter();
                    });
                    statObserver.disconnect();
                }
            });
        }, { threshold: 0.5 });
        statObserver.observe(document.querySelector('.stats'));
    }
});

function validateForm(form) {
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');
    let valid = true;

    [name, email, message].forEach(field => {
        if (field) {
            field.style.borderColor = '#e0e0e0';
        }
    });

    if (name && name.value.trim().length < 2) {
        name.style.borderColor = '#e53935';
        valid = false;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.style.borderColor = '#e53935';
        valid = false;
    }

    if (message && message.value.trim().length < 10) {
        message.style.borderColor = '#e53935';
        valid = false;
    }

    if (valid) {
        alert('Thank you for your message. We will get back to you shortly.');
        form.reset();
    } else {
        alert('Please fill in all required fields correctly.');
    }

    return false;
}