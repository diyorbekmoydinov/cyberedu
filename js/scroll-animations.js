/* ========================================
   HunterEdu.uz — Scroll Animations v1.0
   IntersectionObserver based scroll animations
   ======================================== */

(function() {
  'use strict';

  // Scroll animation observer
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        // Unobserve after animation (performance)
        if (!entry.target.hasAttribute('data-anim-repeat')) {
          animObserver.unobserve(entry.target);
        }
      } else if (entry.target.hasAttribute('data-anim-repeat')) {
        entry.target.classList.remove('in-view');
      }
    });
  }, observerOptions);

  // Observe all animation elements
  function initScrollAnimations() {
    const animClasses = [
      '.anim-fade-up', '.anim-fade-down', '.anim-fade-left', '.anim-fade-right',
      '.anim-scale-in', '.anim-scale-up', '.anim-rotate-in', '.anim-blur-in',
      '.anim-fade-in'
    ];

    const selector = animClasses.join(', ');
    document.querySelectorAll(selector).forEach(el => {
      animObserver.observe(el);
    });
  }

  // Counter animation
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count') || el.textContent);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = parseInt(el.getAttribute('data-duration') || '2000');
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);

      el.textContent = current.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // Counter observer
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  function initCounters() {
    document.querySelectorAll('.counter-animate, [data-count]').forEach(el => {
      counterObserver.observe(el);
    });
  }

  // Stagger children animation
  function initStagger() {
    document.querySelectorAll('[data-stagger]').forEach(container => {
      const delay = parseFloat(container.getAttribute('data-stagger') || '0.08');
      const children = container.children;
      Array.from(children).forEach((child, i) => {
        child.style.transitionDelay = (i * delay) + 's';
      });
    });
  }

  // Progress bar animation
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.progress-fill');
        if (fill) {
          const targetWidth = fill.getAttribute('data-width') || fill.style.width;
          fill.style.width = '0';
          requestAnimationFrame(() => {
            fill.style.transition = 'width 1.5s cubic-bezier(0.16, 1, 0.3, 1)';
            fill.style.width = targetWidth;
          });
        }
        progressObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  function initProgressBars() {
    document.querySelectorAll('.progress-bar-animated').forEach(el => {
      progressObserver.observe(el);
    });
  }

  // Accordion functionality
  function initAccordions() {
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const item = header.closest('.accordion-item');
        const content = item.querySelector('.accordion-content');
        const isActive = item.classList.contains('active');

        // Close all siblings
        const parent = item.parentElement;
        if (parent && !parent.hasAttribute('data-multi')) {
          parent.querySelectorAll('.accordion-item.active').forEach(active => {
            if (active !== item) {
              active.classList.remove('active');
              active.querySelector('.accordion-content').style.maxHeight = '0';
            }
          });
        }

        if (isActive) {
          item.classList.remove('active');
          content.style.maxHeight = '0';
        } else {
          item.classList.add('active');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    });
  }

  // Initialize everything on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    initScrollAnimations();
    initCounters();
    initStagger();
    initProgressBars();
    initAccordions();
  }

  // Re-init on dynamic content (for SPA-like behavior)
  window.HunterEduAnim = {
    refresh: init,
    observeElement: (el) => animObserver.observe(el)
  };
})();
