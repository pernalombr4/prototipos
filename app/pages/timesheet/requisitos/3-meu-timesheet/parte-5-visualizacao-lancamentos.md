# 5. Visualização Lançamentos

**Objetivo:** a pessoa troca a grade pela lista dos próprios lançamentos do período, agrupada por dia, e edita, exclui
ou adiciona lançamentos por ali.

**Depende de:** 1. Grade da semana.

**Onde vale:** a aba "Meu timesheet", com o filtro "Grade" ou "Lançamentos" na faixa abaixo das abas.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet, Fase "Fase 2", menu Tarefas › Timesheet, filtro
"Grade" › "Lançamentos".

## Troca de visualização (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF275 | A faixa deve ter o filtro de visualização, com as opções "Grade" e "Lançamentos"; a página abre em "Grade". | O filtro mostra "Grade"; a escolha de "Lançamentos" troca a grade pela lista. | Essencial | Obrigatório |
| RF276 | "Lançamentos" deve mostrar os lançamentos da pessoa no período da faixa (RN341). | Na semana de 30/11 a 06/12, a lista mostra os 9 lançamentos de Bruna da semana. | Essencial | Obrigatório |

## Lista por dia (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF277 | A lista deve ter 1 grupo por dia com lançamento, mais o dia de hoje quando hoje cai no período, do dia mais antigo ao mais novo; no dia, os lançamentos vão pelo horário de início (RN342). | Segunda, 30/11, abre a lista, com "09:00", "14:00" e "16:30" nessa ordem. | Essencial | Obrigatório |
| RF278 | O cabeçalho do dia deve mostrar o dia ("qua., 2 de dez."), o selo "Hoje" no dia de hoje e o total do dia. | O cabeçalho de quinta, 03/12, mostra "Hoje" e "40m". | Essencial | Obrigatório |
| RF279 | Abaixo do total do dia, a lista deve mostrar a barra do total contra 8 h por dia útil, com o texto "40m / 8h". | Quinta com 40m mostra "40m / 8h" e a barra quase vazia. | Desejável | Desejável |
| RF280 | O clique no cabeçalho do dia deve recolher os lançamentos do dia; o segundo clique abre de novo. | Recolher segunda deixa só o cabeçalho de segunda à mostra. | Importante | Desejável |
| RF281 | Cada dia deve mostrar a tabela com as colunas ⋮, "Tarefa", "Descrição", "Faturável", "Início", "Fim" e "Tempo registrado". | O lançamento "Leitura das cláusulas 1 a 8" mostra 09:00, 10:35 e "1h 35m". | Essencial | Obrigatório |
| RF282 | A coluna "Tarefa" deve mostrar o ícone de origem, o nome da tarefa ou "Sem tarefa" e, abaixo do nome, o status e o item ligado. | "Revisar contrato de fornecimento da Alfa Embalagens" mostra "Em andamento · Contrato CT-2291". | Importante | Obrigatório |
| RF283 | A coluna "Descrição" deve mostrar a nota do lançamento, ou "-" sem nota. | O lançamento de 50m sem nota mostra "-". | Importante | Obrigatório |
| RF284 | O dia de hoje sem lançamento deve aparecer com o aviso de dia vazio no lugar da tabela. | Na sexta sem tempo, o grupo de sexta mostra o aviso. | Importante | Desejável |
| RF285 | O período sem lançamento e sem o dia de hoje deve mostrar "Nenhum tempo registrado neste período" e "Adicione tarefas à grade ou registre o tempo, com ou sem tarefa." | "Próxima semana" mostra o texto. | Importante | Obrigatório |

## Ações na lista (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF286 | O ⋮ de cada lançamento deve ter "Editar" e "Excluir". | O ⋮ da 1ª coluna mostra as 2 ações. | Essencial | Obrigatório |
| RF287 | "Editar" deve abrir o modal "Editando lançamento", com o formulário de lançamento do épico "MVP" preenchido, "Salvar alterações" e "Cancelar". | Trocar 10:35 por 11:00 e salvar leva a duração a "2h" e o toast "Lançamento atualizado.". | Essencial | Obrigatório |
| RF288 | "Excluir" deve apagar o lançamento e mostrar o toast "Lançamento de 1h 35m excluído." com "Desfazer". | "Desfazer" devolve o lançamento ao dia. | Essencial | Obrigatório |
| RF289 | No pé de cada dia, "Adicionar lançamento" deve abrir "Novo lançamento · qua., 2 de dez.", com o formulário de lançamento do épico "MVP" naquele dia e o campo Tarefa. | Lançamento de 1h na quarta, sem tarefa, entra no grupo de quarta. | Importante | Obrigatório |
| RF290 | Para o Leitor, a lista deve aparecer sem o ⋮ e sem "Adicionar lançamento". | No papel Leitor, a lista mostra os lançamentos sem ações. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P275 | Qual o texto do dia de hoje sem lançamento? O protótipo mostra "Nenhum tempo registrado nesta tarefa.", que fala de tarefa. | produto | RF284 ganha o texto |
| P276 | O "Editar" do lançamento aceita trocar a data para outra semana, que tira o lançamento do período da tela? | produto | Aceitando, o lançamento some da lista com um aviso |
