# Requisitos: origem da tarefa

2 épicos. Cada épico sobe sozinho e vira 1 card `user_story`, com as partes como tarefas. O épico 1 só mexe na tela, com o back de hoje; o épico 2 pede back novo (skill `requisitos`, "Épico pelo esforço"). Os IDs não se repetem entre os 2 épicos, porque os prints dos 2 moram na mesma pasta. Protótipo: https://pernalombr4.github.io/prototipos/origem-da-tarefa/

| Ordem | Épico | O que entrega | Lado | Depende de |
|---|---|---|---|---|
| 1 | [Fluxo e execução de origem na tarefa rápida](1-com-o-que-ja-existe/epico.md) | Fluxo, Execução e Etapa do Fluxo no detalhe da tarefa, o filtro "Fluxo de origem", o fluxo como autor no Logs de Auditoria e o caminho da execução para a tarefa | Só tela | |
| 2 | [Origem da tarefa no cartão, gravada na tarefa e com acesso ao fluxo](2-cartao-origem-gravada-e-acesso/epico.md) | O selo do fluxo no cartão, a origem gravada para o fluxo apagado e a execução fora do histórico, e o cadeado para quem não pode abrir o fluxo | Novo: fluxo na lista de tarefas, origem gravada e regra de acesso | 1 |

## As partes de cada épico

| Épico | Partes |
|---|---|
| 1. Fluxo e execução de origem na tarefa rápida | [1. A origem no detalhe da tarefa](1-com-o-que-ja-existe/parte-1-origem-no-detalhe-da-tarefa.md) · [2. Filtro "Fluxo de origem"](1-com-o-que-ja-existe/parte-2-filtro-fluxo-de-origem.md) · [3. O fluxo no Logs de Auditoria](1-com-o-que-ja-existe/parte-3-fluxo-no-logs-de-auditoria.md) · [4. Da execução para a tarefa](1-com-o-que-ja-existe/parte-4-da-execucao-para-a-tarefa.md) |
| 2. Origem da tarefa no cartão, gravada na tarefa e com acesso ao fluxo | [1. Selo do fluxo no cartão](2-cartao-origem-gravada-e-acesso/parte-1-selo-do-fluxo-no-cartao.md) · [2. Origem gravada na tarefa](2-cartao-origem-gravada-e-acesso/parte-2-origem-gravada-na-tarefa.md) · [3. Quem não pode abrir o fluxo](2-cartao-origem-gravada-e-acesso/parte-3-quem-nao-pode-abrir-o-fluxo.md) |

Os prints de requisito saem de `prints.json`, nesta pasta, e ficam em `evidencias/requisitos/`.
