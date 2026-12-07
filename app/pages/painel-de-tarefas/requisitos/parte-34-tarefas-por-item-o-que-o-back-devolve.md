# 34. Tarefas por item: o que o back devolve

**Objetivo:** a agregação do painel devolve, por item, as tarefas de Rápidas e de Agendadas, com o título de cada item e a contagem das tarefas sem item.

**Onde vale:** a agregação que monta os números, as barras e as listas de Tarefas › Painel.

**Já existe:** a agregação separa por item (`breakdown: item`) e filtra por item (`itemId`) só as tarefas de Rápidas. Cada entrada traz a referência e a categoria do item, sem o título, e a entrada das tarefas sem item sai da resposta.

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN751 | O item de uma tarefa de Agendadas é o item no fluxo da categoria a que a tarefa pertence. | A tarefa da etapa Análise do item "Impressora parada no TI" conta na fila desse item. | Obrigatório |

## A agregação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF751 | A separação por item deve contar as tarefas de Rápidas e as de Agendadas (RN751) na mesma entrada de cada item. | Exemplo: o item com 2 tarefas de Rápidas e 1 da etapa Análise tem 3 tarefas. | Essencial | Obrigatório |
| RF752 | O filtro por item deve valer também para as tarefas de Agendadas, em cada número, barra e lista do painel. | Exemplo: com o item "Impressora parada no TI", a lista de Vencidas traz a tarefa vencida da etapa Análise desse item. | Essencial | Obrigatório |
| RF753 | Cada entrada da separação por item deve trazer o título do item, além da referência e da categoria. | Exemplo: a entrada do item traz "Impressora parada no TI", a referência e "Chamados de TI". | Essencial | Obrigatório |
| RF754 | A separação por item deve trazer a contagem das tarefas sem item, separada das entradas dos itens. | Exemplo: com 95 tarefas sem item no recorte, a resposta traz 95 para "Sem item". | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI701 | `POST /ws/tasks/analytics` | Deve ler o item de cada tarefa de `/c-flow-item-tasks` no item do fluxo da categoria a que a tarefa pertence, com a fonte "Tarefas agendadas" e com "Todas as tarefas". Hoje `breakdown: item` e `itemId` valem só para as tarefas de Rápidas. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P751 | Qual campo é o título do item em cada categoria: o campo que a tela do item mostra no cabeçalho? | time de back | Define o que RF753 devolve |
