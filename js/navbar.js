/**
 * THE HEAVEN WORKS - Navbar Interaction Controller
 * Handles glass background on scroll and accessible mobile drawer navigation.
 */

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('main-navbar');
  const toggleBtn = document.getElementById('navbar-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('navbar-close-btn');
  const backdrop = document.getElementById('mobile-drawer-backdrop');
  const drawerLinks = mobileDrawer.querySelectorAll('.navbar__drawer-link, .navbar__drawer-cta-btn');
  const body = document.body;

  // 1. Navbar Scroll Interaction (Transparent to Dark Glass)
  const handleScroll = () => {
    if (window.scrollY > 80) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. Mobile Drawer Open/Close Handler
  const openDrawer = () => {
    toggleBtn.setAttribute('aria-expanded', 'true');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    body.style.overflow = 'hidden'; // Lock page scrolling
    
    // Enable focus on close button and drawer links
    closeBtn.setAttribute('tabindex', '0');
    drawerLinks.forEach(link => link.setAttribute('tabindex', '0'));
    
    // Set focus to Close button first
    closeBtn.focus();
  };

  const closeDrawer = () => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    body.style.overflow = ''; // Restore page scrolling
    
    // Disable focus inside drawer
    closeBtn.setAttribute('tabindex', '-1');
    drawerLinks.forEach(link => link.setAttribute('tabindex', '-1'));
    
    // Restore focus to original trigger button
    toggleBtn.focus();
  };

  const toggleDrawer = () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeDrawer();
    } else {
      openDrawer();
    }
  };

  // Event Listeners
  toggleBtn.addEventListener('click', toggleDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  // Close drawer when a navigation link is clicked
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // Close drawer if window is resized past tablet breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 992) {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeDrawer();
      }
    }
  });

  // 3. Accessibility: Keyboard Focus Trapping inside Mobile Drawer Panel
  mobileDrawer.addEventListener('keydown', (e) => {
    if (mobileDrawer.getAttribute('aria-hidden') === 'true') return;

    const isTabPressed = e.key === 'Tab' || e.keyCode === 9;
    if (!isTabPressed) return;

    // Focus loop: Close Button -> Nav Links -> CTA Button
    const focusableContent = [closeBtn, ...Array.from(drawerLinks)];
    const firstFocusable = focusableContent[0];
    const lastFocusable = focusableContent[focusableContent.length - 1];

    if (e.shiftKey) { // Shift + Tab
      if (document.activeElement === firstFocusable) {
        lastFocusable.focus();
        e.preventDefault();
      }
    } else { // Tab
      if (document.activeElement === lastFocusable) {
        firstFocusable.focus();
        e.preventDefault();
      }
    }
  });

  // Close on Escape key press
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.keyCode === 27) {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeDrawer();
      }
    }
  });
});
