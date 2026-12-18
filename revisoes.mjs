// Cada revisão segue a ordem do mapa editorial e usa exemplos autorais.
export const revisoes = {
  'aula-0914': ['abertura-da-trilha', 'O trabalho com dados', 'Entenda o percurso da trilha e como os papéis em dados se complementam.', [
    ['Da pergunta à decisão', 'Uma análise começa com uma decisão a apoiar. A equipe formula perguntas, reúne dados, verifica se eles representam o problema e comunica o que observou. Ferramentas como Excel, Power BI e SQL entram em etapas diferentes desse percurso.'],
    ['Papéis em dados', 'Uma equipe pode dividir responsabilidades entre preparar fontes confiáveis, construir indicadores e explorar modelos de previsão. Os títulos das funções variam entre empresas. O portfólio mostra o problema, o método e o resultado que a pessoa conseguiu explicar.'],
  ], 'Para entender atrasos em entregas, a engenharia disponibiliza eventos confiáveis, o BI acompanha o prazo por região e uma frente de ciência de dados pode estimar o risco de atraso antes da entrega.'],
  'aula-0916': ['carreira-em-dados', 'Carreira em dados', 'Relacione competências técnicas e comportamentais aos papéis de uma equipe.', [
    ['Competências em conjunto', 'Consultar, limpar e visualizar dados são habilidades técnicas. Entrevistar uma área, explicar uma limitação e negociar uma definição de métrica são habilidades comportamentais igualmente presentes no trabalho.'],
    ['Autoconhecimento e percurso', 'O relatório menciona DISC como atividade de autoconhecimento. Uma conversa sobre preferências de comunicação pode orientar o desenvolvimento, enquanto projetos e resultados concretos ajudam a demonstrar competências.'],
  ], 'Uma pessoa que usa Excel com segurança e quer migrar para BI pode montar um painel pequeno e documentar como definiu os indicadores com a área de negócio. O projeto mostra domínio técnico e capacidade de explicar escolhas.'],
  'aula-0918': ['mercado-e-vagas', 'Mercado, vagas e certificações', 'Leia descrições de vaga e transforme requisitos em prioridades de estudo.', [
    ['O que a vaga pede', 'Compare as entregas descritas. BI costuma enfatizar indicadores e visualização. Analytics engineering costuma envolver transformação e modelagem para consumo analítico. Ciência de dados pode incluir experimentação e modelos preditivos.'],
    ['Lacunas e evidências', 'Agrupe requisitos recorrentes e registre onde você já tem evidência de domínio. O material cita DP-900, PL-300 e dbt como referências de aprendizagem ligadas a competências diferentes.'],
  ], 'Se três vagas de BI pedem SQL e Power BI, um projeto com consultas de origem, métricas documentadas e um painel publicado demonstra os dois requisitos com uma única entrega.'],
  'aula-0921': ['curriculo-linkedin-star', 'Currículo, LinkedIn e método STAR', 'Descreva experiências com contexto, participação e resultados verificáveis.', [
    ['Currículo orientado a resultados', 'Use palavras que correspondam à experiência real e à vaga. No LinkedIn, título e seção Sobre podem mostrar sua área de interesse, enquanto experiências e projetos sustentam as competências citadas.'],
    ['Situação, tarefa, ação e resultado', 'O método STAR organiza o relato. A situação dá contexto, a tarefa define sua responsabilidade, a ação descreve o que você fez e o resultado mostra a consequência que você conseguiu medir ou observar.'],
  ], 'Uma equipe reunia relatórios toda semana. Sua tarefa era consolidá-los. Você padronizou as colunas com Power Query e reduziu o tempo de preparação de 90 para 25 minutos nas semanas medidas.'],
  'aula-0923': ['pensamento-analitico-e-critico', 'Pensamento analítico e crítico', 'Decomponha problemas e avalie a qualidade das evidências antes de decidir.', [
    ['Decompor o problema', 'Separe a pergunta ampla em partes observáveis. Em uma queda de receita, identifique se a diferença aparece no volume, nos preços, nos descontos ou na composição das vendas.'],
    ['Testar a explicação', 'Cheque se o período é comparável, se a fonte cobre todos os canais e quais hipóteses competem entre si. Procurar apenas evidências favoráveis a uma explicação favorece o viés de confirmação.'],
  ], 'Ao investigar uma queda no aplicativo, compare os pedidos com os registros de pagamento. Se os pagamentos seguem estáveis mas os eventos do aplicativo caem, uma falha de coleta é uma hipótese plausível.'],
  'aula-0928': ['laboratorio-de-analises', 'Da métrica à conclusão', 'Organize uma análise em pergunta, recorte, medida e conclusão.', [
    ['Escolher uma medida', 'Defina o resultado que representa a pergunta e a base sobre a qual será calculado. Uma taxa precisa de numerador e denominador coerentes, além de um período e um recorte explícitos.'],
    ['Comunicar com contexto', 'Apresente o achado, a evidência que o sustenta e um limite da interpretação. Compare taxas junto com os volumes para mostrar o peso das diferenças.'],
  ], 'Uma loja teve 5 devoluções em 50 pedidos e outra teve 10 em 200. A primeira teve maior taxa, 10% contra 5%, enquanto a segunda teve mais devoluções em números absolutos. A escolha depende da pergunta.'],
  'aula-0930': ['indicadores-e-metas', 'Indicadores e metas da cafeteria', 'Compare o desempenho de unidades e produtos com metas definidas no mesmo recorte.', [
    ['Medir desempenho', 'Acompanhe o realizado e a meta para a mesma unidade, período e métrica. O percentual de atingimento é realizado dividido pela meta. Uma meta vazia ou zero exige tratamento explícito.'],
    ['Desagregar com cuidado', 'Separe o desempenho por unidade, produto ou vendedor para investigar o resultado. Para consolidar o atingimento, use o total realizado dividido pela meta total, quando as metas forem comparáveis e aditivas.'],
  ], 'Uma unidade fez R$ 9.000 de R$ 10.000 e outra R$ 2.000 de R$ 2.000. O total atingiu 91,7% da meta (11.000 ÷ 12.000), com a diferença concentrada na primeira unidade.'],
  'aula-1002': ['primeiros-passos-no-excel', 'Primeiros passos no Excel', 'Padronize entradas e reúna valores de abas antes de criar indicadores.', [
    ['Preenchimento Relâmpago', 'O Excel pode inferir um padrão de texto a partir de exemplos, como separar um código de um nome. Confira resultados ambíguos e refaça a transformação se os dados de origem mudarem.'],
    ['Referências 3D e tabelas', 'Uma referência 3D agrega a mesma célula em várias abas consecutivas. Já referências estruturadas nomeiam colunas de uma tabela e ajudam a acompanhar a origem dos cálculos.'],
  ], 'Se as abas Janeiro, Fevereiro e Março têm o total em B2, =SOMA(Janeiro:Março!B2) soma essa posição no intervalo de abas. Confira a ordem das planilhas e se B2 tem o mesmo significado em todas.'],
  'aula-1005': ['tabelas-dinamicas', 'Tabelas dinâmicas no Excel', 'Resuma uma base com agrupamentos, filtros e segmentações.', [
    ['Montar o resumo', 'Arraste categorias para linhas ou colunas e medidas para valores. Confira se a agregação é soma, contagem ou média. Valores armazenados como texto podem levar à escolha automática de contagem.'],
    ['Filtrar e agrupar', 'Agrupar datas por mês ajuda a revelar tendências. Uma segmentação mostra o recorte aplicado e permite trocar a visão sem alterar a base. Atualize a tabela dinâmica após mudanças na fonte.'],
  ], 'Para comparar as vendas de bebidas por mês, use mês nas linhas, categoria no filtro e soma do valor em Valores. Ao escolher Bebidas, confira o total contra a base no mesmo período.'],
  'aula-1007': ['formulas-e-funcoes', 'Fórmulas e funções no Excel', 'Entenda como referências e critérios afetam o resultado de uma fórmula.', [
    ['Referências ao copiar', 'Uma referência relativa acompanha a posição da fórmula. O símbolo $ fixa linha ou coluna. Use essa distinção quando um parâmetro é compartilhado por várias linhas.'],
    ['Funções com condição', 'Somas condicionais são úteis para totais de um recorte. Verifique se os intervalos têm o mesmo tamanho e se datas e números foram importados com os tipos esperados.'],
  ], 'Na coluna C, =B2*$F$1 multiplica cada valor da coluna B pela taxa fixa em F1. Ao copiar para a linha seguinte, B2 vira B3 e a taxa continua em F1.'],
  'aula-1009': ['preparar-base-no-excel', 'Preparação da base no Excel', 'Confira granularidade, tipos e totais antes de montar um painel.', [
    ['Uma linha, um significado', 'Defina se cada linha representa um pedido ou um item do pedido. Uma base por item pode repetir o número do pedido e ainda assim estar correta.'],
    ['Da base ao indicador', 'Padronize datas e categorias, verifique totais e escolha uma agregação apropriada à pergunta. A preparação reduz inconsistências entre os indicadores do painel.'],
  ], 'Um pedido aparece em três itens. Somar os valores dos itens dá a receita do pedido. Contar as três linhas dá quantidade de itens registrados, enquanto contar identificadores distintos dá um pedido.'],
  'aula-1014': ['dashboard-de-vendas-excel', 'Dashboard de vendas no Excel', 'Monte uma leitura de vendas que comece pela pergunta de negócio.', [
    ['KPIs e gráficos', 'Escolha indicadores como receita, pedidos e ticket médio. Um gráfico de linhas destaca mudanças ao longo do tempo e barras dão uma comparação direta entre categorias.'],
    ['Organizar a leitura', 'Mostre informações essenciais primeiro, aproxime filtros de seus resultados e mantenha períodos, unidades e comparações visíveis.'],
  ], 'Se a receita mensal caiu, o painel mostra a variação no topo, a tendência ao longo dos meses e barras por categoria para identificar onde a diferença se concentrou.'],
  'aula-1016': ['dashboard-de-logistica-excel', 'Dashboard de logística no Excel', 'Relacione fretes, veículos e manutenção a perguntas sobre a operação.', [
    ['Bases em níveis diferentes', 'Cadastro, fretes e manutenção registram eventos diferentes. O cadastro pode ter uma linha por veículo, enquanto fretes registram viagens e manutenção registra intervenções.'],
    ['Indicadores com unidade', 'Defina se você compara custo total, custo por viagem ou custo por quilômetro. Inclua o período e a cobertura dos dados na leitura do painel.'],
  ], 'Dois veículos gastaram R$ 600. Um percorreu 300 km e outro, 500 km. O custo total está empatado, mas o primeiro custa R$ 2,00 por km e o segundo R$ 1,20 por km.'],
  'aula-1019': ['etl-no-power-query', 'Obter dados e fazer ETL no Power Query', 'Acompanhe os dados da importação à tabela pronta para análise.', [
    ['Extrair, transformar e carregar', 'Extrair traz registros das fontes. Transformar corrige tipos, nomes e formatos e aplica regras de qualidade. Carregar disponibiliza o resultado para uma tabela ou modelo.'],
    ['Etapas reaplicáveis', 'No editor, etapas aplicadas mostram a sequência de transformações. Uma atualização reaplica essas etapas aos dados disponíveis. Mudanças na estrutura da origem podem exigir revisão.'],
  ], 'Duas filiais usam arquivos com datas em texto e cabeçalhos diferentes. As consultas renomeiam as colunas e convertem as datas com a localidade adequada antes de carregar uma tabela com o mesmo padrão.', 'etl'],
  'aula-1021': ['transformacoes-no-power-query', 'Transformações no Power Query', 'Trate nulos e erros, derive colunas e combine informações de tabelas.', [
    ['Limpeza com regra de negócio', 'Um nulo pode significar ausência de coleta. Um zero pode representar um valor medido. Decida o que fazer com cada caso antes de preencher ou remover linhas. Revise erros de conversão, que podem apontar para tipos inconsistentes.'],
    ['Mesclar e expandir', 'Uma mesclagem usa uma chave para associar registros de consultas. Confira os tipos das chaves e a multiplicidade antes de expandir colunas da tabela associada.'],
  ], 'Associe pedidos a um cadastro de lojas pelo código. Se o cadastro contém duas linhas com o mesmo código, a expansão pode duplicar um pedido. O controle de contagem antes e depois revela o problema.'],
  'aula-1023': ['fluxo-de-transformacao', 'Fluxo de transformação de dados', 'Encadeie etapas de limpeza e use verificações para detectar perdas.', [
    ['Uma sequência coerente', 'Identifique cabeçalhos e tipos, padronize textos, mantenha o recorte necessário e só então agrupe. Uma conversão aplicada antes da limpeza pode falhar em valores que ainda trazem símbolos ou espaços.'],
    ['Conferência por etapa', 'Compare a quantidade de linhas e os totais relevantes em marcos do fluxo. Um agrupamento muda o número de linhas de forma esperada. Um filtro exige que você saiba quais registros foram removidos.'],
  ], 'Em um relatório com cabeçalho repetido no meio do arquivo, remova a linha extra antes de converter Valor em número. Agrupe por região e confira se a soma das regiões bate com o total limpo.'],
  'aula-1026': ['append-pivot-e-unpivot', 'Append, pivot e unpivot', 'Empilhe dados de mesma estrutura e reorganize colunas para facilitar a análise.', [
    ['Anexar e reorganizar', 'Append empilha linhas e associa colunas pelo nome. Pivot transforma valores de uma categoria em colunas e pode exigir agregação. Unpivot transforma colunas em pares de atributo e valor.'],
    ['Fatos, dimensões e metas', 'Uma tabela de vendas pode ter uma linha por item, enquanto a meta pode existir por mês e loja. Compare os dados no nível comum e preserve as dimensões usadas para filtrar ambos.'],
  ], 'Uma tabela com Produto, Janeiro e Fevereiro vira Produto, Mês e Valor após unpivot. Café com valores 20 e 25 passa a ocupar duas linhas. Assim, um novo mês pode entrar como mais uma linha na tabela de análise.', 'pivot'],
  'aula-1028': ['modelo-financeiro-no-power-query', 'Preparação do modelo financeiro', 'Associe pagamentos e recebimentos ao plano de contas e preserve o significado de cada data.', [
    ['Plano de contas', 'O cadastro dá nome e classificação a cada código. Relacionar lançamentos a esse cadastro permite dividir valores por categoria sem depender de rótulos escritos à mão nos arquivos.'],
    ['Competência e caixa', 'Um lançamento pode ter data de competência, vencimento e liquidação. Para ler fluxo de caixa, a liquidação é determinante. Uma visão de resultado exige a regra de competência adotada.'],
  ], 'Uma despesa de R$ 800 reconhecida em março e paga em abril entra em março na visão por competência e em abril na visão de caixa, conforme a regra definida no modelo.'],
  'aula-1030': ['fechamento-de-power-query', 'Revisão do fluxo em Power Query', 'Reúna importação, transformação e conferência em um fluxo reutilizável.', [
    ['Reaplicar e verificar', 'Se a fonte recebe arquivos periódicos, mantenha consistentes cabeçalhos, tipos e critérios de inclusão. Teste uma nova carga e compare contagem, totais e registros com erro.'],
    ['Documentar a transformação', 'Nomes de etapas e consultas devem mostrar a intenção do tratamento. Registre regras que alteram a base, como excluir linhas repetidas apenas quando todos os campos relevantes coincidirem.'],
  ], 'Ao receber o arquivo de novembro, a consulta consolida os meses. Uma conferência mostra que o total aumentou exatamente pelo valor do novo arquivo e que nenhuma coluna esperada desapareceu.'],
  'aula-1104': ['git-e-versionamento', 'Git e versionamento', 'Entenda o caminho de uma alteração local até o repositório compartilhado.', [
    ['Área de trabalho e commits', 'Git registra versões do projeto. git status mostra alterações, git add prepara o conteúdo e git commit registra a versão preparada. git log ajuda a localizar decisões no histórico.'],
    ['Ramificações e colaboração', 'Uma branch permite desenvolver uma mudança em paralelo. Ao integrar branches, um conflito pode exigir revisão das linhas alteradas. GitHub hospeda repositórios e facilita revisão e colaboração.'],
  ], 'Em uma branch para revisar um painel, você corrige a definição de ticket médio, confere o diff e registra a alteração em um commit. Ao compartilhar a branch, outra pessoa consegue revisar exatamente o que mudou.'],
  'aula-1106': ['portfolio-e-cor', 'Portfólio e cor na visualização', 'Apresente projetos com contexto e use a cor para orientar a leitura.', [
    ['Uma página por projeto', 'Em um portfólio como Google Sites, explique o problema, a fonte, a abordagem e o resultado. Ao incorporar um painel, confira quais dados e permissões fazem parte da versão pública.'],
    ['Cor com significado', 'Use cor para agrupar, destacar ou indicar uma escala. Rótulos, contraste e forma devem ajudar a interpretar a visualização quando as cores parecem semelhantes.'],
  ], 'Em um gráfico de receita por loja, todas as barras são neutras e uma barra em verde marca a unidade que bateu a meta. O valor e o rótulo “Meta atingida” preservam esse significado sem depender da cor.'],
  'aula-1109': ['github-como-portfolio', 'GitHub como portfólio', 'Organize repositórios para que alguém consiga entender e reproduzir seu trabalho.', [
    ['O README como porta de entrada', 'Inclua objetivo, fonte, etapas de uso e resultado. Um exemplo de saída ou uma captura com contexto permite avaliar o projeto antes de executá-lo.'],
    ['Arquivos e histórico', 'Dê nomes claros às pastas, mantenha dependências documentadas e registre mudanças com mensagens que expliquem seu propósito. Selecione no perfil os projetos mais alinhados ao trabalho que você busca.'],
  ], 'Um repositório de vendas tem um README que descreve os dados fictícios, uma pasta de consultas e uma imagem do painel. A pessoa leitora consegue localizar o SQL que produz cada indicador mostrado.'],
  'aula-1111': ['primeiro-dashboard-power-bi', 'Primeiro dashboard no Power BI', 'Ligue perguntas de negócio a transformações, métricas e visuais.', [
    ['Da pergunta ao indicador', 'Um mapa de indicadores descreve a pergunta, a métrica, a fonte e o recorte. O material de perguntas de negócio usado no módulo de pensamento analítico reaparece na pasta desta aula.'],
    ['Montar a primeira visão', 'Carregue e trate os dados no Power Query, confira o nível de detalhe e selecione visuais compatíveis com a métrica. Cartões resumem valores e gráficos revelam composição ou evolução.'],
  ], 'Em vendas fictícias, um cartão mostra receita total e uma linha mostra sua evolução mensal. Ao escolher uma loja, ambos devem responder ao mesmo recorte e os valores precisam bater com a fonte.'],
  'aula-1113': ['dashboard-de-vendas-power-bi', 'Dashboard de vendas no Power BI', 'Estruture vendas e calendário para comparar indicadores no tempo.', [
    ['Fato e calendário', 'A tabela de vendas guarda ocorrências e valores. A dimensão calendário reúne datas e atributos como mês e ano. Um relacionamento pela data permite que os filtros de calendário alcancem as vendas.'],
    ['Tratamento e visualização', 'Confira tipos e datas, especialmente se os registros incluem horário. O material reúne fato de vendas, calendário, planilha de indicadores e capa do relatório. Use as medidas do painel para responder às situações de negócio.'],
  ], 'Para comparar janeiro entre anos, use atributos separados de Ano e Mês da dimensão calendário. Filtrar só “janeiro” soma os janeiros disponíveis. Combinar os dois atributos define um período específico.'],
  'aula-1116': ['modelagem-e-medidas', 'Da modelagem às medidas', 'Revise como o modelo responde a filtros antes de adicionar medidas.', [
    ['Caminho do filtro', 'Uma dimensão de produto descreve categorias. A tabela de vendas registra operações e se liga à dimensão pelo identificador do produto. O relacionamento permite filtrar vendas pela categoria.'],
    ['Uma medida em vários recortes', 'Uma medida é avaliada dentro do contexto do visual. O mesmo total de vendas pode aparecer por mês, por categoria ou como total geral, conforme os filtros aplicados.'],
  ], 'Uma matriz mostra R$ 30 para Café e R$ 20 para Chá. A medida de receita é a mesma nas duas células. O modelo aplica o filtro de produto correspondente a cada linha.', 'estrela', 'O calendário registra a aula, e o Muse não localizou material específico da data. Esta revisão apresenta a transição provável entre modelagem e DAX, com apoio de aulas próximas.'],
  'aula-1118': ['introducao-ao-dax', 'Introdução ao DAX', 'Diferencie colunas calculadas e medidas e acompanhe alterações no contexto de filtro.', [
    ['Coluna calculada e medida', 'Uma coluna calculada produz um valor para cada linha, como um rótulo de categoria obtido com SWITCH. Uma medida, como soma do valor, é avaliada no contexto do visual.'],
    ['CALCULATE e filtros', 'CALCULATE avalia uma expressão com contexto de filtro modificado. Uma medida de vendas de bebidas pode aplicar esse filtro enquanto outros recortes, como ano, continuam ativos.'],
  ], 'Total Vendas = SUM(Vendas[Valor]) exibe R$ 50 no cartão geral. Em uma linha filtrada para Café, com duas vendas de R$ 12 e R$ 18, a mesma medida retorna R$ 30.'],
  'aula-1123': ['base-fiscal-de-faturamento', 'Base fiscal de faturamento', 'Entenda os campos de uma base de itens fiscais antes de calcular receita.', [
    ['Ler a granularidade', 'O material usa uma base fictícia no estilo SD2. Colunas de filial, documento, série, item, quantidade e total ajudam a reconhecer a operação e o nível de detalhe.'],
    ['Preservar identificadores', 'Códigos fiscais, de cliente e de produto podem conter zeros à esquerda. Trate-os como identificadores quando o conteúdo representa um código. Antes de agregar, confira os critérios que definem quais operações entram no faturamento.'],
  ], 'Um documento tem dois itens de R$ 30 e R$ 70. A soma dos itens dá R$ 100. A contagem de documentos precisa usar a chave do documento, respeitando combinações como filial e série quando forem relevantes.'],
  'aula-1125': ['contexto-de-filtro-no-dax', 'Contexto de filtro no DAX', 'Compare agregação, iteração e cálculo com filtros modificados.', [
    ['SUM e SUMX', 'SUM agrega uma coluna. SUMX percorre as linhas de uma tabela, avalia uma expressão em cada linha e soma os resultados. Cada linha pode ter preço e quantidade diferentes.'],
    ['Participação no total', 'CALCULATE com REMOVEFILTERS permite remover o filtro de uma coluna para comparar a parte com o total. Escolha a coluna para preservar recortes relevantes, como o período.'],
  ], 'Para duas vendas, 2 unidades a R$ 10 e 3 a R$ 15, SUMX(Vendas, Vendas[Quantidade] * Vendas[Preço]) retorna R$ 65. O cálculo multiplica cada linha antes de somar.'],
  'aula-1127': ['dashboard-de-faturamento', 'Dashboard de faturamento', 'Da base fiscal ao relatório, acompanhe tratamento, modelagem e medidas.', [
    ['Preparar e modelar', 'Padronize datas, preserve códigos e revise duplicidades nos itens fiscais. Relacione os fatos a dimensões como calendário e cliente para usar os mesmos filtros em diferentes páginas.'],
    ['Organizar indicadores e páginas', 'O ebook descreve medidas de faturamento, contagem de documentos, ticket médio, concentração de clientes e previsão. Uma visão executiva agrega o essencial e páginas operacionais dão detalhe.'],
  ], 'Com receita de R$ 300 em três documentos, o ticket médio por documento é R$ 100. Se o painel filtra uma filial, a receita e a quantidade de documentos precisam usar o mesmo filtro.'],
  'aula-1130': ['dre-no-power-bi', 'DRE no Power BI', 'Leia uma demonstração na matriz a partir de contas, níveis e totalizadores.', [
    ['Estrutura da matriz', 'A máscara da DRE organiza contas em níveis. Os saldos vêm da base contábil. Uma medida precisa distinguir contas analíticas de linhas de resultado que combinam valores de outras categorias.'],
    ['Contexto de cada linha', 'O material descreve a medida Realizado com funções como SELECTEDVALUE, ISINSCOPE, SWITCH, CALCULATE e REMOVEFILTERS. Em conjunto, elas podem escolher comportamentos conforme a linha e o nível da matriz.'],
  ], 'Uma matriz mostra R$ 500 em receitas e R$ 320 em custos. Com custos apresentados como magnitude positiva, a linha de resultado subtrai custos e mostra R$ 180. A convenção de sinais precisa ser explícita.'],
  'aula-1202': ['transicao-dre-e-sql', 'Fechamento da DRE e ambiente SQL', 'Revise o projeto contábil e entenda o papel de cada parte do ambiente de consultas.', [
    ['Fechamento do projeto DRE', 'A apresentação encerra o projeto com uma visão hierárquica de contas e resultados. A leitura começa nos totais e chega ao detalhe dos grupos usados para compô-los.'],
    ['Motor, cliente e base de prática', 'SQL Server hospeda o banco, SSMS permite conectar e administrar o ambiente, e ContosoRetailDW reúne dados de exemplo. Servidor, autenticação e banco selecionado são informações distintas.'],
  ], 'Uma conexão ao servidor pode estar funcionando enquanto o editor aponta para um banco diferente. Se a tabela esperada não aparece, confirme o banco ativo e o esquema antes de alterar a consulta.'],
  'aula-1204': ['fundamentos-e-select', 'Fundamentos relacionais e SELECT', 'Reconheça tabelas, linhas, colunas e chaves e leia uma consulta simples.', [
    ['Estrutura relacional', 'Uma tabela tem colunas com tipos e linhas que representam ocorrências. Uma chave identifica registros e pode aparecer em outra tabela para representar um relacionamento.'],
    ['Selecionar colunas', 'SELECT lista as colunas retornadas. FROM indica a tabela de origem. Projetar poucas colunas deixa o resultado mais fácil de interpretar e evita trazer dados sem relação com a pergunta.'],
  ], 'SELECT nome, categoria FROM Produtos retorna apenas nome e categoria de cada produto. O resultado mantém as linhas da tabela mesmo que vários produtos compartilhem a mesma categoria.'],
  'aula-1207': ['leitura-de-consultas-sql', 'Leitura de consultas SQL', 'Retome a relação entre tabela, colunas e conjunto retornado por uma consulta.', [
    ['Ler da origem ao resultado', 'Identifique a tabela em FROM e as colunas listadas em SELECT. O nome das colunas ajuda a entender o resultado, mas o nível de detalhe depende do que cada linha da origem representa.'],
    ['Reconhecer repetições', 'Selecionar uma coluna de categoria pode retornar o mesmo texto várias vezes. As ocorrências representam registros diferentes da origem, com a mesma categoria exibida no resultado.'],
  ], 'Uma tabela tem Café, Chá e Caneca. Os dois primeiros são Bebidas e o terceiro é Acessórios. Selecionar só categoria retorna “Bebidas”, “Bebidas” e “Acessórios”, sem ordem garantida.', null, 'O tema exato de 07/12 segue em aberto no relatório. Esta página retoma os fundamentos e SELECT como continuidade provável. A releitura atribui o tutorial de DBeaver à aula de 09/12.'],
  'aula-1209': ['dbeaver-e-comandos-sql', 'DBeaver e comandos de consulta', 'Identifique o banco ativo e leia resultados com aliases, ordenação e limite.', [
    ['Trabalhar na conexão correta', 'O cliente DBeaver envia SQL ao servidor e apresenta o resultado. Confira qual conexão e qual banco estão ativos antes de interpretar uma tabela ou mensagem do editor.'],
    ['TOP, DISTINCT e ORDER BY', 'No SQL Server, TOP limita a quantidade de linhas. ORDER BY define o critério do limite e AS dá rótulos ao resultado. DISTINCT elimina repetições da combinação de colunas selecionadas.'],
  ], 'SELECT TOP (3) nome AS produto, preco FROM Produtos ORDER BY preco DESC, id retorna os três produtos mais caros. O id desempata preços iguais quando a chave é única.'],
  'aula-1211': ['filtrando-dados-no-sql', 'Filtros em SQL', 'Selecione linhas com condições sobre valores, padrões e campos ausentes.', [
    ['Combinar critérios', 'WHERE filtra linhas. Use parênteses para explicitar como AND, OR e NOT se combinam. BETWEEN inclui os limites e IN compara com uma lista de valores.'],
    ['Texto, tempo e nulos', 'LIKE usa curingas como % para uma sequência de caracteres. IS NULL testa valores ausentes. Para datas com horário, um intervalo com início inclusivo e fim exclusivo cobre o período completo.'],
  ], 'WHERE data_venda >= \'20260101\' AND data_venda < \'20260201\' AND loja IN (1, 2) retorna vendas de janeiro das lojas 1 e 2, incluindo registros em qualquer horário de 31 de janeiro.'],
  'aula-1214': ['agregacoes-e-indicadores-sql', 'Agregações e indicadores em SQL', 'Resuma registros com GROUP BY e aplique filtros antes ou depois do agrupamento.', [
    ['Contar e somar no nível certo', 'COUNT(*) conta linhas, COUNT(coluna) ignora nulos e COUNT(DISTINCT coluna) conta valores distintos presentes. SUM, AVG, MIN e MAX resumem valores conforme o agrupamento.'],
    ['WHERE e HAVING', 'WHERE seleciona as linhas de entrada. GROUP BY forma grupos. HAVING seleciona os grupos conforme o resultado agregado. Para razões, verifique denominadores e tipos numéricos.'],
  ], 'Duas lojas têm totais de R$ 90 e R$ 110. GROUP BY loja com HAVING SUM(valor) >= 100 mantém só a segunda. Um WHERE valor >= 100 selecionaria transações individuais e responderia a outra pergunta.'],
};
