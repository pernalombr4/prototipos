# 1. Formato da resposta e saída

**Objetivo:** quem configura o nó Requisição HTTP escolhe como o nó lê a resposta, e o padrão decide sozinho pelo tipo que a API informa. A saída do nó traz sempre o código de status, os cabeçalhos e o tipo recebido.

**Onde vale:** a aba Resposta do modal do nó Requisição HTTP; a saída do nó na execução e nas variáveis dos nós seguintes.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, "Proposta" e "Abrir: receber arquivo" na barra de baixo; "Execução" para a saída.

## Formato da resposta (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF501 | A aba Resposta deve mostrar o campo "Formato da resposta", uma lista com 3 opções nesta ordem: "Automático (pelo tipo da resposta)", "Dados (JSON ou texto)" e "Arquivo". | Exemplo: abrir a lista mostra as 3 opções. | Essencial | Obrigatório |
| RF502 | Cada opção da lista e o espaço abaixo do campo devem mostrar a explicação da opção, com o texto do protótipo: na lista, no ícone "?"; abaixo do campo, a da opção escolhida. | Exemplo: o "?" de "Automático" diz "O ENSPACE lê o tipo que a API informa. JSON vira dados; PDF, imagem, planilha e outros documentos viram arquivo; o restante vira texto." | Importante | Obrigatório |
| RF503 | Um nó novo deve abrir com "Automático (pelo tipo da resposta)". | Exemplo: nó criado agora mostra "Automático". | Essencial | Obrigatório |
| RF504 | Na execução, o nó deve ler a resposta conforme o formato escolhido e o tipo da resposta (RN901). | Exemplo: "Automático" e a API responde `application/json`; o nó segue o Schema de Saída, como hoje. | Essencial | Obrigatório |
| RF505 | Se o formato é "Dados" e a API responde com um arquivo, o nó deve parar com o status de erro e não guardar nada (RN901, linha 4). | Exemplo: "Dados" e a API responde `application/pdf`; a execução mostra o nó com erro. | Essencial | Obrigatório |
| RF506 | O Schema de Saída só deve aparecer com "Automático" e "Dados". | Exemplo: trocar para "Arquivo" esconde o Schema de Saída. | Importante | Obrigatório |

## Saída do nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF507 | Abaixo do Formato da resposta, o sistema deve mostrar a frase do que a saída traz, com o texto do protótipo. | A frase começa em "A saída traz sempre o código de status, os cabeçalhos e o tipo recebido." | Importante | Obrigatório |
| RF508 | A saída de sucesso do nó deve trazer, além do que traz hoje, o tipo recebido em `content_type` e os cabeçalhos da resposta em `response_headers`, nos 3 formatos da resposta. | Exemplo: resposta 201 em JSON; a saída tem `content_type: application/json` e `response_headers` com `content-type` e `x-request-id`. | Essencial | Obrigatório |
| RF509 | Os nós seguintes devem poder usar `content_type` e `response_headers` como variável. | Exemplo: o nó seguinte ao HTTP lê o `content_type` da saída dele. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P501 | Um nó que já existia abre com "Dados", o comportamento de hoje, ou com "Automático"? | produto | RF503 diz o formato do nó que já existia. |
| P502 | Qual a mensagem do erro de RF505? O protótipo não mostra esse caso. | produto | RF505 cita o texto. |
