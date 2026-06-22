/**
 * projects-marquee.js
 * Handles the Featured Projects infinite marquee with high-performance JS transforms.
 * Features:
 * - Dynamic track cloning for seamless looping
 * - Hover pause/resume on desktop (mouse enters the container area)
 * - Swipe/drag touch controls for mobile and tablet devices
 * - Smooth auto-scroll resumption after interaction ends
 */
document.addEventListener('DOMContentLoaded', () => {
  const marqueeContainer = document.querySelector('.projects-marquee-container');
  const marqueeTrack = document.getElementById('projects-marquee-track');
  if (!marqueeContainer || !marqueeTrack) return;

  const innerTrack = marqueeTrack.querySelector('.projects-marquee-inner');
  if (!innerTrack) return;

  // Clone the track for a seamless infinite loop
  const clonedTrack = innerTrack.cloneNode(true);
  clonedTrack.setAttribute('aria-hidden', 'true');
  marqueeTrack.appendChild(clonedTrack);

  const tracks = marqueeTrack.querySelectorAll('.projects-marquee-inner');

  // Measure base track width (loop boundary)
  let W = innerTrack.offsetWidth;
  window.addEventListener('resize', () => {
    W = innerTrack.offsetWidth;
  });

  let currentX = 0;
  let isPaused = false;
  let isDragging = false;
  let startX = 0;
  let dragX = 0;

  // Speed in pixels per millisecond (~65px/sec is editorial and premium)
  const speed = 0.065; 
  let lastTime = performance.now();

  function update(time) {
    if (W === 0) {
      W = innerTrack.offsetWidth;
    }

    const deltaTime = time - lastTime;
    lastTime = time;

    if (!isPaused && !isDragging && W > 0) {
      currentX -= speed * deltaTime;
      
      // Infinite wrap-around
      if (currentX <= -W) {
        currentX += W;
      }
      applyTransform(currentX);
    }

    requestAnimationFrame(update);
  }

  function applyTransform(x) {
    let renderX = x % W;
    if (renderX > 0) renderX -= W;

    tracks.forEach(track => {
      track.style.transform = `translate3d(${renderX}px, 0, 0)`;
    });
  }

  // Desktop Hover Interaction
  marqueeContainer.addEventListener('mouseenter', () => {
    isPaused = true;
  });

  marqueeContainer.addEventListener('mouseleave', () => {
    isPaused = false;
    lastTime = performance.now(); // Reset time to prevent delta jumps
  });

  // Mobile / Tablet Touch Swipe Controls
  marqueeContainer.addEventListener('touchstart', (e) => {
    if (e.touches.length > 0) {
      isDragging = true;
      startX = e.touches[0].clientX;
      dragX = currentX;
    }
  }, { passive: true });

  marqueeContainer.addEventListener('touchmove', (e) => {
    if (!isDragging || e.touches.length === 0 || W <= 0) return;
    
    const deltaX = e.touches[0].clientX - startX;
    currentX = dragX + deltaX;

    // Infinite wrapping during dragging
    if (currentX <= -W) {
      currentX += W;
      startX -= W;
    } else if (currentX > 0) {
      currentX -= W;
      startX += W;
    }

    applyTransform(currentX);
  }, { passive: true });

  marqueeContainer.addEventListener('touchend', () => {
    isDragging = false;
    lastTime = performance.now(); // Reset time to resume smoothly
  });

  marqueeContainer.addEventListener('touchcancel', () => {
    isDragging = false;
    lastTime = performance.now();
  });

  // Initialize positions
  applyTransform(currentX);

  // Start loop
  requestAnimationFrame((time) => {
    lastTime = time;
    requestAnimationFrame(update);
  });
});
