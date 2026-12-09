# 7. Pausa depois de erros seguidos

**Objetivo:** o fluxo para sozinho depois de N erros seguidos, guarda os disparos que chegam durante a pausa e mostra em cada aba do editor que está pausado. Quem pode editar o fluxo retoma o fluxo, e os disparos guardados entram na fila.

**Depende de:** 1. Cache dos fluxos no disparo; 2. Aba Proteções e salvar; 3. Na fila e Interrompida na aba Execuções.

**Onde vale:** o grupo Tempo e erros da aba Proteções; a faixa e o selo de fluxo pausado em cada aba do editor; a aba Execuções.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "MVP" e cenário "Pausado por erros" na barra de baixo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Valor inicial (RN006)**

| Linha | Proteção | Fluxo criado depois da funcionalidade | Fluxo que já existia |
|---|---|---|---|
| 6 | Pausar depois de erros seguidos | ligada, 3 erros | desligada |

**Status da execução segurada (RN007)**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 3 | O fluxo está pausado, com os disparos guardados | Na fila | "Guardada com o fluxo pausado" |

## Pausar depois de erros seguidos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF052 | O grupo deve ter a regra "Pausar depois de erros seguidos" com o número de erros (RN005). | Ligada com 3, a linha diz "depois de 3 erros seguidos". | Essencial | Obrigatório |
| RF053 | Quando a contagem de erros seguidos chega ao número da regra, o sistema deve pausar o fluxo e avisar o dono. | Exemplo: 3 execuções seguidas terminam "Erro"; o fluxo fica pausado. | Essencial | Obrigatório |
| RF054 | Enquanto o fluxo está pausado, o sistema deve guardar cada disparo como execução Na fila (RN007 linha 3). | 14 itens criados com o fluxo pausado aparecem "Na fila" com "Guardada com o fluxo pausado". | Essencial | Obrigatório |
| RF061 | No MVP, a linha "Disparos durante a pausa" deve mostrar o valor fixo "Ficam guardados" e a frase "Rodam quando alguém retomar o fluxo." | O valor aparece como selo, sem campo de escolha. | Essencial | Obrigatório |

## Fluxo pausado no editor (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF055 | Enquanto o fluxo está pausado, o editor deve mostrar em cada aba a faixa "Fluxo pausado pela proteção", com a hora, o número de erros e quantos disparos estão guardados. | Exemplo: "Pausado às 10:42 depois de 3 erros seguidos. 14 disparos estão guardados e rodam quando alguém retomar o fluxo." | Essencial | Obrigatório |
| RF056 | Enquanto o fluxo está pausado, a barra de abas deve mostrar o selo "Fluxo pausado" e um ponto na aba Proteções. | O selo aparece ao lado das setas de versão. | Essencial | Obrigatório |
| RF057 | Quando um membro com permissão (RN008) clica em "Retomar fluxo", o sistema deve tirar a pausa e liberar os disparos guardados para a fila comum. | Depois de retomar, a faixa some e o aviso "Fluxo retomado" diz que os disparos entraram na fila. | Essencial | Obrigatório |
| RF058 | Quando o membro clica em "Ver erros" na faixa, o sistema deve abrir a aba Execuções filtrada pelo status Erro. | A lista mostra só as execuções com Erro. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI005 | Retomar fluxo pausado | <a definir>: rota, método e resposta. | Obrigatório |
