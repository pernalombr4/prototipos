# 2. Configurar no admin

**Objetivo:** Produtos muda o estado da flag no ambiente e a lista de workspaces da flag no admin, sem deploy e sem dev.

**Onde vale:** o admin do ENSPACE, em Produto › Features: a lista de flags e a tela da flag.

## Estado no ambiente (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | O formulário da flag deve ter o campo "Estado no ambiente", com as 4 opções da RN902. Os campos de ativar e de ocultar a flag saem do formulário. | Bruna troca a flag do timesheet de "Desligada" para "Por workspace" e salva; a tela mostra "Por workspace". | Essencial | Obrigatório |
| RF102 | O campo de valor padrão deve aparecer só com o estado "Beta", porque só vale nele (RN903.5). | Com "Por workspace", o campo de valor padrão não aparece; com "Beta", aparece. | Importante | Desejável |
| RF103 | Antes de salvar a troca para "Ligada para todos" ou para "Desligada", o admin deve pedir confirmação, com o estado novo e o efeito em 1 frase. | Bruna escolhe "Ligada para todos" e salva; o admin pergunta se liga a flag para todos os usuários do ambiente, e só grava com "Confirmar". | Essencial | Obrigatório |
| RF113 | O formulário da flag deve ter o campo "Porte", com as 3 opções da RN907. | Bruna marca a flag do timesheet como "Grande" e salva; a tela mostra "Grande". | Importante | Obrigatório |

## Aba Workspaces (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF104 | A tela da flag deve ter a aba "Workspaces", com 1 linha por workspace da lista: nome, referência e estado (ligada ou desligada). | A flag do timesheet com 2 workspaces mostra 2 linhas, cada uma com o estado. | Essencial | Obrigatório |
| RF105 | A aba "Workspaces" deve incluir na lista os workspaces escolhidos numa busca por nome ou referência, entre os workspaces do ambiente, com o estado ligada ou desligada. | Bruna busca "piloto", marca `cliente-piloto` e `cliente-b`, escolhe ligada e inclui; as 2 linhas aparecem ligadas. | Essencial | Obrigatório |
| RF106 | A busca da aba "Workspaces" deve deixar de oferecer o workspace que já está na lista. | `enspace-interno` já está na lista; a busca por "interno" não o oferece. | Importante | Desejável |
| RF107 | A aba "Workspaces" deve trocar o estado de 1 workspace da lista entre ligada e desligada. | Bruna desliga `cliente-b`, que deu problema; os membros de `cliente-b` passam a receber a flag desligada. | Essencial | Obrigatório |
| RF108 | A aba "Workspaces" deve tirar 1 workspace da lista, depois de confirmação. | Bruna tira `cliente-b` e confirma; a linha some, e os membros de `cliente-b` passam a seguir o estado no ambiente. | Essencial | Obrigatório |
| RF109 | Com o estado "Desligada", a aba "Workspaces" deve avisar que a lista não vale enquanto a flag estiver desligada (RN903.1). | A flag desligada com 2 workspaces ligados mostra o aviso acima da lista. | Importante | Obrigatório |

## Lista de flags (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF110 | A lista de flags deve mostrar, em cada linha, o estado no ambiente e o número de workspaces da lista. | A linha da flag do timesheet mostra "Por workspace" e "2 workspaces". | Importante | Obrigatório |
| RF111 | A lista de flags deve filtrar pelo estado no ambiente. | O filtro "Beta" mostra só as flags em "Beta". | Desejável | Opcional |
| RF114 | A lista de flags deve ter a coluna "Porte", com o porte de cada flag. | A linha da flag do timesheet mostra "Grande". | Importante | Obrigatório |
| RF115 | A lista de flags deve filtrar pelo porte, com 1 ou mais portes marcados. | O filtro "Grande" mostra só as flags de porte "Grande"; "Grande" e "Média" juntos mostram as 2. | Importante | Obrigatório |
| RF112 | A tela do workspace no admin deve ter a aba "Funcionalidades", com as flags em que o workspace está na lista e o estado de cada uma. | Em `cliente-piloto`, a aba mostra a flag do timesheet ligada. | Desejável | Opcional |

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

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | O admin não cria flag: a flag nasce no deploy, como hoje (RN904). | Produtos | Com criação no admin, o formulário ganha a chave e o botão de criar |
| P1 | O porte é obrigatório ao salvar a flag, ou a flag de hoje fica sem porte até alguém preencher? | Produtos | Com porte obrigatório, a migração das flags de hoje precisa de um porte para cada uma |
