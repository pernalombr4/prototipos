# 7. Exportar

**Objetivo:** a pessoa extrai o próprio tempo do período num arquivo, que fica disponível em Relatórios.

**Depende de:** 1. Grade da semana.

**Onde vale:** o botão "Exportar", à direita da faixa abaixo das abas da aba "Meu timesheet", e a tela Relatórios.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet, Fase "Fase 2", menu Tarefas › Timesheet, ícone de
download à direita da faixa.

## Exportar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF310 | À direita da faixa, a página deve mostrar o botão de ícone "Exportar", com a dica "Exportar". | O hover no ícone de download mostra "Exportar". | Importante | Obrigatório |
| RF311 | O clique em "Exportar" deve pôr o arquivo do período da tela na fila de extração e mostrar o toast "Relatório na fila." com "O arquivo fica disponível em Relatórios assim que for gerado." | Na semana de 30/11 a 06/12, o clique mostra o toast. | Importante | Obrigatório |
| RF312 | Quando o arquivo fica pronto, o sistema deve listar o arquivo em Relatórios, para a pessoa que exportou. | O arquivo do Meu timesheet aparece em Relatórios com a data da extração. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P310 | O que o arquivo traz: 1 linha por lançamento (data, tarefa, item, início, fim, duração, nota, faturável e origem) ou a grade, com 1 linha por tarefa e 1 coluna por dia? | produto | Define as colunas do modelo de relatório novo |
| P311 | O arquivo segue o período e os filtros da tela ("Faturável" e "Ocultar tarefas concluídas")? | produto | Seguindo, a extração recebe os filtros |
| P312 | "Exportar" abre a escolha de formato (Excel, CSV e DBF), como o "Formato de extração" das Tarefas Rápidas, ou sai num formato só? | produto | Com a escolha, o clique abre o modal antes do toast |
| P313 | A duração sai em horas decimais (1h 30m sai 1,5), como a coluna "Timesheet" da extração do épico "MVP"? | produto | Em horas e minutos, a planilha não soma a coluna sem conversão |
| S310 | A exportação usa a fila de extração das Tarefas Rápidas e entrega o arquivo em Relatórios, como diz o toast do protótipo. | dev do back | Com outra fila, RF311 e RF312 mudam de lugar |
