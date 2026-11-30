# Pesquisa: Timesheet nas tarefas rápidas

Relatório completo, com as fontes e os 37 prints do ClickUp explorado por dentro:
`pesquisa-de-mercado/runs/2026-11-30-timesheet-tarefas-rapidas/RELATORIO.md` (2026-11-30).

A forma vem do ClickUp, por pedido da redatora. As outras referências entram onde o ClickUp fica em silêncio.

## As referências obrigatórias e as extras

| Produto | Registro de tempo | O que leva para o protótipo |
|---|---|---|
| **ClickUp** (base) | timer no topo, campo "Rastrear tempo" na tarefa, 1 timer por pessoa, lançamento manual com o mesmo formulário, "Planilhas de horas" semanal, aprovação, 3 permissões | quase tudo: a forma, o formulário único, a grade semanal com a regra da diferença, a aprovação por semana e as permissões |
| **monday** | play na célula da coluna Time Tracking | o tempo como coluna da tabela, com o play dentro da célula |
| **Notion** | sem timer nativo; template com botões | nada |
| **Pipefy** | sem apontamento; mede o tempo do card na fase (SLA) | nada: SLA não é tempo trabalhado |
| **Twenty** | sem apontamento; pedido aberto na comunidade | nada |
| Wrike | outro timer pausa o atual; aprovação por semana | o aviso na troca de timer |
| Teamwork | timers estacionados, 1 rodando | confirma 1 timer rodando por pessoa |
| Toggl Track | rejeição com motivo; gestor envia por membro | o motivo obrigatório em "Solicitar alterações" |
| Harvest | lembrete de timer longo; não aprova com timer correndo | o alerta de timer esquecido; enviar a semana bloqueado com timer rodando |
| Clockify | "manter ou descartar" ao voltar; trava por data | as ações do timer esquecido |
| Runrun.it, Everhour | relatório separa tempo do botão e tempo digitado | o ícone de origem em cada lançamento |

## O padrão que todos seguem

- 1 timer rodando por pessoa. Nenhum produto roda 2 ao mesmo tempo; o ClickUp fechou o pedido.
- O lançamento é a unidade: início, fim ou duração, nota, pessoa e tarefa. O total da tarefa é a soma.
- O mesmo formulário em todas as portas: topo, tarefa e grade.
- Planilha semanal por pessoa, com linhas por tarefa e colunas por dia.
- Aprovação por pessoa e semana: aberta, enviada, aprovada (trava) ou devolvida.

## O que nenhum deles faz

Os 4 silêncios do ClickUp, que pesam mais na tarefa rápida, onde a pessoa troca de tarefa várias vezes por dia:

| Silêncio do ClickUp | O que o protótipo faz | Fase |
|---|---|---|
| O segundo timer para o primeiro sem aviso | toast "Timer de X parado: N registrados", com Desfazer | MVP |
| "90" vira 90 horas sem confirmação | prévia "Será registrado como 90h" e aviso acima de 24h | MVP |
| Timer esquecido sem alerta | alerta acima de 8h com Ajustar o fim, Manter e Descartar | Fase 2 |
| Sobreposição aceita em silêncio | aviso, sem bloqueio | Fase 2 |

Ficam fora, de propósito:
- vários timers ao mesmo tempo (ninguém faz);
- detecção de ociosidade (exige app de desktop);
- tags de lançamento e taxa por hora (decisão da redatora);
- barra contra a estimativa (a tarefa rápida não tem estimativa);
- timer ligado ao status "em andamento", como no Runrun.it (foge do ClickUp e misturaria a troca de Responsável que o status já faz).
