/**
 * process.js
 * Controls the Apple-style sticky scrolling story animations for the Process section.
 * Tracks active scrolling steps on the right side and cross-fades the sticky visuals.
 */
document.addEventListener('DOMContentLoaded', () => {
  const processSection = document.getElementById('process');
  if (!processSection) return;

  const steps = processSection.querySelectorAll('.process-step');
  const desktopImages = processSection.querySelectorAll('.process-desktop-img');

  if (steps.length === 0) return;

  // Set up responsive root margin to fit mobile & desktop scroll behaviors
  const getRootMargin = () => {
    return window.innerWidth >= 1024 
      ? '-30% 0px -45% 0px'  // Desktop horizontal thin bar trigger
      : '-20% 0px -50% 0px'; // Mobile vertical thin bar trigger
  };

  let observer;

  const initObserver = () => {
    if (observer) observer.disconnect();

    const observerOptions = {
      root: null,
      rootMargin: getRootMargin(),
      threshold: 0
    };

    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute('data-step'), 10);
          activateStep(index);
        }
      });
    }, observerOptions);

    steps.forEach(step => observer.observe(step));
  };

  const activateStep = (index) => {
    // 1. Highlight/Subdue active text steps
    steps.forEach((step, idx) => {
      const isCurrent = idx === index;
      step.classList.toggle('active', isCurrent);
    });

    // 2. Cross-fade desktop sticky images
    desktopImages.forEach((img, idx) => {
      img.classList.toggle('active', idx === index);
    });
  };

  // Initialize
  initObserver();

  // Re-initialize observer on resize to update vertical trigger windows
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(initObserver, 200);
  });
});
