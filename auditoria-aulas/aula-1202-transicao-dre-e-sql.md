# 02/12/2026 · Fechamento da DRE e ambiente SQL

**Prioridade da próxima revisão** Aprofundamento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/transicao-dre-e-sql.html) · [HTML do build](../dist/transicao-dre-e-sql.html)

## Conteúdo da aula

A página aborda Power BI avançado: apresentação do projeto DRE, SQL: instalação de SQL Server e SQL Server Management Studio (SSMS), Download e restauração de ContosoRetailDW.

O complemento distingue arquivo .bak, mecanismo e cliente. A transição é registrada uma vez e a DRE aparece no contexto inicial. A ilustração cobre só a metade SQL.

**Referências do curso** R70–R72.

**Ressalva registrada na página** Encontro de transição entre Power BI avançado e SQL. A apresentação de DRE e a preparação do ambiente aparecem em um único registro.

## Exemplo da página

**Um ambiente de prática com três componentes**

Em um ambiente fictício de revisão, o arquivo de backup é a origem da cópia. Depois da restauração, a base aparece na lista de bancos da instância. O arquivo original continua sendo um backup e a base restaurada é o objeto que recebe consultas.

| Componente | Papel no ambiente |
| --- | --- |
| Arquivo .bak | Contém o backup da base |
| SQL Server | Restaura o backup e processa consultas |
| SSMS | Oferece a interface para conectar e administrar |

## Avaliação da imagem

![Um arquivo de backup é restaurado e dá origem a uma base consultável por um programa cliente.](../public/imagens/aulas/aula-1202.jpg)

Arquivo selado, servidor e computador conectado mostram o ambiente de restauração. O cilindro repetido na tela pode sugerir uma segunda cópia local.

**Legenda atual** O arquivo de backup continua como cópia de origem. As consultas são feitas na base restaurada na instância.

## Próximo upgrade

- **Conteúdo e exemplo.** Dar um exemplo curto da passagem do relatório para a tabela que o sustenta. Dizer claramente que o cliente representa o acesso ao mesmo banco.
- **Ilustração e legenda.** Manter a sequência e identificar arquivo, motor e cliente. Considerar uma pequena vinheta da matriz da DRE apenas se houver espaço.

## Fontes do complemento

- Backup e restauração de uma base de teste com SSMS · Microsoft Learn (inglês). [Fonte](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/quickstart-backup-restore-database?view=sql-server-ver17)

[Voltar ao índice](README.md)
