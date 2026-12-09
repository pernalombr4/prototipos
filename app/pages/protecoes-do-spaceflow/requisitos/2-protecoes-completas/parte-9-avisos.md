# 9. Avisos: quem recebe, quando e o que gera aviso

**Objetivo:** quem configura o fluxo escolhe as pessoas e os cargos que recebem os avisos das proteções, a frequência do aviso e os eventos que geram aviso.

**Onde vale:** o grupo Avisos da aba Proteções; o e-mail e o sino de notificações de quem recebe.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "Completa" na barra de baixo.

## Quem recebe, quando e o quê (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF070 | Na versão completa, com o aviso ligado, o grupo deve ter "Quem recebe", com pessoas e cargos do workspace e o dono marcado "(dono do fluxo)". | A lista separa Pessoas e Cargos. | Importante | Desejável |
| RF071 | O grupo deve ter "Quando avisar" com "Na hora", "Resumo a cada hora" e "Resumo diário". | "Resumo diário" manda 1 aviso por dia, às 8h, só quando algo aconteceu. | Importante | Desejável |
| RF072 | O grupo deve ter "O que gera aviso", com escolha múltipla entre: disparo segurado, retido ou ignorado; fluxo pausado; cadeia de disparos interrompida; teto de IA atingido. | Marcar só "Fluxo pausado" gera aviso só da pausa. | Importante | Desejável |
| RF073 | Se a regra de aviso está ligada com a lista de destinatários vazia, o sistema deve mostrar "Escolha ao menos uma pessoa ou um cargo." e desabilitar "Salvar". | Tirar o dono da lista bloqueia o salvar. | Importante | Desejável |
