// Menu met logo: schuift geleidelijk mee tijdens de eerste 260px scrollen
const kop = document.querySelector('header');
const AFSTAND = 260;
let wacht = false;
function update(){
  const p = Math.min(1, Math.max(0, window.scrollY / AFSTAND));
  document.documentElement.style.setProperty('--p', p.toFixed(3));
  kop.classList.toggle('klein', p >= 1);
  wacht = false;
}
addEventListener('scroll', () => { if (!wacht) { wacht = true; requestAnimationFrame(update); } }, {passive:true});
update();

// Mobiel menu
const knop = document.querySelector('.menu-knop');
knop.addEventListener('click', () => {
  const nav = knop.closest('nav');
  nav.classList.toggle('open');
  knop.setAttribute('aria-expanded', nav.classList.contains('open'));
});

// Tekst die omhoog komt zodra hij in beeld scrollt
const obs = new IntersectionObserver(items => items.forEach(i => {
  if (i.isIntersecting) { i.target.classList.add('zichtbaar'); obs.unobserve(i.target); }
}), {threshold: .15});
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
