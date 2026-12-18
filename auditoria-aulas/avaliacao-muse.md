# Avaliação do Muse · Conferência e melhorias

## Resultado

A revisão local mantém 38 aulas, 20 assuntos, 27 temas de revisão e 94 registros de referência. O maior ganho está na continuidade do estudo. A busca pode ser compartilhada, a capa mostra de onde retomar, e aulas, temas e registros do curso têm links entre si.

A conferência encontrou dois falsos positivos. A aula de 09/10 já tem os três tópicos na capa e na página. A transição de 02/12 tem um cartão contabilizado em SQL e um link contextual em Power BI.

## Achados

| Item | Veredito e evidência | Impacto e decisão | Prioridade · esforço/risco |
| --- | --- | --- | --- |
| A1 | Concordo. Havia símbolos e notas individuais, sem chave junto aos filtros. | A capa agora explica † e ‡ e usa rótulos textuais. | Alta · baixo |
| A2 | Concordo. A busca anterior mantinha o estado só nos controles. | Query params restauram o estado e permitem compartilhar a página. | Alta · médio |
| A3 | Concordo. A grade anterior reservava a coluna mesmo com menu recolhido. | A coluna desaparece ao recolher o menu. Testado no computador. | Média · baixo |
| A4 | Concordo. O projeto não gerava 404 própria. | Página 404 em português com menu e caminhos de recuperação. A prévia retorna HTTP 404. | Média · baixo |
| A5 | Concordo. R86 aparecia repetido pelos tópicos e sem título visível. | Código e título no quadro de referências. A associação comum aos tópicos aparece uma vez no próprio quadro. | Alta · baixo |
| A6 | Concordo parcialmente. O checkbox já indicava estado, mas o negrito sozinho era ambíguo. | Combinação de checkbox marcado e texto riscado. | Média · baixo |
| A7 | Concordo parcialmente. O botão Limpar já existia ao lado da busca. | Mensagem sem resultado ganhou ação própria e sugestões de busca. | Média · baixo |
| A8 | Concordo. A data de corte era explícita, a previsão e o recesso ficavam sem contexto. | A seção futura registra 18/12 como previsão online e recesso a partir de 21/12, fora da contagem. | Média · baixo |
| A9 | Concordo. R88/S02 e R89/S01 são pares documentados. | Mantidos 94 registros e códigos, com links de equivalência. Uma contagem de fontes únicas exigiria um critério que também trate regras e registros administrativos. | Média · baixo |
| A10 | Discordo. Capa e página usam o mesmo array, com três tópicos em 09/10. | O dado e o renderizador já estavam consistentes. | Encerrado |
| A11 | Concordo parcialmente. R55 já aparecia por tópico, R08 não tem aula específica, e os registros administrativos têm usos diferentes. | R55 aparece na lista da aula de 11/11. R08 segue associado à revisão. R88/R89 se ligam às equivalências. R90/R91 ficam no catálogo e o convite continua omitido. | Média · baixo |
| A12 | Concordo. 16/11 e 07/12 estavam sem entradas no índice. | Ambas foram ligadas a assuntos. As notas identificam a ausência de material datado e a incerteza. O índice passou de 77 para 80 vínculos. | Alta · baixo |
| A13 | Discordo quanto ao total 39. O modelo já atribuía um cartão ao módulo 08. | A nota de 07 explicita onde o encontro é contado. As contagens continuam somando 38. | Baixa · baixo |
| A14 | Concordo. Os atalhos eram incompletos e a âncora exigia caixa exata. | Links cruzados, âncora #r86 normalizada e filtro conflitante limpo quando oculta o cartão de destino. | Alta · médio |
| A15 | Concordo. A origem do horário aparecia junto às referências da aula. | A procedência do calendário vai para uma seção recolhível com nome próprio. | Média · baixo |
| A16 | Concordo parcialmente. A verificação encontrou duplicatas e duas respostas bloqueadas, sem HTTP 404/410. | Reduzidas duas ocorrências equivalentes na renderização. Traduções úteis foram mantidas. [Inventário dos links](links-externos.md) | Média · baixo |
| A17 | Concordo com a conferência. As imagens atuais têm dimensões explícitas e carregamento adiado. | A revisão conserva os formatos que funcionam e corrige os casos com discrepância demonstrável. | Média · baixo |
| A18 | Concordo. Fachadas, produto fiscal e ícones de locais podiam conflitar com a tabela. | As três aulas exibem diagramas gerados com os dados do exemplo. | Alta · médio |
| A19 | Concordo. As proporções das caixas não reproduziam a magnitude do exemplo. | Duas legendas explicitam que a cena é sem escala e remetem à tabela. | Média · baixo |
| A20 | Concordo parcialmente. Rótulos são úteis quando o desenho codifica o dado. | Números e categorias ficam em HTML quando precisam ser exatos. As demais imagens usam legenda e texto alternativo. | Média · baixo |
| A21 | Concordo parcialmente. A coleção varia de composição, com paleta e método partilhados. | A direção visual do projeto já está documentada. Uma reilustração geral teria custo alto e ganho didático incerto. | Baixa · alto se refeita |
| A22 | Concordo parcialmente. O renderizador já dá título, escala quando aplicável e texto de leitura a todos os diagramas. | Preservada a estrutura. As etapas e comparações novas têm ordem e nomes no próprio HTML. | Baixa · baixo |

## Sugestões visuais

| Item | Veredito e evidência | Impacto e decisão | Prioridade · esforço/risco |
| --- | --- | --- | --- |
| V1 | Concordo. O topo não ligava o recorte à continuidade da revisão. | A faixa Onde estamos mostra a última aula, o futuro e o próximo tema pendente conforme o navegador. | Alta · médio |
| V2 | Concordo. Modalidade era texto no meio da linha e as ressalvas usavam símbolos. | Selos com texto e cores de apoio, com legenda das ressalvas. | Alta · baixo |
| V3 | Concordo. Tópicos aparecia primeiro no menu e depois das referências no corpo. | Ordem alinhada, títulos visíveis no quadro e repetição exata consolidada. | Alta · baixo |
| V4 | Concordo parcialmente. As linhas já eram agrupadas por módulo. | Realce ao passar o cursor ou focar, com títulos e selos visíveis. Uma cor por ferramenta competiria com os estados pedagógicos. | Média · baixo |
| V5 | Concordo. O catálogo repetia metadados indisponíveis. | Seções por módulo e tipo filtrável, campos disponíveis e links para aulas que citam cada registro. | Média · médio |
| V6 | Concordo parcialmente. A barra já tinha o mesmo componente nos blocos. | O estado concluído ganhou riscado e cada tema lista suas aulas. | Média · baixo |
| V7 | Concordo quanto ao espaço da capa. Barra lateral na aula teria pouco ganho para uma estrutura curta. | A grade da capa se expande. Os atalhos da aula permanecem acima do conteúdo para preservar a coluna de leitura. | Média · baixo |
| V8 | Concordo parcialmente. O selo fixo pode ficar sobre conteúdo durante a rolagem. | Rodapé com data de corte, link para as fontes e espaço de rolagem. A remoção persistente do selo já foi bloqueada anteriormente pela revisão automática. | Baixa · depende do painel |

## Hipóteses responsivas

| Item | Veredito e evidência | Impacto e decisão | Prioridade |
| --- | --- | --- | --- |
| R1 | Não reproduzido na amostra. Em 360, 390 e 412 px o nome e a navegação usam faixas distintas. Em 768 px a navegação cabe numa faixa. | Preservado o padrão. | Baixa |
| R2 | Parcial. Antes os filtros dividiam a largura de 360 px. Em 412 px os selects agora aparecem empilhados e em 768 px permanecem lado a lado. | Campos com altura mínima de 44 px por CSS. | Média |
| R3 | Não reproduzido em 390 e 412 px. O menu já abre recolhido e os filtros continuam acessíveis. | Mantido o acordeão e corrigido o espaço reservado quando recolhido no desktop. | Baixa |
| R4 | Não reproduzido em R86 a 360 px. Metadados empilham, nomes quebram dentro do cartão e o link da aula cabe. | Agrupamento e redução de campos vazios melhoram a leitura. | Média |
| R5 | Não reproduzido no exemplo DAX a 412 px. A tabela larga vira blocos e ainda aparece na árvore acessível com quatro cabeçalhos. | Mantida a correção publicada em 709b17c. | Encerrado |
| R6 | Concordo parcialmente. Chips antigos desciam a 32 px no celular. A área acionável do checkbox já era a linha do rótulo. | Chips agora têm largura e altura mínimas de 44 px por CSS. O rótulo do checklist mantém altura mínima de 44 px. | Média |
| R7 | Parcial. O selo chegou a cobrir conteúdo durante testes anteriores em produção. Na prévia, R86 e tema do cronograma ficaram abaixo do cabeçalho. | Mantido o espaço de rodapé. Painel do Netlify fora das alterações. | Baixa |
| R8 | Não reproduzido na amostra. R86 em 360 px, tema em 390, DAX em 412 e busca em 768 ficaram dentro da coluna visual. | A amostra confirma os casos inspecionados. Rolagem horizontal não foi medida em todas as páginas e combinações. | Média |

## Conteúdo e experiência

| Item | Veredito e evidência | Impacto e decisão | Prioridade · esforço/risco |
| --- | --- | --- | --- |
| C1 | Concordo. Os 27 temas estão ligados às 38 aulas nos dois sentidos. | A aula aponta para o tema, que é o lugar de marcar progresso. Os IDs existentes permanecem compatíveis. | Alta · médio |
| C2 | Concordo. A abertura direta de uma busca por JOIN com módulo 08 restaurou os dois campos. | Estado na URL e termos destacados nos títulos. | Alta · médio |
| C3 | Concordo. Ao marcar um tema em prévia, a capa mostrou 1 de 27 e passou a indicar o próximo. | Progresso fica no navegador. O teste foi revertido ao terminar. | Alta · baixo |
| C4 | Concordo. Há títulos registrados com grafia irregular. | Sete registros têm título público normalizado e campo com título registrado. | Média · baixo |
| C5 | Concordo. A capa do cronograma agora explica o agrupamento. | Um tema pode reunir aulas, e uma aula pode ajudar em vários temas. | Média · baixo |
| C6 | Concordo. O título Onboarding ocultava parte do conteúdo. | Módulo 05 passou a Git, GitHub, portfólio e visualização. | Média · baixo |
| C7 | Concordo parcialmente. Já havia combinação de termos e ação para limpar. | Aspas para frase, destaque nos títulos e ação clara no estado vazio. | Média · médio |
| C8 | Concordo. A 404 tem identidade própria, JOINs marca a última aula, e o rodapé mostra a data de corte. | A data de corte descreve o conteúdo, que pode ser publicado em outra data. | Baixa · baixo |
| C9 | Concordo com a conferência da fonte. | A estrutura coincide com o MD para datas e modalidades, totalizando 26 presenciais e 12 online. A previsão de 18/12 e o recesso de 21/12 foram explicitados. 07/12 permanece possível continuação da Aula 01 e 09/12 permanece Aula 02 provável. JOINs permanece Aula 05. | Alta · baixo |

## Validação e limites

- Build de 42 páginas. Verificação automatizada de 1.905 links internos e fragmentos, 38 aulas, 94 registros, 27 temas e um visual por aula. As 25 imagens usadas nas aulas têm 1200 × 800, totalizam 4.168.973 bytes e variam de aproximadamente 125 a 293 kB. Todas têm alt, legenda e carregamento adiado. Há 13 diagramas em HTML.
- O contraste calculado das quatro combinações amostradas foi de 6,15:1 para texto secundário, 7,92:1 no selo Online, 6,89:1 no selo de estimativas e 8,48:1 no selo verde.
- A auditoria por HTTPS consultou os 165 links do site publicado, dos quais 96 endereços eram distintos. Houve 94 respostas HTTP 200, dois HTTP 403 e zero HTTP 404/410. O build revisado exibe 163 ocorrências e 94 URLs distintas. O inventário identifica as traduções, duplicatas e fontes genéricas candidatas a substituição. [Inventário dos links](links-externos.md)
- Inspeção em Chrome no desktop e em larguras emuladas de 360, 390, 412 e 768 px. As hipóteses acima foram verificadas por amostragem. A árvore de acessibilidade foi inspecionada na tabela de DAX, no checklist e no catálogo. Um teste com leitor de tela, a inspeção de zoom, a impressão em papel/PDF e a simulação de modo escuro ficaram sem confirmação. Impressão recebeu CSS básico. O projeto declara tema claro.
- A revisão automática interrompeu uma interação final de navegador por falta de créditos. O estado vazio já estava visível a 768 px e a rotina de limpeza foi verificada separadamente por simulação do JavaScript. A confirmação do HTTP 404 foi feita pela prévia.

## Ordem aplicada

1. Ajustes rápidos de navegação, rótulos, estado vazio, 404 e referências.
2. Melhorias de layout, progresso visível e correções de mídia onde o desenho contrariava o dado.
3. Mudanças de dados e navegação entre cronograma, aulas e catálogo, com teste dos destinos gerados.

Foram preservados a leitura em coluna curta, os exercícios apenas como registros históricos, as traduções úteis de fontes e o progresso local. A única atualização de curso que depende de evidência adicional é o que de fato aconteceu após 16/12.

[Voltar à auditoria das aulas](README.md)
