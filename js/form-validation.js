/* ==========================================================================
   Chaitanya Travels - Form Validation & UX Feedback (form-validation.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Regex Validation Helpers
    const isValidEmail = (email) => {
        const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return regex.test(email);
    };

    const isValidPhone = (phone) => {
        const regex = /^[6-9]\d{9}$/; // Standard 10-digit Indian Mobile Numbers
        return regex.test(phone.replace(/\s+/g, ''));
    };

    // 2. Input Visual Feedback states (Error outlines & Shake animations)
    const setFieldError = (inputEl, message) => {
        const parent = inputEl.parentElement;
        inputEl.style.borderColor = 'var(--cta)';
        inputEl.style.boxShadow = '0 0 0 3px rgba(234, 88, 12, 0.15)';
        
        let errorMsg = parent.querySelector('.validation-error-msg');
        if (!errorMsg) {
            errorMsg = document.createElement('span');
            errorMsg.className = 'validation-error-msg';
            errorMsg.style.color = 'var(--cta)';
            errorMsg.style.fontSize = '12px';
            errorMsg.style.fontWeight = '600';
            errorMsg.style.marginTop = '4px';
            errorMsg.style.display = 'block';
            parent.appendChild(errorMsg);
        }
        errorMsg.textContent = message;
        
        // Add shake animation class
        inputEl.style.animation = 'shake 0.4s ease';
        setTimeout(() => {
            inputEl.style.animation = '';
        }, 400);
    };

    const clearFieldError = (inputEl) => {
        const parent = inputEl.parentElement;
        inputEl.style.borderColor = '';
        inputEl.style.boxShadow = '';
        const errorMsg = parent.querySelector('.validation-error-msg');
        if (errorMsg) errorMsg.remove();
    };

    // Add inline error clear listener on user inputs
    const addInputListeners = (inputs) => {
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim() !== '') {
                    clearFieldError(input);
                }
            });
            if (input.tagName === 'SELECT') {
                input.addEventListener('change', () => {
                    if (input.value !== '') {
                        clearFieldError(input);
                    }
                });
            }
        });
    };

    // Create Shake Animation style rule inside DOM dynamically if not exists
    let shakeStyle = document.getElementById('shake-style-rule');
    if (!shakeStyle) {
        shakeStyle = document.createElement('style');
        shakeStyle.id = 'shake-style-rule';
        shakeStyle.innerHTML = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-6px); }
                75% { transform: translateX(6px); }
            }
        `;
        document.head.appendChild(shakeStyle);
    }

    // 3. Contact Form Submission validation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        addInputListeners(inputs);

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isFormValid = true;

            const name = document.getElementById('contact-name');
            const email = document.getElementById('contact-email');
            const phone = document.getElementById('contact-phone');
            const subject = document.getElementById('contact-subject');
            const message = document.getElementById('contact-message');

            if (name && name.value.trim() === '') {
                setFieldError(name, 'Please enter your full name.');
                isFormValid = false;
            }
            
            if (email && email.value.trim() === '') {
                setFieldError(email, 'Please enter your email address.');
                isFormValid = false;
            } else if (email && !isValidEmail(email.value.trim())) {
                setFieldError(email, 'Please enter a valid email address (e.g. name@domain.com).');
                isFormValid = false;
            }

            if (phone && phone.value.trim() === '') {
                setFieldError(phone, 'Please enter your phone number.');
                isFormValid = false;
            } else if (phone && !isValidPhone(phone.value.trim())) {
                setFieldError(phone, 'Please enter a valid 10-digit mobile number.');
                isFormValid = false;
            }

            if (subject && subject.value === '') {
                setFieldError(subject, 'Please select an enquiry category.');
                isFormValid = false;
            }

            if (message && message.value.trim() === '') {
                setFieldError(message, 'Please write your message details.');
                isFormValid = false;
            }

            if (isFormValid) {
                // Show success feedback
                if (window.showToast) {
                    window.showToast('Your message has been sent successfully! Our travel expert will contact you shortly.', 'success');
                }
                
                // Reset form fields
                contactForm.reset();
                sessionStorage.removeItem('selected_package');
            }
        });
    }

    // 4. Visa Enquiry Form validation
    const visaForm = document.getElementById('visa-enquiry-form');
    if (visaForm) {
        const inputs = visaForm.querySelectorAll('input, select, textarea');
        addInputListeners(inputs);

        visaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isFormValid = true;

            const name = document.getElementById('visa-name');
            const email = document.getElementById('visa-email');
            const phone = document.getElementById('visa-phone');
            const country = document.getElementById('visa-country');
            const travelType = document.getElementById('visa-type');

            if (name && name.value.trim() === '') {
                setFieldError(name, 'Full name is required.');
                isFormValid = false;
            }

            if (email && email.value.trim() === '') {
                setFieldError(email, 'Email address is required.');
                isFormValid = false;
            } else if (email && !isValidEmail(email.value.trim())) {
                setFieldError(email, 'Please check your email formatting.');
                isFormValid = false;
            }

            if (phone && phone.value.trim() === '') {
                setFieldError(phone, 'Phone number is required.');
                isFormValid = false;
            } else if (phone && !isValidPhone(phone.value.trim())) {
                setFieldError(phone, 'Please enter a valid 10-digit mobile number.');
                isFormValid = false;
            }

            if (country && country.value.trim() === '') {
                setFieldError(country, 'Please select or enter the destination country.');
                isFormValid = false;
            }

            if (travelType && travelType.value === '') {
                setFieldError(travelType, 'Please select your visa category.');
                isFormValid = false;
            }

            if (isFormValid) {
                if (window.showToast) {
                    window.showToast('Visa enquiry submitted successfully! We are verifying details.', 'success');
                }
                visaForm.reset();
            }
        });
    }

    // 5. Passport & General Enquiry popups or sections (if present)
    const passportForm = document.getElementById('passport-enquiry-form');
    if (passportForm) {
        const inputs = passportForm.querySelectorAll('input, select, textarea');
        addInputListeners(inputs);

        passportForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isFormValid = true;

            const name = document.getElementById('pass-name');
            const email = document.getElementById('pass-email');
            const phone = document.getElementById('pass-phone');
            const serviceType = document.getElementById('pass-service-type');

            if (name && name.value.trim() === '') {
                setFieldError(name, 'Full name is required.');
                isFormValid = false;
            }

            if (email && email.value.trim() === '') {
                setFieldError(email, 'Email is required.');
                isFormValid = false;
            } else if (email && !isValidEmail(email.value.trim())) {
                setFieldError(email, 'Invalid email address.');
                isFormValid = false;
            }

            if (phone && phone.value.trim() === '') {
                setFieldError(phone, 'Mobile number is required.');
                isFormValid = false;
            } else if (phone && !isValidPhone(phone.value.trim())) {
                setFieldError(phone, 'Must be a 10-digit mobile number.');
                isFormValid = false;
            }

            if (serviceType && serviceType.value === '') {
                setFieldError(serviceType, 'Please select the passport assistance category.');
                isFormValid = false;
            }

            if (isFormValid) {
                if (window.showToast) {
                    window.showToast('Passport enquiry submitted! Our representative will guide you.', 'success');
                }
                passportForm.reset();
            }
        });
    }

    // 6. Newsletter Subscription Form validation
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        const newsletterInput = newsletterForm.querySelector('.newsletter-input');
        
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailVal = newsletterInput.value.trim();

            if (emailVal === '') {
                newsletterInput.style.borderColor = 'var(--cta)';
                if (window.showToast) window.showToast('Please enter an email address to subscribe.', 'error');
            } else if (!isValidEmail(emailVal)) {
                newsletterInput.style.borderColor = 'var(--cta)';
                if (window.showToast) window.showToast('Please check your email address formatting.', 'error');
            } else {
                newsletterInput.style.borderColor = '';
                newsletterInput.value = '';
                if (window.showToast) {
                    window.showToast('Successfully subscribed to the Chaitanya Travels newsletter!', 'success');
                }
            }
        });

        newsletterInput.addEventListener('input', () => {
            newsletterInput.style.borderColor = '';
        });
    }
});
