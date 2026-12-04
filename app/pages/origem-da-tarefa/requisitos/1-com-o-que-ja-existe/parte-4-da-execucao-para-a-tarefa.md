# 4. Da execução para a tarefa

**Objetivo:** quem está na execução do fluxo reconhece o fluxo e a execução pelo nome e pela data, e chega à tarefa que o nó Tarefa criou sem procurar no quadro.

**Depende de:** 1. A origem no detalhe da tarefa.

**Onde vale:** Spaceflows › <fluxo> › Execuções › <execução>: a trilha do topo e o painel do nó Tarefa, na aba Fluxo de Execução.

**Protótipo:** https://pernalombr4.github.io/prototipos/origem-da-tarefa/. "Abrir o caso" › "A do develop" e, na sidebar, a data da Execução abre a execução com o painel do nó Tarefa.

## Trilha da execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | A trilha da execução deve mostrar o nome do fluxo e a data e hora de início da execução, no lugar dos ids. | Hoje "Spaceflows > 2014 > Execuções > 30546"; depois, "Spaceflows > Retorno ao cliente > Execuções > <data e hora de início>". | Importante | Desejável |

## Nó Tarefa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF311 | O painel do nó Tarefa deve mostrar o bloco "Tarefa criada", entre o status do nó e Conexões, com o nome da tarefa, o Responsável e o "Status da tarefa". | Nó "Ligar para o cliente": "Entrar em contato com o cliente", o responsável e o selo "Pendente". | Essencial | Obrigatório |
| RF312 | O bloco deve ter o botão "Abrir a tarefa", que abre Tarefas › Rápidas com o detalhe da tarefa aberto. | O clique abre o detalhe de "Entrar em contato com o cliente", com Fluxo, Execução e Etapa do Fluxo na sidebar. | Essencial | Obrigatório |
| RF313 | O status da tarefa no bloco deve ser o status atual da tarefa, traduzido. | Tarefa concluída depois da execução: o bloco mostra "Concluída". | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI301 | A saída do nó Tarefa na execução | Já traz o id, a referência e o nome da tarefa criada; a tela lê o responsável e o status atual pela tarefa. | Obrigatório |
