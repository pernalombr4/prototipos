# 3. Perguntar ao BENI

**Objetivo:** quem está numa base, ou na lista de bases, pergunta ao BENI sem sair da tela e vê a resposta com as
entradas de onde ela veio.

**Depende de:** 2. Buscar e ler.

**Onde vale:** o topo da tela da base; o menu ⋮ da base na lista de bases; a 1ª linha da busca aberta pelo `/`; o
painel "Perguntar ao BENI".

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Base de ofícios", avatar do BENI no
topo; na lista de bases, `/`, "reembolso" e a 1ª linha.

## Por onde se abre (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | O topo da tela da base deve ter o avatar do BENI, com a dica "Perguntar ao BENI", que abre o painel na base aberta. | Clique no avatar em Respostas a ofícios judiciais abre o painel com "Em Respostas a ofícios judiciais". | Essencial | Obrigatório |
| RF202 | O menu ⋮ da base, na lista de bases, deve ter "Perguntar ao BENI", depois de Editar, que abre o painel naquela base. | O menu de Políticas de RH abre o painel em Políticas de RH. | Importante | Obrigatório |
| RF203 | Com texto digitado, a 1ª linha da busca aberta pelo `/` deve ser "Perguntar ao BENI: <termo>", com a ajuda do protótipo. | "reembolso" mostra "Perguntar ao BENI: reembolso" em 1º. | Importante | Obrigatório |
| RF204 | Escolher essa linha deve fechar a busca e abrir o painel já com o termo enviado: na base aberta, na base; na lista de bases, em cada base que a pessoa vê. | Na lista de bases, o painel abre com "Em todas as bases que você vê" e a resposta para "reembolso". | Importante | Obrigatório |
| RF205 | Quando a busca não acha entrada, a mensagem de nada encontrado deve ter o botão "Perguntar ao BENI", com o termo. | "xyz" sem resultado mostra o botão, que abre o painel com "xyz". | Importante | Desejável |

## O painel (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF206 | O painel deve abrir encostado à direita, empurrando o conteúdo da tela, com as peças do chat do BENI do SDK: o cabeçalho do painel, o cabeçalho do BENI, as mensagens e o campo da pergunta. | Com o painel aberto, a tabela da base encolhe e continua visível. | Essencial | Obrigatório |
| RF207 | O cabeçalho do BENI deve dizer onde o BENI busca: "Em <base>" ou "Em todas as bases que você vê" (RN902). | Aberto pela lista, o cabeçalho diz "Em todas as bases que você vê". | Essencial | Obrigatório |
| RF208 | Sem mensagem, o painel deve mostrar a saudação do protótipo e, abaixo de "Experimente", até 3 perguntas de exemplo da base. | A base de ofícios mostra "bloqueio sem saldo no Chile" como exemplo. | Importante | Desejável |
| RF209 | O clique num exemplo deve enviar a pergunta. | Clique em "liberar conta no México" mostra a pergunta e a resposta. | Importante | Desejável |
| RF210 | Enquanto o BENI responde, o painel deve mostrar "Procurando nas entradas" e o BENI trabalhando. | A animação do BENI troca para trabalhando até a resposta. | Importante | Obrigatório |
| RF211 | A resposta deve listar, em "Fontes", até 3 entradas usadas, cada uma com o título, a base, a coleção e a relevância. | A resposta mostra 3 fontes, a mais próxima em 1º. | Essencial | Obrigatório |
| RF212 | Cada fonte deve ter "Ler entrada inteira", que abre a entrada na gaveta. | "Ler entrada inteira" abre "Embargo de conta (Peru)" ao lado do painel. | Essencial | Obrigatório |
| RF213 | Sem entrada acima de 60% de relevância, o BENI deve responder "Nada com esse sentido acima de 60% de relevância. O BENI responderia que não encontrou." | "receita de bolo" na base de ofícios recebe essa resposta. | Importante | Obrigatório |
| RF214 | O painel deve ter o histórico de conversas do SDK, aberto pelo botão do cabeçalho, com a conversa atual e as recentes. | O botão abre a lista "Conversas recentes". | Desejável | Opcional |
| RF215 | Trocar de base com o painel aberto deve começar uma conversa nova, na base nova. | Da base de ofícios para Políticas de RH: o painel volta à saudação de Políticas de RH. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P201 | As perguntas de exemplo vêm de onde: escritas pelo dono na base, ou geradas pela IA a partir das entradas? | produto | Escritas pelo dono, o "Configurar" ganha o campo dos exemplos |
| P202 | A conversa do painel é a mesma conversa do BENI do resto do produto, com o mesmo histórico? | dev do front | Sendo a mesma, o histórico mistura conversas sobre a base com as outras |
