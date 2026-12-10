# 7. Tirar o campo de assinatura antigo

**Objetivo:** o tipo de campo de assinatura que existe hoje só no código sai do produto, depois de confirmado que nenhum workspace de produção tem dado nele; com dado, o campo fica só para leitura.

**Onde vale:** o tipo de campo de assinatura do front e do back. Ele não está na lista "Tipo de Campo" da categoria; só entra pelo editor JSON do modelo.

**Protótipo:** sem tela. A EnspaceSign e a assinatura do formulário substituem o campo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN601 | Uma assinatura gravada no campo antigo não pode ser apagada pela retirada do tipo de campo. | Item com o campo preenchido continua mostrando a assinatura depois da retirada. | Obrigatório |

## Levantamento (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF601 | Antes da retirada, os devs devem levantar em produção cada workspace com campo de assinatura no modelo de alguma categoria e cada item com valor nesse campo. | O levantamento lista workspace, categoria, campo e número de itens com valor; lista vazia também é resultado. | Essencial | Obrigatório |

## Retirada (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF602 | Se o levantamento não acha item de produção com valor no campo de assinatura, o tipo de campo deve sair do código do front e do back. | O editor JSON do modelo recusa um campo do tipo assinatura. | Essencial | Obrigatório |
| RF603 | Se algum item de produção tem valor, o campo de assinatura deve ficar somente leitura nesses workspaces: mostra a assinatura gravada e não aceita edição (RN601). | No item, a assinatura aparece sem a área de desenho nem o botão de apagar. | Essencial | Obrigatório |
| RF604 | Se algum item de produção tem valor, o editor JSON do modelo deve recusar campo novo do tipo assinatura. | Criar um campo novo do tipo assinatura pelo editor JSON mostra erro. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P601 | Se houver workspace com dado no campo, produtos avisa o cliente e oferece a EnspaceSign? | Produtos e sucesso do cliente | A comunicação com os clientes do levantamento |
