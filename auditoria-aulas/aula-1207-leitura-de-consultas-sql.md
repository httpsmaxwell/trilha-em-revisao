# 07/12/2026 · Possível revisão de fundamentos de SQL

**Prioridade da próxima revisão** Polimento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/leitura-de-consultas-sql.html) · [HTML do build](../dist/leitura-de-consultas-sql.html)

## Conteúdo da aula

A página aborda Revisão de tabelas, colunas e chaves, Consultas com SELECT.

O contraste entre três atualizações e dois chamados é coerente e preserva o código com zeros à esquerda. A página explicita que o tema da data é incerto.

**Referências do curso** S01, R73–R75, R77 como apoio.

**Ressalva registrada na página** Possível continuidade da Aula 01. Os materiais de fundamentos servem como apoio e a análise não encontrou arquivo datado deste encontro.

## Exemplo da página

**Três registros para dois chamados**

O histórico fictício mostra duas atualizações do chamado 007 e uma do chamado 009. Três é a contagem de eventos. Dois é a contagem de chamados distintos. O código segue como texto para preservar os zeros à esquerda.

| Chamado | Horário | Evento |
| --- | --- | --- |
| 007 | 09h00 | Abertura |
| 007 | 11h30 | Atualização |
| 009 | 13h00 | Abertura |

## Avaliação da imagem

![Três eventos no histórico se ligam a dois chamados, com dois eventos no primeiro.](../public/imagens/aulas/aula-1207.jpg)

Três eventos apontam para dois chamados, sendo dois para o mesmo. É uma representação clara de cardinalidade no exemplo.

**Legenda atual** Contar atualizações produz três eventos. Contar chamados distintos produz dois.

## Próximo upgrade

- **Conteúdo e exemplo.** Explicitar que a tabela é de eventos e que manter os IDs como texto é uma decisão de modelagem do exemplo.
- **Ilustração e legenda.** Manter a imagem e identificar um dos chamados como 007 com um rótulo textual.

## Fontes do complemento

- Chaves e restrições de integridade · Microsoft Learn (inglês). [Fonte](https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints)
- Contagem de linhas e de valores distintos · Microsoft Learn (inglês). [Fonte](https://learn.microsoft.com/en-us/sql/t-sql/functions/count-transact-sql?view=sql-server-ver17)

[Voltar ao índice](README.md)
