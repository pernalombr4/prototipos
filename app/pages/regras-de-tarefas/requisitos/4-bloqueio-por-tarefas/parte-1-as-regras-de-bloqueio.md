# 1. As regras de bloqueio

**Objetivo:** quem tem a permissão "Configurar" das Tarefas Rápidas cria, edita, duplica, ativa, desativa e exclui as regras de bloqueio, num
painel aberto pela barra das Tarefas Rápidas.

**Onde vale:** Tarefas › Rápidas › botão "Regras" › painel "Regras das Tarefas Rápidas" › aba "Bloqueio por tarefas";
tela de permissões do papel.

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas, Épico › Bloqueio por tarefas, "Ir para" ›
"Abrir as Regras das Tarefas Rápidas" e "Editar a regra Em produção".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN301 | Uma regra só pode cobrar gravação quando tem Nome, categoria, ao menos 1 valor em cada condição e ao menos 1 status ou ação que libera. | A regra ativa sem nenhum status ou ação marcados fica salva e não cobra nenhuma gravação. | Obrigatório |
| RN302 | A cópia de uma regra nasce desativada, com o nome "<nome> (cópia)". | Duplicar "Em produção exige as tarefas concluídas" cria "Em produção exige as tarefas concluídas (cópia)", desativada. | Obrigatório |
| RN303 | Só quem tem a permissão "Configurar" das Tarefas Rápidas pode criar, editar, duplicar, ativar, desativar e excluir as regras de bloqueio. | Um membro sem a permissão "Configurar" vê as regras e não cria regra de bloqueio. | Obrigatório |
| RN304 | O Proprietário do workspace tem a permissão "Configurar" das Tarefas Rápidas com cada papel, e o papel Visualizador não pode recebê-la. | O Proprietário com o papel Membro edita as regras de bloqueio. | Obrigatório |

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
| RF312 | Quando a categoria muda, a regra deve voltar a 1 grupo com 1 condição sem valor. | Exemplo: a regra dos bugs, com 2 grupos, trocada para Chamados, fica só com o grupo 1 e a condição sem valor. | Essencial | Obrigatório |
| RF313 | "Quando o item recebe" deve ter grupos de condições; cada condição tem 1 campo de opções da categoria escolhida, o operador "é um de" e 1 ou mais valores do campo. | Exemplo: na regra de Chamados, o campo oferece só os campos de opções de Chamados (Status e Severidade). | Essencial | Obrigatório |
| RF314 | "Condição (e)" deve somar uma condição ao grupo, e "Grupo (ou)", um grupo à regra. | Exemplo: a regra dos bugs tem o grupo 1 com 2 condições e o grupo 2 com 2 condições. | Essencial | Obrigatório |
| RF319 | Cada condição deve ter o botão de remover; com 2 ou mais grupos, cada grupo também. | Exemplo: a regra com 1 grupo não mostra o botão de remover grupo. | Importante | Obrigatório |
| RF315 | "Tarefas Rápidas que liberam o item" deve oferecer os status Em andamento, Bloqueada e Concluída e as ações Arquivada e Na lixeira, com Concluída, Arquivada e Na lixeira marcadas na regra nova. | Exemplo: "Criar regra" abre com as 3 marcadas; Pendente não aparece. | Essencial | Obrigatório |
| RF316 | Cada alteração da regra deve se salvar sozinha, sem botão de salvar e sem confirmação. | Exemplo: marcar um valor, voltar à lista e reabrir a regra: o valor novo. | Essencial | Obrigatório |
| RF325 | A alteração digitada deve se salvar depois que a pessoa para de digitar, e não a cada tecla. | Exemplo: digitar o Nome "Bugs": 1 gravação, com "Bugs". | Importante | Desejável |
| RF326 | Voltar à lista ou fechar o painel antes da gravação deve gravar a alteração na hora. | Exemplo: desligar Ativa e voltar à lista logo em seguida: a regra aparece com Ativa "Não". | Essencial | Obrigatório |
| RF320 | O pé da regra deve mostrar "Cada alteração se salva sozinha."; enquanto grava, "Salvando..."; depois da gravação, "Alterações salvas", no lugar do toast "Regra salva". | Exemplo: digitar o Nome: "Salvando..." e, em seguida, "Alterações salvas". | Importante | Obrigatório |
| RF327 | A regra incompleta (RN301) também deve se salvar e mostrar o aviso "Regra incompleta. Ela fica salva e não cobra nenhuma gravação.", com o que falta: o Nome, 1 valor em cada condição ou 1 status ou ação que libera. | Exemplo: a regra nova com Nome e sem valor mostra "Para a regra valer, preencha 1 valor em cada condição." | Essencial | Obrigatório |
| RF328 | Na lista, a coluna Ativa da regra incompleta deve mostrar "Incompleta", no lugar de "Sim" ou "Não". | Exemplo: a regra sem Nome aparece como "(Sem nome)", com Ativa "Incompleta". | Importante | Obrigatório |
| RF317 | A regra deve avisar quantos itens da categoria já atendem à regra com Tarefa Rápida que a regra não libera, e que a regra cobra só a próxima gravação que mexer nos campos dela. | Exemplo: a regra Em produção mostra "1 item já atende a esta regra com Tarefa Rápida aberta. A regra não muda esse item; ela cobra a próxima gravação que mexer nos campos da regra." | Importante | Desejável |

## A permissão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF321 | Na tela de permissões do papel, Tarefas Rápidas deve ter a ação "Configurar", ao lado de Criar, Ver, Editar e Excluir. O épico de pontuação por regras de peso também cria a ação "Configurar": a entrega que chegar primeiro a cria. | Exemplo: abrir um papel mostra Tarefas Rápidas com as 5 ações. | Essencial | Obrigatório |
| RF322 | Para quem não tem a permissão "Configurar" (RN303), a aba "Bloqueio por tarefas" deve mostrar o aviso "Somente quem tem a permissão Configurar das Tarefas Rápidas altera as regras.", sem o botão "Criar regra". | Exemplo: no papel Membro, a aba mostra o aviso com cadeado e a lista das 3 regras. | Essencial | Obrigatório |
| RF323 | Para quem não tem a permissão "Configurar", o menu ⋮ de cada regra deve ter só "Ver", que abre a regra. | Exemplo: no papel Membro, o menu da regra Em produção mostra só "Ver". | Essencial | Obrigatório |
| RF324 | Para quem não tem a permissão "Configurar", a regra deve abrir com o aviso "Somente quem tem a permissão Configurar das Tarefas Rápidas altera as regras." e os campos desabilitados, sem "Condição (e)", "Grupo (ou)" e o pé do salvamento. | Exemplo: no papel Membro, a chave Ativa da regra Em produção não muda com o clique. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI301 | A gravação, a ativação, a desativação e a exclusão das regras de bloqueio | Deve conferir a permissão "Configurar" das Tarefas Rápidas (RN303) e recusar a chamada de quem não a tem. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P302 | Excluir pede confirmação? O protótipo exclui direto, com o toast "Regra excluída: <nome>". | produto | O RF307. |
| P303 | 2 regras podem ter o mesmo nome? | produto | Uma validação nova na gravação. |
| P304 | Quais tipos de campo contam como campo de opções na condição (lista simples, múltipla escolha, botões de opção)? | produto e time técnico | O RF313. |
