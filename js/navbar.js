/**
 * THE HEAVEN WORKS - Redesigned Navbar Interaction Controller
 * Handles scrolled header visual adjustments, mega-menu indicators,
 * mobile off-canvas drawer triggers, and mobile drawer accordions.
 */

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('main-navbar');
  const toggleBtn = document.getElementById('navbar-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('navbar-close-btn');
  const backdrop = document.getElementById('mobile-drawer-backdrop');
  
  // Note: Selected elements in the drawer
  const drawerLinks = mobileDrawer.querySelectorAll('.drawer-link, .drawer-submenu-link, .navbar__drawer-cta-btn');
  const body = document.body;

  // 1. Scroll-triggered light glass header transition
  const handleScroll = () => {
    if (window.scrollY > 50) {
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
    body.style.overflow = 'hidden'; // Lock background scrolling
    
    // Enable keyboard focus on drawer links
    closeBtn.setAttribute('tabindex', '0');
    drawerLinks.forEach(link => link.setAttribute('tabindex', '0'));
    
    if (drawerLinks.length > 0) {
      drawerLinks[0].focus();
    } else {
      closeBtn.focus();
    }
  };

  const closeDrawer = () => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    body.style.overflow = ''; // Restore background scrolling
    
    // Disable focus inside drawer
    closeBtn.setAttribute('tabindex', '-1');
    drawerLinks.forEach(link => link.setAttribute('tabindex', '-1'));
    
    // Reset any open accordions inside mobile drawer for clean reopen states
    const activeAccordions = mobileDrawer.querySelectorAll('.drawer-item.active');
    activeAccordions.forEach(item => item.classList.remove('active'));
    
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

  // Click events for drawer open/close
  toggleBtn.addEventListener('click', toggleDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  // Close drawer when a non-accordion mobile link is clicked
  drawerLinks.forEach(link => {
    // If it's a submenu toggle link, we don't want it to close the drawer, it should toggle the accordion.
    if (!link.classList.contains('drawer-link--has-submenu')) {
      link.addEventListener('click', () => {
        closeDrawer();
      });
    }
  });

  // Close drawer if viewport is resized past mobile/tablet break
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeDrawer();
      }
    }
  });

  // 3. Mobile Accordion Navigation Handler
  const accordionTriggers = mobileDrawer.querySelectorAll('.drawer-link--has-submenu');
  
  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const parentItem = trigger.closest('.drawer-item');
      const isCurrentlyActive = parentItem.classList.contains('active');
      
      // Close other accordions first
      const allItems = mobileDrawer.querySelectorAll('.drawer-item');
      allItems.forEach(item => {
        if (item !== parentItem) {
          item.classList.remove('active');
        }
      });
      
      // Toggle current accordion
      if (isCurrentlyActive) {
        parentItem.classList.remove('active');
      } else {
        parentItem.classList.add('active');
      }
    });
  });

  // 4. Accessibility: Keyboard Focus Trapping inside Drawer Panel
  mobileDrawer.addEventListener('keydown', (e) => {
    if (mobileDrawer.getAttribute('aria-hidden') === 'true') return;

    const isTabPressed = e.key === 'Tab' || e.keyCode === 9;
    if (!isTabPressed) return;

    const focusableContent = [closeBtn, ...Array.from(drawerLinks)];
    // Filter only currently visible elements (sub-menu links aren't focusable if accordion is closed)
    const visibleFocusable = focusableContent.filter(el => {
      if (el.closest('.drawer-submenu')) {
        const submenuParent = el.closest('.drawer-item');
        return submenuParent && submenuParent.classList.contains('active');
      }
      return true;
    });

    const firstFocusable = visibleFocusable[0];
    const lastFocusable = visibleFocusable[visibleFocusable.length - 1];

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

  // 5. ScrollSpy - Highlight active menu item based on current page position
  const spySections = ['hero-section', 'services', 'projects', 'about', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const spyLinks = document.querySelectorAll('.navbar__link');

  const handleScrollSpy = () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120; // 120px offset to trigger before reaching top

    spySections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    // Handle bottom of page edge case for Contact section
    if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 10) {
      currentSectionId = 'contact';
    }

    spyLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}`) {
        link.classList.add('navbar__link--active');
      } else {
        link.classList.remove('navbar__link--active');
      }
    });
  };

  window.addEventListener('scroll', handleScrollSpy, { passive: true });
  handleScrollSpy(); // Run initially
});
