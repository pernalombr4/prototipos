# 1. Regra dos 3 níveis no servidor

**Objetivo:** o servidor guarda o estado de cada flag no ambiente e a lista de workspaces da flag, decide o valor de cada
usuário no workspace em que ele está e responde esse valor ao front e ao back.

**Onde vale:** a leitura das flags pelo front; a regra de negócio do back que fica atrás de uma flag; as flags que já
existem hoje.

## Estado e lista de workspaces (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | O sistema deve guardar, em cada flag, o estado no ambiente, entre os 4 da RN902. | A flag do timesheet gravada como "Por workspace" volta como "Por workspace" na leitura seguinte. | Essencial | Obrigatório |
| RF002 | O sistema deve guardar, em cada flag, uma lista de workspaces, cada um com o estado ligada ou desligada. | A flag do timesheet guarda `enspace-interno` ligada e `cliente-piloto` desligada. | Essencial | Obrigatório |
| RF003 | Se um workspace que já está na lista de uma flag é incluído de novo nela, o sistema deve recusar a inclusão e manter o estado gravado. | `enspace-interno` já está ligada; a 2ª inclusão como desligada é recusada, e o workspace continua ligado. | Importante | Obrigatório |
| RF010 | O sistema deve guardar, em cada flag, o porte da funcionalidade, entre 3: "Grande", "Média" e "Pequena" (RN907). | A flag do timesheet gravada como "Grande" volta como "Grande" na leitura seguinte. | Importante | Obrigatório |

## Valor do usuário no workspace (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF004 | O sistema deve calcular o valor de cada flag para o usuário no workspace aberto, conforme RN903. | Flag "Por workspace" com `enspace-interno` ligada: Bruna vê ligada em `enspace-interno` e desligada em `cliente-a`. | Essencial | Obrigatório |
| RF005 | O sistema deve dar o estado do workspace na lista a todo membro do workspace, incluído o membro que entrou depois da inclusão, conforme RN903.3. | Caio entra em `cliente-piloto` 1 dia depois de o workspace ser ligado na flag e já recebe a flag ligada. | Essencial | Obrigatório |
| RF006 | Fora de um workspace, o sistema deve calcular o valor conforme RN903, sem a linha RN903.3. | Na lista de workspaces, com a flag "Por workspace", Bruna recebe a flag desligada. | Importante | Obrigatório |
| RF007 | Quando um workspace sai da lista, o sistema deve calcular o valor dos membros dele pelas outras linhas da RN903. | `cliente-piloto` sai da lista de uma flag "Ligada para todos"; Caio, membro dele, passa a receber ligada. | Essencial | Obrigatório |

## Leitura pelo back (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF008 | O back deve ter 1 ponto único que responde se uma flag está ligada para um usuário num workspace, com o cálculo da RF004. | A rota do timesheet pergunta pela flag do timesheet para Caio em `cliente-a` e recebe o mesmo valor que o front recebe para Caio em `cliente-a`. | Essencial | Obrigatório |
| RF009 | Se uma rota do back atrás de uma flag recebe um pedido com a flag desligada para quem pede, a rota deve recusar o pedido sem gravar nada, com 1 erro único para toda funcionalidade (código <a definir>). | Com a flag do timesheet desligada em `cliente-a`, Caio envia pela API um lançamento de tempo; a resposta é o erro de flag desligada, e nada é gravado. | Essencial | Obrigatório |

## Flags de hoje (RT)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RT001 | Na entrada desta parte, a flag que hoje está inativa ou oculta deve passar a "Desligada". Critério de fim: cada flag de hoje migrada. | Uma flag oculta antes da entrada aparece como "Desligada" no admin depois dela. | Essencial | Obrigatório |
| RT003 | Na entrada desta parte, a flag que hoje está ativa e visível deve passar a "Beta", com o valor padrão e as escolhas dos usuários como estão. Critério de fim: cada flag de hoje migrada. | Bruna ligou "Nova Listagem de Registros" antes da entrada; depois, a flag está em "Beta" e Bruna continua com a flag ligada. | Essencial | Obrigatório |
| RT002 | Na entrada desta parte, cada valor forçado pelo admin deve continuar valendo para o usuário forçado. Critério de fim: cada flag de hoje migrada. | Caio estava forçado com a tela nova do item; depois da entrada, continua com a tela nova, sem poder trocar. | Essencial | Obrigatório |

## Ordem de decisão do valor (RN903)

O valor que o usuário recebe no workspace em que está:

| Linha | Se... | O valor é |
|---|---|---|
| RN903.1 | o estado no ambiente é "Desligada" | desligada, para todos |
| RN903.2 | o admin forçou um valor para o usuário | o valor forçado |
| RN903.3 | o workspace está na lista da flag | o estado do workspace na lista (ligada ou desligada), para todo membro dele |
| RN903.4 | o estado no ambiente é "Ligada para todos" | ligada, mesmo para quem desligou na tela beta antes |
| RN903.5 | o estado no ambiente é "Beta" | a escolha do usuário na tela beta; sem escolha, o valor padrão da flag |
| RN903.6 | o estado no ambiente é "Por workspace" | desligada |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI001 | Leitura das flags pelo front | Deve receber o workspace em que o usuário está e devolver, por flag, a chave, o valor para o usuário (RF004) e se a chave aparece na tela de funcionalidades beta. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | Qual erro a rota atrás de flag desligada devolve: 403 ou 404? | Dev do back | O código da RF009 e o que o front mostra |
