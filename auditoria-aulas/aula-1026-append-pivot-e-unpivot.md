# 26/10/2026 · Append, pivot e unpivot

**Prioridade da próxima revisão** Polimento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/append-pivot-e-unpivot.html) · [HTML do build](../dist/append-pivot-e-unpivot.html)

## Conteúdo da aula

A página aborda Anexar consultas (Append), Pivot e unpivot no Power Query, Estrutura de dados tidy, Modelo de vendas com fatos, dimensões e metas.

A meta de uma loja vira três linhas, com nome de mês e valor. O exemplo cobre unpivot de forma concreta e distingue append no texto.

**Referências do curso** R38–R40.

**Ressalva registrada na página** Vínculo estimado entre a data e os materiais de append, pivot e projeto de vendas.

## Exemplo da página

**Uma meta por mês**

A planilha fictícia tem a linha Loja Norte, Jan = 100, Fev = 120 e Mar = 130. Com os meses em linhas, surge um campo único de data e um campo de meta. Assim, o realizado pode ser agregado por loja e mês antes de ser comparado com a meta, preservando a unidade de cada indicador.

| Loja | Mês | Meta em unidades |
| --- | --- | --- |
| Norte | Jan | 100 |
| Norte | Fev | 120 |
| Norte | Mar | 130 |

## Avaliação da imagem

![Três metas mensais passam de colunas para três linhas da mesma loja.](../public/imagens/aulas/aula-1026.jpg)

As três posições horizontais reaparecem em três posições verticais, com repetição da loja. A transformação é uma das mais claras da série.

**Legenda atual** Quando os meses viram linhas, cada meta fica associada a uma loja e a um período em campos próprios.

## Próximo upgrade

- **Conteúdo e exemplo.** Mostrar em um quadro curto o formato anterior para que a mudança de colunas para linhas seja verificável pelas duas tabelas.
- **Ilustração e legenda.** Manter a imagem e acrescentar os nomes Jan, Fev e Mar abaixo, alinhados ao exemplo.

## Fontes do complemento

- Anexar consultas · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-query/append-queries)
- Transformar colunas em linhas · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-query/unpivot-column)
- Transformar valores em colunas · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-query/pivot-columns)

[Voltar ao índice](README.md)
