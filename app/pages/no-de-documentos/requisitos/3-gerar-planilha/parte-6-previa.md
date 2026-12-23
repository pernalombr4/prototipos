# 6. Prévia da planilha

**Objetivo:** quem monta o fluxo vê as primeiras linhas da planilha antes de salvar o nó.

**Depende de:** 1. O nó com o relatório da categoria.

**Onde vale:** seção "Prévia" do modal do nó Gerar planilha.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, "Ver a proposta completa", nó Gerar planilha, seção "Prévia".

## A prévia (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF731 | Com a origem dos dados escolhida, o modal deve mostrar a seção "Prévia", entre "Dados da planilha" e "Arquivo gerado", com o nome das colunas e até 4 linhas. | Exemplo: o relatório "Faturamento por contrato" mostra 4 colunas. | Importante | Desejável |
| RF732 | A prévia deve mudar a cada mudança de coluna, filtro ou ordem. | Exemplo: remover uma coluna tira a coluna da prévia. | Importante | Desejável |
| RF733 | Abaixo da prévia, o nó deve dizer de onde vêm as linhas e quantas são. | Exemplo: "4 de 6 linhas, com os itens atuais da categoria.". | Desejável | Desejável |
| RF734 | Sem coluna, a prévia deve mostrar "A prévia aparece quando a planilha tem colunas.". | O texto aparece no lugar da tabela. | Desejável | Desejável |
