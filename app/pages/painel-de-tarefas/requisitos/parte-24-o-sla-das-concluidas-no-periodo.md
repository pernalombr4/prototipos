# 24. O SLA das concluídas no período

**Objetivo:** o gestor vê no mesmo painel a situação do prazo das concluídas no período, ao lado da situação das abertas.

**Onde vale:** o painel "Saúde dos prazos" de Tarefas › Painel.

**Já existe:** o painel "Saúde dos prazos" mostra Vencidas, Vencem em 7 dias, No prazo e Sem prazo das abertas agora, nas cores da situação, e o clique numa situação abre a lista das abertas dela. O painel "No prazo" mostra a porcentagem das concluídas no prazo, sem dividir por situação.

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## O SLA (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF401 | O painel "SLA" deve ter o seletor "Abertas agora" e "Concluídas no período", e abrir em "Abertas agora". | O seletor aparece acima das colunas, com "Abertas agora" marcado. | Importante | Obrigatório |
| RF403 | Em "Concluídas no período", o painel deve mostrar 1 coluna por situação da concluída, na ordem Atrasada, No prazo e Sem prazo (RN907, linhas 5 a 7). | Exemplo: 3 colunas com 30, 70 e 25. | Importante | Obrigatório |
| RF417 | Em "Concluídas no período", o clique numa coluna deve abrir a lista das concluídas daquela situação, da conclusão mais recente à mais antiga. | Exemplo: o clique em Atrasada abre a lista "Concluídas no período · Atrasada". | Importante | Obrigatório |
