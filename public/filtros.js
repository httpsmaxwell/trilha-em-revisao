function normalize(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR');
}

const labels = {
  aula: ['aula encontrada', 'aulas encontradas', 'Nenhuma aula encontrada.', 'aula'],
  assunto: ['assunto encontrado', 'assuntos encontrados', 'Nenhum assunto encontrado.', 'assunto'],
  referência: ['referência encontrada', 'referências encontradas', 'Nenhuma referência encontrada.', 'referencia'],
};
const fieldParams = { module: 'modulo', mode: 'modalidade', type: 'tipo' };
const filters = new Map();

function textNodes(element) {
  const nodes = [];
  if (!element) return nodes;
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) nodes.push(walker.currentNode);
  return nodes;
}

function readTerms(value) {
  const terms = [...normalize(value).matchAll(/"([^"]+)"|[^\s"]+/g)]
    .map(([word, phrase]) => (phrase ?? word).trim().replace(/\s+/g, ' '))
    .filter(Boolean);
  return [...new Set(terms)];
}

function titleFragments(element) {
  return textNodes(element.querySelector('summary, h3, h2')).map((node) => {
    let normalized = '';
    const offsets = [];
    for (const { 0: part, index } of node.data.matchAll(/\P{Mark}\p{Mark}*|\p{Mark}+/gu)) {
      const value = normalize(part);
      normalized += value;
      for (let offset = 0; offset < value.length; offset++) offsets.push([index, index + part.length]);
    }
    return { node, normalized, offsets, wrapper: null };
  });
}

function highlightTitle(fragments, terms) {
  for (const fragment of fragments) {
    const { node, normalized, offsets } = fragment;
    if (fragment.wrapper) {
      fragment.wrapper.replaceWith(node);
      fragment.wrapper = null;
    }
    const ranges = [];
    for (const term of terms) {
      for (let start = normalized.indexOf(term); start !== -1; start = normalized.indexOf(term, start + term.length)) {
        ranges.push([offsets[start][0], offsets[start + term.length - 1][1]]);
      }
    }
    if (!ranges.length) continue;
    ranges.sort(([a], [b]) => a - b);
    const wrapper = document.createElement('span');
    node.replaceWith(wrapper);
    let cursor = 0;
    for (let index = 0; index < ranges.length; index++) {
      const [start, firstEnd] = ranges[index];
      let end = firstEnd;
      while (ranges[index + 1]?.[0] <= end) {
        index++;
        end = Math.max(end, ranges[index][1]);
      }
      wrapper.append(node.data.slice(cursor, start));
      const mark = document.createElement('mark');
      mark.textContent = node.data.slice(start, end);
      wrapper.append(mark);
      cursor = end;
    }
    wrapper.append(node.data.slice(cursor));
    fragment.wrapper = wrapper;
  }
}

for (const section of document.querySelectorAll('[data-filter]')) {
  const panel = section.querySelector('[data-search]');
  const input = panel.querySelector('input');
  const selects = [...panel.querySelectorAll('select[data-field]')];
  const status = panel.querySelector('[role="status"]');
  const clear = panel.querySelector('.clear-search');
  const emptyState = section.querySelector('[data-empty]');
  const [singular, plural, empty, queryParam] = labels[section.dataset.filter];
  const groups = [...section.querySelectorAll('[data-group]')];
  const holidays = [...section.querySelectorAll('[data-holiday]')];
  const entries = [...section.querySelectorAll('[data-entry]')].map((element) => ({
    element,
    search: normalize([
      ...textNodes(element.querySelector('summary') || element).map(({ data }) => data),
      element.dataset.keywords || '',
    ].join(' ')).replace(/\s+/g, ' '),
    title: titleFragments(element),
  }));

  function filter() {
    const terms = readTerms(input.value);
    const active = selects.filter(({ value }) => value);
    let matches = 0;
    for (const { element, search, title } of entries) {
      const match = terms.every((term) => search.includes(term)) &&
        active.every(({ dataset, value }) => element.dataset[dataset.field] === value);
      element.hidden = !match;
      highlightTitle(title, match ? terms : []);
      matches += Number(match);
    }
    for (const holiday of holidays) {
      holiday.hidden = terms.length > 0 || active.some(({ dataset, value }) => holiday.dataset[dataset.field] !== value);
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('[data-entry]:not([hidden]), [data-holiday]:not([hidden])');
      const transition = group.querySelector('.transition-note');
      if (transition) transition.hidden = terms.length > 0 || active.length > 0;
    }
    clear.hidden = input.value.length === 0 && active.length === 0;
    if (emptyState) emptyState.hidden = matches > 0;
    const summary = matches === 0 ? empty : matches + ' ' + (matches === 1 ? singular : plural) + '.';
    if (status.textContent !== summary) status.textContent = summary;
  }

  function readUrl() {
    const { searchParams } = new URL(window.location.href);
    input.value = searchParams.get(queryParam) || '';
    for (const select of selects) {
      const value = searchParams.get(fieldParams[select.dataset.field]);
      select.value = [...select.options].some((option) => option.value === value) ? value : '';
    }
    filter();
  }

  function syncUrl() {
    const url = new URL(window.location.href);
    const states = [
      [queryParam, input.value.trim()],
      ...selects.map((select) => [fieldParams[select.dataset.field], select.value]),
    ];
    let changed = false;
    for (const [key, value] of states) {
      if (value && url.searchParams.get(key) !== value) {
        url.searchParams.set(key, value);
        changed = true;
      } else if (!value && url.searchParams.has(key)) {
        url.searchParams.delete(key);
        changed = true;
      }
    }
    if (changed) history.replaceState(history.state, '', url);
  }

  function update() {
    filter();
    syncUrl();
  }

  function reset(query = '') {
    input.value = query;
    for (const select of selects) select.value = '';
    update();
  }

  input.addEventListener('input', update);
  for (const select of selects) select.addEventListener('change', update);
  for (const button of [clear, ...section.querySelectorAll('[data-clear-empty], [data-search-suggestion]')]) {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      input.focus();
      reset(button.dataset.searchSuggestion || '');
    });
  }
  filters.set(section, { readUrl, reset });
  panel.hidden = false;
  readUrl();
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
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    return;
  }
  const canonical = /^[rs]\d{2}$/i.test(id) ? id.toUpperCase() : id;
  const entry = document.getElementById(canonical);
  if (!entry?.matches('[data-entry], [data-group]')) return;
  const hidden = entry.closest('[hidden]');
  const details = entry.querySelector(':scope > details');
  const needsScroll = hidden || (details && !details.open);
  if (hidden) filters.get(entry.closest('[data-filter]'))?.reset();
  if (details) details.open = true;
  if (canonical !== id) {
    window.location.replace('#' + canonical);
    return;
  }
  if (needsScroll) entry.scrollIntoView();
}

if (menu) {
  const updateMenu = () => { menu.open = !mobile.matches; };
  mobile.addEventListener('change', updateMenu);
  updateMenu();
  menu.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link?.hash || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (mobile.matches) menu.open = false;
    if (link.hash === window.location.hash) revealLinkedEntry();
    document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
  });
}

function restoreFilters() {
  for (const { readUrl } of filters.values()) readUrl();
  revealLinkedEntry();
}
window.addEventListener('hashchange', revealLinkedEntry);
window.addEventListener('popstate', restoreFilters);
window.addEventListener('pageshow', restoreFilters);
revealLinkedEntry();
