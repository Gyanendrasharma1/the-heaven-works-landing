/**
 * js/contact.js
 * Controls form validation, submission states, and scroll reveals for the Contact section.
 * Validates both the main contact form (#contact-form) and the hero quick consultation form (#hero-contact-form).
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.contact-reveal');
  if (revealElements.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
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

  // 2. Setup Validation for both Forms
  const setupFormValidation = (formId, statusMessageId, idPrefix) => {
    const form = document.getElementById(formId);
    if (!form) return;

    const inputs = form.querySelectorAll('.form-input, .form-select, .form-textarea');
    const statusMessage = document.getElementById(statusMessageId);

    // Clear error states on type/change
    inputs.forEach(input => {
      const eventType = input.tagName === 'SELECT' ? 'change' : 'input';
      
      input.addEventListener(eventType, () => {
        clearError(input);
      });

      // Validate on blur
      input.addEventListener('blur', () => {
        validateField(input);
      });
    });

    // Form submit handler
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let isFormValid = true;
      inputs.forEach(input => {
        if (!validateField(input)) {
          isFormValid = false;
        }
      });

      if (!isFormValid) {
        const firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      // Process submission
      submitForm();
    });

    // Validate individual fields
    function validateField(input) {
      const value = input.value.trim();
      let isValid = true;
      let errorMessage = '';

      if (input.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = `${getFriendlyName(input)} is required.`;
      } 
      else if (input.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          isValid = false;
          errorMessage = 'Please enter a valid email address.';
        }
      }
      else if (input.type === 'tel' && value) {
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

    // Display error message
    function showError(input, message) {
      input.classList.add('invalid');
      const errorSpanId = `error-${input.id}`;
      const errorSpan = document.getElementById(errorSpanId);
      if (errorSpan) {
        errorSpan.textContent = message;
        errorSpan.classList.add('visible');
      }
    }

    // Clear error message
    function clearError(input) {
      input.classList.remove('invalid');
      const errorSpanId = `error-${input.id}`;
      const errorSpan = document.getElementById(errorSpanId);
      if (errorSpan) {
        errorSpan.textContent = '';
        errorSpan.classList.remove('visible');
      }
    }

    // Friendly names for errors
    function getFriendlyName(input) {
      const id = input.id;
      if (id.includes('name')) return 'Full name';
      if (id.includes('phone')) return 'Phone number';
      if (id.includes('email')) return 'Email address';
      if (id.includes('project-type')) return 'Project type';
      if (id.includes('budget')) return 'Project budget';
      if (id.includes('location')) return 'Preferred location';
      return 'Field';
    }

    // Submit consultation details
    function submitForm() {
      const submitBtn = form.querySelector('.contact-submit-btn');
      const btnText = submitBtn.querySelector('.btn-text') || submitBtn;
      const originalText = btnText.textContent;
      
      // Disable inputs and button
      inputs.forEach(input => input.disabled = true);
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.6';
      btnText.textContent = 'Booking...';

      // Reset status
      statusMessage.style.display = 'none';
      statusMessage.className = 'form-status';

      // Build submission payload
      const submissionData = {
        id: Date.now(),
        formType: formId,
        name: form.querySelector('[name="name"]').value.trim(),
        phone: form.querySelector('[name="phone"]').value.trim(),
        email: form.querySelector('[name="email"]') ? form.querySelector('[name="email"]').value.trim() : 'N/A',
        projectType: form.querySelector('[name="project_type"]').value,
        budget: form.querySelector('[name="budget"]') ? form.querySelector('[name="budget"]').value : 'N/A',
        location: form.querySelector('[name="location"]') ? form.querySelector('[name="location"]').value.trim() : 'Kanpur',
        details: form.querySelector('[name="details"]') ? form.querySelector('[name="details"]').value.trim() : 'Quick inquiry from Hero',
        submittedAt: new Date().toISOString()
      };

      // Mock API call
      setTimeout(() => {
        statusMessage.style.display = '';

        try {
          const storedRequests = JSON.parse(localStorage.getItem('the_heaven_works_consultations') || '[]');
          storedRequests.push(submissionData);
          localStorage.setItem('the_heaven_works_consultations', JSON.stringify(storedRequests));
          console.log('Consultation request saved:', submissionData);
        } catch (e) {
          console.error('Failed to save to localStorage:', e);
        }

        // Show success status
        statusMessage.textContent = 'Thank you! Your private consultation booking is received. We will contact you shortly.';
        statusMessage.classList.add('success');
        
        form.reset();
        
        setTimeout(() => {
          inputs.forEach(input => input.disabled = false);
          submitBtn.disabled = false;
          submitBtn.style.opacity = '1';
          btnText.textContent = originalText;
          
          // Clear status block after 5s
          setTimeout(() => {
            statusMessage.style.display = 'none';
          }, 5000);
        }, 1000);
        
      }, 1500);
    }
  };

  // Bind validation to both forms
  setupFormValidation('contact-form', 'form-status-message', 'contact-');
  setupFormValidation('hero-contact-form', 'hero-form-status-message', 'hero-');
});
