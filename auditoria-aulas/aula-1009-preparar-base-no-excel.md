# 09/10/2026 · Preparação da base no Excel

**Prioridade da próxima revisão** Polimento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/preparar-base-no-excel.html) · [HTML do build](../dist/preparar-base-no-excel.html)

## Conteúdo da aula

A página aborda Fórmulas e funções no Excel, Preparação de bases para dashboards, Indicadores no Excel.

A SOMASES trabalha dois critérios sobre três registros, com total selecionado de R$ 150. O caso ajuda a distinguir granularidade e regra de inclusão.

**Referências do curso** R26, R32.

**Ressalva registrada na página** Data registrada na gravação. Fórmulas e preparação de bases são temas estimados pelo encadeamento do módulo.

## Exemplo da página

**Receita confirmada de um único canal**

Na tabela fictícia, o indicador soma apenas itens do canal Loja com status Confirmado. Os R$ 150 do item confirmado entram no total. O item cancelado e a venda pelo site ficam fora desse recorte, embora ambos estejam disponíveis para outros indicadores.

| Canal | Status | Valor |
| --- | --- | --- |
| Loja | Confirmado | R$ 150 |
| Loja | Cancelado | R$ 90 |
| Site | Confirmado | R$ 220 |

## Avaliação da imagem

![O recorte seleciona uma venda confirmada em loja entre três registros.](../public/imagens/aulas/aula-1009.jpg)

Três cartões representam compra confirmada em loja, cancelada em loja e confirmada no site. Apenas o primeiro segue para a soma, com sinais e caminhos distintos.

**Legenda atual** O total desse indicador inclui apenas os registros que satisfazem as duas condições, canal Loja e status Confirmado.

## Próximo upgrade

- **Conteúdo e exemplo.** Acrescentar a fórmula SOMASES com referências didáticas e indicar que a tabela apresenta valores por item.
- **Ilustração e legenda.** Manter a imagem. Dar nomes aos três estados em texto perto da tabela, de modo que os ícones sejam complementares.

## Fontes do complemento

- Função SOMASES (SUMIFS) · Microsoft Support (inglês). [Fonte](https://support.microsoft.com/en-gb/excel/functions/sumifs-function)
- Organização e formatação de dados na planilha · Microsoft Support (inglês). [Fonte](https://support.microsoft.com/en-us/excel/guidelines-for-organizing-and-formatting-data-on-a-worksheet)

[Voltar ao índice](README.md)
