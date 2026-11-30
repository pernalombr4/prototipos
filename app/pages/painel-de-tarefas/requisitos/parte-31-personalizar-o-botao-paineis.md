# 31. Personalizar: o botão Painéis

**Objetivo:** o membro vê numa lista cada painel do catálogo, mostra e esconde cada um com 1 clique e traz todos de volta.

**Onde vale:** o cabeçalho de Tarefas › Painel.

**Já existe:** "Adicionar painel", no modo "Personalizar", lista os painéis ocultos, e "Restaurar padrão" volta o arranjo padrão.

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN652 | O catálogo de painéis é fechado: o membro só mostra, esconde, move e redimensiona os painéis que o ENSPACE oferece. | O botão "Painéis" lista os mesmos painéis para cada membro. | Obrigatório |

## O botão Painéis (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF661 | O cabeçalho deve ter o botão "Painéis", com 1 caixa de marcar por painel, agrupada em "Números", "Prazo e SLA", "Volume, status e prioridade", "Responsáveis" e "Tempos". | Marcar ou desmarcar uma caixa mostra ou esconde o painel sem fechar o menu. | Desejável | Desejável |
| RF662 | O botão "Painéis" deve mostrar quantos painéis estão na tela e que o arranjo vale só para o membro. | Exemplo: "O arranjo vale só para você · 12 de 15 na tela". | Desejável | Desejável |
| RF663 | O painel que volta à tela deve entrar no lugar dele no arranjo padrão, entre os painéis que estão na tela, no tamanho padrão. | Exemplo: Tarefas vencidas volta entre SLA e Próximas a vencer. | Desejável | Desejável |
| RF664 | O botão "Painéis" deve ter "Mostrar todos", que traz de volta cada painel oculto, e fica desabilitado quando nada está oculto. | Com os 15 na tela, "Mostrar todos" aparece desabilitado. | Desejável | Desejável |
| RF666 | Se o membro oculta cada painel, a grade deve mostrar "Todos os painéis estão ocultos", com o pedido de marcar um painel no botão "Painéis". | Exemplo: desmarcar as 15 caixas mostra a mensagem. | Desejável | Desejável |
