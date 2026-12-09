# 1. Criar a credencial

**Objetivo:** quem administra o workspace cria uma credencial que faz o login na API e obtém o token sozinha, e confere o login antes de salvar.

**Onde vale:** a janela Nova Credencial e a janela Editar credencial, abertas pela tela Configurações › Integrações › Credenciais.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, "Proposta", "Credenciais" e "Nova Credencial"; "Simular falha no login" na barra de baixo para o erro do teste.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN701 | Só membro Owner ou Full pode criar e editar uma credencial Token com renovação, como as outras credenciais. | Um membro com outro papel não vê "Nova Credencial". | Obrigatório |

## Tipo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF701 | O campo Tipo da janela Nova Credencial deve ter a opção "Token com renovação", além dos tipos de hoje, com a ajuda do tipo no texto do protótipo. | Exemplo: escolher "Token com renovação" mostra "O ENSPACE faz o login na API, guarda o token e pede outro quando ele vence. Para APIs com token JWT que expira." | Essencial | Obrigatório |
| RF702 | Com "Token com renovação", a janela deve mostrar as seções "Como obter o token" e "Como enviar o token" no lugar do campo "Credencial / Token". | Exemplo: o campo "Credencial / Token" some e as 2 seções aparecem. | Essencial | Obrigatório |

## Como obter o token (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF703 | A seção "Como obter o token" deve ter "Método" (POST ou GET, POST de início), "URL de login" e "Corpo do login", um editor de JSON. | Exemplo: janela nova com POST e o corpo `{"usuario": "", "senha": ""}`. | Essencial | Obrigatório |
| RF704 | A seção deve ter "Onde está o token na resposta", com `access_token` de início, que aceita caminho com ponto. | Exemplo: `data.token` lê o token de `{"data": {"token": "..."}}`. | Essencial | Obrigatório |
| RF705 | A seção deve ter "Validade do token", uma lista com "?" por opção: "Ler do próprio token (exp)", de início, "Ler da resposta do login" e "Tempo fixo". | Exemplo: abrir a lista mostra as 3 opções, cada uma com a ajuda do protótipo. | Essencial | Obrigatório |
| RF706 | Com "Ler da resposta do login", a seção deve mostrar "Onde está a validade na resposta", com `expires_in` de início, em segundos. | Exemplo: `data.expires_in` = 3600 faz o token valer 1 hora. | Essencial | Obrigatório |
| RF707 | Com "Tempo fixo", a seção deve mostrar "Minutos", de 1 a 1.440, com 60 de início. | Exemplo: 30 faz o ENSPACE pedir outro token depois de 30 minutos. | Essencial | Obrigatório |
| RF708 | A URL de login deve passar pela mesma proteção contra rede interna que a URL do nó HTTP já tem. | Exemplo: uma URL de login para um endereço da rede interna é recusada como no nó. | Essencial | Obrigatório |

## Como enviar o token (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF709 | A seção "Como enviar o token" deve ter "Cabeçalho", com `Authorization` de início, e "Prefixo", com `Bearer` de início. | Exemplo: janela nova com os 2 valores. | Essencial | Obrigatório |
| RF710 | Abaixo dos 2 campos, a seção deve mostrar como a requisição sai, com os valores escritos. | Exemplo: com os valores de início, a linha diz "Cada requisição leva "Authorization: Bearer <token>"." | Importante | Desejável |
| RF711 | Abaixo da seção, a janela deve mostrar a regra da renovação (RN902), com o texto do protótipo. | A frase começa em "O ENSPACE pede um token novo 1 minuto antes de ele vencer". | Importante | Obrigatório |

## Testar e salvar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF712 | O botão "Testar o login" deve fazer o login com o método, a URL e o corpo da janela, sem salvar, e mostrar o carregamento no botão. | Exemplo: clicar mostra "Testando..." e depois o resultado. | Essencial | Obrigatório |
| RF713 | Quando o login dá certo, o teste deve mostrar até quando o token vale. | Exemplo: "Login feito. O token vale até 15:42." | Essencial | Obrigatório |
| RF714 | Se o login falha, o teste deve mostrar o status que a API respondeu e o que conferir. | Exemplo: "O login respondeu 401 Unauthorized. Confira a URL e o corpo do login." | Essencial | Obrigatório |
| RF715 | Para salvar, Nome, URL de login e "Onde está o token na resposta" devem estar preenchidos; o campo vazio mostra "<campo> é obrigatório.". | Exemplo: URL vazia e Criar; aparece "URL de login é obrigatório." e nada é salvo. | Essencial | Obrigatório |
| RF716 | Ao editar a credencial, a janela deve mostrar o corpo do login mascarado (RN901) e só gravar um corpo novo se a pessoa o reescrever. | Exemplo: editar só o Prefixo mantém o login que já funcionava. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P701 | O corpo do login aceita também formulário (x-www-form-urlencoded), além de JSON? | produto e time técnico | RF703 ganha a escolha do formato do corpo do login. |
| P702 | Salvar exige um "Testar o login" que deu certo? | produto | Novo RF em "Testar e salvar". |
