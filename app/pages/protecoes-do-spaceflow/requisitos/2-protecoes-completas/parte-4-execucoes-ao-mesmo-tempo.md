# 4. Execuções ao mesmo tempo: limite cheio, item, prazo e Timer

**Objetivo:** quem configura o fluxo decide o que acontece com a execução nova quando todas as vagas estão ocupadas, deixa só uma execução por item de cada vez, dá um prazo para a espera na fila e diz o que o Timer faz quando o horário chega com a execução anterior em andamento.

**Depende de:** 1. Índice, restaurar recomendadas e unidade de tempo; 2. Ignoradas e retidas na aba Execuções.

**Onde vale:** o grupo Execuções ao mesmo tempo da aba Proteções; o disparo do fluxo; a aba Execuções.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "Completa" na barra de baixo; "Gatilho" troca entre Ações de Itens e Timer.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Status da execução segurada (RN007)**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 7 | Ficou na fila além do prazo | Ignorada | "Expirou na fila" |
| 11 | Substituída por uma execução mais nova | Interrompida | "Substituída por uma execução mais nova" |

## Quando o limite estiver cheio (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF032 | A regra deve ter o campo "Quando o limite estiver cheio" com "A nova espera a vez", "A nova é ignorada" e "A mais antiga para". | Com "A mais antiga para", a execução mais antiga em andamento termina "Interrompida" (RN007 linha 11) e a nova começa. | Importante | Desejável |
| RF033 | Com o gatilho Ações de Itens, o grupo deve ter a regra "Uma execução por item de cada vez". | Ligada, o 2º disparo do mesmo item espera a execução anterior do item terminar. | Importante | Desejável |
| RF034 | O grupo deve ter a regra "Prazo para esperar na fila", com o número e a unidade de tempo. | Ligada com 24 horas, a execução que passa 24 horas na fila termina "Ignorada" com "Expirou na fila" (RN007 linha 7). | Importante | Desejável |

## Timer com a execução anterior em andamento (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF035 | Com o gatilho Timer, o grupo deve ter o campo "Horário com a execução anterior em andamento" com "Rodar junto", "Pular o horário" e "Esperar a anterior". | "Rodar junto" mantém o comportamento de hoje. | Importante | Desejável |
| RF036 | Quando o Timer chega com a anterior em andamento e a opção é "Pular o horário", o sistema deve registrar o horário como Ignorada. | Timer de hora em hora com execução de 70 minutos: o horário seguinte aparece "Ignorada". | Importante | Desejável |
| RF037 | Quando o Timer chega com a anterior em andamento e a opção é "Esperar a anterior", o sistema deve iniciar a nova execução logo depois que a anterior terminar. | A nova execução começa no minuto em que a anterior termina. | Importante | Desejável |
