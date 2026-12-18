export const ferramentas = {
  'aula-1019': {
    contexto: [
      'O Power Query reaplica as etapas registradas quando a consulta é atualizada. A prévia do editor pode mostrar uma amostra dos dados. Na atualização, a consulta reaplica as mesmas etapas aos dados disponíveis na fonte. Um cabeçalho renomeado ou um formato de data inesperado pode afetar várias etapas posteriores.',
      'A localidade faz parte da conversão de tipos. Em um CSV brasileiro, 1.250,50 representa mil duzentos e cinquenta reais e cinquenta centavos. A conversão com a localidade da origem dá ao valor um tipo numérico antes de somas, filtros e comparações.',
    ],
    exemplo: {
      titulo: 'Do CSV ao total de vendas',
      texto: 'Uma loja fictícia recebe arquivos de vendas nos quais datas e preços chegam como texto. A consulta promove os cabeçalhos, converte as colunas com a localidade pt-BR e mantém apenas registros válidos. Ao chegar um novo arquivo no mesmo formato, a atualização repete essas etapas.',
      leitura: 'Na localidade pt-BR, 01/10/2026 significa 1º de outubro e 1.250,50 tem separador decimal de vírgula. A consulta converte os dois campos para seus tipos antes de juntar arquivos ou calcular somas.',
      colunas: ['Origem', 'Etapa', 'Resultado'],
      linhas: [
        ['01/10/2026', 'Converter para data em pt-BR', '1º de outubro de 2026'],
        ['1.250,50', 'Converter para decimal em pt-BR', 'R$ 1.250,50'],
        ['Linha de rodapé', 'Remover registros de resumo', 'Apenas transações na tabela'],
      ],
    },
    fontes: [
      ['Tipos de dados e localidade · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-query/data-types', 'pt-BR'],
      ['Práticas recomendadas no Power Query · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-query/best-practices', 'pt-BR'],
    ],
  },
  'aula-1021': {
    contexto: [
      'Uma transformação pode alterar valores, adicionar colunas ou mudar a quantidade de linhas. Uma coluna condicional altera a classificação disponível para cada registro. Já a expansão de uma mesclagem pode desdobrar uma linha em várias quando a chave corresponde a mais de um registro na outra tabela.',
      'As ferramentas de perfil de dados ajudam a localizar valores válidos, erros e campos vazios. A cobertura do perfil também importa. Por padrão, o Power Query usa as primeiras 1.000 linhas e permite mudar a análise para todo o conjunto.',
    ],
    exemplo: {
      titulo: 'Uma mesclagem que duplica o valor',
      texto: 'Uma venda fictícia de R$ 90 tem o código P17. A dimensão de produtos contém duas linhas para esse código, uma de cada versão do cadastro. Ao expandir as duas correspondências, a venda aparece duas vezes e a soma chega a R$ 180. Um cadastro com uma linha por código, conforme o critério do relatório, mantém o total em R$ 90.',
      leitura: 'P17 pode estar repetido por erro ou porque o cadastro mantém versões legítimas. A regra do relatório pode selecionar a versão vigente na data da venda. Uma checagem de contagens e valores antes e depois da expansão revela duplicações.',
      colunas: ['Etapa', 'Linhas de venda', 'Soma'],
      linhas: [
        ['Origem', '1', 'R$ 90'],
        ['Expansão com chave repetida', '2', 'R$ 180'],
        ['Expansão com chave única', '1', 'R$ 90'],
      ],
    },
    fontes: [
      ['Mesclar consultas · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-query/merge-queries-overview', 'pt-BR'],
      ['Perfil de dados · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-query/data-profiling-tools', 'pt-BR'],
    ],
  },
  'aula-1023': {
    contexto: [
      'O agrupamento muda a unidade de análise. Linhas que representam pedidos passam a representar resumos por loja, mês ou outra chave. Um filtro que depende do status individual do pedido deve agir antes de um agrupamento que deixa esse detalhe de fora.',
      'A ordem de etapas também ajuda a localizar erros. Tipar montantes antes de somar torna o cálculo interpretável. Manter contagens e totais intermediários facilita a identificação de qual transformação alterou os resultados.',
    ],
    exemplo: {
      titulo: 'Pedidos válidos antes do agrupamento',
      texto: 'Uma loja fictícia tem duas vendas válidas e um pedido cancelado. O fluxo separa o local e o número do pedido, aplica o filtro de status e depois agrupa os registros por loja. Seguindo essa sequência, o total da loja Centro chega a R$ 200. Somar antes de retirar o cancelado dá R$ 250.',
      leitura: 'Os três pedidos totalizam R$ 250. O filtro exclui Centro-02, de R$ 50. Depois do agrupamento, as duas linhas válidas viram uma linha da loja Centro com R$ 200.',
      colunas: ['Pedido', 'Status', 'Valor'],
      linhas: [
        ['Centro-01', 'Válido', 'R$ 120'],
        ['Centro-02', 'Cancelado', 'R$ 50'],
        ['Centro-03', 'Válido', 'R$ 80'],
      ],
    },
    fontes: [
      ['Agrupar e resumir linhas · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-query/group-by', 'pt-BR'],
      ['Práticas recomendadas no Power Query · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-query/best-practices', 'pt-BR'],
    ],
  },
  'aula-1026': {
    contexto: [
      'Anexar consultas é uma operação vertical. O Power Query alinha colunas pelos nomes, portanto Valor e Total, por exemplo, viram colunas distintas se os cabeçalhos não forem padronizados. Cada origem que não tiver uma dessas colunas contribui com nulos nela.',
      'Transformar meses em linhas cria uma coluna de período a partir dos cabeçalhos. Essa estrutura permite anexar novos períodos com a mesma forma de dados. A transformação inversa distribui valores de uma categoria em colunas e pode exigir uma regra de agregação quando várias linhas ocupam a mesma célula.',
    ],
    exemplo: {
      titulo: 'Uma meta por mês',
      texto: 'A planilha fictícia tem a linha Loja Norte, Jan = 100, Fev = 120 e Mar = 130. Com os meses em linhas, surge um campo único de data e um campo de meta. Assim, o realizado pode ser agregado por loja e mês antes de ser comparado com a meta, preservando a unidade de cada indicador.',
      leitura: 'Antes do unpivot, a origem tem uma linha: Norte | Jan 100 | Fev 120 | Mar 130. Depois, Jan, Fev e Mar passam a ocupar o campo Mês, e o campo Meta tem um valor por loja e mês.',
      colunas: ['Loja', 'Mês', 'Meta em unidades'],
      linhas: [
        ['Norte', 'Jan', '100'],
        ['Norte', 'Fev', '120'],
        ['Norte', 'Mar', '130'],
      ],
    },
    fontes: [
      ['Anexar consultas · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-query/append-queries', 'pt-BR'],
      ['Transformar colunas em linhas · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-query/unpivot-column', 'pt-BR'],
      ['Transformar valores em colunas · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-query/pivot-columns', 'pt-BR'],
    ],
  },
  'aula-1028': {
    contexto: [
      'O plano de contas identifica classes de receitas e despesas por códigos e níveis. Quando os lançamentos carregam o código da conta e as datas relevantes, a mesma base pode sustentar análises com critérios distintos, como resultado por competência e movimentos de caixa.',
      'Uma conta a receber pode ter mês da venda, mês do vencimento e mês do recebimento diferentes. Um relatório de resultado por competência observa a ocorrência econômica. Uma visão de caixa observa a entrada ou saída efetiva do dinheiro.',
    ],
    exemplo: {
      titulo: 'Uma venda com três datas',
      texto: 'Uma empresa fictícia presta um serviço de R$ 500 no fim de outubro, com vencimento em novembro e recebimento em dezembro. O plano de contas identifica a natureza do movimento. A data de competência leva a receita ao resultado de outubro e a liquidação entra no caixa de dezembro.',
      leitura: 'Um registro didático pode reunir a conta de receita SERV e três marcos no mesmo ano: serviço em 31/10, vencimento em 30/11 e liquidação em 15/12. Outubro alimenta o resultado. Dezembro alimenta o caixa. Novembro é o prazo previsto.',
      colunas: ['Marco', 'Mês', 'Uso no relatório'],
      linhas: [
        ['Serviço realizado', 'Outubro', 'Receita de R$ 500 por competência'],
        ['Vencimento', 'Novembro', 'Previsão de recebimento'],
        ['Liquidação', 'Dezembro', 'Entrada de R$ 500 no caixa'],
      ],
    },
    fontes: [
      ['Regime de competência · CPC 26 (R1)', 'https://www.cpc.org.br/Arquivos/Documentos/312_CPC_26_R1_rev%2023.pdf#page=12', 'pt-BR'],
      ['Demonstração dos fluxos de caixa · CPC 03 (R2)', 'https://www.cpc.org.br/CPC/Documentos-emitidos/Pronunciamentos/Pronunciamento?Id=34', 'pt-BR'],
    ],
  },
  'aula-1030': {
    contexto: [
      'Um fluxo reutilizável separa configurações variáveis das transformações. Um parâmetro pode fornecer um valor como o caminho de entrada. As etapas da consulta continuam responsáveis por selecionar arquivos, converter colunas e combinar as tabelas.',
      'Uma verificação de atualização observa o volume, os tipos e os totais esperados. Quando um novo arquivo altera a estrutura, uma divergência de colunas ou um aumento de nulos pode ser detectado antes de os dados chegarem ao relatório.',
    ],
    exemplo: {
      titulo: 'A atualização de novembro',
      texto: 'Um relatório fictício reunia 120 linhas de outubro. Em novembro, o novo arquivo tem 80 linhas, mas chega com o cabeçalho Qtde no lugar de Quantidade. A preparação padroniza esse nome antes de anexar os arquivos. O acumulado esperado passa a 200 linhas, com a coluna de quantidade preenchida nas duas origens.',
      leitura: 'Se o append acontecer antes da renomeação, Qtde e Quantidade viram campos separados. As 80 linhas de novembro ficam sem valor no campo Quantidade. Padronizar Qtde antes do append evita essa lacuna.',
      colunas: ['Origem', 'Linhas', 'Cabeçalho recebido', 'Após padronização'],
      linhas: [
        ['Outubro', '120', 'Quantidade', 'Quantidade'],
        ['Novembro', '80', 'Qtde', 'Quantidade'],
        ['Acumulado', '200', 'Dois nomes nas origens', 'Quantidade'],
      ],
    },
    fontes: [
      ['Parâmetros de consulta · Microsoft Learn', 'https://learn.microsoft.com/en-us/power-query/power-query-query-parameters', 'en'],
      ['Atualização dos dados no Power BI · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-bi/connect-data/refresh-data', 'pt-BR'],
    ],
  },
  'aula-1104': {
    contexto: [
      'O Git distingue os arquivos em edição, a área de preparação e o histórico. Quando a área de preparação recebe uma alteração, ela registra aquela versão do conteúdo. Edições posteriores só entram no mesmo commit se também forem preparadas.',
      'Uma branch permite desenvolver uma mudança enquanto outro trabalho permanece separado. Quando uma alteração já partilhada precisa ser desfeita, um revert pode criar um novo commit que registra a correção e mantém o histórico anterior disponível.',
    ],
    exemplo: {
      titulo: 'Duas correções na definição de um relatório',
      texto: 'Em um projeto fictício, a regra de faturamento está em um arquivo de texto e o rótulo do gráfico está em outro. A primeira mudança é preparada com git add. A segunda continua em edição. Quando o commit é criado, só a versão preparada da regra passa para o histórico.',
      leitura: 'git status mostra a diferença entre mudanças preparadas e mudanças em edição. git add atualiza o que foi preparado. git commit registra esse conteúdo no histórico.',
      colunas: ['Mudança', 'Área de preparação', 'Próximo commit'],
      linhas: [
        ['Definição de faturamento', 'Preparada', 'Incluída'],
        ['Rótulo do gráfico', 'Ainda em edição', 'Permanece fora'],
      ],
    },
    fontes: [
      ['Tutorial oficial do Git · Git', 'https://git-scm.com/docs/gittutorial', 'en'],
      ['Como funciona git revert · Git', 'https://git-scm.com/docs/git-revert', 'en'],
    ],
  },
  'aula-1106': {
    contexto: [
      'Um projeto de portfólio pode começar pela pergunta de negócio, passar pelo gráfico que contém a evidência e terminar com uma conclusão e seus limites. A incorporação de um relatório em outra página depende das permissões de acesso ao conteúdo incorporado.',
      'A cor orienta a leitura quando tem um significado consistente. Uma série em destaque pode ser identificada também com um rótulo, e estados como aumento ou queda podem aparecer por escrito. Essa redundância torna a mensagem compreensível para quem percebe as cores de forma diferente.',
    ],
    exemplo: {
      titulo: 'Uma queda que aparece mesmo sem cor',
      texto: 'Num painel fictício de entregas, a página de portfólio destaca a taxa de pontualidade. O texto informa queda de seis pontos percentuais e as duas barras estão rotuladas com os valores. O visitante consegue interpretar a comparação mesmo se o gráfico incorporado estiver indisponível ou as cores parecerem iguais.',
      leitura: 'Com a mesma escala de zero a 100%, as barras permitem uma comparação direta. Rótulos com os valores e um padrão diferente na segunda barra tornam a queda de seis pontos percentuais legível mesmo em tons de cinza.',
      colunas: ['Período', 'Entregas no prazo', 'Rótulo no visual'],
      linhas: [
        ['Abril', '94%', '94% no prazo'],
        ['Maio', '88%', '88% no prazo · queda de 6 p.p.'],
      ],
    },
    fontes: [
      ['Incorporação de conteúdo no Google Sites · Google', 'https://support.google.com/sites/answer/90569?hl=pt-BR', 'pt-BR'],
      ['Uso acessível de cores · W3C', 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html', 'en'],
    ],
  },
  'aula-1109': {
    contexto: [
      'O perfil do GitHub serve como porta de entrada para os projetos. Repositórios fixados tornam os trabalhos escolhidos mais fáceis de encontrar, e o README do projeto ajuda a entender sua utilidade e o caminho para consultar ou reproduzir a análise.',
      'O valor de uma documentação de dados está nos critérios reproduzíveis. A descrição da granularidade, os filtros relevantes e as limitações explicam como o resultado foi obtido. Links para arquivos permitem acompanhar as etapas da análise.',
    ],
    exemplo: {
      titulo: 'O caminho de leitura de um projeto',
      texto: 'Um projeto fictício de ocupação de bicicletas fixa no perfil o repositório que contém os resultados. O README informa que a base sintética tem uma linha por retirada e explica como a indisponibilidade foi medida. Depois, encaminha para uma tabela de resultados e para a transformação que reuniu os registros.',
      leitura: 'Um README mínimo pode apresentar a pergunta do projeto, explicar de onde veio a base sintética, indicar a ordem para rodar a transformação e documentar limites, como estações e períodos fora do recorte.',
      colunas: ['Área', 'O que apresenta'],
      linhas: [
        ['README', 'Pergunta, origem dos dados, resultado e limitações'],
        ['dados/', 'Amostra sintética com uma linha por retirada'],
        ['analise/', 'Transformação e tabela dos resultados'],
      ],
    },
    fontes: [
      ['Fixar itens no perfil · GitHub Docs', 'https://docs.github.com/pt/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile', 'pt-BR'],
      ['Sobre o README do repositório · GitHub Docs', 'https://docs.github.com/pt/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes', 'pt-BR'],
    ],
  },
  'aula-1111': {
    contexto: [
      'Um painel inicial fica mais claro quando cada visual responde a uma pergunta. Um cartão pode mostrar a receita do recorte selecionado, uma série temporal pode revelar sua evolução e uma comparação com a meta ajuda a interpretar o resultado.',
      'O mapa de indicadores registra o significado de cada número. Dois visuais podem usar a mesma base de vendas e chegar a valores diferentes quando um soma valores de pedidos e o outro conta pedidos distintos. Uma definição explícita evita confundir esses resultados.',
    ],
    exemplo: {
      titulo: 'O que cada indicador resume',
      texto: 'Uma operação fictícia registra R$ 4.800 em 40 pedidos em um mês. A meta era de R$ 5.000. A receita, o ticket médio de R$ 120 e os 96% de atingimento da meta resumem aspectos diferentes do mesmo período.',
      leitura: 'Receita responde quanto entrou no mês. Ticket médio responde quanto entrou por pedido, usando os 40 pedidos como denominador. Atingimento compara a mesma receita com a meta de R$ 5.000.',
      colunas: ['Indicador', 'Cálculo', 'Resultado'],
      linhas: [
        ['Receita', 'Soma do valor dos pedidos', 'R$ 4.800'],
        ['Ticket médio', '4.800 ÷ 40', 'R$ 120'],
        ['Meta atingida', '4.800 ÷ 5.000', '96%'],
      ],
    },
    fontes: [
      ['Visuais de KPI · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-bi/visuals/power-bi-visualization-kpi', 'pt-BR'],
      ['Modelo em estrela no Power BI · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema', 'pt-BR'],
    ],
  },
  'aula-1113': {
    contexto: [
      'Uma tabela de vendas registra eventos, e uma dimensão calendário pode trazer todos os dias do intervalo, inclusive aqueles sem transações. Quando os visuais usam as datas da dimensão, períodos sem vendas podem aparecer no eixo, com uma medida que devolve zero caso esse seja o significado desejado.',
      'A granularidade determina como um total deve ser lido. Em uma base com uma linha por item de pedido, a soma dos valores dos itens representa o valor vendido. Uma contagem de pedidos precisa identificar pedidos distintos para evitar contar novamente um pedido com vários itens.',
    ],
    exemplo: {
      titulo: 'O dia que some do eixo',
      texto: 'Uma loja fictícia vendeu R$ 120 no dia 1 e R$ 80 no dia 3. A tabela fato tem esses registros e não tem linhas no dia 2. A dimensão calendário inclui o dia 2 e permite exibir zero para esse dia, se o relatório tiver sido configurado para mostrá-lo.',
      leitura: 'Se a coleta confirmou que o dia 2 teve zero vendas, a medida pode exibir R$ 0. Se os dados do dia ainda não chegaram, deixar o valor em branco ou marcar a coleta como incompleta comunica outra situação.',
      colunas: ['Dia no calendário', 'Vendas registradas', 'Valor exibido'],
      linhas: [
        ['Dia 1', '1 venda', 'R$ 120'],
        ['Dia 2', 'Sem registro', 'R$ 0'],
        ['Dia 3', '1 venda', 'R$ 80'],
      ],
    },
    fontes: [
      ['Diretrizes para tabelas de datas · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-bi/guidance/model-date-tables', 'pt-BR'],
      ['Dimensões, fatos e granularidade · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema', 'pt-BR'],
    ],
  },
  'aula-1116': {
    contexto: [
      'Num relacionamento de um para muitos, a dimensão mantém uma linha por chave, e a tabela fato pode repetir essa chave em muitos eventos. Um filtro pelo nome do produto na dimensão reduz os eventos incluídos no cálculo quando o relacionamento está ativo e permite a passagem do filtro.',
      'Em um modelo de importação, a coluna calculada é avaliada por linha e seus resultados são armazenados no modelo. Uma medida é avaliada quando usada e responde ao recorte atual. As duas técnicas podem coexistir, por exemplo, com uma coluna para classificar produtos e uma medida para calcular o total de vendas.',
    ],
    exemplo: {
      titulo: 'A mesma medida em dois recortes',
      texto: 'Uma empresa fictícia tem dois produtos na dimensão. O modelo relaciona os códigos de produto à tabela de vendas. Ao selecionar Caderno, o cartão com a medida de vendas soma apenas seus dois registros. Sem a seleção, o mesmo cartão inclui também a venda de Caneta.',
      leitura: 'Com Caderno selecionado, o cartão mostra R$ 50. No estado Todos os produtos, os mesmos cálculos também incluem a venda de Caneta e o cartão mostra R$ 60.',
      colunas: ['Filtro', 'Registros considerados', 'Medida de vendas'],
      linhas: [
        ['Caderno', 'R$ 30 e R$ 20', 'R$ 50'],
        ['Caneta', 'R$ 10', 'R$ 10'],
        ['Todos os produtos', 'R$ 30, R$ 20 e R$ 10', 'R$ 60'],
      ],
    },
    fontes: [
      ['Relações no modelo em estrela · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema', 'pt-BR'],
      ['Opções de cálculo no Power BI · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-calculations-options', 'pt-BR'],
    ],
  },
  'aula-1118': {
    contexto: [
      'SUM totaliza uma coluna numérica no contexto do visual. CALCULATE avalia uma expressão com filtros modificados. Um filtro passado para CALCULATE pode substituir um filtro da mesma coluna, salvo quando a expressão pede que ele seja mantido.',
      'Em um indicador de participação, o numerador pode manter o filtro da categoria selecionada, e o denominador pode remover apenas esse filtro. O mês e a região continuam aplicados nas duas partes da divisão, permitindo uma comparação dentro do mesmo recorte.',
    ],
    exemplo: {
      titulo: 'Participação do canal Online dentro de um mês',
      texto: 'No mês fictício de abril, Online vendeu R$ 200 e Loja vendeu R$ 300. A medida de receita no canal Online retorna R$ 200. Uma medida que remove apenas o filtro de canal retorna R$ 500 para o mesmo mês. A participação é 40%.',
      leitura: 'REMOVEFILTERS pode retirar só o filtro de canal na medida do denominador. Se o filtro de abril também fosse retirado, a medida poderia comparar as vendas de abril com o total de outros meses e responder a outra pergunta.',
      colunas: ['Contexto', 'Valor', 'Papel no indicador'],
      linhas: [
        ['Abril e canal Online', 'R$ 200', 'Numerador'],
        ['Abril e todos os canais', 'R$ 500', 'Denominador'],
        ['Abril e participação Online', '40%', '200 ÷ 500'],
      ],
    },
    fontes: [
      ['CALCULATE e contexto de filtro · Microsoft Learn', 'https://learn.microsoft.com/pt-br/dax/calculate-function-dax', 'pt-BR'],
      ['Medidas e colunas calculadas · Microsoft Learn', 'https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-calculations-options', 'pt-BR'],
    ],
  },
};
