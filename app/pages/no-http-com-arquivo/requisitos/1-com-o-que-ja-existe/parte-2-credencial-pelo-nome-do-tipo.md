# 2. Credencial pelo nome do tipo

**Objetivo:** quem escolhe a credencial do nó Requisição HTTP vê o tipo pelo nome e entende o que a credencial faz, sem sair do nó.

**Onde vale:** o campo Credencial da aba Requisição do modal do nó Requisição HTTP; a coluna Tipo da tela Configurações › Integrações › Credenciais.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, "Proposta" e "Abrir: enviar arquivo" na barra de baixo; "Credenciais" para a tela de credenciais.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN101 | Cada tipo de credencial tem 1 nome de tela, usado no nó e na tela de Credenciais. | `jwt` aparece como "Bearer Token", `basic_auth` como "Basic Auth" e `api_key` como "Api Key". | Obrigatório |

## Campo Credencial do nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | A lista do campo Credencial deve mostrar, abaixo do nome de cada credencial, o nome do tipo (RN101), no lugar do valor técnico. | Exemplo: a credencial "Token do portal de publicações (fixo)" mostra "Bearer Token", e não "jwt". | Essencial | Obrigatório |
| RF102 | Com uma credencial escolhida, o sistema deve mostrar abaixo do campo a frase do que o tipo dela faz, com o texto do protótipo. | Exemplo: credencial do tipo Bearer Token; a frase diz "O token é enviado como foi salvo na credencial. Quando ele vencer, alguém precisa trocar o valor em Credenciais." | Importante | Obrigatório |
| RF103 | Abaixo da frase, o botão "Gerenciar credenciais" deve abrir a tela Configurações › Integrações › Credenciais. | Exemplo: clicar em "Gerenciar credenciais" mostra a lista de credenciais do workspace. | Importante | Desejável |

## Tela de Credenciais (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF104 | A coluna Tipo da tela de Credenciais deve mostrar o nome do tipo (RN101). | Exemplo: a linha da credencial `jwt` mostra "Bearer Token". | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | "Gerenciar credenciais" abre a tela em outra aba, para não perder o que a pessoa mudou no nó sem salvar? | produto | RF103 diz em que aba a tela abre. |
