# 30/10/2026 · Fechamento de Power Query

**Prioridade da próxima revisão** Aprofundamento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/fechamento-de-power-query.html) · [HTML do build](../dist/fechamento-de-power-query.html)

## Conteúdo da aula

A página aborda Revisão de ETL no Power Query, Aplicação do Power Query em projetos.

A soma 120 + 80 = 200 é coerente e o problema Qtde versus Quantidade é concreto. O quadro descreve cabeçalhos recebidos, mas a linha final já mostra o cabeçalho padronizado.

**Referências do curso** R42–R43.

**Ressalva registrada na página** Data da gravação e vínculo com o fechamento estimados. O título cita 30/11 e a publicação ocorreu em 03/11.

## Exemplo da página

**A atualização de novembro**

Um relatório fictício reunia 120 linhas de outubro. Em novembro, o novo arquivo tem 80 linhas, mas chega com o cabeçalho Qtde no lugar de Quantidade. A preparação padroniza esse nome antes de anexar os arquivos. O acumulado esperado passa a 200 linhas, com a coluna de quantidade preenchida nas duas origens.

| Origem | Linhas | Cabeçalho recebido |
| --- | --- | --- |
| Outubro | 120 | Quantidade |
| Novembro | 80 | Qtde |
| Acumulado padronizado | 200 | Quantidade |

## Avaliação da imagem

![Dois arquivos mensais passam pela padronização do cabeçalho antes de serem anexados.](../public/imagens/aulas/aula-1030.jpg)

Duas pilhas entram em uma máquina e saem em um único conjunto. As formas dos cabeçalhos sugerem normalização, sem mostrar a mudança de nomes.

**Legenda atual** Padronizar o nome da coluna antes do append preserva o campo de quantidade nas duas origens.

## Próximo upgrade

- **Conteúdo e exemplo.** Separar no quadro coluna recebida e coluna após padronização. Mostrar o risco dos nulos caso o append ocorra antes da renomeação.
- **Ilustração e legenda.** Manter o desenho com rótulos de entrada e saída junto à figura. Identificar os dois meses e o nome comum de coluna.

## Fontes do complemento

- Parâmetros de consulta · Microsoft Learn (inglês). [Fonte](https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)
- Atualização dos dados no Power BI · Microsoft Learn. [Fonte](https://learn.microsoft.com/pt-br/power-bi/connect-data/refresh-data)

[Voltar ao índice](README.md)
