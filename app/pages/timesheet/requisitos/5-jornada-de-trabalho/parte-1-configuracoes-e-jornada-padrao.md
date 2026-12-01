# 1. Configurações e jornada padrão

**Objetivo:** o owner abre as Configurações do timesheet e define a jornada padrão do workspace: os dias de trabalho e
as horas de cada dia.

**Onde vale:** Tarefas › Timesheet, botão "Configurações" e o painel "Configurações do timesheet", aba "Jornada de
trabalho".

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. No menu, Tarefas › Timesheet; depois, "Configurações",
à direita da faixa. "Papel" em "Membro sem as permissões" esconde o botão.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN450 | Só o owner pode alterar a jornada de trabalho do workspace. | Eduardo, membro full, não abre as Configurações do timesheet. | Obrigatório |

## Botão e painel (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF450 | A faixa de cada aba da página Timesheet deve mostrar o botão "Configurações", com o ícone e o nome, só para o owner (RN450). | Bruna, owner, vê "Configurações" à direita da faixa; "Papel" em "Membro sem as permissões" não mostra o botão. | Essencial | Obrigatório |
| RF451 | "Configurações" deve abrir o painel lateral "Configurações do timesheet", na aba "Jornada de trabalho". | O painel abre com o título "Configurações do timesheet" e a aba "Jornada de trabalho" ativa. | Essencial | Obrigatório |
| RF452 | Se quem não é owner tenta gravar a jornada pela API, o back deve recusar com 403, sem alterar a jornada (RN450). | Caio envia pela API uma jornada de 6h; a resposta é 403, e o padrão continua 8h. | Essencial | Obrigatório |

## Padrão do workspace (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF453 | A seção "Padrão do workspace" deve mostrar "Dias de trabalho": 7 botões, de seg a dom, que ligam e desligam o dia. | Clicar em "sáb" liga o sábado; clicar de novo desliga. | Essencial | Obrigatório |
| RF454 | Ligar um dia deve dar ao dia o valor de "Horas por dia". | Com 8h em "Horas por dia", ligar o sábado dá 8h ao sábado. | Essencial | Obrigatório |
| RF455 | O campo "Horas por dia" deve aceitar de 0,5h a 24h, de 0,5 em 0,5, e valer para cada dia ligado. | 6 em "Horas por dia" com seg a sex ligados: cada dia passa a 6h. | Essencial | Obrigatório |
| RF456 | Sem dia ligado, o campo "Horas por dia" deve ficar desabilitado. | Com os 7 dias desligados, o campo não aceita valor. | Importante | Obrigatório |
| RF457 | A chave "Horas diferentes em cada dia", ligada, deve trocar "Horas por dia" por 1 campo por dia, de 0h a 24h, de 0,5 em 0,5, habilitado só nos dias ligados. | Chave ligada com seg a sex: 7 campos, sáb e dom desabilitados; 4 na sexta dá 4h só à sexta. | Essencial | Obrigatório |
| RF458 | Quando o owner desliga "Horas diferentes em cada dia", o sistema deve dar a cada dia ligado as horas do primeiro dia ligado. | Seg 8h e sex 4h; desligar a chave deixa seg a sex com 8h. | Importante | Obrigatório |
| RF459 | Se o owner digita um valor fora da faixa do campo, o campo deve ficar com o limite mais próximo da faixa. | 30 em "Horas por dia" vira 24; 0 vira 0,5. | Importante | Desejável |
| RF460 | O editor deve mostrar o resumo da jornada: "<n>h por dia · <total>h por semana" com horas iguais nos dias ligados, e "<total>h por semana" com horas diferentes. | Seg a sex com 8h: "8h por dia · 40h por semana". Seg a qui com 8h e sex com 4h: "36h por semana". | Importante | Obrigatório |
| RF461 | Sem dia ligado, o resumo deve mostrar "Nenhum dia de trabalho selecionado." em destaque de alerta. | Desligar os 7 dias mostra o aviso no lugar do resumo. | Importante | Obrigatório |

## Salvar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF462 | "Salvar" deve gravar a jornada e fechar o painel. | Padrão trocado para 6h e salvo: o painel fecha, e a quinta da grade passa a ter jornada de 6h. | Essencial | Obrigatório |
| RF463 | "Cancelar" e o fechar do painel devem descartar o que não foi salvo. | Trocar para 6h, cancelar e reabrir: o padrão mostra 8h. | Essencial | Obrigatório |
| RF464 | Se outro owner salvou as Configurações depois que o painel abriu, o sistema deve recusar a gravação e mostrar o aviso de que outra pessoa salvou, com "Recarregar". | Bruna e outro owner abrem o painel; o outro salva; Bruna salva e vê o aviso, e o que o outro salvou fica. | Importante | Desejável |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI450 | Rota de gravação das Configurações do timesheet <a definir> | Deve guardar as horas de cada dia da semana do padrão, de seg a dom, com a versão da configuração. | Obrigatório |
| RI451 | Rota de gravação das Configurações do timesheet <a definir> | Deve responder 412, sem gravar, quando a versão enviada é anterior à gravada. | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P3 | Qual é o texto do aviso de RF464? O protótipo não tem a tela. | Produtos | Texto do aviso nos 3 idiomas |
| S1 | No protótipo, 0 num dia com "Horas diferentes em cada dia" desliga o dia (RN541). | Produtos | O dia com 0h continua ligado, com 0h, ou desliga |
