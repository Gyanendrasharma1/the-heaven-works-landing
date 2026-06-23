document.addEventListener("DOMContentLoaded", () => {
  const statsSection = document.getElementById("stats");
  const statNumbers = document.querySelectorAll(".stats-number");
  
  if (!statsSection || statNumbers.length === 0) return;

  // Check for prefers-reduced-motion media query
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  
  // Initialize counters to 0 only if JS is active and reduced-motion is not preferred
  if (!prefersReducedMotion) {
    statNumbers.forEach(stat => {
      stat.textContent = "0";
    });
  }

  const runCounterAnimation = () => {
    if (prefersReducedMotion) return;

    statNumbers.forEach(stat => {
      const targetValue = parseInt(stat.getAttribute("data-target"), 10);
      if (isNaN(targetValue)) return;
      
      const duration = 2000; // 2.0 seconds duration
      let startTime = null;
      
      const updateCounter = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsedTime = timestamp - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing function: easeOutCubic (gives a premium, smooth deceleration feel)
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        
        const currentValue = Math.floor(easeProgress * targetValue);
        stat.textContent = currentValue;
        
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          stat.textContent = targetValue;
        }
      };
      
      requestAnimationFrame(updateCounter);
    });
  };

  // Setup IntersectionObserver with 0.3 threshold (30% visibility trigger)
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.3
  };

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        runCounterAnimation();
        observerInstance.disconnect(); // Ensure it runs only once and stops observing
      }
    });
  }, observerOptions);

  observer.observe(statsSection);
});
