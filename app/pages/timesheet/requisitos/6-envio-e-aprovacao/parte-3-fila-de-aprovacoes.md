# 3. Fila de aprovações

**Objetivo:** o aprovador vê numa fila os envios das pessoas que ele aprova, filtra por data, status e pessoa, vê os
alertas de cada envio e aprova ou solicita alterações direto da fila, um a um ou em lote.

**Depende de:** 2. Enviar a semana.

**Onde vale:** Tarefas > Timesheet > aba nova Aprovações.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Abra Tarefas > Timesheet > Aprovações.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN630 | O owner vê os envios de cada pessoa do workspace. | Bruna, owner, vê os envios de Caio, Débora, Eduardo, Fernanda e Helena. | Obrigatório |
| RN631 | O aprovador vê só os envios em que foi gravado como aprovador (RN740). | Eduardo vê o envio de Fernanda, que foi gravado com ele, e não vê o de Débora, gravado com Bruna. | Obrigatório |
| RN632 | Um envio sem aprovador ativo passa ao aprovador da regra atual e, sem aprovador na regra atual, ao owner. Aprovador ativo é o aprovador que continua no workspace e com acesso. | Eduardo sai do workspace com o envio de Fernanda aguardando: o envio passa ao aprovador atual do grupo dela. | Obrigatório |

## A aba e a fila (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF630 | A página Timesheet deve mostrar a aba "Aprovações" para o owner e para quem é aprovador de 1 ou mais pessoas pelas regras de aprovação (RN737). | Débora, sem pessoa para aprovar, não vê a aba; Eduardo, aprovador do Comercial, vê. | Essencial | Obrigatório |
| RF631 | A fila deve listar 1 linha por envio das pessoas que quem vê aprova (RN630, RN631, RN632), do período mais recente para o mais antigo e, no mesmo período, pelo nome da pessoa. | Na semana de 30/11, Caio vem antes de Débora. | Essencial | Obrigatório |
| RF632 | A fila não deve listar o envio de quem está vendo (RN739). | Bruna, owner, não vê o próprio envio de 23/11 na fila. | Essencial | Obrigatório |
| RF633 | No status "Todos", a fila deve listar também as semanas por enviar das pessoas que quem vê aprova, com "-" em "Enviado em" e o status "Não enviado". | Em "Todos", a semana de 30/11 de Helena por enviar aparece com "Não enviado". | Importante | Obrigatório |
| RF634 | Em "Revisar" sem envio, a fila deve mostrar "Todos os envios foram revisados."; nos outros status, "Nenhum envio nesta lista.". | Aprovar o último envio em "Revisar" mostra "Todos os envios foram revisados.". | Importante | Obrigatório |

## Filtros (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF635 | A barra deve ter o filtro de status da fila, com "Revisar (<n>)", "Alterações solicitadas (<n>)", "Aprovados (<n>)" e "Todos (<n>)", com a contagem dentro dos outros filtros, e abrir em "Revisar". | Com 2 envios aguardando, o filtro abre em "Revisar (2)". | Essencial | Obrigatório |
| RF636 | A barra deve ter o campo da data do filtro de período, com "Enviado em" e "Período do envio" e a nota "Campo usado no filtro de período", e abrir em "Enviado em". | O campo abre em "Enviado em"; a lista mostra as 2 opções e a nota. | Importante | Obrigatório |
| RF637 | A barra deve ter o filtro de período das listas do produto, que abre em "Todo o período", com "Últimos 7 dias", "Últimos 14 dias", "Últimos 30 dias", "Últimos 3 meses", "Últimos 6 meses", "Último ano", "Dia único" e "Intervalo". | O filtro abre em "Todo o período" e lista os 7 períodos prontos. | Importante | Obrigatório |
| RF638 | Com "Enviado em", a fila deve mostrar o envio cuja data do último envio ou reenvio cai no período escolhido. | Em "Últimos 7 dias", o envio de Débora, enviado em 01/12, aparece; o aprovado em 16/11, não. | Importante | Obrigatório |
| RF639 | Com "Período do envio", a fila deve mostrar o envio cujo período cruza o período escolhido. | "Dia único" 02/12 com "Período do envio" mostra os envios da semana de 30/11. | Importante | Obrigatório |
| RF640 | Com período escolhido, o filtro deve mostrar o ponto vermelho e o X "Limpar data", que volta a "Todo o período". | Escolher "Últimos 7 dias" mostra o ponto e o X; o X volta a "Todo o período". | Desejável | Desejável |
| RF641 | A barra deve ter o filtro "Pessoa", com 1 caixa de marcar por pessoa da fila; com 1 marcada, o filtro mostra o nome; com mais, "Pessoa (<n>)". | Marcar Caio e Débora mostra "Pessoa (2)" e só os envios dos 2. | Importante | Desejável |

## Colunas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF642 | A fila deve ter as colunas: ações, "Pessoa" (o nome e as datas da semana), "Enviado em" (dia, mês e hora do último envio), "Registrado", "Jornada", "Faturável", "Acima da jornada", "Alertas" e, só em "Todos", "Envio" (o status). | Em "Revisar", a coluna "Envio" não aparece; em "Todos", aparece. | Essencial | Obrigatório |
| RF643 | "Registrado" deve mostrar o total do envio e a barra contra a jornada, e "Jornada", a soma da jornada dos dias da semana da pessoa. | Envio de 42h com jornada de 40h mostra a barra cheia e "40h" em "Jornada". | Importante | Obrigatório |
| RF644 | "Acima da jornada" deve mostrar quanto o registrado passa da jornada e, sem excesso, "-". | Envio de 42h com jornada de 40h mostra "2h". | Importante | Obrigatório |
| RF645 | "Alertas" deve mostrar o número de alertas do envio (RN743), com a descrição de cada um no tooltip, e, sem alerta, "-". | Envio de Caio de 30/11 mostra "4", e o tooltip lista os 4. | Importante | Obrigatório |
| RF646 | O "?" ao lado de "Alertas" deve mostrar "Cada alerta é uma regra fixa, calculada sobre os lançamentos do envio:" e o critério de cada alerta. | Passar o mouse no "?" mostra os 5 critérios. | Desejável | Desejável |
| RF647 | A fila e a revisão devem mostrar os alertas calculados pela API a cada leitura (RN743, RN744). | O envio de Caio mostra "4" na fila e os mesmos 4 alertas na revisão. | Importante | Obrigatório |

## Aprovar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF648 | O menu ⋮ da 1ª coluna, no envio Enviado, deve ter "Aprovar" e "Solicitar alterações" (RN746). | O ⋮ do envio aprovado de Eduardo não tem as 2 ações. | Essencial | Obrigatório |
| RF649 | A fila deve ter a caixa de marcar só nas linhas Enviado; a caixa do cabeçalho marca cada linha Enviado da lista filtrada. | Em "Todos", a linha aprovada não tem caixa; a do cabeçalho marca as 2 aguardando. | Importante | Obrigatório |
| RF650 | A barra deve ter "Aprovar selecionados", desabilitado sem linha marcada; com linhas marcadas, o botão diz "Aprovar 1 envio" ou "Aprovar <n> envios". | Marcar 2 linhas mostra "Aprovar 2 envios". | Importante | Obrigatório |
| RF651 | Aprovar pelo menu ou em lote deve mudar cada envio para Aprovado e mostrar "Envio de <nome> aprovado." ou "<n> envios aprovados.", com "Desfazer", que volta cada envio ao status anterior. | Aprovar 2 envios e clicar em "Desfazer" volta os 2 a "Enviado". | Essencial | Obrigatório |
| RF652 | Trocar um filtro deve limpar as linhas marcadas. | Marcar 2 linhas e trocar a pessoa desmarca as 2. | Desejável | Desejável |
| RF653 | Se o envio deixou de estar Enviado antes da decisão (retirado pela pessoa, por exemplo), a API deve recusar a aprovação e a devolução. | Exemplo: Caio retira o envio com a fila aberta no aprovador; "Aprovar" não muda o envio. | Essencial | Obrigatório |

## Solicitar alterações (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF654 | "Solicitar alterações" deve abrir o modal "Solicitar alterações e liberar o envio", com "Os lançamentos deste envio voltam a ser editáveis, e <nome> recebe uma notificação com o pedido.". | O modal do envio de Caio cita Caio. | Essencial | Obrigatório |
| RF655 | O campo "O que precisa mudar" deve ser obrigatório só quando o envio não tem linha com ajuste apontado, com a ajuda "Obrigatório quando nenhuma linha tem ajuste apontado.". | Com 1 linha apontada, confirmar sem texto funciona. | Essencial | Obrigatório |
| RF656 | Se a pessoa confirma sem texto e sem linha apontada, o modal deve mostrar "Descreva o que precisa mudar ou aponte o ajuste numa linha." e manter o envio como está. | Confirmar vazio mostra o texto, e o envio continua "Enviado". | Essencial | Obrigatório |
| RF657 | "Apontar ajuste em uma linha" deve abrir no modal o campo "Linha", com as tarefas do envio sem ajuste e o tempo de cada uma ("Sem tarefa" por último), e o campo "O que ajustar nesta linha", com "Adicionar ajuste". | No envio de Caio, "Linha" lista as tarefas dele e "Sem tarefa" no fim. | Importante | Obrigatório |
| RF658 | Cada ajuste deve aparecer em "Linhas com ajuste apontado", com o lápis "Editar o ajuste apontado" e o X "Remover o ajuste apontado"; sem ajuste, a seção diz "Nenhuma linha apontada. Aponte abaixo ou pelo menu de ações da linha na grade.". | Adicionar 1 ajuste mostra a linha com o lápis e o X; o X tira a linha. | Importante | Obrigatório |
| RF659 | Com cada linha do envio apontada, o modal deve esconder "Apontar ajuste em uma linha" e mostrar "Todas as linhas do envio já têm ajuste apontado.". | Apontar as 3 linhas de um envio de 3 tarefas mostra o texto. | Desejável | Desejável |
| RF660 | Confirmar deve mudar o envio para Alterações solicitadas, guardar o texto e os ajustes (RN745) e mostrar "Alterações solicitadas a <nome>.". | O envio de Caio passa a "Alterações solicitadas", com o texto e os ajustes no histórico (RN736). | Essencial | Obrigatório |
| RF661 | Ao confirmar, a pessoa do envio deve receber uma notificação com o texto do pedido. | Caio recebe a notificação com "Separe o tempo faturável do tempo interno.". | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI630 | Aprovar e devolver envio (rotas <a definir>) | Devem recusar, com status <a definir>, o envio que não está Enviado, e o envio de quem chama. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P630 | A notificação do pedido sai no sino, no e-mail ou nos 2? | produto | Muda o canal de RF661 |
| P631 | Quem foi gravado como aprovador e deixou de ser pela regra, sem sair do workspace, continua vendo a aba Aprovações até decidir os envios gravados com ele? | produto | Com sim, RF630 passa a valer também para quem tem envio gravado aguardando |
| P632 | O botão Exportar da aba Aprovações exporta a fila? O protótipo só mostra o aviso. | produto | Entra a exportação da fila, com as colunas de RF642 |
