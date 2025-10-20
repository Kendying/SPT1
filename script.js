document.addEventListener('DOMContentLoaded', function () {

    function showLoading() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) overlay.style.display = 'flex';
    }
    function hideLoading() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) overlay.style.display = 'none';
    }


    document.querySelectorAll('button, .btn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            showLoading();
            setTimeout(() => {
                hideLoading();
            }, 1200);
        });
    });

    document.querySelectorAll('.nav-links a').forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = link.getAttribute('href');
            if (href && !href.startsWith('http')) {
                e.preventDefault();
                showLoading();
                setTimeout(() => {
                    window.location.href = href;
                }, 1200);
            }
        });
    });

    const aboutBtn = document.querySelector('.btn');
    if (aboutBtn) {
        aboutBtn.addEventListener('click', function (e) {
            setTimeout(() => {
                alert('Welcome! Learn more about Quincy Clever Pernites.');
            }, 1200); 
        });
    }

    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');

        const nameError = document.createElement('div');
        nameError.className = 'error-message';
        nameInput.parentNode.appendChild(nameError);

        const emailError = document.createElement('div');
        emailError.className = 'error-message';
        emailInput.parentNode.appendChild(emailError);

        const messageError = document.createElement('div');
        messageError.className = 'error-message';
        messageInput.parentNode.appendChild(messageError);

        nameInput.addEventListener('input', function () {
            if (!nameInput.value.trim()) {
                nameError.textContent = 'Name is required.';
            } else {
                nameError.textContent = '';
            }
        });

        emailInput.addEventListener('input', function () {
            if (!emailInput.value.trim()) {
                emailError.textContent = 'Email is required.';
            } else if (!/^\S+@\S+\.\S+$/.test(emailInput.value)) {
                emailError.textContent = 'Please enter a valid email address.';
            } else {
                emailError.textContent = '';
            }
        });

        messageInput.addEventListener('input', function () {
            if (!messageInput.value.trim()) {
                messageError.textContent = 'Message is required.';
            } else {
                messageError.textContent = '';
            }
        });

        contactForm.addEventListener('submit', function (e) {
            let valid = true;
            if (!nameInput.value.trim()) {
                nameError.textContent = 'Name is required.';
                valid = false;
            }
            if (!emailInput.value.trim()) {
                emailError.textContent = 'Email is required.';
                valid = false;
            } else if (!/^\S+@\S+\.\S+$/.test(emailInput.value)) {
                emailError.textContent = 'Please enter a valid email address.';
                valid = false;
            }
            if (!messageInput.value.trim()) {
                messageError.textContent = 'Message is required.';
                valid = false;
            }
            if (!valid) {
                e.preventDefault();
                hideLoading();
                return;
            }
            e.preventDefault();
            setTimeout(() => {
                contactForm.reset();
                nameError.textContent = '';
                emailError.textContent = '';
                messageError.textContent = '';
                hideLoading();
                alert('Thank you for your message! I will get back to you soon.');
            }, 1200);
        });
    }
});
