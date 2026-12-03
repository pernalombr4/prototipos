# 4. Histórico da flag

**Objetivo:** Produtos vê quem mudou cada nível da flag, o quê e quando.

**Onde vale:** o admin do ENSPACE, na tela da flag.

## Histórico (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | O sistema deve gravar 1 registro por mudança feita no admin numa flag: estado no ambiente, valor padrão, inclusão, troca de estado ou saída de workspace da lista e valor forçado de usuário. | Bruna inclui `cliente-piloto` ligado; o histórico ganha 1 registro dessa inclusão. | Importante | Desejável |
| RF302 | Cada registro do histórico deve guardar quem mudou, a data e a hora, o nível (ambiente, workspace ou usuário), o alvo e o valor antes e depois. | O registro mostra "Bruna, 03/12/2026 10:40, workspace `cliente-piloto`: fora da lista → ligada". | Importante | Desejável |
| RF303 | A tela da flag deve ter a aba "Histórico", com os registros do mais recente ao mais antigo. | Depois de 3 mudanças, a aba mostra as 3, a última no topo. | Importante | Desejável |
| RF304 | A aba "Histórico" deve filtrar pelo nível. | O filtro "Workspace" mostra só as mudanças da lista de workspaces. | Desejável | Opcional |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | A escolha do usuário na tela de funcionalidades beta não entra no histórico: é dele, e a estatística da flag já a conta. | Produtos | Com "entra", o histórico cresce com cada clique dos usuários em flags "Beta" |
