# 2. O que pede atenção

**Objetivo:** quem abre a lista de bases vê, numa linha por base, quantas entradas precisam de alguém, e chega a elas
com 1 clique; o dono da base recebe o aviso antes de a entrada vencer.

**Depende de:** 1. Validade das entradas.

**Onde vale:** a coluna "Pede atenção" da lista de bases; o aviso ao dono da base.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Lista de bases": o mouse no aviso
"N entradas pedem atenção" de Respostas a ofícios judiciais abre o quadro.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN261 | A tabela a seguir define o que pede atenção numa base. Política: Única. | Linha 3: rascunho criado pelo agente Respostas a ofícios conta; rascunho criado por Rafael na tela, não. | Obrigatório |

| Linha | Pendência | Conta a entrada que é |
|---|---|---|
| 1 | Vencidas | Publicada e vencida |
| 2 | Vencem em breve | Publicada e com o estado vence em breve |
| 3 | Rascunhos para revisar | Rascunho criado por um agente de IA ou por um fluxo do Spaceflow |

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN262 | O aviso conta só as entradas que a pessoa vê. | Joana, só com Ver, não vê rascunho: a linha 3 não conta para ela. | Obrigatório |

## A coluna (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF261 | A lista de bases deve ter a coluna "Pede atenção", depois de Entradas, com o "?" e a ajuda do protótipo. | A coluna aparece entre Entradas e Dono. | Essencial | Obrigatório |
| RF262 | Com pendência (RN261), a coluna deve mostrar 1 aviso "N entradas pedem atenção", com N somando as 3 pendências. | Base com 3 vencidas e 2 que vencem: "5 entradas pedem atenção". | Essencial | Obrigatório |
| RF263 | O aviso deve ser vermelho com vencida, amarelo com vence em breve e sem vencida, e da cor primária só com rascunhos para revisar. | Base com 1 vencida e 4 rascunhos para revisar: aviso vermelho. | Importante | Obrigatório |
| RF264 | Sem pendência, a coluna deve mostrar "Em dia" com o visto verde. | Políticas de RH em dia mostra "Em dia". | Importante | Obrigatório |
| RF265 | A coluna deve filtrar por Vencidas, Vencem em breve, Rascunhos para revisar e Em dia. | Filtro Vencidas deixa só as bases com vencida. | Importante | Obrigatório |

## O quadro (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF266 | Com o mouse no aviso por 200 ms, um quadro "O que pede atenção" deve listar cada pendência com o ícone, a quantidade e a ação do protótipo. | O quadro mostra "3 vencidas" com "Revise o conteúdo e renove a validade.". | Essencial | Obrigatório |
| RF267 | O clique numa pendência do quadro deve abrir a tela da base com o filtro da pendência: Vencidas, Vencem em breve ou Rascunhos. | Clique em "3 vencidas" abre a base de ofícios com "Vencidas" ativo. | Essencial | Obrigatório |

## O aviso ao dono (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF268 | Quando faltam para a entrada publicada os dias de "Avisar o dono antes de vencer" da base, o dono da base deve receber uma notificação com o título da entrada, a data e o link da entrada. | Base com aviso de 30 dias: 30 dias antes, Rafael recebe a notificação de "Embargo de conta (Peru)". | Essencial | Obrigatório |
| RF269 | Com o aviso da base em "Não avisar", o dono não deve receber a notificação. | Procedimentos do atendimento em Não avisar: nada chega a Bruno. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P261 | A notificação ao dono vai pelo sino, por e-mail ou pelos 2? E 1 por entrada ou 1 resumo por dia? | produto | Com resumo diário, a notificação lista as entradas da base que entram no aviso |
| P262 | O dono da entrada também recebe o aviso, ou só o dono da base? | produto | Com os 2, a RF268 ganha o dono da entrada |
