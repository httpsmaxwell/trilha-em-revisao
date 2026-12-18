# 09/12/2026 · DBeaver e comandos de consulta

**Prioridade da próxima revisão** Aprofundamento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/dbeaver-e-comandos-sql.html) · [HTML do build](../dist/dbeaver-e-comandos-sql.html)

## Conteúdo da aula

A página aborda Conexão ao banco com DBeaver, SELECT, TOP e DISTINCT, Aliases com AS, Ordenação com ORDER BY.

Dois bairros viram três pares quando se considera o tipo de local. DBeaver, alias, ordenação e TOP aparecem no texto, mas o exemplo se concentra em DISTINCT.

**Referências do curso** R76–R77.

**Ressalva registrada na página** Aula 02 provável. O tutorial do DBeaver foi publicado em 09/12, o que favorece esta atribuição em relação a 07/12.

## Exemplo da página

**Dois bairros ou três combinações?**

Se a seleção considerar apenas o bairro, a base fictícia contém dois valores distintos. Se considerar bairro e tipo de local, ela contém três pares. Uma listagem limitada também precisa definir a ordem para tornar previsível quais linhas aparecem primeiro.

| Bairro | Tipo de local |
| --- | --- |
| Primavera | Biblioteca |
| Primavera | Escola |
| Horizonte | Biblioteca |

## Avaliação da imagem

![Três locais de dois bairros são reunidos por bairro ou por bairro e tipo de local.](../public/imagens/aulas/aula-1209.jpg)

Mapa em dois tons e bandejas de resultados mostram dois agrupamentos. Os pictogramas de local da figura não correspondem de forma inequívoca à biblioteca e à escola.

**Legenda atual** Ao selecionar duas colunas, a distinção passa a valer para a combinação inteira, não apenas para o bairro.

## Próximo upgrade

- **Conteúdo e exemplo.** Apresentar um segundo resultado pequeno mostrando a ordenação antes de limitar as linhas. Preservar o exemplo fictício separado da lista do curso.
- **Ilustração e legenda.** Alinhar os pictogramas a uma biblioteca e uma escola ou explicitar na legenda que são genéricos. Adicionar rótulos Bairro e Bairro + tipo.

## Fontes do complemento

- Driver de SQL Server no DBeaver · documentação oficial (inglês). [Fonte](https://dbeaver.com/docs/dbeaver/Database-driver-Microsoft-SQL-Server/)
- TOP e ORDER BY no SQL Server · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/sql/t-sql/queries/top-transact-sql?view=sql-server-ver17)

[Voltar ao índice](README.md)
