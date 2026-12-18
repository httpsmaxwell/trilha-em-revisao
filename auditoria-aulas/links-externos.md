# Auditoria dos links externos

Verificação efetuada em 18/12/2026 sobre o complemento externo das 38 aulas publicadas.

## A16 · Resultado

**Concordo parcialmente.** A lista tem repetições e algumas fontes genéricas. A verificação confirmou 165 ocorrências no HTML público, distribuídas por 96 URLs textualmente distintas. Todas as aulas tinham pelo menos uma fonte externa. A busca seguiu redirecionamentos e consultou cada endereço por HTTPS com GET. O título da resposta ajudou a identificar a página de destino quando havia HTML disponível.

| Medida | Resultado |
| --- | ---: |
| Aulas públicas consultadas | 38 |
| Ocorrências de links nas aulas | 165 |
| URLs distintas exibidas | 96 |
| URLs com HTTP 200 | 94 |
| URLs com HTTP 404 ou 410 | 0 |
| URLs com HTTP 403 no teste automatizado | 2 |
| Destinos distintos após seguir redirecionamentos | 94 |

Os dois HTTP 403 vieram de INFORMS e TOTVS. Os materiais continuam localizáveis por busca, mas isso não confirma que os endereços abram para todos os visitantes. Esses links foram mantidos. [Currículo e perfil no LinkedIn · INFORMS](https://careercenter.informs.org/career-resources/analytics-career-readiness-5/using-the-informs-analytics-framework-to-strengthen-your-resume-and-linkedin-profile-43) · [Campos de movimentação de nota fiscal · TOTVS](https://centraldeatendimento.totvs.com/hc/pt-br/articles/360052730514-Cross-Segmentos-Backoffice-Protheus-SIGAFAT-Campos-de-movimenta%C3%A7%C3%A3o-financeira-estoque-na-NF)

A auditoria HTTP confirma a resposta dos destinos no momento da consulta. Ela não mede acesso em navegadores de todos os visitantes nem confere cada afirmação dos materiais. Foram revisados os nomes, os títulos recuperados e a relação dos casos sinalizados com os conteúdos das aulas. A verificação de mídia e responsividade pertence à auditoria visual do projeto.

## Variantes da mesma fonte

- **Equivalências dentro da mesma aula.** Em 18/09, as duas URLs do PL-300 redirecionam à mesma página do Microsoft Learn. Em 02/10, Flash Fill e Referência 3D têm uma cópia para inglês dos EUA e outra para inglês do Reino Unido. Vale exibir uma única URL em cada um desses três casos.
- **Traduções úteis.** Há 12 famílias PT-BR/EN exibidas juntas em pelo menos uma aula. Elas cobrem tipos de dados, mesclagem, agrupamento, append, unpivot, pivot, KPI, esquema em estrela, calendário, funções de filtro DAX, SELECT e JOINs. São 16 ocorrências de pares em páginas, pois esquema em estrela aparece em cinco delas. Sugestão de apresentação: um item por assunto e links de idioma claramente identificados.
- **Destinos coincidentes em aulas diferentes.** COUNT aparece com e sem parâmetro `view` e chega à mesma URL final. A página já deduplica as variantes de `view` dentro de cada aula. A repetição entre aulas serve de apoio a tópicos que se cruzam.
- **Materiais relacionados, com funções diferentes.** As versões resumida e detalhada do O*NET usam a mesma ocupação de analista de BI. O texto detalhado é uma escolha mais enxuta se só houver espaço para uma. O CPC 26 aparece como página institucional e PDF com seção de competência marcada. Os dois destinos têm finalidades diferentes e podem ganhar rótulos mais específicos. [O*NET detalhado](https://www.onetonline.org/link/details/15-2051.01) · [CPC 26](https://www.cpc.org.br/CPC/Documentos-emitidos/Pronunciamentos/Pronunciamento?Id=57)

## Relevância editorial

| Caso | Avaliação | Encaminhamento |
| --- | --- | --- |
| Laboratório de análises, 28/09 | O material de currículo e perfil do INFORMS é periférico. A aula estuda contagens, taxas e comunicação. | Priorizar as referências específicas de taxas e visualização já presentes no bloco. |
| Dashboard de vendas no Excel, 14/10 | O material de layout do Power BI trata de outra interface. A fonte do Government Analysis Function cobre o princípio de design com aplicação ao Excel. | Deixar a orientação genérica de visualização e a referência de tabelas dinâmicas em destaque. |
| Dashboard de logística no Excel, 16/10 | Layout e KPI do Power BI são apoios indiretos. O Excel e a comunicação de unidades estão cobertos por outras fontes da mesma aula. | Se a lista precisar ser reduzida, retirar as referências de interface do Power BI primeiro. |
| Modelo financeiro, 28/10 | O esquema em estrela dá contexto de modelagem. CPC 03 e CPC 26 sustentam mais diretamente o exemplo de competência e caixa. | Manter CPC em destaque e identificar esquema em estrela como apoio à modelagem. |
| GitHub como portfólio, 09/11 | O material do INFORMS trata de currículo e perfil no LinkedIn. Os outros documentos desta aula ensinam diretamente perfil, projetos e README do GitHub. | Priorizar os guias do GitHub para evitar dispersão. |
| Base fiscal, 23/11, e Faturamento, 27/11 | O artigo da TOTVS descreve campos da nota fiscal com relação direta à base usada. | Manter a referência e retestar caso o acesso falhe em navegação humana. |

Impacto principal é reduzir esforço de escolha e aumentar a pertinência dos primeiros links. O risco de trocar uma URL apenas por HTTP 403 é eliminar uma fonte válida para outros visitantes. Prioridade média para melhorar a exibição de equivalências e baixa para refinar os links periféricos. Nenhuma fonte foi substituída por falha confirmada nesta verificação.

## Inventário HTTP

As datas indicam quais aulas exibiam cada URL no build auditado. Um status marcado como 200 inclui a resposta após redirecionamentos.

| Endereço | HTTP | Aulas |
| --- | ---: | --- |
| [Títulos e contexto em visualizações · Government Analysis Function](https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/) | 200 | 28/09, 14/10, 16/10 |
| [Currículo e LinkedIn para análise de dados · INFORMS](https://careercenter.informs.org/career-resources/analytics-career-readiness-5/using-the-informs-analytics-framework-to-strengthen-your-resume-and-linkedin-profile-43) | 403 | 14/09, 16/09, 21/09, 28/09, 09/11 |
| [Campos de movimentação em notas fiscais no Protheus · TOTVS](https://centraldeatendimento.totvs.com/hc/pt-br/articles/360052730514-Cross-Segmentos-Backoffice-Protheus-SIGAFAT-Campos-de-movimenta%C3%A7%C3%A3o-financeira-estoque-na-NF) | 403 | 23/11, 27/11 |
| [O papel da engenharia analítica · dbt Labs](https://courses.getdbt.com/blog/what-is-analytics-engineering) | 200 | 16/09 |
| [Catálogo de dados abertos · Governo Federal](https://dados.gov.br/) | 200 | 13/11 |
| [Driver de SQL Server no DBeaver · documentação oficial](https://dbeaver.com/docs/dbeaver/Database-driver-Microsoft-SQL-Server/) | 200 | 09/12 |
| [Introdução ao dbt · dbt Developer Hub](https://docs.getdbt.com/docs/introduction) | 200 | 18/09 |
| [Perfil profissional no GitHub · GitHub Docs](https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume) | 200 | 09/11 |
| [Fixar itens no perfil · GitHub Docs](https://docs.github.com/pt/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile) | 200 | 09/11 |
| [Sobre o README do repositório · GitHub Docs](https://docs.github.com/pt/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) | 200 | 09/11 |
| [Pro Git · Documentação do Git](https://git-scm.com/book/en/v2) | 200 | 04/11 |
| [Como funciona git revert · Git](https://git-scm.com/docs/git-revert) | 200 | 04/11 |
| [Tutorial oficial do Git · Git](https://git-scm.com/docs/gittutorial) | 200 | 04/11 |
| [Competências de análise em Power BI (PL-300) · Microsoft Learn](https://learn.microsoft.com/en-us/certifications/exams/pl-300) | 200 | 18/09 |
| [Fundamentos de dados no Azure (DP-900) · Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/exams/dp-900/) | 200 | 18/09 |
| [Exame PL-300 · Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/exams/PL-300) | 200 | 18/09 |
| [CALCULATE e modificadores de filtro · Microsoft Learn](https://learn.microsoft.com/en-us/dax/calculate-function-dax) | 200 | 25/11 |
| [Funções de filtro em DAX · Microsoft Learn](https://learn.microsoft.com/en-us/dax/filter-functions-dax) | 200 | 18/11, 25/11, 30/11 |
| [Iteração com SUMX · Microsoft Learn](https://learn.microsoft.com/en-us/dax/sumx-function-dax) | 200 | 25/11 |
| [Compartilhar relatórios do Power BI · Microsoft Learn](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-how-to-collaborate-distribute-dashboards-reports) | 200 | 06/11, 27/11 |
| [Design de relatórios e visualizações · Microsoft Learn](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-tips-and-tricks-for-creating-reports) | 200 | 14/10, 16/10, 11/11 |
| [Tabelas de datas no Power BI · Microsoft Learn](https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables) | 200 | 13/11, 18/11 |
| [Modelo estrela no Power BI · Microsoft Learn](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema) | 200 | 26/10, 28/10, 11/11, 13/11, 16/11, 18/11, 23/11, 25/11, 27/11 |
| [Fundamentos de DAX · Microsoft Learn](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-quickstart-learn-dax-basics) | 200 | 16/11, 18/11, 25/11, 27/11, 30/11 |
| [Indicadores, metas e tendências · Microsoft Learn](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-kpi) | 200 | 30/09, 09/10, 14/10, 16/10, 11/11 |
| [Anexar consultas no Power Query · Microsoft Learn](https://learn.microsoft.com/en-us/power-query/append-queries) | 200 | 26/10 |
| [Etapas aplicadas no Power Query · Microsoft Learn](https://learn.microsoft.com/en-us/power-query/applied-steps) | 200 | 19/10, 23/10, 30/10 |
| [Tipos de dados no Power Query · Microsoft Learn](https://learn.microsoft.com/en-us/power-query/data-types) | 200 | 19/10, 21/10, 23/10 |
| [Agrupar linhas no Power Query · Microsoft Learn](https://learn.microsoft.com/en-us/power-query/group-by) | 200 | 21/10, 23/10 |
| [Mesclar consultas no Power Query · Microsoft Learn](https://learn.microsoft.com/en-us/power-query/merge-queries-overview) | 200 | 21/10 |
| [Pivot no Power Query · Microsoft Learn](https://learn.microsoft.com/en-us/power-query/pivot-columns) | 200 | 26/10 |
| [Parâmetros de consulta · Microsoft Learn](https://learn.microsoft.com/en-us/power-query/power-query-query-parameters) | 200 | 30/10 |
| [Visão geral do Power Query · Microsoft Learn](https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query) | 200 | 19/10, 30/10, 11/11, 13/11 |
| [Unpivot no Power Query · Microsoft Learn](https://learn.microsoft.com/en-us/power-query/unpivot-column) | 200 | 26/10 |
| [Backup e restauração de uma base de teste com SSMS · Microsoft Learn](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/quickstart-backup-restore-database?view=sql-server-ver17) | 200 | 02/12 |
| [Tipos de JOIN no SQL Server · Microsoft Learn](https://learn.microsoft.com/en-us/sql/relational-databases/performance/joins) | 200 | 16/12 |
| [Chaves primárias e estrangeiras no SQL Server · Microsoft Learn](https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints) | 200 | 04/12, 07/12, 16/12 |
| [COUNT, DISTINCT e valores nulos · Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/functions/count-transact-sql) | 200 | 16/12 |
| [Contagem de linhas e de valores distintos · Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/functions/count-transact-sql?view=sql-server-ver17) | 200 | 07/12, 14/12 |
| [NULL e resultado desconhecido · Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/null-and-unknown-transact-sql?view=sql-server-ver15) | 200 | 11/12 |
| [Condições e predicados em SQL · Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/queries/predicates) | 200 | 11/12 |
| [Condições de pesquisa e operadores · Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/queries/search-condition-transact-sql) | 200 | 11/12 |
| [SELECT e ordem lógica da consulta · Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/queries/select-transact-sql) | 200 | 04/12, 07/12, 09/12, 11/12, 14/12 |
| [Instalação do SSMS · Microsoft Learn](https://learn.microsoft.com/en-us/ssms/install/install) | 200 | 02/12 |
| [CALCULATE e contexto de filtro · Microsoft Learn](https://learn.microsoft.com/pt-br/dax/calculate-function-dax) | 200 | 18/11 |
| [Contextos e funções no DAX · Microsoft Learn](https://learn.microsoft.com/pt-br/dax/dax-overview) | 200 | 25/11 |
| [Funções de filtro e SELECTEDVALUE · Microsoft Learn](https://learn.microsoft.com/pt-br/dax/filter-functions-dax) | 200 | 30/11 |
| [Função ISINSCOPE e níveis da hierarquia · Microsoft Learn](https://learn.microsoft.com/pt-br/dax/isinscope-function-dax) | 200 | 30/11 |
| [Atualização dos dados no Power BI · Microsoft Learn](https://learn.microsoft.com/pt-br/power-bi/connect-data/refresh-data) | 200 | 30/10 |
| [Diretrizes para tabelas de datas · Microsoft Learn](https://learn.microsoft.com/pt-br/power-bi/guidance/model-date-tables) | 200 | 13/11 |
| [Modelo em estrela no Power BI · Microsoft Learn](https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema) | 200 | 11/11, 13/11, 16/11, 23/11, 27/11 |
| [Opções de cálculo no Power BI · Microsoft Learn](https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-calculations-options) | 200 | 16/11, 18/11 |
| [Visuais de KPI · Microsoft Learn](https://learn.microsoft.com/pt-br/power-bi/visuals/power-bi-visualization-kpi) | 200 | 11/11, 27/11 |
| [Anexar consultas · Microsoft Learn](https://learn.microsoft.com/pt-br/power-query/append-queries) | 200 | 26/10 |
| [Práticas recomendadas no Power Query · Microsoft Learn](https://learn.microsoft.com/pt-br/power-query/best-practices) | 200 | 19/10, 23/10 |
| [Perfil de dados · Microsoft Learn](https://learn.microsoft.com/pt-br/power-query/data-profiling-tools) | 200 | 21/10 |
| [Tipos de dados e localidade · Microsoft Learn](https://learn.microsoft.com/pt-br/power-query/data-types) | 200 | 19/10 |
| [Agrupar e resumir linhas · Microsoft Learn](https://learn.microsoft.com/pt-br/power-query/group-by) | 200 | 23/10 |
| [Mesclar consultas · Microsoft Learn](https://learn.microsoft.com/pt-br/power-query/merge-queries-overview) | 200 | 21/10 |
| [Transformar valores em colunas · Microsoft Learn](https://learn.microsoft.com/pt-br/power-query/pivot-columns) | 200 | 26/10 |
| [Transformar colunas em linhas · Microsoft Learn](https://learn.microsoft.com/pt-br/power-query/unpivot-column) | 200 | 26/10 |
| [Tipos de junção e condições de ligação · Microsoft Learn](https://learn.microsoft.com/pt-br/sql/relational-databases/performance/joins?view=sql-server-ver17) | 200 | 16/12 |
| [GROUP BY e filtragem de grupos · Microsoft Learn](https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-group-by-transact-sql?view=sql-server-ver17) | 200 | 14/12 |
| [SELECT e ordem lógica das cláusulas · Microsoft Learn](https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-transact-sql?view=sql-server-ver17) | 200 | 04/12 |
| [TOP e ORDER BY no SQL Server · Microsoft Learn](https://learn.microsoft.com/pt-br/sql/t-sql/queries/top-transact-sql?view=sql-server-ver17) | 200 | 09/12 |
| [Método STAR · National Careers Service](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method/) | 200 | 21/09 |
| [Incorporação de conteúdo no Google Sites · Google](https://support.google.com/sites/answer/90569?hl=pt-BR) | 200 | 06/11 |
| [Referências 3D entre abas · Microsoft Support](https://support.microsoft.com/en-gb/excel/create-a-reference-to-the-same-cell-range-on-multiple-worksheets) | 200 | 02/10 |
| [Função SOMASES (SUMIFS) · Microsoft Support](https://support.microsoft.com/en-gb/excel/functions/sumifs-function) | 200 | 09/10 |
| [Preenchimento Relâmpago no Excel · Microsoft Support](https://support.microsoft.com/en-gb/excel/using-flash-fill-in-excel) | 200 | 02/10 |
| [Funções e fórmulas no Excel · Microsoft Support](https://support.microsoft.com/en-gb/excel/using-functions-and-nested-functions-in-excel-formulas) | 200 | 07/10, 09/10 |
| [Atalhos de teclado no Excel · Microsoft Support](https://support.microsoft.com/en-us/accessibility/excel/keyboard-shortcuts-in-excel) | 200 | 02/10 |
| [Cálculos em tabelas dinâmicas · Microsoft Support](https://support.microsoft.com/en-us/excel/calculate-values-in-a-pivottable) | 200 | 05/10, 14/10 |
| [Referências 3D no Excel · Microsoft Support](https://support.microsoft.com/en-us/excel/create-a-reference-to-the-same-cell-range-on-multiple-worksheets) | 200 | 02/10 |
| [Filtros e segmentações · Microsoft Support](https://support.microsoft.com/en-us/excel/get-started/filter-data-in-a-pivottable) | 200 | 05/10 |
| [Organização e formatação de dados na planilha · Microsoft Support](https://support.microsoft.com/en-us/excel/guidelines-for-organizing-and-formatting-data-on-a-worksheet) | 200 | 07/10, 09/10 |
| [Referências relativas, absolutas e mistas · Microsoft Support](https://support.microsoft.com/en-us/excel/switch-between-relative-absolute-and-mixed-references) | 200 | 07/10 |
| [Análise e agrupamento com Tabelas Dinâmicas · Microsoft Support](https://support.microsoft.com/en-us/excel/use-pivottables-and-other-business-intelligence-tools-to-analyze-your-data) | 200 | 05/10, 16/10 |
| [Preenchimento Relâmpago no Excel · Microsoft Support](https://support.microsoft.com/en-us/excel/using-flash-fill-in-excel) | 200 | 02/10 |
| [Referências estruturadas em tabelas · Microsoft Support](https://support.microsoft.com/en-us/excel/using-structured-references-with-excel-tables) | 200 | 02/10, 07/10, 09/10 |
| [Viés de seleção e interpretação dos dados · CDC](https://www.cdc.gov/field-epi-manual/php/chapters/analyze-interpret-data.html) | 200 | 23/09 |
| [Comparação de contagens e taxas · CDC](https://www.cdc.gov/field-epi-manual/php/chapters/describing-epi-data.html) | 200 | 28/09 |
| [Regime de competência · CPC 26 (R1)](https://www.cpc.org.br/Arquivos/Documentos/312_CPC_26_R1_rev%2023.pdf#page=12) | 200 | 28/10 |
| [Demonstração dos fluxos de caixa · CPC 03 (R2)](https://www.cpc.org.br/CPC/Documentos-emitidos/Pronunciamentos/Pronunciamento?Id=34) | 200 | 28/10 |
| [Demonstrações contábeis e regime de competência · CPC 26](https://www.cpc.org.br/CPC/Documentos-emitidos/Pronunciamentos/Pronunciamento?Id=57) | 200 | 28/10, 30/11, 02/12 |
| [Método STAR · Departamento do Trabalho dos EUA](https://www.dol.gov/sites/dolgov/files/VETS/files/MS-JobFairNetworkingStrategies-PG-Fillable-2025-07.pdf#page=24) | 200 | 21/09 |
| [O modelo DISC · Wiley](https://www.everythingdisc.com/what-is-disc/) | 200 | 16/09 |
| [Tipos de análise de negócios · IBM](https://www.ibm.com/think/topics/business-analytics) | 200 | 14/09, 23/09, 25/09 |
| [Tomada de decisão orientada por dados · IBM](https://www.ibm.com/think/topics/data-driven-decision-making) | 200 | 14/09, 23/09, 25/09, 28/09, 30/09 |
| [Objetivos e restrições em análise prescritiva · IBM](https://www.ibm.com/think/topics/prescriptive-analytics) | 200 | 25/09 |
| [Tidy Data · Hadley Wickham](https://www.jstatsoft.org/article/view/v059i10/) | 200 | 26/10 |
| [Seção de destaques do perfil · LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a1586666) | 200 | 21/09 |
| [Atividades de analistas de BI · O*NET](https://www.onetonline.org/link/details/15-2051.01) | 200 | 14/09, 16/09, 18/09 |
| [Atividades de um analista de BI · O*NET](https://www.onetonline.org/link/summary/15-2051.01) | 200 | 14/09, 16/09, 18/09 |
| [Contraste em elementos gráficos · W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) | 200 | 06/11 |
| [Uso acessível de cores · W3C](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) | 200 | 06/11 |
