import { access, cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { pilots } from './aulas.mjs';
import { revisoes } from './revisoes.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const source = await readFile(new URL('./mapa-de-aulas-e-assuntos.md', import.meta.url), 'utf8');
const [timeline, topics] = source.split('## Índice por assunto');
const escape = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const cells = (line) => line.split('|').slice(1, -1).map((s) => s.trim());
const modules = new Map();
const lessons = [...timeline.matchAll(/^\| <a id="(aula-\d+)"><\/a>(.*)$/gm)].map(([line, id]) => {
  const [date, mode, module, summary, references] = cells(line.replace(/<a id="aula-\d+"><\/a>/, ''));
  if (!/^\d{2}\/\d{2}(?:\s|$)/.test(date)) throw new Error(`Data inválida para ${id}`);
  const [number, label] = module.split(' · ');
  if (label) {
    const moduleNumber = number.split(' → ').at(-1);
    modules.set(moduleNumber, `${moduleNumber} · ${label}`);
  }
  return { id, date: date.split(' ')[0], note: date.split(' ').slice(1).join(' '), mode, module: modules.get(module) || module, summary, references };
});
const subjects = topics.split('\n').filter((line) => line.startsWith('|') && line.includes('](#aula-')).map((line) => {
  const [name, links] = cells(line);
  return { name, ids: [...links.matchAll(/\]\(#(aula-\d+)\)/g)].map((m) => m[1]) };
});
const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
for (const subject of subjects) {
  for (const id of subject.ids) {
    if (!byId.has(id)) throw new Error(`Aula do índice sem entrada: ${id}`);
  }
}
const illustrations = {
  etl: ['Arquivos diferentes entram à esquerda e uma grade padronizada sai à direita.', 'Extração, transformação e carga. Dados de origens diferentes passam pelas etapas de limpeza antes de chegar à tabela de análise.'],
  pivot: ['Uma grade curta e larga é reorganizada como um conjunto vertical.', 'Unpivot transforma colunas de período em linhas, preservando o período e seu valor em colunas separadas.'],
  estrela: ['Uma tabela central se liga a três tabelas menores, que ficam ao redor.', 'No modelo estrela, a tabela fato fica no centro e dimensões como produto, calendário e cliente fornecem recortes para as medidas.'],
};
const contentById = new Map(lessons.map((lesson) => {
  const { id, references, note } = lesson;
  if (pilots[id]) return [id, { ...pilots[id], image: pilots[id].slug }];
  if (!revisoes[id]) throw new Error(`Revisão ausente: ${id}`);
  const [slug, title, description, sections, example, image, sourceNote] = revisoes[id];
  const [alt, caption] = illustrations[image] || [];
  const refs = id === 'aula-1211' ? 'R79–R81' : references;
  const details = sourceNote || [note.includes('†') && 'A data ou o vínculo com o tema foi estimado pelo Muse.', note.includes('‡') && 'O calendário ou o título do material apresenta uma divergência registrada no relatório.'].filter(Boolean).join(' ');
  const content = `${sections.map(([heading, paragraph]) => `<h2>${escape(heading)}</h2><p>${escape(paragraph)}</p>`).join('')}<section class="worked-example"><h2>Exemplo comentado</h2><p>${escape(example)}</p></section>`;
  return [id, { slug, title, description, content, image, alt, caption, details, references: `Relatório do Muse, análise por aula e tabela de referências (${escape(refs)}).` }];
}));
if (contentById.size !== Object.keys(pilots).length + Object.keys(revisoes).length || new Set([...contentById.values()].map(({ slug }) => slug)).size !== lessons.length) throw new Error('Revisões duplicadas ou fora da cronologia.');
for (const { image } of contentById.values()) {
  if (image) await access(new URL(`./public/imagens/${image}.jpg`, import.meta.url));
}
const hrefFor = (id) => `./${contentById.get(id).slug}.html`;

const icons = {
  mark: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 18V13h4v5m2 0V9h4v9m2 0V5h4v13M3 20h18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrow: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.7" cy="10.7" r="6.2" stroke="currentColor" stroke-width="1.6"/><path d="M15.2 15.2 20 20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
};

function page(title, content, home = false) {
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="Guia de revisão da Trilha de Análise de Dados do INDT."><meta name="theme-color" content="#f4f5ee"><title>${title}</title><link rel="stylesheet" href="./estilos.css">${home ? '<script src="./filtros.js" defer></script>' : ''}</head>
<body><a class="skip" href="#conteudo">Ir para o conteúdo</a><header class="top"><div class="wrap top-inner"><a class="brand" href="./index.html"><span class="brand-mark">${icons.mark}</span>Trilha em Revisão</a><nav aria-label="Principal"><a href="./index.html#aulas">Aulas</a><a href="./index.html#assuntos">Assuntos</a></nav></div></header>
<main id="conteudo" class="wrap">${content}</main><footer class="wrap footer"><span>Trilha em Revisão</span><span>Guia independente de estudos da trilha do INDT</span></footer></body></html>`;
}

const featured = Object.entries(pilots).map(([id, pilot]) => `<a class="lesson-card" href="${hrefFor(id)}"><div class="card-image ${pilot.slug}"><img src="./imagens/${pilot.slug}.jpg" alt="" width="720" height="480"></div><div class="card-content"><p class="meta">${byId.get(id).date} · ${pilot.area}</p><h3>${pilot.title}</h3><p>${pilot.description}</p><span class="card-arrow" aria-hidden="true">${icons.arrow}</span></div></a>`).join('');
const rows = lessons.map((lesson) => {
  const { title, description } = contentById.get(lesson.id);
  return `<li id="${lesson.id}" class="timeline-row" data-entry data-keywords="${escape(lesson.summary)}"><time datetime="2026-${lesson.date.split('/').reverse().join('-')}">${lesson.date}</time><div><p class="meta">${escape(lesson.module)} · ${lesson.mode}${lesson.note ? ` ${escape(lesson.note)}` : ''}</p><a class="entry-link" href="${hrefFor(lesson.id)}">${escape(title)} ${icons.arrow}</a><p>${escape(description)}</p></div></li>`;
}).join('');
const subjectRows = subjects.map(({ name, ids }, index) => `<li id="assunto-${index + 1}" data-entry><details><summary>${escape(name)} <span>${ids.length}</span></summary><ul>${ids.map((id) => `<li><a href="${hrefFor(id)}"><strong>${byId.get(id).date}</strong> ${escape(contentById.get(id).title)}</a></li>`).join('')}</ul></details></li>`).join('');

const home = page('Trilha em Revisão · Análise de Dados', `<section class="intro" aria-labelledby="inicio"><div class="intro-copy"><h1 id="inicio">Relembre a aula.<br><em>Entenda com exemplos.</em></h1><p>Revise o que foi estudado na Trilha de Análise de Dados do INDT, de pensamento analítico a SQL.</p><a class="button" href="#aulas">Explorar aulas ${icons.arrow}</a></div><div class="hero-art" aria-hidden="true"><span class="hero-grid"></span><svg viewBox="0 0 460 300" fill="none" focusable="false"><circle cx="230" cy="150" r="112" stroke="#9abd9f" stroke-opacity=".5"/><circle cx="230" cy="150" r="148" stroke="#9abd9f" stroke-opacity=".17"/><path d="M34 231 120 184 172 206 240 121 299 145 394 62" stroke="#cef4a4" stroke-width="3"/><path d="M35 232V270H393V62L299 145 240 121 172 206 120 184Z" fill="url(#data-fade)"/><g fill="#d9f7ae"><circle cx="34" cy="231" r="4"/><circle cx="120" cy="184" r="5"/><circle cx="172" cy="206" r="5"/><circle cx="240" cy="121" r="5"/><circle cx="299" cy="145" r="5"/><circle cx="394" cy="62" r="9"/></g><defs><linearGradient id="data-fade" x1="210" y1="65" x2="210" y2="271" gradientUnits="userSpaceOnUse"><stop stop-color="#a5d475" stop-opacity=".45"/><stop offset="1" stop-color="#a5d475" stop-opacity="0"/></linearGradient></defs></svg></div></section>
<section class="section" aria-labelledby="estudar"><div class="section-heading"><h2 id="estudar">Comece a revisar</h2><p>Duas aulas para explorar com exemplos comentados.</p></div><div class="cards">${featured}</div></section>
<section class="section directory" id="aulas" data-filter><div class="section-heading"><h2>Aulas em ordem</h2><p>${lessons.length} aulas de setembro a dezembro de 2026.</p></div><label class="search">${icons.search}<span class="sr-only">Buscar aulas</span><input type="search" placeholder="Buscar por data, módulo ou tema"></label><p data-empty hidden>Nenhuma aula encontrada.</p><p class="meta notes">† Tema ou data estimados. ‡ Divergência entre calendário e materiais.</p><ol class="timeline">${rows}</ol></section>
<section class="section directory" id="assuntos" data-filter><div class="section-heading"><h2>Índice por assunto</h2><p>Encontre um conceito e veja onde ele aparece na trilha.</p></div><label class="search">${icons.search}<span class="sr-only">Buscar assuntos</span><input type="search" placeholder="Buscar um assunto, como ETL ou JOIN"></label><p data-empty hidden>Nenhum assunto encontrado.</p><ul class="subjects">${subjectRows}</ul></section>`, true);

await mkdir(new URL('./dist/', import.meta.url), { recursive: true });
await cp(new URL('./public/', import.meta.url), new URL('./dist/', import.meta.url), { recursive: true });
await writeFile(`${root}dist/index.html`, home);
for (const [index, lesson] of lessons.entries()) {
  const { id } = lesson;
  const review = contentById.get(id);
  const related = subjects.flatMap(({ name, ids }, i) => ids.includes(id) ? [`<li><a href="./index.html#assunto-${i + 1}">${escape(name)}</a></li>`] : []);
  const figure = review.image ? `<figure class="article-image${review.caption ? ' has-caption' : ''}"><img src="./imagens/${review.image}.jpg" alt="${escape(review.alt)}" width="720" height="480">${review.caption ? `<figcaption>${escape(review.caption)}</figcaption>` : ''}</figure>` : '';
  const neighbors = [lessons[index - 1], lessons[index + 1]].map((neighbor, i) => neighbor ? `<a href="${hrefFor(neighbor.id)}"><span class="meta">${i ? 'Próxima aula →' : '← Aula anterior'}</span><br>${escape(contentById.get(neighbor.id).title)}</a>` : '').join('');
  const relatedContent = related.length ? `<h2>Assuntos relacionados</h2><ul>${related.join('')}</ul>` : '';
  const article = `<article class="article"><a class="back" href="./index.html#${id}">← Voltar à sequência de aulas</a><header class="article-heading"><p class="meta">${lesson.date}/2026 · ${escape(review.area || lesson.module)} · ${lesson.mode}</p><h1>${escape(review.title)}</h1><p>${escape(review.description)}</p>${review.details ? `<p class="source-note">${escape(review.details)}</p>` : ''}</header>${figure}<div class="article-copy">${review.content}${relatedContent}<h2>Referências da aula</h2><p>${review.references}</p><nav class="lesson-nav" aria-label="Sequência de aulas">${neighbors}</nav></div></article>`;
  await writeFile(`${root}dist/${review.slug}.html`, page(`${escape(review.title)} · Trilha em Revisão`, article));
}
console.log(`${lessons.length} revisões completas e ${subjects.length} assuntos.`);
