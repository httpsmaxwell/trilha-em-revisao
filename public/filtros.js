function normalize(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR');
}

for (const section of document.querySelectorAll('[data-filter]')) {
  const input = section.querySelector('input');
  const empty = section.querySelector('[data-empty]');
  const groups = [...section.querySelectorAll('[data-group]')];
  const entries = [...section.querySelectorAll('[data-entry]')].map((element) => ({
    element,
    search: normalize(`${element.querySelector('summary')?.textContent || element.textContent} ${element.dataset.keywords || ''}`),
  }));
  input.addEventListener('input', () => {
    const terms = normalize(input.value).trim().split(/\s+/);
    let matches = 0;
    for (const { element, search } of entries) {
      const match = terms.every((term) => search.includes(term));
      element.hidden = !match;
      matches += Number(match);
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('[data-entry]:not([hidden])');
    }
    empty.hidden = matches > 0;
  });
}

function revealLinkedEntry() {
  const entry = document.getElementById(window.location.hash.slice(1));
  if (!entry?.matches('[data-entry], [data-group]')) return;
  if (entry.hidden) {
    const search = entry.closest('[data-filter]').querySelector('input');
    search.value = '';
    search.dispatchEvent(new Event('input'));
    entry.scrollIntoView();
  }
  const details = entry.querySelector('details');
  if (details) details.open = true;
}

window.addEventListener('hashchange', revealLinkedEntry);
revealLinkedEntry();
