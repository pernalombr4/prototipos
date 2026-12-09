# 3. Arquivo único

**Objetivo:** o nó Requisição HTTP envia um arquivo como o corpo inteiro da requisição, para a API que recebe o arquivo sozinho.

**Depende de:** 1. Formato do corpo e lista de arquivos.

**Onde vale:** o acordeão Corpo do modal do nó Requisição HTTP, com o Formato do corpo "Arquivo único"; a execução do nó.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, "Proposta" e "Abrir: enviar arquivo" na barra de baixo; no Formato do corpo, "Arquivo único".

## Arquivo único (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF401 | Com "Arquivo único", o Corpo deve mostrar o campo "Arquivo enviado", com a lista de arquivos do fluxo (RN901). | Exemplo: "Petição inicial" escolhida no campo. | Essencial | Obrigatório |
| RF402 | Abaixo do arquivo, o Corpo deve mostrar o campo "Tipo do conteúdo", preenchido com o tipo do arquivo escolhido e editável. | Exemplo: escolher um PDF preenche `application/pdf`. | Importante | Obrigatório |
| RF403 | Na execução, o sistema deve enviar o conteúdo do arquivo como o corpo inteiro da requisição, com o content-type do "Tipo do conteúdo". | Exemplo: PDF de 2 MB; a API recebe 2 MB com `content-type: application/pdf`. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P401 | Com o "Tipo do conteúdo" vazio, a requisição sai com o tipo do arquivo ou o nó recusa salvar? | produto | Novo RF para o campo vazio. |
