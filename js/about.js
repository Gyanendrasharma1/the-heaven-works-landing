/**
 * about.js
 * Controls elegant scroll reveals for the redesigned About section.
 * Uses IntersectionObserver for efficient viewport tracking of individual elements.
 */
document.addEventListener('DOMContentLoaded', () => {
  const revealElements = document.querySelectorAll('.about-reveal');
  if (revealElements.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px', // Animates slightly before entering the screen fully
    threshold: 0.05 // Trigger early for natural visual feedback
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('about-revealed');
        observer.unobserve(entry.target); // Reveal animation occurs once
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
});
