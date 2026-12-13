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
