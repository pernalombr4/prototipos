# 5. Beni

**Objetivo:** quem pede ao Beni para criar ou mudar um item numa opção que exige campos recebe a pergunta pelo valor
que falta, em vez de um erro.

**Depende de:** 2. Cobrança na API e no Spaceflow.

**Onde vale:** conversa com o Beni que cria ou atualiza item.

## Gravação pelo Beni (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF401 | Quando o pedido ao Beni cai na RN905, o Beni deve dizer quais campos faltam e pedir o valor de cada um antes de gravar. | Exemplo: "mude a DEM-4106 para Cancelado"; o Beni pede o Motivo do cancelamento. | Essencial | Obrigatório |
| RF402 | Quando a pessoa responde com o valor, o Beni deve gravar a opção e o campo juntos (RN906). | Exemplo: a resposta "Cliente desistiu" grava a DEM-4106 em Cancelado com o motivo. | Essencial | Obrigatório |
| RF403 | Enquanto falta valor de algum campo exigido, o Beni não deve gravar a mudança. | Exemplo: a pessoa encerra a conversa sem o motivo; a DEM-4106 continua em Em progresso. | Essencial | Obrigatório |
