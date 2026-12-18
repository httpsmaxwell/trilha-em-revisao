# 16/11/2026 · Modelagem e medidas

**Prioridade da próxima revisão** Polimento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/modelagem-e-medidas.html) · [HTML do build](../dist/modelagem-e-medidas.html)

## Conteúdo da aula

A página aborda Modelagem de dados no Power BI, Introdução a medidas DAX.

A mesma medida resulta em R$ 50, R$ 10 ou R$ 60 conforme o filtro. A aula continua sinalizada como tema inferido, o que o exemplo externo não altera.

**Referências do curso** S01.

**Ressalva registrada na página** Modelagem e introdução a medidas são temas inferidos. O calendário registra o encontro e a análise não encontrou material datado.

## Exemplo da página

**A mesma medida em dois recortes**

Uma empresa fictícia tem dois produtos na dimensão. O modelo relaciona os códigos de produto à tabela de vendas. Ao selecionar Caderno, o cartão com a medida de vendas soma apenas seus dois registros. Sem a seleção, o mesmo cartão inclui também a venda de Caneta.

| Filtro | Registros considerados | Medida de vendas |
| --- | --- | --- |
| Caderno | R$ 30 e R$ 20 | R$ 50 |
| Caneta | R$ 10 | R$ 10 |
| Todos os produtos | R$ 30, R$ 20 e R$ 10 | R$ 60 |

## Avaliação da imagem

![O filtro de cadernos seleciona dois registros e deixa a venda de caneta fora do recorte.](../public/imagens/aulas/aula-1116.jpg)

Caderno selecionado ativa dois registros e o ícone de caneta permanece apagado. A leitura intuitiva é boa; só aparece o estado com filtro.

**Legenda atual** A mesma medida retorna um total diferente quando o filtro de produto muda o conjunto de vendas considerado.

## Próximo upgrade

- **Conteúdo e exemplo.** Adicionar uma visualização curta do relatório na condição Todos e reforçar que “coluna calculada armazenada” descreve a configuração comum em importação.
- **Ilustração e legenda.** Manter a cena do filtro aplicado e mostrar o segundo estado em texto ou um cartão ao lado.

## Fontes do complemento

- Relações no modelo em estrela · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema)
- Opções de cálculo no Power BI · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-calculations-options)

[Voltar ao índice](README.md)
