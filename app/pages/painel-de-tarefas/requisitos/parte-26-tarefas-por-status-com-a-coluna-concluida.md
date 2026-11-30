# 26. Tarefas por status com a coluna Concluída

**Objetivo:** o gestor vê no mesmo painel as abertas de cada status e as concluídas no período.

**Onde vale:** o painel "Abertas por status" de Tarefas › Painel.

**Já existe:** o painel "Abertas por status" mostra as abertas agora de cada status, sem a coluna Concluída.

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## Tarefas por status (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF156 | O painel "Tarefas por status" deve mostrar 1 coluna por status, na ordem Pendente, Em andamento, Bloqueada e Concluída (RN903), com o total em cima de cada coluna. | Exemplo: 4 colunas com 52, 38, 6 e 125. | Essencial | Obrigatório |
| RF157 | As colunas Pendente, Em andamento e Bloqueada devem contar as abertas agora, e a coluna Concluída, as concluídas no período (RN908). | Exemplo: trocar o período muda só a coluna Concluída. | Essencial | Obrigatório |
| RF159 | O clique numa coluna deve abrir a lista das tarefas daquele status: as abertas pelo prazo, da mais antiga à mais distante, e as concluídas da conclusão mais recente à mais antiga. | Exemplo: o clique em Bloqueada abre a lista com as 6 bloqueadas, a de prazo mais antigo no topo. | Essencial | Obrigatório |
