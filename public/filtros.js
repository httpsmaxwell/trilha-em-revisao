function normalize(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR');
}

for (const section of document.querySelectorAll('[data-filter]')) {
  const input = section.querySelector('input');
  const searchPanel = section.querySelector('[data-search]');
  const status = section.querySelector('[role="status"]');
  const clear = section.querySelector('button');
  const label = section.dataset.filter;
  const groups = [...section.querySelectorAll('[data-group]')];
  const entries = [...section.querySelectorAll('[data-entry]')].map((element) => ({
    element,
    search: normalize(`${element.querySelector('summary')?.textContent || element.textContent} ${element.dataset.keywords || ''}`),
  }));
  function filter() {
    const query = normalize(input.value).trim();
    const terms = query ? query.split(/\s+/) : [];
    let matches = 0;
    for (const { element, search } of entries) {
      const match = terms.every((term) => search.includes(term));
      element.hidden = !match;
      matches += Number(match);
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('[data-entry]:not([hidden])');
    }
    clear.hidden = input.value.length === 0;
    if (!query) {
      status.textContent = '';
    } else if (matches === 0) {
      status.textContent = label === 'aula' ? 'Nenhuma aula encontrada.' : 'Nenhum assunto encontrado.';
    } else {
      const results = label === 'aula' ? ['aula encontrada', 'aulas encontradas'] : ['assunto encontrado', 'assuntos encontrados'];
      status.textContent = `${matches} ${results[Number(matches !== 1)]}.`;
    }
  }

  input.addEventListener('input', filter);
  clear.addEventListener('click', () => {
    input.value = '';
    input.focus();
    filter();
  });
  searchPanel.hidden = false;
  filter();
}

const mobile = window.matchMedia('(max-width: 740px)');
const menu = document.querySelector('.module-nav details');
const moduleLinks = [...menu.querySelectorAll('a')];

function updateMenu() {
  menu.open = !mobile.matches;
}

mobile.addEventListener('change', updateMenu);
updateMenu();

function revealLinkedEntry() {
  const hash = window.location.hash;
  for (const link of moduleLinks) {
    if (link.hash === hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }

  const entry = document.getElementById(hash.slice(1));
  if (!entry?.matches('[data-entry], [data-group]')) return;
  const hidden = entry.closest('[hidden]');
  const details = entry.querySelector(':scope > details');
  const needsScroll = hidden || (details && !details.open);
  if (hidden) {
    const search = entry.closest('[data-filter]').querySelector('input');
    search.value = '';
    search.dispatchEvent(new Event('input'));
  }
  if (details) details.open = true;
  if (needsScroll) entry.scrollIntoView();
}

menu.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (mobile.matches) menu.open = false;
  if (link.hash === window.location.hash) revealLinkedEntry();
  const target = document.getElementById(link.hash.slice(1));
  target?.focus({ preventScroll: true });
});

window.addEventListener('hashchange', revealLinkedEntry);
window.addEventListener('pageshow', revealLinkedEntry);
revealLinkedEntry();
