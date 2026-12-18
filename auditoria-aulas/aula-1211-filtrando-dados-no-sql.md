# 11/12/2026 · Filtros em SQL

**Prioridade da próxima revisão** Polimento

**Página avaliada** [Prévia local](http://127.0.0.1:4175/filtrando-dados-no-sql.html) · [HTML do build](../dist/filtrando-dados-no-sql.html)

## Conteúdo da aula

A página aborda WHERE e operadores de comparação, AND, OR, NOT e uso de parênteses, BETWEEN, IN e NOT IN, LIKE e curingas, IS NULL, filtros em textos e datas.

O caso de limite final exclusivo usa 30/09 23h59, 01/10 00h00 e um NULL. O texto esclarece efeitos de BETWEEN e da lógica de três valores.

**Referências do curso** R78–R81.

**Ressalva registrada na página** Divergência no título da gravação. O título cita 11/11 e os demais materiais apontam para 11/12.

## Exemplo da página

**Último momento de setembro**

Um recorte de setembro inclui registros a partir de 01/09 às 00h e anteriores a 01/10 às 00h. Um registro com data ausente fica fora desse recorte e pode ser contabilizado separadamente com IS NULL.

| Registro | Data e hora | No recorte de setembro |
| --- | --- | --- |
| E10 | 30/09, 23h59 | Sim |
| E11 | 01/10, 00h00 | Não |
| E12 | NULL | Não |

## Avaliação da imagem

![Dois registros ficam em lados diferentes da virada do mês, e o registro sem data fica separado.](../public/imagens/aulas/aula-1211.jpg)

A ponte delimita um evento incluído, outro excluído e um cartão sem data em compartimento separado. Os símbolos reforçam a leitura sem depender apenas de cor.

**Legenda atual** O recorte inclui os horários anteriores ao início do mês seguinte. Registros sem data podem ser tratados à parte.

## Próximo upgrade

- **Conteúdo e exemplo.** Definir o intervalo em uma linha com as duas datas e esclarecer que o limite compara a data real, junto do horário quando houver.
- **Ilustração e legenda.** Manter a imagem e identificar o portão como início de 01/10 em texto acessível.

## Fontes do complemento

- Condições de pesquisa e operadores · Microsoft Learn (inglês). [Fonte](https://learn.microsoft.com/en-us/sql/t-sql/queries/search-condition-transact-sql)
- NULL e resultado desconhecido · Microsoft Learn (inglês). [Fonte](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/null-and-unknown-transact-sql?view=sql-server-ver15)

[Voltar ao índice](README.md)
