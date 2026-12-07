# 3. Janela no quadro e na tela do item

**Objetivo:** no quadro e na tela do item, quem tenta gravar o que a regra barra vê numa janela as Tarefas Rápidas que
seguram o item e conclui ali as genéricas, sem sair da tela.

**Depende de:** 1. As regras de bloqueio; 2. Cobrança na gravação do item.

**Onde vale:** visualização em quadro (kanban) de cada categoria: cabeçalho da coluna, arrasto do cartão e "Mover
para" no menu do cartão; tela do item, botão Salvar.

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas, Épico › Bloqueio por tarefas, "Ir para" ›
"Usar no quadro de Demandas" e "Abrir DEM-4109 na aba Tarefas".

## O quadro (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | A coluna de um valor que alguma regra ativa da categoria cobra deve mostrar o ícone de lista com marcas e, no hover, "Pode exigir as Tarefas Rápidas concluídas." com o nome das regras. | Exemplo: no quadro de Demandas, a coluna Em produção mostra o ícone; a coluna Em homologação, não. | Importante | Desejável |
| RF202 | Quando a pessoa solta o cartão numa coluna, ou escolhe "Mover para" no menu do cartão, e alguma Tarefa Rápida segura o item, o quadro deve abrir a janela "Mover para <opção>" sem gravar. | Exemplo: arrastar a DEM-4109 para Em produção abre "Mover para Em produção". | Essencial | Obrigatório |
| RF203 | A janela deve mostrar o item, "<origem> → <destino>", "Regra de bloqueio: <nomes das regras>" e as Tarefas Rápidas que seguram o item, com nome, status e responsável. | Exemplo: "Aprovada para deploy → Em produção", "Regra de bloqueio: Em produção exige as tarefas concluídas" e 2 tarefas. | Essencial | Obrigatório |
| RF204 | O botão "Mover" só deve ficar habilitado quando nenhuma Tarefa Rápida segura o item; desabilitado, o tooltip diz "Conclua as tarefas abertas para mover." | Exemplo: depois de concluir as 2 tarefas abertas na janela, "Mover" habilita e grava a DEM-4109 em Em produção. | Essencial | Obrigatório |
| RF205 | Cancelar, Esc, o X e o clique fora da janela devem devolver o cartão à coluna de origem, com o aviso "Nada mudou. O cartão voltou para a coluna de origem." | Exemplo: Esc na janela devolve a DEM-4109 a Aprovada para deploy. | Essencial | Obrigatório |
| RF206 | Quando nenhuma Tarefa Rápida segura o item, o cartão deve mudar de coluna direto, sem a janela. | Exemplo: a DEM-4107, sem tarefa, vai para Em produção sem janela. | Essencial | Obrigatório |
| RF207 | Se o servidor recusar a gravação pela regra (outra sessão criou tarefa, por exemplo), o quadro deve abrir a janela "Mover para <opção>" com a lista que o servidor devolveu, no lugar do aviso de erro de hoje. | Exemplo: alguém cria uma Tarefa Rápida na DEM-4110 depois de o quadro carregar; arrastar a DEM-4110 para Em produção abre a janela com essa tarefa. | Essencial | Obrigatório |

## As tarefas na janela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF208 | A Tarefa Rápida genérica deve ter o botão "Concluir" na linha, com a permissão de concluir tarefa de hoje. | Exemplo: "Concluir" na tarefa "Escrever a nota da release" muda a linha para Concluída. | Essencial | Obrigatório |
| RF209 | As Tarefas Rápidas de aprovação e de formulário devem dizer onde concluir, sem o botão: "Tarefa de aprovação. Conclua na tela da tarefa." e "Tarefa de formulário. Conclua na tela da tarefa." | Exemplo: a tarefa de aprovação mostra o texto no lugar do botão. | Importante | Obrigatório |
| RF210 | Quando a última tarefa que segura o item é concluída, a janela deve mostrar "Nenhuma Tarefa Rápida segura o item. A mudança pode ser gravada." | Exemplo: concluir a 2ª tarefa da DEM-4109 mostra o texto e habilita "Mover". | Importante | Desejável |

## A tela do item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF211 | Quando a pessoa salva na tela do item uma mudança que a regra barra, a tela deve abrir a janela "Salvar o item", com as mesmas linhas e regras da janela do quadro, sem gravar. | Exemplo: mudar o Status da DEM-4102 para Cancelado e salvar abre "Salvar o item" com "Regra de bloqueio: Bug só fecha sem tarefa pendente". | Essencial | Obrigatório |
| RF212 | O botão "Salvar" da janela só deve ficar habilitado quando nenhuma Tarefa Rápida segura o item. | Exemplo: depois de concluir a tarefa na janela, "Salvar" grava o Cancelado. | Essencial | Obrigatório |
| RF213 | Cancelar a janela "Salvar o item" deve manter a mudança no formulário, sem gravar. | Exemplo: depois de Cancelar, o Status continua Cancelado no formulário, com "Alterações não salvas". | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P201 | A janela pode concluir Tarefa Rápida de outra pessoa? Hoje a aba Tarefas permite a quem pode editar a tarefa. | produto | O RF208. |
| P202 | O menu do cartão do kanban diz "Mover para"; o de tarefa, "Enviar para". O protótipo segue o produto em cada lugar. Unificar? | produto | O rótulo da janela e do menu. |
