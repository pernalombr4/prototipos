# 21. A lista do recorte em tabela

**Objetivo:** o gestor busca, ordena e pagina as tarefas por trás de um número e leva o recorte para Agendadas ou Rápidas.

**Onde vale:** a lista lateral que cada número, coluna e barra de Tarefas › Painel abre.

**Já existe:** o clique em cada número, coluna e barra abre a lista lateral do recorte, com até 100 tarefas e as colunas fixas Tarefa, Status, Prioridade, Responsável, Origem e Prazo, e o clique na linha abre a tarefa. A troca da lista por uma tabela com busca, ordenação e paginação está em andamento.

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN051 | A lista de um recorte traz as mesmas tarefas que formam o número, a coluna ou a barra clicada, com os filtros do painel. | O número Vencidas com 113 abre a lista com 113 tarefas. | Obrigatório |
| RN052 | A ordem inicial da lista segue o tipo de tarefa do recorte: a aberta vai pelo prazo, do mais antigo ao mais distante, com a sem prazo no fim; a concluída vai da conclusão mais recente à mais antiga. | A lista de Vencidas começa pela tarefa que venceu há mais tempo. | Obrigatório |

## A tabela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF052 | Se o recorte não tem tarefa, a lista deve mostrar "Nenhuma tarefa neste recorte." no lugar da tabela. | Exemplo: o número A vencer em 0 abre a lista com a mensagem. | Importante | Obrigatório |
| RF061 | A tabela deve ter as colunas Tarefa, Status, Prazo, Responsável, Fluxo e etapa e Concluída em. | O Status é o do painel (RN903). | Essencial | Obrigatório |
| RF062 | A coluna Prazo deve mostrar a data do prazo e quanto falta ou quanto passou. | Exemplo: "vence em 2 d", "venceu há 5 h" ou "Sem prazo" (RN906). | Essencial | Obrigatório |
| RF063 | A tabela deve abrir na ordem do recorte (RN052). | Exemplo: a lista de Concluídas no prazo começa pela concluída mais recente. | Essencial | Obrigatório |
| RF064 | O clique no título das colunas Tarefa, Prazo e Concluída em deve ordenar a tabela por aquela coluna, em ordem crescente e depois decrescente. | Exemplo: o 1º clique em Prazo põe o prazo mais antigo no topo, e o 2º, o mais distante. | Importante | Obrigatório |
| RF065 | O campo "Buscar tarefa" deve filtrar a tabela pelo nome da tarefa, pelo ID e pelo nome do fluxo. | Exemplo: "contrato" deixa só as tarefas com "contrato" no nome ou no fluxo, e o rodapé conta só essas. | Importante | Obrigatório |
| RF066 | O rodapé deve mostrar "Mostrando <de> a <até> de <total>", a escolha de 10, 20 ou 50 por página e a paginação com a primeira e a última página. | Exemplo: 113 tarefas, 20 por página: "Mostrando 1 a 20 de 113" e 6 páginas. | Essencial | Obrigatório |
| RF067 | A tabela deve abrir com 20 tarefas por página. | O rodapé mostra "20 por página". | Importante | Obrigatório |
| RF071 | A tabela deve ter a coluna Item, depois de Tarefa, com o título e a categoria do item da tarefa e o botão "Abrir o item", que abre o item na tela dedicada do item. | Exemplo: a tarefa da etapa Análise mostra "Impressora parada no TI" e "Chamados de TI"; a tarefa criada fora de um item mostra "Sem item". | Importante | Obrigatório |
| RF072 | O campo de busca da tabela deve filtrar também pelo título e pela referência do item da tarefa. | Exemplo: "toner" deixa só as tarefas dos itens com "toner" no título. | Importante | Obrigatório |

## Abrir na tela de origem (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF069 | Enquanto a lista tem tarefa de Agendadas, a lista deve mostrar "Abrir em Agendadas", que abre Tarefas › Agendadas filtrada pelo recorte. | Exemplo: a lista de Vencidas com 40 tarefas de Agendadas abre Agendadas com as 40. | Importante | Obrigatório |
| RF070 | Enquanto a lista tem tarefa de Rápidas, a lista deve mostrar "Abrir em Rápidas", que abre Tarefas › Rápidas filtrada pelo recorte. | Exemplo: a lista só com tarefas de Agendadas não mostra "Abrir em Rápidas". | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI051 | `GET /ws/tasks` | Deve aceitar o filtro `is_overdue`, que hoje devolve 400, para "Abrir em Rápidas" levar o recorte das vencidas. | Desejável |
