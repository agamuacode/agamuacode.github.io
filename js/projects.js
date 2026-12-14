(() => {
  const searchForm = document.getElementById('project-search-form');
  const searchInput = document.getElementById('project-search');
  const grid = document.getElementById('project-grid');
  const filters = document.getElementById('project-filters');
  const count = document.getElementById('project-count');
  const emptyState = document.getElementById('project-empty');
  const resetButton = document.getElementById('project-reset');

  if (!searchForm || !searchInput || !grid || !filters || !count || !emptyState || !resetButton) return;

  const cards = [...grid.querySelectorAll('[data-project-card]')];
  let activeCategory = 'all';

  function renderProjects() {
    const query = searchInput.value.trim().toLocaleLowerCase('id');
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
      const searchableText = `${card.dataset.search || ''} ${card.textContent}`.toLocaleLowerCase('id');
      const matchesSearch = !query || searchableText.includes(query);
      card.hidden = !(matchesCategory && matchesSearch);
      if (!card.hidden) visibleCount += 1;
    });

    count.textContent = `${visibleCount} dari ${cards.length} proyek`;
    emptyState.hidden = visibleCount > 0;
  }

  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    renderProjects();
  });
  searchInput.addEventListener('input', renderProjects);
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-project-filter]');
    if (!button) return;
    activeCategory = button.dataset.projectFilter;
    filters.querySelectorAll('[data-project-filter]').forEach((filter) => {
      filter.setAttribute('aria-pressed', String(filter === button));
    });
    renderProjects();
  });
  resetButton.addEventListener('click', () => {
    activeCategory = 'all';
    searchInput.value = '';
    filters.querySelectorAll('[data-project-filter]').forEach((filter) => {
      filter.setAttribute('aria-pressed', String(filter.dataset.projectFilter === 'all'));
    });
    renderProjects();
  });

  renderProjects();
})();
