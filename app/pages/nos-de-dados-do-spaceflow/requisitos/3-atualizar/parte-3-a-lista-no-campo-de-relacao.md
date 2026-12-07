# 3. A lista no campo de relação

**Objetivo:** quem monta o fluxo acrescenta ou tira itens de um campo de relação múltipla sem apagar os que já estão lá,
com 1 referência ou uma lista de uma vez, pelo fluxo e pela API.

**Onde vale:** modal "Operações CRUD › Atualizar", seção Campos da Ação, campo de relação múltipla; a rota de atualizar
item da API.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN601 | A tabela a seguir define a lista do item depois do Atualizar, conforme "Na lista do item". Política: Única. | Linha 2: a lista tem PND-0131; o valor traz PND-0131 e PND-0155; a lista fica PND-0131 e PND-0155. | Obrigatório |
| RN602 | A referência que não existe na categoria do campo fica fora da lista, e as outras são gravadas. | Valor PND-0155, PND-0199 e PND-0207, com PND-0199 e PND-0207 fora da categoria: entra só PND-0155. | Obrigatório |

| Linha | Na lista do item | A lista do item fica |
|---|---|---|
| 1 | Substituir a lista | só com os itens do valor (como é hoje) |
| 2 | Acrescentar à lista | com os itens que já tinha e, no fim, os itens do valor que ainda não estavam |
| 3 | Remover da lista | com os itens que já tinha, menos os itens do valor |

## Na lista do item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF601 | No campo de relação múltipla, o campo "Na lista do item" deve oferecer "Substituir a lista", "Acrescentar à lista" e "Remover da lista" e mostrar embaixo a ajuda da opção escolhida (RN601). | Escolher "Acrescentar à lista" mostra "Junta os itens do valor no fim da lista, sem repetir os que já estão lá.". | Essencial | Obrigatório |
| RF602 | O nó novo e os nós salvos antes desta parte devem começar com "Substituir a lista". | Um nó salvo antes continua trocando a lista inteira. | Essencial | Obrigatório |
| RF603 | O valor do campo de relação deve aceitar 1 referência ou uma variável de lista e mostrar a ajuda "O valor aceita 1 referência ou uma lista, como {{Buscar pendências.itens}}. A referência que não existe fica de fora, e a execução mostra o alerta.". | Exemplo: a variável "Itens" de "Buscar pendências" arrastada para o valor. | Essencial | Obrigatório |
| RF604 | Quando o nó executa, a execução deve gravar a lista do item conforme a RN601 e a RN602. | Exemplo: "Acrescentar à lista" com PND-0155; "Pendências relacionadas" de PND-0142 ganha PND-0155 e mantém PND-0131. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI601 | A rota de atualizar item da API | Deve receber, para o campo de relação, a operação `add` ou `remove` com as referências, conforme a RN601. O formato de hoje, com a lista inteira, continua valendo e substitui a lista. Nome dos campos: <a definir>. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P601 | Na API, a referência que não existe também fica de fora (RN602), ou a rota devolve erro? | produto | A resposta da RI601. |
