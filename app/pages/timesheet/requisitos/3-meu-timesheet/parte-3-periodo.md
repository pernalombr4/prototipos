# 3. Período

**Objetivo:** a pessoa troca o período da grade (semana, mês, ano, 1 dia ou um intervalo) pelo filtro de período das
listas do ENSPACE, e anda de período em período pelas setas.

**Depende de:** 1. Grade da semana.

**Onde vale:** a faixa abaixo das abas e a grade da aba "Meu timesheet".

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet, Fase "Fase 2", menu Tarefas › Timesheet, botão do
período ao lado das setas.

## Filtro de período (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF235 | No lugar das datas, a faixa deve mostrar o botão do período, com o ícone de setas opostas e o período escrito. | Semana: "30 de nov. - 06 de dez."; mês: "Dezembro de 2026"; ano: "2026"; dia: "qui., 03 de dez. de 2026". | Essencial | Obrigatório |
| RF236 | O clique no botão deve abrir o painel com os períodos prontos à esquerda ("Esta semana", "Semana passada", "Este mês", "Mês passado" e "Este ano"), a data à direita e os modos "Dia único" e "Intervalo" embaixo. | O período pronto que a grade mostra aparece marcado no painel. | Essencial | Obrigatório |
| RF237 | A escolha de um período pronto deve mostrar aquele período na grade e fechar o painel. | Exemplo: "Mês passado" na quinta, 03/12/2026, mostra novembro de 2026. | Essencial | Obrigatório |
| RF238 | Em "Dia único", o painel deve mostrar 1 campo de data, e a data escolhida abre a grade daquele dia. | Escolher 01/12/2026 mostra a grade com a coluna de terça, 01/12. | Importante | Obrigatório |
| RF239 | Em "Intervalo", o painel deve mostrar os campos "De" e "Até", e a grade mostra do dia de "De" ao dia de "Até", os 2 incluídos. | De 23/11 a 06/12 mostra 1 coluna por dia, de segunda, 23/11, a domingo, 06/12. | Importante | Obrigatório |
| RF240 | Se a data de "Até" fica antes da data de "De", o sistema deve trocar as 2 datas de lugar. | De 06/12 e Até 23/11 mostram de 23/11 a 06/12. | Desejável | Desejável |
| RF241 | O painel deve abrir em "Dia único" quando a grade mostra 1 dia, e em "Intervalo" nos outros casos. | Com a grade de 01/12, o painel abre com o campo de data em 01/12. | Desejável | Desejável |
| RF242 | O filtro de período da grade deve ficar sem "Todo o período" e sem o X que limpa a data. | O painel lista só os 5 períodos de calendário. | Importante | Obrigatório |

## Setas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF243 | As setas devem andar 1 período do tipo que a grade mostra (dia, semana, mês ou ano), com os nomes "Período anterior" e "Próximo período"; na semana, "Semana anterior" e "Próxima semana" (RN340). | Exemplo: em "Dezembro de 2026", "Próximo período" mostra "Janeiro de 2027". | Essencial | Obrigatório |
| RF244 | No modo "Intervalo", a faixa deve mostrar o botão do período sem as setas. | Com De 23/11 e Até 06/12, as setas somem. | Importante | Obrigatório |

## Colunas pelo tamanho do período (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF245 | No período de até 14 dias, a grade deve mostrar 1 coluna por dia, e a célula aceita digitação. | De 23/11 a 06/12, 14 dias, a grade mostra colunas de dia, e a célula aceita "2h". | Essencial | Obrigatório |
| RF246 | No período de 15 a 93 dias, a grade deve mostrar 1 coluna por semana, com o cabeçalho "SEM. 2" e "07-13/12"; a primeira e a última semana terminam no limite do período. | Dezembro de 2026 mostra 5 colunas, de "SEM. 1 01-06/12" a "SEM. 5 28-31/12". | Essencial | Obrigatório |
| RF247 | No período de mais de 93 dias, a grade deve mostrar 1 coluna por mês, com o cabeçalho "DEZ. 2026". | "Este ano" mostra 12 colunas, de "JAN. 2026" a "DEZ. 2026". | Essencial | Obrigatório |
| RF248 | Com colunas por semana ou por mês, a grade deve abrir em leitura: sem digitação na célula, sem o ▶ da linha, sem o menu do lançamento e sem "Adicionar tarefa". | No mês, o clique na célula não abre campo de digitação. | Essencial | Obrigatório |
| RF249 | Com colunas por semana, a grade deve mostrar acima dela "Neste período, cada coluna soma uma semana. Para registrar tempo, abra a semana pelo cabeçalho da coluna."; com colunas por mês, "Neste período, cada coluna soma um mês. Para ver as semanas, abra o mês pelo cabeçalho da coluna." | "Este mês" mostra o texto da semana; "Este ano", o do mês. | Importante | Obrigatório |
| RF250 | O clique no cabeçalho de uma coluna de semana ou de mês deve abrir aquele período na grade, com a dica "Abrir SEM. 2 07-13/12". | No ano, o clique em "DEZ. 2026" abre dezembro; no mês, o clique em "SEM. 1" abre a semana de 30/11 a 06/12. | Importante | Obrigatório |

## Não funcionais, restrições e transição (RNF, RS, RT)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RS235 | O filtro de período deve ser o componente de período das listas do ENSPACE, usado em Tarefas Rápidas e na Central de agentes de IA, com o calendário do produto. Imposta por: redatora, em 01/12/2026. | O painel abre o calendário do produto; o protótipo usa campos de data no lugar dele. | Essencial | Obrigatório |

