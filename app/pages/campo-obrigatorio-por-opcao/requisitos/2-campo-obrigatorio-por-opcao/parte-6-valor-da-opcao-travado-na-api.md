# 6. Valor da opção travado na API

**Objetivo:** o Valor de uma opção salva não muda por nenhum caminho, e a regra, que guarda o Valor, continua valendo.

**Onde vale:** API de campos, na atualização de um campo de opções; importação da lista de opções.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN501 | O Valor de uma opção salva não pode ser trocado. | A opção Cancelado, salva com o Valor `cancelado`, mantém esse Valor; o Rótulo pode virar "Descartado". | Obrigatório |

## API de campos e importação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF501 | Se a atualização de um campo pela API troca o Valor de uma opção salva, a API deve recusar a atualização com erro de validação que cita a opção (RN501). | Exemplo: trocar `cancelado` por `descartado` na opção Cancelado devolve o erro; o campo fica como estava. | Essencial | Obrigatório |
| RF502 | A atualização pela API que troca só o Rótulo de uma opção salva deve ser aceita. | Exemplo: o Rótulo Cancelado vira Descartado, com o Valor `cancelado`. | Essencial | Obrigatório |
| RF503 | A importação da lista de opções não deve trocar o Valor de uma opção salva (RN501). | Exemplo: importar uma lista com Cancelado e outro Valor mantém `cancelado`. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P501 | Na importação, a linha com o mesmo Rótulo e outro Valor vira uma opção nova, é ignorada ou recusa a importação inteira? | produto | O RF503. |
