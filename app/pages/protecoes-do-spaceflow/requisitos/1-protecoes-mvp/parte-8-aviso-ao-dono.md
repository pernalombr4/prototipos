# 8. Aviso ao dono do fluxo

**Objetivo:** o dono do fluxo recebe um e-mail e uma notificação no sino na hora em que a proteção pausa o fluxo por erros seguidos ou interrompe uma cadeia de disparos, e quem configura o fluxo desliga esse aviso.

**Depende de:** 2. Aba Proteções e salvar; 6. Repetição sem fim; 7. Pausa depois de erros seguidos.

**Onde vale:** o grupo Avisos da aba Proteções; o e-mail e o sino de notificações do dono do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "MVP" na barra de baixo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Valor inicial (RN006)**

| Linha | Proteção | Fluxo criado depois da funcionalidade | Fluxo que já existia |
|---|---|---|---|
| 7 | Avisar o dono do fluxo | ligada | ligada |

## Avisar o dono (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF068 | No MVP, o grupo deve ter a regra "Avisar o dono do fluxo", com "Por e-mail e no sino, quando o fluxo for pausado ou uma cadeia de disparos for interrompida." | Com a regra ligada, a pausa do fluxo depois de erros seguidos gera e-mail e notificação no sino para o dono. | Essencial | Obrigatório |
| RF069 | Enquanto a regra de RF068 está desligada, o sistema deve deixar de avisar o dono pela pausa e pela cadeia interrompida. | Com a regra desligada, a pausa não gera e-mail nem notificação. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI007 | Notificação e e-mail ao dono | Deve usar o sino e o envio de e-mail do workspace; formato <a definir>. | Obrigatório |
