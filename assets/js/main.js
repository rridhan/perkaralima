const mobileNav = window.matchMedia('(width < 640px)');

const navToggle = document.querySelector('[data-action="toggle-nav"]');
const navMenu = navToggle ? document.getElementById(navToggle.getAttribute('aria-controls')) : null;

const setNavMenu = (visible) => {
  navMenu.dataset.visible = String(visible);
  navToggle.setAttribute('aria-expanded', String(visible));
};

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    if (!mobileNav.matches) return;
    setNavMenu(navMenu.dataset.visible !== 'true');
  });

  navMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setNavMenu(false);
    }
  });
}

const year = document.getElementById('year');
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const contactForm = document.getElementById('contact-form');
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const contactValidators = {
  'contact-name': (value) =>
    value.trim() ? '' : 'Please enter your name.',
  'contact-email': (value) => {
    if (!value.trim()) return 'Please enter your email address.';
    if (!EMAIL_PATTERN.test(value.trim())) {
      return 'Please enter a valid email address, like name@example.com.';
    }
    return '';
  },
  'contact-message': (value) =>
    value.trim() ? '' : 'Please enter a message.',
};

const setContactError = (field, message) => {
  const error = document.getElementById(`${field.id}-error`);
  if (message) {
    field.setAttribute('aria-invalid', 'true');
    error.textContent = message;
    error.hidden = false;
  } else {
    field.removeAttribute('aria-invalid');
    error.textContent = '';
    error.hidden = true;
  }
};

if (contactForm) {
  const fields = Object.keys(contactValidators)
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const status = contactForm.querySelector('.contact-form__status');

  fields.forEach((field) => {
    field.addEventListener('input', () => setContactError(field, ''));
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    let firstInvalid = null;

    fields.forEach((field) => {
      const message = contactValidators[field.id](field.value);
      setContactError(field, message);
      if (message && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    status.textContent =
      'Message sent — thank you! I will get back to you soon.';
    contactForm.reset();
  });
}

const themeToggle = document.querySelector('[data-action="toggle-theme"]');
const themeMeta = document.querySelector('meta[name="theme-color"]');

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  if (themeMeta) {
    themeMeta.setAttribute('content', theme === 'light' ? '#ffffff' : '#0a0a0a');
  }
  if (themeToggle) {
    themeToggle.setAttribute(
      'aria-label',
      `Switch to ${theme === 'light' ? 'dark' : 'light'} theme`
    );
  }
};

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next =
      document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });
}

applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

const revealElements = document.querySelectorAll('[data-reveal]');
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

if (revealElements.length) {
  if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.setAttribute('data-visible', 'true'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealElements.forEach((el) => observer.observe(el));
  }
}
