# 6. Filtros

**Objetivo:** a pessoa filtra o tempo por faturável, ordena as linhas da grade e esconde as tarefas concluídas e os
fins de semana.

**Depende de:** 1. Grade da semana; 5. Visualização Lançamentos.

**Onde vale:** os filtros "Faturável", "Ordenar" e "Exibir" da faixa abaixo das abas, na aba "Meu timesheet".

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet, Fase "Fase 2", menu Tarefas › Timesheet, filtros à
direita do botão do período.

## Faturável (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF295 | O filtro "Faturável" deve oferecer "Todos", "Somente faturáveis" e "Somente não faturáveis", e abrir em "Todos". | Sem escolha, o botão mostra "Faturável". | Importante | Obrigatório |
| RF296 | Com "Somente faturáveis" ou "Somente não faturáveis", o botão deve mostrar a opção escolhida, em destaque. | Com "Somente faturáveis", o botão mostra "Somente faturáveis" no tom do texto principal. | Importante | Obrigatório |
| RF297 | O filtro "Faturável" deve valer na grade e em "Lançamentos": as células, as linhas e os totais do dia, da linha e do período somam só os lançamentos que passam no filtro. | Exemplo: semana de 30/11 com "Somente faturáveis" mostra 2 linhas e o total "5h 30m". | Importante | Obrigatório |

## Ordenar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF298 | Na grade, o filtro "Ordenar" deve oferecer "Data de adição", "Nome da tarefa" e "Tempo registrado", e abrir em "Data de adição". | Em "Lançamentos", o filtro "Ordenar" não aparece. | Importante | Obrigatório |
| RF299 | "Data de adição" deve ordenar as linhas pelo lançamento mais antigo do período, com a linha adicionada sem tempo no fim, na ordem em que entrou. | A linha da tarefa com lançamento na segunda, 09:00, vem primeiro. | Importante | Obrigatório |
| RF300 | "Nome da tarefa" deve ordenar as linhas pelo nome, de A a Z, e "Tempo registrado", pelo total da linha, do maior para o menor. | Com "Tempo registrado", a linha de 3h 35m vem antes da de 2h 5m. | Importante | Desejável |
| RF301 | Em cada ordem, a linha "Sem tarefa" deve ficar por último. | Com "Nome da tarefa", "Sem tarefa" fica depois de "Validar dados do contrato de locação". | Importante | Obrigatório |

## Exibir (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF302 | Na grade, o filtro "Exibir" deve oferecer "Ocultar tarefas concluídas" e, com colunas por dia e período de mais de 1 dia, "Ocultar fins de semana". | Na semana, o filtro mostra as 2 opções; no mês, só "Ocultar tarefas concluídas". | Importante | Obrigatório |
| RF303 | "Ocultar tarefas concluídas" deve tirar da grade as linhas de tarefa concluída, salvo a linha com o timer da pessoa rodando; a linha "Sem tarefa" fica. | Marcado, "Validar dados do contrato de locação", concluída, sai da grade. | Importante | Obrigatório |
| RF304 | "Ocultar fins de semana" deve tirar as colunas de sábado e domingo e começar marcado. | A semana de 30/11 abre com as colunas de segunda a sexta. | Importante | Obrigatório |
| RF305 | Com "Ocultar tarefas concluídas" marcado, o botão "Exibir" deve aparecer em destaque. | Marcar a opção muda o tom do botão para o do texto principal. | Desejável | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P295 | Com "Ocultar fins de semana" marcado e tempo no sábado, o total da linha e o total do período somam o sábado, que fica fora das colunas? No protótipo, somam. | produto | Sem somar, os totais seguem as colunas à mostra |
| P296 | No protótipo, o dia único de sábado fica sem coluna quando "Ocultar fins de semana" está marcado, e a opção não aparece no "Exibir" para desmarcar. O dia único mostra o sábado? | produto | Mostrando, o dia único ignora "Ocultar fins de semana" |
| P297 | Em "Lançamentos", o protótipo mostra "Ocultar fins de semana", mas a lista continua com os dias de sábado e domingo. A opção vale na lista? | produto | Valendo, a lista esconde os grupos de sábado e domingo |
