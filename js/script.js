document.addEventListener('DOMContentLoaded', () => {
    // --- Skills Tracker Logic ---
    const skillForm = document.getElementById('skill-form');
    const skillInput = document.getElementById('skill-input');
    const skillList = document.getElementById('skill-list');

    if (skillForm && skillInput && skillList) {
        skillForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const skillName = skillInput.value.trim();

            if (skillName) {
                addSkill(skillName);
                skillInput.value = '';
                skillInput.focus();
            }
        });
    }

    function addSkill(name) {
        const li = document.createElement('li');
        li.className = 'skill-item';

        const span = document.createElement('span');
        span.textContent = name;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Remove';
        deleteBtn.ariaLabel = `Remove ${name}`;
        deleteBtn.addEventListener('click', () => {
            li.remove();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        skillList.appendChild(li);
    }

    // --- Contact Form Validation Logic ---
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Reset errors
            clearErrors();
            let isValid = true;

            // Validate Name
            if (nameInput.value.trim() === '') {
                showError('name', 'Name is required');
                isValid = false;
            }

            // Validate Email
            if (emailInput.value.trim() === '') {
                showError('email', 'Email is required');
                isValid = false;
            } else if (!isValidEmail(emailInput.value.trim())) {
                showError('email', 'Please enter a valid email address');
                isValid = false;
            }

            // Validate Message
            if (messageInput.value.trim() === '') {
                showError('message', 'Message is required');
                isValid = false;
            }

            if (isValid) {
                // Simulate form submission
                const btn = contactForm.querySelector('button[type="submit"]');
                const originalText = btn.textContent;
                btn.textContent = 'Sending...';
                btn.disabled = true;

                setTimeout(() => {
                    formStatus.textContent = 'Message sent successfully!';
                    formStatus.classList.add('success');
                    contactForm.reset();
                    btn.textContent = originalText;
                    btn.disabled = false;

                    setTimeout(() => {
                        formStatus.textContent = '';
                        formStatus.classList.remove('success');
                    }, 3000);
                }, 1500);
            }
        });
    }

    function showError(fieldId, message) {
        const errorElement = document.getElementById(`${fieldId}-error`);
        const inputElement = document.getElementById(fieldId);
        if (errorElement) {
            errorElement.textContent = message;
        }
        if (inputElement) {
            inputElement.classList.add('input-error');
            // Remove error on input
            inputElement.addEventListener('input', function () {
                this.classList.remove('input-error');
                if (errorElement) {
                    errorElement.textContent = '';
                }
            }, { once: true });
        }
    }

    function clearErrors() {
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
    }

    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});
