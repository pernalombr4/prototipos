# 7. Aba Features do workspace

**Objetivo:** Produtos vê e controla, pela tela do workspace, as flags em que o workspace está na lista.

**Onde vale:** o en-admin, na tela do workspace (Workspaces › Detalhes do Workspace).

## Aba Features (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF112 | A tela do workspace deve ter a aba "Features", com 1 linha por flag em que o workspace está na lista e as colunas Flag, Níveis, "Neste workspace", Ambiente e "Valor final". | Em `cliente-piloto`, a aba mostra a flag do timesheet com "Neste workspace" Ligada e Ambiente Desligada. | Importante | Desejável |
| RF501 | A coluna "Valor final" deve aplicar a ordem de decisão RN903 sem o valor forçado: Ligada, Desligada ou "Usuário escolhe", com o valor inicial. | Flag Desligada no ambiente, "Ambiente, workspace e usuário", Ligada em `cliente-piloto`: "Valor final" mostra "Usuário escolhe". | Importante | Desejável |
| RF502 | Cada coluna com dado da aba deve ter um ícone "i" ao lado do rótulo, que mostra a ajuda da coluna num tooltip, com o mouse ou com o foco do teclado, sem ordenar a coluna. | O mouse sobre o "i" de "Valor final" mostra que o valor não conta o valor forçado. | Desejável | Desejável |

## Incluir e controlar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF503 | O botão "Incluir features" deve abrir a escolha das flags que mudam por workspace, estão no código e ainda não têm o workspace na lista, cada uma com a chave e o valor no ambiente, e o valor delas no workspace: Ligada ou Desligada. | Bruna marca 2 flags, escolhe Ligada e inclui; as 2 linhas aparecem com "Neste workspace" Ligada. | Importante | Desejável |
| RF504 | A ajuda do campo de flags deve dizer quantas flags não mudam por workspace e que, para incluir uma delas, é preciso ligar "Muda por workspace" na aba Dados dela. | Com 3 flags "Só o ambiente", a ajuda diz que 3 flags não mudam por workspace e não aparecem. | Desejável | Desejável |
| RF505 | A coluna Ações deve ser a 1ª da aba, com "Ligar neste workspace" ou "Desligar neste workspace", "Abrir a flag" e "Tirar da lista", também no clique direito na linha. | O clique direito na linha do timesheet abre o mesmo menu da coluna Ações. | Importante | Desejável |
| RF506 | Ligar, desligar e tirar da lista devem pedir confirmação antes de gravar. | Bruna escolhe "Tirar da lista" na flag do timesheet; nada muda até ela confirmar. | Importante | Desejável |
| RF507 | Cada mudança feita na aba deve entrar no histórico da flag, no nível Workspace, com o autor e a ação. | Bruna desliga o timesheet em `cliente-piloto` pela aba Features; o histórico da flag mostra o evento com o autor Bruna. | Importante | Desejável |
| RF508 | Na flag que saiu do código, a linha deve ficar sem ações. | A linha de uma flag "Fora do código" não tem menu na coluna Ações nem no clique direito. | Desejável | Desejável |
