/**
 * THE HEAVEN WORKS - Hero Slider Controller
 * Controls automatic fade transition, Ken Burns triggers, and keyboard-accessible dot indicators.
 */

document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.hero__slide');
  const dots = document.querySelectorAll('.hero__slider-dot');
  const dotsContainer = document.querySelector('.hero__slider-dots');
  
  let currentSlideIndex = 0;
  let slideInterval = null;
  const slideDuration = 5000; // 5 seconds per slide

  if (slides.length === 0) return;

  // 1. Core Slide Switcher Function
  const showSlide = (index) => {
    // Range sanity check
    if (index >= slides.length) index = 0;
    if (index < 0) index = slides.length - 1;

    // Reset currently active slide & dot
    slides[currentSlideIndex].classList.remove('hero__slide--active');
    dots[currentSlideIndex].classList.remove('hero__slider-dot--active');
    dots[currentSlideIndex].setAttribute('aria-selected', 'false');
    dots[currentSlideIndex].setAttribute('tabindex', '-1');

    // Set new active slide & dot
    currentSlideIndex = index;
    slides[currentSlideIndex].classList.add('hero__slide--active');
    dots[currentSlideIndex].classList.add('hero__slider-dot--active');
    dots[currentSlideIndex].setAttribute('aria-selected', 'true');
    dots[currentSlideIndex].setAttribute('tabindex', '0');
  };

  // 2. Next Slide Action
  const nextSlide = () => {
    showSlide(currentSlideIndex + 1);
  };

  // 3. Start Auto Slide rotation
  const startSlideTimer = () => {
    stopSlideTimer(); // Clear existing
    slideInterval = setInterval(nextSlide, slideDuration);
  };

  // 4. Stop Auto Slide rotation (used on user click/interaction)
  const stopSlideTimer = () => {
    if (slideInterval) {
      clearInterval(slideInterval);
    }
  };

  // 5. Connect Click Listeners to Dots
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      startSlideTimer(); // Reset timer on manual selection
    });
  });

  // 6. Accessibility: Keyboard Arrow Navigation for Dot Controls
  if (dotsContainer) {
    dotsContainer.addEventListener('keydown', (e) => {
      let targetIndex = null;

      if (e.key === 'ArrowRight' || e.keyCode === 39) {
        targetIndex = currentSlideIndex + 1;
        if (targetIndex >= dots.length) targetIndex = 0;
      } else if (e.key === 'ArrowLeft' || e.keyCode === 37) {
        targetIndex = currentSlideIndex - 1;
        if (targetIndex < 0) targetIndex = dots.length - 1;
      }

      if (targetIndex !== null) {
        showSlide(targetIndex);
        dots[currentSlideIndex].focus(); // Retain focus on active dot
        startSlideTimer(); // Reset timer
        e.preventDefault();
      }
    });
  }

  // Initialize Slider Execution
  startSlideTimer();

  // 7. Typewriter Text Rotation Effect
  const typewriterText = document.getElementById('typewriter-text');
  if (typewriterText) {
    const phrases = [
      "LUXURY INTERIOR DESIGN STUDIO",
      "BESPOKE RESIDENTIAL INTERIORS",
      "TIMELESS ARCHITECTURAL SPACES"
    ];
    
    let phraseIndex = 0;
    let characterIndex = phrases[0].length;
    let isDeleting = true; // Start by deleting the pre-rendered text after pause
    
    const typingSpeed = 60;
    const deletingSpeed = 35;
    const pauseAfterTyping = 2000;
    const pauseBeforeNext = 500;
    
    function tick() {
      const currentPhrase = phrases[phraseIndex];
      
      if (isDeleting) {
        characterIndex--;
        typewriterText.textContent = currentPhrase.substring(0, characterIndex);
      } else {
        typewriterText.textContent = currentPhrase.substring(0, characterIndex);
        characterIndex++;
      }
      
      let nextDelay = isDeleting ? deletingSpeed : typingSpeed;
      
      if (!isDeleting && characterIndex > currentPhrase.length) {
        isDeleting = true;
        nextDelay = pauseAfterTyping;
      } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        characterIndex = 0;
        nextDelay = pauseBeforeNext;
      }
      
      setTimeout(tick, nextDelay);
    }
    
    // Start deletion cycle after the initial pause
    setTimeout(tick, pauseAfterTyping);
  }
});
