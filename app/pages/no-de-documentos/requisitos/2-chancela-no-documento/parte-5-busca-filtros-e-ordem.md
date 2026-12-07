# 5. Busca, filtros e ordem da lista

**Objetivo:** quem administra o workspace acha a chancela na lista do cadastro pela busca, pelo período, pelos filtros rápidos e pelo filtro e pela ordem de cada coluna, como nas tabelas novas do produto.

**Onde vale:** a lista de Configurações › Chancelas.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, botão "Cadastro de chancelas" da barra inferior. A chave "Chancela por membro ligada no workspace" mostra a lista com a opção ligada e desligada.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN944 | Os filtros da lista se combinam: a chancela aparece só se passa em cada filtro ativo. A exceção são os filtros rápidos "Do workspace" e "Dos membros": ligados juntos, mostram as 2 listas. | "Dos membros" com a busca "rafa" mostra só Rafaela Montes. | Obrigatório |
| RN945 | As chancelas dos membros, o filtro rápido "Dos membros", o filtro rápido "Do workspace" e a coluna "Pertence a" só aparecem com a opção de chancela por membro ligada nas configurações do workspace. | Com a opção desligada, a fileira de filtros rápidos mostra só "Sem uso em fluxos". | Obrigatório |

## A barra e os filtros rápidos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF625 | O campo "Busca" deve filtrar a lista pelo nome, pela descrição e pelo nome do membro. Com texto, o campo mostra o ponto vermelho e o ✕ que apaga a busca. | Exemplo: "bogo" deixa só Filial Bogotá. | Importante | Desejável |
| RF639 | A barra deve mostrar "Atualizada em" com o período: "Todo o período", "Hoje", "Últimos 7 dias" e "Últimos 30 dias", que filtra a lista pela data de atualização da chancela. | Exemplo: em 03/12/2026, "Últimos 30 dias" mostra Jurídico Aurora, Filial Buenos Aires e Filial Bogotá. | Importante | Desejável |
| RF640 | Com a busca, o período ou algum filtro ativo, a barra deve mostrar o botão "Limpar filtros", com o ícone de funil riscado, que volta a lista ao estado inicial: sem busca, com "Todo o período" e sem filtro rápido nem filtro de coluna. | O botão some sem filtro ativo e, ao clicar, a lista volta às 6 chancelas. | Importante | Obrigatório |
| RF641 | À direita da barra, o botão "Colunas" deve mostrar e esconder as colunas da lista, menos Chancela. | Exemplo: desmarcar Descrição tira a coluna da lista. | Desejável | Desejável |
| RF642 | Abaixo da barra, a fileira de filtros rápidos deve mostrar "Do workspace", "Dos membros" e "Sem uso em fluxos". Cada botão liga e desliga o filtro: desligado, neutro; ligado, na cor do filtro (RN944). "Sem uso em fluxos" deixa só as chancelas do workspace sem fluxo. Com a opção de chancela por membro desligada, a fileira mostra só "Sem uso em fluxos" (RN945). | Exemplo: "Dos membros" deixa Rafaela Montes e Camila Duarte; "Sem uso em fluxos" deixa Diretoria financeira. | Importante | Obrigatório |
| RF643 | A seta à direita da barra deve recolher e expandir a fileira de filtros rápidos, com a dica "Recolher filtros" ou "Expandir filtros", e mostrar quantos filtros rápidos estão ligados. | Exemplo: com "Sem uso em fluxos" ligado e a fileira recolhida, a seta mostra 1. | Desejável | Desejável |
| RF644 | Quando nenhuma chancela passa nos filtros, a lista deve mostrar "Nenhuma chancela atende aos filtros." e o botão "Limpar filtros". | Exemplo: a busca "zzz" mostra o aviso e o botão. | Importante | Obrigatório |

## O cabeçalho das colunas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF645 | Cada coluna, menos Ações, deve ter o ícone de ordenar antes do rótulo: o clique ordena pela coluna e o 2º clique inverte a ordem. A lista abre ordenada por Chancela, de A a Z, e "Atualizada em" começa pela mais nova. | Exemplo: o 1º clique em "Atualizada em" põe Filial Buenos Aires e Filial Bogotá no topo, e o 2º põe Rafaela Montes. | Importante | Obrigatório |
| RF646 | Cada coluna, menos Ações, deve ter o funil do filtro depois do rótulo, como nas tabelas novas do produto. O funil abre o filtro da coluna e, com filtro aplicado, mostra o ponto. | Os 5 funis abrem o filtro, e o funil com filtro aplicado mostra o ponto. | Essencial | Obrigatório |
| RF647 | O filtro de Chancela e o de Descrição devem ser de texto, com os operadores Contém, Não contém, Igual, Diferente e as variantes que diferenciam maiúsculas, o ✓ que aplica, a lixeira que remove e "Adicionar Filtro". | Exemplo: Chancela "Contém filial" deixa Filial Buenos Aires e Filial Bogotá. | Importante | Obrigatório |
| RF648 | O filtro de "Pertence a" e o de "Usada em" devem ser de seleção, com a busca, "Todos", "Limpar" e as caixas de marcar, que aplicam no clique. "Pertence a" oferece Workspace e os membros que têm chancela; "Usada em" oferece os valores da coluna. | Exemplo: marcar Workspace em "Pertence a" deixa as 4 chancelas do workspace. | Importante | Obrigatório |
| RF649 | O filtro de "Atualizada em" deve oferecer os mesmos períodos da barra, e escolher um período num lugar muda o outro. | Exemplo: "Últimos 30 dias" no funil aparece também na barra. | Desejável | Desejável |
