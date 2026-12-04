# 5. Histórico da flag

**Objetivo:** Produtos vê numa linha do tempo quem mudou a flag, o quê e quando, também por workspace.

**Onde vale:** o en-admin, na tela da flag: aba Histórico e aba Workspaces.

## Registro (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | O sistema deve gravar 1 registro por mudança numa flag: cada regra e cada campo do formulário, cada inclusão, troca de valor ou saída de workspace da lista e cada valor forçado de usuário. | Bruna inclui `cliente-piloto` Ligada; o histórico ganha 1 registro dessa inclusão. | Importante | Desejável |
| RF302 | Cada registro deve guardar o autor, a data e a hora, o nível (ambiente, workspace ou usuário), o alvo e o valor antes e depois. | O registro da inclusão guarda Bruna, 03/12/2026 10:40, Workspace, `cliente-piloto`, "Fora da lista" e Ligada. | Importante | Desejável |
| RF305 | Os registros de 1 ação só devem levar 1 lote em comum: a inclusão de 2 ou mais workspaces de uma vez, ou a mudança de "Quem pode mudar" com os workspaces que saíram da lista. | Bruna desliga "Muda por workspace" com 2 workspaces na lista; os 3 registros (a mudança e as 2 saídas) têm 1 lote em comum. | Importante | Desejável |
| RF306 | A mudança que chega do admin de ambientes deve entrar no histórico no nível Ambiente, com o autor "Admin de ambientes", e a mudança feita pelo sistema, com o autor "Sistema". | O admin de ambientes liga a flag; o registro tem o autor "Admin de ambientes". | Importante | Desejável |

## Linha do tempo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF303 | A tela da flag deve ter a aba "Histórico", uma linha do tempo agrupada por dia ("Hoje", "Ontem" ou a data), do mais recente ao mais antigo. | Depois de 3 mudanças hoje e 1 ontem, a aba mostra o grupo "Hoje" com 3 eventos, a última no topo, e o grupo "Ontem" com 1. | Importante | Desejável |
| RF307 | Cada evento deve ser 1 frase com o autor, a ação e o alvo, com a hora e o ícone do nível. | O evento diz "Bruna Tavares desligou a flag no workspace Cliente B", com 10:40 e o ícone de workspace. | Importante | Desejável |
| RF308 | O evento de mudança de campo deve mostrar o valor antes, riscado, e o valor depois, embaixo da frase. | "mudou o campo "Valor inicial para o usuário"" mostra "Começa desligada" riscado e "Começa ligada". | Importante | Desejável |
| RF309 | Os registros do mesmo lote devem virar 1 evento, com os nomes dos workspaces embaixo. Com mais de 3 nomes, "e mais N" mostra a lista inteira. | A mudança de níveis com 2 saídas vira 1 evento, "mudou os níveis", com "2 workspaces saíram da lista:" e os 2 nomes. | Importante | Desejável |
| RF304 | A aba "Histórico" deve filtrar pelo nível: "Todos", "Ambiente", "Workspace" ou "Usuário". | O filtro Workspace mostra só as mudanças da lista de workspaces. | Desejável | Opcional |
| RF310 | A aba "Histórico" deve buscar por workspace, usuário ou autor. | A busca "serra-alta" mostra só os eventos do workspace `serra-alta`. | Desejável | Desejável |

## Ver o histórico de 1 workspace (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF311 | O menu de cada workspace na aba Workspaces da flag deve ter "Ver o histórico", que abre a aba Histórico com a busca preenchida pela referência do workspace. | Bruna escolhe "Ver o histórico" na linha de `serra-alta`; a aba Histórico abre só com os eventos de `serra-alta`. | Desejável | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | A escolha do usuário na tela de funcionalidades não entra no histórico: é dele, e a estatística da flag já a conta. | Produtos | Com "entra", o histórico cresce com cada clique dos usuários |
