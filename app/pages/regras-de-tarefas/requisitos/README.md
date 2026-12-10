# Requisitos: regras de tarefas

4 épicos, em 2 assuntos: a pontuação das Tarefas Rápidas (épicos 1 e 2) e o bloqueio do item por tarefas (épicos 3 e 4). Cada épico sobe sozinho e vira 1 card `user_story`, com as partes como tarefas. Em cada assunto, o 1º épico usa o que o produto já tem e o 2º pede back novo (skill `requisitos`, "Épico pelo esforço"). Os IDs não se repetem entre os épicos, porque os prints de todos moram na mesma pasta. Protótipo: https://pernalombr4.github.io/prototipos/regras-de-tarefas/

| Ordem | Épico | O que entrega | Lado | Depende de |
|---|---|---|---|---|
| 1 | [Pontos nas Tarefas Rápidas e totalizador no quadro](1-pontos-visiveis-e-totalizador/epico.md) | O selo de pontos no cartão, o campo Pontos no painel e no modal "Nova tarefa", o totalizador no pé da coluna e Pontos na tabela e na "Nova Visualização" | Tela, com o campo de pontos que a tarefa já tem; Mínimo e Máximo do totalizador pedem 2 medidas novas na análise de tarefas | |
| 2 | [Pontuação de tarefas por lista de regras de peso](2-regras-de-peso/epico.md) | A aba Pontuação no painel de regras, o cálculo e a explicação na tarefa, e "Como pontuar" no nó Criar tarefa rápida | Novo: regras guardadas por workspace e cálculo na criação | 1 |
| 3 | [Referência do item no cartão da Tarefa Rápida](3-referencia-do-item-no-cartao/REQUISITOS.md) | A referência do item ligado no cartão do quadro, que abre o item | Só tela | |
| 4 | [Bloqueio por tarefas](4-bloqueio-por-tarefas/epico.md) | As regras de bloqueio, a cobrança na gravação do item, a janela no quadro e na tela do item, a mudança pendente e o nó Atualizar | Novo: regras, cobrança no servidor e nó | |

## As partes de cada épico

| Épico | Partes |
|---|---|
| 1. Pontos nas Tarefas Rápidas e totalizador no quadro | [1. Pontos na tarefa](1-pontos-visiveis-e-totalizador/parte-1-pontos-na-tarefa.md) · [2. Totalizador no pé da coluna](1-pontos-visiveis-e-totalizador/parte-2-totalizador-no-pe-da-coluna.md) · [3. Pontos na tabela e na visualização](1-pontos-visiveis-e-totalizador/parte-3-pontos-na-tabela-e-na-visualizacao.md) |
| 2. Pontuação de tarefas por lista de regras de peso | [1. Regras de pontuação do workspace](2-regras-de-peso/parte-1-regras-de-pontuacao-do-workspace.md) · [2. Cálculo e explicação na tarefa](2-regras-de-peso/parte-2-calculo-e-explicacao-na-tarefa.md) · [3. Pontos no nó Criar tarefa rápida](2-regras-de-peso/parte-3-pontos-no-no-criar-tarefa-rapida.md) |
| 3. Referência do item no cartão | 1 documento só, sem partes |
| 4. Bloqueio por tarefas | [1. As regras de bloqueio](4-bloqueio-por-tarefas/parte-1-as-regras-de-bloqueio.md) · [2. Cobrança na gravação do item](4-bloqueio-por-tarefas/parte-2-cobranca-na-gravacao-do-item.md) · [3. Janela no quadro e na tela do item](4-bloqueio-por-tarefas/parte-3-janela-no-quadro-e-na-tela-do-item.md) · [4. Mudança pendente na aba Tarefas](4-bloqueio-por-tarefas/parte-4-mudanca-pendente-na-aba-tarefas.md) · [5. Nó Atualizar do Spaceflow](4-bloqueio-por-tarefas/parte-5-no-atualizar-do-spaceflow.md) |

Os prints de requisito saem de `prints.json`, nesta pasta, e ficam em `evidencias/requisitos/`.
