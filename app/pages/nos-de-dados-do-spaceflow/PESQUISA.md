# Pesquisa: como os construtores por nós fazem sem HTTP

Relatório completo, com fonte e data em cada linha, no repositório de pesquisa:
`pesquisa-de-mercado/runs/2026-12-04-nos-nativos-no-lugar-do-http/RELATORIO.md`. Síntese viva:
`pesquisa-de-mercado/conhecimento/MERCADO-automacao-por-nos.md`.

**Como foi explorado:** pela documentação oficial e pelo código aberto do n8n, em 2026-12-04. Nenhum produto foi
explorado por dentro: a conta temporária no n8n Cloud não foi criada (a criação foi barrada na sessão), e Make e
Zapier ficaram sem conta. Nenhum print de referência. Marcação: **[só documentação]** em todos.

**Pendente:**
- a exploração por dentro de 2 produtos (n8n e Make são os mais próximos);
- Notion e Twenty, 2 dos 5 obrigatórios: a pesquisa não os cobriu. Não há afirmação sobre eles abaixo.

## Como cada um resolve [só documentação]

| Papel | n8n | Make | Power Automate | Pipefy | monday.com | ClickUp | Spaceflow hoje |
|---|---|---|---|---|---|---|---|
| Buscar vários com filtro | Get many dos nós de app; Data Tables Get com condições, ordenação e "qualquer" ou "todas" | Search Records com filtro, ordenação, limite e "seguir sem resultado" | List rows com filtro, Sort e Row count | não tem ação de busca; só o gatilho recorrente seleciona cards por cenário | Get all items [busca] | não tem ação de busca | Ler um item, sem ordenação; Ler vários desativado |
| Percorrer a lista | implícito: cada nó roda 1 vez por item; Loop Over Items com saídas `loop` e `done` | implícito por pacote; Iterator e agregadores | Apply to each; Do until com teto de 60 voltas e 1 hora | gatilho recorrente move até 300 cards que atendem ao cenário | bloco Loop [busca] | "Every" age em todas as tarefas da lista [busca] | não existe (Iterador "Em Breve") |
| Existe? e contagem | If Row Exists; Summarize Count | Check the Existence of a Record | Row count | não achado | fórmula fora das automações [busca] | rollup de relacionamento [busca] | sem saída de contagem nem ramo "não achou" |
| Hoje com fuso | `$now` e `$today` no fuso do fluxo; nó Date & Time | `formatDate(now; formato; fuso)` | `convertTimeZone(utcNow(), …)` | alertas de prazo | fuso de quem criou [busca] | "Due date arrives" às 4h locais [busca] | não existe; a data sai em UTC |
| Gatilho pela data do campo | não tem | não tem | não tem | alertas Overdue, Late e Expired | When date arrives, dias antes ou depois [busca] | Date Custom Field arrives [busca] | não tem (o Atraso espera uma data) |
| Uma execução por vez | só limite global | Process data in order | Concurrency Control = 1 no gatilho | não tem | não tem | não tem | não tem |
| Tarefas do registro | não tem objeto tarefa | não tem | não cancela aprovação | não achado | não achado | gatilho "subtarefas resolvidas" [busca] | os nós só criam tarefa |

[busca] = fato visto só no trecho do buscador; support.monday.com e help.clickup.com responderam 403.

## O padrão que todos seguem

1. **A busca devolve uma lista, e a lista é o laço.** n8n, Make e Power Automate não pedem nó de laço para o caso comum:
   o passo seguinte roda 1 vez por resultado. O nó de laço explícito existe para ritmo e lote (n8n Loop Over Items,
   Power Automate Do until), e **sempre tem 2 saídas**: a volta e o fim.
2. **"Não achou" é um caminho, não um erro.** Make ("seguir sem resultado") e n8n (If Row Does Not Exist) abrem um
   ramo próprio.
3. **A data de hoje é uma variável do fluxo, no fuso do fluxo.** n8n tem `$now` e `$today`; Make e Power Automate
   pedem o fuso na função. Ninguém chama serviço de fora.
4. **Teto de voltas é configurável e visível.** Power Automate mostra 60 voltas e 1 hora como padrão do Do until.
5. **Trava por registro é rara.** Só ServiceNow ("Only if not currently running") e, por fluxo, Power Automate
   (Concurrency Control) e Make (Process data in order).
6. **Ninguém tem um passo que feche as tarefas abertas do registro.** Os 12 produtos só criam tarefa. Aqui o ENSPACE
   não tem modelo para copiar.

## O que o protótipo leva de cada um

| De | O quê | Tela |
|---|---|---|
| Make, n8n | saídas Encontrou e Não encontrou na busca | 2 |
| n8n Data Tables, Make | ordenação, limite e "todas" ou "qualquer uma" das condições | 2 |
| n8n Loop Over Items | as 2 saídas do nó de laço: Cada item e Terminou | 3 |
| Power Automate | teto de voltas com valor padrão visível | 3 |
| n8n | Agora e Hoje como variáveis, no fuso do fluxo | 4 |
| Power Automate, Make | "uma por vez" como opção do fluxo, não como nó | 7 |
| nenhum | nó de tarefas do item; acesso ao item no CRUD | 5 e 6 |
