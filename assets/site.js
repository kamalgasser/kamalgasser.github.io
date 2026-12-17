const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('navigation');
const mobile = window.matchMedia('(max-width: 840px)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.hidden = mobile.matches && !open;
}
function syncMenu() {
  toggle.hidden = !mobile.matches;
  setMenu(false);
}
syncMenu();
mobile.addEventListener('change', syncMenu);
toggle.addEventListener('click', () => setMenu(nav.hidden));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
