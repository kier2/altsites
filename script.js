/* ========================================
   AltSites – Main JavaScript
   ======================================== */

(function () {
  'use strict';

  /* --------------------------------------------------
     1. NAVBAR — Scroll shadow + Mobile burger menu
  -------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const burger = document.querySelector('.navbar__burger');
  const navLinks = document.querySelector('.navbar__links');

  // Add shadow when scrolled
  window.addEventListener('scroll', function () {
    navbar.classList.toggle('navbar--scrolled', window.scrollY > 10);
  }, { passive: true });

  // Burger toggle
  if (burger && navLinks) {
    burger.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('navbar__links--open');
      burger.setAttribute('aria-expanded', isOpen);
    });

    // Close nav when a link is clicked
    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        navLinks.classList.remove('navbar__links--open');
        burger.setAttribute('aria-expanded', false);
      }
    });

    // Close on click outside
    document.addEventListener('click', function (e) {
      if (!navbar.contains(e.target)) {
        navLinks.classList.remove('navbar__links--open');
        burger.setAttribute('aria-expanded', false);
      }
    });
  }

  /* --------------------------------------------------
     2. SMOOTH SCROLL — anchor links
  -------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navbarHeight = navbar ? navbar.getBoundingClientRect().height : 72;
        const top = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* --------------------------------------------------
     3. CARE PLANS TOGGLE — Monthly / Yearly pricing
  -------------------------------------------------- */
  const careTabs = document.querySelectorAll('.care__tab');
  const priceAmounts = document.querySelectorAll('.pricing__amount[data-monthly]');

  careTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      // Update active tab
      careTabs.forEach(function (t) { t.classList.remove('care__tab--active'); });
      tab.classList.add('care__tab--active');

      const period = tab.dataset.period; // 'monthly' or 'yearly'

      // Flash-update prices
      priceAmounts.forEach(function (el) {
        el.classList.add('updating');
        setTimeout(function () {
          const val = el.getAttribute('data-' + period);
          if (val) el.textContent = val;
          el.classList.remove('updating');
        }, 150);
      });
    });
  });

  /* --------------------------------------------------
     4. TICKER — Clone items for seamless loop
     (In case JS is needed; CSS handles animation,
      but we ensure the track has enough items.)
  -------------------------------------------------- */
  document.querySelectorAll('.ticker-items').forEach(function (track) {
    // Duplicate items so the CSS -50% translation creates a seamless loop
    const originalItems = Array.from(track.children);
    if (originalItems.length > 0 && track.children.length <= originalItems.length) {
      // Already duplicated in HTML? Skip. Otherwise clone.
      const clone = document.createDocumentFragment();
      originalItems.forEach(function (item) {
        clone.appendChild(item.cloneNode(true));
      });
      track.appendChild(clone);
    }
  });

  /* --------------------------------------------------
     5. TIMELINE — Activate steps on scroll
  -------------------------------------------------- */
  const timelineSteps = document.querySelectorAll('.timeline__step');

  if (timelineSteps.length > 0 && 'IntersectionObserver' in window) {
    const timelineObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, {
      threshold: 0.4,
      rootMargin: '0px 0px -60px 0px'
    });

    timelineSteps.forEach(function (step) {
      timelineObserver.observe(step);
    });
  }

  /* --------------------------------------------------
     6. FADE-UP — General scroll-reveal animation
  -------------------------------------------------- */
  // Add fade-up class to key elements
  const fadeTargets = [
    '.problem__card',
    '.why__card',
    '.demo__card',
    '.features__card',
    '.pricing__card',
  ];

  fadeTargets.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.classList.add('fade-up');
    });
  });

  if ('IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target); // fire once
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.fade-up').forEach(function (el) {
      fadeObserver.observe(el);
    });
  } else {
    // Fallback: show all immediately if IO not supported
    document.querySelectorAll('.fade-up').forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* --------------------------------------------------
     7. ACTIVE NAV LINK — Highlight current section
  -------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.navbar__links a[href^="#"]');

  if (sections.length > 0 && navLinkEls.length > 0 && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinkEls.forEach(function (link) {
            link.style.color = '';
            if (link.getAttribute('href') === '#' + id) {
              link.style.color = '#1a1a1a';
            }
          });
        }
      });
    }, {
      threshold: 0.3,
      rootMargin: '-72px 0px 0px 0px'
    });

    sections.forEach(function (s) { sectionObserver.observe(s); });
  }

  /* --------------------------------------------------
     8. NAVBAR BURGER ANIMATION
  -------------------------------------------------- */
  if (burger) {
    burger.addEventListener('click', function () {
      burger.classList.toggle('burger--open');
    });
  }

})();
