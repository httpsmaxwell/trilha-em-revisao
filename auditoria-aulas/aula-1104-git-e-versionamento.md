# 04/11/2026 · Git e versionamento

**Prioridade da próxima revisão** Correção prioritária

**Página avaliada** [Prévia local](http://127.0.0.1:4175/git-e-versionamento.html) · [HTML do build](../dist/git-e-versionamento.html)

## Conteúdo da aula

A página aborda Diferença entre Git e GitHub, Instalação, configuração e autenticação, Git status, add, commit e log, Branches, merge e conflitos, Rebase, stash, tags e recuperação.

O exemplo de preparação parcial está correto e separa edição, preparação e commit. A expressão “planilha” pode fazer o leitor imaginar um arquivo binário diretamente comparável no Git.

**Referências do curso** R44–R46.

## Exemplo da página

**Duas correções em uma planilha de indicadores**

Em um projeto fictício, a pessoa responsável ajusta a definição de faturamento e prepara a alteração no Git. Depois, muda o rótulo de um gráfico sem preparar essa segunda edição. O commit registra a definição corrigida. A revisão visual continua disponível para um commit separado.

| Mudança | Área de preparação | Próximo commit |
| --- | --- | --- |
| Definição de faturamento | Preparada | Incluída |
| Rótulo do gráfico | Ainda em edição | Permanece fora |

## Avaliação da imagem

![Duas alterações aparecem na área de trabalho, mas só uma segue para a preparação e o histórico.](../public/imagens/aulas/aula-1104.jpg)

O fluxo inferior representa seleção e registro de uma mudança. A ramificação em destaque no alto compete com a explicação de preparação e pode parecer parte da mesma operação.

**Legenda atual** O commit registra o conteúdo preparado. A outra alteração continua em edição até integrar um próximo commit.

## Próximo upgrade

- **Conteúdo e exemplo.** Nomear o artefato versionado como arquivo textual que define o indicador. Indicar os três estados com um encadeamento curto de status, add e commit.
- **Ilustração e legenda.** Reduzir o relevo da ramificação ou removê-la da cena. Deixar a alteração do rótulo visivelmente retida na área de edição.

## Fontes do complemento

- Tutorial oficial do Git · Git (inglês). [Fonte](https://git-scm.com/docs/gittutorial)
- Como funciona git revert · Git (inglês). [Fonte](https://git-scm.com/docs/git-revert)

[Voltar ao índice](README.md)
