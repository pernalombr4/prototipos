# 2. Corrigir lançamentos na grade

**Objetivo:** a pessoa reduz ou corrige o tempo da grade pelo lançamento certo: troca a data, move para outra tarefa,
tira da tarefa ou exclui, 1 lançamento ou a linha inteira.

**Depende de:** 1. Grade da semana.

**Onde vale:** os lançamentos abertos na linha da grade e o menu ⋮ de cada linha, na aba "Meu timesheet".

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet, Fase "Fase 2", menu Tarefas › Timesheet: a seta de uma
linha abre os lançamentos, cada um com o ⋮.

## Valor menor na célula (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF222 | Se a pessoa digita um valor menor que o total da célula, o sistema deve manter os lançamentos como estão, abrir os lançamentos da linha e mostrar o aviso "Para reduzir o tempo do dia, edite ou exclua os lançamentos abaixo." | Digitar "1h" na célula de 1h 35m: a célula volta a 1h 35m, e a linha abre os lançamentos. | Essencial | Obrigatório |

## Menu do lançamento (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF225 | Cada lançamento aberto na linha deve ter o menu ⋮ com "Alterar data", "Mover para outra tarefa", "Remover da tarefa" e "Excluir lançamento". | O ⋮ do lançamento de segunda mostra as 4 ações. | Essencial | Obrigatório |
| RF226 | "Alterar data" deve listar os outros dias da semana do lançamento e, no dia escolhido, manter o horário; a grade mostra o toast "Lançamento atualizado." | Lançamento de segunda, 09:00 - 10:35, levado para quarta fica na quarta, 09:00 - 10:35. | Importante | Obrigatório |
| RF227 | "Mover para outra tarefa" deve listar as tarefas em que a pessoa é criadora, Responsável ou colaboradora (para o owner, cada tarefa do workspace) e mostrar o toast "Lançamento movido para "<tarefa>"." | O lançamento sai da linha de A e entra na linha de B, no mesmo dia. | Importante | Obrigatório |
| RF228 | "Remover da tarefa" deve levar o lançamento para a linha "Sem tarefa"; no lançamento sem tarefa, a ação fica desabilitada. | O lançamento sai da linha da tarefa e entra em "Sem tarefa". | Importante | Obrigatório |
| RF229 | "Alterar data", "Mover para outra tarefa" e "Remover da tarefa" devem marcar o lançamento com a origem "Editado depois de gravado" do épico "MVP". | Depois de mover, o ícone de origem do lançamento mostra a dica "Editado depois de gravado". | Importante | Obrigatório |
| RF230 | "Excluir lançamento" deve apagar o lançamento e mostrar o toast "Lançamento de 1h 35m excluído." com "Desfazer". | "Desfazer" devolve o lançamento à célula. | Essencial | Obrigatório |

## Menu da linha (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF231 | Cada linha deve ter o menu ⋮ com "Abrir tarefa" e "Excluir os lançamentos da linha"; a linha "Sem tarefa" fica sem "Abrir tarefa". | O ⋮ da linha de uma tarefa mostra as 2 ações; o da linha "Sem tarefa", só a de excluir. | Importante | Obrigatório |
| RF232 | "Excluir os lançamentos da linha" deve apagar os lançamentos da linha na semana, tirar a linha da grade e mostrar o toast "3 lançamentos excluídos." com "Desfazer". | "Desfazer" devolve a linha com os 3 lançamentos. | Importante | Obrigatório |
| RF233 | Na linha sem lançamento, "Excluir os lançamentos da linha" deve ficar desabilitado. | A linha que só tem o timer rodando mostra a ação em cinza. | Desejável | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P203 | "Excluir os lançamentos da linha" apaga sem confirmar, só com "Desfazer", como no protótipo? O dicionário de textos tem "Excluir 3 lançamentos desta tarefa nesta semana?", sem uso. | produto | Confirmando, RF232 ganha o modal |
| P204 | "Alterar data" lista só os dias da semana do lançamento. A data de outra semana se troca pelo "Editar" da visualização Lançamentos? | produto | Aceitando outra semana, RF226 abre um campo de data |
