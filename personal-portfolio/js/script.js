/* ==========================================================================
   Personal Portfolio Interactive Script (Vanilla JS — Zero Dependencies)
   Author: Aryanandha Satheesh (Editable Template)
   Works offline via file:// and on static hosts (GitHub Pages, Netlify).
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. EDITABLE DATA (Update project details, certificates, & contact email)
   -------------------------------------------------------------------------- */
const PORTFOLIO_EMAIL = 'aryanandha.satheesh.it@example.com';

const TYPING_ROLES = [
  'Aspiring Software Developer',
  'Aryanandha Satheesh',
  'B.Tech Information Technology Student',
  'Full-Stack Web Developer',
  'Problem Solver & DSA Enthusiast',
  'UI/UX-Focused Frontend Builder'
];

const PROJECTS_DATA = {
  sms: {
    category: 'Academic System',
    title: 'Online Student Management System',
    image: './assets/images/project-sms.png',
    alt: 'Online Student Management System dashboard mockup',
    description:
      'A centralized academic administration portal built to manage student profiles, attendance logs, course registrations, and semester-wise grade analytics. Designed with normalized relational schemas and an intuitive dark-mode dashboard so faculty and students can locate information in seconds.',
    features: [
      'Unified dashboard tracking total enrollment, daily attendance percentage, and average GPA.',
      'Normalized SQL & DBMS schema minimizing duplicate records and speeding up filtered searches.',
      'Role-friendly layout separating admin record updates, faculty grading, and student views.',
      'Responsive tabular views with instant status indicators for active, probation, and honors records.'
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'SQL', 'DBMS'],
    github: 'https://github.com/aryanandhasatheesh-it/online-student-management-system'
  },
  'campus-nexus': {
    category: 'Web Platform',
    title: 'Campus Nexus',
    image: './assets/images/project-campus-nexus.png',
    alt: 'Campus Nexus university collaboration platform mockup',
    description:
      'Campus Nexus bridges the gap between departments, clubs, and students by combining campus events, study groups, class timetables, and curated study resources into one cohesive hub. Built with a mobile-first responsive UI for effortless access between lectures.',
    features: [
      'Interactive events feed with club highlights, RSVP cues, and deadline notifications.',
      'Study group boards allowing peers to organize exam preparation and share subject notes.',
      'Clean timetable widget providing quick visibility into daily lectures and lab schedules.',
      'Glassmorphic card layout optimized for smooth browsing across mobile, tablet, and desktop.'
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'Git & GitHub'],
    github: 'https://github.com/aryanandhasatheesh-it/campus-nexus'
  },
  'waste-machine': {
    category: 'IoT Prototype',
    title: 'Smart Waste Segregation Machine',
    image: './assets/images/project-waste-segregation.png',
    alt: 'Smart Waste Segregation Machine IoT hardware prototype',
    description:
      'An eco-focused embedded prototype that automates waste sorting right at the point of disposal. Using a combination of infrared, moisture, and inductive proximity sensors, the machine classifies incoming items into organic, metal, paper, and plastic compartments using servo actuation.',
    features: [
      'Multi-sensor classification pipeline combining moisture, inductive metal, and IR detection.',
      'Automated servo-driven intake chute directing items cleanly into color-coded compartments.',
      'Ultrasonic bin-level sensing with LED status alerts when a compartment approaches capacity.',
      'Modular embedded C & Python monitoring logic designed for low-cost campus deployment.'
    ],
    tags: ['C Programming', 'Python', 'IoT Sensors', 'Embedded Systems'],
    github: 'https://github.com/aryanandhasatheesh-it/smart-waste-segregation-machine'
  }
};

const CERTIFICATES_DATA = [
  {
    title: 'Python Programming & Automation',
    issuer: 'TechLearn Academy',
    year: '2026',
    credentialId: 'TLA-PY-2026-4812',
    image: './assets/certificates/cert-python.png',
    alt: 'Python Programming & Automation certificate awarded to Aryanandha Satheesh'
  },
  {
    title: 'Responsive Web Design',
    issuer: 'WebCraft Institute',
    year: '2025',
    credentialId: 'WCI-RWD-2025-1904',
    image: './assets/certificates/cert-webdev.png',
    alt: 'Responsive Web Design certificate awarded to Aryanandha Satheesh'
  },
  {
    title: 'Data Structures & Algorithms',
    issuer: 'CodeFoundry Academy',
    year: '2025',
    credentialId: 'CFA-DSA-2025-7731',
    image: './assets/certificates/cert-dsa.png',
    alt: 'Data Structures & Algorithms certificate awarded to Aryanandha Satheesh'
  },
  {
    title: 'SQL & Database Management',
    issuer: 'DataCore Learning',
    year: '2026',
    credentialId: 'DCL-SQL-2026-3395',
    image: './assets/certificates/cert-sql.png',
    alt: 'SQL & Database Management certificate awarded to Aryanandha Satheesh'
  }
];

/* --------------------------------------------------------------------------
   2. INITIALIZATION
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavigation();
  initTypingAnimation();
  initScrollRevealAndBars();
  initSkillFilters();
  initProjectModal();
  initCertificateLightbox();
  initContactForm();
  initCopyEmail();
  initFooterUtilities();
});

/* --------------------------------------------------------------------------
   3. LIGHT / DARK THEME TOGGLE (Persisted in localStorage)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const metaTheme = document.getElementById('meta-theme-color');
  const root = document.documentElement;

  const updateMetaColor = (theme) => {
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f5f7fc' : '#070b14');
    }
    if (toggleBtn) {
      const nextMode = theme === 'light' ? 'dark' : 'light';
      toggleBtn.setAttribute('aria-label', `Switch to ${nextMode} mode`);
      toggleBtn.setAttribute('title', `Switch to ${nextMode} mode`);
    }
  };

  updateMetaColor(root.getAttribute('data-theme') || 'dark');

  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch (err) {
      // Ignore storage errors in restricted contexts
    }
    updateMetaColor(next);
  });
}

/* --------------------------------------------------------------------------
   4. FIXED NAVBAR, ACTIVE SCROLL-SPY, SCROLL PROGRESS & MOBILE MENU
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const hamburger = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const backToTop = document.getElementById('back-to-top');
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  // Close mobile menu helper
  const closeMenu = () => {
    if (!navMenu || !hamburger) return;
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
  };

  // Toggle mobile hamburger menu
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    // Close menu when a link is clicked
    navLinks.forEach((link) => link.addEventListener('click', closeMenu));

    // Close menu when clicking outside header
    document.addEventListener('click', (event) => {
      if (navMenu.classList.contains('open') && !header.contains(event.target)) {
        closeMenu();
      }
    });

    // Close menu on Escape
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMenu();
        hamburger.focus();
      }
    });
  }

  // Update active link based on scroll position
  const updateActiveSection = () => {
    const scrollPos = window.scrollY + (header ? header.offsetHeight : 76) + 80;
    let activeId = sections[0] ? sections[0].id : 'home';

    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        activeId = section.id;
      }
    }

    // Highlight Contact when scrolled to the very bottom
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      activeId = 'contact';
    }

    navLinks.forEach((link) => {
      const isActive = link.dataset.section === activeId;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  // Scroll listener (throttled with requestAnimationFrame)
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 20);
      if (backToTop) backToTop.classList.toggle('visible', y > 420);

      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
        progressBar.style.width = `${pct}%`;
      }

      updateActiveSection();
      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   5. ANIMATED TYPING EFFECT
   -------------------------------------------------------------------------- */
function initTypingAnimation() {
  const target = document.getElementById('typed-text');
  if (!target) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    target.textContent = TYPING_ROLES[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = TYPING_ROLES[0].length;
  let isDeleting = true;

  const tick = () => {
    const currentRole = TYPING_ROLES[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    target.textContent = currentRole.slice(0, charIndex);

    let delay = isDeleting ? 38 : 68;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1900; // Pause when full phrase is visible
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % TYPING_ROLES.length;
      delay = 360;
    }

    window.setTimeout(tick, delay);
  };

  // Start after a pleasant initial pause so the first role is readable immediately
  window.setTimeout(tick, 1800);
}

/* --------------------------------------------------------------------------
   6. SCROLL REVEAL, SKILL PROGRESS BARS & STAT COUNTERS
   -------------------------------------------------------------------------- */
function initScrollRevealAndBars() {
  const revealEls = document.querySelectorAll('.reveal');
  const progressBars = document.querySelectorAll('.progress-fill');
  const counters = document.querySelectorAll('.stat-value[data-count]');

  const animateBar = (bar) => {
    const target = Number(bar.dataset.progress || 0);
    bar.style.width = `${Math.min(100, Math.max(0, target))}%`;
  };

  const animateCounter = (el) => {
    const end = parseFloat(el.dataset.count || '0');
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      // Ease-out cubic curve
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = end * eased;
      el.textContent = `${value.toFixed(decimals)}${suffix}`;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = `${end.toFixed(decimals)}${suffix}`;
      }
    };

    window.requestAnimationFrame(step);
  };

  // Fallback for older browsers without IntersectionObserver
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    progressBars.forEach(animateBar);
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');

        // Animate progress bars inside newly revealed skill cards
        entry.target.querySelectorAll('.progress-fill').forEach((bar) => {
          animateBar(bar);
        });

        // Animate counters inside hero stats strip
        entry.target.querySelectorAll('.stat-value[data-count]').forEach((counter) => {
          if (!counter.dataset.animated) {
            counter.dataset.animated = 'true';
            animateCounter(counter);
          }
        });

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
}

/* --------------------------------------------------------------------------
   7. SKILLS CATEGORY FILTER TABS
   -------------------------------------------------------------------------- */
function initSkillFilters() {
  const tabs = Array.from(document.querySelectorAll('.filter-tab[data-skill-filter]'));
  const cards = Array.from(document.querySelectorAll('.skill-card[data-category]'));
  if (!tabs.length || !cards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.skillFilter;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) {
          card.classList.add('is-visible');
          const bar = card.querySelector('.progress-fill');
          if (bar) {
            bar.style.width = `${bar.dataset.progress}%`;
          }
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   8. ACCESSIBLE MODAL HELPERS
   -------------------------------------------------------------------------- */
let lastFocusedElement = null;

function openModal(modal) {
  if (!modal) return;
  lastFocusedElement = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';

  const closeBtn = modal.querySelector('[data-close-modal]');
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

/* --------------------------------------------------------------------------
   9. PROJECT DETAILS MODAL
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const triggerBtns = document.querySelectorAll('.view-project-btn[data-project]');
  if (!modal || !triggerBtns.length) return;

  const imgEl = document.getElementById('project-modal-img');
  const categoryEl = document.getElementById('project-modal-category');
  const titleEl = document.getElementById('project-modal-title');
  const descEl = document.getElementById('project-modal-desc');
  const featuresEl = document.getElementById('project-modal-features');
  const tagsEl = document.getElementById('project-modal-tags');
  const githubEl = document.getElementById('project-modal-github');

  triggerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = PROJECTS_DATA[btn.dataset.project];
      if (!data) return;

      imgEl.src = data.image;
      imgEl.alt = data.alt;
      categoryEl.textContent = data.category;
      titleEl.textContent = data.title;
      descEl.textContent = data.description;
      githubEl.href = data.github;

      featuresEl.innerHTML = '';
      data.features.forEach((feature) => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresEl.appendChild(li);
      });

      tagsEl.innerHTML = '';
      data.tags.forEach((tag) => {
        const li = document.createElement('li');
        li.textContent = tag;
        tagsEl.appendChild(li);
      });

      openModal(modal);
    });
  });

  // Close buttons & backdrop click
  modal.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(modal));
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal(modal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal(modal);
    }
  });
}

/* --------------------------------------------------------------------------
   10. CERTIFICATE LIGHTBOX PREVIEW (with Keyboard Arrow Navigation)
   -------------------------------------------------------------------------- */
function initCertificateLightbox() {
  const modal = document.getElementById('cert-modal');
  const cards = document.querySelectorAll('.cert-card[data-cert-index]');
  if (!modal || !cards.length) return;

  const imgEl = document.getElementById('cert-modal-img');
  const titleEl = document.getElementById('cert-modal-title');
  const metaEl = document.getElementById('cert-modal-meta');
  const counterEl = document.getElementById('cert-counter');
  const prevBtn = document.getElementById('cert-prev');
  const nextBtn = document.getElementById('cert-next');

  let activeIndex = 0;

  const renderCertificate = (index) => {
    const total = CERTIFICATES_DATA.length;
    activeIndex = (index + total) % total;
    const cert = CERTIFICATES_DATA[activeIndex];

    imgEl.src = cert.image;
    imgEl.alt = cert.alt;
    titleEl.textContent = cert.title;
    metaEl.textContent = `${cert.issuer} • ${cert.year} • ID: ${cert.credentialId}`;
    counterEl.textContent = `${activeIndex + 1} / ${total}`;
  };

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      renderCertificate(Number(card.dataset.certIndex || 0));
      openModal(modal);
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => renderCertificate(activeIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => renderCertificate(activeIndex + 1));
  }

  modal.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(modal));
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal(modal);
  });

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;
    if (event.key === 'Escape') closeModal(modal);
    if (event.key === 'ArrowLeft') renderCertificate(activeIndex - 1);
    if (event.key === 'ArrowRight') renderCertificate(activeIndex + 1);
  });
}

/* --------------------------------------------------------------------------
   11. CONTACT FORM (mailto: with Real-Time JavaScript Validation)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');
  const charCounter = document.getElementById('char-counter');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFieldError = (input, errorEl, message) => {
    const group = input.closest('.form-group');
    if (group) group.classList.toggle('has-error', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (errorEl) errorEl.textContent = message || '';
    return !message;
  };

  const validateName = () => {
    const val = nameInput.value.trim();
    if (!val) return setFieldError(nameInput, nameError, 'Please enter your name.');
    if (val.length < 2) return setFieldError(nameInput, nameError, 'Name must be at least 2 characters.');
    return setFieldError(nameInput, nameError, '');
  };

  const validateEmail = () => {
    const val = emailInput.value.trim();
    if (!val) return setFieldError(emailInput, emailError, 'Please enter your email address.');
    if (!emailRegex.test(val)) return setFieldError(emailInput, emailError, 'Please enter a valid email address.');
    return setFieldError(emailInput, emailError, '');
  };

  const validateMessage = () => {
    const val = messageInput.value.trim();
    if (!val) return setFieldError(messageInput, messageError, 'Please write a short message.');
    if (val.length < 10) return setFieldError(messageInput, messageError, 'Message must be at least 10 characters.');
    return setFieldError(messageInput, messageError, '');
  };

  // Live character counter
  if (charCounter) {
    messageInput.addEventListener('input', () => {
      charCounter.textContent = `${messageInput.value.length} / 1000`;
      if (messageInput.closest('.form-group').classList.contains('has-error')) {
        validateMessage();
      }
    });
  }

  nameInput.addEventListener('blur', validateName);
  emailInput.addEventListener('blur', validateEmail);
  messageInput.addEventListener('blur', validateMessage);

  nameInput.addEventListener('input', () => {
    if (nameInput.closest('.form-group').classList.contains('has-error')) validateName();
  });
  emailInput.addEventListener('input', () => {
    if (emailInput.closest('.form-group').classList.contains('has-error')) validateEmail();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      showToast('Please fix the highlighted fields before sending.');
      return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\n— Sent from your portfolio website`
    );

    const mailtoUrl = `mailto:${PORTFOLIO_EMAIL}?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;

    showToast('Opening your email client with the prepared message!');
    form.reset();
    if (charCounter) charCounter.textContent = '0 / 1000';
  });
}

/* --------------------------------------------------------------------------
   12. ONE-CLICK COPY EMAIL
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  const emailEl = document.getElementById('email-value');
  if (!copyBtn || !emailEl) return;

  copyBtn.addEventListener('click', async () => {
    const email = emailEl.textContent.trim();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        // Fallback for file:// or non-secure contexts
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      showToast('Email address copied to clipboard!');
    } catch (err) {
      showToast(`Email: ${email}`);
    }
  });
}

/* --------------------------------------------------------------------------
   13. FOOTER YEAR & BACK TO TOP BUTTON
   -------------------------------------------------------------------------- */
function initFooterUtilities() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   14. TOAST NOTIFICATION HELPER
   -------------------------------------------------------------------------- */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}
