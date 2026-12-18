# 23/11/2026 · Base fiscal de faturamento

**Prioridade da próxima revisão** Polimento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/base-fiscal-de-faturamento.html) · [HTML do build](../dist/base-fiscal-de-faturamento.html)

## Conteúdo da aula

A página aborda Estrutura da base SD2 do Protheus, Campos fiscais, documentos e itens de venda, TES e CFOP, Preparação de dados para indicadores de faturamento.

Granularidade por item e contagem de documento são bem separadas. O exemplo usa dois itens de uma nota, com R$ 60 + R$ 90 = R$ 150.

**Referências do curso** R63.

## Exemplo da página

**Uma nota com dois itens**

Um relatório fictício registra dois itens para a mesma nota. A base tem duas linhas, um documento e R$ 150 de valor dos itens. A chave da nota pode aparecer repetida nas linhas, enquanto a chave do item as diferencia.

| Documento | Item | Produto | Valor do item |
| --- | --- | --- | --- |
| A-018 | 1 | Caderno | R$ 60 |
| A-018 | 2 | Mochila | R$ 90 |

## Avaliação da imagem

![Uma nota fiscal com dois produtos aparece como duas linhas na base de itens.](../public/imagens/aulas/aula-1123.jpg)

Um cupom com dois produtos alimenta duas linhas com o mesmo marcador de documento. A relação 1→2 é clara.

**Legenda atual** A contagem de documentos usa a chave da nota. A soma dos valores considera os dois itens registrados.

## Próximo upgrade

- **Conteúdo e exemplo.** Destacar no exemplo a chave do documento e a chave da linha em campos separados. Manter o cálculo como explicação geral do conjunto fictício.
- **Ilustração e legenda.** Manter a cena. Indicar em legenda qual símbolo representa o documento e por que ele se repete.

## Fontes do complemento

- Campos de movimentação em notas fiscais no Protheus · TOTVS. [Fonte](https://centraldeatendimento.totvs.com/hc/pt-br/articles/360052730514-Cross-Segmentos-Backoffice-Protheus-SIGAFAT-Campos-de-movimenta%C3%A7%C3%A3o-financeira-estoque-na-NF)
- Esquema em estrela e granularidade no Power BI · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema)

[Voltar ao índice](README.md)
