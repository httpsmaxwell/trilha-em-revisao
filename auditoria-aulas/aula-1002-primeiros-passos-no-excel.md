# 02/10/2026 · Primeiros passos no Excel

**Prioridade da próxima revisão** Polimento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/primeiros-passos-no-excel.html) · [HTML do build](../dist/primeiros-passos-no-excel.html)

## Conteúdo da aula

A página aborda Atalhos do Excel, Preenchimento Relâmpago (Flash Fill), Soma com referências 3D, Referências estruturadas, Primeiro dashboard no Excel.

A fórmula com três abas e a soma de 370 tornam a referência 3D verificável. O texto também descreve a natureza estática do Flash Fill.

**Referências do curso** R19–R23.

**Ressalva registrada na página** Divergência entre calendário e gravação. O calendário marcava dia sem aula e há uma gravação de 02/10.

## Exemplo da página

**Três abas com o total mensal na mesma célula**

Uma planilha fictícia guarda em B2 a quantidade mensal de agendamentos. No Excel em português, =SOMA(Jan:Mar!B2) soma os resultados das abas entre Jan e Mar e retorna 370. Se uma nova aba for movida para dentro desse intervalo, o cálculo passa a incluí-la.

| Aba | Valor de B2 |
| --- | --- |
| Jan | 120 |
| Fev | 140 |
| Mar | 110 |

## Avaliação da imagem

![Três abas têm a mesma posição marcada e ligada a uma célula de total.](../public/imagens/aulas/aula-1002.jpg)

Três grades em camadas conectam células à mesma caixa de total. A imagem demonstra a estrutura; a coordenada B2 não é identificável a olho.

**Legenda atual** Uma referência 3D soma a mesma célula em uma sequência de abas da pasta de trabalho.

## Próximo upgrade

- **Conteúdo e exemplo.** Incluir B2 e os nomes das abas em uma legenda diagramática ou código em linha. Manter o Flash Fill com um microexemplo separado se houver ampliação.
- **Ilustração e legenda.** Manter as grades e somar rótulos HTML para Jan, Fev, Mar e B2, preservando o bom contraste.

## Fontes do complemento

- Preenchimento Relâmpago no Excel · Microsoft Support (inglês). [Fonte](https://support.microsoft.com/en-us/excel/using-flash-fill-in-excel)
- Referências 3D entre abas · Microsoft Support (inglês). [Fonte](https://support.microsoft.com/en-gb/excel/create-a-reference-to-the-same-cell-range-on-multiple-worksheets)

[Voltar ao índice](README.md)
