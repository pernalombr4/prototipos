# 3. Tela de funcionalidades beta e troca de workspace

**Objetivo:** o usuário vê na tela de funcionalidades beta só as flags em "Beta", e o produto aplica o valor de cada
flag do workspace em que o usuário está, também depois de trocar de workspace.

**Onde vale:** a tela de funcionalidades beta (Lab) e o aviso de funcionalidade beta; a troca de workspace; as telas que
leem uma flag.

## Tela de funcionalidades beta (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | A tela de funcionalidades beta deve listar só as flags com o estado "Beta" no ambiente. | A flag do timesheet em "Por workspace" não aparece na tela; "Nova Listagem de Registros", em "Beta", aparece. | Essencial | Obrigatório |
| RF202 | Numa flag em "Beta", se o valor do usuário vem do valor forçado ou da lista de workspaces (RN903.2 e RN903.3), a chave deve aparecer travada nesse valor, como a chave forçada de hoje. | `enspace-interno` está ligado numa flag em "Beta"; Bruna, membro dele, vê a chave ligada e travada. | Importante | Obrigatório |

## Troca de workspace (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF203 | Ao entrar em outro workspace, o front deve ler de novo o valor de cada flag para o workspace novo. | Bruna está em `enspace-interno`, com o timesheet ligado, e entra em `cliente-a`, onde a flag vale desligada; o menu do timesheet some, sem recarregar a página. | Essencial | Obrigatório |
| RF204 | Cada tela que lê uma flag hoje deve mostrar a versão nova ou a antiga pelo valor do workspace em que o usuário está. | A tela do item com a flag da tela nova ligada só em `enspace-interno` abre a versão nova lá e a antiga em `cliente-a`. | Essencial | Obrigatório |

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
| P1 | Quem abre pelo endereço uma tela atrás de flag desligada para ele vê o quê: a página de não encontrado ou a página inicial do workspace? | Produtos | O comportamento comum de toda tela atrás de flag |
