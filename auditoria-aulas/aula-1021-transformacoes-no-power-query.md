# 21/10/2026 · Transformações no Power Query

**Prioridade da próxima revisão** Polimento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/transformacoes-no-power-query.html) · [HTML do build](../dist/transformacoes-no-power-query.html)

## Conteúdo da aula

A página aborda Remoção de linhas e colunas, Tratamento de erros e nulos, Divisão e mesclagem de colunas, Filtros e agrupamentos, Colunas condicionais e personalizadas, Mesclar consultas (Merge).

A passagem de 1 linha e R$ 90 para 2 linhas e R$ 180 explica uma duplicação com consequência concreta. O terceiro resultado mostra o efeito de corrigir a dimensão.

**Referências do curso** R34, R43.

**Ressalva registrada na página** Tema inferido a partir dos materiais gerais. O conteúdo específico de 21/10 segue sem confirmação.

## Exemplo da página

**Uma mesclagem que duplica o valor**

Uma venda fictícia de R$ 90 tem o código P17. A dimensão de produtos contém duas linhas para esse código, uma de cada versão do cadastro. Ao expandir as duas correspondências, a venda aparece duas vezes e a soma chega a R$ 180. Um cadastro com uma linha por código, conforme o critério do relatório, mantém o total em R$ 90.

| Etapa | Linhas de venda | Soma |
| --- | --- | --- |
| Origem | 1 | R$ 90 |
| Expansão com chave repetida | 2 | R$ 180 |
| Expansão com chave única | 1 | R$ 90 |

## Avaliação da imagem

![Uma venda encontra duas correspondências no cadastro e aparece duplicada após a expansão.](../public/imagens/aulas/aula-1021.jpg)

Uma venda segue por dois caminhos de cadastro e reaparece duas vezes. O pareamento é visualmente claro. O código duplicado fica implícito pelos ícones iguais.

**Legenda atual** Uma chave repetida no cadastro pode multiplicar linhas da venda na mesclagem e inflar a soma.

## Próximo upgrade

- **Conteúdo e exemplo.** Explicitar como distinguir duplicatas indevidas de versões legítimas antes de escolher uma linha por código.
- **Ilustração e legenda.** Manter a imagem e rotular a chave comum P17 fora do bitmap.

## Fontes do complemento

- Mesclar consultas · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-query/merge-queries-overview)
- Perfil de dados · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-query/data-profiling-tools)

[Voltar ao índice](README.md)
