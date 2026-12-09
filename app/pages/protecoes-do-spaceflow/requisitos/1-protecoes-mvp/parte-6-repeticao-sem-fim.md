# 6. Repetição sem fim

**Objetivo:** o fluxo deixa de disparar a si mesmo pelo que outro Spaceflow gravou ou enviou, e a cadeia de fluxos que se disparam em sequência para no número de níveis escolhido.

**Depende de:** 1. Cache dos fluxos no disparo; 2. Aba Proteções e salvar; 3. Na fila e Interrompida na aba Execuções.

**Onde vale:** o grupo Repetição sem fim da aba Proteções; o disparo do fluxo pelos gatilhos Ações de Itens e E-mail recebido; a aba Execuções.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "MVP" na barra de baixo; "Gatilho" troca entre Ações de Itens e E-mail recebido.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Valor inicial (RN006)**

| Linha | Proteção | Fluxo criado depois da funcionalidade | Fluxo que já existia |
|---|---|---|---|
| 4 | Ignorar mudanças feitas por fluxos (Ações de Itens) e Ignorar e-mails enviados por fluxos (E-mail recebido) | ligada | ligada |
| 5 | Parar a cadeia de disparos | ligada, 10 níveis | ligada, 10 níveis |

**Status da execução segurada (RN007)**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 4 | A cadeia passou do número de níveis | Interrompida | "A cadeia passou de <N> disparos encadeados" |

## Mudanças e e-mails feitos por fluxos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF044 | Com o gatilho Ações de Itens, o grupo deve ter a regra "Ignorar mudanças feitas por fluxos". | A regra aparece só com esse gatilho e com E-mail recebido (RF046). | Essencial | Obrigatório |
| RF045 | Enquanto a regra de RF044 está ligada, o sistema deve ignorar a gravação de item feita por um Spaceflow do workspace ao decidir se dispara o fluxo. | Exemplo: o fluxo grava "Em revisão" em Status de um contrato; nenhuma execução nova começa. Uma pessoa edita o mesmo contrato; a execução começa. | Essencial | Obrigatório |
| RF046 | Com o gatilho E-mail recebido, o grupo deve ter a regra "Ignorar e-mails enviados por fluxos". | A regra aparece só com esse gatilho. | Essencial | Obrigatório |
| RF084 | Enquanto a regra de RF046 está ligada, o sistema deve ignorar a mensagem que um Spaceflow do workspace enviou ao decidir se dispara o fluxo. | O fluxo responde para a caixa que observa; a resposta não inicia execução. | Essencial | Obrigatório |

## Cadeia de disparos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF047 | O grupo deve ter a regra "Parar a cadeia de disparos" com o número de níveis (RN004). | Ligada com 10, a linha diz "depois de 10 disparos encadeados". | Essencial | Obrigatório |
| RF048 | Quando uma execução passaria do número de níveis da cadeia, o sistema deve interrompê-la (RN007 linha 4) e avisar o dono do fluxo. | Exemplo: A dispara B, que dispara A, até o nível 11; a execução do nível 11 termina "Interrompida" e o dono recebe o aviso. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P8 | A cadeia de RN004 atravessa workspaces (Requisição HTTP para o webhook de outro workspace)? | time técnico | O alcance de RF048. |
| S3 | "Ignorar mudanças feitas por fluxos" (RF045) e "Ignorar e-mails enviados por fluxos" (RF084) dependem de a gravação e o envio saberem que vieram de um Spaceflow. A documentação mostra que a execução sabe quem disparou o fluxo, mas não mostra a origem da gravação nem a do e-mail. | time técnico confirma | RF045 e RF084 podem pedir trabalho no motor de gatilho, junto do cache da parte 1. Cache dos fluxos no disparo. |
