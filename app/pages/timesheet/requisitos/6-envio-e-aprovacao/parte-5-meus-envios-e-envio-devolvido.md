# 5. Meus envios e envio devolvido

**Objetivo:** a pessoa acompanha o status de cada envio seu, retira o envio que ainda aguarda, corrige o envio
devolvido com o ajuste escrito na própria linha e reenvia.

**Depende de:** 2. Enviar a semana; 3. Fila de aprovações.

**Onde vale:** o painel Meus envios, aberto pelo botão na barra de Meu timesheet, do Timesheet da equipe e de
Aprovações; Meu timesheet.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Abra Tarefas > Timesheet e clique em "Meus envios";
para o envio devolvido, volte 1 semana na grade (semana de 23/11).

## Meus envios (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF710 | O botão "Meus envios", na barra de Meu timesheet, do Timesheet da equipe e de Aprovações, deve abrir o painel "Meus envios", com "O status de cada envio seu e o que falta enviar.". | O botão abre o painel nas 3 abas. | Essencial | Obrigatório |
| RF711 | O painel deve ter as abas "Todos", "Para corrigir", "Aguardando", "Aprovados" e "Não enviados", com o número de envios de cada uma, e abrir em "Todos". | Bruna vê "Para corrigir" com 1 e "Aprovados" com 3. | Importante | Obrigatório |
| RF712 | O painel deve listar 1 linha por envio da pessoa e por semana por enviar, da mais recente para a mais antiga, com as colunas ações, "Período", "Registrado", "Faturável" e "Status". | A semana de 30/11 por enviar vem antes do envio de 23/11. | Essencial | Obrigatório |
| RF713 | Embaixo das datas, a linha deve mostrar "Semana · " e o último passo com quem e quando ("Enviado em <data>", "Devolvido por <nome> em <data>", "Aprovado por <nome> em <data>", "Envio retirado em <data>", "Reaberto por <nome> em <data>"), com "Você" quando foi a própria pessoa; na semana por enviar, "Semana · Prazo: <data>". | O envio de 23/11 mostra "Semana · Devolvido por Eduardo Prado em 30/11, 09:30". | Desejável | Desejável |
| RF714 | A semana por enviar fora do prazo (passado o prazo da semana, RN742) deve mostrar o relógio com o tooltip "Fora do prazo". | Na terça, 08/12, a semana de 30/11 sem envio mostra o relógio. | Importante | Obrigatório |
| RF715 | No envio com Alterações solicitadas, o tooltip do status deve mostrar "Pedido de <aprovador>: <texto>". | O status do envio de 23/11 mostra "Pedido de Eduardo Prado: Faltou o lançamento da reunião de quinta-feira com a Alfa Embalagens.". | Importante | Obrigatório |
| RF716 | O clique na linha deve abrir a semana do envio na grade de Meu timesheet e fechar o painel. | Clicar no envio de 23/11 abre a semana de 23/11. | Essencial | Obrigatório |
| RF717 | O menu ⋮ da linha deve ter "Abrir" e, conforme o status: "Corrigir" (Alterações solicitadas, abre a semana), "Enviar" (Não enviado, abre o modal "Enviar para aprovação") e "Retirar envio" (só Enviado, RN746). | O ⋮ do envio aprovado de 16/11 só tem "Abrir". | Essencial | Obrigatório |
| RF718 | "Retirar envio" deve voltar o envio e os lançamentos dele a "Não enviado" e mostrar "Envio retirado. Os lançamentos voltaram a ser editáveis.". | Retirar a semana enviada deixa os lançamentos editáveis e a semana por enviar. | Essencial | Obrigatório |
| RF719 | Aba sem envio deve mostrar "Nenhum envio nesta lista.". | "Aguardando" sem envio mostra o texto. | Desejável | Desejável |

## Envio devolvido (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF720 | Com o envio devolvido na tela, Meu timesheet deve mostrar o aviso "Corrija os lançamentos e reenvie para aprovação." com "Pedido de <quem pediu>: <texto>" e o botão "Reenviar para aprovação", que abre o modal "Enviar para aprovação". | A semana de 23/11 mostra o aviso com o pedido de Eduardo e o botão. | Essencial | Obrigatório |
| RF721 | Na grade da semana devolvida, cada linha apontada deve mostrar o ajuste embaixo do nome da tarefa, com o ícone "Ajuste pedido pelo aprovador". | Na semana de 23/11, a linha "Sem tarefa" mostra "Indique a tarefa deste lançamento.". | Essencial | Obrigatório |
| RF722 | Com envio devolvido fora do período da tela, Meu timesheet deve mostrar no topo "<n> envio com alterações solicitadas" ("<n> envios ..." no plural), com "Corrija os lançamentos e reenvie para aprovação.", "Abrir <datas>" (o envio devolvido mais antigo) e "Ver meus envios". | Na semana de 30/11, o aviso mostra "1 envio com alterações solicitadas" e "Abrir 23 de nov. - 29 de nov."; abrir a semana de 23/11 tira esse aviso. | Desejável | Desejável |
| RF723 | No modal "Enviar para aprovação", o envio devolvido deve entrar com o selo "Reenvio" (tooltip "Envio devolvido com pedido de alterações.") e levar também os lançamentos Não enviados que entraram na semana depois da devolução. | Incluir a reunião de quinta na semana de 23/11 e reenviar leva o lançamento novo no mesmo envio. | Essencial | Obrigatório |
| RF724 | O reenvio deve mudar o envio para Enviado, com os aprovadores da regra do momento (RN741), e manter os ajustes apontados (RN745). | O envio de 23/11 reenviado volta à fila do aprovador com os 2 ajustes. | Essencial | Obrigatório |
| RF725 | Lançamento de envio devolvido que a pessoa leva para fora da semana deve sair do envio e voltar a "Não enviado", com o aviso "O lançamento saiu do envio, porque a nova data está fora do período enviado. Ele volta a não enviado.". | Alterar a data de um lançamento de 25/11 para 01/12 tira o lançamento do envio de 23/11. | Importante | Obrigatório |
