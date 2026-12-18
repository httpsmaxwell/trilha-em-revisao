# 07/10/2026 · Fórmulas e funções no Excel

**Prioridade da próxima revisão** Polimento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/formulas-e-funcoes.html) · [HTML do build](../dist/formulas-e-funcoes.html)

## Conteúdo da aula

A página aborda Fórmulas e funções do Excel, Organização de bases e tabelas, Filtros e classificação.

A passagem de =A4*$B$1 para =A5*$B$1 explica bem o que varia e o que permanece fixo. Os totais de R$ 20 e R$ 30 correspondem às quantidades de 8 e 12.

**Referências do curso** R25, R32.

**Ressalva registrada na página** Tema inferido a partir do material do módulo, sem confirmação específica para esta data.

## Exemplo da página

**Uma tarifa fixa aplicada a várias quantidades**

Em uma planilha fictícia, B1 contém R$ 2,50 por unidade. A fórmula =A4*$B$1 multiplica a quantidade da primeira linha pela tarifa fixa. Copiar a fórmula para a linha seguinte gera =A5*$B$1. A quantidade muda para a célula da nova linha, enquanto a tarifa continua em B1.

| Quantidade | Fórmula | Total |
| --- | --- | --- |
| 8 | =A4*$B$1 | R$ 20,00 |
| 12 | =A5*$B$1 | R$ 30,00 |

## Avaliação da imagem

![Quantidades de linhas diferentes apontam para a mesma célula fixa de tarifa.](../public/imagens/aulas/aula-1007.jpg)

Uma tarifa central é ligada a linhas de quantidades crescentes. A relação de âncora é útil; os ícones de moedas e lâmpadas representam uma metáfora.

**Legenda atual** A referência à quantidade muda ao copiar a fórmula. A referência absoluta mantém a tarifa na célula original.

## Próximo upgrade

- **Conteúdo e exemplo.** Dar aos dois endereços um destaque textual que indique qual referência varia e qual permanece fixa.
- **Ilustração e legenda.** Manter o desenho e acrescentar `$B$1` como rótulo acessível junto à âncora.

## Fontes do complemento

- Referências relativas, absolutas e mistas · Microsoft Support (inglês). [Fonte](https://support.microsoft.com/en-us/excel/switch-between-relative-absolute-and-mixed-references)
- Organização e formatação de dados na planilha · Microsoft Support (inglês). [Fonte](https://support.microsoft.com/en-us/excel/guidelines-for-organizing-and-formatting-data-on-a-worksheet)

[Voltar ao índice](README.md)
