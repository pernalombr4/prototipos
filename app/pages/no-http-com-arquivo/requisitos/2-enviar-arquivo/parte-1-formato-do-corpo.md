# 1. Formato do corpo e lista de arquivos

**Objetivo:** quem configura o nó Requisição HTTP escolhe primeiro o formato do corpo, numa lista com a explicação de cada opção, e escolhe arquivos do fluxo numa lista, sem digitar caminho.

**Onde vale:** o acordeão Corpo da aba Requisição do modal do nó Requisição HTTP, com o método POST, PUT ou PATCH; o acordeão Cabeçalhos do mesmo modal.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, "Proposta" e "Abrir: enviar arquivo" na barra de baixo.

## Formato do corpo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | O acordeão Corpo deve mostrar o campo "Formato do corpo", uma lista com 3 opções nesta ordem: "JSON", "Formulário com arquivos (multipart/form-data)" e "Arquivo único". | Exemplo: abrir a lista mostra as 3 opções. | Essencial | Obrigatório |
| RF202 | Cada opção da lista deve ter o ícone "?" com a explicação da opção, com o texto do protótipo. | Exemplo: o "?" de "Arquivo único" diz "O corpo da requisição é o próprio arquivo, por exemplo um PDF enviado sozinho." | Importante | Obrigatório |
| RF203 | Abaixo do campo, o sistema deve mostrar a explicação da opção escolhida. | Exemplo: com "JSON", a frase diz "Envia os dados no formato JSON, o mais usado pelas APIs." | Importante | Obrigatório |
| RF204 | Um nó novo e um nó que já existia devem abrir com "JSON" no Formato do corpo. | Exemplo: nó criado antes da mudança, com corpo JSON, abre com "JSON" e o corpo como estava. | Essencial | Obrigatório |
| RF205 | "Como montar o JSON", com "Preencher campos" e "Escrever o JSON", só deve aparecer com o formato "JSON". | Exemplo: trocar para "Arquivo único" esconde "Como montar o JSON". | Essencial | Obrigatório |

## Content-type (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF206 | Com "Formulário com arquivos" ou "Arquivo único", o acordeão Cabeçalhos deve esconder a linha de content-type (RN902). | Exemplo: nó com 2 cabeçalhos, `content-type` e `accept`; com "Formulário com arquivos", o título mostra "Cabeçalhos (1)" e só `accept`. | Importante | Obrigatório |
| RF207 | Com "Formulário com arquivos" ou "Arquivo único", o sistema deve mostrar abaixo do corpo a frase "O formato do corpo define o content-type desta requisição. Um content-type nos Cabeçalhos é ignorado." | A frase aparece só nesses 2 formatos. | Importante | Obrigatório |
| RF208 | Na execução, o sistema deve enviar a requisição com o content-type do formato do corpo (RN902). | Exemplo: "Formulário com arquivos" com cabeçalho `content-type: application/json` salvo; a API recebe `multipart/form-data`. | Essencial | Obrigatório |

## Lista de arquivos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF209 | O campo de arquivo do corpo deve abrir uma lista com 2 grupos, "Campos do item" e "Saídas de outros nós", com busca (RN901). | Exemplo: o fluxo tem o campo "Petição inicial" no item e o nó "Gerar arquivo" antes; os 2 aparecem, cada um no seu grupo. | Essencial | Obrigatório |
| RF210 | O grupo "Saídas de outros nós" deve listar só os nós anteriores a este no fluxo que geram arquivo. | Exemplo: um nó que vem depois do nó HTTP não aparece. | Essencial | Obrigatório |
| RF211 | Se o fluxo não tem campo de arquivo no item nem nó anterior que gera arquivo, a lista deve mostrar "Nenhum campo de arquivo nem saída de arquivo neste fluxo." | A lista vazia mostra a frase. | Importante | Obrigatório |
