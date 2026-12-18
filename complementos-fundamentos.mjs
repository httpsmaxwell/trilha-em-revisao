export const fundamentos = {
  'aula-0914': {
    contexto: [
      'Um projeto de análise ganha forma quando a pergunta inclui quem vai tomar a decisão, qual recorte interessa e qual evidência mudaria a decisão. Na preparação, a unidade de análise define o que uma linha representa. Uma linha por atendimento e uma linha por pessoa, por exemplo, levam a contagens diferentes.',
      'Um portfólio pode documentar a fonte, as regras de tratamento, o resultado e as limitações da análise. Esse registro permite que outra pessoa refaça a análise e explica a escolha das ferramentas ao longo do projeto.',
    ],
    exemplo: {
      titulo: 'Da pergunta ao indicador em uma biblioteca',
      texto: 'Uma biblioteca quer saber quando reforçar o balcão. Um registro por atendimento guarda o horário de chegada e o tempo de espera. A análise compara faixas do mesmo dia da semana, por quatro semanas. Contar atendimentos mede demanda. Calcular a mediana do tempo de espera mede a experiência típica, mesmo quando há esperas excepcionalmente longas.',
      leitura: 'Das 11h às 12h, houve mais atendimentos e a espera mediana foi maior. O volume ajuda a dimensionar a equipe. A espera mediana descreve a experiência típica da fila.',
      colunas: ['Faixa', 'Atendimentos em 4 semanas', 'Espera mediana'],
      linhas: [
        ['10h–11h', '40', '4 min'],
        ['11h–12h', '82', '11 min'],
      ],
    },
    fontes: [
      ['Tomada de decisão orientada por dados · IBM', 'https://www.ibm.com/think/topics/data-driven-decision-making', 'en'],
      ['Atividades de analistas de BI · O*NET', 'https://www.onetonline.org/link/details/15-2051.01', 'en'],
    ],
  },
  'aula-0916': {
    contexto: [
      'A mesma pergunta pode exigir entregas de especialidades diferentes. Um fluxo automatizado traz eventos do sistema de origem, um modelo documentado padroniza as definições, e um relatório comunica a decisão. As fronteiras mudam de empresa para empresa. As entregas normalmente esclarecem a função melhor que o título do cargo.',
      'Competências técnicas aparecem em evidências como consultas reproduzíveis e validações da base. Competências de comunicação aparecem na definição do problema e no registro de decisões. Um projeto de portfólio pode tornar as duas visíveis ao registrar tanto o raciocínio quanto o produto final.',
    ],
    exemplo: {
      titulo: 'Três entregas em um projeto sobre entregas atrasadas',
      texto: 'Em uma operação fictícia, o trabalho só fica comparável quando todas as equipes usam a mesma definição de atraso. O fluxo preserva os horários originais. O modelo calcula o atraso com a regra acordada. O painel mostra onde a taxa mudou e quantos pedidos compõem cada recorte.',
      leitura: 'No mesmo projeto, ciência de dados poderia estimar a chance de um novo pedido atrasar. Esse é um uso preditivo. O painel de BI do exemplo descreve os atrasos já registrados.',
      colunas: ['Frente', 'Entrega verificável'],
      linhas: [
        ['Engenharia de dados', 'Fluxo que atualiza os eventos de entrega'],
        ['Engenharia analítica', 'Tabela testada com a regra de atraso'],
        ['Análise de BI', 'Painel com taxa de atraso por rota'],
      ],
    },
    fontes: [
      ['Atividades e competências de analistas de BI · O*NET', 'https://www.onetonline.org/link/details/15-2051.01', 'en'],
      ['O papel da engenharia analítica · dbt Labs', 'https://courses.getdbt.com/blog/what-is-analytics-engineering', 'en'],
    ],
  },
  'aula-0918': {
    contexto: [
      'Uma comparação de vagas fica mais precisa quando os anúncios são agrupados por nível e tipo de função. Uma competência recorrente em vagas equivalentes indica um padrão dentro da amostra. Requisitos essenciais e diferenciais têm pesos distintos, e a amostra deve incluir a data e o recorte dos anúncios.',
      'Uma credencial e um projeto de portfólio demonstram coisas diferentes. A ementa do PL-300 delimita as competências examinadas em Power BI. Um projeto documentado mostra como a pessoa tratou uma base, definiu medidas e explicou uma decisão em um contexto específico.',
    ],
    exemplo: {
      titulo: 'Comparação de competências em oito vagas fictícias',
      texto: 'Em oito anúncios simulados de BI júnior, SQL apareceu como requisito essencial em seis. Se a pessoa já consultou uma tabela em aula, mas ainda não tem um projeto com junções revisadas e explicadas, a lacuna está na evidência disponível. A frequência descreve apenas essa amostra.',
      leitura: 'DP-900 cobre fundamentos de dados no Azure. PL-300 avalia preparação, modelagem, visualização e gestão de dados no Power BI. A certificação de engenharia analítica da dbt cobre transformação e práticas de projeto em dbt. A vaga fictícia pede evidências específicas, como uma consulta com totais conferidos.',
      colunas: ['Competência', 'Vagas que exigem', 'Evidência possível'],
      linhas: [
        ['SQL', '6 de 8', 'Consulta documentada e conferência de totais'],
        ['Power BI', '5 de 8', 'Painel com medidas e regras descritas'],
        ['Git', '2 de 8', 'Histórico de mudanças do projeto'],
      ],
    },
    fontes: [
      ['Exame PL-300 · Microsoft Learn', 'https://learn.microsoft.com/en-us/credentials/certifications/exams/PL-300', 'en'],
      ['Atividades e competências de analistas de BI · O*NET', 'https://www.onetonline.org/link/details/15-2051.01', 'en'],
    ],
  },
  'aula-0921': {
    contexto: [
      'Um relato profissional fica mais claro quando nomeia o problema, a contribuição individual e como o resultado foi medido. Se a melhora for expressa em tempo, o período da comparação e a unidade precisam ser consistentes. Uma estimativa pode ser identificada como tal.',
      'O currículo registra entregas em poucas linhas. Uma entrevista oferece espaço para a sequência STAR e suas decisões. No LinkedIn, a seção de destaques pode apontar para um projeto demonstrável, como um relatório com dados sintéticos, método e limitações.',
    ],
    exemplo: {
      titulo: 'Um relato STAR para um relatório semanal',
      texto: 'Em um cenário fictício, uma equipe conciliava manualmente três planilhas todo fim de semana. A pessoa responsável padronizou os identificadores e automatizou a consolidação. Os tempos de duas rotinas comparáveis passaram de 90 para 30 minutos. As quatro partes do relato deixam claro o que era tarefa da equipe e qual foi a contribuição individual.',
      leitura: 'No currículo fictício, o mesmo relato pode caber em uma linha. «Padronizei os identificadores de três planilhas e automatizei a consolidação semanal, reduzindo de 90 para 30 minutos o tempo nas rotinas medidas.» Na entrevista, Situação, Tarefa, Ação e Resultado dão contexto a essa frase.',
      colunas: ['Etapa', 'Registro'],
      linhas: [
        ['Situação', 'Três planilhas eram conciliadas manualmente'],
        ['Tarefa', 'Entregar o resumo semanal de ocorrências'],
        ['Ação', 'Padronizar IDs e automatizar a consolidação'],
        ['Resultado', 'Tempo caiu de 90 para 30 min nas rotinas medidas'],
      ],
    },
    fontes: [
      ['Método STAR · National Careers Service', 'https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method/', 'en'],
      ['Seção de destaques do perfil · LinkedIn Help', 'https://www.linkedin.com/help/linkedin/answer/a1586666', 'en'],
    ],
  },
  'aula-0923': {
    contexto: [
      'Uma hipótese testável descreve um padrão observável. A hipótese de que os atrasos se concentram no período da tarde pode ser comparada por horário, rota e semana. O pensamento crítico verifica se o recorte, a coleta e as hipóteses concorrentes sustentam a conclusão.',
      'O viés de seleção aparece quando o grupo observado difere sistematicamente do público sobre o qual se quer concluir. Um levantamento por aplicativo alcança quem consegue e decide responder. Diferenças de cobertura, registro e calendário podem mudar o resultado antes mesmo de qualquer cálculo.',
    ],
    exemplo: {
      titulo: 'Satisfação entre os respondentes de uma pesquisa',
      texto: 'Um serviço fictício recebeu 40 respostas de 200 usuários atendidos. Trinta respostas foram positivas. O percentual observado é 75% entre respondentes, e a taxa de resposta é 20% dos atendidos. A satisfação dos 160 usuários sem resposta segue desconhecida. Os dois denominadores contam histórias diferentes.',
      leitura: 'Entre os 200 atendidos, há 30 respostas positivas registradas e 160 pessoas sem resposta. O cálculo 30 ÷ 40 descreve quem respondeu. Para estimar a satisfação de todos, seria preciso avaliar quem ficou de fora e como a pesquisa foi feita.',
      colunas: ['Métrica', 'Conta', 'Resultado'],
      linhas: [
        ['Satisfação dos respondentes', '30 ÷ 40', '75%'],
        ['Taxa de resposta', '40 ÷ 200', '20%'],
      ],
    },
    fontes: [
      ['Viés de seleção e interpretação dos dados · CDC', 'https://www.cdc.gov/field-epi-manual/php/chapters/analyze-interpret-data.html', 'en'],
    ],
  },
  'aula-0925': {
    contexto: [
      'Uma análise descritiva quantifica o resultado observado. A etapa diagnóstica compara segmentos ou períodos e procura evidências para explicações possíveis. Uma associação pode gerar uma hipótese testável. A avaliação de causa exige evidências adicionais e atenção a fatores que mudaram ao mesmo tempo.',
      'Uma previsão pode ser comparada a uma referência simples, como o valor da semana anterior, em um período que não participou do ajuste. Uma decisão prescritiva acrescenta objetivos e restrições, como custo, capacidade e prazo, para escolher entre ações possíveis.',
    ],
    exemplo: {
      titulo: 'Quatro perguntas sobre devolução de livros',
      texto: 'Uma rede fictícia de bibliotecas observou que 120 de 800 empréstimos venceram sem devolução. A mesma base pode apoiar quatro tipos de pergunta. A escolha entre lembretes e mudanças de atendimento depende do orçamento e da estimativa de efeito de cada ação.',
      leitura: 'Para comparar lembrete por mensagem e extensão do horário, o orçamento define quais ações são viáveis. Entre as opções viáveis, o custo por devolução adicional estimada ajuda na escolha. A previsão é uma etapa a calcular, e a curva da figura é esquemática.',
      colunas: ['Tipo', 'Pergunta'],
      linhas: [
        ['Descritiva', 'Qual foi a taxa de atraso? 15%'],
        ['Diagnóstica', 'O atraso se concentrou em filiais ou prazos específicos?'],
        ['Preditiva', 'Quantos atrasos são esperados no próximo mês?'],
        ['Prescritiva', 'Qual ação é viável dentro do orçamento?'],
      ],
    },
    fontes: [
      ['Os quatro tipos de análise de negócios · IBM', 'https://www.ibm.com/think/topics/business-analytics', 'en'],
      ['Objetivos e restrições em análise prescritiva · IBM', 'https://www.ibm.com/think/topics/prescriptive-analytics', 'en'],
    ],
  },
  'aula-0928': {
    contexto: [
      'Uma métrica comparável define numerador, denominador, população e período. Um total mede carga de trabalho. Uma taxa mede a frequência relativa dentro de um grupo. O resultado depende da consistência das regras usadas em todos os recortes.',
      'A apresentação pode combinar taxa e contagem para reduzir interpretações apressadas. A mesma taxa em grupos de tamanhos diferentes tem relevância operacional e estabilidade distintas. O registro do período e do tamanho dos grupos deixa essa diferença explícita.',
    ],
    exemplo: {
      titulo: 'Filas com volumes diferentes',
      texto: 'Em dois guichês fictícios, o primeiro teve mais atrasos em números absolutos. O segundo teve uma proporção maior de atendimentos atrasados. Para planejar a capacidade, os totais indicam quantos atendimentos foram afetados. Para comparar a frequência, a coluna de taxa mantém os volumes em perspectiva.',
      leitura: 'Para dimensionar a capacidade, A concentra mais atrasos registrados. Para comparar a frequência dentro de cada fila, B tem a maior taxa. Os dois guichês precisam usar o mesmo período e a mesma regra de atraso.',
      colunas: ['Guichê', 'Atrasos', 'Atendimentos', 'Taxa'],
      linhas: [
        ['A', '18', '300', '6%'],
        ['B', '9', '90', '10%'],
      ],
    },
    fontes: [
      ['Comparação de contagens e taxas · CDC', 'https://www.cdc.gov/field-epi-manual/php/chapters/describing-epi-data.html', 'en'],
      ['Títulos e contexto em visualizações · Government Analysis Function', 'https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/', 'en'],
    ],
  },
  'aula-0930': {
    contexto: [
      'Um indicador de meta reúne o valor realizado, o valor planejado e o período. O atingimento pode ser calculado como realizado dividido pela meta quando ela é positiva. A diferença em reais mostra quanto falta para a meta ou quanto o valor realizado a supera.',
      'Quando metas variam entre unidades, o atingimento total usa a soma do realizado dividida pela soma das metas. A média simples dos percentuais dá o mesmo peso a unidades com metas diferentes. Uma unidade sem meta pode aparecer com atingimento indisponível.',
    ],
    exemplo: {
      titulo: 'Meta agregada de duas lojas de material esportivo',
      texto: 'Em duas lojas fictícias, a primeira supera a meta em R$ 2.000 e a segunda fica R$ 4.000 abaixo. No total, R$ 28.000 de uma meta de R$ 30.000 equivalem a 93,3%. A média simples de 120% e 80% daria 100% porque atribui peso igual a metas diferentes.',
      leitura: 'Centro tem meta de R$ 10 mil e Leste tem meta de R$ 20 mil. Por isso, o peso de Leste no indicador da rede é o dobro. O percentual de 93,3% usa R$ 28 mil ÷ R$ 30 mil.',
      colunas: ['Loja', 'Meta', 'Realizado', 'Atingimento'],
      linhas: [
        ['Centro', 'R$ 10 mil', 'R$ 12 mil', '120%'],
        ['Leste', 'R$ 20 mil', 'R$ 16 mil', '80%'],
        ['Resultado da rede', 'R$ 30 mil', 'R$ 28 mil', '93,3%'],
      ],
    },
    fontes: [
      ['Indicadores, metas e tendências · Microsoft Learn', 'https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-kpi', 'en'],
    ],
  },
  'aula-1002': {
    contexto: [
      'O Preenchimento Relâmpago (Flash Fill) usa exemplos para reconhecer um padrão e gerar valores na planilha. A conferência importa quando há entradas com estruturas diferentes, como códigos sem separador ou com tamanho variável. As células preenchidas são resultados gravados, sem vínculo de fórmula com a origem.',
      'Uma referência 3D reúne a mesma célula ou faixa em várias abas consecutivas. A fórmula depende da posição das abas e da consistência de seus layouts. Uma tabela única com coluna de período é outra forma de consolidar registros quando cada mês tem o mesmo conjunto de campos.',
    ],
    exemplo: {
      titulo: 'Três abas com o total mensal na mesma célula',
      texto: 'Uma planilha fictícia guarda em B2 a quantidade mensal de agendamentos. No Excel em português, =SOMA(Jan:Mar!B2) soma os resultados das abas entre Jan e Mar e retorna 370. Se uma nova aba for movida para dentro desse intervalo, o cálculo passa a incluí-la.',
      leitura: 'Jan!B2 contém 120, Fev!B2 contém 140 e Mar!B2 contém 110. A referência 3D reúne essas três posições em 370. No Preenchimento Relâmpago, um exemplo diferente seria separar a sigla de um código como AM-042. O valor preenchido fica gravado na célula.',
      colunas: ['Aba', 'Valor de B2'],
      linhas: [
        ['Jan', '120'],
        ['Fev', '140'],
        ['Mar', '110'],
      ],
    },
    fontes: [
      ['Preenchimento Relâmpago no Excel · Microsoft Support', 'https://support.microsoft.com/en-us/excel/using-flash-fill-in-excel', 'en'],
      ['Referências 3D entre abas · Microsoft Support', 'https://support.microsoft.com/en-gb/excel/create-a-reference-to-the-same-cell-range-on-multiple-worksheets', 'en'],
    ],
  },
  'aula-1005': {
    contexto: [
      'Uma Tabela Dinâmica resume uma base escolhendo categorias, medidas e função de agregação. Somar unidades vendidas, contar registros e calcular um valor médio respondem a perguntas diferentes. O resultado é verificável com um subtotal manual de alguns registros da base.',
      'Agrupar datas por mês reduz o detalhe exibido. Uma segmentação mantém o filtro visível e altera o recorte da tabela. A atualização é importante quando a origem muda, principalmente se a tabela dinâmica foi construída sobre um intervalo fixo.',
    ],
    exemplo: {
      titulo: 'Contagem de pedidos e soma das unidades por categoria',
      texto: 'Uma Tabela Dinâmica de uma papelaria fictícia tem categoria nas linhas, ID de pedido em Contagem e Unidades em Soma. Cada linha da origem representa um pedido. Canetas lideram em quantidade de pedidos, enquanto cadernos lideram em unidades. O painel responde às duas perguntas mostrando medidas separadas.',
      leitura: 'Na configuração da tabela dinâmica, Categoria vai para Linhas. Em Valores, ID do pedido fica em Contagem e Unidades fica em Soma. Na origem, um pedido de três cadernos acrescenta um pedido à contagem e três unidades à soma.',
      colunas: ['Categoria', 'Pedidos', 'Unidades'],
      linhas: [
        ['Canetas', '12', '27'],
        ['Cadernos', '8', '36'],
      ],
    },
    fontes: [
      ['Análise e agrupamento com Tabelas Dinâmicas · Microsoft Support', 'https://support.microsoft.com/en-us/excel/use-pivottables-and-other-business-intelligence-tools-to-analyze-your-data', 'en'],
      ['Filtros e segmentações · Microsoft Support', 'https://support.microsoft.com/en-us/excel/get-started/filter-data-in-a-pivottable', 'en'],
    ],
  },
  'aula-1007': {
    contexto: [
      'Referências relativas acompanham o deslocamento de uma fórmula. Referências absolutas fixam a coluna e a linha com o cifrão. Referências mistas fixam um desses componentes, o que ajuda em matrizes que combinam parâmetros dos cabeçalhos de linhas e colunas.',
      'A aparência de número na tela e o tipo armazenado em uma célula podem ser diferentes. Um código com zeros à esquerda pode ser texto por definição. Já uma coluna de valores precisa ser numérica para que a ordenação e a agregação sejam coerentes.',
    ],
    exemplo: {
      titulo: 'Uma tarifa fixa aplicada a várias quantidades',
      texto: 'Em uma planilha fictícia, B1 contém R$ 2,50 por unidade. A fórmula =A4*$B$1 multiplica a quantidade da primeira linha pela tarifa fixa. Copiar a fórmula para a linha seguinte gera =A5*$B$1. A quantidade muda para a célula da nova linha, enquanto a tarifa continua em B1.',
      leitura: 'Na cópia para a linha seguinte, A4 vira A5 e continua apontando para a quantidade de cada linha. $B$1 preserva as duas coordenadas, coluna B e linha 1, onde está a tarifa.',
      colunas: ['Quantidade', 'Fórmula', 'Total'],
      linhas: [
        ['8', '=A4*$B$1', 'R$ 20,00'],
        ['12', '=A5*$B$1', 'R$ 30,00'],
      ],
    },
    fontes: [
      ['Referências relativas, absolutas e mistas · Microsoft Support', 'https://support.microsoft.com/en-us/excel/switch-between-relative-absolute-and-mixed-references', 'en'],
      ['Organização e formatação de dados na planilha · Microsoft Support', 'https://support.microsoft.com/en-us/excel/guidelines-for-organizing-and-formatting-data-on-a-worksheet', 'en'],
    ],
  },
  'aula-1009': {
    contexto: [
      'Uma base para painel pode ter uma linha por item de pedido, data real em uma coluna e valores em outras. A regra de cada indicador precisa respeitar essa granularidade. Somar receita líquida por item e contar pedidos distintos, por exemplo, são operações diferentes.',
      'A função SOMASES (SUMIFS) soma um intervalo quando todos os critérios informados são atendidos. Intervalos de critérios alinhados evitam comparar linhas diferentes. As regras de inclusão, como considerar apenas pedidos confirmados, precisam acompanhar os indicadores do painel.',
    ],
    exemplo: {
      titulo: 'Receita confirmada de um único canal',
      texto: 'Na tabela fictícia, o indicador soma apenas itens do canal Loja com status Confirmado. Os R$ 150 do item confirmado entram no total. O item cancelado e a venda pelo site ficam fora desse recorte, embora ambos estejam disponíveis para outros indicadores.',
      leitura: 'Com Canal em A2:A4, Status em B2:B4 e Valor em C2:C4, o cálculo é =SOMASES(C2:C4;A2:A4;"Loja";B2:B4;"Confirmado"). Os três intervalos abrangem as mesmas linhas, e só a venda de R$ 150 atende aos dois critérios.',
      colunas: ['Canal', 'Status', 'Valor'],
      linhas: [
        ['Loja', 'Confirmado', 'R$ 150'],
        ['Loja', 'Cancelado', 'R$ 90'],
        ['Site', 'Confirmado', 'R$ 220'],
      ],
    },
    fontes: [
      ['Função SOMASES (SUMIFS) · Microsoft Support', 'https://support.microsoft.com/en-gb/excel/functions/sumifs-function', 'en'],
      ['Organização e formatação de dados na planilha · Microsoft Support', 'https://support.microsoft.com/en-us/excel/guidelines-for-organizing-and-formatting-data-on-a-worksheet', 'en'],
    ],
  },
  'aula-1014': {
    contexto: [
      'Um gráfico de linhas ajuda a acompanhar evolução em períodos ordenados. Barras ajudam a comparar categorias no mesmo período. O título e a unidade podem informar a pergunta respondida, o recorte e a medida, enquanto uma tabela de apoio permite conferir o valor apontado.',
      'Receita é o produto de quantidade de pedidos e ticket médio quando ambos usam o mesmo recorte. Um painel que mostra as três medidas permite investigar se uma mudança veio do volume, do gasto por pedido ou dos dois. A comparação depende da mesma regra de cancelamento e do mesmo período de apuração.',
    ],
    exemplo: {
      titulo: 'Receita estável com composição diferente',
      texto: 'Em duas semanas fictícias, a receita permaneceu em R$ 9.000. Na segunda semana houve 20% mais pedidos, e o ticket caiu de R$ 90 para R$ 75. Um cartão de receita sozinho esconde esse movimento. A série de pedidos e a série de ticket esclarecem como o total se manteve.',
      leitura: 'Da primeira para a segunda semana, os pedidos cresceram 20% e o ticket caiu cerca de 16,7%. Duas semanas permitem comparar os pontos. Uma série mais longa ajudaria a avaliar se a mudança se sustenta.',
      colunas: ['Período', 'Receita', 'Pedidos', 'Ticket'],
      linhas: [
        ['Semana 1', 'R$ 9.000', '100', 'R$ 90'],
        ['Semana 2', 'R$ 9.000', '120', 'R$ 75'],
      ],
    },
    fontes: [
      ['Escolha de gráficos, títulos e rótulos · Government Analysis Function', 'https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/', 'en'],
      ['Indicadores e tendências · Microsoft Learn', 'https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-kpi', 'en'],
    ],
  },
  'aula-1016': {
    contexto: [
      'Os custos de transporte podem ser comparados por viagem ou por distância, conforme a decisão. No custo por quilômetro, a relação entre custo total e distância total pondera cada viagem pela distância. Custos de manutenção e operação precisam usar períodos e regras de inclusão explícitos.',
      'Viagens e manutenções são eventos diferentes, com várias ocorrências por veículo. Relacionar as duas listas linha a linha apenas pelo código do veículo pode multiplicar registros. Uma opção é resumir cada lista por veículo e período antes de comparar os totais.',
    ],
    exemplo: {
      titulo: 'Custo por quilômetro em duas rotas fictícias',
      texto: 'A rota longa tem maior custo absoluto e menor custo por quilômetro. No conjunto, R$ 1.200 ÷ 600 km resulta em R$ 2,00/km. A média simples dos dois custos unitários seria de aproximadamente R$ 2,13/km e daria o mesmo peso às duas rotas, apesar das distâncias diferentes.',
      leitura: 'O exemplo usa o custo total registrado em cada rota dividido pelos quilômetros rodados. Uma comparação operacional precisa declarar se combustível, pedágio e manutenção entram nesse custo. A rota longa tem maior custo total, mas dilui esse valor por mais quilômetros.',
      colunas: ['Rota', 'Distância', 'Custo', 'Custo por km'],
      linhas: [
        ['Curta', '200 km', 'R$ 500', 'R$ 2,50'],
        ['Longa', '400 km', 'R$ 700', 'R$ 1,75'],
        ['Total', '600 km', 'R$ 1.200', 'R$ 2,00'],
      ],
    },
    fontes: [
      ['Análise de várias tabelas no Excel · Microsoft Support', 'https://support.microsoft.com/en-us/excel/use-pivottables-and-other-business-intelligence-tools-to-analyze-your-data', 'en'],
      ['Contexto e unidades em gráficos · Government Analysis Function', 'https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/', 'en'],
    ],
  },
};
