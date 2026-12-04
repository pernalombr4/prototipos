# 3. Timesheet pelo item

**Objetivo:** na página Timesheet, a pessoa agrupa o tempo pelo item e filtra pela categoria, pelos campos dela e pelo
item, e entende de que contrato é cada "Elaborar contrato".

**Depende de:** 1. O item no lançamento; épico "Meu timesheet" (a página, a grade, a lista de lançamentos e os filtros).

**Onde vale:** Tarefas › Timesheet: a grade e a lista de lançamentos de Meu timesheet e da pessoa aberta no Timesheet da
equipe, e a tabela do Timesheet da equipe.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Fase "Fase 4"; Tarefas › Timesheet; "Agrupar por"
Item e o filtro Categoria.

## Agrupar pelo item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF940 | A grade deve ter o seletor "Agrupar por", com "Tarefa" (a grade de hoje) e "Item". | O seletor abre em "Tarefa"; a grade fica como antes. | Essencial | Obrigatório |
| RF941 | Com "Item", a grade deve mostrar 1 linha de grupo por item, com a categoria, a referência e o nome do item e o total do item em cada dia e no período, e as tarefas do item abaixo dela. | "Contratos · CT-2291 Contrato Alfa Embalagens" mostra 3h na segunda e 12h 40m no total; abaixo, "Elaborar contrato" e "Revisar minuta". | Essencial | Obrigatório |
| RF942 | Com "Item", o tempo sem item deve ficar no grupo "Sem item", no fim da grade. | "Preparar pauta da reunião", sem item, aparece em "Sem item". | Essencial | Obrigatório |
| RF943 | A linha de grupo deve recolher e abrir as tarefas do item. | Bruna recolhe CT-2291; a linha de grupo continua com os totais. | Importante | Desejável |
| RF944 | O nome do item na linha de grupo deve abrir o item. | Clicar em "CT-2291 Contrato Alfa Embalagens" abre a tela do item. | Importante | Desejável |
| RF945 | A lista de lançamentos deve ter o seletor "Agrupar por", com "Dia" (a lista de hoje) e "Item". | Com "Item", os lançamentos de CT-2291 ficam juntos, com o total do item no cabeçalho do grupo. | Importante | Obrigatório |

## Filtrar pelo item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF946 | A barra da grade e da lista deve ter o filtro "Categoria", com 1 ou mais categorias do workspace e a opção "Sem item". | "Contratos" deixa na grade só as tarefas ligadas a contratos. | Essencial | Obrigatório |
| RF947 | Com 1 categoria só no filtro "Categoria", a barra deve oferecer o filtro por cada campo de opção, de pessoa e de relacionamento dessa categoria, com o valor atual do campo no item. | Com "Contratos", "Tipo de contrato" em "Prestação de serviço" deixa só o tempo dos contratos desse tipo. | Essencial | Obrigatório |
| RF948 | A barra deve ter o filtro "Item", com busca por nome ou referência, entre os itens das categorias escolhidas. | Bruna busca "2291" e escolhe CT-2291; a grade mostra só as tarefas de CT-2291. | Importante | Obrigatório |
| RF949 | O total do período, os totais de cada dia e a barra contra a jornada devem somar só o tempo que os filtros deixam na tela. | Com o filtro em CT-2291, o total da semana é 12h 40m, e não as 31h da semana inteira. | Essencial | Obrigatório |
| RF950 | O Timesheet da equipe deve ter os filtros de categoria, de campo e de item da RF946 à RF948. | A barra do Timesheet da equipe mostra Categoria e Item. | Importante | Obrigatório |
| RF952 | Com filtro, a linha de cada pessoa no Timesheet da equipe deve somar só o tempo filtrado. | Com "Contratos", a linha de Caio mostra só as horas dele em contratos. | Importante | Obrigatório |

## Exportar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF951 | O arquivo exportado da página Timesheet deve trazer a categoria e o item (referência e nome) de cada lançamento, e respeitar os filtros da tela. | A linha de "Elaborar contrato" traz "Contratos" e "CT-2291 Contrato Alfa Embalagens". | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | Os filtros de campo da categoria usam o valor atual do campo no item. | Produtos | Com o valor do dia do lançamento, cada lançamento guarda uma cópia dos campos do item |
| P1 | "Agrupar por" oferece também um campo da categoria, como "Cliente", com 1 categoria no filtro? | Produtos | Com "sim", a grade ganha um 3º nível de grupo, e o grupo "Sem valor" para o item sem o campo |
