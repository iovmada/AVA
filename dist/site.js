for (const select of document.querySelectorAll('[data-menu-jump]')) {
  select.addEventListener('change', () => {
    if (!select.value) return;
    location.hash = select.value;
    select.value = '';
  });
  select.closest('.menu-panel--mobile-select').dataset.menuSelectReady = '';
}

for (const menu of document.querySelectorAll('[data-menu]')) {
  const filters = menu.querySelectorAll('[data-menu-filter]');
  const groups = menu.querySelectorAll('[data-menu-group]');
  const select = menu.querySelector('[data-menu-select]');

  function showCategory(category) {
    for (const filter of filters) {
      filter.setAttribute('aria-pressed', String(filter.dataset.menuFilter === category));
    }
    for (const group of groups) {
      group.hidden = group.dataset.menuGroup !== category;
    }
    if (select) select.value = category;
  }

  for (const filter of filters) {
    filter.addEventListener('click', () => showCategory(filter.dataset.menuFilter));
  }
  if (select) {
    select.addEventListener('change', () => showCategory(select.value));
    showCategory(select.value);
    menu.dataset.menuSelectReady = '';
  }
}
