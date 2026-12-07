# 5. Nó Atualizar do Spaceflow

**Objetivo:** quem monta o fluxo escolhe, no nó que atualiza o item, se a regra de bloqueio faz o nó falhar ou se o nó
ignora a regra. A execução registra no log o que aconteceu.

**Depende de:** 1. As regras de bloqueio; 2. Cobrança na gravação do item.

**Onde vale:** Spaceflow › editor do fluxo › nó Operações CRUD › Atualizar, painel do nó; log da execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas, Épico › Bloqueio por tarefas, "Ir para" ›
"Abrir o nó Atualizar no Spaceflow".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN851 | O nó Atualizar só falha pela regra de bloqueio quando a gravação dele aciona uma regra ativa da categoria. Sem regra ativa acionada, o nó grava o item como hoje, com "Falhar o nó" ou "Ignorar a regra neste nó". | Num workspace sem regra de bloqueio, o fluxo que leva a DEM-4109 a Em produção grava o item, com 2 Tarefas Rápidas abertas. | Obrigatório |

## A seção do nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF851 | O nó Atualizar deve ter a seção "Bloqueio por tarefas", abaixo de Campos da Ação, com o campo "Quando uma regra de bloqueio segurar o item" e as opções "Falhar o nó" e "Ignorar a regra neste nó". | Exemplo: o nó novo abre com "Falhar o nó" escolhido. | Essencial | Obrigatório |
| RF860 | Os nós Atualizar salvos antes da entrega devem abrir com "Falhar o nó" escolhido. | Exemplo: um fluxo criado antes da entrega leva a DEM-4109 a Em produção. Depois que alguém cria a regra "Em produção exige as tarefas concluídas", a execução termina com erro conforme RN851. | Essencial | Obrigatório |
| RF852 | Cada opção deve ter o "?" com a explicação que está no protótipo. | Exemplo: o "?" de "Ignorar a regra neste nó" diz que o nó grava o item e o log registra a regra ignorada. | Importante | Desejável |
| RF853 | Quando os Campos da Ação levam um campo a um valor que alguma regra ativa da categoria do nó cobra, a seção deve mostrar "Este nó pode acionar a regra: <nome>" e "Os Campos da Ação levam <campo> para <opção>." | Exemplo: o nó que leva o Status para Em produção mostra a regra "Em produção exige as tarefas concluídas". | Importante | Desejável |
| RF854 | Quando a regra é desativada ou os Campos da Ação deixam de levar o campo a um valor cobrado, o aviso deve sumir. | Exemplo: desativar a regra Em produção tira o aviso do nó. | Importante | Desejável |
| RF855 | A seção deve ter o atalho "Configure as regras em Tarefas Rápidas › Regras.", que abre o painel das regras. | Exemplo: o atalho abre Tarefas › Rápidas com o painel na aba "Bloqueio por tarefas". | Desejável | Opcional |

## A execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF856 | Com "Falhar o nó", quando o servidor recusa a gravação pela regra, a execução deve terminar com erro, sem gravar o item. | Exemplo: o fluxo que leva a DEM-4109 a Em produção, com 2 Tarefas Rápidas abertas, termina com erro; o Status não muda. | Essencial | Obrigatório |
| RF857 | Com "Falhar o nó", o log da execução deve listar as regras atendidas e as Tarefas Rápidas que seguram o item, com nome, status e responsável. | Exemplo: o log mostra "Em produção exige as tarefas concluídas" e as 2 tarefas. | Essencial | Obrigatório |
| RF858 | Com "Ignorar a regra neste nó", o nó deve gravar o item mesmo com Tarefa Rápida que segura. | Exemplo: o fluxo grava a DEM-4109 em Em produção com 2 Tarefas Rápidas abertas. | Essencial | Obrigatório |
| RF859 | Com "Ignorar a regra neste nó", o log da execução deve registrar o nome de cada regra ignorada. | Exemplo: o log da execução nomeia "Em produção exige as tarefas concluídas". | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P852 | Os outros nós que gravam o item também ganham a opção, ou seguem a cobrança sem escolha? | produto e time técnico | Novos requisitos para cada nó. |
| P853 | Depois da falha do nó, o fluxo para ou segue pelo caminho de erro do nó? | produto e time técnico | O RF856. |
