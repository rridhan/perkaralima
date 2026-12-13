const mobileNav = window.matchMedia('(width < 640px)');

document.querySelectorAll('[data-action="toggle-menu"]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!mobileNav.matches) return;
    const target = document.getElementById(btn.dataset.target);
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    target.toggleAttribute('hidden');
  });
});

const year = document.getElementById('year');
if (year) {
  year.textContent = String(new Date().getFullYear());
}
