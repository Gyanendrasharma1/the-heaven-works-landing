/**
 * faq.js
 * Controls accordion expansion and scroll reveal animations for the FAQ section.
 */
document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".faq-item");
  const revealElements = document.querySelectorAll(".faq-reveal");

  // Accordion Interaction
  if (faqItems.length > 0) {
    faqItems.forEach(item => {
      const btn = item.querySelector(".faq-question-btn");
      const toggleIcon = item.querySelector(".faq-toggle-icon");

      btn.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        // Close all other open items
        faqItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.classList.contains("active")) {
            otherItem.classList.remove("active");
            otherItem.querySelector(".faq-question-btn").setAttribute("aria-expanded", "false");
            const otherIcon = otherItem.querySelector(".faq-toggle-icon");
            if (otherIcon) otherIcon.textContent = "+";
          }
        });

        // Toggle current item
        if (isActive) {
          item.classList.remove("active");
          btn.setAttribute("aria-expanded", "false");
          if (toggleIcon) toggleIcon.textContent = "+";
        } else {
          item.classList.add("active");
          btn.setAttribute("aria-expanded", "true");
          if (toggleIcon) toggleIcon.textContent = "−"; // Minus sign (Unicode: 2212)
        }
      });
    });
  }

  // Scroll Reveal Animations
  if (revealElements.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -50px 0px",
      threshold: 0.05
    };

    const observer = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("faq-revealed");
          observerInstance.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
  }
});
