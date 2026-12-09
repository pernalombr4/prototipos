# 1. Como montar o JSON

**Objetivo:** quem configura o nó Requisição HTTP escolhe entre preencher o corpo campo a campo ou escrever o JSON inteiro, com rótulos que dizem a tarefa.

**Onde vale:** o acordeão Corpo da aba Requisição do modal do nó Requisição HTTP, com o método POST, PUT ou PATCH.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, "Proposta" e "Abrir: enviar arquivo" na barra de baixo; no Formato do corpo, "JSON".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | "Preencher campos" e "Escrever o JSON" editam um único corpo da requisição. Trocar de opção não apaga nem duplica o corpo. | O corpo tem `tipo` e `processo`; trocar de "Preencher campos" para "Escrever o JSON" e voltar mantém os 2 campos. | Obrigatório |

## Como montar o JSON (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | O acordeão Corpo deve mostrar o rótulo "Como montar o JSON" e 2 opções, "Preencher campos" e "Escrever o JSON", nesta ordem, no lugar das abas "JSON" e "Construtor de JSON". | Exemplo: nó com método POST; o Corpo mostra as 2 opções e nenhuma aba com o nome antigo. | Essencial | Obrigatório |
| RF002 | Abaixo das opções, o sistema deve mostrar a frase da opção escolhida, com o texto do protótipo. | Exemplo: com "Preencher campos", a frase diz "Cada linha vira um campo do JSON. O valor aceita variável." | Importante | Obrigatório |
| RF003 | Com "Preencher campos", o sistema deve mostrar cada campo do corpo numa linha com Nome e Valor, o botão de remover a linha e o botão "Adicionar campo". | Exemplo: corpo `{"tipo": "peticao_inicial"}` mostra 1 linha, Nome `tipo` e Valor `peticao_inicial`. | Essencial | Obrigatório |
| RF004 | Com "Escrever o JSON", o sistema deve mostrar o editor de JSON com o botão "Formatar", como a aba "JSON" faz hoje. | Exemplo: o editor mostra o corpo inteiro e "Formatar" indenta o texto. | Essencial | Obrigatório |
| RF005 | Quando a pessoa troca de "Preencher campos" para "Escrever o JSON", o editor deve mostrar o JSON montado pelas linhas (RN001). | Exemplo: linhas `tipo` = `peticao_inicial` e `processo` = `{{nodes.trig.numero_do_processo}}`; o editor mostra o objeto com as 2 chaves. | Essencial | Obrigatório |
| RF006 | Um nó novo deve abrir com "Preencher campos" escolhida. | Exemplo: nó novo com método POST; "Preencher campos" aparece marcada. | Desejável | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | O que "Preencher campos" mostra quando o corpo tem objeto aninhado ou lista, escrito em "Escrever o JSON"? | time técnico, pelo campo de objeto que o construtor usa hoje | RF006: o nó abre em "Escrever o JSON" quando o corpo não cabe em linhas. |
