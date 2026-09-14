// Navigation is an enhancement: all anchors and the abstract work without JS.
const navigation = [...document.querySelectorAll('nav a[href^="#"]')];
const sections = navigation.map(link => document.querySelector(link.getAttribute('href')));
let scheduled = false;
function updateNavigation() {
  const threshold = document.querySelector('.masthead').getBoundingClientRect().height + 90;
  let current = null;
  sections.forEach(section => {
    if (section && section.getBoundingClientRect().top <= threshold) current = section.id;
  });
  // The final section may be too short to reach the top of a tall viewport.
  if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2) {
    current = sections.at(-1)?.id;
  }
  navigation.forEach(link => {
    if (link.getAttribute('href') === `#${current}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scheduled = false;
}
window.addEventListener('scroll', () => {
  if (!scheduled) { scheduled = true; requestAnimationFrame(updateNavigation); }
}, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('pageshow', updateNavigation);
updateNavigation();
