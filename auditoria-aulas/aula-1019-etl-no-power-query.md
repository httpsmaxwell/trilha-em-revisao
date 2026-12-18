# 19/10/2026 · ETL no Power Query

**Prioridade da próxima revisão** Aprofundamento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/etl-no-power-query.html) · [HTML do build](../dist/etl-no-power-query.html)

## Conteúdo da aula

A página aborda Extração, transformação e carga (ETL), Importação e conexão com fontes, Editor do Power Query e etapas aplicadas, Tipos de dados e limpeza inicial, Atualização de consultas.

O exemplo de CSV mostra localização, tipagem e remoção de rodapé. A frase sobre a primeira execução transformar uma amostra pode confundir prévia do editor e execução da consulta.

**Referências do curso** R33–R35, R43.

**Ressalva registrada na página** Vínculo estimado entre a data e os materiais de importação e ETL.

## Exemplo da página

**Do CSV ao total de vendas**

Uma loja fictícia recebe arquivos de vendas nos quais datas e preços chegam como texto. A consulta promove os cabeçalhos, converte as colunas com a localidade pt-BR e mantém apenas registros válidos. Ao chegar um novo arquivo no mesmo formato, a atualização repete essas etapas.

| Origem | Etapa | Resultado |
| --- | --- | --- |
| 01/10/2026 | Converter para data em pt-BR | 1º de outubro de 2026 |
| 1.250,50 | Converter para decimal em pt-BR | R$ 1.250,50 |
| Linha de rodapé | Remover registros de resumo | Apenas transações na tabela |

## Avaliação da imagem

![Arquivos de vendas passam por estações de conversão e limpeza antes de formar uma tabela.](../public/imagens/aulas/aula-1019.jpg)

Uma preparação em estações converte entradas em uma tabela. O fluxo é legível. As datas e valores da cena não se reconhecem como os casos brasileiros da tabela.

**Legenda atual** A preparação converte datas e preços de acordo com a localidade da origem antes de calcular totais.

## Próximo upgrade

- **Conteúdo e exemplo.** Distinguir prévia de pré-processamento e atualização da consulta. Registrar explicitamente a localidade escolhida e o efeito no tipo final.
- **Ilustração e legenda.** Manter o fluxo e acrescentar sob a imagem três pares de entrada e saída em texto, incluindo 01/10/2026 e 1.250,50.

## Fontes do complemento

- Tipos de dados e localidade · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-query/data-types)
- Práticas recomendadas no Power Query · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-query/best-practices)

[Voltar ao índice](README.md)
