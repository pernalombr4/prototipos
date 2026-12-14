# 1. Distribuir as tarefas sem responsável

**Objetivo:** o membro divide, num clique, as tarefas pendentes sem responsável entre os membros ativos de um grupo, confere a prévia e confirma.

**Onde vale:** Tarefas › Rápidas, na barra da tela, no quadro e em cada visualização em tabela; a janela Distribuir.

**Protótipo:** https://pernalombr4.github.io/prototipos/distribuicao-de-tarefas/. O botão "Distribuir" fica ao lado de "Todo o período"; "Ir para" › "Janela Distribuir", na barra do protótipo, abre a janela direto.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | Uma tarefa rápida é considerada sem responsável quando está Pendente e não tem responsável. | Tarefa Em andamento sem responsável fica fora. | Obrigatório |

## O botão Distribuir (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | A barra das Tarefas Rápidas deve mostrar o botão "Distribuir" logo depois do filtro de período ("Todo o período"). | O botão aparece no quadro e na tabela, com o ícone de sorteio. | Essencial | Obrigatório |
| RF002 | Ao passar o mouse ou o foco no botão "Distribuir", o sistema deve mostrar a dica "Distribuir tarefas sem responsável". | A dica aparece com o mouse e com o Tab. | Importante | Desejável |
| RF003 | Quando o membro clica em "Distribuir", o sistema deve abrir a janela "Distribuir tarefas sem responsável" com as tarefas sem responsável (RN001), sem considerar a busca nem os filtros da tela. | Exemplo: a busca mostra 3 tarefas e há 28 sem responsável; a janela trabalha com as 28. | Essencial | Obrigatório |
| RF004 | A descrição da janela, abaixo do título, deve dizer quantas tarefas entram: "<n> tarefas sem responsável entram na distribuição.". | Exemplo: "28 tarefas sem responsável entram na distribuição." | Importante | Obrigatório |
| RF005 | Se o workspace não tem tarefa sem responsável (RN001), a janela deve mostrar "Nenhuma tarefa pendente está sem responsável." e só o botão "Fechar". | Sem tarefa pendente sem responsável, a janela não mostra grupo, critério nem prévia. | Essencial | Obrigatório |

## Grupo e critério do sorteio (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF010 | A janela deve oferecer o campo "Grupo de membros" com os grupos de Gestão de Membros › Grupos, cada um com a quantidade de membros ativos (RN901). | Exemplo: "Embargos Brasil", "4 membros ativos". | Essencial | Obrigatório |
| RF011 | A ajuda do campo "Grupo de membros" deve dizer "Os grupos ficam em Gestão de Membros, aba Grupos.". | A ajuda aparece abaixo do campo. | Desejável | Desejável |
| RF012 | A janela deve oferecer o campo "Critério do sorteio" com "Revezamento" (RN902) e "Menos tarefas pendentes" (RN903), com "Revezamento" escolhido ao abrir. | A janela abre com "Revezamento"; a troca de critério atualiza a prévia. | Essencial | Obrigatório |
| RF013 | Cada opção do "Critério do sorteio" deve ter o "?" com a explicação do critério. | "Revezamento": "Os membros recebem 1 tarefa por vez, em ordem sorteada. A diferença entre eles é de no máximo 1 tarefa, e ninguém recebe 2 seguidas." "Menos tarefas pendentes": "Cada tarefa vai para o membro com menos tarefas pendentes, e ninguém recebe 2 seguidas. No empate, vai para quem recebeu há mais tempo." | Importante | Desejável |
| RF016 | A ajuda abaixo do campo "Critério do sorteio" deve mostrar a explicação do critério escolhido. | Trocar o critério troca a ajuda. | Importante | Desejável |
| RF014 | Se o grupo escolhido tem membro inativo, a janela deve dizer abaixo da prévia: "Fora do sorteio por estar inativo: <nomes>." (RN901). | Exemplo: grupo com 1 inativo; o nome aparece na frase, e a prévia não tem a linha dele. | Importante | Obrigatório |
| RF015 | Se o grupo escolhido não tem membro ativo, a prévia deve mostrar "Este grupo não tem membro ativo", com a orientação "Adicione membros ao grupo em Gestão de Membros, aba Grupos, ou escolha outro grupo.". | Exemplo: grupo "Plantão de fim de semana", sem membros. | Essencial | Obrigatório |
| RF017 | Enquanto o grupo escolhido não tem membro ativo, o botão de confirmar deve ficar desabilitado. | Nada se grava com esse grupo. | Essencial | Obrigatório |

## Prévia (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF020 | A janela deve mostrar a "Prévia", com cada membro ativo do grupo e quantas tarefas o membro recebe, pelo critério escolhido. | Exemplo: 28 tarefas, 8 membros ativos, "Revezamento": 4 membros com 4 tarefas e 4 com 3. | Essencial | Obrigatório |
| RF021 | Com "Menos tarefas pendentes", cada linha da prévia deve mostrar também as tarefas pendentes que o membro tem antes da distribuição: "<n> pendentes agora". | Exemplo: "3 pendentes agora" abaixo do nome. | Importante | Desejável |
| RF022 | O botão "Sortear de novo" deve sortear outra ordem e atualizar a prévia, mantendo o critério escolhido (RN902, RN903). | Com "Revezamento", outro membro recebe a tarefa a mais; a diferença continua de no máximo 1. | Importante | Desejável |
| RF023 | O sistema só deve gravar o responsável das tarefas quando o membro confirma a distribuição. | Fechar ou cancelar a janela deixa cada tarefa como estava. | Essencial | Obrigatório |

## Confirmar e desfazer (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF030 | O botão de confirmar deve dizer quantas tarefas entram na distribuição: "Distribuir <n> tarefas". | Exemplo: "Distribuir 28 tarefas". | Importante | Obrigatório |
| RF031 | Quando o membro confirma, o sistema deve gravar em cada tarefa o responsável que a prévia mostra. | Exemplo: a prévia dá 4 tarefas a Ana; depois de confirmar, Ana é a responsável de 4 das 28 tarefas. | Essencial | Obrigatório |
| RF032 | Depois de gravar, o aviso deve dizer "<n> tarefas distribuídas entre <m> membros." e "Cada responsável recebe o aviso de tarefa atribuída.". | Exemplo: "28 tarefas distribuídas entre 8 membros." | Importante | Obrigatório |
| RF033 | O aviso de sucesso deve ter a ação "Desfazer", que devolve a cada tarefa o responsável que a tarefa tinha antes da distribuição. | Depois de "Desfazer", as 28 tarefas voltam a ficar sem responsável, e o aviso diz "Distribuição desfeita.". | Importante | Desejável |
| RF034 | Cada membro que recebe tarefa deve receber o aviso de tarefa atribuída, como na atribuição de 1 tarefa. | Exemplo: Ana recebe o aviso das 4 tarefas dela. | Importante | Desejável |
| RF035 | Depois de gravar, cada tarefa que recebeu responsável deve ficar em destaque na lista por 2 s. | Os cartões do quadro e as linhas da tabela distribuídos ganham o destaque. | Desejável | Opcional |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P3 | Quem pode usar o "Distribuir": todo membro que vê as Tarefas Rápidas ou só quem pode alterar o responsável de cada tarefa? | Produtos | RF001 e RF003 ganham a condição de permissão |
| P4 | Se outra pessoa atribui uma das tarefas depois que a janela abriu, a confirmação troca o responsável ou pula a tarefa? | Produtos | RF031 |
| P5 | O aviso de tarefa atribuída sai 1 por tarefa ou 1 por membro, com o total? | Produtos | RF034 |
| S1 | A janela considera só as tarefas sem responsável que o membro pode ver. | Back-end | RF003 |
