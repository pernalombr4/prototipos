# 25. As faixas e a carga das listas de prazo

**Objetivo:** o gestor acompanha nas listas de prazo cada tarefa vencida e cada tarefa com prazo à frente, sem o limite de 7 dias, com a contagem real de cada faixa.

**Onde vale:** os painéis "Vencidas" e "Vencem em breve" de Tarefas › Painel.

**Já existe:** a lista "Vencidas" tem as faixas "Há até 7 dias" e "Há mais de 7 dias", da que venceu há mais tempo à que venceu há menos tempo. A lista "Vencem em breve" vai só até 7 dias, com as faixas "Em até 24 h" e "Em 1 a 7 dias". A contagem de cada faixa conta só as linhas carregadas, cada lista para em 25 tarefas e a lista vazia mostra "Nada por aqui". O clique na linha abre a tarefa.

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## A lista de vencidas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF407 | O painel "Tarefas vencidas" deve listar as abertas vencidas (RN907, linha 2), da que venceu há menos tempo à que venceu há mais tempo. | A 1ª linha é a de prazo mais recente; o número Vencidas abre a mesma lista na ordem inversa. | Importante | Obrigatório |
| RF410 | Se não há tarefa vencida, o painel deve mostrar "Nenhuma tarefa vencida." no lugar da lista. | Exemplo: com Vencidas em 0, o painel mostra a mensagem. | Importante | Obrigatório |

## A lista de próximas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF411 | O painel "Próximas a vencer" deve listar as abertas com prazo de agora em diante, da que vence primeiro à que vence por último, sem limite de 7 dias. | Exemplo: uma tarefa que vence daqui a 20 dias aparece na faixa "Em 8 a 30 dias". | Importante | Obrigatório |
| RF412 | A lista de próximas deve se dividir pelas faixas "Em até 24 h", "Em 1 a 7 dias", "Em 8 a 30 dias" e "Em mais de 30 dias" (RN918), com a contagem de cada faixa no título dela. | A faixa sem tarefa não aparece. | Importante | Obrigatório |
| RF414 | Se não há tarefa aberta com prazo à frente, o painel deve mostrar "Nenhuma tarefa aberta com prazo à frente." no lugar da lista. | Exemplo: um workspace só com tarefas vencidas e sem prazo mostra a mensagem. | Importante | Obrigatório |

## As 2 listas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF418 | A contagem no título de cada faixa das listas de prazo deve contar cada tarefa da faixa, e não só as linhas carregadas na lista. | Exemplo: com 113 vencidas e 15 linhas carregadas, as faixas mostram "Há até 7 dias 33" e "Há mais de 7 dias 80". | Importante | Obrigatório |
| RF415 | Cada lista de prazo deve carregar as tarefas de 15 em 15, conforme o membro rola o painel, e mostrar o total no fim. | Exemplo: com 113 vencidas, o painel abre com 15 e mostra "113 no total" no fim da rolagem. | Importante | Obrigatório |
