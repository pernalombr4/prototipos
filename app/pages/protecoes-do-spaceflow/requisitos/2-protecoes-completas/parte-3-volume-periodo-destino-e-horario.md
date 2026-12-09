# 3. Volume: período, destino do excesso e horário

**Objetivo:** quem configura o fluxo escolhe o período do limite de execuções, decide se o que passa do limite espera na fila, é ignorado ou fica retido, e limita o fluxo a um horário definido.

**Depende de:** 2. Ignoradas e retidas na aba Execuções.

**Onde vale:** o grupo Volume de disparos da aba Proteções; o disparo do fluxo; a aba Execuções.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "Completa" na barra de baixo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Status da execução segurada (RN007)**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 5 | Passou do limite, com o excesso ignorado | Ignorada | "Limite de execuções por período" |
| 8 | Passou do limite, com o excesso retido | Retida | o limite que reteve |
| 12 | Disparo chegou fora da janela de horário | Na fila | "Fora do horário permitido" |

## Período e destino do excesso (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF021 | Na versão completa, o período do limite deve ter as opções "segundo", "minuto", "hora" e "dia", com o dia contado conforme RN009. | Escolher "dia" com 5.000 limita a 5.000 execuções por dia. | Importante | Desejável |
| RF023 | O grupo deve ter o campo "O que passar do limite" com as opções "Espera na fila", "É ignorado" e "Fica retido", cada uma com a frase do que acontece. | A opção recomendada traz "(recomendado)" no nome; a frase da escolhida aparece sob o campo. | Importante | Desejável |
| RF024 | Quando o destino é "É ignorado", o sistema deve registrar o excesso como Ignorada, sem executar (RN007 linha 5). | Exemplo: limite 60, 70 disparos; 10 execuções "Ignorada" com o motivo do limite. | Importante | Desejável |
| RF025 | Quando o destino é "Fica retido", o sistema deve registrar o excesso como Retida (RN007 linha 8). | O excesso aparece em Execuções com o status Retida. | Importante | Desejável |

## Horário definido (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF026 | O grupo deve ter a regra "Rodar só em horário definido" com "Horário comercial" ou "Horário personalizado", conforme RN010. | Horário comercial usa os dias úteis e o horário do Calendário em Configurações › Sistema. | Desejável | Opcional |
| RF027 | Quando a janela é "Horário personalizado", a regra deve mostrar os 7 dias da semana para marcar e o horário de início e de fim. | Marcar Seg a Sex, das 08:00 às 18:00, grava os 5 dias e os 2 horários. | Desejável | Opcional |
