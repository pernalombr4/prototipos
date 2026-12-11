# 2. Lista de bases

**Objetivo:** a pessoa vê as bases do workspace numa lista no padrão das tabelas do produto, cria uma base nova,
renomeia, copia o link e exclui.

**Depende de:** 1. Módulo em Configurações › Sistema e item no menu.

**Onde vale:** a tela Bases de conhecimento, aberta pelo item do menu.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. Na barra de baixo, "Lista de bases";
o seletor de estado mostra Vazio, Primeiro acesso e Erro.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN101 | Cada base tem um nome de 1 a 200 caracteres, único no workspace, sem diferença entre maiúscula e minúscula. | "Políticas de RH" já existe: "políticas de rh" é recusado. | Obrigatório |

## A lista (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | A tela deve abrir com o título "Bases de conhecimento" e a descrição do protótipo numa linha, acima da barra. | O título e a descrição aparecem acima da barra, como no topo do Início. | Importante | Obrigatório |
| RF102 | A tabela deve listar as bases do workspace com as colunas Ações, Nome, Criada em e Atualizada em, nesta ordem. | O Escritório Modelo mostra 4 linhas, com Ações na 1ª coluna. | Essencial | Obrigatório |
| RF103 | A coluna Nome deve mostrar o nome da base e, embaixo, a descrição numa linha, cortada no fim. | "Respostas a ofícios judiciais" com "Modelos aprovados para responder ofícios de bloqueio, desbloqueio e ..." embaixo. | Importante | Obrigatório |
| RF104 | Cada coluna, menos Ações, deve ordenar e filtrar pelo cabeçalho, como as tabelas de itens. | Ordenar por Criada em põe a base mais antiga em cima; o filtro de Nome com "RH" deixa só Políticas de RH. | Importante | Obrigatório |
| RF105 | O filtro das colunas Criada em e Atualizada em deve usar o seletor de data do produto, com os atalhos e Dia único ou Intervalo. | Filtro de Atualizada em com "Últimos 7 dias" deixa só as bases alteradas na semana. | Importante | Desejável |
| RF106 | O rodapé deve mostrar o total de resultados e a paginação do produto, com 25 por página. | Com 4 bases, o rodapé mostra "4 resultados". | Importante | Obrigatório |

## Criar a base (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF107 | "Nova base", à direita da barra, deve abrir o modal "Nova base de conhecimento" com os campos Nome, obrigatório, e Descrição. | O modal abre com o Nome vazio e o exemplo "Ex.: Políticas de RH". | Essencial | Obrigatório |
| RF108 | "Criar base" deve criar a base com o nome e a descrição, fechar o modal e mostrar a base na lista. | "Contratos padrão" criada: o toast "Base Contratos padrão criada." aparece, e a lista ganha a linha. | Essencial | Obrigatório |
| RF109 | Se o Nome está vazio, "Criar base" deve mostrar "Escreva o nome da base." no campo e não criar. | Nome vazio: o aviso aparece embaixo do campo, e o modal continua aberto. | Essencial | Obrigatório |
| RF110 | Se o nome já existe no workspace (RN101), "Criar base" deve mostrar "Já existe uma base com esse nome." e não criar. | "políticas de rh" mostra o aviso. | Importante | Obrigatório |

## Ações da linha (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF111 | O menu ⋮ da coluna Ações deve ter, nesta ordem: Editar, Enviar para Lixeira e Copiar Link. | O menu de Políticas de RH mostra as 3 ações. | Essencial | Obrigatório |
| RF112 | "Editar" deve abrir o modal "Configurar <nome da base>" com Nome e Descrição. | Em Políticas de RH, o modal abre com o nome e a descrição atuais. | Essencial | Obrigatório |
| RF118 | O "Salvar" do modal deve gravar o nome e a descrição (RN101). | Descrição de Políticas de RH trocada e salva: a lista mostra a descrição nova, e o toast "Configuração salva." aparece. | Essencial | Obrigatório |
| RF113 | "Enviar para Lixeira" deve abrir a confirmação "Excluir a base <nome>?". | Em Políticas de RH, a confirmação abre com "Excluir base" e "Cancelar". | Essencial | Obrigatório |
| RF119 | "Excluir base" deve excluir a base e tirar a linha da lista. | Políticas de RH excluída: a linha some, e o toast de base excluída aparece. | Essencial | Obrigatório |
| RF114 | "Copiar Link" deve copiar o endereço da base e mostrar "Link copiado.". | O endereço colado abre a base. | Importante | Desejável |

## Estados da tela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF115 | Enquanto o workspace ainda não criou a 1ª base, a tela deve mostrar o primeiro acesso: o título, o texto do protótipo, os 3 passos para começar e "Nova base". | Workspace novo: a tela explica o que é a base e mostra os 3 passos. | Importante | Obrigatório |
| RF116 | Quando a última base do workspace é excluída, a tela deve mostrar "Nenhuma base de conhecimento ainda", o texto e "Nova base". | As 4 bases excluídas: a tela mostra o estado vazio, sem os passos. | Importante | Obrigatório |
| RF117 | Se a lista não carrega, a tela deve mostrar "Não foi possível carregar as bases.", o texto e "Tentar de novo". | Com a rota fora do ar, o aviso aparece; "Tentar de novo" carrega de novo. | Importante | Obrigatório |

## Não funcionais, restrições e transição (RNF, RS, RT)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RT101 | Até a entrega da tela da base (épico "Entradas, coleções e campos da base"), o clique na linha abre o "Editar" da base. Critério de fim: a tela da base entregue. | Clique em Políticas de RH abre "Configurar Políticas de RH". | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | A base excluída vai para uma lixeira, de onde se restaura em 30 dias, como dizem o texto da confirmação e o toast do protótipo? Hoje a exclusão da base marca a data de exclusão, e não há tela para restaurar. | produto e dev do back | Com lixeira, entra a restauração; sem ela, o texto da confirmação e do toast muda |
| P102 | Como a tela sabe que o workspace "nunca teve base", para mostrar o primeiro acesso no lugar do vazio? Suposição S101: conta também as bases excluídas. | dev do back | Sem a contagem das excluídas, o primeiro acesso aparece também depois de excluir todas |
