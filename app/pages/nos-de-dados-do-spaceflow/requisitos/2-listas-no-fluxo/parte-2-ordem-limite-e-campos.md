# 2. Ordem, limite e campos que voltam

**Objetivo:** quem monta o fluxo escolhe a ordem da lista que sai da busca, quantos itens ela traz e quais campos cada
item traz.

**Onde vale:** modal "Operações CRUD › Ler vários itens", seção Ordem e quantidade.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN104 | O limite corta a lista na ordem escolhida: os itens depois do limite ficam fora da saída. | Limite 50, ordem por Prazo crescente: saem os 50 prazos mais próximos. | Obrigatório |

## Ordem e quantidade (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF109 | O campo "Ordenar por" deve listar os campos da categoria e a direção "Crescente" ou "Decrescente". | Exemplo: "Prazo, Crescente" traz primeiro o prazo mais próximo. | Essencial | Obrigatório |
| RF110 | O campo "Limite de itens" deve aceitar de 1 a 1.000, começar com 50 no nó novo e ter a ajuda "De 1 a 1.000. O nó novo começa com 50. Na ordem escolhida, o que passa do limite fica de fora." (RN104). | O nó novo abre com 50. | Essencial | Obrigatório |
| RF111 | Se o limite fica fora de 1 a 1.000, o campo deve mostrar o erro, e o nó fica sem salvar. | Exemplo: 1.500 no limite; "Salvar e fechar" não fecha o modal. | Essencial | Obrigatório |
| RF112 | O campo "Campos que voltam" deve aceitar mais de 1 campo da categoria e mostrar "Todos os campos" quando está vazio. | Exemplo: Título, Responsável e Prazo escolhidos; cada item da saída traz só esses 3 campos e a referência. | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | Com o limite, a variável Quantidade conta os itens devolvidos ou todos os que atendem às condições? | produto | O texto da ajuda do limite. |
| P104 | Os nós Ler vários itens salvos antes desta parte começam com qual limite? 50 corta a lista de quem hoje recebe mais. | produto | A migração dos nós salvos. |
