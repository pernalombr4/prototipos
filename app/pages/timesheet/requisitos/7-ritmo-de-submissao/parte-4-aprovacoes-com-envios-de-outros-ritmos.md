# 4. Aprovações com envios de outros ritmos

**Objetivo:** o aprovador vê na fila e na revisão envios de dia, semana, mês, 1 lançamento e intervalo, com o tipo de
cada um e a jornada do período do envio.

**Depende de:** 3. Enviar no ritmo da pessoa.

**Onde vale:** Tarefas > Timesheet > Aprovações (fila e revisão).

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Abra Tarefas > Timesheet > Aprovações, escolha
"Todos" no filtro de status e veja as linhas de Helena Ribeiro, com envios diários.

## Fila (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF830 | Na coluna "Pessoa", abaixo do nome, a linha deve mostrar o período do envio e o selo do tipo do envio: "Dia", "Semana", "Mês", "Lançamento" ou "Intervalo". O envio do tipo Dia mostra o dia por extenso, e o do tipo Lançamento mostra "Lançamento de <dia>, <hora>". | Em "Todos", cada envio de Helena mostra o dia por extenso e o selo "Dia". | Essencial | Obrigatório |
| RF831 | "Jornada" deve somar a jornada dos dias do período do envio, e "Registrado" mostra a barra contra essa jornada. | Envio diário de Helena, num dia de 8 h de jornada, mostra "8h" em "Jornada". | Essencial | Obrigatório |
| RF832 | O envio do tipo Lançamento deve mostrar "-" em "Jornada" e em "Acima da jornada", sem a barra em "Registrado". | Envio de 1 lançamento de 30 min mostra "30m" em "Registrado", sem barra, e "-" nas 2 colunas. | Importante | Obrigatório |
| RF833 | Os alertas do envio devem considerar os dias do período do envio; o envio do tipo Lançamento fica sem "Dia de trabalho sem lançamento" e sem "Acima da jornada" (RN899). | Envio mensal com 2 dias úteis vazios mostra o alerta de dia vazio com os 2 dias; envio de 1 lançamento não mostra esse alerta. | Importante | Obrigatório |
| RF834 | O "?" de "Alertas" deve dizer, nos 2 alertas de RN899, "Não vale para envio de 1 lançamento nem para envio complementar.". | Passar o mouse no "?" mostra a frase no 1º e no 5º critério. | Desejável | Desejável |

## Revisão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF835 | O topo da revisão deve mostrar o selo do tipo do envio ao lado das datas. | A revisão de um envio de Helena mostra o selo "Dia". | Importante | Obrigatório |
| RF836 | A grade da revisão deve mostrar as colunas do período do envio, só com os lançamentos do envio. | A revisão de um envio diário mostra 1 coluna, a do dia. | Essencial | Obrigatório |
| RF837 | No envio do tipo Lançamento, o resumo "Horas de <nome>" deve mostrar o total sem a barra contra a jornada. | O resumo do envio de 1 lançamento de 30 min mostra "30m" sem barra. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P830 | Na revisão de um envio mensal, a grade mostra 1 coluna por dia ou 1 por semana? | produto | Com 1 por semana, entra a abertura da semana pelo cabeçalho, como na visão Mês de Meu timesheet |
| P831 | No ritmo A cada lançamento, a fila agrupa os envios de 1 lançamento da mesma pessoa e do mesmo dia? | produto | Entra a linha de grupo na fila, com aprovar o grupo |
