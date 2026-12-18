const menus = [...document.querySelectorAll('nav details')];

menus.forEach(menu => {
  menu.addEventListener('toggle', () => {
    if (menu.open) menus.filter(other => other !== menu).forEach(other => { other.open = false; });
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
});
document.addEventListener('click', event => {
  menus.filter(menu => !menu.contains(event.target)).forEach(menu => { menu.open = false; });
});
const showcase = document.querySelector('.hero-photo');
if (showcase) {
  const items = [...document.querySelectorAll('#products .product-image')];
  const [back, next, toggle] = showcase.querySelectorAll('button');
  const link = showcase.querySelector('a');
  let index = 0;
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function step(delta) {
    index = (index + delta + items.length) % items.length;
    const item = items[index];
    link.href = item.href;
    link.replaceChildren(item.querySelector('img').cloneNode());
    showcase.querySelector('span').textContent = link.firstChild.alt;
  }
  function pause(value) {
    paused = value;
    toggle.textContent = paused ? 'Play' : 'Pause';
  }
  pause(paused);
  back.onclick = () => { pause(true); step(-1); };
  next.onclick = () => { pause(true); step(1); };
  toggle.onclick = () => pause(!paused);
  setInterval(() => {
    if (!paused && !document.hidden && !showcase.matches(':hover') && document.activeElement !== link) step(1);
  }, 5000);
}
