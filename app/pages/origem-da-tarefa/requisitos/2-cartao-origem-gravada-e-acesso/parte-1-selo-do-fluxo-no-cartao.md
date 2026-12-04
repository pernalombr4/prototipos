# 1. Selo do fluxo no cartão

**Objetivo:** no quadro de Tarefas Rápidas, o membro distingue de relance a tarefa criada por fluxo e sabe qual fluxo a criou, sem abrir a tarefa.

**Onde vale:** Tarefas › Rápidas, cartão do quadro; a lista de tarefas da API.

**Protótipo:** https://pernalombr4.github.io/prototipos/origem-da-tarefa/. O quadro abre com 8 tarefas de fluxo e 4 criadas à mão; o atalho "Como é hoje" mostra o cartão atual.

## Selo no cartão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF501 | O cartão da tarefa criada por fluxo (RN951) deve mostrar o selo do fluxo, com o ícone de fluxo e o nome do fluxo, ao lado do selo da prioridade. | Cartão "Entrar em contato com o cliente": selos "Normal" e "Retorno ao cliente". | Essencial | Obrigatório |
| RF502 | O nome que não cabe no selo deve cortar em 1 linha, com a dica "Criada pelo fluxo <nome inteiro>" ao passar o mouse no selo. | Fluxo "Onboarding de novo colaborador com checklist de acessos, equipamentos e treinamentos obrigatórios": o selo corta, e a dica mostra o nome inteiro. | Importante | Obrigatório |
| RF503 | O leitor de tela deve ler o selo como "Criada pelo fluxo <nome>", sem ler o nome 2 vezes. | Com leitor de tela, o selo lê "Criada pelo fluxo Retorno ao cliente". | Importante | Obrigatório |
| RF504 | O cartão da tarefa criada à mão deve ficar como hoje, sem selo de origem (RN951). | Cartão "Atualizar a planilha de metas do trimestre": só o selo da prioridade. | Essencial | Obrigatório |
| RF505 | O cartão deve manter a altura de hoje com o selo novo. | Cartão com prioridade, selo de fluxo de nome longo e descrição de 3 linhas: mesma altura dos outros. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI501 | A lista de tarefas que o quadro lê | Deve devolver, para cada tarefa criada por fluxo, o id, o nome e o ícone do fluxo de origem. A tarefa criada à mão volta sem fluxo. Hoje a lista não devolve o nó executado. | Obrigatório |
