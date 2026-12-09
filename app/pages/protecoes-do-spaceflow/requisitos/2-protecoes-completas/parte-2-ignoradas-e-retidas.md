# 2. Ignoradas e retidas na aba Execuções

**Objetivo:** quem acompanha o fluxo vê na aba Execuções as execuções Ignoradas e Retidas, filtra por esses status e decide as retidas: liberar põe a execução na fila, descartar a encerra como Ignorada.

**Onde vale:** a aba Execuções do editor do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "Completa" e cenário "Proteção agindo" na barra de baixo, aba Execuções.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Status da execução segurada (RN007)**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 5 | Passou do limite, com o excesso ignorado | Ignorada | "Limite de execuções por período" |
| 6 | Disparo repetido ou juntado com uma edição seguinte | Ignorada | "Disparo repetido" ou "Juntada com a edição seguinte do mesmo item" |
| 7 | Ficou na fila além do prazo | Ignorada | "Expirou na fila" |
| 8 | Passou do limite, com o excesso retido | Retida | o limite que reteve |
| 9 | Chegou no teto de IA, com a opção de pedir aprovação | Retida | "Teto de en-credits por execução" |

## Status Ignorada e Retida (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF079 | Os status Ignorada e Retida devem aparecer na aba Execuções da versão completa, com os filtros deles. | "Retida 2" e "Ignorada 3" aparecem entre os filtros. | Importante | Desejável |

## Liberar e descartar retidas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF080 | Com o filtro Retida ativo, a tabela deve permitir selecionar execuções e mostrar "Liberar" e "Descartar" com a explicação das retidas. | Selecionar 2 muda os botões para "Liberar 2 selecionadas" e "Descartar 2 selecionadas". | Importante | Desejável |
| RF081 | Quando um membro com permissão (RN008) libera execuções retidas, o sistema deve pô-las na fila. | Liberar 2 mostra "2 execuções liberadas. Elas entraram na fila." | Importante | Desejável |
| RF082 | Quando um membro com permissão descarta execuções retidas, o sistema deve registrá-las como Ignorada. | Descartar 1 mostra "1 execução descartada." | Importante | Desejável |
| RF083 | O menu da linha de uma execução retida deve ter "Liberar" e "Descartar", além de "Ver Detalhes" e "Abrir Execução". | O menu da linha retida tem 4 itens. | Importante | Desejável |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI004 | Liberar e descartar execução retida | <a definir>: rota, método e resposta. | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P10 | Quanto tempo uma execução Retida espera por decisão antes de expirar? | produto | Novo RF de expiração das retidas. |
