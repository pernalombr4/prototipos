# 3. A jornada nas telas

**Objetivo:** a pessoa vê o tempo do dia e do período contra a jornada dela: no painel do timer do topo, na grade, em
Lançamentos e na tabela da equipe.

**Depende de:** 1. Configurações e jornada padrão.

**Onde vale:** o painel "Registrar tempo" e a dica do timer da barra do topo; Tarefas › Timesheet: a grade, a lista de
Lançamentos e a tabela da aba "Timesheet da equipe".

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. O botão do relógio na barra do topo abre "Registrar
tempo"; Tarefas › Timesheet mostra a grade. "Fase" em "Fase 3" liga a jornada.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN500 | A tabela a seguir define o estado da barra de um dia ou de um período na grade, pela jornada (RN541 e RN543) e pelo tempo registrado. Política: Única. | Linha 4: 8h registradas num dia de 8h deixam a barra no estado "atingida". | Obrigatório |

| Linha | Jornada | Tempo registrado | Estado da barra |
|---|---|---|---|
| 1 | 0h | 0h | vazia |
| 2 | 0h | maior que 0h | alerta |
| 3 | maior que 0h | menor que a jornada | em andamento |
| 4 | maior que 0h | igual à jornada | atingida |
| 5 | maior que 0h | maior que a jornada | alerta |

## Timer do topo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF500 | Quando a jornada de hoje da pessoa é maior que 0h, o cabeçalho do painel "Registrar tempo" deve mostrar "Hoje: <tempo de hoje> de <jornada de hoje>". | Bruna, com 8h na quinta e 2h 10m registradas: "Hoje: 2h 10m de 8h". | Essencial | Obrigatório |
| RF501 | Quando a jornada de hoje é 0h, o cabeçalho deve mostrar só "Hoje: <tempo de hoje>". | Num sábado sem jornada, com 1h: "Hoje: 1h". | Essencial | Obrigatório |
| RF502 | Abaixo do cabeçalho, o painel deve mostrar a barra do tempo de hoje contra a jornada de hoje, em alerta quando o tempo passa da jornada, e sem barra quando a jornada é 0h. | 9h registradas num dia de 8h: a barra cheia, em alerta. | Importante | Obrigatório |
| RF503 | A dica do timer rodando na barra do topo deve mostrar a tarefa e "Hoje: <tempo> de <jornada>", como o painel. | Pairar no relógio mostra a tarefa e "Hoje: 2h 10m de 8h". | Desejável | Desejável |

## Grade e Lançamentos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF504 | O cabeçalho de cada coluna da grade (dia, semana ou mês) deve comparar o total da coluna com a jornada da pessoa na coluna (RN543), com a barra no estado da RN500. | Quinta com 8h de jornada e 6h registradas: "6h" e a barra em 75%, "em andamento". | Essencial | Obrigatório |
| RF505 | A dica do cabeçalho da coluna deve mostrar "<total> de <jornada>", e "Sem jornada neste dia" quando a jornada da coluna é 0h. | Pairar na quinta: "6h de 8h". Pairar no sábado: "Sem jornada neste dia". | Importante | Obrigatório |
| RF506 | A coluna Total da grade deve comparar o total do período com a jornada do período (RN543), com a barra no estado da RN500. | Semana com 38h e jornada de 40h: "38h" e a barra em 95%. | Essencial | Obrigatório |
| RF507 | Em Lançamentos, cada dia deve mostrar "<total> / <jornada>" e a barra, em alerta quando o total passa da jornada; sem jornada no dia, só o total. | Quinta com 6h de 8h: "6h / 8h". | Essencial | Obrigatório |
| RF508 | A grade da pessoa aberta e a tabela do Timesheet da equipe (épico "Timesheet da equipe e lançar por outra pessoa") devem usar a jornada da pessoa da linha (RN540). | Na semana, a linha de Fernanda mostra "20h" abaixo do nome, e a de Caio, "40h". | Essencial | Obrigatório |
