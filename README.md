# Trilha em Revisão

Guia de revisão da Trilha de Análise de Dados do INDT. A capa reúne aulas por módulo, o índice por assunto e as etapas futuras. O catálogo registra as fontes do curso e o cronograma guarda o progresso no navegador.

## Rodar localmente

```sh
npm run build
npm run preview
```

A prévia usa `http://127.0.0.1:4173/` e serve os mesmos caminhos curtos das aulas, além da página 404. O build usa Node.js e gera em `dist/` os arquivos que podem ser hospedados como site estático.

A busca e os filtros podem ser compartilhados pelo endereço da página. Os termos são combinados e as aspas permitem procurar uma frase. O cronograma e a capa leem as marcações do mesmo armazenamento local.

## Atualizar o conteúdo

1. Para adicionar uma aula, inclua uma linha cronológica no [mapa editorial](mapa-de-aulas-e-assuntos.md), com ID único, data, modalidade, módulo, resumo e códigos de referência. Acrescente sua entrada em [aulas.mjs](aulas.mjs) com um slug único e estável. No mesmo mapa, vincule o ID aos assuntos correspondentes.
2. Registre as explicações e fontes externas em [orientacoes.mjs](orientacoes.mjs). Cada tópico deve ter uma explicação na posição correspondente, e cada aula deve ter pelo menos uma fonte pública HTTPS.
3. Para adicionar uma referência, inclua um código novo em [referencias.json](referencias.json) com título, tipo, módulo e os metadados públicos disponíveis. Use esse código no mapa ou em [revisao.mjs](revisao.mjs). O build verifica se o código citado existe. Os vínculos por tópico são opcionais e exigem evidência específica no material.
4. Em [revisao.mjs](revisao.mjs), atualize as ressalvas, a data de corte e o cronograma conforme a fonte. Preserve os IDs dos itens de revisão existentes para manter as marcações já salvas. Use o módulo **08** para a transição de 02/12, com um único registro na cronologia.
5. Rode `npm run build` e confira a prévia. O Netlify publica `dist/` a cada push na branch `main`.

Os complementos externos ficam em [fundamentos](complementos-fundamentos.mjs), [ferramentas](complementos-ferramentas.mjs) e [avançados](complementos-avancados.mjs), agrupados pelo ID da aula. Cada complemento tem explicações, um exemplo fictício, uma leitura do resultado e fontes públicas. Os diagramas em [diagramas-aulas.mjs](diagramas-aulas.mjs) usam os dados dos exemplos. As demais aulas exibem o JPEG cadastrado em [complementos-imagens.mjs](complementos-imagens.mjs), com legenda e texto alternativo. Os arquivos ficam em `public/imagens/aulas/`.

## Ilustrações geradas por IA

O acervo inclui 38 JPEGs produzidos com ImageGen. A direção visual e as cenas de cada aula estão em [Prompts das ilustrações](prompts-ilustracoes.md). A revisão registrada na [auditoria](auditoria-aulas/README.md) substituiu dez dessas figuras por diagramas no HTML.

### Acervo das revisões anteriores

- [Ramificação no Git](public/imagens/git-ramificacao.jpg). Vista de cima de uma mesa de papel marfim. Quadrados verdes representam commits em um fio escuro. Um segundo fio se separa, passa por dois commits e reencontra a linha principal. Luz natural suave, proporção 3:2, sem texto ou marcas.
- [Contraste visual](public/imagens/contraste-visual.jpg). Dois cartões marfim com quatro barras de papel em cada um. No primeiro, os tons de verde são semelhantes. No segundo, a última barra usa verde escuro e um recorte na ponta. Texturas naturais em paleta verde e marfim, proporção 3:2, sem texto ou números.
- [Agrupamento de registros](public/imagens/agrupar-registros.jpg). À esquerda, seis peças misturadas em uma bandeja, três verde-claras e três verde-escuras. À direita, as mesmas cores aparecem em duas colunas de três peças. Papel texturizado, luz lateral, proporção 3:2, sem texto ou números.

- [Tipos de análise](public/imagens/tipos-de-analise.jpg). Prompt: “An editorial photographic still life for a premium Brazilian data literacy study guide. Overhead cafe receipt, espresso, notebook with subtle pencil line traces and small sage green translucent chart-like acrylic blocks, deep forest green desk, warm light, analog texture, meticulously composed, realistic, no legible text no letters no labels no logos. Main detail to right, dark left. Wide 3:2.”
- [Relacionamentos e JOINs](public/imagens/relacionamentos-e-joins.jpg). Prompt: “Editorial photographic still life in same series for database relationships, overhead on pale sage green work surface. Two parallel narrow sets of ivory index cards with minimal nonverbal dot and line markings sitting side by side linked in a few places by fine vivid forest green threads, one isolated left card, visual metaphor for matching records. Slight shadows, magazine quality, no letters no words no numbers no logos. Wide landscape 3:2.”
- [ETL no Power Query](public/imagens/etl.jpg). Prompt: “Wide 3:2 editorial educational illustration, no words or numbers. A left-to-right physical metaphor for Power Query ETL: three stacks of different raw sheets enter from the left, pass through a translucent sorting and cleaning tray in the center, emerge as one tidy aligned green grid on the right. Overhead view, sage, forest green, ivory, soft studio light, matching a refined data literacy study guide. Clear three stages, no logos or text.”
- [Pivot e unpivot](public/imagens/pivot.jpg). Prompt: “Wide 3:2 editorial educational still life for reshaping data. Top-down view of a pale sage desk with two sets of small index cards. On left, colored cells form a compact wide horizontal grid. On right identical colored rows are reorganized into one longer tidy vertical stack preserving their colors. Strong visual distinction, green and ivory palette, tactile paper, no labels, letters, numbers or logos.”
- [Modelo estrela](public/imagens/estrela.jpg). Prompt: “Wide 3:2 editorial still life teaching dimensional model in Power BI. Overhead pale sage work surface, an ivory grid card at center (fact transactions), smaller distinct cards at top left top right and bottom right (calendar, product, customer) connected only to the center by three simple green threads. No labels, letters, numbers or logos. Organized star-shaped composition with comfortable margins, warm studio light.”
