# Trilha em Revisão

Guia de revisão da Trilha de Análise de Dados do INDT. A capa reúne aulas por módulo, o índice por assunto e as etapas futuras. O catálogo registra as fontes do curso e o cronograma guarda o progresso no navegador.

## Rodar localmente

```sh
npm run build
npm run preview
```

A prévia usa `http://127.0.0.1:4173/`. Também é possível abrir `dist/index.html` diretamente no navegador. O build usa Node.js e gera em `dist/` os arquivos que podem ser hospedados como site estático.

## Atualizar o conteúdo

1. Para adicionar uma aula, inclua uma linha cronológica no [mapa editorial](mapa-de-aulas-e-assuntos.md), com ID único, data, modalidade, módulo, resumo e códigos de referência. Acrescente sua entrada em [aulas.mjs](aulas.mjs) com um slug único e estável. No mesmo mapa, vincule o ID aos assuntos correspondentes.
2. Registre as explicações e fontes externas em [orientacoes.mjs](orientacoes.mjs). Cada tópico deve ter uma explicação na posição correspondente, e cada aula deve ter pelo menos uma fonte pública HTTPS.
3. Para adicionar uma referência, inclua um código novo em [referencias.json](referencias.json) com título, tipo, módulo e os metadados públicos disponíveis. Use esse código no mapa ou em [revisao.mjs](revisao.mjs). O build verifica se o código citado existe. Os vínculos por tópico são opcionais e exigem evidência específica no material.
4. Em [revisao.mjs](revisao.mjs), atualize as ressalvas, a data de corte e o cronograma conforme a fonte. Preserve os IDs dos itens de revisão existentes para manter as marcações já salvas. Use o módulo **08** para a transição de 02/12, com um único registro na cronologia.
5. Rode `npm run build` e confira a prévia. O Netlify publica `dist/` a cada push na branch `main`.

## Ilustrações da versão anterior

Registro das imagens geradas para a versão anterior com explicações. O índice atual apresenta os assuntos em texto.

- [Tipos de análise](public/imagens/tipos-de-analise.jpg). Prompt: “An editorial photographic still life for a premium Brazilian data literacy study guide. Overhead cafe receipt, espresso, notebook with subtle pencil line traces and small sage green translucent chart-like acrylic blocks, deep forest green desk, warm light, analog texture, meticulously composed, realistic, no legible text no letters no labels no logos. Main detail to right, dark left. Wide 3:2.”
- [Relacionamentos e JOINs](public/imagens/relacionamentos-e-joins.jpg). Prompt: “Editorial photographic still life in same series for database relationships, overhead on pale sage green work surface. Two parallel narrow sets of ivory index cards with minimal nonverbal dot and line markings sitting side by side linked in a few places by fine vivid forest green threads, one isolated left card, visual metaphor for matching records. Slight shadows, magazine quality, no letters no words no numbers no logos. Wide landscape 3:2.”
- [ETL no Power Query](public/imagens/etl.jpg). Prompt: “Wide 3:2 editorial educational illustration, no words or numbers. A left-to-right physical metaphor for Power Query ETL: three stacks of different raw sheets enter from the left, pass through a translucent sorting and cleaning tray in the center, emerge as one tidy aligned green grid on the right. Overhead view, sage, forest green, ivory, soft studio light, matching a refined data literacy study guide. Clear three stages, no logos or text.”
- [Pivot e unpivot](public/imagens/pivot.jpg). Prompt: “Wide 3:2 editorial educational still life for reshaping data. Top-down view of a pale sage desk with two sets of small index cards. On left, colored cells form a compact wide horizontal grid. On right identical colored rows are reorganized into one longer tidy vertical stack preserving their colors. Strong visual distinction, green and ivory palette, tactile paper, no labels, letters, numbers or logos.”
- [Modelo estrela](public/imagens/estrela.jpg). Prompt: “Wide 3:2 editorial still life teaching dimensional model in Power BI. Overhead pale sage work surface, an ivory grid card at center (fact transactions), smaller distinct cards at top left top right and bottom right (calendar, product, customer) connected only to the center by three simple green threads. No labels, letters, numbers or logos. Organized star-shaped composition with comfortable margins, warm studio light.”
