# 3. Na fila e Interrompida na aba Execuções

**Objetivo:** quem acompanha o fluxo vê na aba Execuções cada execução que uma proteção segurou, com o status, o ícone e o motivo escrito, vê quais execuções esperam uma pessoa e filtra a lista por status.

**Onde vale:** a aba Execuções do editor do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "MVP" e cenário "Proteção agindo" na barra de baixo, aba Execuções.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Status da execução segurada (RN007)**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 1 | Passou do limite por minuto, com o excesso indo para a fila | Na fila | "Limite de execuções por período" |
| 2 | Todas as vagas de execução estão ocupadas, com a nova esperando a vez | Na fila | "Esperando vaga" |
| 3 | O fluxo está pausado, com os disparos guardados | Na fila | "Guardada com o fluxo pausado" |
| 4 | A cadeia passou do número de níveis | Interrompida | "A cadeia passou de <N> disparos encadeados" |

## Status e motivo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF074 | Cada execução segurada deve mostrar o status da RN007 com ícone próprio e, abaixo, o motivo escrito. | "Na fila" com relógio e "Esperando vaga" abaixo. | Essencial | Obrigatório |
| RF075 | Cada execução em andamento parada em espera por pessoa deve mostrar "Esperando tarefa" ou "Esperando o Atraso" abaixo do status, com a dica "Não ocupa vaga no limite de execuções ao mesmo tempo." | A dica aparece ao passar o ponteiro. | Essencial | Obrigatório |

## Filtro por status (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF076 | A aba deve mostrar acima da tabela os filtros "Todas" e cada status presente na lista, com a contagem. | Exemplo: "Na fila 12", "Interrompida 1", "Em andamento 17". | Essencial | Obrigatório |
| RF077 | Quando o membro clica num filtro, a tabela deve mostrar só as execuções daquele status. | Clicar em "Interrompida" mostra 1 linha. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI002 | `WorkflowExecution.status` | Deve aceitar os 4 status novos (Na fila, Ignorada, Retida, Interrompida), com nomes na API <a definir>. | Obrigatório |
| RI003 | `WorkflowExecution` | Deve devolver o motivo da proteção (RN007) num campo <a definir>. | Obrigatório |

## Não funcional (RNF)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RNF002 | Os status da execução devem atender à WCAG 2.2 AA, critério 1.4.1 (uso de cor). | Em tons de cinza, os 8 status se distinguem pelo ícone e pelo texto. | Essencial | Obrigatório |
