# 5. Uma execução por item de cada vez

**Objetivo:** no fluxo disparado por item, quem monta o fluxo impede 2 execuções do mesmo item ao mesmo tempo, sem
reserva gravada no item nem atraso de espera.

**Onde vale:** o painel do fluxo, à esquerda do editor, seção EXECUÇÃO; a aba Execuções do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/ (andaime: fluxo "Encerramento").

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN401 | A tabela a seguir define o que acontece com o disparo novo de um item que já tem execução em andamento no mesmo fluxo. Política: Única. | Linha 2: PND-0142 muda de status 2 vezes em 1 segundo; a 2ª execução espera a 1ª terminar. | Obrigatório |
| RN402 | A regra vale só para fluxo disparado por item. | O fluxo agendado de lembretes não tem a chave. | Obrigatório |

| Linha | "Uma execução por item de cada vez" | "Quando o mesmo item dispara de novo" | A execução nova |
|---|---|---|---|
| 1 | desligada | | começa na hora, junto da anterior |
| 2 | ligada | Espera a vez | começa quando a anterior terminar |
| 3 | ligada | É ignorado | não roda e fica registrada como Ignorada |

## Execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF401 | O painel do fluxo deve ter a seção EXECUÇÃO, com a chave "Uma execução por item de cada vez" e a ajuda "O mesmo item espera a execução anterior terminar." (RN401). | Ligar a chave e salvar mantém a chave ligada ao reabrir o fluxo. | Essencial | Obrigatório |
| RF402 | Com a chave ligada, o campo "Quando o mesmo item dispara de novo" deve oferecer "Espera a vez" e "É ignorado" e mostrar embaixo a ajuda da opção escolhida. | Escolher "É ignorado" mostra "Fica registrado como Ignorada.". | Essencial | Obrigatório |
| RF403 | No fluxo agendado, a chave deve aparecer desligada e desabilitada, com a nota "Vale para fluxo disparado por item. Este fluxo é agendado." (RN402). | O fluxo de lembretes, agendado, mostra a nota. | Importante | Obrigatório |
| RF404 | A execução ignorada deve aparecer na lista da aba Execuções com o status "Ignorada". | Exemplo: 2º disparo de PND-0142 com "É ignorado"; a lista mostra a linha com "Ignorada". | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P401 | Com "Espera a vez", quantas execuções do mesmo item podem ficar na fila, e por quanto tempo? | time técnico | Um limite novo na RN401. |
| P402 | A execução que espera a vez aparece na aba Execuções com qual status? | produto | Um status novo na lista. |
| P403 | O protótipo `protecoes-do-spaceflow` propõe a mesma chave. Se virar card, esta parte se junta a ele? | produto | Onde a chave é feita. |
