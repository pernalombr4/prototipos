# 3. O fluxo no Logs de Auditoria

**Objetivo:** quem lê o Logs de Auditoria da tarefa criada por fluxo vê que o fluxo criou a tarefa, em qual execução e o que disparou a execução, e não confunde quem clicou em Executar com o autor da tarefa.

**Onde vale:** Tarefas › Rápidas, detalhe da tarefa, aba Logs de Auditoria: o evento de criação.

**Protótipo:** https://pernalombr4.github.io/prototipos/origem-da-tarefa/. "Abrir o caso" › "A do develop", aba Logs de Auditoria; "Com item de origem" mostra o gatilho de item; "Criada à mão", o evento de hoje.

## Evento de criação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | No evento de criação da tarefa criada por fluxo (RN901), o avatar deve ser o ícone do fluxo, no lugar do avatar da pessoa, e os selos "Criou" e "via Workflow" continuam como hoje. | Tarefa "Entrar em contato com o cliente": ícone do fluxo "Retorno ao cliente", "Criou" e "via Workflow". | Essencial | Obrigatório |
| RF202 | O texto do evento deve ser "O fluxo <nome do fluxo> criou esta tarefa" (RN902). | "O fluxo Retorno ao cliente criou esta tarefa." Nenhum nome de pessoa como autor. | Essencial | Obrigatório |
| RF203 | Abaixo do texto, o evento deve mostrar "Execução de <data e hora de início>, disparada por <gatilho>". | Gatilho manual: "disparada por <pessoa>, pelo botão Executar". Item criado: "disparada por novo item em Chamados". Item movido: "disparada por item movido para Aguardando aprovação, em Pedidos de compra". Agendamento: "disparada por agendamento do fluxo". | Importante | Desejável |
| RF204 | Na tarefa criada à mão, o evento de criação deve ficar como hoje (RN901). | "<pessoa> criou uma Tarefa", com o avatar da pessoa. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI201 | O registro de auditoria da criação da tarefa | Já grava a origem em `meta.source` (`type: workflow` e `node_execution_id`); o nó executado, por `GET /workflows/nodes/:id`, leva à execução e ao fluxo. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S201 | A execução diz o tipo de gatilho, e no gatilho manual o registro de auditoria diz quem clicou em Executar. | Back-end | Sem o dado do gatilho, RF203 mostra só "Execução de <data e hora>" |
