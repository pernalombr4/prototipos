# 2. O sorteio na execução do fluxo

**Objetivo:** cada tarefa que o nó com grupo cria nasce com um membro ativo do grupo como responsável, pelo critério do nó, mesmo com várias execuções ao mesmo tempo.

**Depende de:** 1. Atribuir a com grupo no nó.

**Onde vale:** a execução do fluxo do Spaceflow, quando o nó de tarefa cria a tarefa; as Tarefas Rápidas, onde a tarefa criada aparece.

**Protótipo:** https://pernalombr4.github.io/prototipos/distribuicao-de-tarefas/. Na barra do protótipo, "Execução do fluxo" › "20 tarefas" cria 20 tarefas pelo nó, e as Tarefas Rápidas mostram o responsável de cada uma.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN301 | Cada nó com grupo tem o próprio revezamento: o que outro nó distribui não conta. | 2 nós com o mesmo grupo: cada um tem os próprios ciclos. | Obrigatório |
| RN302 | Trocar o grupo do nó recomeça o revezamento. | Nó troca "Embargos Brasil" por "Embargos Hispânicos": a próxima tarefa abre um ciclo novo. | Obrigatório |
| RN303 (em revisão) | Um membro que entra no grupo no meio de um ciclo entra no sorteio a partir do ciclo seguinte. | 8 membros, ciclo com 5 tarefas entregues, entra o 9º: o novo membro recebe a partir do próximo ciclo. | Desejável |

## A tarefa criada pelo nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | Quando a execução do fluxo cria a tarefa num nó com grupo, o sistema deve atribuir a tarefa a 1 membro ativo do grupo pelo critério do nó (RN901 a RN905). | Exemplo: 8 membros ativos, "Revezamento", 16 execuções: cada membro recebe 2 tarefas. | Essencial | Obrigatório |
| RF302 | Se o grupo não tem membro ativo na hora da criação, o sistema deve atribuir a tarefa ao responsável alternativo do nó. | Exemplo: grupo sem membros; as tarefas nascem com o responsável alternativo. | Essencial | Obrigatório |
| RF303 | Se o grupo não tem membro ativo e o nó não tem responsável alternativo, o sistema deve criar a tarefa sem responsável. | A tarefa aparece nas Tarefas Rápidas sem responsável, e a execução do fluxo segue. | Essencial | Obrigatório |
| RF304 | O membro sorteado deve receber o aviso de tarefa atribuída, como quando o nó atribui a um responsável definido. | Exemplo: Ana sorteada recebe o aviso da tarefa. | Importante | Obrigatório |

## O revezamento entre execuções (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF310 | Com "Revezamento", o sistema deve guardar por nó o ciclo, os membros que já receberam nele e quem recebeu a última tarefa, de uma execução para a outra (RN301, RN904, RN905). | Exemplo: 8 membros, 5 execuções hoje e 3 amanhã; ao fim das 8, cada membro recebeu 1. | Essencial | Obrigatório |
| RF311 | Se um membro fica inativo ou sai do grupo no meio do ciclo, o sistema deve tirá-lo do sorteio a partir da próxima tarefa. | Exemplo: membro inativado depois de 3 tarefas do ciclo; o membro não recebe a 4ª nem as seguintes. | Essencial | Obrigatório |
| RF312 | Com "Menos tarefas pendentes", o sistema deve contar as tarefas pendentes de cada membro na hora em que a tarefa é criada e guardar por nó quando cada membro recebeu pela última vez, para o empate (RN903, RN905). | Exemplo: Ana com 1 pendente e Bruno com 4; a tarefa vai para Ana. | Essencial | Obrigatório |

## Execuções ao mesmo tempo (RNF)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RNF301 | Com 2 ou mais execuções do mesmo nó ao mesmo tempo, o "Revezamento" deve manter a diferença de no máximo 1 tarefa entre os membros em cada ciclo. | Exemplo: 80 execuções disparadas juntas num nó com 8 membros ativos; cada membro recebe 10 tarefas. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P301 | Um membro que entra no grupo no meio de um ciclo entra já, recebendo até igualar os outros, ou só no ciclo seguinte? | Produtos | RN303 |
