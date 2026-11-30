# 19. Prioridade e Categoria em todas as fontes

**Objetivo:** o gestor vê a prioridade e recorta por categoria fora da fonte "Tarefas rápidas".

**Onde vale:** o painel "Prioridade" e o Filtro de Tarefas › Painel, nas fontes "Todas as tarefas" e "Tarefas agendadas".

**Já existe:** o painel "Prioridade" e o filtro "Categoria" aparecem só na fonte "Tarefas rápidas". Na fonte "Todas as tarefas", que abre marcada, o Filtro tem só Status e Responsável.

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN451 | A prioridade de uma tarefa de Rápidas é o `priority` dela: `urgent` é Urgente, `high` é Alta, `normal` é Normal e `low` é Baixa. | A tarefa do Spaceflow com `priority: high` conta em Alta. | Obrigatório |
| RN452 | A tarefa de Agendadas fica sem prioridade, porque grava `priority: "0"`. | A tarefa da etapa Análise fica fora das colunas e conta em "Tarefas de etapa, sem prioridade". | Obrigatório |
| RN502 | A categoria de uma tarefa de Rápidas é a categoria do item ligado à tarefa, e a de uma tarefa de Agendadas é a categoria do item no fluxo (`item_type_name`). A tarefa de Rápidas sem item fica sem categoria. | Com a categoria "Contratos" escolhida, a tarefa de Rápidas sem item fica fora do painel. | Obrigatório |

## Prioridade e Categoria (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF455 | O painel "Prioridade" deve aparecer também na fonte "Todas as tarefas", com as abertas agora de cada prioridade (RN451) e as abertas sem prioridade (RN452). | Exemplo: em "Todas as tarefas", o painel mostra as prioridades das tarefas de Rápidas e conta a tarefa da etapa Análise em "Tarefas de etapa, sem prioridade". | Importante | Obrigatório |
| RF506 | O filtro "Categoria" deve aparecer também nas fontes "Todas as tarefas" e "Tarefas agendadas", com as categorias das tarefas de Rápidas e de Agendadas (RN502). | Exemplo: na fonte "Tarefas agendadas", escolher "Contratos" deixa só as tarefas das etapas do fluxo de Contratos. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P456 | Na fonte "Tarefas agendadas", nenhuma tarefa tem prioridade (RN452). O painel "Prioridade" aparece com a contagem das sem prioridade ou fica oculto? | produto | Define se RF455 vale também para "Tarefas agendadas" |
