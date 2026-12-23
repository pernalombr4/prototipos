# 13. Chancelas: busca, filtros e ordem da lista

**Objetivo:** quem administra o workspace acha a chancela na lista como nas tabelas novas do produto.

**Depende de:** 4. Chancelas do workspace; 5. Chancelas dos membros.

**Onde vale:** a lista de Configurações › Chancelas.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, botão "Cadastro de chancelas" da barra da base.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN161 | Uma chancela aparece na lista se passa em cada filtro ativo. A exceção são "Do workspace" e "Dos membros": ligados juntos, mostram as 2 listas. | "Dos membros" com a busca "rafa" mostra só Rafaela Montes. | Obrigatório |

## A barra (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF161 | O campo "Busca" deve filtrar pelo nome, pela descrição e pelo nome do membro. | Exemplo: "bogo" deixa só Filial Bogotá. | Importante | Desejável |
| RF162 | A barra deve filtrar por "Atualizada em": "Todo o período", "Hoje", "Últimos 7 dias" ou "Últimos 30 dias". | Exemplo: "Últimos 30 dias" esconde as chancelas mais antigas. | Importante | Desejável |
| RF163 | A barra deve ter os filtros rápidos "Do workspace", "Dos membros" e "Sem uso em fluxos", que ligam e desligam no clique. | Exemplo: "Sem uso em fluxos" deixa Diretoria financeira. | Importante | Obrigatório |
| RF164 | A seta à direita da barra deve recolher e expandir os filtros rápidos e mostrar quantos estão ligados. | Exemplo: com 1 filtro ligado e a fileira recolhida, a seta mostra 1. | Desejável | Opcional |
| RF165 | O botão "Colunas" deve mostrar e esconder as colunas da lista, menos Chancela. | Exemplo: desmarcar Descrição tira a coluna. | Desejável | Desejável |
| RF166 | Com filtro ou busca, a barra deve mostrar "Limpar filtros", que volta a lista ao estado inicial. | O botão some quando não há filtro. | Importante | Obrigatório |
| RF167 | Se a lista fica vazia com filtro ou busca, a lista deve mostrar "Nenhuma chancela atende aos filtros." e o botão "Limpar filtros". | Exemplo: a busca "zzz". | Importante | Obrigatório |

## O cabeçalho das colunas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF168 | Cada coluna, menos Ações, deve ordenar no clique e inverter a ordem no 2º clique. A lista abre por Chancela, de A a Z, e "Atualizada em" começa pela mais nova. | Exemplo: o 1º clique em "Atualizada em" põe a mais nova no topo. | Importante | Obrigatório |
| RF169 | Cada coluna, menos Ações, deve ter o filtro das tabelas novas do produto: de texto em Chancela e Descrição, de seleção em "Pertence a" e "Usada em", e de período em "Atualizada em". | Exemplo: Chancela "Contém filial" deixa Filial Buenos Aires e Filial Bogotá. | Importante | Obrigatório |
| RF170 | O período de "Atualizada em" deve ficar igual na coluna e na barra. | Exemplo: "Últimos 30 dias" na coluna aparece também na barra. | Desejável | Desejável |
