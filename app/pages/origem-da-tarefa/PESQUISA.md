# Pesquisa: como outros produtos mostram a origem da tarefa

Relatório completo, com 17 produtos, tabela comparativa e fontes: `pesquisa-de-mercado/runs/2026-12-03-origem-da-tarefa-criada-por-fluxo/RELATORIO.md`.
Leitura em 2026-12-03. Rótulos: **[no uso]** visto na tela; **[só documentação]** lido na doc oficial;
**[comunidade]** relato de usuário. Prints do ClickUp em `evidencias/ref-clickup-*.jpg`.

## 1. Notion [sem acesso: plano pago]

- A automação de banco pede plano pago; a conta de pesquisa mostra só "Upgrade now".
- A doc não diz como a página criada por automação mostra o autor. Erro de automação gera aviso que leva à automação
  quebrada.

## 2. Twenty [só documentação e código]

- "Created by" mostra o ícone de automação e o nome do workflow, gravados na criação. O chip não é clicável.
- O registro guarda o id do workflow, sem o id da execução.
- Execuções ficam na vista "Workflow Runs", com entradas e saídas de cada passo; somem depois de 14 dias.

## 3. ClickUp [no uso]

- A atividade da tarefa diz "ClickBot (Retorno ao cliente via teste-pesquisa) criou esta tarefa": o bot no lugar do
  autor, o nome da automação e o lugar dela.
- Clicar no texto abre o editor da automação por cima da tarefa.
- A subtarefa criada mostra "Subtarefa de" com o link da tarefa que disparou.
- A tarefa não mostra a execução.

## 4. monday.com [só documentação]

- No log de atividade, a mudança feita por automação leva um ícone de robô no lugar da pessoa.
- Desde 2026-02, clicar no ícone abre o construtor da automação [comunidade].
- O "Automation Run history" filtra pelo item.

## 5. Pipefy [só documentação]

- A atividade do card diz "Card created via automation/connection", sem o nome da automação.
- A timeline do card diz se cada evento veio de pessoa, automação ou agente de IA, e mostra a automação que falhou.
- Os logs de automação (nome, card, status, data) são só para admins e duram 3 meses.

## 6. ServiceNow [só documentação]

- O registro tem o link "Flow Context", que abre a execução; da execução, "Open Flow" abre o fluxo.
- O link some para quem não tem o papel [comunidade]. Ver a execução e ver os dados dela são permissões separadas.
- O link da execução no registro só aparece se quem monta o fluxo usa a ação "Add Worknote Link to Context".

## 7. Camunda [só documentação]

- A lista de tarefas mostra o nome do processo; o detalhe tem a aba "Process", com o diagrama e a etapa atual.
- O membro vê o que veio antes e o que vem depois; a doc não cita link para a instância.

## 8. HubSpot [só documentação]

- Registro criado por workflow: "Record source" = Workflow e "Record source detail 1" = nome do workflow, gravados
  automaticamente e sem edição.
- Caminho inverso: os "Action logs" do workflow listam o registro com link (90 dias).

## 9. Jira Automation [só documentação]

- O histórico mostra o ator da regra ("Automation for Jira") no lugar da pessoa.
- O painel "Automation" do item mostra as últimas 8 execuções; o audit log da regra lista os itens tocados (90 dias).

## O padrão que todos seguem

- **A automação toma o lugar do autor**, com ícone ou nome de bot: monday.com, Pipefy, Asana, ClickUp, Jira, Twenty.
- **A execução mora num log de admin**, não na tarefa: Jira, HubSpot, Pipefy, Asana, ServiceNow, Twenty.
- **O log aponta para o registro:** toda execução lista o que tocou, com link. É o caminho inverso.
- **O log expira:** 14 dias (Twenty), 30 (Power Automate), 90 (Jira, HubSpot, Pipefy).

## O que nenhum deles faz

- **Mostrar na tarefa, por padrão, a execução que a criou**, com link. O ServiceNow chega perto, e só quando quem
  monta o fluxo pede.
- **Dizer a quem não tem permissão por que o link não está lá.** Quem documenta permissão esconde o link em silêncio.
- **Explicar em linguagem de membro por que a tarefa existe:** fluxo, etapa, o que a disparou e o que acontece ao
  concluir.

As 3 lacunas viraram, na rodada 2, os itens Fluxo, Execução e Etapa do Fluxo nos detalhes da tarefa, com o aviso embaixo.
