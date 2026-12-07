# Regras de tarefas: pesquisa

As 2 demandas tiveram pesquisa própria, em 2026-12-05. Seguem abaixo como estavam.

## Parte 1: Pontuação de tarefas
Consulta em 2026-12-05, pela documentação pública, sem conta e sem login. 2 perguntas:

- **(A)** Quem pontua um registro por lista de regras com peso, sem fórmula?
- **(B)** Quem mostra o valor no cartão e um total por coluna do quadro?

Legenda: **lida** = página oficial lida; **trecho** = a página bloqueou a leitura automática (403 ou 404) e o texto vem do trecho da própria página na busca; **comunidade** = fórum ou pedido.

### Resumo

| Produto | (A) Regras com peso | (B) Valor no cartão | (B) Total por coluna do quadro |
|---|---|---|---|
| HubSpot | Sim: propriedade + operador + valor + pontos (+ ou -) | não se aplica | não se aplica |
| Zoho CRM | Sim: critério + Somar ou Subtrair pontos | não se aplica | não se aplica |
| Salesforce Account Engagement | Parcial: automação com "Adjust Prospect Score" | não se aplica | não se aplica |
| monday.com | Não: fórmula | Sim | Só na tabela, por grupo |
| Notion | Não: fórmula | Sim | Sim: 1 cálculo por coluna, no topo |
| Twenty CRM | Não: workflow com código | Sim | Sim: 1 cálculo por coluna, no topo |
| ClickUp | Não: fórmula | Sim | Não no quadro; sim na lista |
| Pipefy | Não: automação "Executar fórmula" | Sim | Não; há pedido da comunidade |
| Jira | não se aplica | Estimativa | Não; pedido fechado em 2025-05-13 |
| Linear | não se aplica | Estimativa | Sim: contagem ou soma, alternável |
| Asana | não se aplica | Campo numérico | Não no quadro; sim na lista |

### O padrão

1. **Regra = condição de campo + pontos com sinal.** HubSpot e Zoho usam a mesma linha: campo, operador, valor, somar ou subtrair N.
2. **Teto existe; piso quase não.** HubSpot tem limite do total e o total pode ficar negativo. Os outros não falam em piso.
3. **A regra olha o registro relacionado.** HubSpot (empresa do contato, negócios associados); Notion, por fórmula.
4. **Mudar a regra pede decisão sobre o passado.** HubSpot reavalia tudo; Zoho pergunta "Update old records"; Salesforce mostra quantos registros mudam.
5. **Sem regra de pontos, sobra fórmula** (monday, Notion, ClickUp, Pipefy) ou código (Twenty).
6. **Total no quadro = tipo de cálculo + campo.** Notion, Twenty e Linear: o número fica ao lado do nome da coluna, contagem como padrão, troca com 1 clique.
7. **O total vale para o que a visão filtra** (Notion, ClickUp).

### O que ninguém faz

1. **Explicar a pontuação no próprio registro, regra por regra.** HubSpot mostra histórico; Zoho separa positivo, negativo e total.
2. **Pontos base.** Nas fontes lidas, a pontuação é só a soma das regras.
3. **Regra de peso para tarefa.** Toda regra de pontos sem fórmula é de lead, contato ou negócio, em CRM.
4. **Vários cálculos no pé da coluna do quadro.** Quem totaliza no quadro mostra 1 número.

### O que serve ao protótipo

| Referência | Uso |
|---|---|
| HubSpot e Zoho: linha campo + operador + valor + peso com sinal | a lista de regras |
| HubSpot: regra sobre registro associado | Chamado › Cliente › Tier no seletor de campo |
| HubSpot: limite do total | piso e teto opcionais |
| Salesforce e Zoho: avisar o efeito antes de salvar | confirmação "as tarefas que já existem não mudam" |
| Notion, Twenty, Linear: total da coluna configurável | o totalizador, que segue o modelo que o ENSPACE já tem no kanban de itens (no pé da coluna) |
| Ninguém explica a pontuação | o tooltip e o "Como a pontuação foi calculada" do painel, pedidos pelo card |

### Fontes

- HubSpot (lida): https://knowledge.hubspot.com/scoring/understand-the-lead-scoring-tool e https://knowledge.hubspot.com/properties/build-lead-scores
- Zoho CRM (lida): https://help.zoho.com/portal/en/kb/crm/automate-business-processes/scoring-rules/articles/multiple-scoring-rule
- Salesforce (lida, Trailhead): https://trailhead.salesforce.com/content/learn/modules/lead-scoring-and-grading-in-account-engagement/get-started-with-lead-scoring
- monday.com (trecho): https://monday.com/blog/crm-and-sales/lead-scoring-rules/ , https://support.monday.com/hc/en-us/articles/115005466609
- Notion (lida): https://www.notion.com/help/formulas e https://www.notion.com/help/boards
- Twenty (lida): https://docs.twenty.com/user-guide/workflows/how-tos/crm-automations/formula-fields e https://docs.twenty.com/user-guide/views-pipelines/capabilities/kanban-views.md
- ClickUp (trecho): https://help.clickup.com/hc/en-us/articles/20619000861207-Use-logic-functions-in-Formulas e https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-view
- Pipefy (lida): https://help.pipefy.com/en/articles/8451892-numeric-features-transform-data-in-results-with-pipefy e https://help.pipefy.com/en/articles/614605-card ; comunidade: https://community.pipefy.com/ideas/total-values-1234
- Jira (lida): https://support.atlassian.com/jira-software-cloud/docs/configure-estimation-and-tracking/ e https://jira.atlassian.com/browse/JSWCLOUD-6755
- Linear (lida): https://linear.app/docs/display-options ; estimativas (trecho, 404): https://linear.app/docs/estimates
- Asana (comunidade): https://forum.asana.com/t/summing-tasks-done-and-providing-breakdown-of-custom-columns/1089197

### Limites

- Sem exploração por dentro: a spec pede ao menos 2 produtos explorados com conta, e isso depende do sim da redatora para criar conta. Ficou só a documentação pública.
- A ajuda do ClickUp e do monday bloqueou a leitura (403), e a página de estimativas do Linear deu 404.
- Esta pesquisa mora só aqui: o agente de protótipos não escreve fora deste repositório, então ela não foi gravada no `pesquisa-de-mercado`.

## Parte 2: Bloqueio por tarefas (antes "Retenção do item")
A Fase 3 usa a pesquisa de mercado feita para esta demanda em 2026-12-05, no repositório `pesquisa-de-mercado`:

- `pesquisa-de-mercado\runs\2026-12-05-trava-de-status-por-tarefas-abertas\RELATORIO.md`: 30 produtos, com fonte e data
  de cada afirmação, a recomendação, o desenho mínimo e as 7 perguntas;
- `...\evidencias\ref-clickup-*.jpg`: o ClickUp no uso, na conta da redatora.

**Lacunas declaradas:**
- Só o ClickUp foi explorado no uso. Freshservice e Pipefy, os que travam de fábrica, vêm da documentação pública; a
  exploração deles pede conta temporária e o sim da redatora.
- Nenhum produto documenta o texto exato da recusa, nem o cartão que volta no kanban.

### As 5 obrigatórias

#### Pipefy
- **Como resolve:** a trava mora no campo de conexão entre o card pai e os cards de outro pipe. Uma opção avançada da
  conexão impede o card de ir para a fase seguinte enquanto os cards conectados não estão concluídos. A mesma opção
  barra a automação de mover card.
- **Serve:** a regra dentro da configuração de um campo, e a cobrança também fora da tela.
- **Não serve:** o nome e o efeito exato das opções vêm de 1 postagem de 2022, com relato de falha; a doc oficial atual
  não nomeia as opções.

#### ClickUp (explorado no uso)
- **Como resolve:** 2 ClickApps por espaço, Aviso incompleto e Aviso de dependência. Ao mudar para um status do grupo
  Fechado com subtarefa aberta, abre a janela "Esta tarefa tem 1 item não resolvidos", com a contagem por tipo, o link
  para a lista e os botões "Continuar sem resolver" e "Resolver". O X cancela a mudança.
- **Serve:** a janela que lista o que falta e leva até lá; o X que cancela sem gravar.
- **Não serve:** é aviso, e qualquer pessoa passa; o destino é fixo (grupo Fechado), sem escolher a opção; só olha a
  subtarefa, a mesma entidade.

#### monday.com
- **Como resolve:** sem trava por subitem. A comunidade usa automação que devolve o status para "Not Done". As regras de
  validação nativas (Pro e Enterprise) barram por colunas do próprio item e devolvem 422 na API.
- **Serve:** a recusa pela API com status HTTP e motivo.
- **Não serve:** a automação que desfaz, porque o item muda 2 vezes e o histórico registra as 2.

#### Notion
- **Como resolve:** sem validação nem trava. A automação de base faz o inverso: marca o pai como Done quando todos os
  filhos estão Done.
- **Serve:** nada para a trava. Mostra que o caminho inverso é pedido à parte (pergunta 7).

#### Twenty CRM
- **Como resolve:** sem trava. Os workflows disparam depois da gravação; não há validação nem gatilho antes de salvar
  documentado.
- **Serve:** nada. Confirma que, nos CRMs, a trava pede código.

### As extras

#### Freshservice
- **Como resolve:** Closure rules, por workspace, no fechamento e na resolução do ticket. 3 caixas de marcar, uma delas
  "All associated/linked tasks are complete". Conta nova nasce com a regra de tarefas ligada.
- **Serve:** é o caso mais próximo do ENSPACE: o registro e as tarefas são entidades diferentes, e a trava é de fábrica.
- **Não serve:** o status de destino é fixo; automação, agendador, mesclagem e importação passam por cima.

#### Jira
- **Como resolve:** Sub-Task Blocking Condition na transição que leva ao status. O admin escolhe os status de subtarefa
  que liberam. A transição some para quem não pode usá-la.
- **Serve:** a escolha dos status que liberam, que a redatora pediu ("ou em outro status que se configure").
- **Não serve:** só vale para subtarefa; a transição que some não diz por que sumiu.

#### Dynamics 365 Customer Service
- **Como resolve:** cancelar um caso exige as atividades fechadas. Ao resolver, aparece um aviso com o número de
  atividades abertas como link e o botão Confirm, que cancela as atividades.
- **Serve:** o número das abertas como link para elas.
- **Não serve:** o Confirm que fecha as tarefas por baixo (o inverso, pergunta 7).

#### BMC Helix e Zoho Desk
- **Como resolve:** BMC Helix trava a mudança de fase até as tarefas da fase fecharem; Zoho Desk, por departamento,
  não fecha o ticket pai com filho aberto.
- **Serve:** confirmam que a trava entre registro e tarefa é comum em processo e serviço.

### O padrão que todos seguem

- **A regra mora numa tela de administração,** nunca no quadro.
- **Quem trava, trava sem papel de exceção** (Freshservice, Jira, BMC Helix). O único bypass por papel documentado é o
  do HubSpot, em regras de pipeline que não olham tarefa.
- **Quem avisa mostra a contagem e leva até as tarefas** (ClickUp, Dynamics 365).

### O que nenhum deles faz

- **Escolher a opção exata do campo** que exige as tarefas. Freshservice e Dynamics usam o fechamento fixo; ClickUp, o
  grupo Fechado; Jira, a transição.
- **Listar as tarefas abertas na própria recusa,** com responsável e status. ClickUp e Dynamics mostram a contagem e
  mandam para outra tela.
- **Valer em todo canal ao mesmo tempo.** Freshservice, Pipedrive e HubSpot deixam automação, API ou importação passar.
  O ponto único de gravação do ENSPACE permite cobrar em todos.
