/**
 * js/footer.js
 * Controls viewport-triggered scroll reveal animations for the footer section.
 * Uses IntersectionObserver for efficient viewport tracking of footer elements.
 */

document.addEventListener('DOMContentLoaded', () => {
  const footerRevealElements = document.querySelectorAll('.footer-reveal');

  if (footerRevealElements.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -40px 0px', // Trigger slightly before element fully enters viewport
      threshold: 0.05
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('footer-revealed');
          observer.unobserve(entry.target); // Animate once
        }
      });
    }, observerOptions);

    footerRevealElements.forEach(el => observer.observe(el));
  }
});
