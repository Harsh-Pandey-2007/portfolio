/**
 * Main Application Controller
 * Harsh Pandey Portfolio — "THE DUAL WORLD // FROM REAL LIFE TO DIGITAL"
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Navigation Scroll Spy & Header State
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');
  const progressBar = document.querySelector('.scroll-progress-bar');

  const updateScrollState = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    
    // Header shadow on scroll
    if (header) {
      if (scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Scroll Progress Bar
    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }

    // Active Section Spy
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  // 2. Mobile Drawer Menu Toggle & Accessibility Focus Trap
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMobileMenu = (forceClose = false) => {
    if (!mobileMenuBtn || !mobileDrawer) return;

    const isOpen = forceClose ? true : mobileMenuBtn.classList.contains('open');
    if (isOpen) {
      mobileMenuBtn.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileDrawer.classList.remove('open');
      document.body.style.overflow = '';
    } else {
      mobileMenuBtn.classList.add('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
      mobileDrawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer?.classList.contains('open')) {
      toggleMobileMenu(true);
    }
  });

  // 3. Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal-init');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback
    revealElements.forEach(el => el.classList.add('reveal-visible'));
  }

  // 4. Back to Top Button
  const backToTopBtn = document.querySelector('.back-to-top-btn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 5. Real-time System Telemetry Clock (IST / UTC)
  const clockElement = document.getElementById('live-telemetry-clock');
  const updateClock = () => {
    if (!clockElement) return;
    const now = new Date();
    const utcHours = String(now.getUTCHours()).padStart(2, '0');
    const utcMinutes = String(now.getUTCMinutes()).padStart(2, '0');
    const utcSeconds = String(now.getUTCSeconds()).padStart(2, '0');
    clockElement.textContent = `UTC ${utcHours}:${utcMinutes}:${utcSeconds}`;
  };
  setInterval(updateClock, 1000);
  updateClock();

  // 6. Resume Modal Controller
  const resumeModal = document.getElementById('resume-modal');
  const openResumeBtns = document.querySelectorAll('[data-open-modal="resume"]');
  const closeResumeBtns = document.querySelectorAll('[data-close-modal]');
  const printResumeBtn = document.querySelector('[data-print-resume]');
  let lastFocusedElement = null;

  const openResumeModal = () => {
    if (!resumeModal) return;
    lastFocusedElement = document.activeElement;
    resumeModal.classList.add('open');
    resumeModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Focus close button inside modal for accessibility
    const closeBtn = resumeModal.querySelector('.btn-close-modal');
    if (closeBtn) closeBtn.focus();
  };

  const closeResumeModal = () => {
    if (!resumeModal) return;
    resumeModal.classList.remove('open');
    resumeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement) lastFocusedElement.focus();
  };

  openResumeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openResumeModal();
    });
  });

  closeResumeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      closeResumeModal();
    });
  });

  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        closeResumeModal();
      }
    });
  }

  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => {
      window.print();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (resumeModal?.classList.contains('open')) {
        closeResumeModal();
      }
    }
  });

  // 7. Quick Email Preset Pills Action
  const emailPresetBtns = document.querySelectorAll('.email-preset-pill');
  emailPresetBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const subject = btn.getAttribute('data-subject') || 'Collaboration Inquiry';
      const body = btn.getAttribute('data-body') || 'Hi Harsh,%0D%0A%0D%0AI came across your portfolio and would like to connect.';
      window.location.href = `mailto:pandeyharshvij@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    });
  });
});
