# 5. Data de virada

**Objetivo:** Produtos marca no admin a data e a hora em que a flag passa a "Ligada para todos", e a flag vira sozinha.

**Onde vale:** o admin do ENSPACE, na tela da flag e na lista de flags.

## Data de virada (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF401 | O formulário da flag deve aceitar a data e a hora em que a flag passa a "Ligada para todos", com o fuso horário mostrado ao lado. | Bruna marca 15/01/2027, 09:00, horário de Brasília, e salva; a tela mostra a data, a hora e o fuso. | Desejável | Opcional |
| RF402 | Na data e na hora marcadas, o sistema deve passar a flag a "Ligada para todos", sem ação de ninguém. | Em 15/01/2027 às 09:00, Caio, membro de `cliente-a`, que não está na lista, passa a receber a flag ligada. | Desejável | Opcional |
| RF403 | O formulário da flag deve trocar ou apagar a data marcada até a hora da virada. | Bruna troca 15/01 por 22/01; em 15/01 nada muda. | Desejável | Opcional |
| RF404 | A lista de flags deve mostrar a data e a hora marcadas na linha da flag. | A linha da flag do timesheet mostra "Liga para todos em 15/01/2027 09:00". | Desejável | Opcional |
| RF405 | Com a parte 4 entregue, a virada deve entrar no histórico com o autor "Sistema". | O histórico mostra "Sistema, 15/01/2027 09:00, ambiente: Por workspace → Ligada para todos". | Desejável | Opcional |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | Se na hora marcada a flag está "Desligada", ela vira mesmo assim? | Produtos | Com "não", a virada só sai de "Por workspace" ou de "Beta", e a desligada fica como está |
