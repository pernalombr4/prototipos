# Requisitos: arquivos no Spaceflow

9 épicos, na ordem de execução. Cada épico vira 1 card `user_story`, com as partes como tarefas. Os épicos 5 e 9 têm 1 documento só, sem tarefas.

Protótipo: https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 23/12/2026.

| Ordem | Épico | O que entrega | MVP | Depende de |
|---|---|---|---|---|
| 1 | [Gerar PDF no Spaceflow](1-gerar-pdf/epico.md) | O nó Gerar PDF com um modelo da categoria e o mapa de variáveis | Sim |  |
| 2 | [Cadastro de chancelas](2-cadastro-de-chancelas/epico.md) | A tela Chancelas em Configurações, com as chancelas do workspace e as dos membros | Partes 1 e 2 |  |
| 3 | [Carimbar arquivos no Spaceflow](3-carimbar-arquivos/epico.md) | O nó Carimbar arquivos, com a chancela do cadastro, a de um membro ou uma imagem | Partes 1 a 3 | 2 e o card "Chancela no centro superior e no centro inferior da página" |
| 4 | [Aprovação com arquivos](4-aprovacao-com-arquivos/epico.md) | Os arquivos na tarefa de aprovação e o que acontece quando o prazo final acaba | Parte 1 |  |
| 5 | [Aprovação: ajustes de tela](5-aprovacao-ajustes-de-tela/REQUISITOS.md) | O aviso na seção Ação e o campo "Vincular um item a esta tarefa?" em Definição da Tarefa. Só tela, com o que o produto já tem |  |  |
| 6 | [Gerar DOCX no Spaceflow](6-gerar-docx/epico.md) | O nó Gerar DOCX e a edição do DOCX na tarefa de aprovação |  | 1 e 4 |
| 7 | [Modelo montado no nó](7-modelo-montado-no-no/epico.md) | O texto escrito no próprio nó, com variáveis, blocos lógicos e tabela de itens |  | 1; 6 para o nó Gerar DOCX |
| 8 | [Gerar planilha no Spaceflow](8-gerar-planilha/epico.md) | O nó Gerar planilha, com o relatório da categoria ou com colunas montadas no nó |  |  |
| 9 | [Juntar arquivos no Spaceflow](9-juntar-arquivos/REQUISITOS.md) | O nó Juntar arquivos, que une arquivos em 1 PDF |  |  |

## As partes de cada épico

| Épico | Partes |
|---|---|
| 1. Gerar PDF no Spaceflow | [1. O nó, o modelo da categoria e o arquivo](1-gerar-pdf/parte-1-o-no-o-modelo-e-o-arquivo.md) · [2. Mapa de variáveis](1-gerar-pdf/parte-2-mapa-de-variaveis.md) · [3. Listas no mapa](1-gerar-pdf/parte-3-listas-no-mapa.md) |
| 2. Cadastro de chancelas | [1. Chancelas do workspace](2-cadastro-de-chancelas/parte-1-chancelas-do-workspace.md) · [2. Chancelas dos membros](2-cadastro-de-chancelas/parte-2-chancelas-dos-membros.md) · [3. Busca, filtros e ordem da lista](2-cadastro-de-chancelas/parte-3-busca-filtros-e-ordem.md) |
| 3. Carimbar arquivos no Spaceflow | [1. O nó e a chancela do workspace](3-carimbar-arquivos/parte-1-o-no-e-a-chancela-do-workspace.md) · [2. Páginas, posição e tamanho](3-carimbar-arquivos/parte-2-paginas-posicao-e-tamanho.md) · [3. Chancela de um membro por variável](3-carimbar-arquivos/parte-3-chancela-de-um-membro.md) · [4. Imagem sem relação com chancela](3-carimbar-arquivos/parte-4-imagem.md) |
| 4. Aprovação com arquivos | [1. Arquivos no nó e na tarefa](4-aprovacao-com-arquivos/parte-1-arquivos-no-no-e-na-tarefa.md) · [2. Quando o prazo final acabar](4-aprovacao-com-arquivos/parte-2-quando-o-prazo-final-acabar.md) |
| 6. Gerar DOCX no Spaceflow | [1. O nó Gerar DOCX](6-gerar-docx/parte-1-o-no-gerar-docx.md) · [2. Editar o DOCX antes de aprovar](6-gerar-docx/parte-2-editar-antes-de-aprovar.md) |
| 7. Modelo montado no nó | [1. O texto com variáveis](7-modelo-montado-no-no/parte-1-o-texto-com-variaveis.md) · [2. Mostrar apenas se](7-modelo-montado-no-no/parte-2-mostrar-apenas-se.md) · [3. Repetir um trecho](7-modelo-montado-no-no/parte-3-repetir-um-trecho.md) · [4. Tabela de itens](7-modelo-montado-no-no/parte-4-tabela-de-itens.md) |
| 8. Gerar planilha no Spaceflow | [1. O nó com o relatório da categoria](8-gerar-planilha/parte-1-relatorio-da-categoria.md) · [2. Filtros dos itens](8-gerar-planilha/parte-2-filtros-dos-itens.md) · [3. Planilha montada no nó](8-gerar-planilha/parte-3-planilha-montada-no-no.md) · [4. 1 linha por registro de uma lista](8-gerar-planilha/parte-4-linha-por-registro.md) · [5. 1 linha por item de uma categoria](8-gerar-planilha/parte-5-linha-por-item.md) · [6. Prévia da planilha](8-gerar-planilha/parte-6-previa.md) · [7. Formato XLS](8-gerar-planilha/parte-7-formato-xls.md) |
