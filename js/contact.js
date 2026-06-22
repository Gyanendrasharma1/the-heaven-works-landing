/**
 * js/contact.js
 * Controls form validation, submission states, and scroll reveals for the Contact section.
 * Uses IntersectionObserver for efficient viewport tracking of individual elements.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.contact-reveal');
  if (revealElements.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px', // Trigger slightly before viewport entry
      threshold: 0.05
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('contact-revealed');
          observer.unobserve(entry.target); // Animate once
        }
      });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
  }

  // 2. Form Validation & Interactive States
  const form = document.getElementById('contact-form');
  if (!form) return;

  const inputs = form.querySelectorAll('.form-input, .form-select, .form-textarea');
  const statusMessage = document.getElementById('form-status-message');

  // Input event listeners to clear error states on type/change
  inputs.forEach(input => {
    const eventType = input.tagName === 'SELECT' ? 'change' : 'input';
    
    input.addEventListener(eventType, () => {
      clearError(input);
    });

    // Validate on blur for better user experience
    input.addEventListener('blur', () => {
      validateField(input);
    });
  });

  // Submit handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isFormValid = true;
    inputs.forEach(input => {
      if (!validateField(input)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      // Find first invalid input and focus it
      const firstInvalid = form.querySelector('.invalid');
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    // Process submission
    submitForm();
  });

  // Helper: validate individual field
  function validateField(input) {
    const value = input.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Required fields check
    if (input.hasAttribute('required') && !value) {
      isValid = false;
      errorMessage = `${getFriendlyName(input)} is required.`;
    } 
    // Email pattern check
    else if (input.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address.';
      }
    }
    // Phone pattern check
    else if (input.type === 'tel' && value) {
      // Allow spaces, dashes, parentheses and a leading plus, check length between 10 and 20 characters
      const phoneRegex = /^\+?[0-9\s\-()]{10,20}$/;
      if (!phoneRegex.test(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number (minimum 10 digits).';
      }
    }

    if (!isValid) {
      showError(input, errorMessage);
    } else {
      clearError(input);
    }

    return isValid;
  }

  // Helper: show error styling & message
  function showError(input, message) {
    input.classList.add('invalid');
    const fieldId = input.id.replace('contact-', '');
    const errorSpan = document.getElementById(`error-${fieldId}`);
    if (errorSpan) {
      errorSpan.textContent = message;
      errorSpan.classList.add('visible');
    }
  }

  // Helper: clear error styling & message
  function clearError(input) {
    input.classList.remove('invalid');
    const fieldId = input.id.replace('contact-', '');
    const errorSpan = document.getElementById(`error-${fieldId}`);
    if (errorSpan) {
      errorSpan.textContent = '';
      errorSpan.classList.remove('visible');
    }
  }

  // Helper: map input fields to user friendly display names
  function getFriendlyName(input) {
    switch (input.id) {
      case 'contact-name': return 'Full name';
      case 'contact-phone': return 'Phone number';
      case 'contact-email': return 'Email address';
      case 'contact-project-type': return 'Project type';
      case 'contact-budget': return 'Project budget';
      case 'contact-location': return 'Preferred location';
      default: return 'Field';
    }
  }

  // Simulate premium luxury form submission
  function submitForm() {
    const submitBtn = form.querySelector('.contact-submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const originalText = btnText.textContent;
    
    // Disable inputs and button to prevent double submit
    inputs.forEach(input => input.disabled = true);
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.6';
    btnText.textContent = 'Sending details...';

    // Reset status message
    statusMessage.style.display = 'none';
    statusMessage.className = 'form-status';

    // Simulate luxury API call delay
    setTimeout(() => {
      // Show success state
      statusMessage.textContent = 'Thank you. Your private consultation request has been received. Our design studio will contact you shortly.';
      statusMessage.classList.add('success');
      
      // Reset form fields
      form.reset();
      
      // Enable inputs & button with original label after status shows
      setTimeout(() => {
        inputs.forEach(input => input.disabled = false);
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        btnText.textContent = originalText;
      }, 1000);
      
    }, 1800);
  }
});
