# 1. Regra dos 3 níveis no servidor

**Objetivo:** o servidor guarda as 3 regras de cada flag e a lista de workspaces da flag, decide o valor de cada
usuário no workspace em que ele está e responde esse valor ao front e ao back.

**Onde vale:** a leitura das flags pelo front; a regra de negócio do back que fica atrás de uma flag; as flags que já
existem hoje.

## Regras e lista de workspaces (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | O sistema deve guardar, em cada flag, as 3 regras da RN902. | A flag do timesheet gravada como Desligada, "Muda por workspace" sim e "Muda pelo usuário" não volta igual na leitura seguinte. | Essencial | Obrigatório |
| RF002 | O sistema deve guardar, em cada flag que muda por workspace, uma lista de workspaces, cada um Ligada ou Desligada. | A flag do timesheet guarda `enspace-interno` Ligada e `cliente-piloto` Desligada. | Essencial | Obrigatório |
| RF003 | Se um workspace que já está na lista de uma flag é incluído de novo nela, o sistema deve recusar a inclusão e manter o valor gravado. | `enspace-interno` já está Ligada; a 2ª inclusão como Desligada é recusada, e o workspace continua Ligada. | Importante | Obrigatório |
| RF011 | Se a flag não muda por workspace, o sistema deve recusar a inclusão de workspace na lista, conforme RN908. | Na flag "Só o ambiente", a inclusão de `cliente-piloto` pela API volta com erro, e a lista continua vazia. | Essencial | Obrigatório |
| RF012 | Quando "Muda por workspace" desliga, o sistema deve tirar da lista da flag cada workspace dela, conforme RN908. | O timesheet tem 2 workspaces na lista; depois de "Muda por workspace" desligar, a lista está vazia. | Essencial | Obrigatório |
| RF013 | Quando "Muda pelo usuário" desliga, o sistema deve guardar as escolhas dos usuários e o valor inicial, conforme RN914. | Com a chave desligada e religada, a escolha de Caio volta a valer. | Importante | Obrigatório |
| RF010 | O sistema deve guardar, em cada flag, o porte da funcionalidade, conforme RN907. | A flag do timesheet gravada como "Grande" volta como "Grande" na leitura seguinte. | Importante | Obrigatório |

## Valor do usuário no workspace (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF004 | O sistema deve calcular o valor de cada flag para o usuário no workspace aberto, conforme RN903. | Flag Desligada, "Ambiente e workspace", com `enspace-interno` Ligada: Bruna recebe Ligada em `enspace-interno` e Desligada em `cliente-a`. | Essencial | Obrigatório |
| RF005 | O sistema deve dar o valor do workspace na lista a todo membro do workspace, incluído o membro que entrou depois da inclusão, conforme RN903.3. | Caio entra em `cliente-piloto` 1 dia depois de o workspace ser ligado na flag e já recebe a flag Ligada. | Essencial | Obrigatório |
| RF006 | Fora de um workspace, o sistema deve calcular o valor conforme RN903, sem a linha RN903.3. | Na lista de workspaces, com a flag Desligada no ambiente, Bruna recebe a flag Desligada. | Importante | Obrigatório |
| RF007 | Quando um workspace sai da lista, o sistema deve calcular o valor dos membros dele pelas outras linhas da RN903. | `cliente-piloto`, Desligada na lista de uma flag Ligada no ambiente, sai da lista; Caio, membro dele, passa a receber Ligada. | Essencial | Obrigatório |

## Leitura pelo back (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF008 | O back deve ter 1 ponto único que responde se uma flag está ligada para um usuário num workspace, com o cálculo da RF004. | A rota do timesheet pergunta pela flag do timesheet para Caio em `cliente-a` e recebe o mesmo valor que o front recebe para Caio em `cliente-a`. | Essencial | Obrigatório |
| RF009 | Se uma rota do back atrás de uma flag recebe um pedido com a flag desligada para quem pede, a rota deve recusar o pedido sem gravar nada, com 1 erro único para toda funcionalidade (código <a definir>). | Com a flag do timesheet desligada em `cliente-a`, Caio envia pela API um lançamento de tempo; a resposta é o erro de flag desligada, e nada é gravado. | Essencial | Obrigatório |

## Flags de hoje (RT)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RT001 | Na entrada desta parte, a flag que hoje está inativa ou oculta deve passar a Desligada no ambiente, "Só o ambiente". Critério de fim: cada flag de hoje migrada. | Uma flag oculta antes da entrada aparece como Desligada e "Só o ambiente" no admin depois dela. | Essencial | Obrigatório |
| RT003 | Na entrada desta parte, a flag que hoje está ativa e visível deve passar a Ligada no ambiente, "Ambiente e usuário", com o valor padrão como valor inicial e as escolhas dos usuários como estão. Critério de fim: cada flag de hoje migrada. | Bruna ligou "Nova Listagem de Registros" antes da entrada; depois, a flag está Ligada, "Ambiente e usuário", e Bruna continua com a flag ligada. | Essencial | Obrigatório |
| RT002 | Na entrada desta parte, cada valor forçado pelo admin deve continuar valendo para o usuário forçado. Critério de fim: cada flag de hoje migrada. | Caio estava forçado com a tela nova do item; depois da entrada, continua com a tela nova, sem poder trocar. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI001 | Leitura das flags pelo front | Deve receber o workspace em que o usuário está e devolver, por flag, a chave, o valor para o usuário (RF004) e se a chave aparece na tela de funcionalidades do usuário (RN909). | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | Qual erro a rota atrás de flag desligada devolve: 403 ou 404? | Dev do back | O código da RF009 e o que o front mostra |
