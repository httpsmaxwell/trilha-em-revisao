# Plano do site Trilha em Revisão

Registro da proposta inicial. O formato atual é um [índice de assuntos por módulo e data](README.md).

**Proposta para discussão.** Trilha em Revisão é o nome de trabalho. Subtítulo proposto: Guia de estudos da Trilha de Análise de Dados do INDT. A primeira edição cobre o conteúdo estudado de 14/09 a 16/12/2026 segundo o relatório do Muse.

## Como encontrar conteúdo

| Tela | O que a pessoa consegue fazer |
| --- | --- |
| Início | Abrir a sequência de aulas ou encontrar um assunto logo na primeira tela. Mostrar os módulos com o intervalo de datas e os principais temas. |
| Aulas | Percorrer o curso por data, com agrupamento por módulo. Mostrar a modalidade e indicar quando a associação entre aula e tema é estimada. |
| Aula | Ler o resumo, estudar os conceitos, acompanhar um exemplo próprio e praticar. Abrir a aula anterior, a próxima ou um assunto relacionado. |
| Assuntos | Localizar termos como DAX, ETL e JOIN. Cada termo leva às aulas, com uma frase explicando o que muda de uma aula para outra quando o assunto reaparece. |

Exemplo de navegação: quem procurar **modelagem** encontra a preparação em Power Query, o modelo estrela no Power BI e a aplicação de chaves em JOINs no SQL. Os links levam ao trecho específico de cada aula.

## Modelo editorial

Cada aula tem identificador estável, data, módulo, modalidade, título, assuntos, referências e grau de confirmação. O texto começa com o que a pessoa vai conseguir fazer, passa pelos conceitos e termina com um exemplo ou exercício autoral e referências. A transição de 02/12 fica em uma entrada cronológica com duas seções. O índice é gerado a partir dos mesmos identificadores de assunto usados nas aulas.

Usar a Parte 2 do relatório para a sequência, a Parte 3 para correções e a Parte 5 para rastreabilidade. Quando a fonte sustenta o conceito mas deixa a data incerta, manter a incerteza junto à data. Materiais de apoio de um intervalo ficam vinculados ao módulo ou às aulas que a fonte sustenta. Descrições e atividades públicas serão autorais, com dados fictícios ou liberados para reutilização. Referências do Classroom podem ser identificadas pelo título, sem expor links privados, registros de entrega ou o relatório interno. A lista avaliativa de SQL fica como referência editorial e a prática pública usa questões próprias.

## Direção visual e imagens didáticas

Proposta derivada da skill `gemini-frontend-design`: um guia de estudos que abre diretamente na navegação. Fundo claro, texto azul-tinta e verde-petróleo como destaque de navegação. Considerar Instrument Sans para títulos e Source Sans 3 para leitura. Usar uma coluna central para explicações, com navegação lateral no computador e sumário recolhível no celular. Datas e assuntos devem funcionar como informação de leitura e links.

O plano de ImageGen usa ilustração didática com paleta coerente e um objetivo por imagem. Começar com três casos para testar se o visual ajuda a entender o conteúdo.

| Aula | Objetivo visual | Como executar |
| --- | --- | --- |
| 25/09 · Tipos de análise | Acompanhar uma cafeteria da observação de uma queda de vendas à escolha de uma ação. | Ilustração original em quatro quadros. Colocar em HTML as perguntas descritiva, diagnóstica, preditiva e prescritiva. |
| 19/10 · Power Query e ETL | Enxergar os dados entrando de fontes diferentes e saindo com o mesmo padrão. | ImageGen para ilustrar o fluxo. Mostrar antes e depois em tabelas HTML com um conjunto pequeno de dados fictícios. |
| 16/12 · Relacionamentos e JOINs | Entender por que um produto sem venda aparece em `LEFT JOIN` e por que chaves repetidas multiplicam linhas. | Ilustração contextual de catálogo e pedidos. Mostrar entradas e saídas exatas em HTML, verificadas com uma consulta de exemplo. |

Antes de aprovar um visual, conferir se ele explica o objetivo, permanece legível no celular e tem descrição ou legenda equivalente. Rótulos, fórmulas, resultados e diagramas de relacionamento com valores exatos ficam em texto ou elementos do site. Para as imagens geradas, propor WebP e dimensões adequadas ao layout.

## Implementação proposta para depois do planejamento

1. Revisar o [mapa de aulas e assuntos](mapa-de-aulas-e-assuntos.md) e fechar o recorte da primeira edição.
2. Escrever duas aulas-piloto, **25/09 (tipos de análise)** e **16/12 (JOINs)**. As duas testam leitura conceitual, leitura técnica, referências cruzadas e recursos visuais. Produzir a terceira imagem quando a aula de ETL entrar no lote seguinte.
3. Se o piloto se encaixar, usar um site estático em Astro com aulas em Markdown e metadados compartilhados pelo índice. Acrescentar as aulas por módulo e conferir links, fontes e navegação antes de publicar.
4. Preparar a publicação futura no Git e no Netlify. A revisão final deve conferir que o conteúdo público pode ser aberto sem conta, que exemplos e imagens correspondem ao texto e que navegação, contraste e tabelas funcionam no teclado, no celular e no computador.
