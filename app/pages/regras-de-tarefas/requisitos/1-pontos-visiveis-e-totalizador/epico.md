# Épico: Pontos nas Tarefas Rápidas e totalizador no quadro

**Problema:** a tarefa rápida já tem pontos, mas a tela de Tarefas Rápidas não mostra nem edita esse número. Quem acompanha o quadro não vê a carga de cada coluna, e a tarefa criada no quadro nasce com 0 pontos, sem campo para informar outro número.

**Proposta:** os pontos aparecem no cartão do quadro, no painel da tarefa e na criação, e quem criou a tarefa ou administra o workspace altera o número. O quadro ganha um totalizador no pé de cada coluna, com até 3 cálculos sobre Pontos (Soma, Média, Mínimo, Máximo) por coluna, calculados sobre todas as tarefas do filtro. Ele começa sem cálculo; quem configura as Tarefas Rápidas adiciona, troca e remove no próprio pé, numa coluna ou em todas, e liga ou desliga os cálculos em "Mais opções". A visualização em tabela ganha a coluna Pontos, e o kanban ordena os cartões por pontos. Tudo com o campo de pontos que a tarefa já tem.

**Onde vale:** Tarefas › Rápidas: o quadro, o painel da tarefa, o modal "Nova tarefa", a visualização em tabela e o modal "Nova Visualização".

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas/. A barra de baixo da tela é a barra do protótipo: "Épico › Pontos" mostra só o que é de pontos, e "Papel" troca entre quem administra e o membro.

**Fora do escopo:** o cálculo dos pontos por regra, a explicação de como o número saiu e o nó do Spaceflow, que ficam no épico "Pontuação de tarefas por lista de regras de peso"; as Tarefas Programadas.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Pontos na tarefa](parte-1-pontos-na-tarefa.md) | O selo de pontos no cartão, o campo Pontos no painel da tarefa e no modal "Nova tarefa" | | É a base: o membro vê e informa o número |
| [2. Totalizador no pé da coluna](parte-2-totalizador-no-pe-da-coluna.md) | Até 3 cálculos sobre Pontos no pé de cada coluna, configurados no próprio pé, e "Mostrar cálculos" na engrenagem "Mais opções" | Tarefas 1 e 3 do card "[G10] Totalizadores nas tabelas e no kanban de itens" (https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE640FBDEA2BCF4EB592DA7E278AEF1): a chave `totais` da visualização e o Mínimo e o Máximo de Pontos | Soma e média pela análise de tarefas que já existe; mínimo e máximo pedem 2 medidas novas nela |
| [3. Pontos na tabela e na visualização](parte-3-pontos-na-tabela-e-na-visualizacao.md) | A coluna Pontos na tabela e Pontos na lista de campos e na ordenação da "Nova Visualização" | | Fecha o épico: a visualização que ordena por pontos |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Os pontos de uma tarefa são um número inteiro a partir de 0. A tarefa sem número informado tem 0 pontos. | Tarefa criada sem preencher Pontos: 0 pontos. | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. O selo de pontos e o total da coluna têm nome acessível ("Pendente: Soma · Pontos, 17"). |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |
