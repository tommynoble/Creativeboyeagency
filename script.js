/* ============================================
   CreativeBoye Agency — JavaScript
   Navigation, Scroll Animations, Form Handling
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // === NAVIGATION: Scroll Effect ===
  const nav = document.getElementById('main-nav');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const navActions = document.querySelector('.nav-actions');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // === MOBILE NAV TOGGLE ===
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('mobile-open');
    navActions.classList.toggle('mobile-open');
    document.body.style.overflow = navLinks.classList.contains('mobile-open') ? 'hidden' : '';
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('mobile-open');
      navActions.classList.remove('mobile-open');
      document.body.style.overflow = '';
    });
  });

  // === ACTIVE NAV LINK on scroll ===
  const sections = document.querySelectorAll('section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        allNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);

  // === SCROLL ANIMATIONS (Intersection Observer) ===
  const animatedElements = document.querySelectorAll('[data-animate]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay') || 0;
          setTimeout(() => {
            entry.target.classList.add('in-view');
          }, parseInt(delay));
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: '0px 0px -80px 0px',
      threshold: 0.1,
    }
  );

  animatedElements.forEach(el => observer.observe(el));

  // === SMOOTH SCROLL for all anchor links ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        const navHeight = nav.offsetHeight;
        const targetPosition = target.offsetTop - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  // === PAGE TRANSITIONS (fade out before internal navigation) ===
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isInternalPageLink(link) {
    if (!link) return false;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return false;
    if (link.target && link.target !== '_self') return false;
    if (link.hasAttribute('download')) return false;
    let url;
    try {
      url = new URL(link.href, window.location.href);
    } catch (err) {
      return false;
    }
    if (url.origin !== window.location.origin) return false;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return false;
    return true;
  }

  if (!prefersReducedMotion) {
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest('a');
      if (!isInternalPageLink(link)) return;

      e.preventDefault();
      const destination = link.href;
      document.body.classList.add('page-exiting');
      setTimeout(() => {
        window.location.href = destination;
      }, 260);
    });
  }

  // Reset fade state if the page is restored from the back/forward cache
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      document.body.classList.remove('page-exiting');
    }
  });

  // === FORM HANDLING ===
  window.handleSubmit = function (e) {
    e.preventDefault();
    const form = e.target;
    const submitBtn = document.getElementById('submit-btn');
    const originalText = submitBtn.innerHTML;

    // Loading state
    submitBtn.innerHTML = `
      <span>Sending...</span>
      <svg class="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" opacity="0.25"/>
        <path d="M12 2a10 10 0 019.95 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';

    // Simulate submission (replace with actual API call)
    setTimeout(() => {
      submitBtn.innerHTML = `
        <span>Message Sent Successfully ✓</span>
      `;
      submitBtn.style.background = '#28c840';

      setTimeout(() => {
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.style.background = '';
      }, 3000);
    }, 1500);
  };

  // === TERMINAL TYPING EFFECT ===
  const terminalLines = document.querySelectorAll('.terminal-line');
  terminalLines.forEach((line, index) => {
    line.style.opacity = '0';
    line.style.transform = 'translateY(8px)';
    line.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  });

  const terminalObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const lines = entry.target.querySelectorAll('.terminal-line');
          lines.forEach((line, index) => {
            setTimeout(() => {
              line.style.opacity = '1';
              line.style.transform = 'translateY(0)';
            }, index * 300);
          });
          terminalObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  const terminalBody = document.querySelector('.terminal-body');
  if (terminalBody) {
    terminalObserver.observe(terminalBody);
  }

  // === COUNTER ANIMATION (Hero Metrics) ===
  function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'));
      const suffix = counter.textContent.replace(/\d+/, '').trim();
      let current = 0;
      const increment = Math.ceil(target / 30);
      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        counter.textContent = current + suffix;
      }, 50);
    });
  }

  const heroObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          heroObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  const metricsEl = document.querySelector('.hero-metrics');
  if (metricsEl) {
    heroObserver.observe(metricsEl);
  }

  // === SPINNER CSS (inject) ===
  const spinnerCSS = document.createElement('style');
  spinnerCSS.textContent = `
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .spinner {
      animation: spin 1s linear infinite;
    }
  `;
  document.head.appendChild(spinnerCSS);
});
