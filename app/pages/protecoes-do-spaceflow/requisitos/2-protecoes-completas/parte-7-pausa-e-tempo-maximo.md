# 7. Disparos durante a pausa e tempo máximo

**Objetivo:** quem configura o fluxo escolhe se os disparos que chegam com o fluxo pausado ficam guardados ou são ignorados, e limita o tempo de uma execução, sem contar a espera por uma pessoa.

**Depende de:** 1. Índice, restaurar recomendadas e unidade de tempo; 2. Ignoradas e retidas na aba Execuções.

**Onde vale:** o grupo Tempo e erros da aba Proteções; o disparo e a execução do fluxo; a aba Execuções.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "Completa" na barra de baixo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Status da execução segurada (RN007)**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 10 | Passou do tempo máximo | Interrompida | "Passou do tempo máximo" |

## Tempo e erros (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF059 | O grupo deve ter o campo "Disparos durante a pausa" com "Ficam guardados" e "São ignorados". | Com "São ignorados", cada disparo durante a pausa aparece "Ignorada". | Importante | Desejável |
| RF060 | O grupo deve ter a regra "Tempo máximo de uma execução", com o número e a unidade de tempo, sem contar a espera por pessoa. | Ligada com 2 horas, uma execução que passa 2 horas rodando termina "Interrompida" (RN007 linha 10); 3 dias parada numa Aprovação não contam. | Importante | Desejável |
