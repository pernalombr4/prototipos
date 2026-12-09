# 1. Índice, restaurar recomendadas e unidade de tempo

**Objetivo:** quem configura o fluxo vai direto a um grupo pelo índice "Nesta página", vê quais grupos têm regra ligada, volta os campos aos valores recomendados sem salvar e escolhe a unidade de cada campo de tempo.

**Onde vale:** a aba Proteções do editor do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "Completa" na barra de baixo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Valor inicial de cada proteção (RN006)**

| Linha | Proteção | Fluxo criado depois da funcionalidade | Fluxo que já existia |
|---|---|---|---|
| 1 | Limitar execuções | ligada, 60 por minuto | desligada |
| 3 | Limitar execuções em andamento | ligada, 10 | desligada |
| 4 | Ignorar mudanças feitas por fluxos (Ações de Itens) e Ignorar e-mails enviados por fluxos (E-mail recebido) | ligada | ligada |
| 5 | Parar a cadeia de disparos | ligada, 10 níveis | ligada, 10 níveis |
| 6 | Pausar depois de erros seguidos | ligada, 3 erros | desligada |
| 7 | Avisar o dono do fluxo | ligada | ligada |
| 8 | Teto de IA por execução | ligada, 50 en-credits | desligada |
| 9 | Demais proteções da versão completa | desligadas | desligadas |

## Índice e restaurar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF015 | A aba deve mostrar, à esquerda dos grupos, o índice "Nesta página" com cada grupo e um ponto que diz se o grupo tem regra ligada. | Clicar em "Custo de IA" no índice rola até o grupo; o ponto fica verde com uma regra ligada. | Desejável | Opcional |
| RF017 | Quando o membro clica em "Restaurar recomendadas", o sistema deve preencher os campos com os valores de fluxo novo da RN006, sem salvar. | Depois de restaurar, o topo mostra as alterações e nada vale até salvar. | Desejável | Opcional |

## Unidade de tempo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF088 | Cada campo de tempo da aba deve ter a unidade escolhida pela pessoa, entre segundos, minutos, horas e dias. | "Tempo máximo de uma execução" aceita 90 segundos, 30 minutos, 2 horas ou 1 dia. | Importante | Desejável |
