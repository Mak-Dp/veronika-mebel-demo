// Плавна поява блоків під час прокручування
document.documentElement.classList.add('js');
const see = new IntersectionObserver(items => items.forEach(i => {
  if (i.isIntersecting) i.target.classList.add('show');
}));
document.querySelectorAll('.reveal').forEach(el => see.observe(el));
// Фільтр на сторінці робіт
document.querySelectorAll('[data-f]').forEach(btn => btn.onclick = () => {
  document.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('on', b === btn));
  document.querySelectorAll('figure').forEach(f =>
    f.hidden = btn.dataset.f !== 'all' && f.dataset.cat !== btn.dataset.f);
});