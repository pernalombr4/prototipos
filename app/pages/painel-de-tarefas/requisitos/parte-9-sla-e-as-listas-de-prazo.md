# 9. SLA e as listas de prazo

**Objetivo:** o gestor vê num gráfico só a situação do prazo das abertas e das concluídas, e acompanha numa lista o que venceu por último e o que vence a seguir.

**Depende de:** 3. Os 4 números.

**Onde vale:** os painéis "SLA", "Tarefas vencidas" e "Próximas a vencer" de Tarefas › Painel, numa linha depois dos números.

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado. Troque o seletor do SLA e role as 2 listas.

## SLA (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF402 | Em "Abertas agora", o painel deve mostrar 1 coluna por situação da aberta, na ordem Vencida, A vencer, No prazo e Sem prazo (RN907, linhas 1 a 4), com o total em cima de cada coluna. | Exemplo: 4 colunas com 78, 40, 30 e 26. | Importante | Obrigatório |
| RF404 | Cada coluna do SLA deve ter a cor da situação: Vencida e Atrasada em vermelho, A vencer em amarelo, No prazo em verde e Sem prazo em cinza. | As cores são as do protótipo. | Desejável | Desejável |
| RF405 | O clique numa coluna deve abrir a lista daquela situação: as abertas pelo prazo e as concluídas da conclusão mais recente à mais antiga. | Exemplo: o clique em A vencer abre a lista "Abertas agora · A vencer" com as 40. | Importante | Obrigatório |

## Tarefas vencidas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF408 | A lista de vencidas deve se dividir pelas faixas "Há até 7 dias" e "Há mais de 7 dias" (RN918), com a contagem de cada faixa no título dela. | Exemplo: "Há até 7 dias 33" e "Há mais de 7 dias 80". | Importante | Obrigatório |
| RF409 | Cada linha da lista de vencidas deve mostrar o nome da tarefa, os responsáveis e "venceu há <tempo>", em vermelho. | Exemplo: "Revisar contrato", "Ana Souza", "venceu há 2 d". | Importante | Obrigatório |

## Próximas a vencer (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF413 | Cada linha da lista de próximas deve mostrar o nome da tarefa, os responsáveis e "em <tempo>", com o tempo na cor de alerta na faixa "Em até 24 h". | Exemplo: "Aprovar proposta", "Jurídico", "em 5 h" em amarelo. | Importante | Obrigatório |

## As 2 listas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF416 | O clique numa linha de cada lista de prazo deve abrir a tarefa na tela de origem dela: a tarefa de Agendadas em Tarefas › Agendadas, e a de Rápidas em Tarefas › Rápidas. | Exemplo: "Revisar contrato", de Rápidas, abre em Tarefas › Rápidas. | Importante | Obrigatório |
