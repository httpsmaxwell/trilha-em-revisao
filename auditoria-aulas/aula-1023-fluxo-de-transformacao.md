# 23/10/2026 · Transformações encadeadas no Power Query

**Prioridade da próxima revisão** Aprofundamento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/fluxo-de-transformacao.html) · [HTML do build](../dist/fluxo-de-transformacao.html)

## Conteúdo da aula

A página aborda Limpeza e tipos de dados, Divisão e mesclagem de colunas, Filtros e agrupamentos, Sequência de etapas no Power Query.

O texto e a tabela sustentam R$ 200 após excluir R$ 50 de um cancelamento. O resultado agregado aparece no parágrafo, mas a tabela mostra apenas entradas.

**Referências do curso** R36–R37.

**Ressalva registrada na página** A gravação e a planilha de 23/10 documentam o encadeamento das transformações abordadas no módulo.

## Exemplo da página

**Pedidos válidos antes do agrupamento**

Uma loja fictícia tem duas vendas válidas e um pedido cancelado. O fluxo separa o local e o número do pedido, aplica o filtro de status e depois agrupa os registros por loja. Seguindo essa sequência, o total da loja Centro chega a R$ 200. Somar antes de retirar o cancelado dá R$ 250.

| Pedido | Status | Valor |
| --- | --- | --- |
| Centro-01 | Válido | R$ 120 |
| Centro-02 | Cancelado | R$ 50 |
| Centro-03 | Válido | R$ 80 |

## Avaliação da imagem

![O fluxo divide os campos, separa o pedido cancelado e agrupa os registros restantes.](../public/imagens/aulas/aula-1023.jpg)

A linha desvia cartões com X para outra bandeja. O desenho ilustra o filtro; o número de cartões de saída e rejeição não reproduz exatamente os dois válidos e um cancelado.

**Legenda atual** O filtro de status vem antes da soma por loja para que o pedido cancelado fique fora do total.

## Próximo upgrade

- **Conteúdo e exemplo.** Mostrar uma segunda etapa na tabela com o total por loja antes e depois do filtro, deixando visível quando a granularidade muda.
- **Ilustração e legenda.** Ajustar o desenho para iniciar com três pedidos, terminar com dois válidos e desviar apenas um. Dar um rótulo próprio ao agrupamento.

## Fontes do complemento

- Agrupar e resumir linhas · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-query/group-by)
- Práticas recomendadas no Power Query · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-query/best-practices)

[Voltar ao índice](README.md)
