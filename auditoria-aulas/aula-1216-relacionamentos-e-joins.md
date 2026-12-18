# 16/12/2026 · Relacionamentos e JOINs

**Prioridade da próxima revisão** Correção prioritária

**Página avaliada** [Prévia local](http://127.0.0.1:4175/relacionamentos-e-joins.html) · [HTML do build](../dist/relacionamentos-e-joins.html)

## Conteúdo da aula

A página aborda Chaves primárias e estrangeiras, Tabelas fato e dimensão, INNER JOIN, LEFT JOIN, RIGHT JOIN e FULL JOIN, Múltiplos JOINs e aliases, JOIN com GROUP BY, Cardinalidade, duplicidade e registros sem correspondência.

A tabela mostra duas inscrições em Cerâmica e NULL em Origami. O texto explica a diferença entre LEFT e INNER JOIN e a multiplicação de linhas, com um caso coerente.

**Referências do curso** R86–R87.

## Exemplo da página

**Oficinas com duas inscrições e sem inscrições**

A oficina de Cerâmica aparece duas vezes porque tem duas inscrições. A de Origami aparece com inscrição ausente no resultado de LEFT JOIN. Com INNER JOIN, restam apenas as duas linhas de Cerâmica.

| Oficina | Inscrição | Resultado de LEFT JOIN |
| --- | --- | --- |
| Cerâmica | I01 | Par encontrado |
| Cerâmica | I02 | Par encontrado |
| Origami | NULL | Oficina sem inscrição |

## Avaliação da imagem

![Duas inscrições se ligam à oficina de cerâmica. A de origami permanece sem par.](../public/imagens/aulas/aula-1216.jpg)

As duas setas ligam pessoas à cerâmica e nenhuma à oficina de origami. Na bandeja de saída, o campo da direita aparece vazio também nas duas linhas da cerâmica. Isso contradiz a própria tabela e prejudica a leitura de NULL.

**Legenda atual** O LEFT JOIN mantém a oficina de origami no resultado e deixa o campo da inscrição vazio. A de cerâmica aparece uma vez por inscrição.

## Próximo upgrade

- **Conteúdo e exemplo.** Acrescentar um resultado compacto de INNER JOIN ou imediatamente após o quadro assinalar quais linhas permanecem. Manter o vínculo com a Aula 05 e o exemplo externo.
- **Ilustração e legenda.** Refazer a bandeja de saída. A primeira linha deve ter uma inscrição distinta, a segunda outra inscrição e só a terceira deve ficar vazia. Conferir linha por linha com a tabela.

## Fontes do complemento

- Tipos de junção e condições de ligação · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/sql/relational-databases/performance/joins?view=sql-server-ver17)
- Chaves primárias e referências entre tabelas · Microsoft Learn (inglês). [Fonte](https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints)

[Voltar ao índice](README.md)
