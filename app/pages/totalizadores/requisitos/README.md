# Requisitos: totalizadores

2 épicos, separados pelo esforço (skill `requisitos`, "Épico pelo esforço"). Cada épico sobe sozinho e vira 1 card
`user_story`, com as partes como tarefas. Os IDs não se repetem entre os épicos, porque os prints de todos moram na
mesma pasta. Protótipo: https://pernalombr4.github.io/prototipos/totalizadores/, aprovado em 2026-12-10.

| Ordem | Épico | O que entrega | Lado | Depende de |
|---|---|---|---|---|
| 1 | [Paginação da tabela de itens e contagens no quadro de Tarefas Rápidas](1-paginacao-e-contagens-no-quadro-de-tarefas/epico.md) | A paginação encostada na tabela de itens e Preenchidos e Vazios dos outros campos no pé do quadro de Tarefas Rápidas | Com o que já existe: a tabela de hoje e a contagem de tarefas com o filtro de campo vazio | A parte 2 entra depois do totalizador do épico 1 de Pontos |
| 2 | [Totalizadores nas tabelas e no kanban de itens](2-totais-nas-tabelas-e-no-kanban-de-itens/epico.md) | A linha de totais na tabela de itens e na de Tarefas Rápidas e os cálculos no pé da coluna do kanban de itens | Novo: a agregação de itens, Mínimo e Máximo na análise de tarefas, a chave `totais` na visualização, o rodapé do `EnTable` e o pé da coluna do `EnKanbanBoard` | |

## As partes de cada épico

| Épico | Partes |
|---|---|
| 1. Paginação e contagens no quadro de Tarefas Rápidas | [1. Paginação encostada na tabela de itens](1-paginacao-e-contagens-no-quadro-de-tarefas/parte-1-paginacao-encostada-na-tabela-de-itens.md) · [2. Outros campos no pé do quadro de Tarefas Rápidas](1-paginacao-e-contagens-no-quadro-de-tarefas/parte-2-outros-campos-no-pe-do-quadro-de-tarefas.md) |
| 2. Totalizadores nas tabelas e no kanban de itens | [1. Linha de totais na tabela de itens](2-totais-nas-tabelas-e-no-kanban-de-itens/parte-1-linha-de-totais-na-tabela-de-itens.md) · [2. Cálculos no pé da coluna do kanban de itens](2-totais-nas-tabelas-e-no-kanban-de-itens/parte-2-calculos-no-pe-da-coluna-do-kanban-de-itens.md) · [3. Linha de totais na tabela de Tarefas Rápidas](2-totais-nas-tabelas-e-no-kanban-de-itens/parte-3-linha-de-totais-na-tabela-de-tarefas.md) |

## Fronteira com o épico de Pontos

O pé do quadro de Tarefas Rápidas com os cálculos sobre Pontos, a configuração por coluna com "Aplicar a todas as
colunas" e a engrenagem "Mais opções" do quadro são do épico 1 de Pontos (`regras-de-tarefas/requisitos/1-pontos-visiveis-e-totalizador/`,
parte 2). Os totalizadores não repetem esse pedaço: acrescentam os outros campos da tarefa nesse pé (épico 1, parte 2)
e cobrem a tabela de itens, a de tarefas e o kanban de itens (épico 2). As 2 medidas novas da análise de tarefas
(Mínimo e Máximo de Pontos) estão no épico 2, parte 3, e servem também ao pé do quadro de Pontos.

Os prints de requisito saem de `prints.json`, nesta pasta, e ficam em `evidencias/requisitos/`.
