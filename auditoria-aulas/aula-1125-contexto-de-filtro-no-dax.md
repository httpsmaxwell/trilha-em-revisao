# 25/11/2026 · Contexto de filtro no DAX

**Prioridade da próxima revisão** Correção prioritária

**Página avaliada** [Prévia local](http://127.0.0.1:4175/contexto-de-filtro-no-dax.html) · [HTML do build](../dist/contexto-de-filtro-no-dax.html)

## Conteúdo da aula

A página aborda Modelo estrela no Power BI, SUM e SUMX, Contexto de linha e de filtro, CALCULATE e REMOVEFILTERS, Participação no total e acumulado anual.

O filtro de categoria removido mantém o recorte de agosto. Os 40% e 60% são compatíveis com o total. O exemplo repete a estrutura didática de 18/11 e deixa SUMX sem demonstração.

**Referências do curso** R64.

**Ressalva registrada na página** Tema inferido do ebook de DAX publicado em 26/11. A análise não encontrou gravação ou slide de 25/11.

## Exemplo da página

**Participação por categoria em um mês**

No recorte de agosto de uma loja fictícia, a medida de participação divide cada valor pelo total mensal de R$ 1.000. O filtro do mês continua valendo para o denominador. Ao trocar o mês, numerador e denominador são recalculados.

| Categoria | Vendas em agosto | Participação |
| --- | --- | --- |
| Papelaria | R$ 400 | 40% |
| Escrita | R$ 600 | 60% |

## Avaliação da imagem

![Uma categoria é destacada dentro do total de categorias do mesmo mês.](../public/imagens/aulas/aula-1125.jpg)

A cena de categorias dentro de um calendário sugere numerador e denominador, mas usa café e alimentos enquanto a tabela menciona Papelaria e Escrita.

**Legenda atual** O mês continua filtrando o cálculo. Só o filtro da categoria é retirado para calcular o total do mês.

## Próximo upgrade

- **Conteúdo e exemplo.** Diferenciar a aula anterior adicionando cálculo por linha com quantidade vezes preço antes da agregação, ou mostrando o contexto de uma matriz sem perder a ressalva de data.
- **Ilustração e legenda.** Alinhar as categorias à tabela atual ou ao novo exemplo. Mostrar separadamente o cálculo por linha e o total de agosto.

## Fontes do complemento

- Contextos e funções no DAX · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/dax/dax-overview)
- CALCULATE e modificadores de filtro · Microsoft Learn (inglês). [Fonte](https://learn.microsoft.com/en-us/dax/calculate-function-dax)

[Voltar ao índice](README.md)
