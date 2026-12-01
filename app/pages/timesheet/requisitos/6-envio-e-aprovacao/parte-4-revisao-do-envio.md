# 4. Revisão do envio

**Objetivo:** o aprovador abre o envio, vê a semana da pessoa em leitura, com o resumo, os alertas e a tarefa de cada
linha, aponta o ajuste na linha da grade e aprova, devolve ou reabre, seguindo para o próximo envio da fila.

**Depende de:** 3. Fila de aprovações.

**Onde vale:** Tarefas > Timesheet > Aprovações, no lugar da fila.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Abra Tarefas > Timesheet > Aprovações e clique na
linha de Caio Mendes.

## Abrir a revisão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF680 | O clique na linha da fila, no botão "Revisar" (envio Enviado) ou "Abrir" (os outros status) da linha, ou nessas ações do menu ⋮, deve abrir a revisão do envio no lugar da fila, com "Voltar para Aprovações". | Clicar na linha de Caio abre a revisão; "Voltar para Aprovações" volta à fila com os filtros de antes. | Essencial | Obrigatório |
| RF681 | O topo deve mostrar as datas da semana, a pessoa, "Enviado em <dia e mês>, <hora>" ou, na semana por enviar, "Período ainda não enviado.", e o status do envio. | A revisão de Caio mostra "30 de nov. - 06 de dez.", "Enviado em 03/12, 09:40" e "Enviado". | Essencial | Obrigatório |
| RF682 | Com 2 ou mais envios Enviado na fila, o topo deve mostrar "<i> de <n> para revisar", com "Envio anterior na fila" e "Próximo envio na fila". | Com 3 envios aguardando, a revisão do 1º mostra "1 de 3 para revisar", e "Envio anterior na fila" fica desabilitado. | Desejável | Desejável |
| RF683 | No envio com Alterações solicitadas, a revisão deve mostrar o aviso "Alterações solicitadas" com "Pedido de <quem pediu>: <texto>". | A revisão de Fernanda mostra "Pedido de Eduardo Prado: Separe o tempo faturável do tempo interno na conferência das notas fiscais.". | Importante | Obrigatório |

## Horas, alertas e grade (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF684 | O resumo "Horas de <nome>" deve mostrar o total do envio, "Tempo registrado" contra a jornada da semana, com a barra, e as horas "Faturável" e "Não faturável". | Envio de 10h com 6h faturáveis mostra "Faturável 6h" e "Não faturável 4h". | Importante | Obrigatório |
| RF685 | O bloco "Alertas" deve listar a descrição de cada alerta do envio (RN743), com o "?" dos critérios, e, sem alerta, "Nenhum alerta neste envio.". | A revisão de Caio lista "Dia de trabalho sem lançamento: qui., 03/12." e os outros 3 alertas. | Importante | Obrigatório |
| RF686 | A revisão deve mostrar a grade da semana da pessoa em leitura, só com os lançamentos do envio, com cada linha aberta (horário, nota e faturável de cada lançamento). | A grade de Caio mostra os lançamentos abertos, sem campo de digitação nem "+ Adicionar tarefa". | Essencial | Obrigatório |
| RF687 | Sobre a grade, a revisão deve ter o filtro "Status faturável" ("Todos", "Somente faturáveis", "Somente não faturáveis") e "Ocultar fins de semana", que abre ligado. | "Somente faturáveis" esconde os lançamentos não faturáveis da grade. | Desejável | Opcional |
| RF688 | O nome da tarefa na grade deve abrir o painel da tarefa por cima da revisão. | Clicar no nome de uma tarefa de Caio abre o painel; fechar volta à revisão. | Importante | Obrigatório |

## Apontar o ajuste na grade (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF689 | No envio Enviado, o menu da linha da grade deve ter "Apontar ajuste nesta linha", que abre "Apontar ajuste" ("O que precisa mudar em "<tarefa>".") com o texto obrigatório e "Salvar ajuste". | Sem texto, "Salvar ajuste" fica desabilitado. | Importante | Obrigatório |
| RF690 | A linha apontada deve mostrar o ajuste embaixo do nome da tarefa, e o menu da linha passa a ter "Editar o ajuste apontado" e "Remover o ajuste apontado". | Apontar "Indique a tarefa deste lançamento." na linha "Sem tarefa" mostra o texto na linha. | Importante | Obrigatório |
| RF691 | Com linhas apontadas, o botão deve dizer "Solicitar alterações (<n>)", e o bloco Alertas mostra "<n> linhas com ajuste apontado". | 2 linhas apontadas: "Solicitar alterações (2)" e "2 linhas com ajuste apontado". | Importante | Obrigatório |
| RF692 | O ajuste apontado na grade ou no modal "Solicitar alterações e liberar o envio" deve aparecer nos 2 lugares. | Apontar na grade e abrir o modal mostra a linha em "Linhas com ajuste apontado". | Importante | Obrigatório |
| RF693 | O ajuste apontado só deve ficar gravado quando o pedido de alterações sai; sair da revisão antes descarta o ajuste. | Apontar 1 linha, voltar à fila e reabrir a revisão mostra a linha sem ajuste. | Desejável | Desejável |

## Decidir (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF694 | No envio Enviado, "Aprovar" deve aprovar o envio, mostrar "Envio de <nome> aprovado." com "Desfazer" e abrir o próximo envio Enviado da fila; sem próximo, a revisão volta à fila. | Aprovar o envio de Caio abre o de Débora; aprovar o último volta à fila com "Todos os envios foram revisados.". | Essencial | Obrigatório |
| RF695 | No envio Enviado, "Solicitar alterações" deve abrir o modal "Solicitar alterações e liberar o envio" com os ajustes já apontados; confirmar abre o próximo envio Enviado da fila. | Pedir alterações a Caio abre o envio de Débora. | Essencial | Obrigatório |
| RF696 | No envio Aprovado, a revisão deve mostrar "Reabrir envio", que volta o envio e os lançamentos dele a "Não enviado" (RN746) e mostra "Envio de <nome> reaberto para edição.". | Reabrir o envio aprovado de Eduardo deixa os lançamentos dele editáveis e a semana "Não enviado". | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P680 | "Reabrir envio" pede motivo e avisa a pessoa? | produto | Entra o campo de motivo e a notificação da reabertura |
| P681 | "Reabrir envio" é do owner e do aprovador gravado no envio, como no protótipo, ou só do owner? | produto | Só o owner: o aprovador vê o envio aprovado sem o botão |
