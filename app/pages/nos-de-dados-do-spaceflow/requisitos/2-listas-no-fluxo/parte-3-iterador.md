# 3. Iterador

**Objetivo:** quem monta o fluxo percorre uma lista de itens e roda os mesmos nós para cada item, com limite de voltas e
uma regra para o item que dá erro.

**Depende de:** 1. Condições em grupos e saídas da busca.

**Onde vale:** a paleta "Nós Disponíveis", grupo Lógica e Controle; o modal "Iterador"; o canvas do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN201 | Cada volta conta os nós que roda no limite de 2.000 nós por execução. | 500 voltas de 4 nós usam 2.000 nós. | Obrigatório |
| RN202 | A tabela a seguir define o que o Iterador faz quando um item dá erro na volta. Política: Única. | Linha 1: o e-mail de 1 pendência falha; as outras seguem. | Obrigatório |
| RN203 | O Iterador que chega ao limite de voltas segue por Terminou, e os itens que faltaram vão para a variável "Itens que ficaram de fora". | Lista de 600, limite de 500: 100 itens ficam de fora. | Obrigatório |

| Linha | Se um item der erro | As voltas | Variável |
|---|---|---|---|
| 1 | Seguir para o próximo item | continuam no item seguinte | o item entra em "Itens com erro" |
| 2 | Parar as voltas e seguir por Terminou | param; os itens que faltaram não rodam | o item entra em "Itens com erro" |
| 3 | Parar o fluxo com erro | param, e a execução para com erro no item | |

## O nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | A paleta "Nós Disponíveis" deve mostrar o Iterador no grupo Lógica e Controle, sem "Em Breve", com a descrição "Percorre itens e executa ações para cada um.". | O Iterador se arrasta para o canvas. | Essencial | Obrigatório |
| RF202 | O nó deve ter as saídas "Cada item" e "Terminou". | No canvas, o cartão do Iterador tem as 2 saídas. | Essencial | Obrigatório |
| RF211 | O canvas deve mostrar a ligação tracejada "Próximo item" do último nó da volta até o Iterador. | No canvas, os nós ligados em "Cada item" voltam ao Iterador pela linha tracejada. | Importante | Desejável |
| RF203 | Quando a execução chega ao Iterador, os nós ligados em "Cada item" devem rodar 1 vez para cada item da lista, e depois do último item o fluxo segue por "Terminou". | Exemplo: lista de 11 pendências; o e-mail roda 11 vezes, e o resumo ao gestor roda 1 vez no fim. | Essencial | Obrigatório |
| RF204 | O painel Variáveis de Saída deve listar "Item atual", "Posição", "Total", "Itens com erro" e "Itens que ficaram de fora". | Exemplo: na 3ª volta de 11, "Posição" vale 3 e "Total" vale 11. | Essencial | Obrigatório |

## Lista (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF205 | O campo "Lista de itens" deve aceitar uma variável de lista de um nó anterior, com a ajuda "A lista que o nó percorre, vinda de um nó anterior.". | Exemplo: a variável "Itens" do Ler vários itens "Buscar pendências" arrastada para o campo. | Essencial | Obrigatório |

## Voltas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF206 | O campo "Como percorrer" deve oferecer "Um por vez, na ordem da lista" e "Vários ao mesmo tempo" e mostrar embaixo a ajuda da opção escolhida. | Escolher "Vários ao mesmo tempo" mostra "Até o número escolhido de itens rodam juntos. A ordem não é garantida.". | Essencial | Obrigatório |
| RF207 | Com "Vários ao mesmo tempo", o campo "Itens ao mesmo tempo" deve aparecer e aceitar de 2 a 10. | Exemplo: 4 itens rodam juntos; o 5º começa quando 1 dos 4 termina. | Importante | Desejável |
| RF208 | O campo "Limite de voltas" deve aceitar de 1 a 2.000 e ter a ajuda "Passou do limite, o nó segue por Terminou, e os itens que faltaram vão para a variável Itens que ficaram de fora." (RN203). | Exemplo: limite 500. | Essencial | Obrigatório |
| RF209 | Se o limite de voltas vezes os nós da volta passa de 2.000, o campo deve mostrar o erro "Passa de 2.000 nós por execução, e a execução para no meio. Diminua o limite de voltas." (RN201). | Exemplo: 4 nós na volta e limite 600 mostram o erro. | Essencial | Obrigatório |

## Erro em um item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF210 | O campo "Se um item der erro" deve oferecer "Seguir para o próximo item", "Parar as voltas e seguir por Terminou" e "Parar o fluxo com erro" e mostrar embaixo a ajuda da opção escolhida (RN202). | Escolher "Seguir para o próximo item" mostra "O item entra na variável Itens com erro.". | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P201 | O erro do RF209 também impede salvar o nó, ou só avisa? | produto | O RF209. |
| P202 | Quando a lista chega vazia, o Iterador segue direto por "Terminou"? | produto | O RF203. |
| P203 | O Iterador novo começa com qual limite de voltas e qual ritmo? O protótipo usa 500 voltas, um por vez. | produto | O valor inicial do RF208. |
| P204 | Dentro da volta, um Iterador pode conter outro? | time técnico | A conta do RF209. |
