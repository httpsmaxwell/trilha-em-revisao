# 30/11/2026 · DRE no Power BI

**Prioridade da próxima revisão** Correção prioritária

**Página avaliada** [Prévia local](http://127.0.0.1:4175/dre-no-power-bi.html) · [HTML do build](../dist/dre-no-power-bi.html)

## Conteúdo da aula

A página aborda Estrutura da Demonstração do Resultado do Exercício (DRE), Máscara contábil e hierarquia de contas, Saldos, contas analíticas e totalizadores, Matriz hierárquica no Power BI, Medida Realizado com SELECTEDVALUE, ISINSCOPE, SWITCH, CALCULATE e REMOVEFILTERS.

O subtotal de R$ 5.000 é coerente com receita líquida de R$ 12.000 e custo negativo de R$ 7.000. O texto diferencia linhas analíticas e subtotal.

**Referências do curso** R68–R69.

## Exemplo da página

**Lucro bruto calculado em uma DRE simplificada**

Uma loja fictícia registra receita líquida de R$ 12 mil e custo de vendas de R$ 7 mil. Com o custo representado como negativo no visual, o lucro bruto é R$ 5 mil. Esse subtotal apresenta o resultado da operação e não entra novamente como lançamento no grupo seguinte.

| Linha | Valor | Origem do valor |
| --- | --- | --- |
| Receita líquida | R$ 12.000 | Receitas líquidas do período |
| Custo de vendas | −R$ 7.000 | Contas de custo |
| Lucro bruto | R$ 5.000 | Receita líquida mais custo com sinal |

## Avaliação da imagem

![Uma cascata visual desce da receita após descontar o custo e chega ao lucro bruto.](../public/imagens/aulas/aula-1130.jpg)

Os degraus descendentes evocam receita, custo e lucro. Como todos os blocos partem do piso, o bloco de custo parece outra métrica positiva, diferentemente de uma cascata com contribuição negativa.

**Legenda atual** O lucro bruto é um subtotal calculado a partir da receita líquida e do custo de vendas.

## Próximo upgrade

- **Conteúdo e exemplo.** Mostrar o subtotal separado dos lançamentos da hierarquia e a expressão com sinal em linha, mantendo o exemplo simplificado.
- **Ilustração e legenda.** Trocar o desenho da cascata por um degrau de custo negativo que começa no topo da receita e termina no nível do lucro. Rotular sinais e valores.

## Fontes do complemento

- Função ISINSCOPE e níveis da hierarquia · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/dax/isinscope-function-dax)
- Funções de filtro e SELECTEDVALUE · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/dax/filter-functions-dax)

[Voltar ao índice](README.md)
