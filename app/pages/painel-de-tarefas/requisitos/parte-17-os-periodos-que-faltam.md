# 17. Os períodos que faltam

**Objetivo:** o gestor escolhe os últimos 7 dias, o mês, o ano, os últimos 12 meses ou todo o período sem montar as datas à mão.

**Onde vale:** o filtro de período de Tarefas › Painel e o gráfico "Entrada e saída".

**Já existe:** os períodos "Últimos 30 dias", que abre marcado, "Últimos 90 dias" e "Personalizado".

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN003 | A tabela a seguir define o começo de cada período; o fim é o momento da consulta. Política: Única. | Linha 1: em 11/11/2026 às 15:00, "Últimos 7 dias" vai de 05/11/2026 às 00:00 até 11/11/2026 às 15:00. | Obrigatório |

| Linha | Período | Começa em |
|---|---|---|
| 1 | Últimos 7 dias | 00:00 de 6 dias antes de hoje |
| 2 | Últimos 30 dias | 00:00 de 29 dias antes de hoje |
| 3 | Últimos 90 dias | 00:00 de 89 dias antes de hoje |
| 4 | Este mês | 00:00 do dia 1 do mês atual |
| 5 | Este ano | 00:00 de 1º de janeiro do ano atual |
| 6 | Últimos 12 meses | 00:00 do dia 1 do mês, 11 meses antes do atual |
| 7 | Todo o período | sem começo |

## O filtro Período (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF005 | A barra de filtros deve ter o filtro "Período", com as opções Últimos 7 dias, Últimos 30 dias, Últimos 90 dias, Este mês, Este ano, Últimos 12 meses e Todo o período (RN003). | As 7 opções aparecem nesta ordem. | Essencial | Obrigatório |
| RF153 | Em "Todo o período", a série deve começar no mês da tarefa mais antiga do workspace. | Exemplo: a 1ª tarefa criada em março de 2025 faz a série começar em março de 2025. | Importante | Obrigatório |
