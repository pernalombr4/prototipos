# 4. Prévia das tarefas

**Objetivo:** quem monta o fluxo vê, antes de salvar, quais tarefas de um item o nó pega e quais recusa.

**Depende de:** 1. O nó e Ler várias tarefas.

**Onde vale:** modal "Operações de tarefas", seção Prévia.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/

## Prévia (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF881 | O modal deve ter a seção Prévia, com o título "Tarefas do item <referência> agora" e as tarefas desse item, cada uma com o tipo, o responsável e o prazo. | Exemplo: "Tarefas do item PND-0142 agora" lista 6 tarefas. | Desejável | Opcional |
| RF882 | Cada tarefa da prévia deve mostrar o que o nó faz com a tarefa: "Entra no nó", "Fica de fora", "Só responsável e prazo" ou "Recusada", com o motivo da recusa (RN951, RN952). | Exemplo: a aprovação esperada mostra "Recusada" e "O fluxo Avaliação de 90 dias espera esta tarefa.". | Desejável | Opcional |
| RF883 | O topo da prévia deve resumir a operação, como "Exclui 3 tarefas" e "2 recusadas", ou mostrar "Nenhuma tarefa atende aos filtros.". | Trocar a operação para Atualizar muda o resumo para "Atualiza 3 tarefas". | Desejável | Opcional |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P881 | A prévia usa qual item: o do último disparo do fluxo ou um item escolhido pela pessoa? | produto | O RF881. |
