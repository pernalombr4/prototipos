# 33. Tarefas por item

**Objetivo:** o gestor vê a situação das tarefas de cada item, sabendo de qual item é cada tarefa, e recorta o painel inteiro por 1 item.

**Onde vale:** um painel novo, o Filtro e a lista do recorte de Tarefas › Painel, nas fontes "Todas as tarefas", "Tarefas agendadas" e "Tarefas rápidas".

**Já existe:** a agregação do painel separa por item e filtra por item só as tarefas de Rápidas. Nenhum painel mostra a fila de cada item com as tarefas de Agendadas, e o Filtro não tem Item.

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN701 | O item de uma tarefa de Rápidas é o item ligado à tarefa, criada na aba Tarefas do item ou pelo nó do Spaceflow. O item de uma tarefa de Agendadas é o item no fluxo da categoria. | O item "Impressora parada no TI" junta a tarefa criada na aba Tarefas dele, a tarefa do Spaceflow e a tarefa da etapa Análise. | Obrigatório |
| RN702 | A tarefa de Rápidas sem item ligado fica em "Sem item". | A tarefa criada em Tarefas › Rápidas, fora de um item, conta em "Sem item". | Obrigatório |
| RN703 | Em "Todos", os itens vão do que tem mais tarefas vencidas ao que tem menos, depois do maior total ao menor e depois pelo título. Nos outros filtros, vão do maior valor ao menor e depois pelo título. | Um item com 3 vencidas e 5 tarefas vem antes de um item com 1 vencida e 20 tarefas. | Obrigatório |
| RN912 | A fila de um responsável se divide em 5 partes, e cada tarefa cai em 1 parte só: Vencida é a aberta com prazo passado (Pendente, Em andamento ou Bloqueada); Pendente, Em andamento e Bloqueada são as outras abertas, pelo status; Concluída é a concluída no período. | Uma tarefa Em andamento com prazo de ontem cai em Vencida, e não em Em andamento. | Obrigatório |

## O painel (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF701 | O painel "Tarefas por item" deve mostrar 1 barra horizontal por item com tarefa na fila (RN701), com o título do item e, abaixo dele, a categoria. | Exemplo: a barra "Impressora parada no TI" mostra "Chamados de TI" abaixo do título. | Essencial | Obrigatório |
| RF702 | O painel deve mostrar os 10 primeiros itens, na ordem de RN703. | Exemplo: com 182 itens com tarefa, os outros 172 ficam só na tabela de "Ver todos". | Essencial | Obrigatório |
| RF703 | O painel deve ter o seletor "Todos", "Pendente", "Em andamento", "Vencida" e "Concluída", e abrir em "Todos". | O seletor aparece acima das barras, com "Todos" marcado. | Essencial | Obrigatório |
| RF704 | Em "Todos", cada barra deve se dividir nas 5 partes da fila (RN912), com o total na ponta e a legenda das partes que aparecem no painel. | Exemplo: a barra de um item mostra Vencida 2, Pendente 1 e Concluída 3, e 6 na ponta. | Essencial | Obrigatório |
| RF705 | Nos filtros "Pendente", "Em andamento", "Vencida" e "Concluída", cada barra deve mostrar só aquela parte da fila, com o valor na ponta. | Exemplo: em "Vencida", a barra do item mostra 2, o mesmo número da parte Vencida em "Todos". | Essencial | Obrigatório |
| RF706 | Nos filtros "Pendente", "Em andamento", "Vencida" e "Concluída", o item com 0 naquela parte deve sair do gráfico. | Exemplo: em "Vencida", o item sem tarefa vencida fica sem barra. | Essencial | Obrigatório |
| RF707 | As tarefas sem item (RN702) devem ficar fora das barras e aparecer no rodapé do painel como "<n> tarefas sem item", com o número do filtro escolhido. | Exemplo: em "Vencida", o rodapé mostra "12 tarefas sem item" quando 12 tarefas sem item estão vencidas. | Importante | Obrigatório |
| RF708 | O clique em "<n> tarefas sem item" deve abrir a lista das tarefas sem item no filtro escolhido. | Exemplo: em "Vencida", o clique abre a lista "Sem item · Vencida" com as 12. | Importante | Obrigatório |
| RF709 | O clique numa barra deve abrir a lista da fila do item no filtro escolhido: em "Todos", as abertas agora e as concluídas no período; nos outros filtros, só aquela parte. | Exemplo: a lista do item "Impressora parada no TI" traz a tarefa de Rápidas e a tarefa da etapa Análise. | Essencial | Obrigatório |
| RF710 | O resumo da lista de um item deve mostrar a categoria e a referência do item, as 5 partes da fila, o "No prazo" e o "Tempo médio", com a parte do filtro escolhido em destaque. | Exemplo: "Categoria" Chamados de TI, a referência do item, "Vencida" 2 em destaque, "No prazo" 50%, "Tempo médio" 1 d 4 h. | Importante | Obrigatório |
| RF711 | Se os filtros não trazem item com tarefa, o painel deve mostrar "Nenhum item com tarefa nesses filtros." no lugar das barras. | Exemplo: com o Responsável de uma pessoa que só tem tarefa sem item, o painel mostra a mensagem. | Importante | Obrigatório |

## A tabela de cada item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF712 | O cabeçalho do painel deve ter "Ver todos", que abre ao lado a tabela com cada item com tarefa na fila e a linha "Sem item", com as tarefas sem item (RN702). | Exemplo: com 182 itens com tarefa, a tabela mostra os 182 e a linha "Sem item". | Essencial | Obrigatório |
| RF713 | A tabela deve ter as colunas Ações, Item, Categoria, Pendentes, Em andamento, Vencidas, Concluídas, No prazo e Tempo médio. | A coluna Item mostra o título e, abaixo, a referência do item. | Essencial | Obrigatório |
| RF714 | A tabela deve abrir ordenada por Vencidas, da maior para a menor. | A 1ª linha é o item com mais vencidas. | Importante | Obrigatório |
| RF715 | O clique no título de cada coluna da tabela, menos Ações, deve ordenar a tabela por aquela coluna. | Exemplo: o clique em Tempo médio põe o maior tempo no topo. | Importante | Obrigatório |
| RF716 | O campo "Buscar item" deve filtrar a tabela pelo título e pela referência do item. | Exemplo: o trecho "CHAE41C" deixa só os itens com esse trecho na referência, e a contagem conta só esses. | Importante | Obrigatório |
| RF717 | A tabela deve carregar as linhas de 30 em 30, conforme o membro rola a tabela. | Exemplo: com 182 itens, a tabela abre com 30 e mostra os 182 depois de 6 rolagens. | Importante | Desejável |
| RF718 | O menu "⋮" da coluna Ações deve ter "Ver as tarefas", "Filtrar o painel por este item" e "Abrir o item". | O menu abre no clique em "⋮" de cada linha. | Essencial | Obrigatório |
| RF728 | Na linha "Sem item", o menu "⋮" deve ter só "Ver as tarefas". | O menu da linha "Sem item" não mostra "Filtrar o painel por este item" nem "Abrir o item". | Importante | Obrigatório |
| RF719 | "Ver as tarefas" deve abrir a lista da fila do item, com as abertas agora e as concluídas no período. | Exemplo: "Ver as tarefas" do item com 6 tarefas abre a lista com as 6. | Essencial | Obrigatório |
| RF720 | "Filtrar o painel por este item" deve fechar a tabela e pôr o item no filtro "Item" (RF723). | Exemplo: depois do clique, cada painel conta só as tarefas do item. | Importante | Obrigatório |
| RF721 | "Abrir o item" deve abrir o item na tela dedicada do item. | Exemplo: "Abrir o item" na linha "Impressora parada no TI" abre a tela desse item. | Importante | Obrigatório |
| RF722 | O rodapé da tabela deve avisar que a tarefa criada fora de um item aparece em "Sem item". | O texto está no protótipo. | Desejável | Desejável |

## O filtro Item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF723 | O Filtro deve ter "Item", com a escolha de 1 item, que vale para cada painel. | Exemplo: com o item "Impressora parada no TI", o número Abertas conta só as abertas desse item. | Essencial | Obrigatório |
| RF724 | O filtro "Item" deve ter um campo de busca pelo título e pela referência do item. | Exemplo: "toner" deixa na lista só os itens com "toner" no título. | Essencial | Obrigatório |
| RF725 | Com categorias escolhidas no filtro "Categoria", o filtro "Item" deve mostrar só os itens dessas categorias. | Exemplo: com "Chamados de TI" escolhida, a lista do filtro "Item" não mostra item de Contratos. | Importante | Obrigatório |
| RF726 | Se a categoria escolhida deixa de fora o item escolhido, o filtro "Item" deve voltar a "Todos os itens". | Exemplo: com o item "Compra de toner para Compras", escolher só "Chamados de TI" limpa o filtro "Item". | Importante | Obrigatório |
| RF727 | Com um item escolhido, o filtro "Item" deve mostrar o título do item e o "x" que volta a "Todos os itens". | Exemplo: o filtro mostra "Impressora parada no TI", e "Limpar filtros" também volta a "Todos os itens". | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI701 | `POST /ws/tasks/analytics` | Deve separar por item e filtrar por item também as tarefas de Agendadas, lendo o item no fluxo da categoria de cada tarefa de `/c-flow-item-tasks` (RN701). Hoje a separação e o filtro por item valem só para as tarefas de Rápidas. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P701 | A tabela de "Ver todos" mostra também a etapa em que o item está no fluxo da categoria? | produto | A tabela ganha a coluna Etapa |
| P702 | O item que o membro não lê, por permissão de categoria, aparece no painel com o título, ou como "Item sem acesso"? | produto e time de back | Define o rótulo da barra e da linha desse item |
| P703 | O filtro "Item" aceita mais de 1 item? | produto | RF723 passa a aceitar vários itens, como o filtro "Categoria" |
