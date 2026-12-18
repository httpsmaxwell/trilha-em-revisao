const review = document.querySelector('[data-review]');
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
const storageKey = 'trilha-em-revisao:progresso:v1';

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
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const saved = new Set(Array.isArray(stored) ? stored : []);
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
restore();
