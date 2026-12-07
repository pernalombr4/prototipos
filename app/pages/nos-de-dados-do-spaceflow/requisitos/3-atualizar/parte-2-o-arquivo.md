# 2. O arquivo no Atualizar

**Objetivo:** quem monta o fluxo escolhe se o campo de anexo aponta para o mesmo arquivo de outro item, grava uma cópia
ou fica vazio.

**Depende de:** 1. Esvaziar o campo.

**Onde vale:** modal "Operações CRUD › Atualizar", seção Campos da Ação, campo de anexo.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN551 | A tabela a seguir define o que o campo de anexo recebe conforme a escolha do Arquivo. Política: Única. | Linha 1: "Parecer final" aponta para o arquivo do "Rascunho do parecer", sem 2º arquivo no armazenamento. | Obrigatório |

| Linha | Arquivo | O campo recebe |
|---|---|---|
| 1 | O mesmo arquivo, sem cópia | o arquivo da variável, sem duplicar |
| 2 | Uma cópia do arquivo | outro arquivo, igual ao da variável (como é hoje) |
| 3 | Esvaziar o campo | nada: o arquivo sai do campo |

## Arquivo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF551 | No campo de anexo, o lugar do valor deve mostrar o campo "Arquivo", com "O mesmo arquivo, sem cópia", "Uma cópia do arquivo" e "Esvaziar o campo", e a ajuda da opção escolhida embaixo (RN551). | Escolher "O mesmo arquivo, sem cópia" mostra "O campo aponta para o arquivo da variável. Nada é duplicado.". | Essencial | Obrigatório |
| RF552 | Com "O mesmo arquivo, sem cópia" ou "Uma cópia do arquivo", o campo "Arquivo de origem" deve aparecer embaixo e aceitar uma variável de arquivo. | Exemplo: a variável "Rascunho do parecer" do gatilho arrastada para "Arquivo de origem". | Essencial | Obrigatório |
| RF553 | Com "Esvaziar o campo", o campo "Arquivo de origem" deve sumir. | Só o campo "Arquivo" fica visível. | Importante | Obrigatório |
| RF554 | Quando o nó executa, a execução deve gravar o campo de anexo conforme a RN551. | Exemplo: com "O mesmo arquivo, sem cópia", "Parecer final" e "Rascunho do parecer" de PND-0142 abrem o mesmo arquivo. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P551 | Com "O mesmo arquivo, sem cópia", o que acontece com o campo quando o arquivo sai do item de origem? | time técnico | A RN551, linha 1, ou um alerta no item. |
| S551 | Suposição: o nó novo e o nó salvo antes desta parte começam com "Uma cópia do arquivo", o comportamento de hoje. | produto | O valor inicial do RF551. |
| P552 | "Esvaziar o campo" no anexo apaga o arquivo do armazenamento ou só tira do campo? | time técnico | A RN551, linha 3. |
