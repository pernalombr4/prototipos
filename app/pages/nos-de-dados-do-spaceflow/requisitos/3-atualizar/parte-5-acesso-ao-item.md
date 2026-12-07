# 5. Acesso ao item

**Objetivo:** quem monta o fluxo muda os grupos de membros que veem o item, sem nó HTTP.

**Onde vale:** modal "Operações CRUD › Atualizar", seção "Acesso ao item".

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN701 | A tabela a seguir define os grupos de membros do item depois do Atualizar, conforme a ação de acesso. Política: Única. | Linha 3: o item tem Gestores e Avaliadores; remover Avaliadores deixa só Gestores. | Obrigatório |
| RN702 | O item sem grupo de membros fica visível só aos administradores do workspace. | Remover o único grupo do item deixa o item só para os administradores. | Obrigatório |

| Linha | Acesso ao item | Os grupos do item ficam |
|---|---|---|
| 1 | Manter como está | como estão |
| 2 | Adicionar grupos | com os que tinha e os escolhidos |
| 3 | Remover grupos | com os que tinha, menos os escolhidos |
| 4 | Trocar pelos grupos escolhidos | só com os escolhidos |

## Acesso ao item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF701 | O modal deve ter a seção "Acesso ao item", com a ajuda "Os grupos de membros que veem o item." e as opções "Manter como está", "Adicionar grupos", "Remover grupos" e "Trocar pelos grupos escolhidos", com "Manter como está" no nó novo (RN701). | O nó novo abre com "Manter como está". | Essencial | Obrigatório |
| RF702 | Fora de "Manter como está", o modal deve mostrar o campo de grupos de membros com o rótulo da ação: "Grupos a adicionar", "Grupos a remover" ou "Novos grupos". | Escolher "Remover grupos" mostra "Grupos a remover". | Essencial | Obrigatório |
| RF703 | Quando o nó executa, a execução deve gravar os grupos de membros do item conforme a RN701. | Exemplo: "Remover grupos" com Avaliadores; depois da execução, os avaliadores deixam de ver PND-0142. | Essencial | Obrigatório |
| RF704 | Fora de "Manter como está", o modal deve mostrar a prévia "Antes deste nó (<referência>)" e "Depois deste nó", com o grupo removido riscado e o grupo novo em destaque. | Exemplo: Avaliadores aparece riscado em "Antes deste nó" e some de "Depois deste nó". | Desejável | Opcional |
| RF705 | Se a prévia fica sem grupo, o modal deve mostrar o aviso "Nenhum grupo. Só os administradores veem o item." (RN702). | Remover o único grupo do item mostra o aviso. | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P701 | A prévia do RF704 usa qual item: o do último disparo do fluxo, um item escolhido pela pessoa? | produto | O RF704 e o RF705. |
| P702 | O fluxo grava o acesso de um item que não é o do gatilho? | produto | O RF703. |
