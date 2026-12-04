# 1. O item no lançamento

**Objetivo:** cada lançamento de tempo sabe a que item pertence, e a troca de item da tarefa leva o tempo junto, com
aviso.

**Onde vale:** o lançamento de tempo (timer parado, tempo digitado, edição), o campo Item do painel da tarefa rápida e a
leitura dos lançamentos.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Fase "Fase 4"; em Tarefas › Rápidas, abra "Elaborar
contrato" (CT-2291) e troque o Item para CT-2305.

## Gravar o item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF900 | O sistema deve gravar em cada lançamento o item, conforme RN990, ao parar o timer, ao salvar o tempo digitado e ao editar o lançamento. | Bruna digita 1h em "Elaborar contrato" de CT-2291; a leitura do lançamento devolve CT-2291. | Essencial | Obrigatório |
| RF901 | A tarefa criada pelo Spaceflow deve seguir a RN990 com o item que o fluxo ligou à tarefa. | A tarefa "Elaborar contrato" que o fluxo de CT-2305 criou grava os lançamentos em CT-2305. | Essencial | Obrigatório |
| RF902 | Se o item da tarefa muda com um timer rodando nela, o lançamento desse timer deve ficar no item novo ao parar. | Caio liga o timer com a tarefa em CT-2291; Bruna troca para CT-2305; Caio para o timer, e o lançamento fica em CT-2305. | Importante | Obrigatório |

## Trocar o item da tarefa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF903 | Quando o item da tarefa muda, pelo campo "Item" do painel da tarefa ou pela API, o sistema deve passar ao item novo os lançamentos da tarefa, conforme RN991. | Troca de CT-2291 para CT-2305 com 3 lançamentos abertos: os 3 passam a CT-2305. | Essencial | Obrigatório |
| RF904 | Quando o item é tirado da tarefa, o sistema deve deixar sem item cada lançamento da tarefa que não está travado. | Bruna tira o item de "Elaborar contrato"; os 3 lançamentos abertos ficam sem item. | Essencial | Obrigatório |
| RF905 | Antes de salvar a troca ou a retirada do item numa tarefa com lançamentos, o painel da tarefa deve mostrar a confirmação com o número de lançamentos e o tempo que passam ao item novo e, quando houver, os que ficam no item anterior por estarem travados. | A confirmação diz "3 lançamentos (3h 20m) passam para CT-2305. 1 lançamento aprovado (2h) continua em CT-2291." e só grava com "Trocar o item". | Essencial | Obrigatório |
| RF906 | Em "Cancelar" na confirmação, o sistema deve manter o item anterior na tarefa e nos lançamentos. | Bruna cancela; o campo Item volta a CT-2291, e nenhum lançamento muda. | Importante | Obrigatório |
| RF907 | A tarefa sem lançamentos deve trocar de item sem a confirmação. | "Elaborar contrato" de CT-2310, sem tempo, troca de item direto. | Importante | Obrigatório |
| RF908 | O painel da tarefa deve ter o campo "Item" editável, com busca por nome ou referência entre os itens do workspace e o botão de tirar o item. | Bruna busca "2305" no campo Item de "Elaborar contrato" e escolhe CT-2305. | Importante | Desejável |

## Leitura (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI900 | Leitura dos lançamentos (Meu timesheet, Timesheet da equipe, campo "Tempo registrado" da tarefa) | Deve devolver, de cada lançamento, o item com a referência, o nome e a categoria, ou a marca de sem item. | Obrigatório |

## Lançamentos de antes (RT)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RT900 | Na entrada desta parte, cada lançamento que já existe deve receber o item ligado à tarefa dele naquele momento. Critério de fim: cada lançamento existente com o item ou a marca de sem item. | Um lançamento de novembro em "Revisar contrato de fornecimento da Alfa Embalagens" passa a mostrar FO-0118, o item da tarefa. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | A confirmação da RF905 aparece também para quem troca o item de uma tarefa com lançamentos de outras pessoas, e o lançamento delas muda junto. | Produtos | Com "não", a troca de item fica só para quem pode editar o tempo de todos os lançamentos da tarefa |
