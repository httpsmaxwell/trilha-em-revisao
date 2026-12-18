# 28/10/2026 · Modelo financeiro no Power Query

**Prioridade da próxima revisão** Aprofundamento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/modelo-financeiro-no-power-query.html) · [HTML do build](../dist/modelo-financeiro-no-power-query.html)

## Conteúdo da aula

A página aborda Plano de contas, Contas a pagar e a receber, Relacionamento de lançamentos ao plano de contas, Preparação de dados para DRE e fluxo de caixa.

O exemplo associa outubro à competência, novembro ao vencimento e dezembro à liquidação. A linguagem está alinhada à distinção entre resultado e caixa.

**Referências do curso** R41.

**Ressalva registrada na página** Tema inferido do material financeiro publicado em 30/10.

## Exemplo da página

**Uma venda com três datas**

Uma empresa fictícia presta um serviço de R$ 500 no fim de outubro, com vencimento em novembro e recebimento em dezembro. O plano de contas identifica a natureza do movimento. A data de competência leva a receita ao resultado de outubro e a liquidação entra no caixa de dezembro.

| Marco | Mês | Uso no relatório |
| --- | --- | --- |
| Serviço realizado | Outubro | Receita de R$ 500 por competência |
| Vencimento | Novembro | Previsão de recebimento |
| Liquidação | Dezembro | Entrada de R$ 500 no caixa |

## Avaliação da imagem

![A mesma venda passa por prestação do serviço, vencimento e recebimento.](../public/imagens/aulas/aula-1028.jpg)

A venda passa por três estações e se liga a dois livros. Os livros são visualmente parecidos e o papel de cada data depende da leitura da legenda.

**Legenda atual** Competência, vencimento e liquidação são datas distintas. No exemplo, a receita pertence a outubro e o caixa recebe o valor em dezembro.

## Próximo upgrade

- **Conteúdo e exemplo.** Acrescentar código de conta e data de cada marco em uma linha sintética para conectar melhor o caso ao plano de contas.
- **Ilustração e legenda.** Identificar em texto os dois destinos da linha, Resultado em outubro e Caixa em dezembro. Manter o vencimento como marco intermediário.

## Fontes do complemento

- Regime de competência · CPC 26 (R1). [Fonte](https://www.cpc.org.br/Arquivos/Documentos/312_CPC_26_R1_rev%2023.pdf#page=12)
- Demonstração dos fluxos de caixa · CPC 03 (R2). [Fonte](https://www.cpc.org.br/CPC/Documentos-emitidos/Pronunciamentos/Pronunciamento?Id=34)

[Voltar ao índice](README.md)
