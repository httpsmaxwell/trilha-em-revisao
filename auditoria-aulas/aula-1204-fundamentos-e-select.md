# 04/12/2026 · Fundamentos relacionais e SELECT

**Prioridade da próxima revisão** Polimento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/fundamentos-e-select.html) · [HTML do build](../dist/fundamentos-e-select.html)

## Conteúdo da aula

A página aborda Banco de dados relacional, Tabelas, linhas, colunas e chaves, SQL para análise de dados, SELECT e FROM.

Duas edições com título igual demonstram a função de uma chave. SELECT e FROM são definidos, mas a tabela exibe somente a origem do caso.

**Referências do curso** R73–R75, R77.

**Ressalva registrada na página** Aula 01 provável, pelos materiais publicados em 03/12. A data de apresentação desse conteúdo é inferida.

## Exemplo da página

**Livros com o mesmo título podem ser registros diferentes**

Em um acervo fictício, duas edições de um livro têm título igual. O identificador distingue cada edição. Se a consulta retornar somente o título, as duas linhas podem parecer iguais, embora as edições sejam registros distintos.

| Código | Título | Edição |
| --- | --- | --- |
| L01 | Atlas das Nuvens | 1ª |
| L02 | Atlas das Nuvens | 2ª |
| L03 | Guia do Céu | 1ª |

## Avaliação da imagem

![Duas edições com a mesma capa aparecem com identificadores distintos no catálogo.](../public/imagens/aulas/aula-1204.jpg)

Dois livros com desenho parecido apontam a linhas de catálogo com identificadores de cores diferentes. A imagem se relaciona diretamente à ideia de chave.

**Legenda atual** O título pode se repetir em edições diferentes. A chave distingue cada registro mesmo quando o título exibido coincide.

## Próximo upgrade

- **Conteúdo e exemplo.** Mostrar abaixo um resultado com duas linhas iguais ao exibir somente Título e outro com Código e Título, ligando a cena ao SELECT.
- **Ilustração e legenda.** Manter a imagem. Acrescentar identificadores em texto nos dois registros para dispensar a dependência exclusiva da cor.

## Fontes do complemento

- Chaves primárias e estrangeiras no SQL Server · Microsoft Learn (inglês). [Fonte](https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints)
- SELECT e ordem lógica das cláusulas · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-transact-sql?view=sql-server-ver17)

[Voltar ao índice](README.md)
