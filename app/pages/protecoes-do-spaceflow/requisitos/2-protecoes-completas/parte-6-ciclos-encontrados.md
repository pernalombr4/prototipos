# 6. Ciclos encontrados e aviso no canvas

**Objetivo:** quem configura o fluxo vê, na aba Proteções e no card do nó no canvas, o nó que pode disparar o próprio fluxo, e vê o aviso mudar para resolvido quando liga a regra que ignora mudanças ou e-mails feitos por fluxos.

**Onde vale:** o grupo Repetição sem fim da aba Proteções; o rodapé do card do nó no canvas da aba Editor.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "Completa" e cenário "Proteção agindo" na barra de baixo; "Gatilho" troca entre Ações de Itens e E-mail recebido.

## Ciclos encontrados (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF049 | Com os gatilhos Ações de Itens e E-mail recebido, o grupo deve listar em "Ciclos encontrados neste fluxo" o nó que pode disparar o próprio fluxo, com a explicação e o botão "Ver no editor". | Fluxo que grava em Contratos e dispara por Contratos mostra o aviso do nó "Marcar para revisão". | Importante | Desejável |
| RF050 | Enquanto a regra "Ignorar mudanças feitas por fluxos" ou a regra "Ignorar e-mails enviados por fluxos" está ligada, o aviso do ciclo deve trocar para "Resolvido" com o nome da regra. | Ligar a regra troca o aviso amarelo pelo verde "Resolvido: ...". | Importante | Desejável |
| RF051 | Quando o membro clica em "Ver no editor", o sistema deve abrir a aba Editor com o nó do ciclo destacado. | O card do nó pisca com o contorno de aviso por 2 segundos. | Importante | Desejável |

## Aviso no canvas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF078 | Na versão completa, o card do nó que pode disparar o próprio fluxo deve mostrar "Pode disparar este fluxo de novo" no rodapé, ou "Protegido contra repetição" com a regra "Ignorar mudanças feitas por fluxos" ou "Ignorar e-mails enviados por fluxos" ligada. | O card "Marcar para revisão" troca o rodapé ao ligar a regra e salvar. | Importante | Desejável |
