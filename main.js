// Menu met logo: logo blijft groot tot je een flink stuk langs de headerfoto bent gescrold
const kop = document.querySelector('header');
const hero = document.querySelector('.hero');
function drempel(){ return hero ? Math.max(220, hero.offsetHeight * 0.5) : 220; }
function check(){ kop.classList.toggle('klein', window.scrollY > drempel()); }
addEventListener('scroll', check, {passive:true});
addEventListener('resize', check);
check();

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
