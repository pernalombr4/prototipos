# 8. Custo de IA

**Objetivo:** quem configura o fluxo limita os en-credits que os nós de IA do fluxo gastam por execução e por dia, e decide se a execução que chega no teto pede aprovação ou termina com erro.

**Depende de:** 2. Ignoradas e retidas na aba Execuções.

**Onde vale:** o grupo Custo de IA da aba Proteções; a execução dos nós de IA do fluxo; a aba Execuções.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "Completa" na barra de baixo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Valor inicial (RN006)**

| Linha | Proteção | Fluxo criado depois da funcionalidade | Fluxo que já existia |
|---|---|---|---|
| 8 | Teto de IA por execução | ligada, 50 en-credits | desligada |

**Status da execução segurada (RN007)**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 9 | Chegou no teto de IA, com a opção de pedir aprovação | Retida | "Teto de en-credits por execução" |

## Tetos de en-credits (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF062 | O grupo deve ter a regra "Teto por execução", com o número de en-credits. | Ligada com 50, a linha mostra "50 en-credits". | Importante | Desejável |
| RF063 | O grupo deve ter a regra "Teto por dia", com o número de en-credits. | Ligada com 1000, o fluxo para de gastar en-credits no dia ao chegar em 1000. | Importante | Desejável |
| RF067 | Se o fluxo não tem nó de IA, o grupo Custo de IA deve continuar visível com as regras. | Ver P5. | Desejável | Opcional |

## Ao chegar no teto (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF064 | Com uma das 2 regras ligada, o grupo deve ter o campo "Ao chegar no teto" com "Pausa e pede aprovação" e "Termina com erro". | As 2 opções aparecem com a frase do que acontece. | Importante | Desejável |
| RF065 | Quando uma execução chega no teto e a opção é pedir aprovação, o sistema deve deixá-la Retida antes do nó de IA (RN007 linha 9). | A execução aparece "Retida" com "Teto de en-credits por execução". | Importante | Desejável |
| RF066 | Quando uma execução chega no teto e a opção é terminar com erro, o sistema deve encerrar a execução como Erro sem rodar o nó de IA. | A execução aparece "Erro" e o nó de IA não consome en-credits. | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P5 | O grupo Custo de IA aparece em fluxo sem nó de IA (RF067) ou some? | produto | RF067. |
| P9 | Como o sistema sabe, antes do nó de IA, que a execução vai passar do teto (RF065)? Pelo gasto acumulado da execução ou por estimativa do nó? | time técnico | O momento em que a execução fica Retida. |
