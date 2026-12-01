# 2. Enviar a semana

**Objetivo:** a pessoa envia para aprovação as semanas com tempo por enviar, vê o status de cada lançamento e de cada
período, e o que foi enviado fica travado até a revisão.

**Depende de:** 1. Quem aprova e o prazo; épicos "3. Página Timesheet: Meu timesheet" e "4. Timesheet da equipe e
lançar por outra pessoa".

**Onde vale:** Tarefas > Timesheet > Meu timesheet (barra, grade e Lançamentos) e Timesheet da equipe.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Abra Tarefas > Timesheet e clique em "Enviar para
aprovação". O protótipo lista também a semana de 16/11 com o selo "Complementar", que é do épico "7. Ritmo de
submissão configurável".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN580 | Uma semana fica por enviar quando já começou e tem lançamento Não enviado da pessoa. | Na quinta, 03/12, a semana de 30/11 com 9 lançamentos não enviados fica por enviar; a de 07/12 ainda não. | Obrigatório |
| RN581 | Cada semana vai em 1 envio, com cada lançamento Não enviado da pessoa na semana. | Enviar a semana de 30/11 leva os 9 lançamentos da semana num envio só. | Obrigatório |
| RN582 | Um lançamento só pode estar em 1 envio ativo. | O lançamento do envio de 23/11 não entra em outro envio enquanto o de 23/11 está ativo. | Obrigatório |
| RN583 | Uma semana por enviar é considerada fora do prazo quando o prazo dela (RN742) já passou. | Na terça, 08/12, a semana de 30/11 sem envio está fora do prazo. | Obrigatório |

## Enviar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF580 | Meu timesheet deve mostrar na barra o botão "Enviar para aprovação (<n>)", com n igual às semanas por enviar (RN580); sem semana por enviar, "Enviar para aprovação". | Com a semana de 30/11 por enviar, o botão diz "Enviar para aprovação (1)". | Essencial | Obrigatório |
| RF581 | O tooltip do botão deve dizer "<n> períodos por enviar" ou, sem semana por enviar, "Não há lançamento por enviar.". | Passar o mouse no botão mostra "1 período por enviar". | Desejável | Desejável |
| RF582 | O leitor (viewer) não deve ver o botão de envio. | Com o papel Leitor, a barra mostra "Meus envios" e Exportar, sem o botão. | Essencial | Obrigatório |
| RF583 | O botão deve abrir o modal "Enviar para aprovação", com "Seu ritmo é semanal: cada semana vai em um envio." e 1 linha por semana por enviar, cada uma marcada. | O modal abre com a linha "30 de nov. - 06 de dez." marcada. | Essencial | Obrigatório |
| RF584 | Cada linha do modal deve mostrar as datas da semana, "<n> lançamentos · Prazo: <dia>, <data>, <hora>" e o total da semana. | A linha de 30/11 mostra "9 lançamentos · Prazo: seg., 07/12, 18:00" e "9h 05m". | Importante | Obrigatório |
| RF585 | A semana fora do prazo (RN583) deve mostrar o selo "Fora do prazo". | Na terça, 08/12, a semana de 30/11 mostra o selo. | Importante | Obrigatório |
| RF586 | O botão "Enviar <n> períodos" deve criar 1 envio por semana marcada (RN581), com os aprovadores da regra do momento (RN740), e ficar desabilitado sem semana marcada. | Desmarcar a única semana desabilita o botão; marcar e enviar deixa a semana "Enviado". | Essencial | Obrigatório |
| RF587 | Depois do envio, o aviso "<n> envios feitos. Os lançamentos enviados ficam travados até a aprovação." deve ter "Desfazer", que desfaz cada envio daquele clique. | Enviar e clicar em "Desfazer" volta a semana a "Não enviado". | Importante | Obrigatório |
| RF588 | Sem semana por enviar, o modal deve mostrar "Não há lançamento por enviar." no lugar da lista. | Depois de enviar a única semana, reabrir o modal mostra o texto. | Importante | Obrigatório |
| RF589 | Se o lote tem lançamento que já está em outro envio ativo (RN582), a API deve recusar o envio inteiro. | Exemplo: 2 abas enviam a mesma semana; a 2ª recebe a recusa e nada muda. | Essencial | Obrigatório |

## Status (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF590 | Ao lado do período, na barra, a tela deve mostrar o status do período (RN733): "Não enviado", "Enviado", "Enviado em parte", "Alterações solicitadas" ou "Aprovado", em cada visão (dia, semana, mês e intervalo). | A semana de 30/11 mostra "Não enviado"; a de 23/11, "Alterações solicitadas"; a de 16/11, "Aprovado". | Essencial | Obrigatório |
| RF591 | A pessoa aberta no Timesheet da equipe deve mostrar o status do período dela no mesmo lugar. | Abrir Caio na equipe, na semana de 30/11, mostra "Enviado". | Importante | Obrigatório |
| RF592 | A tabela do Timesheet da equipe deve mostrar o status do período de cada pessoa. | Na semana de 30/11, Eduardo mostra "Aprovado" e Fernanda, "Alterações solicitadas". | Importante | Obrigatório |
| RF593 | Cada coluna da grade com lançamento deve mostrar no cabeçalho o ícone do status do período da coluna (dia, semana ou mês), com o status por extenso no tooltip. | Na visão Mês de novembro, a coluna da semana de 16/11 mostra o ícone de Aprovado; o tooltip diz "Aprovado". | Desejável | Desejável |
| RF594 | Na linha aberta da grade, cada lançamento deve mostrar o ícone do status; o Enviado e o Aprovado mostram o cadeado, com o tooltip "Enviado. Para alterar, retire o envio em Meus envios." ou "Aprovado. Somente o owner altera.". | Na semana de 16/11, o lançamento mostra o cadeado e "Aprovado. Somente o owner altera.". | Importante | Obrigatório |
| RF595 | Em Lançamentos, a coluna "Envio" deve mostrar o status de cada lançamento, com o cadeado no Enviado e no Aprovado. | Na semana de 16/11, cada lançamento mostra "Aprovado" com o cadeado. | Importante | Obrigatório |
| RF596 | Acima da grade de Meu timesheet, a tela deve mostrar "Envio semanal" e, com semana por enviar no período da tela, " · Prazo: <dia>, <data>, <hora>". | Na semana de 30/11: "Envio semanal · Prazo: seg., 07/12, 18:00". | Importante | Obrigatório |

## Trava (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF597 | Para quem não é owner, o lançamento travado (RN734) não deve mostrar o menu do lançamento (Alterar data, Mover para outra tarefa, Remover da tarefa, Excluir lançamento). | Caio abre a semana enviada e o lançamento não tem o menu ⋮. | Essencial | Obrigatório |
| RF598 | "Excluir os lançamentos da linha" deve excluir só os lançamentos editáveis da linha. | Linha com 1 lançamento aprovado e 1 não enviado: só o não enviado sai. | Importante | Obrigatório |
| RF599 | O owner deve conseguir alterar e excluir lançamento travado (RN735), e cada alteração entra no histórico do envio (RN736). | Bruna altera a duração de um lançamento aprovado de Caio; o histórico do envio guarda a alteração, com Bruna e a hora. | Importante | Obrigatório |
| RF600 | Se quem não é owner tenta alterar ou excluir lançamento travado pela API, a API deve recusar. | Exemplo: Caio chama a alteração do lançamento aprovado; nada muda. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI580 | Envio de semana (rota <a definir>) | Deve responder 409 quando o lote tem lançamento de outro envio ativo, e não grava envio do pedido. | Obrigatório |
| RI581 | Alteração e exclusão de lançamento (rotas do épico "1. MVP") | Devem responder 409 para lançamento travado quando quem chama não é owner. | Obrigatório |

## Não funcionais, restrições e transição (RNF, RS, RT)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RT580 | Até o envio complementar entrar no ar, a semana com envio Enviado ou Aprovado não deve aceitar lançamento novo; a tela mostra "Semana enviada. Os lançamentos ficam travados até a revisão." ou "Semana aprovada. Somente o owner altera os lançamentos.". Critério de fim: épico "7. Ritmo de submissão configurável", parte do envio complementar, no ar. | Na semana de 16/11 (aprovada), a célula fica em leitura e o aviso aparece. | Essencial | Obrigatório |
| RT581 | Até o envio complementar entrar no ar, com o timer da pessoa rodando, o modal deve mostrar "Pare o timer antes de enviar a semana." e o envio fica bloqueado. Critério de fim: épico "7. Ritmo de submissão configurável", parte do envio complementar, no ar. | Com o timer rodando, "Enviar 1 período" fica desabilitado e o texto aparece. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P580 | A pessoa sem aprovador (RN738) vê o botão de envio e o status? O protótipo mostra para cada membro. | produto | Sem aprovador, o botão e o chip somem, e a semana nunca fica por enviar |
| P581 | RT581 bloqueia o envio inteiro ou só a semana em que o timer começou? | produto | Bloqueando só a semana do timer, as semanas passadas seguem no envio |
| P582 | Em RT580, o owner também fica sem lançar na semana enviada ou aprovada de outra pessoa? | produto | Com o owner lançando, a semana fica "Enviado em parte" antes do envio complementar existir |
| S580 | O status do período em cada visão (dia, mês e intervalo) entra aqui, e não no épico "7. Ritmo de submissão configurável", porque a regra do status (RN733) não depende do ritmo. | produto | Se o status fora da semana ficar para o épico 7, RF590 e RF593 valem só na visão Semana |
