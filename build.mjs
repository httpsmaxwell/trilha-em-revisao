import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { aulas } from './aulas.mjs';
import { fontesDaAula, orientacoes } from './orientacoes.mjs';
import { aulasPorTema, blocos, calendarioPrevisto, dataDeCorte, feriados, fontesPorTopico, horario, numerosSql, ressalvas } from './revisao.mjs';
import { avancados } from './complementos-avancados.mjs';
import { ferramentas } from './complementos-ferramentas.mjs';
import { fundamentos } from './complementos-fundamentos.mjs';
import { imagens } from './complementos-imagens.mjs';
import { renderDiagram } from './diagramas-aulas.mjs';

const source = await readFile(new URL('./mapa-de-aulas-e-assuntos.md', import.meta.url), 'utf8');
const [timeline, index] = source.split('## Índice por assunto');
const escape = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const cells = (line) => line.split('|').slice(1, -1).map((s) => s.trim());
const references = JSON.parse(await readFile(new URL('./referencias.json', import.meta.url), 'utf8'));
const referenceByCode = new Map(references.map((reference) => [reference.code, reference]));
if (referenceByCode.size !== references.length) throw new Error('Códigos de referência duplicados.');
const complementos = { ...fundamentos, ...ferramentas, ...avancados };
const isoDate = (date) => `2026-${date.split('/').reverse().join('-')}`;
const weekday = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', timeZone: 'UTC' });

function readCodes(value) {
  return [...value.matchAll(/([RS])(\d{2})(?:–\1(\d{2}))?/g)].flatMap(([, prefix, first, last = first]) =>
    Array.from({ length: Number(last) - Number(first) + 1 }, (_, offset) =>
      prefix + String(Number(first) + offset).padStart(2, '0')));
}

function citations(codes, showTitle = false) {
  return [...new Set(codes)].map((code) => {
    const reference = referenceByCode.get(code);
    if (!reference) throw new Error(`Referência sem cadastro: ${code}`);
    const title = reference.tituloPublico || reference.title;
    return `<a class="citation${showTitle ? ' citation-titled' : ''}" href="./referencias.html#${code}" aria-label="${code} · ${escape(title)}"><b>${code}</b>${showTitle ? ` <span>${escape(title)}</span>` : ''}</a>`;
  }).join(' ');
}

const modules = new Map();
const lessons = [...timeline.matchAll(/^\| <a id="(aula-\d+)"><\/a>.*$/gm)].map(([line, id]) => {
  const [label, mode, group, , referenceText] = cells(line.replace(/<a id="aula-\d+"><\/a>/, ''));
  const [date, ...flags] = label.split(/\s+/);
  if (!/^\d{2}\/\d{2}$/.test(date) || !aulas[id]) throw new Error(`Aula inválida: ${id}`);
  const [number, name] = group.split(' · ');
  const key = number.split(' → ').at(-1);
  if (!modules.has(key)) modules.set(key, { key: key === 'Inaugural' ? 'inaugural' : key, title: name ? `Módulo ${key} · ${name}` : 'Aula inaugural', lessons: [] });
  const module = modules.get(key);
  const [slug, title, topics, note] = aulas[id];
  const study = orientacoes[id];
  const sources = fontesDaAula(id);
  const complement = complementos[id];
  const image = imagens[id];
  if (!topics.length || study?.length !== topics.length || study.some((text) => !text.trim())) {
    throw new Error(`Aula sem uma orientação por assunto: ${id}`);
  }
  if (!sources?.length || sources.some((source) => !source?.[0] || !source[1]?.startsWith('https://'))) {
    throw new Error(`Aula sem fontes públicas válidas: ${id}`);
  }
  if (!complement?.contexto?.length || complement.contexto.some((paragraph) => !paragraph.trim()) ||
      !complement.exemplo?.titulo?.trim() || !complement.exemplo.texto?.trim() || !complement.exemplo.leitura?.trim() || !complement.fontes?.length ||
      complement.fontes.some(([name, url, lang]) => !name?.trim() || !url?.startsWith('https://') || !lang)) {
    throw new Error(`Complemento incompleto: ${id}`);
  }
  if (!image?.alt?.trim() || !image.legenda?.trim()) {
    throw new Error(`Ilustração sem descrição ou legenda: ${id}`);
  }
  if (fontesPorTopico[id] && fontesPorTopico[id].length !== topics.length) {
    throw new Error(`Referências por tópico fora da sequência da aula: ${id}`);
  }
  if (flags.length && !ressalvas[id]) throw new Error(`Ressalva sem descrição: ${id}`);
  const codes = readCodes(referenceText);
  if (!codes.length) throw new Error(`Aula sem referência no mapa: ${id}`);
  const lesson = { id, date, flags, mode, module, slug, title, topics, note, study, sources, codes, complement, image };
  module.lessons.push(lesson);
  return lesson;
});
const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
if (byId.size !== lessons.length || byId.size !== Object.keys(aulas).length || new Set(lessons.map(({ slug }) => slug)).size !== lessons.length) {
  throw new Error('Aulas duplicadas ou fora do mapa editorial.');
}
if (Object.keys(complementos).length !== lessons.length ||
    [fundamentos, ferramentas, avancados].flatMap(Object.keys).length !== lessons.length ||
    Object.keys(imagens).length !== lessons.length ||
    new Set(Object.values(imagens).map(({ arquivo }) => arquivo)).size !== lessons.length) {
  throw new Error('Cada aula deve ter seu complemento e uma ilustração própria.');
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
const flagLabels = { '†': 'Estimativa', '‡': 'Divergência' };
const timed = ({ date, flags = [] }, year = false) => `<time datetime="${isoDate(date)}">${date}${year ? '/2026' : ''}</time>${flags.map((flag) => ` <abbr class="date-flags" title="${flagLabels[flag]}" aria-label="${flagLabels[flag]}">${flag}</abbr>`).join('')}`;
const dayOfWeek = ({ date }) => weekday.format(new Date(isoDate(date)));
const link = (lesson) => `<a href="${href(lesson)}">${escape(lesson.title)}</a>`;
const statusBadge = (label, kind = '') => `<span class="lesson-status${kind ? ' status-' + kind : ''}">${escape(label)}</span>`;
const lastLesson = lessons.at(-1);
const reviewSize = blocos.reduce((total, [, , items]) => total + items.length, 0);

function page(title, content, current, scripts = []) {
  const home = current === 'home';
  const missing = current === '404';
  const prefix = missing ? '/' : './';
  const homeUrl = home ? '' : `${prefix}index.html`;
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="Assuntos por módulo e data da Trilha de Análise de Dados do INDT."><meta name="theme-color" content="#f4f5ee">${missing ? '<meta name="robots" content="noindex">' : ''}<title>${escape(title)}</title><link rel="stylesheet" href="${prefix}estilos.css">${scripts.map((script) => `<script src="${prefix}${script}.js" defer></script>`).join('')}</head>
<body id="inicio"><a class="skip" href="#conteudo">Ir para o conteúdo</a><header class="top"><div class="wrap top-inner"><a class="brand" href="${home ? '#inicio' : homeUrl}">Trilha em Revisão</a><nav aria-label="Principal"><a href="${homeUrl}#aulas">Aulas</a><a href="${homeUrl}#assuntos">Assuntos</a><a href="${prefix}cronograma.html"${current === 'cronograma' ? ' aria-current="page"' : ''}>Cronograma</a><a href="${prefix}referencias.html"${current === 'referencias' ? ' aria-current="page"' : ''}>Referências</a></nav></div></header>
<main id="conteudo" class="wrap" tabindex="-1">${content}</main><footer class="wrap footer"><div><p>Guia independente da Trilha de Análise de Dados do INDT · Aulas registradas até ${dataDeCorte}</p><a href="${prefix}referencias.html#limites">Fontes, estimativas e limites</a></div><a href="#inicio">Voltar ao topo <span aria-hidden="true">↑</span></a></footer></body></html>`;
}

function select(id, label, options) {
  return `<label for="${id}">${label}<select id="${id}" data-field="${id.split('-').at(-1)}"><option value="">Todos</option>${options.map(([value, text]) => `<option value="${escape(value)}">${escape(text)}</option>`).join('')}</select></label>`;
}

function search(id, label, placeholder, filters = '') {
  const suggestion = id === 'busca-referencias' ? 'Experimente um código, como R86, ou parte do título.' : 'Experimente um termo curto, como Excel, ETL ou JOIN.';
  return `<div class="search" data-search hidden><label for="${id}">${label}</label><div class="search-controls"><input id="${id}" type="search" placeholder="${placeholder}"><button class="clear-search" type="button" hidden>Limpar</button></div>${filters ? `<div class="filter-fields">${filters}</div>` : ''}<p class="meta search-status" role="status" aria-atomic="true"></p><div class="search-empty" data-empty hidden><p>${suggestion}</p><button class="action-button" type="button" data-clear-empty>Limpar ${filters ? 'busca e filtros' : 'busca'}</button></div></div>`;
}

const moduleOptions = [...modules.values()].map(({ key, title }) => [key, title]);
const lessonFilters = select('aulas-module', 'Módulo', moduleOptions) +
  select('aulas-mode', 'Modalidade', [['Presencial', 'Presencial'], ['Online', 'Online']]);
const moduleLinks = [...modules.values()].map((module) => `<li><a href="#${moduleId(module)}">${escape(module.title)}</a></li>`).join('');
const groups = [...modules.values()].map((module) => {
  const entries = [...module.lessons, ...feriados.filter((holiday) => holiday.module === module.key)]
    .sort((a, b) => isoDate(a.date).localeCompare(isoDate(b.date)));
  const rows = entries.map((lesson) => {
    if (!lesson.id) return `<li class="holiday" data-holiday data-module="${module.key}">${timed(lesson, true)} ${statusBadge('Feriado · sem aula', 'holiday')} ${citations(['S01'])}</li>`;
    const note = ressalvas[lesson.id];
    const number = numerosSql[lesson.id];
    return `<li id="${lesson.id}" class="lesson-row" data-entry data-module="${module.key}" data-mode="${lesson.mode}" data-keywords="${escape([module.title, ...lesson.study, ...lesson.codes].join(' '))}"><div class="lesson-date">${timed(lesson, true)}</div><div><h3>${link(lesson)}</h3><p class="meta lesson-meta">${statusBadge(lesson.mode, lesson.mode === 'Online' ? 'online' : 'presencial')} ${dayOfWeek(lesson)} · ${horario}${number ? ` · ${number}` : ''} ${lesson.flags.map((flag) => statusBadge(flagLabels[flag], 'estimate')).join(' ')}</p>${note ? `<p class="meta lesson-note">${escape(note)}</p>` : ''}<ul class="topic-preview" aria-label="Assuntos">${lesson.topics.map((topic) => `<li>${escape(topic)}</li>`).join('')}</ul><p class="record-links">${citations(lesson.codes)}</p></div></li>`;
  }).join('');
  const transition = module.key === '07' ? `<p class="transition-note">O fechamento da DRE segue no <a href="${href(byId.get('aula-1202'))}">encontro de transição de 02/12</a>, contado no módulo de SQL.</p>` : '';
  return `<section class="module" id="${moduleId(module)}" data-group aria-labelledby="${moduleId(module)}-title" tabindex="-1"><h2 id="${moduleId(module)}-title">${escape(module.title)}</h2><ol class="lesson-list">${rows}</ol>${transition}</section>`;
}).join('');
const subjectRows = subjects.map(({ name, lessons: matches }, i) => `<li id="assunto-${i + 1}" data-entry><details><summary>${escape(name)}</summary><ul>${matches.map((lesson) => `<li>${timed(lesson)} ${link(lesson)}<p class="record-links"><span class="meta">Referências da aula</span> ${citations(lesson.codes)}</p></li>`).join('')}</ul></details></li>`).join('');
const home = page('Trilha em Revisão · Análise de Dados', `<header class="intro"><h1>O que vimos em cada aula</h1><p>Trilha de Análise de Dados do INDT · Conteúdo estudado até ${dataDeCorte}</p><p>Cada aula reúne os tópicos estudados, referências do curso e exemplos para revisão.</p></header>
<section class="where-now" aria-labelledby="onde-estamos"><div><h2 id="onde-estamos">Onde estamos</h2><p>Última aula registrada em ${timed(lastLesson)} · ${link(lastLesson)}</p><p class="meta"><a href="#futuro">Etapas previstas depois de SQL</a></p></div><div><p class="meta" data-home-progress="${escape(JSON.stringify(Object.keys(aulasPorTema)))}" hidden></p><a class="action-button text-button" data-continue-review href="./cronograma.html">Cronograma de revisão</a></div></section>
<div class="catalog" id="aulas"><nav class="module-nav" aria-label="Módulos"><details open><summary>Módulos</summary><ul>${moduleLinks}</ul></details></nav><div class="catalog-main">
<section data-filter="aula" aria-label="Aulas por módulo">${search('busca-aulas', 'Buscar aulas', 'Data, módulo ou termo, como SQL', lessonFilters)}<p class="meta notes">† Estimativa de data, tema ou vínculo. ‡ Divergência entre registros. <a href="./referencias.html#limites">Entenda as ressalvas</a>.</p>${groups}</section>
<section class="subject-section" id="assuntos" data-filter="assunto"><h2>Índice por assunto</h2>${search('busca-assuntos', 'Buscar assuntos', 'Um termo, como ETL ou JOIN')}<ul class="subjects">${subjectRows}</ul></section>
<section class="future" aria-labelledby="futuro"><h2 id="futuro">O que vem depois</h2><p>Etapas previstas após o conteúdo registrado: Python, análise exploratória e visualização de dados e storytelling. O cronograma oficial segue até fevereiro de 2027. ${citations(['S02'])}</p><p>Na fonte consultada, constava uma aula ${escape(calendarioPrevisto.modalidade.toLowerCase())} prevista para ${escape(calendarioPrevisto.aula)}, com recesso a partir de ${escape(calendarioPrevisto.recessoAPartirDe)}. O encontro previsto fica fora da contagem de aulas registradas aqui. ${citations(['S01'])}</p></section></div></div>`, 'home', ['filtros', 'progresso']);

const infoOption = ['info', 'Informações importantes'];
const structuralOption = ['estrutura', 'Fontes estruturais'];
const referenceModules = new Map([...moduleOptions, infoOption, structuralOption]);
const referenceFilters = select('refs-module', 'Módulo ou seção', [...referenceModules]) +
  select('refs-type', 'Tipo', ['Fonte estrutural', 'Material', 'Trabalho'].map((type) => [type, type]));
const referenceRows = references.map(({ code, title, tituloPublico, equivaleA, type, module = 'estrutura', author, publication, attachment, lesson }) => {
  const equivalents = [...(equivaleA ? [equivaleA] : []), ...references.filter((ref) => ref.equivaleA === code).map((ref) => ref.code)];
  const citedBy = code.startsWith('R') ? lessons.filter(({ codes, id }) =>
    codes.includes(code) || fontesPorTopico[id]?.some((topicCodes) => readCodes(topicCodes).includes(code))
  ) : [];
  const fields = [
    ['Título registrado', tituloPublico === title ? '' : tituloPublico && title],
    ['Autor ou responsável registrado', author],
    ['Publicação ou edição (2026)', publication],
    ['Anexo ou formato', attachment],
    ['Aula atribuída ou uso', lesson],
  ].filter(([, value]) => value);
  return { module, html: `<li id="${code}" class="reference-entry" tabindex="-1" data-entry data-module="${module}" data-type="${type}"><h3><span class="reference-code">${code}</span> ${escape(tituloPublico || title)}</h3><p class="meta">${escape(referenceModules.get(module))} · ${type}</p>${fields.length ? `<dl>${fields.map(([label, value]) => `<div><dt>${label}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>` : ''}${equivalents.length ? `<p class="record-links">Mesmo documento em ${citations(equivalents)}.</p>` : ''}${citedBy.length ? `<p class="reference-lessons"><strong>Aulas que citam o registro.</strong> ${citedBy.map(link).join(' · ')}</p>` : ''}</li>` };
});
const groupedReferences = [...referenceModules].map(([key, title]) => {
  const rows = referenceRows.filter(({ module }) => module === key).map(({ html }) => html).join('');
  return rows ? `<section class="reference-group"><h2>${escape(title)}</h2><ul class="reference-list">${rows}</ul></section>` : '';
}).join('');
const referencePage = page('Referências · Trilha em Revisão', `
<header class="intro"><h1>Referências do curso</h1><p>Catálogo dos materiais e registros do Classroom usados para identificar os tópicos e situar as aulas. Os códigos do site apontam para o registro correspondente.</p></header>
<div class="reading-column">
<section data-filter="referência" aria-label="Catálogo de referências">
${search('busca-referencias', 'Buscar referências', 'Código, título, anexo ou data', referenceFilters)}
<p class="meta notes">${references.length} registros no catálogo. R88 e S02 registram o mesmo cronograma. R89 e S01 registram o mesmo calendário. Os códigos foram preservados para manter a rastreabilidade.</p>
${groupedReferences}
</section>
<section class="future" aria-labelledby="limites"><h2 id="limites">Inferências e limites da consulta</h2><ul>
<li>Os temas de 07/10, 14/10, 21/10, 28/10, 16/11, 25/11 e 07/12 são inferidos. Os demais vínculos inferidos aparecem no registro correspondente.</li>
<li>Há correções presumidas nas datas escritas nos títulos de ${citations(['R31', 'R42', 'R81'])}.</li>
<li>A análise teve prévia parcial de planilhas, slides e textos. Alguns arquivos ZIP, PBIX e HTML, o PDF de situações-problema e a duração ou os capítulos de gravações ficaram sem confirmação.</li>
<li>Os enunciados de ${citations(['R02', 'R08'])} não ficaram visíveis. O horário geral foi identificado no material de JOINs ${citations(['R86'])}.</li>
</ul></section></div>`, 'referencias', ['filtros']);

const reviewIds = new Set();
const reviewsByLesson = new Map();
const reviewBlocks = blocos.map(([key, goal, items]) => {
  const title = referenceModules.get(key);
  if (!title || !items.length) throw new Error(`Bloco de revisão inválido: ${key}`);
  const tasks = items.map(([id, text, codes]) => {
    const taskId = `${key}-${id}`;
    if (reviewIds.has(taskId)) throw new Error(`Item de revisão duplicado: ${taskId}`);
    reviewIds.add(taskId);
    const relatedLessons = aulasPorTema[taskId]?.map((lessonId) => {
      const lesson = byId.get(lessonId);
      if (!lesson) throw new Error(`Aula de revisão inválida: ${lessonId}`);
      const topics = reviewsByLesson.get(lessonId) || [];
      topics.push({ taskId, text });
      reviewsByLesson.set(lessonId, topics);
      return link(lesson);
    });
    if (!relatedLessons?.length) throw new Error(`Tema sem aulas associadas: ${taskId}`);
    return `<li id="tema-${taskId}"><label class="review-item"><input type="checkbox" data-review-item="${taskId}" disabled><span>${escape(text)}</span></label><p class="review-lessons meta"><strong>Aulas</strong> ${relatedLessons.join(' · ')}</p><p class="record-links">${citations(readCodes(codes))}</p></li>`;
  }).join('');
  return `<section class="review-block" data-review-block aria-labelledby="revisao-${key}"><h2 id="revisao-${key}">${escape(title)}</h2><p>${escape(goal)}</p><div class="progress-row"><progress max="${items.length}" value="0" aria-label="Progresso em ${escape(title)}"></progress><span class="meta" data-block-total>0 de ${items.length} revisados</span></div><ul class="review-list">${tasks}</ul></section>`;
}).join('');
if (reviewsByLesson.size !== lessons.length) throw new Error('Há aulas sem tema no cronograma.');
const reviewPage = page('Cronograma de revisão · Trilha em Revisão', `
<header class="intro"><h1>Cronograma de revisão</h1><p>Os ${reviewSize} temas agrupam tópicos de ${lessons.length} aulas registradas até ${dataDeCorte}. Um tema pode reunir várias aulas e uma aula pode apoiar mais de um tema. O progresso é salvo neste navegador.</p></header>
<div class="reading-column" data-review>
<noscript><p class="meta notes">A marcação e o salvamento de progresso dependem de JavaScript.</p></noscript>
<section class="review-overview" aria-labelledby="progresso"><h2 id="progresso">Progresso total</h2><div class="progress-row"><progress data-total-progress max="${reviewIds.size}" value="0" aria-labelledby="progresso" tabindex="-1"></progress><span data-review-total role="status" class="meta">0 de ${reviewIds.size} revisados</span></div>
<button class="action-button" type="button" data-reset disabled>Limpar progresso</button>
<p class="meta" data-storage-warning role="status" hidden>O navegador está impedindo o salvamento. As marcações estão disponíveis até o recarregamento da página.</p>
</section>
${reviewBlocks}
<dialog class="reset-dialog" aria-labelledby="confirma-limpeza"><h2 id="confirma-limpeza">Limpar progresso?</h2><p>Todas as marcações de revisão deste navegador serão apagadas.</p><form method="dialog"><button class="action-button" value="cancelar">Cancelar</button><button class="action-button" value="limpar">Limpar progresso</button></form></dialog>
</div>`, 'cronograma', ['progresso']);

const notFound = page('Página não encontrada · Trilha em Revisão', `
<header class="intro"><h1>Página não encontrada</h1><p>O endereço pode ter mudado. A lista de aulas e o índice por assunto ajudam a localizar o conteúdo.</p></header>
<nav class="not-found-links" aria-label="Caminhos no guia"><a class="action-button text-button" href="/#aulas">Voltar às aulas</a><a href="/#assuntos">Índice por assunto</a><a href="/cronograma.html">Cronograma</a></nav>`, '404');

function exampleTable({ colunas, linhas }, id) {
  if (!colunas && !linhas) return '';
  if (!colunas?.length || !linhas?.length || linhas.some((row) => row.length !== colunas.length)) {
    throw new Error(`Tabela de exemplo incompleta: ${id}`);
  }
  const wide = colunas.length >= 4;
  // Preserve table semantics when narrow screens lay each row out as a card.
  const role = (name) => wide ? ` role="${name}"` : '';
  const headers = colunas.map((column) => `<th scope="col"${role('columnheader')}>${escape(column)}</th>`).join('');
  const rows = linhas.map(([label, ...values]) => {
    const cells = values.map((value, index) => {
      const content = wide
        ? `<span class="example-cell-label" aria-hidden="true">${escape(colunas[index + 1])}</span><span>${escape(value)}</span>`
        : escape(value);
      return `<td${role('cell')}>${content}</td>`;
    }).join('');
    return `<tr${role('row')}><th scope="row"${role('rowheader')}>${escape(label)}</th>${cells}</tr>`;
  }).join('');
  return `<table${wide ? ' class="example-table-wide"' : ''}${role('table')} aria-labelledby="exemplo-ilustrativo"><thead${role('rowgroup')}><tr${role('row')}>${headers}</tr></thead><tbody${role('rowgroup')}>${rows}</tbody></table>`;
}

function externalSource([name, url, lang]) {
  const portuguese = /[?/]hl=pt-BR|\/pt-br\/|dados\.gov\.br|www\.cpc\.org\.br/i.test(url);
  const language = lang || (portuguese ? 'pt-BR' : 'en');
  return `<li><a href="${escape(url)}" hreflang="${escape(language)}">${escape(name)}</a>${language === 'en' ? ' <span class="meta">· Inglês</span>' : ''}</li>`;
}

function renderComplement(lesson) {
  const { contexto, exemplo, fontes } = lesson.complement;
  const example = exampleTable(exemplo, lesson.id);
  const { arquivo, alt, largura, altura, legenda } = lesson.image;
  const figure = renderDiagram(lesson.id, exemplo, escape) ||
    `<figure class="example-figure"><img src="./imagens/aulas/${escape(arquivo)}" alt="${escape(alt)}" width="${largura}" height="${altura}" loading="lazy" decoding="async"><figcaption>${escape(legenda)} <span>Imagem gerada por IA.</span></figcaption></figure>`;
  const reading = `<p class="study-reading"><strong>Leitura do exemplo.</strong> ${escape(exemplo.leitura)}</p>`;
  const sources = new Map();
  for (const source of [...fontes, ...lesson.sources]) {
    const url = new URL(source[1]);
    // A versão do produto na consulta não transforma a mesma página em uma nova fonte.
    url.searchParams.delete('view');
    if (url.hostname === 'support.microsoft.com') url.pathname = url.pathname.replace(/^\/en-gb\//, '/en-us/');
    if (url.hostname === 'learn.microsoft.com' && /\/certifications\/(?:exams\/pl-300|data-analyst-associate)\/?$/.test(url.pathname)) {
      url.pathname = url.pathname.replace(/\/exams\/pl-300\/?$/, '/data-analyst-associate/');
    }
    const key = url.href.replace(/\/$/, '');
    if (!sources.has(key)) sources.set(key, source);
  }
  return `<section class="related study-sources lesson-complement" aria-labelledby="fontes-estudo">
<h2 id="fontes-estudo">Complemento externo</h2>
<div class="study-context">${contexto.map((paragraph) => `<p>${escape(paragraph)}</p>`).join('')}</div>
<section class="study-example" aria-labelledby="exemplo-ilustrativo"><h3 id="exemplo-ilustrativo">Exemplo ilustrado · ${escape(exemplo.titulo)}</h3><p>${escape(exemplo.texto)}</p>${figure}${example}${reading}</section>
<h3 class="source-heading">Fontes de aprofundamento</h3><ul>${[...sources.values()].map(externalSource).join('')}</ul>
</section>`;
}

const output = new URL('./dist/', import.meta.url);
await mkdir(output, { recursive: true });
for (const file of ['estilos.css', 'filtros.js', 'progresso.js']) await copyFile(new URL(`./public/${file}`, import.meta.url), new URL(file, output));
const imageOutput = new URL('imagens/aulas/', output);
await mkdir(imageOutput, { recursive: true });
for (const { arquivo } of Object.values(imagens)) {
  await copyFile(new URL(`./public/imagens/aulas/${arquivo}`, import.meta.url), new URL(arquivo, imageOutput));
}
await writeFile(new URL('index.html', output), home);
await writeFile(new URL('referencias.html', output), referencePage);
await writeFile(new URL('cronograma.html', output), reviewPage);
await writeFile(new URL('404.html', output), notFound);
for (const [position, lesson] of lessons.entries()) {
  const related = subjects.flatMap(({ name, lessons: matches }, i) => matches.includes(lesson) ? [`<li><a href="./index.html#assunto-${i + 1}">${escape(name)}</a></li>`] : []);
  const neighbors = [lessons[position - 1], lessons[position + 1]].map((neighbor, i) => neighbor ? `<a class="${i ? 'next-lesson' : 'previous-lesson'}" href="${href(neighbor)}"><span class="meta">${i ? 'Próxima aula' : 'Aula anterior'} · ${neighbor.date}</span><strong>${escape(neighbor.title)}</strong></a>` : '').join('');
  const note = ressalvas[lesson.id] || lesson.note;
  const moduleTitle = lesson.id === 'aula-1202' ? 'Transição do Módulo 07 para o Módulo 08' : lesson.module.title;
  const number = numerosSql[lesson.id];
  const topicReferences = fontesPorTopico[lesson.id];
  const sharedTopicReferences = topicReferences?.[0] && topicReferences.every((codes) => codes === topicReferences[0]);
  const topics = lesson.topics.map((topic, i) => {
    const codes = topicReferences?.[i];
    return `<li><h3>${escape(topic)}</h3><p>${escape(lesson.study[i])}</p>${codes && !sharedTopicReferences ? `<p class="record-links">${citations(readCodes(codes))}</p>` : ''}</li>`;
  }).join('');
  const materialCodes = lesson.codes.filter((code) => code.startsWith('R'));
  const reviewLinks = reviewsByLesson.get(lesson.id).map(({ taskId, text }) =>
    `<li><a href="./cronograma.html#tema-${taskId}">${escape(text)}</a></li>`).join('');
  const article = `<article class="article"><nav class="breadcrumbs" aria-label="Localização"><a href="./index.html#aulas">Aulas</a><span aria-hidden="true">/</span><a href="./index.html#${moduleId(lesson.module)}">${escape(moduleTitle)}</a></nav>
<header class="article-heading"><p class="meta">${timed(lesson, true)} · ${dayOfWeek(lesson)} · ${lesson.mode} · ${horario}${number ? ` · ${number}` : ''}</p><h1>${escape(lesson.title)}</h1>${note ? `<p class="meta">${escape(note)}</p>` : ''}${lesson === lastLesson ? '<p class="meta">Última aula registrada nesta versão do guia.</p>' : ''}</header>
<nav class="article-links" aria-label="Nesta aula"><a href="#assuntos-aula">Tópicos</a><a href="#referencias-aula">Referências</a><a href="#fontes-estudo">Complemento externo</a><a href="#exemplo-ilustrativo">Exemplo ilustrado</a>${related.length ? '<a href="#relacionados">Relacionados</a>' : ''}<a href="#revisar-aula">Revisão</a><a href="#sequencia">Sequência</a></nav>
<section aria-labelledby="assuntos-aula"><h2 id="assuntos-aula">Assuntos da aula</h2><ul class="topic-list">${topics}</ul></section>
<section class="lesson-references" aria-labelledby="referencias-aula"><h2 id="referencias-aula">Referências da aula</h2>${materialCodes.length ? `<p class="record-links">${citations(materialCodes, true)}</p>` : '<p class="meta">O levantamento não identificou material direto para este encontro.</p>'}${sharedTopicReferences ? `<p class="meta">Fonte compartilhada pelos tópicos desta aula ${citations(readCodes(topicReferences[0]))}</p>` : ''}<details class="lesson-provenance"><summary>De onde vêm a data, a modalidade e o horário?</summary><p class="meta">Calendário e modalidade ${citations(['S01', 'S03'])} · Horário geral ${citations(['R86'])}</p></details></section>
${renderComplement(lesson)}
${related.length ? `<section class="related" aria-labelledby="relacionados"><h2 id="relacionados">Assuntos relacionados</h2><ul>${related.join('')}</ul></section>` : ''}
<section class="related" aria-labelledby="revisar-aula"><h2 id="revisar-aula">No cronograma de revisão</h2><ul>${reviewLinks}</ul></section>
<nav class="lesson-nav" id="sequencia" aria-label="Sequência de aulas">${neighbors}</nav></article>`;
  await writeFile(new URL(`${lesson.slug}.html`, output), page(`${lesson.title} · Trilha em Revisão`, article));
}
console.log(`${lessons.length} aulas com complementos em ${modules.size - 1} módulos e uma aula inaugural, com ${subjects.length} assuntos, ${references.length} referências, ${blocos.length} blocos de revisão e ${Object.keys(imagens).length} ilustrações.`);
