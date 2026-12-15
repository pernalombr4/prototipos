# 2. Ignoradas e retidas na aba Execuções

**Objetivo:** quem acompanha o fluxo vê na aba Execuções as execuções Ignoradas e Retidas, filtra por esses status e decide as retidas: liberar põe a execução na fila, descartar a encerra como Ignorada.

**Onde vale:** a aba Execuções do editor do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "Completa" e cenário "Proteção agindo" na barra de baixo, aba Execuções.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN014 | A execução Retida espera 7 dias por decisão. Sem decisão, a Retida vira Ignorada, sem rodar. | Retida às 10:00 de 01/12: vira Ignorada às 10:00 de 08/12. | Desejável |

**Status da execução segurada (RN007)**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 5 | Passou do limite, com o excesso ignorado | Ignorada | "Limite de execuções por período" |
| 6 | Disparo repetido ou juntado com uma edição seguinte | Ignorada | "Disparo repetido" ou "Juntada com a edição seguinte do mesmo item" |
| 7 | Ficou na fila além do prazo | Ignorada | "Expirou na fila" |
| 8 | Passou do limite, com o excesso retido | Retida | o limite que reteve |
| 9 | Chegou no teto de IA, com a opção de pedir aprovação | Retida | "Teto de en-credits por execução" |
| 13 | Ficou retida 7 dias sem decisão | Ignorada | "Expirou sem decisão" |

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
| RF089 | A explicação das retidas deve dizer que cada uma expira em 7 dias sem decisão (RN014), com o texto do protótipo. | Com o filtro Retida ativo, a explicação diz "Sem decisão em 7 dias, a retida vira Ignorada." | Importante | Desejável |
| RF083 | O menu da linha de uma execução retida deve ter "Liberar" e "Descartar", além de "Ver Detalhes" e "Abrir Execução". | O menu da linha retida tem 4 itens. | Importante | Desejável |
| RF090 | Quando uma execução Retida completa 7 dias sem decisão, o sistema deve registrá-la como Ignorada, com o motivo "Expirou sem decisão" (RN007, linha 13). | A Retida de 01/12 às 10:00 aparece como Ignorada em 08/12 às 10:00, com o motivo. | Importante | Desejável |
| RF091 | 24 horas antes de uma Retida expirar, o sistema deve avisar quem está em "Quem recebe", por e-mail e no sino, com a data e a hora da expiração. | A Retida que expira em 08/12 às 10:00 gera o aviso em 07/12 às 10:00. | Importante | Desejável |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI004 | Liberar e descartar execução retida | <a definir>: rota, método e resposta. | Desejável |
