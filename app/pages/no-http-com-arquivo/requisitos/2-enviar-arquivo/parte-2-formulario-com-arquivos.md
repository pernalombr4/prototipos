# 2. Formulário com arquivos

**Objetivo:** o nó Requisição HTTP envia campos de texto e arquivos na mesma requisição, em multipart/form-data, o formato de envio de arquivo da maioria das APIs.

**Depende de:** 1. Formato do corpo e lista de arquivos.

**Onde vale:** o acordeão Corpo do modal do nó Requisição HTTP, com o Formato do corpo "Formulário com arquivos (multipart/form-data)"; a execução do nó.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, "Proposta" e "Abrir: enviar arquivo" na barra de baixo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN301 | Cada linha do formulário vira 1 parte da requisição, na ordem das linhas. Um campo de arquivo com 2 ou mais arquivos vira 1 parte por arquivo, e cada parte leva o nome da linha. | Linha `anexo` com o campo "Documentos", que tem 2 PDFs: a requisição leva 2 partes `anexo`. | Obrigatório |

## Linhas do formulário (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | O formulário deve mostrar 1 linha por campo, com "Nome do campo", "Tipo" e "Valor", o botão de remover a linha e o botão "Adicionar campo". | Exemplo: o nó "Protocolar petição" mostra 3 linhas: `tipo`, `arquivo` e `anexo`. | Essencial | Obrigatório |
| RF302 | O "Tipo" de cada linha deve ser uma lista com "Texto" e "Arquivo". | Exemplo: a linha nova abre com "Texto". | Essencial | Obrigatório |
| RF303 | Na linha "Texto", o Valor deve ser um campo de texto que aceita variável. | Exemplo: `{{nodes.trig.numero_do_processo}}` no Valor envia o número do processo. | Essencial | Obrigatório |
| RF304 | Na linha "Arquivo", o Valor deve ser a lista de arquivos do fluxo (RN901). | Exemplo: a linha `arquivo` mostra "Petição inicial" escolhida. | Essencial | Obrigatório |
| RF305 | Quando a pessoa troca o Tipo de uma linha, o sistema deve limpar o Valor da linha. | Exemplo: linha `tipo` com `peticao_inicial`; trocar para "Arquivo" deixa o Valor vazio. | Importante | Obrigatório |

## Envio (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF306 | Na execução, o sistema deve enviar o corpo em multipart/form-data, com 1 parte por linha, conforme RN301. | Exemplo: as 3 linhas do nó "Protocolar petição" chegam à API como 3 partes: `tipo` com texto e `arquivo` e `anexo` com os PDFs. | Essencial | Obrigatório |
| RF307 | Cada parte de arquivo deve levar o nome e o tipo do arquivo do workspace. | Exemplo: a parte `arquivo` chega com `filename="peticao-inicial.pdf"` e `application/pdf`. | Essencial | Obrigatório |
| RF308 | A explicação de "Formulário com arquivos" deve dizer como sai o campo com 2 ou mais arquivos (RN301), com o texto do protótipo. | A explicação termina em "Um campo com vários arquivos envia todos, com o mesmo nome." | Desejável | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P301 | A linha de arquivo precisa de um "Nome do arquivo" opcional, para a API que exige um nome? O n8n não tem e trata isso como problema comum. | produto | Novo RF na linha de arquivo. |
