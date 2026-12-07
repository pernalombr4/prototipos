# 4. Mudança pendente na aba Tarefas

**Objetivo:** quem precisa liberar as tarefas fora da janela leva a mudança para a aba Tarefas do item e grava a mudança
ali quando nada mais segura o item, sem voltar ao quadro.

**Depende de:** 3. Janela no quadro e na tela do item.

**Onde vale:** as janelas "Mover para <opção>" e "Salvar o item"; tela do item, aba Tarefas.

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas, Épico › Bloqueio por tarefas, "Ir para" ›
"Usar no quadro de Demandas", arrastar a DEM-4109 para Em produção e "Abrir as tarefas do item".

## A mudança pendente (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF451 | A janela deve ter o botão "Abrir as tarefas do item", que fecha a janela sem gravar, guarda a mudança e abre a tela do item na aba Tarefas. | Exemplo: na janela da DEM-4109, o botão devolve o cartão a Aprovada para deploy e abre a DEM-4109 na aba Tarefas. | Essencial | Obrigatório |
| RF452 | Com a mudança guardada, a aba Tarefas deve mostrar no topo "Mudança pendente: <campo> para <valor>" e "<n> de <total> Tarefas Rápidas liberadas. Conclua as demais para gravar a mudança." | Exemplo: "Mudança pendente: Status para Em produção" e a contagem das Tarefas Rápidas liberadas da DEM-4109. | Essencial | Obrigatório |
| RF453 | A contagem deve mudar a cada Tarefa Rápida liberada na aba. | Exemplo: concluir "Escrever a nota da release" soma 1 à contagem. | Importante | Obrigatório |
| RF454 | O bloco deve ter o botão da ação: "Mover para <opção>", quando a mudança veio do quadro, ou "Salvar a mudança", quando veio da tela do item; o botão só fica habilitado quando nenhuma Tarefa Rápida segura o item. | Exemplo: com as 2 tarefas concluídas, "Mover para Em produção" habilita e grava a DEM-4109. | Essencial | Obrigatório |
| RF455 | Quando nenhuma Tarefa Rápida segura o item, o bloco deve mostrar "Nenhuma Tarefa Rápida segura o item. A mudança pode ser gravada." | Exemplo: depois da 2ª tarefa concluída, o texto aparece. | Importante | Desejável |
| RF456 | O botão "Descartar" deve esquecer a mudança e tirar o bloco da aba. | Exemplo: "Descartar" tira o bloco; a DEM-4109 continua em Aprovada para deploy. | Essencial | Obrigatório |
| RF457 | Se o servidor recusar a gravação feita pelo bloco, a tela deve abrir a janela com a lista que o servidor devolveu. | Exemplo: alguém cria uma Tarefa Rápida na DEM-4109 antes do clique; "Mover para Em produção" abre a janela com essa tarefa. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P451 | A mudança guardada continua depois de recarregar a página, em outra aba do navegador ou para outra pessoa? O protótipo guarda só na sessão aberta. | produto e time técnico | Onde a mudança se guarda e o RF452. |
| P452 | A mudança guardada guarda 1 campo só ou todos os campos que a gravação mudava? O protótipo guarda os campos da regra. | produto | O RF452 e o RF454. |
