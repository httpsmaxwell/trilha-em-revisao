# 18/11/2026 · Introdução ao DAX

**Prioridade da próxima revisão** Aprofundamento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/introducao-ao-dax.html) · [HTML do build](../dist/introducao-ao-dax.html)

## Conteúdo da aula

A página aborda Colunas calculadas e medidas DAX, SUM, SWITCH e agregações, Contexto de filtro e CALCULATE, Relacionamentos no modelo, Introdução à inteligência de tempo.

Os valores R$ 200/R$ 500 resultam em 40%. O complemento demonstra CALCULATE com filtro modificado, enquanto SWITCH continua só no panorama de tópicos.

**Referências do curso** R60–R62.

**Ressalva registrada na página** Vínculo estimado entre a aula e os materiais de DAX publicados em 18/11.

## Exemplo da página

**Participação do canal Online dentro de um mês**

No mês fictício de abril, Online vendeu R$ 200 e Loja vendeu R$ 300. A medida de receita no canal Online retorna R$ 200. Uma medida que remove apenas o filtro de canal retorna R$ 500 para o mesmo mês. A participação é 40%.

| Contexto | Valor | Papel no indicador |
| --- | --- | --- |
| Abril e canal Online | R$ 200 | Numerador |
| Abril e todos os canais | R$ 500 | Denominador |
| Abril e participação Online | 40% | 200 ÷ 500 |

## Avaliação da imagem

![O recorte mensal é preservado enquanto a comparação passa de um canal a todos os canais.](../public/imagens/aulas/aula-1118.jpg)

Dois quadros conservam o ícone de calendário. O primeiro ilumina Online, e o segundo ilumina Online e Loja. A relação com a medida é coerente.

**Legenda atual** A participação do canal online usa o total do mesmo mês no denominador. O cálculo remove apenas o filtro de canal.

## Próximo upgrade

- **Conteúdo e exemplo.** Nomear REMOVEFILTERS no exemplo para ligar o texto à operação e mostrar o resultado de retirar o mês por engano, sem inventar valores.
- **Ilustração e legenda.** Manter os quadros e acrescentar legendas Online e Todos os canais, com Abril comum aos dois.

## Fontes do complemento

- CALCULATE e contexto de filtro · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/dax/calculate-function-dax)
- Medidas e colunas calculadas · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-calculations-options)

[Voltar ao índice](README.md)
