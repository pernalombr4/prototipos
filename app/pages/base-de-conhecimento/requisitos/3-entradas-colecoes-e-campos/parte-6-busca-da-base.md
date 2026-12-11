# 6. Busca da base

**Objetivo:** a pessoa acha uma entrada pelo título, pelos campos ou pelo texto enquanto digita, dentro de uma base
ou em todas as bases que vê, e abre a entrada direto do resultado.

**Depende de:** 4. A entrada.

**Onde vale:** o botão "Buscar entradas..." da barra, na tela da base e na lista de bases; o atalho `/`.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Base de ofícios", tecla `/`, e
"peru".

## A busca (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF171 | A barra deve ter o botão "Buscar entradas...", no lugar e na largura do campo de busca das tabelas do produto, com o atalho `/` escrito nele. | O botão fica à esquerda da barra, na largura do campo de busca da tabela de itens. | Importante | Obrigatório |
| RF172 | O clique no botão e a tecla `/` devem abrir a busca em paleta, no formato da busca da documentação do produto. | `/` na tela da base abre a paleta com o cursor no campo. | Essencial | Obrigatório |
| RF173 | Na tela da base, a paleta deve buscar nas entradas da base, com o texto "Buscar em <base>..." no campo. | Em Respostas a ofícios judiciais, o campo mostra "Buscar em Respostas a ofícios judiciais...". | Essencial | Obrigatório |
| RF174 | Na lista de bases, a paleta deve buscar nas entradas de cada base que a pessoa vê, com o texto "Buscar em todas as bases..." no campo. | Joana busca "senha": voltam entradas de Procedimentos do atendimento e nada de Políticas de RH. | Essencial | Obrigatório |
| RF175 | A cada letra digitada, a paleta deve mostrar as entradas que contêm o termo no título, num campo da base ou no conteúdo, aceitando diferença de acento e de maiúscula. | "colombia" acha as entradas com "Colômbia" no campo País. | Essencial | Obrigatório |
| RF176 | Na tela da base, os resultados devem vir agrupados por coleção; na lista de bases, agrupados por base. | Na base de ofícios, "embargo" mostra grupos Argentina, Chile, Colômbia, México e Peru. | Importante | Obrigatório |
| RF177 | Cada resultado deve mostrar o título e o trecho do conteúdo com o termo. | O resultado de "Embargo de conta (Peru)" mostra o trecho em que "embargo" aparece. | Importante | Desejável |
| RF178 | Escolher um resultado deve abrir a entrada na gaveta. | Enter no 1º resultado abre a entrada, e a paleta fecha. | Essencial | Obrigatório |
| RF179 | Se nada contém o termo, a paleta deve mostrar "Nenhuma entrada contém "<termo>"." | "xyz" mostra "Nenhuma entrada contém "xyz".". | Importante | Obrigatório |
| RF180 | A paleta deve devolver só as entradas que a pessoa vê (RN902). | Joana, só com Ver, não acha os rascunhos de Respostas a ofícios judiciais. | Essencial | Obrigatório |

## Não funcionais, restrições e transição (RNF, RS, RT)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RS171 | O atalho da busca da base é `/`, porque `Ctrl K` já é a busca do workspace no menu lateral. Imposta por: decisão de produto da rodada 2 do protótipo. | Com a tela da base aberta, `Ctrl K` abre a busca do workspace, e `/` abre a da base. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P171 | A busca lê também o texto dos anexos? Suposição S171: não; o texto dos anexos entra só na busca por significado do BENI. | produto | Com os anexos, a busca precisa do texto lido de cada arquivo |
| P172 | Quantos resultados a paleta mostra por grupo? | produto | Sem limite, uma base de 76 entradas pode listar todas para um termo comum |
