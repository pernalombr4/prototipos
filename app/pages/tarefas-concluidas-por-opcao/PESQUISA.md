# Tarefas concluídas por opção: pesquisa

A Fase 3 usa a pesquisa de mercado feita para esta demanda em 2026-12-05, no repositório `pesquisa-de-mercado`:

- `pesquisa-de-mercado\runs\2026-12-05-trava-de-status-por-tarefas-abertas\RELATORIO.md`: 30 produtos, com fonte e data
  de cada afirmação, a recomendação, o desenho mínimo e as 7 perguntas;
- `...\evidencias\ref-clickup-*.jpg`: o ClickUp no uso, na conta da redatora.

**Lacunas declaradas:**
- Só o ClickUp foi explorado no uso. Freshservice e Pipefy, os que travam de fábrica, vêm da documentação pública; a
  exploração deles pede conta temporária e o sim da redatora.
- Nenhum produto documenta o texto exato da recusa, nem o cartão que volta no kanban.

## As 5 obrigatórias

### Pipefy
- **Como resolve:** a trava mora no campo de conexão entre o card pai e os cards de outro pipe. Uma opção avançada da
  conexão impede o card de ir para a fase seguinte enquanto os cards conectados não estão concluídos. A mesma opção
  barra a automação de mover card.
- **Serve:** a regra dentro da configuração de um campo, e a cobrança também fora da tela.
- **Não serve:** o nome e o efeito exato das opções vêm de 1 postagem de 2022, com relato de falha; a doc oficial atual
  não nomeia as opções.

### ClickUp (explorado no uso)
- **Como resolve:** 2 ClickApps por espaço, Aviso incompleto e Aviso de dependência. Ao mudar para um status do grupo
  Fechado com subtarefa aberta, abre a janela "Esta tarefa tem 1 item não resolvidos", com a contagem por tipo, o link
  para a lista e os botões "Continuar sem resolver" e "Resolver". O X cancela a mudança.
- **Serve:** a janela que lista o que falta e leva até lá; o X que cancela sem gravar.
- **Não serve:** é aviso, e qualquer pessoa passa; o destino é fixo (grupo Fechado), sem escolher a opção; só olha a
  subtarefa, a mesma entidade.

### monday.com
- **Como resolve:** sem trava por subitem. A comunidade usa automação que devolve o status para "Not Done". As regras de
  validação nativas (Pro e Enterprise) barram por colunas do próprio item e devolvem 422 na API.
- **Serve:** a recusa pela API com status HTTP e motivo.
- **Não serve:** a automação que desfaz, porque o item muda 2 vezes e o histórico registra as 2.

### Notion
- **Como resolve:** sem validação nem trava. A automação de base faz o inverso: marca o pai como Done quando todos os
  filhos estão Done.
- **Serve:** nada para a trava. Mostra que o caminho inverso é pedido à parte (pergunta 7).

### Twenty CRM
- **Como resolve:** sem trava. Os workflows disparam depois da gravação; não há validação nem gatilho antes de salvar
  documentado.
- **Serve:** nada. Confirma que, nos CRMs, a trava pede código.

## As extras

### Freshservice
- **Como resolve:** Closure rules, por workspace, no fechamento e na resolução do ticket. 3 caixas de marcar, uma delas
  "All associated/linked tasks are complete". Conta nova nasce com a regra de tarefas ligada.
- **Serve:** é o caso mais próximo do ENSPACE: o registro e as tarefas são entidades diferentes, e a trava é de fábrica.
- **Não serve:** o status de destino é fixo; automação, agendador, mesclagem e importação passam por cima.

### Jira
- **Como resolve:** Sub-Task Blocking Condition na transição que leva ao status. O admin escolhe os status de subtarefa
  que liberam. A transição some para quem não pode usá-la.
- **Serve:** a escolha dos status que liberam, que a redatora pediu ("ou em outro status que se configure").
- **Não serve:** só vale para subtarefa; a transição que some não diz por que sumiu.

### Dynamics 365 Customer Service
- **Como resolve:** cancelar um caso exige as atividades fechadas. Ao resolver, aparece um aviso com o número de
  atividades abertas como link e o botão Confirm, que cancela as atividades.
- **Serve:** o número das abertas como link para elas.
- **Não serve:** o Confirm que fecha as tarefas por baixo (o inverso, pergunta 7).

### BMC Helix e Zoho Desk
- **Como resolve:** BMC Helix trava a mudança de fase até as tarefas da fase fecharem; Zoho Desk, por departamento,
  não fecha o ticket pai com filho aberto.
- **Serve:** confirmam que a trava entre registro e tarefa é comum em processo e serviço.

## O padrão que todos seguem

- **A regra mora numa tela de administração,** nunca no quadro.
- **Quem trava, trava sem papel de exceção** (Freshservice, Jira, BMC Helix). O único bypass por papel documentado é o
  do HubSpot, em regras de pipeline que não olham tarefa.
- **Quem avisa mostra a contagem e leva até as tarefas** (ClickUp, Dynamics 365).

## O que nenhum deles faz

- **Escolher a opção exata do campo** que exige as tarefas. Freshservice e Dynamics usam o fechamento fixo; ClickUp, o
  grupo Fechado; Jira, a transição.
- **Listar as tarefas abertas na própria recusa,** com responsável e status. ClickUp e Dynamics mostram a contagem e
  mandam para outra tela.
- **Valer em todo canal ao mesmo tempo.** Freshservice, Pipedrive e HubSpot deixam automação, API ou importação passar.
  O ponto único de gravação do ENSPACE permite cobrar em todos.
