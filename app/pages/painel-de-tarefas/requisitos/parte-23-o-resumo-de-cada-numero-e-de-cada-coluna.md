# 23. O resumo de cada número e de cada coluna

**Objetivo:** o gestor lê no resumo o detalhe que o número não mostra: as faixas, a origem, o período anterior e a divisão pela situação do prazo.

**Depende de:** 22. O resumo do recorte.

**Onde vale:** o resumo da lista que cada número e cada coluna de Tarefas › Painel abre.

**Já existe:** a lista lateral não tem resumo.

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN452 | A tarefa de Agendadas fica sem prioridade, porque grava `priority: "0"`. | A tarefa da etapa Análise fica fora das colunas e conta em "Tarefas de etapa, sem prioridade". | Obrigatório |
| RN501 | A tabela a seguir define a origem de cada tarefa. Política: Única. | Linha 2: a tarefa que o nó do Spaceflow criou é "Criada por fluxo". | Obrigatório |

| Linha | Tarefa | Condição | Origem |
|---|---|---|---|
| 1 | de Rápidas | `node_execution` vazio | Criada manualmente |
| 2 | de Rápidas | `node_execution` preenchido | Criada por fluxo |
| 3 | de Agendadas | cada tarefa | Criada por fluxo |

## Os números (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF111 | O resumo de Vencidas deve mostrar que parte das abertas está vencida, quantas venceram há mais de 7 dias e há até 7 dias (RN918) e quantas foram criadas manualmente e por fluxo. | Exemplo: "Das abertas" 65%, "Há mais de 7 dias" 80, "Há até 7 dias" 33, "Criadas manualmente" 20, "Criadas por fluxo" 93. | Importante | Obrigatório |
| RF112 | O resumo de A vencer deve mostrar quantas vencem em até 24 h e em 1 a 7 dias (RN918) e quantas foram criadas manualmente e por fluxo. | Exemplo: "Em até 24 h" 5, em amarelo quando passa de 0, e "Em 1 a 7 dias" 22. | Importante | Obrigatório |
| RF113 | O resumo de Concluídas no prazo deve mostrar quantas terminaram no prazo, quantas terminaram com atraso, quantas concluídas tinham prazo e a parte concluída no prazo do período anterior (RN915). | Exemplo: "No prazo" 24, "Atrasada" 8 em destaque, "Concluídas com prazo" 32, "Período anterior" 81%. Em "Todo o período", o período anterior mostra "-". | Importante | Obrigatório |
| RF114 | O resumo de Tempo médio de conclusão deve mostrar a mediana, o tempo em que 90% das tarefas terminaram, o maior tempo, quantas tarefas foram medidas e quantas foram criadas manualmente e por fluxo. | Exemplo: "Mediana" 36 min, "90% em até" 3 d, "Maior" 21 d, "Tarefas medidas" 40. | Importante | Obrigatório |
| RF356 | O resumo de Abertas deve mostrar quantas estão em cada status aberto (RN903), quantas estão em cada situação de prazo de aberta (RN907, linhas 1 a 4) e quantas foram criadas manualmente e por fluxo. | Exemplo: "Pendente" 90, "Em andamento" 70, "Bloqueada" 14, "Vencida" 78, "A vencer" 40, "No prazo" 30, "Sem prazo" 26. | Importante | Obrigatório |
| RF357 | O resumo de Concluídas deve mostrar as concluídas do período anterior (RN915), as criadas no período, quantas terminaram no prazo, com atraso e sem prazo, e quantas foram criadas manualmente e por fluxo. | Exemplo: "Período anterior" 110, "Criadas no período" 140, "No prazo" 70, "Atrasada" 30, "Sem prazo" 25. Em "Todo o período", o período anterior mostra "-". | Importante | Obrigatório |

## As colunas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF160 | O resumo da lista de uma coluna deve mostrar o nome do status em cada tela, o total e a divisão pela situação do prazo (RN907), com o número e a porcentagem de cada situação. | Exemplo: "Pendente em Rápidas, Aguardando em Agendadas" 52; "Vencida" 20, 38%; "A vencer" 18, 35%. | Importante | Obrigatório |
| RF406 | O resumo da lista de uma coluna deve mostrar o total do seletor escolhido e cada situação com o número e a porcentagem, com a situação clicada em destaque. | Exemplo: "Abertas agora" 174; "A vencer" 40 · 23% em destaque. | Importante | Obrigatório |
| RF454 | O resumo da lista de uma prioridade deve mostrar cada prioridade com o número e a porcentagem, a clicada em destaque, a situação do prazo das tarefas da lista (RN907, linhas 1 a 4) e quantas tarefas abertas ficaram sem prioridade (RN452). | Exemplo: "Urgente" 3 · 2% em destaque, "Vencida" 1, "Tarefas de etapa, sem prioridade" 17. | Importante | Obrigatório |
