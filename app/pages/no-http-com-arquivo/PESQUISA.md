# Pesquisa: o passo HTTP com arquivo e token que vence

Como os construtores de automação recebem arquivo na resposta, enviam arquivo no corpo e autenticam com token que
vence. Só documentação pública e código aberto, lidos em 2026-12-08. Sem conta, a pesquisa não abriu nenhum produto por dentro.
help.clickup.com e support.monday.com recusaram a leitura direta: os pontos marcados [busca] vêm do resultado da
busca.

Relatório completo, com as URLs: `pesquisa-de-mercado/runs/2026-12-08-no-http-com-arquivo-e-jwt/RELATORIO.md`.

## Os 5 obrigatórios

| Produto | Arquivo na resposta | Enviar arquivo | Token que vence | Erro |
|---|---|---|---|---|
| Twenty | Não trata: avisa "binary file" e o PDF chega corrompido | "Form Data" converte tudo em texto | Cabeçalho digitado no passo | Aba Test; log com segredo mascarado; 1 a 3 novas tentativas |
| Notion | Não lê a resposta | Não; corpo JSON | Cabeçalho fixo | Ponto de exclamação e automação pausada |
| ClickUp | Não lê a resposta | Não; JSON da tarefa | Cabeçalho fixo e oculto | Automations Activity [busca] |
| monday.com | Resposta inteira como texto | Não; anexo do workflow até 5 MB [busca] | Só OAuth2 | Run history de 10 dias [busca] |
| Pipefy | Texto longo num campo | Não; só JSON | OAuth2 com cache do token | Logs de 3 meses; falha silenciosa com log de sucesso |

Nenhum dos 5 resolve arquivo nem login com token que vence.

## As referências do problema

| Produto | Arquivo na resposta | Enviar arquivo | Token que vence |
|---|---|---|---|
| n8n | "Response Format": Autodetect, File, JSON, Text; nome pelo Content-Disposition | Form-Data com linhas "n8n Binary File"; binário cru | OAuth2 renova no 401; login com token expirável só em credencial de serviço |
| Make | "File name" e "Data"; 5 MB a 1 GB conforme o plano | Multipart com linhas Text ou File | Só em Custom App, renova 15 min antes |
| Zapier | "Hydrated File" | Campo "File" força multipart, 5 MB | "Session Auth" só na Platform: 401, renova e repete |
| Power Automate | `$content-type` e `$content` em base64 | `$multipart` em JSON manual | 2 ações HTTP; login em toda execução |
| Retool | name, type, sizeBytes, base64Data | "Form data" com File; binário | Auth "Custom": login em passos, validade por tempo, repete a chamada |
| Workato | "File contents" em streaming até 2 GB | "Multipart form" com File attachment | SDK: acquire e refresh_on |

## O padrão que todos seguem

- O tipo da resposta sai do `Content-Type`; o arquivo passa adiante como objeto (nome, tipo, tamanho, conteúdo ou
  referência), nunca como texto.
- O corpo multipart se monta em linhas, cada uma Texto ou Arquivo, e há um modo de binário cru.
- A credencial mora fora do passo e é escolhida nele.
- A renovação é reativa: 401, novo login, 1 nova tentativa.
- Status fora de 2xx falha o passo, ou é entregue como dado quando a pessoa escolhe.
- O histórico mostra requisição e resposta com o segredo mascarado.

## O que nenhum deles faz

- Nenhum dos 5 obrigatórios trata arquivo ou login com token.
- Nenhum grava o arquivo da resposta num campo do registro no próprio passo HTTP: todos pedem um 2º passo.
- Nenhum construtor sem código tem credencial genérica de login com token que renova; só o Retool chega perto.
- Ninguém documenta a trava de 1 renovação por vez por credencial (o Pipefy mostra o erro de concorrência).
- Ninguém separa na mensagem "o login falhou" de "a chamada falhou".
- Ninguém mostra a prévia do arquivo no teste do passo.

## O que entra no protótipo

- Credencial nova "Token com renovação", em Credenciais (padrão: credencial fora do passo; diferencial: sem código).
- "Formato da resposta" com Dados e Arquivo; o arquivo vai para o workspace e sai como `{id, name, url, mime}`.
- Corpo "Formulário com arquivo" em linhas Texto ou Arquivo, e "Arquivo" para o binário cru; o arquivo se escolhe
  numa lista, não digitado (o ponto fraco do n8n).
- Renovação 1 minuto antes de vencer e no 401, com 1 nova tentativa.
- Os 4 erros com mensagens que separam login, chamada, tipo e tamanho.
