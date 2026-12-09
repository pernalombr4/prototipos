# 2. Trocar e assinar plano

**Objetivo:** quem administra troca o plano de um workspace, sabendo antes de confirmar quando a troca vale e o que
acontece com a cota de Créditos de IA, e assina um plano para o workspace que não tem.

**Depende de:** 1. Aba Plano do workspace.

**Onde vale:** o en-admin, na aba Plano da tela do workspace: o botão "Trocar plano", o modal de trocar e de assinar
plano e o botão "Cancelar troca agendada".

**Protótipo:** https://pernalombr4.github.io/prototipos/creditos-de-ia-no-admin/?tela=workspace&id=4&aba=plano

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN401 | Uma troca é descida quando o novo plano tem intervalo mais curto ou, no mesmo intervalo, valor anual menor. As outras trocas são subida. | Standard mensal para Basic mensal é descida; Standard mensal para Advanced mensal é subida. | Obrigatório |
| RN402 | Uma subida vale na hora, e o Stripe cobra do proprietário do workspace a diferença proporcional até o fim do período. | Standard para Advanced em 09/12: a cota de Créditos de IA passa a 4.000 no período que termina em 27/12. | Obrigatório |
| RN403 | Uma descida vale na renovação da assinatura; até lá, a cota continua a do plano atual. | Standard para Basic em 09/12, com renovação em 27/12: 2.000 créditos de IA até 27/12, 1.000 depois. | Obrigatório |
| RN404 | Uma subida só pode acontecer em assinatura do Stripe, em dia e com os planos ligados no ambiente. | Clínica Vida, sem Stripe, não sobe de Basic para Standard pelo admin. | Obrigatório |
| RN405 | Uma assinatura só pode ter 1 troca agendada. | Com a descida para Basic agendada, outra troca só depois de cancelar essa. | Obrigatório |
| RN406 | Um plano assinado pelo admin cria uma assinatura sem Stripe, sem cobrança do plano, com o período começando na hora. | Workspace sem plano assina Standard em 09/12: período de 09/12/2026 a 08/01/2027. | Obrigatório |

## Trocar plano (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF401 | O botão "Trocar plano" do bloco Assinatura deve abrir o modal "Trocar plano", com o nome do workspace e o campo Plano. | Bruna clica em "Trocar plano" em Operações Sul; o modal abre com "Operações Sul". | Essencial | Obrigatório |
| RF402 | Cada opção do campo Plano deve mostrar o nome do plano e "<N> créditos de IA por período"; a do plano atual leva "(atual)". | A lista mostra "Standard (atual)" e "2.000 créditos de IA por período". | Importante | Obrigatório |
| RF403 | Com uma subida escolhida (RN401), o modal deve mostrar um aviso de alerta com a cobrança da RN402, a data do fim do período e a nova cota de Créditos de IA. | Advanced em Operações Sul: "Vale agora. O Stripe cobra do proprietário a diferença proporcional até 27/12/2026, e a cota de Créditos de IA passa para 4.000 créditos neste período." | Essencial | Obrigatório |
| RF404 | Com uma descida escolhida, o modal deve mostrar um aviso informativo com a data da renovação, a cota atual até lá e a nova cota depois (RN403). | Basic em Operações Sul: "Vale na renovação, em 27/12/2026...". | Essencial | Obrigatório |
| RF405 | Com o plano atual escolhido, o modal deve mostrar "Escolha um plano diferente do atual." e o botão "Trocar plano" do modal fica desabilitado. | Standard (atual) escolhido: o botão não responde. | Importante | Obrigatório |
| RF406 | Na assinatura sem Stripe, as opções acima do plano atual devem ficar desabilitadas, com "Assinatura sem Stripe só desce de plano pelo admin." abaixo do campo (RN404). | Clínica Vida, em Basic: Standard e Advanced desabilitados, com o cadeado e o texto. | Essencial | Obrigatório |
| RF407 | Na assinatura em atraso do Stripe, as opções acima do plano atual devem ficar desabilitadas, com "Assinatura em atraso não sobe de plano." abaixo do campo (RN404). | Assinatura do Stripe em atraso: só os planos abaixo do atual ficam liberados. | Essencial | Obrigatório |
| RF408 | Com os planos desligados no ambiente, as opções acima do plano atual devem ficar desabilitadas, com "Com os planos desligados, nenhuma assinatura sobe de plano." abaixo do campo (RN404). | Ambiente com os planos desligados: só os planos abaixo do atual ficam liberados. | Importante | Desejável |
| RF409 | Ao confirmar uma subida, o bloco Assinatura e as cotas do período devem mostrar na hora o novo plano e a cota dele (RN402). | Operações Sul sobe para Advanced: Plano atual "Advanced" e Créditos de IA "2.340 de 4.000". | Essencial | Obrigatório |
| RF410 | Ao confirmar uma descida, o bloco Assinatura deve mostrar o Plano pendente com a data da renovação, sem trocar o Plano atual (RN403). | Operações Sul desce para Basic: Plano atual "Standard" e "Basic a partir de 27/12/2026". | Essencial | Obrigatório |

## Troca agendada (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF421 | Com uma troca agendada, o bloco Assinatura deve mostrar o botão "Cancelar troca agendada". | Assinatura com Basic pendente: o botão aparece ao lado de "Trocar plano". | Essencial | Obrigatório |
| RF422 | "Cancelar troca agendada" deve tirar o plano pendente, e o bloco Assinatura deixa de mostrar "Plano pendente". | Bruna cancela a descida para Basic; a linha "Plano pendente" some. | Essencial | Obrigatório |
| RF423 | Com uma troca agendada, o botão "Trocar plano" deve ficar desabilitado, com a dica "Cancele a troca agendada antes de escolher outro plano." (RN405). | Bruna passa o mouse em "Trocar plano" com Basic pendente e lê a dica. | Importante | Obrigatório |

## Assinar plano (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF431 | O botão "Assinar plano" do workspace sem plano deve abrir o modal "Assinar plano", com o campo Plano e o aviso "O período começa agora e renova a cada <intervalo>. A cota de Créditos de IA é de <N> créditos por período." (RN406). | Standard escolhido no plano mensal: "...renova a cada 30 dias. A cota de Créditos de IA é de 2.000 créditos por período." | Essencial | Obrigatório |
| RF432 | Ao confirmar, a aba Plano deve trocar o estado vazio pelo bloco Assinatura e pelas cotas do período do plano assinado. | O workspace assina Standard; a aba mostra Standard, Ativa e Créditos de IA "0 de 2.000". | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI401 | `PUT /a/plans/subscriptions/[id]` | A troca vai com `action` e `planCode`: `upgrade` para subida, `downgrade` para descida e `cancel_pending` para cancelar a troca agendada. O admin escolhe a `action` pela RN401. | Obrigatório |
| RI402 | `POST /a/plans/subscriptions` | Assinar plano vai com `workspaceId` e `planCode`. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P401 | Como o admin sabe que os planos estão desligados no ambiente? O back não informa esse estado ao admin hoje; só recusa a subida com erro. | Raul | Sem a informação, a RF408 sai, e o admin mostra o erro que o back devolve ao confirmar |
