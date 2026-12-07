# 3. Excluir tarefas

**Objetivo:** quem monta o fluxo manda para a lixeira as tarefas que a busca achou, de uma vez.

**Depende de:** 1. O nó e Ler várias tarefas.

**Onde vale:** modal "Operações de tarefas › Excluir".

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN851 | A tarefa excluída pelo nó vai para a lixeira de tarefas, de onde dá para restaurar. | A tarefa excluída no encerramento de PND-0142 aparece na lixeira. | Obrigatório |

## Excluir (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF851 | A ajuda da operação "Excluir" deve ser "Manda as tarefas para a lixeira, de onde dá para restaurar. A tarefa que um fluxo está esperando fica de fora.". | A ajuda aparece ao escolher Excluir. | Importante | Obrigatório |
| RF852 | Quando o nó executa, a execução deve mandar para a lixeira cada tarefa achada, conforme a RN951 e a RN851. | Exemplo: Status Pendente, Em andamento e Bloqueada em PND-0142; 3 tarefas vão para a lixeira, e as 2 esperadas por um fluxo ficam. | Essencial | Obrigatório |
| RF853 | Com "Excluir", o painel Variáveis de Saída deve listar "Tarefas", "Quantidade" e "Recusadas" (RN953). | Exemplo: "Recusadas" traz a aprovação esperada pelo fluxo "Avaliação de 90 dias". | Essencial | Obrigatório |
