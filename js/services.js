/**
 * services.js
 * Controls interactions for the Services section.
 * - Desktop: Hovering over service titles switches visual panels and descriptions on the right.
 * - Mobile/Tablet: Tapping service headers acts as a smooth collapsing accordion.
 */
document.addEventListener('DOMContentLoaded', () => {
  const serviceItems = document.querySelectorAll('.service-item');
  const visualImages = document.querySelectorAll('.service-visual-img');
  const descItems = document.querySelectorAll('.service-desc-item');

  if (serviceItems.length === 0) return;

  // Active indices trackers
  let activeIndex = 0;

  // Check if we are on desktop
  const isDesktop = () => window.innerWidth >= 1024;

  /**
   * Switches the active service (Desktop layout)
   * @param {number} index 
   */
  const switchServiceDesktop = (index) => {
    if (index === activeIndex) return;
    activeIndex = index;

    // Toggle active state on list items
    serviceItems.forEach((item, idx) => {
      const isCurrent = idx === index;
      item.classList.toggle('active', isCurrent);
      item.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      item.setAttribute('aria-expanded', isCurrent ? 'true' : 'false');
      item.setAttribute('tabindex', isCurrent ? '0' : '-1');
    });

    // Toggle active images in the visual container
    visualImages.forEach((img, idx) => {
      img.classList.toggle('active', idx === index);
    });

    // Toggle active description blocks
    descItems.forEach((desc, idx) => {
      desc.classList.toggle('active', idx === index);
    });
  };

  /**
   * Handles accordion toggling (Mobile/Tablet layout)
   * @param {Element} clickedItem 
   */
  const handleAccordionToggle = (clickedItem) => {
    const isActive = clickedItem.classList.contains('active');

    // Close all items
    serviceItems.forEach(item => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
      item.setAttribute('aria-expanded', 'false');
      item.setAttribute('tabindex', '-1');
    });

    // If it wasn't active, open the clicked one
    if (!isActive) {
      clickedItem.classList.add('active');
      clickedItem.setAttribute('aria-selected', 'true');
      clickedItem.setAttribute('aria-expanded', 'true');
      clickedItem.setAttribute('tabindex', '0');
    }
  };

  // Attach event listeners
  serviceItems.forEach((item, index) => {
    // Desktop hover trigger
    item.addEventListener('mouseenter', () => {
      if (isDesktop()) {
        switchServiceDesktop(index);
      }
    });

    // Desktop/Mobile keyboard tab triggers
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (isDesktop()) {
          switchServiceDesktop(index);
        } else {
          handleAccordionToggle(item);
        }
      }
    });

    // Mobile click triggers
    const header = item.querySelector('.service-item-header');
    const triggerElement = header || item;
    
    triggerElement.addEventListener('click', (e) => {
      // If header link click, let it trigger but prevent page jump
      if (isDesktop()) {
        switchServiceDesktop(index);
      } else {
        handleAccordionToggle(item);
      }
    });
  });

  // Sync state on resize
  window.addEventListener('resize', () => {
    if (isDesktop()) {
      // Ensure one item is always active on desktop transition
      let hasActive = false;
      serviceItems.forEach((item, idx) => {
        if (item.classList.contains('active')) {
          hasActive = true;
          activeIndex = idx;
        }
      });
      if (!hasActive) {
        switchServiceDesktop(0);
      }
    }
  });
});
