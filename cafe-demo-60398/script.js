(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  const navLinks = nav ? nav.querySelectorAll('a[href^="#"]') : [];

  const closeNav = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
    navLinks.forEach((link) => link.addEventListener('click', closeNav));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });
  }

  const filterButtons = [...document.querySelectorAll('.filter-button[data-filter]')];
  const cards = [...document.querySelectorAll('.menu-card[data-category]')];
  const status = document.querySelector('#filter-status');
  const names = {
    all: 'كل الأصناف',
    hot: 'القهوة الساخنة',
    cold: 'المشروبات الباردة',
    bake: 'المخبوزات'
  };

  const applyFilter = (category) => {
    let visible = 0;
    cards.forEach((card) => {
      const show = category === 'all' || card.dataset.category === category;
      card.hidden = !show;
      if (show) visible += 1;
    });
    filterButtons.forEach((button) => {
      const active = button.dataset.filter === category;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (status) status.textContent = `${names[category] || names.all}: ${visible} أصناف تجريبية.`;
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => applyFilter(button.dataset.filter || 'all'));
  });
  applyFilter('all');
})();
