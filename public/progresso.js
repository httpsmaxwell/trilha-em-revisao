const storageKey = 'trilha-em-revisao:progresso:v1';

function readProgress() {
  const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
  return new Set(Array.isArray(stored) ? stored : []);
}

const overview = document.querySelector('[data-home-progress]');
if (overview) {
  const link = document.querySelector('[data-continue-review]');
  const ids = JSON.parse(overview.dataset.homeProgress);
  const updateOverview = () => {
    let saved;
    try {
      saved = readProgress();
    } catch {
      overview.hidden = true;
      return;
    }
    const total = ids.filter((id) => saved.has(id)).length;
    const next = ids.find((id) => !saved.has(id));
    overview.textContent = `${total} de ${ids.length} temas revisados neste navegador`;
    overview.hidden = false;
    link.href = next && total ? `./cronograma.html#tema-${next}` : './cronograma.html';
    link.textContent = next ? (total ? 'Continuar revisão' : 'Começar revisão') : 'Ver cronograma';
  };
  window.addEventListener('pageshow', updateOverview);
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) updateOverview();
  });
  updateOverview();
}

const review = document.querySelector('[data-review]');
if (review) initializeReview(review);

function initializeReview(review) {
  const inputs = [...review.querySelectorAll('[data-review-item]')];
  const blocks = [...review.querySelectorAll('[data-review-block]')].map((block) => ({
    items: [...block.querySelectorAll('[data-review-item]')],
    progress: block.querySelector('progress'),
    count: block.querySelector('[data-block-total]'),
  }));
  const totalProgress = review.querySelector('[data-total-progress]');
  const totalCount = review.querySelector('[data-review-total]');
  const reset = review.querySelector('[data-reset]');
  const dialog = review.querySelector('dialog');
  const warning = review.querySelector('[data-storage-warning]');

  function render() {
    for (const { items, progress, count } of blocks) {
      progress.value = items.filter(({ checked }) => checked).length;
      count.textContent = `${progress.value} de ${progress.max} revisados`;
    }
    const total = inputs.filter(({ checked }) => checked).length;
    totalProgress.value = total;
    totalCount.textContent = `${total} de ${inputs.length} revisados`;
    reset.disabled = total === 0;
  }

  function restore() {
    try {
      const saved = readProgress();
      for (const input of inputs) input.checked = saved.has(input.dataset.reviewItem);
      warning.hidden = true;
    } catch {
      warning.hidden = false;
    }
    render();
  }

  function save() {
    try {
      const ids = inputs.filter(({ checked }) => checked).map(({ dataset }) => dataset.reviewItem);
      localStorage.setItem(storageKey, JSON.stringify(ids));
      warning.hidden = true;
    } catch {
      warning.hidden = false;
    }
    render();
  }

  for (const input of inputs) {
    input.disabled = false;
    input.addEventListener('change', save);
  }
  reset.addEventListener('click', () => {
    dialog.returnValue = '';
    dialog.showModal();
    dialog.querySelector('[value="cancelar"]').focus();
  });
  dialog.addEventListener('close', () => {
    if (dialog.returnValue !== 'limpar') return;
    for (const input of inputs) input.checked = false;
    save();
    totalProgress.focus();
  });
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) restore();
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) restore();
  });
  restore();
}
