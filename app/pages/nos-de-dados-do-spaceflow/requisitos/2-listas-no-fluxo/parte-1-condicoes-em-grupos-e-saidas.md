# 1. Condições em grupos e saídas da busca

**Objetivo:** quem monta o fluxo busca itens com condições em grupos e datas relativas a hoje, escolhe o que fazer
quando o valor de uma condição chega vazio, e o fluxo segue por Encontrou ou Não encontrou.

**Onde vale:** modal "Operações CRUD › Ler vários itens", seções Condições e Valor vazio; as saídas do nó no canvas.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN101 | Um item entra na lista conforme o campo "Trazer os itens que atendem a": com "todos os grupos (E)", o item atende a cada grupo; com "qualquer grupo (OU)", a pelo menos 1 grupo. Dentro de cada grupo, as condições se juntam por E ("todas estas condições") ou por OU ("qualquer uma destas"). | Grupo 1 "Status está em Aberta" OU grupo 2 "Prazo é até Hoje mais 7 dias": entra a pendência aberta e entra a que vence em 3 dias. | Obrigatório |
| RN102 | A data relativa "Hoje mais N dias" ou "Hoje menos N dias" é calculada no dia da execução (RN901). | Execução em 07/12/2026: "Hoje mais 7 dias" vale 14/12/2026. | Obrigatório |
| RN103 | A tabela a seguir define o que a busca faz quando o valor de uma condição chega vazio. Política: Única. | Linha 1: a variável do responsável chega vazia; o nó segue por Não encontrou. | Obrigatório |

| Linha | Se o valor de uma condição vier vazio | A busca | Saída |
|---|---|---|---|
| 1 | Não buscar e seguir por Não encontrou | não roda | Não encontrou, com Itens vazio e Quantidade 0 |
| 2 | Buscar sem essa condição | roda só com as outras condições | Encontrou ou Não encontrou |
| 3 | Parar o fluxo com erro | não roda | a execução para com erro, e o log mostra a condição vazia |

## Condições (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | A seção Condições deve ter o campo "Trazer os itens que atendem a", com "todos os grupos (E)" e "qualquer grupo (OU)" (RN101). | Trocar para "qualquer grupo (OU)" muda o que a busca traz na execução. | Essencial | Obrigatório |
| RF102 | Cada grupo deve mostrar o nome "Grupo <n>", o campo com "todas estas condições (E)" e "qualquer uma destas (OU)" e o botão "Remover o grupo". | Exemplo: 2 grupos aparecem como "Grupo 1" e "Grupo 2". | Essencial | Obrigatório |
| RF103 | O botão "Adicionar grupo" deve criar um grupo novo no fim da seção, com 1 condição. | Clicar 1 vez cria o "Grupo 3". | Essencial | Obrigatório |
| RF104 | Quando a última condição de um grupo sai, o grupo também deve sair. | Remover a única condição do Grupo 2 tira o Grupo 2. | Importante | Desejável |
| RF105 | O campo Operação deve oferecer os operadores conforme o tipo do campo: em campo de opções, "está em" e "não está em"; em campo de data, "é antes de", "é a partir de", "é até", "igual a", "está vazio" e "não está vazio"; em campo de texto, "igual a", "diferente de", "contém", "está vazio" e "não está vazio". | Exemplo: o campo Prazo mostra "é até"; o campo Responsável mostra "contém". | Essencial | Obrigatório |
| RF106 | Com "está em" ou "não está em", o Valor deve aceitar mais de 1 opção do campo. | Exemplo: "Status está em Aberta e Em andamento". | Essencial | Obrigatório |
| RF107 | Em campo de data, o Valor deve ser "Hoje" com um número de dias de -365 a 365 e mostrar o texto "Hoje mais N dias" ou "Hoje menos N dias" com a data calculada (RN102). | Exemplo: 7 mostra "Hoje mais 7 dias: 14/12/2026"; -1 mostra "Hoje menos 1 dia: 06/12/2026". | Essencial | Obrigatório |
| RF108 | Com "está vazio" ou "não está vazio", a condição não deve pedir Valor. | Exemplo: "Último lembrete está vazio" fica sem o campo Valor. | Essencial | Obrigatório |
| RF116 | Se uma condição usa um campo que a Categoria de Referência não tem, o modal deve marcar a condição com erro, e o nó fica sem salvar. | Exemplo: campo apagado da categoria; ao abrir e salvar o nó, a condição fica marcada com erro. | Importante | Obrigatório |

## Valor vazio (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF113 | O campo "Se o valor de uma condição vier vazio" deve oferecer "Não buscar e seguir por Não encontrou", "Buscar sem essa condição" e "Parar o fluxo com erro" e mostrar embaixo a ajuda da opção escolhida (RN103). | Escolher "Parar o fluxo com erro" mostra "A execução para, e o log mostra a condição vazia.". | Essencial | Obrigatório |

## Saídas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF114 | O nó "Ler vários itens" deve ter as saídas "Encontrou", quando a busca traz 1 item ou mais, e "Não encontrou", quando a busca não traz item. | No canvas, o cartão do nó tem as 2 saídas, cada uma ligada a um caminho. | Essencial | Obrigatório |
| RF115 | O painel Variáveis de Saída deve listar também "Primeiro item", com o 1º item da lista. | Exemplo: "Primeiro item" é a 1ª pendência da lista que o nó devolve. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P102 | O Valor de um campo de data também aceita uma data fixa ou uma variável, além de "Hoje mais N dias"? | produto | O RF107. |
| P103 | Os nós Ler vários itens salvos antes desta parte começam com qual opção em "Se o valor de uma condição vier vazio"? "Buscar sem essa condição" mantém o comportamento de hoje. | produto | A migração dos nós salvos. |
