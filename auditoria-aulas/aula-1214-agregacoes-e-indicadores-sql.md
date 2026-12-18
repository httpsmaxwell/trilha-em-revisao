# 14/12/2026 · Agregações e indicadores em SQL

**Prioridade da próxima revisão** Aprofundamento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/agregacoes-e-indicadores-sql.html) · [HTML do build](../dist/agregacoes-e-indicadores-sql.html)

## Conteúdo da aula

A página aborda COUNT, SUM, AVG, MIN e MAX, COUNT DISTINCT e valores nulos, Agrupamento com GROUP BY, HAVING e WHERE na ordem lógica da consulta, Ticket médio, duplicidades e divisão inteira.

A tabela sustenta três acessos, dois cartões preenchidos e um único cartão distinto. GROUP BY e HAVING recebem boa definição, mas ficam sem um grupo calculado no exemplo.

**Referências do curso** R82–R85.

**Ressalva registrada na página** Aula 04 provável em 14/12. Os materiais trazem essa numeração e foram publicados em 16/12.

## Exemplo da página

**Três acessos e um cartão registrado**

A biblioteca fictícia registrou três acessos, dois com cartão preenchido e um sem cartão. Como o mesmo cartão aparece nos dois acessos preenchidos, a contagem de cartões distintos é um.

| Acesso | Cartão |
| --- | --- |
| 1 | C07 |
| 2 | C07 |
| 3 | NULL |

## Avaliação da imagem

![Três acessos incluem dois com o mesmo cartão e um sem cartão registrado.](../public/imagens/aulas/aula-1214.jpg)

Três cartões mostram dois símbolos iguais e um vazio. O agrupamento na base remete ao cartão único. As linhas de junção podem sugerir que o cartão vazio também integra a contagem distinta.

**Legenda atual** A contagem de linhas é três. Há dois cartões preenchidos e um único cartão distinto.

## Próximo upgrade

- **Conteúdo e exemplo.** Mostrar uma microtabela de saída com COUNT(*), COUNT(coluna) e COUNT DISTINCT. Adicionar um resumo por turno ou local para demonstrar GROUP BY e HAVING.
- **Ilustração e legenda.** Indicar visualmente que o registro sem cartão fica fora da contagem distinta e permanece na contagem de linhas.

## Fontes do complemento

- GROUP BY e filtragem de grupos · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-group-by-transact-sql?view=sql-server-ver17)
- COUNT, DISTINCT e valores nulos · Microsoft Learn (inglês). [Fonte](https://learn.microsoft.com/en-us/sql/t-sql/functions/count-transact-sql?view=sql-server-ver17)

[Voltar ao índice](README.md)
