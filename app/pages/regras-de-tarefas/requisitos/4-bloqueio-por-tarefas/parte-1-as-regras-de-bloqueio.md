# 1. As regras de bloqueio

**Objetivo:** quem tem a permissão de configurar tarefas cria, edita, duplica, ativa, desativa e exclui as regras de bloqueio, num
painel aberto pela barra das Tarefas Rápidas.

**Onde vale:** Tarefas › Rápidas › botão "Regras" › painel "Regras das Tarefas Rápidas" › aba "Bloqueio por tarefas".

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas, Épico › Bloqueio por tarefas, "Ir para" ›
"Abrir as Regras das Tarefas Rápidas" e "Editar a regra Em produção".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN301 | Uma regra só pode ser salva com Nome, categoria, ao menos 1 valor em cada condição e ao menos 1 status ou ação que libera. | A regra sem nenhum status ou ação marcados não salva. | Obrigatório |
| RN302 | A cópia de uma regra nasce desativada, com o nome "<nome> (cópia)". | Duplicar "Em produção exige as tarefas concluídas" cria "Em produção exige as tarefas concluídas (cópia)", desativada. | Obrigatório |
| RN303 | Só quem tem a permissão de configurar tarefas pode criar, editar, duplicar, ativar, desativar e excluir as regras de bloqueio. | Um membro sem a permissão de configurar tarefas não cria regra de bloqueio. | Obrigatório |

## O painel (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | A barra das Tarefas Rápidas deve ter o botão "Regras", que abre o painel "Regras das Tarefas Rápidas" à direita. | Exemplo: clicar em "Regras" abre o painel por cima do quadro. | Essencial | Obrigatório |
| RF302 | O painel deve ter a aba "Bloqueio por tarefas". | Exemplo: só com este épico entregue, o painel abre em "Bloqueio por tarefas". | Essencial | Obrigatório |
| RF318 | Com a aba "Pontuação" do épico de pontos no mesmo painel, a aba "Pontuação" deve vir primeiro e abrir por padrão. | Exemplo: com os 2 épicos entregues, o painel abre em "Pontuação" e "Bloqueio por tarefas" é a 2ª aba. | Importante | Obrigatório |
| RF303 | Ao lado do nome da aba, o "?" deve abrir no hover um popover com o texto da aba: o que a regra faz e 3 pontos numerados. | Exemplo: passar o mouse no "?" de "Bloqueio por tarefas" mostra "Valores de campo que o item só recebe com as Tarefas Rápidas dele liberadas." e os 3 pontos. | Importante | Desejável |

## A lista de regras (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF304 | A aba deve listar as regras do workspace numa tabela com as colunas Ações, Nome, Ativa, Categoria, "Quando o item recebe" e "Liberam o item", nessa ordem. | Exemplo: a regra dos bugs mostra Demandas, os 2 grupos com "OU" entre eles e as marcas Bloqueada, Concluída, Arquivada e Na lixeira. | Essencial | Obrigatório |
| RF305 | A coluna Ações deve ter o menu ⋮ com Editar, Duplicar, Ativar ou Desativar e Excluir. | Exemplo: na regra ativa, o menu mostra "Desativar"; na desativada, "Ativar". | Essencial | Obrigatório |
| RF306 | Duplicar deve criar a cópia da regra conforme RN302. | Exemplo: a cópia aparece na lista com Ativa "Não". | Importante | Desejável |
| RF307 | Excluir deve tirar a regra da lista e deixar de cobrar as gravações. | Exemplo: depois de excluir a regra Em produção, a DEM-4109 vai para Em produção com tarefa aberta. | Essencial | Obrigatório |
| RF308 | Sem regra no workspace, a aba deve mostrar "Nenhuma regra de bloqueio encontrada." e o botão "Criar regra". | Exemplo: workspace novo abre a aba com a mensagem e o botão. | Importante | Obrigatório |

## A regra (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF309 | "Criar regra", "Editar" e o clique no nome da regra devem abrir a regra no mesmo painel, na aba "Definição", com a seta que volta à lista. | Exemplo: clicar em "Em produção exige as tarefas concluídas" abre a regra; a seta volta à lista. | Essencial | Obrigatório |
| RF310 | A regra deve ter Nome, com até 50 caracteres, Descrição, com até 100 caracteres, e a chave Ativa. | Exemplo: o Nome não aceita o 51º caractere. | Essencial | Obrigatório |
| RF311 | "Categoria do item" deve oferecer as categorias do workspace, com 1 escolha. | Exemplo: a lista mostra Demandas e Chamados. | Essencial | Obrigatório |
| RF312 | Quando a categoria muda, as condições devem ficar vazias. | Exemplo: a regra com condição no Status de Demandas, trocada para Chamados, fica com o grupo 1 sem campo. | Essencial | Obrigatório |
| RF313 | "Quando o item recebe" deve ter grupos de condições; cada condição tem 1 campo de opções da categoria escolhida, o operador "é um de" e 1 ou mais valores do campo. | Exemplo: na regra de Chamados, o campo oferece só os campos de opções de Chamados (Status e Severidade). | Essencial | Obrigatório |
| RF314 | "Condição (e)" deve somar uma condição ao grupo, e "Grupo (ou)", um grupo à regra. | Exemplo: a regra dos bugs tem o grupo 1 com 2 condições e o grupo 2 com 2 condições. | Essencial | Obrigatório |
| RF319 | Cada condição deve ter o botão de remover; com 2 ou mais grupos, cada grupo também. | Exemplo: a regra com 1 grupo não mostra o botão de remover grupo. | Importante | Obrigatório |
| RF315 | "Tarefas Rápidas que liberam o item" deve oferecer os status Em andamento, Bloqueada e Concluída e as ações Arquivada e Na lixeira, com Concluída, Arquivada e Na lixeira marcadas na regra nova. | Exemplo: "Criar regra" abre com as 3 marcadas; Pendente não aparece. | Essencial | Obrigatório |
| RF316 | O botão Salvar só deve ficar habilitado com a regra completa (RN301). | Exemplo: a regra nova sem Nome tem Salvar desabilitado. | Essencial | Obrigatório |
| RF320 | Com Salvar desabilitado, o tooltip do botão deve dizer "Preencha o Nome, 1 valor em cada condição e 1 status ou ação que libera." | Exemplo: passar o mouse no Salvar da regra sem Nome mostra o texto. | Importante | Obrigatório |
| RF317 | A regra deve avisar quantos itens da categoria já atendem à regra com Tarefa Rápida que a regra não libera, e que a regra cobra só a próxima gravação que mexer nos campos dela. | Exemplo: a regra Em produção mostra "1 item já atende a esta regra com Tarefa Rápida aberta. A regra não muda esse item; ela cobra a próxima gravação que mexer nos campos da regra." | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P301 | Nome da permissão de configurar tarefas e o que vê quem não a tem no painel e na lista de regras. | a atualização do protótipo, com a regra de permissão do épico de pontos | Um requisito de quem não tem a permissão. |
| P302 | Excluir pede confirmação? O protótipo exclui direto, com o toast "Regra excluída: <nome>". | produto | O RF307. |
| P303 | 2 regras podem ter o mesmo nome? | produto | Uma validação nova no Salvar. |
| P304 | Quais tipos de campo contam como campo de opções na condição (lista simples, múltipla escolha, botões de opção)? | produto e time técnico | O RF313. |
