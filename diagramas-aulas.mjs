function number(value) {
  return Number(value.replaceAll('.', '').replace(',', '.').replace('−', '-').replace(/[^\d.-]/g, ''));
}

const diagrams = {
  'aula-0930': {
    title: 'Atingimento da meta por loja',
    caption: 'As três barras têm a mesma escala. O resultado da rede compara R$ 28 mil realizados com R$ 30 mil de meta.',
    bars: (rows) => [{ label: 'Percentual da meta (0% a 120%)', max: 120,
      values: rows.map(([shop, , , rate]) => [shop, number(rate), rate]) }],
  },
  'aula-0923': {
    title: 'De quem vieram os 75%?',
    caption: 'Cada faixa usa os 200 atendimentos como escala. O percentual de satisfação usa apenas as 40 respostas.',
    bars: (rows) => {
      const [positive, answered] = rows[0][1].split(' ÷ ').map(number);
      const [, total] = rows[1][1].split(' ÷ ').map(number);
      return [{ label: 'Pessoas por etapa', max: total, values: [
        ['Atendidos', total, String(total)],
        ['Respondentes', answered, String(answered)],
        ['Respostas positivas', positive, String(positive)],
      ] }];
    },
  },
  'aula-0928': {
    title: 'Qual guichê atrasou mais em proporção?',
    caption: 'Na mesma escala de 0% a 100%, o guichê B tem a taxa maior, embora A tenha mais atrasos em número absoluto.',
    bars: (rows) => [{ label: 'Taxa de atraso (0% a 100%)', max: 100, values: rows.map(([desk, late, total, rate]) =>
      [`Guichê ${desk}`, number(rate), `${rate} · ${late} de ${total}`]) }],
  },
  'aula-1005': {
    title: 'Uma origem, duas medidas',
    caption: 'Canetas lideram na contagem de pedidos. Cadernos lideram na soma de unidades. Cada painel tem sua própria unidade e escala.',
    bars: (rows) => ['Pedidos', 'Unidades'].map((label, index) => {
      const column = index + 1;
      const max = Math.max(...rows.map((row) => number(row[column])));
      return { label: `${label} (0 a ${max})`, max, values: rows.map((row) => [row[0], number(row[column]), row[column]]) };
    }),
  },
  'aula-1104': {
    title: 'Da edição ao commit',
    caption: 'A preparação registra uma versão do arquivo. O commit leva essa versão ao histórico.',
    cards: (rows) => [
      ['1 · Em edição', rows.map(([change]) => change).join(' e ')],
      ['2 · Preparada com git add', rows[0][0]],
      ['3 · Registrada com git commit', rows[0][0], `${rows[1][0]} segue na área de trabalho.`],
    ],
  },
  'aula-1106': {
    title: 'Pontualidade de abril a maio',
    caption: 'Queda de 6 pontos percentuais. Os valores e o padrão da barra distinguem maio também sem cor.',
    bars: (rows) => [{ label: 'Entregas no prazo (0% a 100%)', max: 100,
      values: rows.map(([month, rate]) => [month, number(rate), rate]) }],
  },
  'aula-1111': {
    title: 'Três perguntas no mesmo painel',
    caption: 'Todos os indicadores usam o mesmo recorte mensal. O ticket usa 40 pedidos no denominador e a meta de 100% corresponde a R$ 5.000.',
    cards: (rows) => rows.map(([label, calculation, result], index) =>
      [label, result, ['Quanto entrou em pedidos?', 'Qual foi a receita por pedido?', 'Quanto da meta foi alcançado?'][index] + ' ' + calculation]),
  },
  'aula-1123': {
    title: 'Uma nota fiscal, duas linhas de itens',
    caption: 'A chave A-018 se repete. Os itens são distintos e seus valores somam R$ 150.',
    cards: (rows) => rows.map(([document, item, product, value]) =>
      [`${document} · Item ${item}`, product, value]),
  },
  'aula-1125': {
    title: 'De valor por linha à participação de agosto',
    caption: 'SUMX soma os valores calculados linha a linha. A participação retira o filtro de categoria do denominador, preservando agosto.',
    cards: (rows) => [
      ...rows.map(([category, calculation, value, share]) => [category, value, `${calculation} · ${share} do mês`]),
      ['Todas as categorias em agosto', money(rows.reduce((total, row) => total + number(row[2]), 0)), 'Denominador comum'],
    ],
  },
  'aula-1130': {
    title: 'Cascata do lucro bruto',
    caption: 'O custo começa no nível da receita e termina no nível do lucro bruto. Só as barras de receita e lucro partem de zero.',
    bars: (rows) => {
      const [, , [label, amount]] = rows;
      const [revenue, cost] = rows.slice(0, 2).map(([, value]) => number(value));
      return [{ label: `Escala de R$ 0 a ${money(revenue)}`, max: revenue, values: [
        [rows[0][0], revenue, rows[0][1]],
        [rows[1][0], -cost, rows[1][1], revenue + cost],
        [label, number(amount), amount],
      ] }];
    },
  },
  'aula-1216': {
    title: 'Quais linhas permanecem?',
    caption: 'A inscrição ausente aparece como NULL apenas no LEFT JOIN. O INNER JOIN retorna somente os pares encontrados.',
    cards: (rows) => [
      ['LEFT JOIN', rows.map(([workshop, registration]) => `${workshop} · ${registration}`)],
      ['INNER JOIN', rows.filter(([, registration]) => registration !== 'NULL')
        .map(([workshop, registration]) => `${workshop} · ${registration}`)],
    ],
  },
  'aula-1209': {
    title: 'O que muda quando selecionamos outra coluna?',
    caption: 'DISTINCT considera a combinação das colunas retornadas. Em Primavera, Biblioteca e Escola formam dois pares diferentes.',
    cards: (rows) => [
      ['Bairro', [...new Set(rows.map(([area]) => area))]],
      ['Bairro e tipo de local', rows.map(([area, place]) => `${area} · ${place}`)],
    ],
  },
  'aula-1023': {
    title: 'Do pedido ao total por loja',
    caption: 'A tabela mostra os pedidos. O fluxo mostra em que etapa o cancelado sai e quando a unidade passa de pedido para loja.',
    cards: (rows) => {
      const valid = rows.filter(([, status]) => status === 'Válido');
      const sum = (items) => money(items.reduce((total, row) => total + number(row[2]), 0));
      return [
        ['1 · Separar loja e pedido', `${rows.length} linhas · ${sum(rows)}`],
        ['2 · Filtrar pedidos válidos', `${valid.length} linhas · ${sum(valid)}`, 'Sai o pedido cancelado de R$ 50.'],
        ['3 · Agrupar pela loja', `Centro · ${sum(valid)}`, 'Uma linha de resumo para a loja.'],
      ];
    },
  },
};

const money = (value) => 'R$ ' + value.toLocaleString('pt-BR');

export function renderDiagram(id, { linhas }, escape) {
  const diagram = diagrams[id];
  if (!diagram) return '';
  const { title, caption, bars, cards } = diagram;
  const cardList = cards?.(linhas).map(([label, value, detail]) => {
    if (Array.isArray(value)) {
      return `<li><strong>${escape(label)}</strong><span>${value.length} linhas</span><ol>${value.map((row) => `<li>${escape(row)}</li>`).join('')}</ol></li>`;
    }
    return `<li><span>${escape(label)}</span><strong>${escape(value)}</strong>${detail ? `<p>${escape(detail)}</p>` : ''}</li>`;
  }).join('');
  const barGroups = bars?.(linhas).map(({ label, max, values }) => {
    const rows = values.map(([name, value, display, offset = 0]) => {
      if (!(max > 0 && value >= 0 && offset >= 0 && value + offset <= max)) {
        throw new Error(`Valor fora da escala do diagrama: ${id}`);
      }
      return `<li class="diagram-bar"><span>${escape(name)}</span><strong>${escape(display)}</strong><div class="diagram-track" aria-hidden="true"><span style="--bar-size:${(value / max) * 100}%;--bar-start:${(offset / max) * 100}%"></span></div></li>`;
    }).join('');
    return `<section class="diagram-group"><h4>${escape(label)}</h4><ul>${rows}</ul></section>`;
  }).join('');
  return `<figure class="example-figure example-diagram" aria-labelledby="titulo-diagrama"><h4 id="titulo-diagrama">${escape(title)}</h4>${barGroups || `<ul class="diagram-cards">${cardList}</ul>`}<figcaption>${escape(caption)}</figcaption></figure>`;
}
