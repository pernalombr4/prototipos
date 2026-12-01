# 2. Timesheet da equipe

**Objetivo:** quem tem "Ver o timesheet da equipe" vê, numa tabela, o tempo de cada pessoa no período, contra a
jornada, e abre o timesheet de cada uma.

**Depende de:** 1. Permissões no cargo; épico "Página Timesheet: Meu timesheet" (a página, a grade e o filtro de
período).

**Onde vale:** Tarefas › Timesheet, aba "Timesheet da equipe".

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. No menu, Tarefas › Timesheet; depois, a aba
"Timesheet da equipe". "Papel" em "Membro sem as permissões" mostra o estado sem acesso.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN370 | A jornada de uma pessoa numa coluna ou num período é a soma da jornada de cada dia, igual à jornada da grade de Meu timesheet. | Semana de seg a dom, com 8h de seg a sex: 40h. | Obrigatório |

## Acesso (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF370 | Quando quem não cumpre a RN440 abre a aba "Timesheet da equipe", o sistema deve mostrar o estado "Sem acesso ao timesheet da equipe", com o nome da permissão que falta. | "Papel" em "Membro sem as permissões": a aba mostra "Sem acesso ao timesheet da equipe" e "Ver o tempo de outras pessoas exige a permissão "Ver o timesheet da equipe" no seu cargo.", sem tabela e sem filtros de pessoa. | Essencial | Obrigatório |

## Tabela da equipe (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF371 | Quando quem cumpre a RN440 abre a aba, o sistema deve mostrar a tabela com 1 linha por pessoa da equipe (RN443) e o cabeçalho "Pessoas (n)". | Com 6 pessoas na equipe, o cabeçalho diz "Pessoas (6)", e Gustavo, leitor, não tem linha. | Essencial | Obrigatório |
| RF372 | Cada linha deve mostrar o avatar, o nome, a jornada do período abaixo do nome (RN370) e o botão "Abrir". | Linha de Caio na semana, com 8h de seg a sex: "Caio Mendes", "40h" abaixo e "Abrir". | Essencial | Obrigatório |
| RF373 | Enquanto a pessoa da linha tem timer rodando, a linha deve mostrar o marcador de timer rodando ao lado do nome, com a dica "Rodando agora: <tarefa>". | Débora com o timer em "Atualizar planilha de horas faturáveis do cliente Gama": a dica diz "Rodando agora: Atualizar planilha de horas faturáveis do cliente Gama". | Importante | Desejável |
| RF374 | As colunas da tabela devem seguir o período escolhido, com a regra de colunas da grade de Meu timesheet: 1 por dia até 14 dias, 1 por semana até 93 dias e 1 por mês acima disso. | Semana: 1 coluna por dia; mês: 1 por semana ("SEM. 1" a "SEM. 5"); ano: 1 por mês. | Essencial | Obrigatório |
| RF375 | Cada célula deve mostrar o tempo da pessoa na coluna, "0h" sem tempo, e a barra do tempo contra a jornada da coluna (RN370). | Caio com 6h na terça de 8h: "6h" e a barra em 75%. Sem tempo na quarta: "0h" e a barra vazia. | Essencial | Obrigatório |
| RF376 | A coluna Total deve mostrar o total da pessoa no período e a barra contra a jornada do período (RN370). | Caio com 38h na semana de 40h: "38h" e a barra em 95%. | Essencial | Obrigatório |
| RF377 | Quando o tempo passa da jornada, a célula e o Total devem mostrar a barra em destaque de alerta, e o Total também o número. | Débora com 9h na segunda de 8h: a barra da segunda fica em alerta. | Importante | Obrigatório |
| RF378 | Clicar na linha, apertar Enter com a linha em foco ou clicar em "Abrir" deve abrir o timesheet da pessoa. | Clique em "Caio Mendes" abre "Timesheet de Caio Mendes". | Essencial | Obrigatório |

## Filtros da aba (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF379 | O filtro de período e as setas de Meu timesheet devem valer na aba da equipe, na tabela e na pessoa aberta. | "Mês passado" na equipe mostra novembro na tabela; aberta a pessoa, a grade dela mostra novembro. | Essencial | Obrigatório |
| RF380 | O filtro "Pessoa" deve listar cada pessoa da equipe com caixa de marcar e mostrar na tabela só as marcadas; sem marcação, mostra cada pessoa da equipe. | 2 pessoas marcadas: o filtro diz "Pessoa (2)" e a tabela tem 2 linhas. 1 marcada: o filtro diz o nome dela. | Importante | Desejável |
| RF381 | O filtro "Faturável" ("Todos", "Somente faturáveis", "Somente não faturáveis") deve restringir os tempos da tabela aos lançamentos do tipo escolhido. | "Somente faturáveis": cada célula e cada Total somam só lançamentos faturáveis. | Importante | Obrigatório |
| RF382 | "Exibir" › "Ocultar fins de semana" deve tirar sábado e domingo da tabela quando as colunas são dias. | Semana com a opção marcada: 5 colunas de dia. | Desejável | Opcional |

## Pessoa aberta (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF383 | Com a pessoa aberta, a 1ª linha do conteúdo deve mostrar "Voltar para a equipe", o avatar e "Timesheet de <nome>", e o filtro "Pessoa" sai da faixa. | Caio aberto: "Voltar para a equipe", avatar CM e "Timesheet de Caio Mendes", acima da grade. | Essencial | Obrigatório |
| RF384 | Abaixo, o sistema deve mostrar a grade de Meu timesheet com os lançamentos da pessoa aberta, no mesmo período, com os filtros "Faturável", ordem e "Exibir". | A grade de Caio mostra as linhas das tarefas dele e, aberta a linha, os lançamentos dele. | Essencial | Obrigatório |
| RF385 | Se quem abriu a pessoa não tem "Registrar tempo por outras pessoas", a grade deve abrir só para leitura: célula sem digitação, sem "Adicionar tarefa", sem play e sem as ações que alteram lançamento. | Membro só com "Ver o timesheet da equipe": clicar na célula de Caio não abre edição. | Essencial | Obrigatório |
| RF386 | O nome da tarefa na grade da pessoa aberta deve abrir o painel da tarefa por cima da página. | Clique em "Conferir notas fiscais de entrada" abre o painel da tarefa. | Importante | Desejável |
| RF387 | "Voltar para a equipe" deve voltar à tabela com o período e os filtros que estavam. | Com "Mês passado", voltar mostra a tabela de novembro. | Importante | Obrigatório |
| RF388 | Quando a pessoa troca de aba, o sistema deve fechar a pessoa aberta. | Caio aberto, ir a Meu timesheet e voltar mostra a tabela da equipe. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P5 | O que sai em Exportar na aba da equipe: o tempo de cada pessoa da tabela, a grade da pessoa aberta ou o mesmo arquivo de Meu timesheet? No protótipo, o botão só mostra o aviso. | Produtos | Conteúdo do arquivo e uma rota de extração da equipe |
| P6 | Em que ordem vêm as pessoas na tabela? No protótipo, vêm na ordem de cadastro. | Produtos | Ordenação da tabela |
| P7 | Quem vê a equipe mas não vê a tarefa (sem vínculo e sem a permissão de ler tarefas rápidas) abre o painel pelo nome da tarefa na grade? | Produtos e dev do back | RF386 abre em leitura, mostra só o nome ou não abre |
| P8 | A pessoa que saiu do workspace continua na tabela nos períodos em que tem tempo? | Produtos | Linha da pessoa inativa e RN443 |
