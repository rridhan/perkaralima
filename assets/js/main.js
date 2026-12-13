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
