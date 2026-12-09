# 2. Renovação na execução

**Objetivo:** o nó Requisição HTTP usa a credencial Token com renovação sem ninguém trocar o token à mão, e quem acompanha a execução vê o que a credencial fez e onde corrigir quando falha.

**Depende de:** 1. Criar a credencial.

**Onde vale:** o campo Credencial do nó Requisição HTTP; a execução do nó e o painel do nó na tela de execução.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, "Proposta" e "Abrir: enviar arquivo" para o campo Credencial; "Execução" e a lista de cenários para a renovação e os erros.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN801 | Uma credencial faz 1 renovação por vez. As execuções que precisam de token durante a renovação esperam o token dela. | 5 execuções às 15:00 com o token vencido fazem 1 login só. | Obrigatório |

## No nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF801 | A lista do campo Credencial do nó deve mostrar as credenciais "Token com renovação", com o nome do tipo abaixo do nome. | Exemplo: "API do tribunal" aparece com "Token com renovação". | Essencial | Obrigatório |
| RF802 | Com uma credencial "Token com renovação" escolhida, o sistema deve mostrar abaixo do campo a frase do protótipo sobre a renovação. | A frase diz "O ENSPACE obtém o token com o login da credencial, usa o mesmo token enquanto ele vale e pede outro quando ele vence ou quando a API responde 401." | Importante | Obrigatório |

## Na execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF803 | Enquanto o token guardado vale, o nó deve usar o token sem fazer login. | Exemplo: token vale até 14:59 e a execução é às 14:10; a API de login não recebe chamada. | Essencial | Obrigatório |
| RF804 | Quando o token vence ou a API responde 401, o nó deve pedir um token novo, guardar o token e a validade e repetir a requisição 1 vez (RN902). | Exemplo: a API responde 401; o nó faz o login, repete a requisição e recebe 201. | Essencial | Obrigatório |
| RF805 | Cada requisição deve levar o token no cabeçalho e com o prefixo da credencial. | Exemplo: `Authorization: Bearer eyJ...`. | Essencial | Obrigatório |
| RF806 | Em LOGS DO NÓ, o painel do nó na execução deve mostrar 1 linha por evento da credencial: token reusado, token vencido, token novo obtido, login com falha, API recusou o token e API recusou também o token novo, com os textos do protótipo. | Exemplo: "Token novo obtido em 366 ms. Vale até 15:21." | Importante | Obrigatório |

## Erros (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF807 | Se o login da credencial falha, o nó deve parar com erro, sem fazer a requisição, e mostrar "Não foi possível obter o token", com o nome da credencial e o status do login. | Exemplo: "O login da credencial API do tribunal respondeu 401 Unauthorized. Confira o usuário e a senha em Credenciais." | Essencial | Obrigatório |
| RF808 | Se a API recusa também o token novo, o nó deve parar com erro e mostrar "A API recusou o token", com o nome da credencial. | Exemplo: "A API respondeu 401 com o token da credencial e de novo com um token novo. Confira as permissões do usuário da credencial API do tribunal." | Essencial | Obrigatório |
| RF809 | Nos erros de RF807 e RF808, o painel do nó deve mostrar o botão "Abrir a credencial", que abre a credencial em outra aba. | Exemplo: clicar abre a janela Editar credencial de "API do tribunal" em outra aba. | Importante | Obrigatório |
| RF810 | A saída de erro deve seguir o formato de erro dos nós de hoje, com 1 código novo para cada erro de RF807 e RF808, sem o corpo do login nem o token. | Exemplo: a saída tem `message`, `code` e `status_code: 401`, e nenhuma senha. | Essencial | Obrigatório |
