# 1. Grade da semana

**Objetivo:** a pessoa abre Tarefas › Timesheet e vê o próprio tempo da semana numa grade, com 1 linha por tarefa e
1 coluna por dia, e soma tempo digitando na célula.

**Onde vale:** o menu Tarefas › Timesheet (rota nova), a aba "Meu timesheet" e o painel "Registrar tempo" do timer do
topo.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet, Fase "Fase 2", menu Tarefas › Timesheet.

## Acesso à página (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF200 | O menu do workspace deve mostrar o subitem "Timesheet" em Tarefas, logo abaixo de "Rápidas", com o selo "Novo". | O grupo Tarefas mostra Painel, Agendadas, Rápidas e "Timesheet Novo". | Essencial | Obrigatório |
| RF201 | O clique em "Timesheet" deve abrir a página Timesheet, com a trilha "<workspace> › Tarefas › Timesheet". | No workspace "Operações Alfa", a trilha mostra "Operações Alfa › Tarefas › Timesheet". | Essencial | Obrigatório |
| RF202 | O painel "Registrar tempo" do timer do topo deve ter, no pé, o botão "Abrir meu timesheet", que fecha o painel e abre a página na aba "Meu timesheet". | Com o painel aberto em Tarefas Rápidas, "Abrir meu timesheet" leva à grade da semana. | Importante | Obrigatório |
| RF203 | A página deve abrir na aba "Meu timesheet", na semana de hoje (RN340). | Na quinta, 03/12/2026, a grade mostra de segunda, 30/11, a domingo, 06/12. | Essencial | Obrigatório |
| RF204 | A faixa abaixo das abas deve mostrar as datas da semana entre as setas "Semana anterior" e "Próxima semana", que trocam a semana inteira, para trás e para a frente. | Exemplo: em "30 de nov. - 06 de dez.", "Próxima semana" mostra "07 de dez. - 13 de dez.". | Essencial | Obrigatório |

## Grade (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF205 | A grade deve mostrar 1 linha por tarefa com lançamento da pessoa na semana (RN341), com as colunas "Tarefa / Item", 1 coluna por dia de segunda a domingo e "Total". | Exemplo: Bruna com tempo em 5 tarefas e 1 lançamento sem tarefa vê 6 linhas. | Essencial | Obrigatório |
| RF206 | Abaixo do nome da tarefa, a linha deve mostrar o status (ícone e nome) e o item ligado; a tarefa criada pelo Spaceflow sem item mostra "Spaceflow", e a tarefa sem item mostra "Sem item". | "Validar dados do contrato de locação" mostra "Concluída · Contrato CT-2270". | Importante | Obrigatório |
| RF207 | Os lançamentos sem tarefa devem ficar na linha "Sem tarefa", a última da grade. | O lançamento "Reunião de equipe", sem tarefa, aparece na última linha. | Essencial | Obrigatório |
| RF208 | Cada célula deve mostrar a soma dos lançamentos da pessoa naquela tarefa que começam naquele dia (RN342); a célula sem tempo mostra "-". | Lançamentos de 1h e 35m na segunda somam "1h 35m" na célula de segunda. | Essencial | Obrigatório |
| RF209 | O cabeçalho de cada dia deve mostrar o dia da semana, a data e o total do dia; o dia sem tempo mostra "0h". | "seg., 30/11" com 2h 55m no total do dia. | Essencial | Obrigatório |
| RF210 | Abaixo do total de cada dia, a grade deve mostrar a barra do total contra 8 h por dia útil, com a dica "4h de 8h"; sábado e domingo mostram a dica "Sem jornada neste dia". | Quarta com 4h: barra pela metade e dica "4h de 8h". | Desejável | Desejável |
| RF211 | A coluna "Total" deve mostrar o total de cada linha, e o cabeçalho dela, o total da semana. | Linha com 1h 35m na segunda e 2h na terça mostra "3h 35m". | Essencial | Obrigatório |
| RF212 | A linha da tarefa com o timer da pessoa rodando deve aparecer na grade também sem lançamento na semana. | Timer iniciado numa tarefa sem tempo na semana: a linha da tarefa entra na grade. | Importante | Obrigatório |

## Timer e tarefa na linha (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF213 | O ▶ redondo da linha deve iniciar o timer da pessoa naquela tarefa, pela regra de 1 timer por pessoa do épico "MVP". | Com o timer rodando em A, o ▶ na linha de B grava o tempo de A e começa a contar em B. | Importante | Obrigatório |
| RF214 | Enquanto o timer da pessoa roda na tarefa, o ▶ da linha deve virar ■, que para o timer e grava o lançamento. | O ■ da linha para o timer, e a célula de hoje soma o tempo. | Importante | Obrigatório |
| RF215 | O ▶ só deve aparecer na linha da tarefa em que a pessoa registra tempo, pela regra de quem registra do épico "MVP". | Membro sem vínculo com a tarefa não vê o ▶ na linha dela. | Importante | Obrigatório |
| RF216 | O clique no nome da tarefa deve abrir o painel da tarefa por cima da página; na linha "Sem tarefa", o clique no nome abre os lançamentos da linha. | O clique em "Revisar contrato de fornecimento da Alfa Embalagens" abre o painel da tarefa com a grade atrás. | Importante | Obrigatório |
| RF217 | A seta da linha deve abrir os lançamentos da linha: "3 lançamentos" e 1 linha por lançamento, na coluna do dia, com o ícone de origem, o horário, o ícone de faturável, a nota e a duração. | A seta abre "09:00 - 10:35", o ícone de faturável e "Leitura das cláusulas 1 a 8" na coluna de segunda. | Essencial | Obrigatório |

## Digitar na célula (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF218 | A célula deve aceitar a duração digitada no formato do formulário de lançamento do épico "MVP". | "1,5", "1:30" e "1h 30m" valem 1h 30m; "45m" vale 45 minutos; "2" vale 2 horas. | Essencial | Obrigatório |
| RF219 | Quando a pessoa digita um valor maior que o total da célula e sai do campo ou aperta Enter, o sistema deve criar 1 lançamento com a diferença, com a origem "Digitado", sem nota e não faturável. | Exemplo: célula com 1h 35m; digitar "3h" cria 1 lançamento de 1h 25m. | Essencial | Obrigatório |
| RF220 | O lançamento criado pela célula deve começar no fim do último lançamento do dia, ou às 09:00 no dia sem lançamento; no dia de hoje, o lançamento termina no máximo no horário atual. | O último lançamento da segunda termina às 17:00; o lançamento novo de 1h 25m vai de 17:00 a 18:25. | Desejável | Desejável |
| RF221 | Enquanto a pessoa digita um valor maior, a grade deve mostrar abaixo dela "Ao sair do campo, cria um lançamento de 1h 25m." | Digitar "3h" na célula de 1h 35m mostra o texto com "1h 25m". | Importante | Obrigatório |
| RF223 | Se o texto digitado não é uma duração reconhecida, a célula deve voltar ao total anterior, sem lançamento novo. | Digitar "abc" e sair do campo: a célula volta a 1h 35m. | Importante | Obrigatório |
| RF224 | A célula de dia futuro deve aceitar digitação (RN343). | Na quinta, "2h" na sexta da mesma semana cria o lançamento. | Importante | Obrigatório |

## Leitor (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF234 | Para o Leitor, a grade deve abrir em leitura: a célula mostra o total em texto, sem campo, sem o ▶ da linha e sem os menus do lançamento e da linha. | No papel Leitor, o clique na célula não abre campo de digitação. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI200 | A leitura dos lançamentos da pessoa no período | Deve devolver, de cada lançamento, a tarefa com o nome, o status e o item ligado, ou a marca de criada pelo Spaceflow, no campo <a definir>, para a linha mostrar o que RF206 pede sem outra chamada por tarefa. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P200 | Com só a aba "Meu timesheet", a página mostra a barra de abas com 1 aba, ou a barra entra com o épico "Timesheet da equipe"? | produto | Sem a barra, RF203 abre a grade direto |
| P201 | O subitem "Timesheet" aparece para cada membro, como no protótipo, ou depende da permissão de ler Tarefas Rápidas do cargo? | produto | Pela permissão, RF200 ganha a condição do cargo |
| P202 | Texto não reconhecido na célula: mostra "Formato não reconhecido. Use 3h 20m, 1:30 ou 45m.", como o formulário do épico "MVP"? No protótipo, a célula volta sem aviso. | produto | Com aviso, RF223 mostra o texto |
| S200 | O horário do lançamento criado pela célula (RF220) segue o protótipo; o ClickUp não foi observado nesse ponto. | produto | Com outro horário, RF220 muda |
