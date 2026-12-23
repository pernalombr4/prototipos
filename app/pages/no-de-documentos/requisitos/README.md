# Requisitos: arquivos no Spaceflow

4 épicos: o MVP e os 3 que completam a proposta. Cada épico vira 1 card `user_story`, com as partes como tarefas. O épico 4 tem 1 documento só, sem tarefas.

Protótipo: https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 23/12/2026. Ele abre no MVP, que é o épico 1; "Ver a proposta completa" mostra também os épicos 2 a 4.

| Ordem | Épico | O que entrega | Depende de |
|---|---|---|---|
| 1 | [MVP: gerar, aprovar e carimbar um PDF no Spaceflow](1-mvp/epico.md) | Tudo o que o protótipo mostra com o botão "MVP" ligado: o nó Gerar PDF, o cadastro de chancelas, o nó Carimbar arquivos e a Aprovação com arquivos, prazo esgotado e ajustes de tela | O card "Chancela no centro superior e no centro inferior da página", para a parte 7 |
| 2 | [Gerar DOCX no Spaceflow](2-gerar-docx/epico.md) | O nó Gerar DOCX, com o formulário do Gerar PDF, e a edição do DOCX na tarefa de aprovação | 1 |
| 3 | [Gerar planilha no Spaceflow](3-gerar-planilha/epico.md) | O nó Gerar planilha, com o relatório da categoria ou com colunas montadas no nó |  |
| 4 | [Juntar arquivos no Spaceflow](4-juntar-arquivos/REQUISITOS.md) | O nó Juntar arquivos, que une arquivos em 1 PDF |  |

## As partes de cada épico

| Épico | Partes |
|---|---|
| 1. MVP: gerar, aprovar e carimbar um PDF no Spaceflow | [1. Gerar PDF: o nó, o modelo e o arquivo](1-mvp/parte-01-gerar-pdf-o-no.md) · [2. Gerar PDF: mapa de variáveis](1-mvp/parte-02-mapa-de-variaveis.md) · [3. Gerar PDF: listas no mapa](1-mvp/parte-03-listas-no-mapa.md) · [4. Chancelas do workspace](1-mvp/parte-04-chancelas-do-workspace.md) · [5. Chancelas dos membros](1-mvp/parte-05-chancelas-dos-membros.md) · [6. Carimbar arquivos: o nó e a chancela do workspace](1-mvp/parte-06-carimbar-o-no.md) · [7. Carimbar arquivos: páginas, posição e tamanho](1-mvp/parte-07-paginas-posicao-e-tamanho.md) · [8. Carimbar arquivos: chancela de um membro por variável](1-mvp/parte-08-chancela-por-variavel.md) · [9. Aprovação: ajustes de tela](1-mvp/parte-09-ajustes-de-tela.md) · [10. Aprovação: arquivos no nó e na tarefa](1-mvp/parte-10-arquivos-na-aprovacao.md) · [11. Aprovação: quando o prazo final acabar](1-mvp/parte-11-prazo-final.md) · [12. Carimbar arquivos: imagem sem relação com chancela](1-mvp/parte-12-imagem.md) · [13. Chancelas: busca, filtros e ordem da lista](1-mvp/parte-13-busca-filtros-e-ordem.md) · [14. Modelo no nó: o texto com variáveis](1-mvp/parte-14-texto-com-variaveis.md) · [15. Modelo no nó: mostrar apenas se](1-mvp/parte-15-mostrar-apenas-se.md) · [16. Modelo no nó: repetir um trecho](1-mvp/parte-16-repetir-um-trecho.md) · [17. Modelo no nó: tabela de itens](1-mvp/parte-17-tabela-de-itens.md) |
| 2. Gerar DOCX no Spaceflow | [1. O nó Gerar DOCX](2-gerar-docx/parte-1-o-no-gerar-docx.md) · [2. Editar o DOCX antes de aprovar](2-gerar-docx/parte-2-editar-antes-de-aprovar.md) |
| 3. Gerar planilha no Spaceflow | [1. O nó com o relatório da categoria](3-gerar-planilha/parte-1-relatorio-da-categoria.md) · [2. Filtros dos itens](3-gerar-planilha/parte-2-filtros-dos-itens.md) · [3. Planilha montada no nó](3-gerar-planilha/parte-3-planilha-montada-no-no.md) · [4. 1 linha por registro de uma lista](3-gerar-planilha/parte-4-linha-por-registro.md) · [5. 1 linha por item de uma categoria](3-gerar-planilha/parte-5-linha-por-item.md) · [6. Prévia da planilha](3-gerar-planilha/parte-6-previa.md) · [7. Formato XLS](3-gerar-planilha/parte-7-formato-xls.md) |
