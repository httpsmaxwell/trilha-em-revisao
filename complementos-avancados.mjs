export const avancados = {
  'aula-1123': {
    contexto: [
      'Na tabela SD2 do Protheus, a unidade de análise é o item da nota de saída. Uma nota com três itens ocupa três linhas. A contagem de documentos precisa usar uma chave que identifique a nota, com os campos necessários da origem, como filial, série e número.',
      'TES identifica o tipo de entrada ou saída no ERP. CFOP classifica a natureza fiscal da operação. Esses campos ajudam a separar vendas, devoluções e outras saídas. O total de faturamento depende da regra de inclusão e da convenção de sinal adotadas para cada operação.',
    ],
    exemplo: {
      titulo: 'Uma nota com dois itens',
      texto: 'Um relatório fictício registra dois itens para a mesma nota. A base tem duas linhas, um documento e R$ 150 de valor dos itens. A chave da nota pode aparecer repetida nas linhas, enquanto a chave do item as diferencia.',
      leitura: 'A chave da nota se repete nas duas linhas. No exemplo, cada item é identificado pela combinação A-018 + 1 ou A-018 + 2. O total de documentos distintos é 1, e a soma dos itens é R$ 150.',
      colunas: ['Chave da nota', 'Chave do item na nota', 'Produto', 'Valor do item'],
      linhas: [
        ['A-018', '1', 'Caderno', 'R$ 60'],
        ['A-018', '2', 'Mochila', 'R$ 90'],
      ],
    },
    fontes: [
      ['Campos de movimentação em notas fiscais no Protheus · TOTVS', 'https://centraldeatendimento.totvs.com/hc/pt-br/articles/360052730514-Cross-Segmentos-Backoffice-Protheus-SIGAFAT-Campos-de-movimenta%C3%A7%C3%A3o-financeira-estoque-na-NF', 'pt-BR'],
      ['Esquema em estrela e granularidade no Power BI · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema', 'pt-BR'],
    ],
  },
  'aula-1125': {
    contexto: [
      'Em uma matriz, cada célula combina filtros de linha, coluna e segmentação. A mesma medida de vendas é reavaliada nesse conjunto de filtros. SUMX percorre as linhas disponíveis, calcula uma expressão para cada linha e soma os resultados. Isso permite multiplicar quantidade por preço antes de somar.',
      'Uma medida de participação usa dois contextos. O numerador respeita a categoria exibida. O denominador pode retirar apenas o filtro de categoria com REMOVEFILTERS dentro de CALCULATE. Filtros de mês e região continuam no cálculo quando permanecem ativos no modelo.',
    ],
    exemplo: {
      titulo: 'Participação por categoria em um mês',
      texto: 'No recorte de agosto de uma loja fictícia, SUMX multiplica a quantidade pelo preço de cada lote de venda antes de somar os valores. Papelaria tem um lote de 10 unidades a R$ 40 e Escrita tem outro de 20 unidades a R$ 30. Para calcular a participação, o denominador reúne as categorias de agosto.',
      leitura: 'Na linha Papelaria da matriz, o numerador é R$ 400. Ao retirar apenas o filtro de categoria, o denominador soma R$ 400 + R$ 600 e o mês continua em agosto. A participação é 40%.',
      colunas: ['Categoria', 'Quantidade × preço', 'Vendas em agosto', 'Participação'],
      linhas: [
        ['Papelaria', '10 × R$ 40', 'R$ 400', '40%'],
        ['Escrita', '20 × R$ 30', 'R$ 600', '60%'],
      ],
    },
    fontes: [
      ['Contextos e funções no DAX · Microsoft Learn', 'https://learn.microsoft.com/pt-br/dax/dax-overview', 'pt-BR'],
      ['CALCULATE e modificadores de filtro · Microsoft Learn', 'https://learn.microsoft.com/en-us/dax/calculate-function-dax', 'en'],
    ],
  },
  'aula-1127': {
    contexto: [
      'Faturamento, pedidos e ticket médio respondem a perguntas diferentes. O valor depende dos itens incluídos na medida. A contagem de pedidos usa o identificador do pedido, e o ticket divide o faturamento pela quantidade de pedidos no mesmo período e recorte.',
      'Uma dimensão calendário permite comparar períodos equivalentes e manter a ordem cronológica. Um painel pode mostrar o valor realizado, a meta e a distância até a meta no mesmo recorte. Comparações com meses ainda em andamento precisam explicitar o período coberto.',
    ],
    exemplo: {
      titulo: 'O faturamento aumenta e o ticket médio cai',
      texto: 'De julho para agosto, o faturamento fictício cresce 20%, enquanto a quantidade de pedidos cresce 50%. Como o número de pedidos cresceu mais que o faturamento, a receita média por pedido diminuiu.',
      leitura: 'Se a meta mensal de agosto fosse R$ 15.000, o faturamento de R$ 14.400 representaria 96% da meta, com diferença de R$ 600. Uma leitura antes do fechamento deve indicar quantos dias estão cobertos.',
      colunas: ['Mês', 'Faturamento', 'Pedidos', 'Ticket médio'],
      linhas: [
        ['Julho', 'R$ 12.000', '60', 'R$ 200'],
        ['Agosto', 'R$ 14.400', '90', 'R$ 160'],
      ],
    },
    fontes: [
      ['Modelagem dimensional no Power BI · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema', 'pt-BR'],
      ['Indicador, tendência e meta em um visual de KPI · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-bi/visuals/power-bi-visualization-kpi', 'pt-BR'],
    ],
  },
  'aula-1130': {
    contexto: [
      'Uma linha analítica organiza saldos de contas, como o custo de mercadorias. Uma linha de resultado, como o lucro bruto, combina valores de outros grupos. A máscara define a ordem e os níveis de exibição da DRE. O mapeamento das contas define quais lançamentos alimentam cada grupo.',
      'Na matriz, ISINSCOPE ajuda a distinguir o nível hierárquico em exibição. SELECTEDVALUE pode identificar o código da linha quando o contexto contém exatamente um código. Essa combinação permite aplicar uma soma às contas de detalhe e uma regra específica aos subtotais.',
    ],
    exemplo: {
      titulo: 'Lucro bruto calculado em uma DRE simplificada',
      texto: 'Uma loja fictícia registra receita líquida de R$ 12 mil e custo de vendas de R$ 7 mil. Com o custo representado como negativo no visual, o lucro bruto é R$ 5 mil. Esse subtotal apresenta o resultado da operação e não entra novamente como lançamento no grupo seguinte.',
      leitura: 'Com o custo registrado com sinal negativo, o subtotal é R$ 12.000 − R$ 7.000 = R$ 5.000. As contas alimentam as linhas de receita e custo. O lucro bruto é calculado a partir dessas linhas, evitando contar o subtotal como um novo lançamento.',
      colunas: ['Linha', 'Valor', 'Origem do valor'],
      linhas: [
        ['Receita líquida', 'R$ 12.000', 'Receitas líquidas do período'],
        ['Custo de vendas', '−R$ 7.000', 'Contas de custo'],
        ['Lucro bruto', 'R$ 5.000', 'Receita líquida mais custo com sinal'],
      ],
    },
    fontes: [
      ['Função ISINSCOPE e níveis da hierarquia · Microsoft Learn', 'https://learn.microsoft.com/pt-br/dax/isinscope-function-dax', 'pt-BR'],
      ['Funções de filtro e SELECTEDVALUE · Microsoft Learn', 'https://learn.microsoft.com/pt-br/dax/filter-functions-dax', 'pt-BR'],
    ],
  },
  'aula-1202': {
    contexto: [
      'A transição do relatório para SQL muda o ponto de análise. Na DRE, a matriz apresenta saldos e regras de totalização. Em um banco de prática, as tabelas permitem examinar cada registro e conferir a granularidade antes de preparar um indicador.',
      'SQL Server é o mecanismo que armazena o banco e processa as consultas. SSMS é um cliente de administração que se conecta à instância. Na restauração de uma base de estudo como ContosoRetailDW, o mecanismo recria o banco a partir de um backup compatível e o cliente apresenta o resultado.',
    ],
    exemplo: {
      titulo: 'Um ambiente de prática com três componentes',
      texto: 'Em um ambiente fictício de revisão, o arquivo de backup é a origem da cópia. Depois da restauração, a base aparece na lista de bancos da instância. O arquivo original continua sendo um backup e a base restaurada é o objeto que recebe consultas.',
      leitura: 'Uma linha de custo na DRE resume lançamentos. Ao consultar a tabela que a alimenta, é possível conferir quanto cada linha representa antes de comparar o total. O SSMS é a interface de administração da mesma base restaurada no SQL Server.',
      colunas: ['Componente', 'Papel no ambiente'],
      linhas: [
        ['Arquivo .bak', 'Contém o backup da base'],
        ['SQL Server', 'Restaura o backup e processa consultas'],
        ['SSMS', 'Oferece a interface para conectar e administrar'],
      ],
    },
    fontes: [
      ['Backup e restauração de uma base de teste com SSMS · Microsoft Learn', 'https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/quickstart-backup-restore-database?view=sql-server-ver17', 'en'],
    ],
  },
  'aula-1204': {
    contexto: [
      'Uma tabela guarda registros de uma entidade ou de um evento. Em uma tabela de produtos, a chave primária diferencia produtos mesmo quando seus nomes coincidem. Em uma tabela de movimentações, uma chave estrangeira pode apontar para o produto associado.',
      'FROM identifica a fonte das linhas. SELECT define quais colunas ou expressões aparecem no resultado. O conjunto retornado pode exibir apenas nome e setor, embora a tabela de origem também guarde identificadores e outros atributos.',
    ],
    exemplo: {
      titulo: 'Livros com o mesmo título podem ser registros diferentes',
      texto: 'Em um acervo fictício, duas edições de um livro têm título igual. O identificador distingue cada edição. Se a consulta retornar somente o título, as duas linhas podem parecer iguais, embora as edições sejam registros distintos.',
      leitura: 'Se a projeção exibe só Título, o resultado tem duas linhas iguais para Atlas das Nuvens. Se exibe Código e Título, aparecem L01 e L02 na frente desse mesmo título. O identificador distingue os registros de origem.',
      colunas: ['Código', 'Título', 'Edição'],
      linhas: [
        ['L01', 'Atlas das Nuvens', '1ª'],
        ['L02', 'Atlas das Nuvens', '2ª'],
        ['L03', 'Guia do Céu', '1ª'],
      ],
    },
    fontes: [
      ['Chaves primárias e estrangeiras no SQL Server · Microsoft Learn', 'https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints', 'en'],
      ['SELECT e ordem lógica das cláusulas · Microsoft Learn', 'https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-transact-sql?view=sql-server-ver17', 'pt-BR'],
    ],
  },
  'aula-1207': {
    contexto: [
      'A leitura de uma tabela começa por identificar o que cada linha representa. Uma tabela de chamados tem uma linha por chamado. Uma tabela de histórico pode ter várias linhas para o mesmo chamado porque cada atualização vira um registro.',
      'O tipo da coluna afeta a análise. Identificadores com zeros à esquerda podem exigir armazenamento como texto para conservar o valor original. Campos usados em somas ou médias precisam de um tipo numérico adequado ao conteúdo.',
    ],
    exemplo: {
      titulo: 'Três registros para dois chamados',
      texto: 'O histórico fictício mostra duas atualizações do chamado 007 e uma do chamado 009. Três é a contagem de eventos. Dois é a contagem de chamados distintos. O código segue como texto para preservar os zeros à esquerda.',
      leitura: 'A tabela é um histórico de eventos. Por isso o chamado 007 aparece na abertura e na atualização. Preservar o identificador como texto mantém o formato 007 sem alterar a contagem de eventos.',
      colunas: ['Chamado', 'Horário', 'Evento'],
      linhas: [
        ['007', '09h00', 'Abertura'],
        ['007', '11h30', 'Atualização'],
        ['009', '13h00', 'Abertura'],
      ],
    },
    fontes: [
      ['Chaves e restrições de integridade · Microsoft Learn', 'https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints', 'en'],
      ['Contagem de linhas e de valores distintos · Microsoft Learn', 'https://learn.microsoft.com/en-us/sql/t-sql/functions/count-transact-sql?view=sql-server-ver17', 'en'],
    ],
  },
  'aula-1209': {
    contexto: [
      'No DBeaver, o driver permite ao editor se comunicar com o mecanismo do banco. O banco ativo e o esquema selecionado dão contexto ao trabalho no editor. Um alias definido na seleção facilita a leitura do resultado sem renomear a coluna da tabela de origem.',
      'DISTINCT avalia a combinação completa das colunas selecionadas. TOP limita quantas linhas o resultado devolve, e ORDER BY estabelece o critério pelo qual as primeiras linhas são escolhidas. Um critério adicional resolve empates quando os primeiros valores são iguais.',
    ],
    exemplo: {
      titulo: 'Dois bairros ou três combinações?',
      texto: 'Se a seleção considerar apenas o bairro, a base fictícia contém dois valores distintos. Se considerar bairro e tipo de local, ela contém três pares. Uma listagem limitada também precisa definir a ordem para tornar previsível quais linhas aparecem primeiro.',
      leitura: 'Ao ordenar por bairro e, em caso de empate, por tipo de local, Horizonte · Biblioteca aparece antes de Primavera · Biblioteca e Primavera · Escola. Limitar o resultado a dois registros nesse ordenamento mantém os dois primeiros pares.',
      colunas: ['Bairro', 'Tipo de local'],
      linhas: [
        ['Primavera', 'Biblioteca'],
        ['Primavera', 'Escola'],
        ['Horizonte', 'Biblioteca'],
      ],
    },
    fontes: [
      ['Driver de SQL Server no DBeaver · documentação oficial', 'https://dbeaver.com/docs/dbeaver/Database-driver-Microsoft-SQL-Server/', 'en'],
      ['TOP e ORDER BY no SQL Server · Microsoft Learn', 'https://learn.microsoft.com/pt-br/sql/t-sql/queries/top-transact-sql?view=sql-server-ver17', 'pt-BR'],
    ],
  },
  'aula-1211': {
    contexto: [
      'WHERE mantém as linhas para as quais a condição resulta em verdadeiro. Uma comparação comum com NULL tem resultado desconhecido. IS NULL identifica explicitamente os valores ausentes. Parênteses permitem expressar com clareza como os grupos de condições AND e OR se combinam.',
      'BETWEEN inclui os dois limites. Em colunas com data e hora, um recorte mensal com limite final exclusivo, como o início do primeiro dia do mês seguinte, inclui todos os horários do último dia do mês. A mesma lógica funciona com diferentes precisões de horário.',
    ],
    exemplo: {
      titulo: 'Último momento de setembro',
      texto: 'Um recorte de setembro inclui registros a partir de 01/09 às 00h e anteriores a 01/10 às 00h. Um registro com data ausente fica fora desse recorte e pode ser contabilizado separadamente com IS NULL.',
      leitura: 'O intervalo usa data e hora maiores ou iguais a 01/09 às 00h e estritamente anteriores a 01/10 às 00h. Registros com NULL podem ser apurados em uma contagem separada.',
      colunas: ['Registro', 'Data e hora', 'No recorte de setembro'],
      linhas: [
        ['E10', '30/09, 23h59', 'Sim'],
        ['E11', '01/10, 00h00', 'Não'],
        ['E12', 'NULL', 'Não'],
      ],
    },
    fontes: [
      ['Condições de pesquisa e operadores · Microsoft Learn', 'https://learn.microsoft.com/en-us/sql/t-sql/queries/search-condition-transact-sql', 'en'],
      ['NULL e resultado desconhecido · Microsoft Learn', 'https://learn.microsoft.com/en-us/sql/t-sql/language-elements/null-and-unknown-transact-sql?view=sql-server-ver15', 'en'],
    ],
  },
  'aula-1214': {
    contexto: [
      'GROUP BY reúne linhas com os mesmos valores nas chaves de agrupamento. WHERE restringe as linhas que entram no agrupamento. HAVING restringe os grupos depois do cálculo. Uma condição de valor mínimo por linha e outra de total mínimo por grupo produzem resultados diferentes.',
      'COUNT(*) conta todas as linhas. COUNT em uma coluna conta os valores preenchidos dessa coluna. COUNT DISTINCT conta valores diferentes e preenchidos. A escolha altera o significado do indicador. Em razões entre contagens inteiras, o tipo do cálculo também define se o resultado preserva a casa decimal.',
    ],
    exemplo: {
      titulo: 'Três acessos e um cartão registrado',
      texto: 'A biblioteca fictícia registrou três acessos, dois com cartão preenchido e um sem cartão. Como o mesmo cartão aparece nos dois acessos preenchidos, a contagem de cartões distintos é um.',
      leitura: 'Neste conjunto, a contagem de linhas devolve 3, a de cartões preenchidos devolve 2 e a de cartões distintos devolve 1. Em um resumo por turno, WHERE pode retirar acessos inválidos antes da contagem, e HAVING pode mostrar só turnos com dois ou mais acessos válidos.',
      colunas: ['Acesso', 'Cartão'],
      linhas: [
        ['1', 'C07'],
        ['2', 'C07'],
        ['3', 'NULL'],
      ],
    },
    fontes: [
      ['GROUP BY e filtragem de grupos · Microsoft Learn', 'https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-group-by-transact-sql?view=sql-server-ver17', 'pt-BR'],
      ['COUNT, DISTINCT e valores nulos · Microsoft Learn', 'https://learn.microsoft.com/en-us/sql/t-sql/functions/count-transact-sql?view=sql-server-ver17', 'en'],
    ],
  },
  'aula-1216': {
    contexto: [
      'INNER JOIN preserva os pares que satisfazem a condição de ligação. LEFT JOIN conserva também as linhas da tabela à esquerda sem correspondência e preenche com NULL as colunas vindas da direita. RIGHT JOIN conserva o lado direito e FULL JOIN inclui as linhas sem par dos dois lados.',
      'A cardinalidade afeta o resultado quando há mais de um par possível. Em uma relação de um para muitos, o lado único aparece em várias linhas do resultado. Uma soma aplicada depois da junção pode repetir um valor que originalmente existia apenas no lado único.',
    ],
    exemplo: {
      titulo: 'Oficinas com duas inscrições e sem inscrições',
      texto: 'A oficina de Cerâmica aparece duas vezes porque tem duas inscrições. A de Origami aparece com inscrição ausente no resultado de LEFT JOIN. Com INNER JOIN, restam apenas as duas linhas de Cerâmica.',
      leitura: 'As duas linhas com inscrições I01 e I02 existem nos dois resultados. A linha Origami só permanece no LEFT JOIN porque o lado esquerdo é a lista de oficinas. O NULL indica a ausência de uma inscrição correspondente.',
      colunas: ['Oficina', 'Inscrição', 'Resultado de LEFT JOIN'],
      linhas: [
        ['Cerâmica', 'I01', 'Par encontrado'],
        ['Cerâmica', 'I02', 'Par encontrado'],
        ['Origami', 'NULL', 'Oficina sem inscrição'],
      ],
    },
    fontes: [
      ['Tipos de junção e condições de ligação · Microsoft Learn', 'https://learn.microsoft.com/pt-br/sql/relational-databases/performance/joins?view=sql-server-ver17', 'pt-BR'],
      ['Chaves primárias e referências entre tabelas · Microsoft Learn', 'https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints', 'en'],
    ],
  },
};
