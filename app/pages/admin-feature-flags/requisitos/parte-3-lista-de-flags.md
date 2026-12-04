# 3. Lista de flags

**Objetivo:** Produtos vê na lista de flags o valor no ambiente, os níveis, os workspaces da lista e o porte de cada
flag, e filtra por eles.

**Onde vale:** o en-admin, em Product › Features, a lista de flags.

## Lista de flags (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF110 | A lista de flags deve ter a coluna "Ambiente", com o valor no ambiente de cada flag. | A linha da flag do timesheet mostra Desligada. | Importante | Obrigatório |
| RF111 | A coluna "Ambiente" deve filtrar por 1 valor: Ligada ou Desligada. | O filtro Ligada mostra só as flags ligadas no ambiente. | Desejável | Opcional |
| RF122 | A lista de flags deve ter a coluna "Níveis", com os níveis que podem mudar o valor, em ícones e o nome da combinação (RN902). | A linha da flag do timesheet mostra os ícones do ambiente e do workspace e "Ambiente e workspace". | Importante | Obrigatório |
| RF123 | A coluna "Níveis" deve filtrar por 1 ou mais combinações. | O filtro "Só o ambiente" e "Ambiente e usuário" mostra as flags das 2 combinações. | Desejável | Opcional |
| RF124 | A coluna "Workspaces" deve mostrar os ícones dos workspaces da lista da flag, empilhados, os ligados primeiro: até 4 ícones e "+N" no resto. Sem workspace na lista, a célula fica vazia. | A flag com 6 workspaces na lista mostra 4 ícones e "+2". | Importante | Obrigatório |
| RF125 | O clique nos ícones da coluna "Workspaces" deve abrir um popover com o total e os workspaces em 2 grupos, Ligada e Desligada, com ícone, nome e referência, sem abrir a flag. | O clique nos ícones da flag com 6 workspaces abre o popover "6 workspaces na lista", e a tela da flag não abre. | Importante | Desejável |
| RF114 | A lista de flags deve ter a coluna "Porte", com o porte de cada flag. | A linha da flag do timesheet mostra "Grande". | Importante | Obrigatório |
| RF115 | A coluna "Porte" deve filtrar por 1 ou mais portes. | O filtro "Grande" mostra só as flags de porte "Grande"; "Grande" e "Média" juntos mostram as 2. | Importante | Obrigatório |

## Ajuda das colunas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF127 | Cada coluna com dado da lista de flags deve ter um ícone "i" ao lado do rótulo, que mostra a ajuda da coluna num tooltip, com o mouse ou com o foco do teclado. Os textos de ajuda estão no protótipo. | O mouse sobre o "i" de "Ambiente" mostra que o valor vem do admin de ambientes. | Desejável | Desejável |
| RF128 | O clique no ícone "i" não deve ordenar a coluna. | O clique no "i" de "Workspaces" mostra a ajuda, e a ordem da lista não muda. | Desejável | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S2 | O popover da coluna "Workspaces" mostra os ligados e os desligados. | Produtos | Com "só os ligados", o popover perde o grupo Desligada |
