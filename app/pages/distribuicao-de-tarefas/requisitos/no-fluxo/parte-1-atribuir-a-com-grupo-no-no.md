# 1. Atribuir a com grupo no nó

**Objetivo:** quem monta o fluxo escolhe, no nó de tarefa, se a tarefa vai para um responsável definido ou para um membro sorteado de um grupo, com o critério do sorteio, e vê no canvas qual nó distribui.

**Onde vale:** Spaceflow, no editor do fluxo, no modal do nó de tarefa, seção "Permissões e Responsabilidade da Tarefa"; o cartão do nó no canvas.

**Protótipo:** https://pernalombr4.github.io/prototipos/distribuicao-de-tarefas/. "Ir para" › "Spaceflow, nó Analisar embargos", na barra do protótipo, abre o modal do nó.

## Atribuir a (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | O campo "Atribuir a" do nó de tarefa deve oferecer 2 escolhas: "Um responsável definido" e "Um membro sorteado de um grupo". | A lista do campo tem as 2 escolhas, cada uma com o seu ícone. | Essencial | Obrigatório |
| RF202 | Cada escolha do "Atribuir a" deve ter o "?" com a explicação da escolha. | "Um responsável definido": "Todas as tarefas vão para a mesma pessoa, membro do workspace ou usuário externo, escolhida na lista ou vinda de uma variável do fluxo." "Um membro sorteado de um grupo": "Cada tarefa vai para um membro ativo do grupo, escolhido por sorteio." | Importante | Desejável |
| RF211 | O "?" do rótulo "Atribuir a" deve dizer "Defina se todas as tarefas vão para o mesmo responsável ou para um membro sorteado de um grupo.". | A dica aparece com o mouse e com o Tab. | Importante | Desejável |
| RF203 | Com "Um responsável definido", o nó deve mostrar só o campo "Responsável", com a lista "Membros" e a lista "Variáveis", que aceitam o que o "Atribuir a" aceita hoje. | A ajuda diz "Escolha a pessoa na lista ou uma variável que traga o e-mail dela."; o campo "Grupo" não aparece. | Essencial | Obrigatório |
| RF204 | Com "Um membro sorteado de um grupo", o nó deve mostrar só o campo "Grupo", com busca, e cada grupo com a quantidade de membros ativos (RN901). | Exemplo: "Embargos Hispânicos", "8 membros ativos"; o campo "Responsável" não aparece. | Essencial | Obrigatório |
| RF205 | Com "Um membro sorteado de um grupo", o nó deve mostrar o campo "Critério do sorteio", com "Revezamento" (RN902) e "Menos tarefas pendentes" (RN903), e "Revezamento" escolhido quando o nó passa a usar grupo. | Cada opção tem o "?" com a explicação, e a ajuda abaixo do campo mostra a do critério escolhido. | Essencial | Obrigatório |
| RF206 | Se o grupo escolhido tem membro inativo, a ajuda do campo "Grupo" deve dizer "Fora do sorteio por estar inativo: <nomes>." (RN901). | Exemplo: grupo com 1 inativo; o nome dele aparece na ajuda. | Importante | Desejável |
| RF207 | Se o grupo escolhido não tem membro ativo e o nó tem responsável alternativo, o nó deve avisar "Este grupo não tem membro ativo. As tarefas vão para o responsável alternativo.". | O aviso aparece abaixo do campo "Grupo". | Essencial | Obrigatório |
| RF208 | Se o grupo escolhido não tem membro ativo e o nó não tem responsável alternativo, o nó deve avisar "Este grupo não tem membro ativo e não há responsável alternativo. As tarefas nascem sem responsável.". | Apagar o responsável alternativo troca o aviso. | Essencial | Obrigatório |
| RF209 | A ajuda do "Responsável alternativo" deve acompanhar a escolha do "Atribuir a". | "Um responsável definido": "Recebe a tarefa quando o responsável de "Atribuir a" não é encontrado." "Um membro sorteado de um grupo": "Recebe a tarefa quando o grupo não tem membro ativo." | Importante | Desejável |
| RF210 | Quando o fluxo é salvo, o sistema deve guardar a escolha do "Atribuir a", o responsável ou o grupo e o critério do sorteio de cada nó de tarefa. | Salvar, recarregar a página e abrir o nó mostra a mesma escolha, o mesmo grupo e o mesmo critério. | Essencial | Obrigatório |

## No canvas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF220 | Quando o nó distribui entre um grupo, o cartão do nó no canvas deve mostrar o selo "Distribui entre <grupo>". | Exemplo: "Distribui entre Embargos Hispânicos". Com "Um responsável definido", o selo não aparece. | Importante | Desejável |

## Transição (RT)

| ID | Requisito | Como conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RT201 | Na entrada da funcionalidade, cada nó de tarefa existente deve abrir com "Um responsável definido" e o responsável que já tinha. | Um fluxo salvo antes da entrada abre cada nó de tarefa com o mesmo responsável e cria as tarefas como antes. | Essencial | Obrigatório |
