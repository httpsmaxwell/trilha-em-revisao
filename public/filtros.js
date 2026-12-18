function normalize(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR');
}

const labels = {
  aula: ['aula encontrada', 'aulas encontradas', 'Nenhuma aula encontrada.'],
  assunto: ['assunto encontrado', 'assuntos encontrados', 'Nenhum assunto encontrado.'],
  referência: ['referência encontrada', 'referências encontradas', 'Nenhuma referência encontrada.'],
};
const filters = new Map();

for (const section of document.querySelectorAll('[data-filter]')) {
  const input = section.querySelector('input');
  const selects = [...section.querySelectorAll('select')];
  const panel = section.querySelector('[data-search]');
  const status = section.querySelector('[role="status"]');
  const clear = section.querySelector('button');
  const label = section.dataset.filter;
  const groups = [...section.querySelectorAll('[data-group]')];
  const holidays = [...section.querySelectorAll('[data-holiday]')];
  const entries = [...section.querySelectorAll('[data-entry]')].map((element) => ({
    element,
    search: normalize(`${element.querySelector('summary')?.textContent || element.textContent} ${element.dataset.keywords || ''}`),
  }));

  function filter() {
    const query = normalize(input.value).trim();
    const terms = query ? query.split(/\s+/) : [];
    const active = selects.filter(({ value }) => value);
    const [singular, plural, empty] = labels[label];
    let matches = 0;
    for (const { element, search } of entries) {
      const match = terms.every((term) => search.includes(term)) &&
        active.every(({ dataset, value }) => element.dataset[dataset.field] === value);
      element.hidden = !match;
      matches += Number(match);
    }
    for (const holiday of holidays) {
      holiday.hidden = Boolean(query) || active.some(({ dataset, value }) => holiday.dataset[dataset.field] !== value);
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('[data-entry]:not([hidden]), [data-holiday]:not([hidden])');
      const transition = group.querySelector('.transition-note');
      if (transition) transition.hidden = Boolean(query || active.length);
    }
    clear.hidden = input.value.length === 0 && active.length === 0;
    status.textContent = matches === 0 ? empty : `${matches} ${matches === 1 ? singular : plural}.`;
  }

  function reset() {
    input.value = '';
    for (const select of selects) select.value = '';
    filter();
  }

  input.addEventListener('input', filter);
  for (const select of selects) select.addEventListener('change', filter);
  clear.addEventListener('click', () => {
    input.focus();
    reset();
  });
  filters.set(section, { filter, reset });
  panel.hidden = false;
  filter();
}

const mobile = window.matchMedia('(max-width: 740px)');
const menu = document.querySelector('.module-nav details');
const moduleLinks = menu ? [...menu.querySelectorAll('a')] : [];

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
  if (hidden) filters.get(entry.closest('[data-filter]'))?.reset();
  if (details) details.open = true;
  if (needsScroll) entry.scrollIntoView();
}

if (menu) {
  const updateMenu = () => { menu.open = !mobile.matches; };
  mobile.addEventListener('change', updateMenu);
  updateMenu();
  menu.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (mobile.matches) menu.open = false;
    if (link.hash === window.location.hash) revealLinkedEntry();
    document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
  });
}

window.addEventListener('hashchange', revealLinkedEntry);
window.addEventListener('pageshow', () => {
  for (const { filter } of filters.values()) filter();
  revealLinkedEntry();
});
revealLinkedEntry();
