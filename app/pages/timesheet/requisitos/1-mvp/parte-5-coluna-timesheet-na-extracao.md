# 5. Coluna Timesheet na extração

**Objetivo:** o arquivo do "Relatório Padrão" de Tarefas Rápidas traz o tempo registrado de cada tarefa, pronto para
somar na planilha.

**Depende de:** 1. Timer na tarefa.

**Onde vale:** Tarefas > Rápidas, ícone "Extrair relatório" > "Relatório Padrão" > "Formato de extração", em cada
formato (Excel, CSV e DBF), pela tabela e pelo quadro. O caminho até o arquivo não muda.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Na barra de baixo, "Fase" em "MVP". Ícone "Extrair
relatório" > "Relatório Padrão" > "Excel"; no aviso "Relatório na fila.", o botão "Ver as colunas (andaime)" mostra as
linhas como o arquivo sai. Essa prévia é do protótipo, não do produto.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN111 | O tempo da tarefa no relatório é a soma das durações dos lançamentos gravados dela, de cada pessoa, em horas com 2 casas decimais. O timer que ainda roda fica fora até parar. | Lançamentos de 1h 35m, 2h, 3h e 1h: 7,58. Lançamento de 1h 30m: 1,50. | Obrigatório |

## O arquivo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF111 | O arquivo do "Relatório Padrão" de Tarefas Rápidas deve trazer a coluna "Timesheet (horas)" como última coluna, depois das colunas de hoje, em cada formato (Excel, CSV e DBF). | O Excel tem as colunas de hoje, na ordem de hoje, e "Timesheet (horas)" no fim; o CSV e o DBF também. | Essencial | Obrigatório |
| RF112 | A coluna "Timesheet (horas)" deve sair em cada extração: pela tabela, em cada visualização, e pelo quadro. | Extração de uma visualização em tabela sem a coluna "Tempo registrado": o arquivo traz "Timesheet (horas)". Extração pelo quadro: também. | Essencial | Obrigatório |
| RF113 | Cada linha deve trazer na coluna o tempo da tarefa, conforme RN111. | "Revisar contrato de fornecimento da Alfa Embalagens", com 7h 35m gravados: 7,58. | Essencial | Obrigatório |
| RF114 | O tempo do timer que ainda roda na tarefa não deve entrar na coluna (RN111). | Tarefa com 1h gravada e timer rodando há 20m: 1,00. | Importante | Obrigatório |
| RF115 | A tarefa sem lançamento deve sair com 0,00 na coluna. | "Preencher dados do novo fornecedor", sem tempo: 0,00. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI111 | Dado que monta as linhas do "Relatório Padrão" de Tarefas Rápidas, no back | Deve trazer o tempo de cada tarefa (RN111) calculado no back: o arquivo é gerado fora do navegador, e a soma feita na tela não chega ao arquivo. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P111 | O nome da coluna é "Timesheet (horas)", como no protótipo, ou "Timesheet", como no card? | Produtos | RF111 |
| P112 | O separador decimal segue o idioma de quem extrai (7,58 em português, 7.58 em inglês) em cada formato? | Produtos e dev do back | RF113 e RN111 |
| P113 | No DBF, o nome do campo tem no máximo 10 caracteres. A coluna nova segue o padrão que as colunas de hoje já usam nesse formato? | Dev do back | Nome da coluna no DBF |
