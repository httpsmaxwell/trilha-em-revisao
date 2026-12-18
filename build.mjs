import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { aulas } from './aulas.mjs';
import { fontesDaAula, orientacoes } from './orientacoes.mjs';

const source = await readFile(new URL('./mapa-de-aulas-e-assuntos.md', import.meta.url), 'utf8');
const [timeline, index] = source.split('## Índice por assunto');
const escape = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const cells = (line) => line.split('|').slice(1, -1).map((s) => s.trim());
const modules = new Map();
const lessons = [...timeline.matchAll(/^\| <a id="(aula-\d+)"><\/a>.*$/gm)].map(([line, id]) => {
  const [label, , group] = cells(line.replace(/<a id="aula-\d+"><\/a>/, ''));
  const [date, ...flags] = label.split(/\s+/);
  if (!/^\d{2}\/\d{2}$/.test(date) || !aulas[id]) throw new Error(`Aula inválida: ${id}`);
  const [number, name] = group.split(' · ');
  const key = number.split(' → ').at(-1);
  if (!modules.has(key)) modules.set(key, { key: key === 'Inaugural' ? 'inaugural' : key, title: name ? `Módulo ${key} · ${name}` : 'Aula inaugural', lessons: [] });
  const module = modules.get(key);
  const [slug, title, topics, note] = aulas[id];
  const study = orientacoes[id];
  const sources = fontesDaAula(id);
  if (!topics.length || study?.length !== topics.length || study.some((text) => !text.trim())) {
    throw new Error(`Aula sem uma orientação por assunto: ${id}`);
  }
  if (!sources?.length || sources.some((source) => !source?.[0] || !source[1]?.startsWith('https://'))) {
    throw new Error(`Aula sem fontes públicas válidas: ${id}`);
  }
  const lesson = { id, date, flags, module, slug, title, topics, note, study, sources };
  module.lessons.push(lesson);
  return lesson;
});
const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
if (byId.size !== lessons.length || byId.size !== Object.keys(aulas).length || new Set(lessons.map(({ slug }) => slug)).size !== lessons.length) {
  throw new Error('Aulas duplicadas ou fora do mapa editorial.');
}
const subjects = index.split('\n').filter((line) => line.startsWith('|') && line.includes('](#aula-')).map((line) => {
  const [name, links] = cells(line);
  const matches = [...links.matchAll(/\]\(#(aula-\d+)\)/g)].map(([, id]) => {
    if (!byId.has(id)) throw new Error(`Aula do índice sem entrada: ${id}`);
    return byId.get(id);
  });
  return { name, lessons: matches };
});

const href = ({ slug }) => `./${slug}.html`;
const moduleId = ({ key }) => `modulo-${key}`;
const timed = ({ date, flags }, year = false) => `<time datetime="2026-${date.split('/').reverse().join('-')}">${date}${year ? '/2026' : ''}</time>${flags.length ? ` <span class="date-flags">${flags.join(' ')}</span>` : ''}`;
const link = (lesson) => `<a href="${href(lesson)}">${escape(lesson.title)}</a>`;

function page(title, content, home = false) {
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="Assuntos por módulo e data da Trilha de Análise de Dados do INDT."><meta name="theme-color" content="#f4f5ee"><title>${escape(title)}</title><link rel="stylesheet" href="./estilos.css">${home ? '<script src="./filtros.js" defer></script>' : ''}</head>
<body id="inicio"><a class="skip" href="#conteudo">Ir para o conteúdo</a><header class="top"><div class="wrap top-inner"><a class="brand" href="${home ? '#inicio' : './index.html'}">Trilha em Revisão</a><nav aria-label="Principal"><a href="${home ? '' : './index.html'}#aulas">Aulas</a><a href="${home ? '' : './index.html'}#assuntos">Assuntos</a></nav></div></header>
<main id="conteudo" class="wrap" tabindex="-1">${content}</main><footer class="wrap footer"><p>Guia independente da Trilha de Análise de Dados do INDT</p><a href="#inicio">Voltar ao topo <span aria-hidden="true">↑</span></a></footer></body></html>`;
}

function search(id, label, placeholder) {
  return `<div class="search" data-search hidden><label for="${id}">${label}</label><div class="search-controls"><input id="${id}" type="search" placeholder="${placeholder}"><button class="clear-search" type="button" hidden>Limpar</button></div><p class="meta search-status" role="status" aria-atomic="true"></p></div>`;
}

const moduleLinks = [...modules.values()].map((module) => `<li><a href="#${moduleId(module)}">${escape(module.title)}</a></li>`).join('');
const groups = [...modules.values()].map((module) => {
  const rows = module.lessons.map((lesson) => `<li id="${lesson.id}" class="lesson-row" data-entry data-keywords="${escape([module.title, `${lesson.date}/2026`, ...lesson.study].join(' '))}"><div class="lesson-date">${timed(lesson)}</div><div><h3>${link(lesson)}</h3><ul class="topic-preview" aria-label="Assuntos">${lesson.topics.map((topic) => `<li>${escape(topic)}</li>`).join('')}</ul></div></li>`).join('');
  const transition = module.key === '07' ? `<p class="transition-note">O fechamento da DRE está na aula de 02/12, na transição para SQL. ${link(byId.get('aula-1202'))}</p>` : '';
  return `<section class="module" id="${moduleId(module)}" data-group aria-labelledby="${moduleId(module)}-title" tabindex="-1"><h2 id="${moduleId(module)}-title">${escape(module.title)}</h2><ol class="lesson-list">${rows}</ol>${transition}</section>`;
}).join('');
const subjectRows = subjects.map(({ name, lessons: matches }, i) => `<li id="assunto-${i + 1}" data-entry><details><summary>${escape(name)}</summary><ul>${matches.map((lesson) => `<li>${timed(lesson)} ${link(lesson)}</li>`).join('')}</ul></details></li>`).join('');
const notes = '† Tema ou data estimados. ‡ Divergência entre calendário e materiais.';
const home = page('Trilha em Revisão · Análise de Dados', `<header class="intro"><h1>O que vimos em cada aula</h1><p>Trilha de Análise de Dados do INDT · Setembro a dezembro de 2026</p><p>Cada aula reúne os tópicos estudados, explicações curtas e fontes de aprofundamento.</p></header>
<div class="catalog" id="aulas"><nav class="module-nav" aria-label="Módulos"><details open><summary>Módulos</summary><ul>${moduleLinks}</ul></details></nav><div class="catalog-main">
<section data-filter="aula" aria-label="Aulas por módulo">${search('busca-aulas', 'Buscar aulas', 'Data, módulo ou termo, como SQL')}<p class="meta notes">${notes}</p>${groups}</section>
<section class="subject-section" id="assuntos" data-filter="assunto"><h2>Índice por assunto</h2>${search('busca-assuntos', 'Buscar assuntos', 'Um termo, como ETL ou JOIN')}<ul class="subjects">${subjectRows}</ul></section></div></div>`, true);

const output = new URL('./dist/', import.meta.url);
await mkdir(output, { recursive: true });
for (const file of ['estilos.css', 'filtros.js']) await copyFile(new URL(`./public/${file}`, import.meta.url), new URL(file, output));
await writeFile(new URL('index.html', output), home);
for (const [position, lesson] of lessons.entries()) {
  const related = subjects.flatMap(({ name, lessons: matches }, i) => matches.includes(lesson) ? [`<li><a href="./index.html#assunto-${i + 1}">${escape(name)}</a></li>`] : []);
  const neighbors = [lessons[position - 1], lessons[position + 1]].map((neighbor, i) => neighbor ? `<a class="${i ? 'next-lesson' : 'previous-lesson'}" href="${href(neighbor)}"><span class="meta">${i ? 'Próxima aula' : 'Aula anterior'} · ${neighbor.date}</span><strong>${escape(neighbor.title)}</strong></a>` : '').join('');
  const note = lesson.note || [lesson.flags.includes('†') && 'A data ou o vínculo com o tema foi estimado.', lesson.flags.includes('‡') && 'Há divergência entre a data nos materiais e a cronologia do curso.'].filter(Boolean).join(' ');
  const moduleTitle = lesson.id === 'aula-1202' ? 'Transição do Módulo 07 para o Módulo 08' : lesson.module.title;
  const topics = lesson.topics.map((topic, i) => `<li><h3>${escape(topic)}</h3><p>${escape(lesson.study[i])}</p></li>`).join('');
  const sources = lesson.sources.map(([name, url]) => `<li><a href="${escape(url)}">${escape(name)}</a></li>`).join('');
  const article = `<article class="article"><nav class="breadcrumbs" aria-label="Localização"><a href="./index.html#aulas">Aulas</a><span aria-hidden="true">/</span><a href="./index.html#${moduleId(lesson.module)}">${escape(moduleTitle)}</a></nav>
<header class="article-heading"><p class="meta">${timed(lesson, true)}</p><h1>${escape(lesson.title)}</h1>${note ? `<p class="meta">${escape(note)}</p>` : ''}</header>
<nav class="article-links" aria-label="Nesta aula"><a href="#assuntos-aula">Tópicos</a><a href="#fontes-estudo">Fontes</a>${related.length ? '<a href="#relacionados">Relacionados</a>' : ''}<a href="#sequencia">Sequência</a></nav>
<section aria-labelledby="assuntos-aula"><h2 id="assuntos-aula">Assuntos da aula</h2><ul class="topic-list">${topics}</ul></section>
<section class="related study-sources" aria-labelledby="fontes-estudo"><h2 id="fontes-estudo">Para aprofundar</h2><ul>${sources}</ul></section>
${related.length ? `<section class="related" aria-labelledby="relacionados"><h2 id="relacionados">Assuntos relacionados</h2><ul>${related.join('')}</ul></section>` : ''}
<nav class="lesson-nav" id="sequencia" aria-label="Sequência de aulas">${neighbors}</nav></article>`;
  await writeFile(new URL(`${lesson.slug}.html`, output), page(`${lesson.title} · Trilha em Revisão`, article));
}
console.log(`${lessons.length} aulas em ${modules.size - 1} módulos e uma aula inaugural, com ${subjects.length} assuntos no índice.`);
