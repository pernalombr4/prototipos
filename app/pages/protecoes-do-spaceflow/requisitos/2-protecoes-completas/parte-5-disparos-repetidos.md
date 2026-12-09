# 5. Disparos repetidos

**Objetivo:** o fluxo roda uma vez só pelo mesmo motivo: a chamada repetida ao webhook, as edições seguidas do mesmo item e o e-mail repetido são ignorados dentro do prazo escolhido, e quem configura decide quando o mesmo item pode disparar o fluxo de novo.

**Depende de:** 1. Índice, restaurar recomendadas e unidade de tempo; 2. Ignoradas e retidas na aba Execuções.

**Onde vale:** o grupo Disparos repetidos da aba Proteções, que muda com o gatilho do fluxo; o disparo do fluxo; a aba Execuções.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "Completa" na barra de baixo; "Gatilho" troca entre Ações de Itens, Webhook, E-mail recebido, Timer e Manual.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Status da execução segurada (RN007)**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 6 | Disparo repetido ou juntado com uma edição seguinte | Ignorada | "Disparo repetido" ou "Juntada com a edição seguinte do mesmo item" |

## Webhook (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF038 | Com o gatilho Webhook, o grupo deve ter a regra "Ignorar chamada repetida", com o campo do formulário do webhook que identifica a chamada e o prazo com unidade (minutos, horas ou dias). | Configurado com `id` e 24 horas. | Importante | Desejável |
| RF039 | Quando chega uma chamada com valor igual ao de uma chamada anterior no campo escolhido, dentro do prazo, o sistema deve registrar a chamada como Ignorada com "Disparo repetido". | Exemplo: 2 chamadas com `id` 5531 em 10 minutos; a 2ª aparece "Ignorada". | Importante | Desejável |

## Ações de Itens (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF040 | Com o gatilho Ações de Itens, o grupo deve ter a regra "Juntar edições seguidas do mesmo item", com o tempo sem edição e a unidade (segundos, minutos ou horas). | Ligada com 2 minutos, o fluxo roda 2 minutos depois da última edição do item, com os dados mais recentes. | Importante | Desejável |
| RF041 | Com o gatilho Ações de Itens, o grupo deve ter o campo "Disparar de novo pelo mesmo item" com "Sempre", "Depois que a anterior terminar" e "Nunca". | Com "Nunca", o 2º disparo do mesmo item não cria execução; "Sempre" é o comportamento de hoje. | Importante | Desejável |

## E-mail recebido, Manual e Timer (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF042 | Com o gatilho E-mail recebido, o grupo deve ter a regra "Ignorar e-mail repetido", que junta mensagens com remetente e assunto iguais aos de uma mensagem anterior, dentro do prazo com unidade (minutos, horas ou dias). | 2 mensagens iguais em 5 minutos, com prazo de 10 minutos: a 2ª aparece "Ignorada". | Importante | Desejável |
| RF043 | Com os gatilhos Manual e Timer, o grupo deve mostrar "O gatilho <nome> não recebe disparos repetidos. Não há nada a configurar nesta seção." | Gatilho Timer mostra a frase e nenhuma regra. | Importante | Desejável |
