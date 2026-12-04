# 4. Tela de funcionalidades e troca de workspace

**Objetivo:** o usuário vê na tela de funcionalidades só as flags que ele pode escolher, e o produto aplica o valor de
cada flag do workspace em que o usuário está, também depois de trocar de workspace.

**Onde vale:** a tela de funcionalidades do usuário (Lab) e o aviso de funcionalidade nova; a troca de workspace; as
telas que leem uma flag.

## Tela de funcionalidades (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | A tela de funcionalidades deve listar só as flags que mudam pelo usuário e cuja base é Ligada para o usuário no workspace aberto, conforme RN909. | A flag do timesheet, "Ambiente e workspace", não aparece na tela; "Nova Listagem de Registros", "Ambiente e usuário" e Ligada no ambiente, aparece. | Essencial | Obrigatório |
| RF205 | Numa flag Desligada no ambiente, "Ambiente, workspace e usuário", a tela de funcionalidades deve mostrar a flag só aos membros dos workspaces ligados na lista. | `cliente-piloto` está Ligada na lista; Caio vê a flag em `cliente-piloto` e não a vê em `cliente-a`. | Essencial | Obrigatório |
| RF202 | Se o valor do usuário vem do valor forçado (RN903.1), a chave da flag deve aparecer travada nesse valor, como a chave forçada de hoje. | Bruna está forçada com a flag ligada; a chave aparece ligada e travada. | Importante | Obrigatório |

## Troca de workspace (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF203 | Ao entrar em outro workspace, o front deve ler de novo o valor de cada flag para o workspace novo. | Bruna está em `enspace-interno`, com o timesheet ligado, e entra em `cliente-a`, onde a flag vale Desligada; o menu do timesheet some, sem recarregar a página. | Essencial | Obrigatório |
| RF204 | Cada tela que lê uma flag hoje deve mostrar a versão nova ou a antiga pelo valor do workspace em que o usuário está. | A tela do item com a flag da tela nova ligada só em `enspace-interno` abre a versão nova lá e a antiga em `cliente-a`. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | Quem abre pelo endereço uma tela atrás de flag desligada para ele vê o quê: a página de não encontrado ou a página inicial do workspace? | Produtos | O comportamento comum de toda tela atrás de flag |
