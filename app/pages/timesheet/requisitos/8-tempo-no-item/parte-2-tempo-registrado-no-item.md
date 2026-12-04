# 2. Tempo registrado no item

**Objetivo:** quem gerencia os itens de uma categoria vê quanto tempo foi para cada item, na tela do item, na listagem
da categoria e nos relatórios que já usa.

**Depende de:** 1. O item no lançamento.

**Onde vale:** a tela do item (painel de informações e pasta Tarefas), a listagem da categoria, a exportação dela e os
relatórios de categoria.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Fase "Fase 4"; no menu, Categorias › Contratos; abra
CT-2291 e a pasta Tarefas.

## Campo de sistema (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF920 | Cada categoria deve ter o campo de sistema "Tempo registrado", somente leitura, com o valor conforme RN992. | A categoria Contratos, sem configurar nada, oferece "Tempo registrado" entre os campos de sistema, como "Criado em". | Essencial | Obrigatório |
| RF921 | O item sem lançamentos deve mostrar "0h" no "Tempo registrado". | CT-2310, sem tarefa com tempo, mostra "0h". | Importante | Obrigatório |
| RF922 | O "Tempo registrado" deve mudar depois de cada lançamento gravado, editado, excluído ou trocado de item. | Bruna exclui 1h de "Elaborar contrato"; ao abrir CT-2291 de novo, o campo cai 1h. | Essencial | Obrigatório |

## Tela do item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF923 | O painel de informações do item deve mostrar o "Tempo registrado", com a ajuda "Soma do tempo lançado nas tarefas ligadas a este item." | CT-2291 mostra "Tempo registrado 12h 40m" e a ajuda no "?". | Essencial | Obrigatório |
| RF924 | A pasta Tarefas do item deve mostrar, em cada tarefa, o tempo registrado dela e, no topo da pasta, o total do item. | Em CT-2291, "Elaborar contrato" mostra 5h 20m e "Revisar minuta" mostra 7h 20m; o topo mostra 12h 40m. | Essencial | Obrigatório |
| RF925 | A pasta Tarefas deve ter o botão "Ver no timesheet", que abre Tarefas › Timesheet com o filtro de item no item aberto. | Em CT-2291, "Ver no timesheet" abre a grade só com as tarefas de CT-2291. | Importante | Desejável |

## Listagem e relatórios da categoria (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF926 | O construtor de colunas da visualização da categoria deve oferecer a coluna "Tempo registrado". | Bruna inclui a coluna na visualização "Todos os contratos"; cada linha mostra o tempo do contrato. | Essencial | Obrigatório |
| RF927 | A listagem deve ordenar pela coluna "Tempo registrado". | Ordenar do maior para o menor põe CT-2291 (12h 40m) antes de CT-2270 (4h 15m). | Importante | Obrigatório |
| RF928 | A listagem deve filtrar pelo "Tempo registrado", com "maior que", "menor que" e "entre", em horas. | "Maior que 10h" mostra só CT-2291. | Importante | Desejável |
| RF929 | A exportação da listagem deve trazer a coluna "Tempo registrado", em horas decimais, quando a coluna está na visualização. | O arquivo traz 12,67 na linha de CT-2291. | Importante | Desejável |
| RF930 | Os relatórios de categoria devem oferecer o "Tempo registrado" como valor numérico, para somar e ordenar por item e por campo da categoria. | Um gráfico de barras de Contratos por "Tipo de contrato" soma o tempo de cada tipo. | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | Quem vê o item vê o "Tempo registrado" total. O tempo de cada pessoa continua só no timesheet, com as permissões do épico "Timesheet da equipe". | Produtos | Com o total restrito, o campo some para quem não tem "Ver o timesheet da equipe" |
| P1 | O lançamento de uma tarefa na lixeira conta no "Tempo registrado" do item? | Produtos | Com "não", o total cai quando a tarefa vai para a lixeira e volta quando ela é restaurada |
| P2 | Os gráficos dos dashboards das telas da Interface também recebem o campo? | Produtos e dev | Requisito novo no construtor de dashboards |
