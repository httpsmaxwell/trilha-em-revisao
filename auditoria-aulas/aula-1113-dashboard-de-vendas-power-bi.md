# 13/11/2026 · Dashboard de vendas no Power BI

**Prioridade da próxima revisão** Aprofundamento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/dashboard-de-vendas-power-bi.html) · [HTML do build](../dist/dashboard-de-vendas-power-bi.html)

## Conteúdo da aula

A página aborda Importação e tratamento no Power Query, Tabela fato de vendas, Dimensão calendário, Indicadores de vendas e layout do dashboard, Bases públicas de dados.

O dia 2 sem registro explicita por que se usa uma dimensão calendário. O exemplo condiciona corretamente a exibição de zero à configuração e à interpretação desejadas.

**Referências do curso** R56–R59.

**Ressalva registrada na página** Vínculo estimado com a aula de 13/11 pelos materiais publicados em 11/11 e editados em 13/11.

## Exemplo da página

**O dia que some do eixo**

Uma loja fictícia vendeu R$ 120 no dia 1 e R$ 80 no dia 3. A tabela fato tem esses registros e não tem linhas no dia 2. A dimensão calendário inclui o dia 2 e permite exibir zero para esse dia, se o relatório tiver sido configurado para mostrá-lo.

| Dia no calendário | Vendas registradas | Valor exibido |
| --- | --- | --- |
| Dia 1 | 1 venda | R$ 120 |
| Dia 2 | Sem registro | R$ 0 |
| Dia 3 | 1 venda | R$ 80 |

## Avaliação da imagem

![A tabela de vendas se liga a um calendário que preserva um dia sem pedidos.](../public/imagens/aulas/aula-1113.jpg)

O calendário em primeiro plano tem três posições e preserva a posição do meio sem marca. A tabela e seus vínculos ao calendário são sugeridos de modo compacto.

**Legenda atual** A dimensão calendário mantém no eixo as datas que não têm linhas correspondentes na tabela de vendas.

## Próximo upgrade

- **Conteúdo e exemplo.** Distinguir ausência de venda de falha na coleta. Explicar que o preenchimento com zero exige evidência de ausência real e uma medida configurada para isso.
- **Ilustração e legenda.** Rotular Dia 1, Dia 2 e Dia 3 e marcar quais dias têm linhas na origem. Manter o espaço vazio do dia 2.

## Fontes do complemento

- Diretrizes para tabelas de datas · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-bi/guidance/model-date-tables)
- Dimensões, fatos e granularidade · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema)

[Voltar ao índice](README.md)
