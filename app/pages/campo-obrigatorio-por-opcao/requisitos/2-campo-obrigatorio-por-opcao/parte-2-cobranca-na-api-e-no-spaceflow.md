# 2. Cobrança na API e no Spaceflow

**Objetivo:** a regra do campo vale em toda gravação que não passa pela tela: a API de itens, o SDK e o MCP, que
gravam por ela, e os nós de item do Spaceflow. Quem grava sem o campo exigido recebe a lista do que falta.

**Depende de:** 1. A regra no campo.

**Onde vale:** API REST de itens, na criação e na atualização, também em lote; nós de criar e de atualizar item do
Spaceflow e a execução do fluxo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN101 | A lista do que falta traz, para cada campo exigido vazio, a referência técnica e o nome do campo. | `motivo_cancelamento`, Motivo do cancelamento. | Obrigatório |

## API de itens (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | Quando uma criação ou atualização de item pela API cai na RN905, a API deve recusar a gravação com erro de validação e a lista do que falta (RN101). | Exemplo: atualizar a DEM-4106 com `status: cancelado` e o motivo vazio devolve o erro com `motivo_cancelamento`; o item continua no status anterior. | Essencial | Obrigatório |
| RF102 | Quando a gravação muda o campo de opções e preenche o campo exigido na mesma vez, a API deve aceitar a gravação (RN906). | Exemplo: `status: cancelado` com `motivo_cancelamento: "Cliente desistiu"` grava. | Essencial | Obrigatório |
| RF103 | Quando a gravação não muda o campo de opções e não apaga o campo exigido, a API deve aceitar a gravação mesmo com o campo exigido vazio (RN907). | Exemplo: atualizar só o Título de uma demanda que já estava em Cancelado sem motivo grava. | Essencial | Obrigatório |
| RF104 | Na gravação em lote, cada item deve seguir a RN905. | Exemplo: mudar 3 demandas para Cancelado, 1 com motivo; só a do motivo grava. | Essencial | Obrigatório |
| RF107 | Na gravação em lote, a resposta deve dizer quais itens foram recusados, com a lista do que falta de cada um. | Exemplo: as 2 demandas sem motivo voltam na resposta, cada uma com `motivo_cancelamento`. | Essencial | Obrigatório |
| RF105 | Uma opção marcada que saiu do campo de opções não deve fazer a API recusar nada (RN904). | Exemplo: com Bloqueado removido do Status, a API não recusa gravação por causa do Motivo do bloqueio. | Importante | Obrigatório |

## Spaceflow (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF106 | Quando um nó de criar ou de atualizar item cai na RN905, a execução deve registrar a falha do nó com a lista do que falta (RN101) e não gravar o item. | Exemplo: um fluxo que muda o Status para Cancelado sem o motivo mostra a falha do nó com Motivo do cancelamento. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI101 | Criação e atualização de item, uma a uma e em lote | Deve devolver o erro de validação com o status HTTP <a definir> e, no corpo, a lista do que falta, com a referência técnica e o nome de cada campo. O SDK e o MCP repassam essa lista. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | Na gravação em lote, os itens que cumprem a regra gravam e os outros voltam na resposta, ou o lote inteiro é recusado? | produto e time técnico | O RF104. |
| P102 | Depois da falha do nó, o fluxo para ou segue pelo caminho de erro do nó? | produto e time técnico | O RF106. |
