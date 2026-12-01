# Épico: Timesheet nas tarefas rápidas (MVP)

**O que é:** a pessoa registra o tempo que trabalha em cada tarefa rápida: liga e para o timer no campo "Tempo
registrado" da tarefa ou no timer da barra do topo, digita o tempo que não marcou e corrige o que lançou. O tempo
continua aberto na tarefa concluída, e o arquivo do "Relatório Padrão" de Tarefas Rápidas traz a soma do tempo de cada
tarefa. Tudo aqui é back-end novo: hoje o ENSPACE não tem registro de tempo em nenhuma entidade, rota ou tela.

**Onde vale:** Tarefas > Rápidas (painel da tarefa e extração do relatório) e a barra do topo de cada tela do
workspace.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Na barra de baixo, que é do protótipo: "Fase" em
"MVP" mostra só o que este épico entrega; "Abrir exemplo" abre a tarefa de cada caso; "Papel" troca entre owner,
membro e Leitor. O relógio do protótipo é quinta, 03/12/2026, 10h40. Os textos nos 3 idiomas estão no protótipo
(alternador PT, EN e ES).

**Fora do escopo:**
- lançar, editar e excluir o tempo de outra pessoa, e o campo "Registrar para" (épico "Timesheet da equipe e lançar por outra pessoa");
- a página Timesheet e o botão "Abrir meu timesheet" do painel do topo (épico "Página Timesheet: Meu timesheet");
- a tag de tempo no cartão do quadro e a coluna "Tempo registrado" na tabela de Tarefas Rápidas;
- o aviso de timer esquecido e o aviso de horário sobreposto;
- jornada de trabalho, envio e aprovação;
- tags de lançamento, taxa por hora e mais de 1 timer rodando por pessoa;
- as Tarefas Agendadas do fluxo da categoria.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Timer na tarefa](parte-1-timer-na-tarefa.md) | O campo "Tempo registrado" no painel da tarefa, com Iniciar e Parar, 1 timer por pessoa com aviso e Desfazer na troca, os lançamentos agrupados por pessoa, quem registra e a conclusão que para o timer | | É a base: cria o lançamento e o timer que as outras partes usam |
| [2. Lançamento digitado, edição e exclusão](parte-2-lancamento-digitado-edicao-e-exclusao.md) | O formulário do campo: duração ou horário, leitura antes de salvar, nota e Faturável; editar e excluir o próprio lançamento | 1 | Usa o lançamento da parte 1; o timer funciona sem o formulário |
| [3. Timer no topo e lançamento sem tarefa](parte-3-timer-no-topo-e-lancamento-sem-tarefa.md) | O timer na barra do topo, com ou sem tarefa, o painel "Registrar tempo" com os lançamentos de hoje e o timer igual em cada aba aberta | 1 e 2 | Reaproveita o timer da parte 1 e o formulário da parte 2 |
| [4. Tempo na tarefa concluída](parte-4-tempo-na-tarefa-concluida.md) | O campo aberto na tarefa concluída para lançar, corrigir e excluir o próprio tempo | 1 e 2; o card "[TAREFAS RÁPIDAS] Tarefa concluída abre em modo leitura, com o que foi preenchido" | Espera o card que abre a concluída em modo leitura |
| [5. Coluna Timesheet na extração](parte-5-coluna-timesheet-na-extracao.md) | A coluna "Timesheet (horas)" no arquivo do "Relatório Padrão", com a soma do tempo de cada tarefa | 1 | Pede só o lançamento da parte 1 e mexe no gerador do relatório, no back |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN131 | Cada pessoa tem no máximo 1 timer rodando no workspace. | Bruna com o timer em "Preencher dados do novo fornecedor" não tem outro timer rodando. | Obrigatório |
| RN132 | Iniciar um timer com outro rodando grava o timer anterior como lançamento, com o fim no momento da troca. | Timer em A desde 10h00; às 10h40, Bruna inicia em B: A ganha o lançamento de 10h00 a 10h40, e o timer passa a contar em B. | Obrigatório |
| RN133 | O timer é de quem o inicia: ninguém inicia o timer de outra pessoa. | Bruna, owner, inicia só o próprio timer, em qualquer tarefa. | Obrigatório |
| RN134 | Só registram tempo numa tarefa rápida o criador dela, o Responsável, cada colaborador e o owner do workspace. | Em "Conferir notas fiscais de entrada", criada e atribuída a Fernanda, Bruna como membro não registra; como owner, registra. | Obrigatório |
| RN135 | Cada pessoa registra, edita e exclui só os próprios lançamentos. | Bruna não edita o lançamento de Débora na mesma tarefa, nem como owner. | Obrigatório |
| RN136 | O membro do tipo Leitor vê os lançamentos e não registra tempo. | O Leitor abre a tarefa e vê o tempo de cada pessoa, sem Iniciar nem formulário. | Obrigatório |
| RN137 | Quem abre uma tarefa rápida vê os lançamentos de cada pessoa nela. | Bruna sem vínculo com a tarefa vê os lançamentos de Fernanda nela. | Obrigatório |
| RN138 | O timer parado grava no mínimo 1 minuto. | Timer iniciado e parado depois de 20 segundos grava 1m. | Obrigatório |
| RN139 | Cada lançamento tem 1 origem: "Registrado pelo timer", quando nasce do timer, ou "Digitado", quando nasce do formulário. O lançamento cuja duração, horário ou tarefa muda depois de gravado passa a "Editado depois de gravado". | Lançamento do timer de 1h 35m corrigido para 1h 50m: origem "Editado depois de gravado". | Obrigatório |
| RN140 | Cada tarefa rápida aceita tempo, inclusive a criada pelo Spaceflow. | "Preencher dados do novo fornecedor", criada pelo Spaceflow "Cadastro de fornecedor", tem o campo "Tempo registrado". | Obrigatório |
| RN141 | Um lançamento pertence ao dia em que começa. | Timer de 23h30 de quarta até 00h20 de quinta: o lançamento é de quarta. | Obrigatório |
| RN142 | Concluir uma tarefa rápida para cada timer rodando nela, de cada pessoa, e grava o tempo de cada um como lançamento. | Débora com o timer rodando em "Atualizar planilha de horas faturáveis do cliente Gama"; a tarefa é concluída: o timer de Débora vira lançamento. | Obrigatório |
| RN143 | A duração digitada é lida assim: unidade ("1h 30m", "1,5h", "1.5h", "45m", "30s", "1 hora e 20 minutos"), relógio ("1:30", "2:10:30") ou número solto, que vale horas ("1,5" é 1h 30m; "90" é 90h). | "1:30", "1,5h" e "1,5" valem 1h 30m; "45m" vale 45 minutos. | Obrigatório |
| RN144 | Um lançamento pode ter data passada, de hoje ou futura. | Na quinta, 03/12, Bruna lança 2h na sexta, 04/12. | Obrigatório |
| RN145 | Um lançamento só pode ser gravado com o fim depois do início. | Início 11h00 e fim 10h00: recusado. | Obrigatório |
| RN146 | Um lançamento pode não ter tarefa. | Bruna lança 30m de "Reunião de equipe" sem tarefa. | Obrigatório |
| RN147 | Cada workspace aceita tempo, sem limite de uso. | Workspace de qualquer plano tem o campo e o timer. | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Lançamento | Um período de tempo de 1 pessoa, com ou sem tarefa: data, início, fim, nota, Faturável e origem | linha em "Lançamentos" e em "Lançamentos de hoje" |
| Timer | A contagem de tempo em andamento de 1 pessoa; vira lançamento quando para | "Iniciar timer", "Parar timer" |
| Faturável | Marca do lançamento que entra na conta do cliente | "Faturável" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P131 | O limite de 1 timer vale por workspace ou para a pessoa em todos os workspaces dela? | Produtos | RN131 e a troca de timer entre workspaces |
| P132 | Mudar só a nota ou o Faturável marca o lançamento como "Editado depois de gravado"? O protótipo marca em qualquer alteração; a regra escrita fala em duração, horário ou tarefa. | Produtos | RN139 |
| P133 | O que acontece com os lançamentos e com o timer rodando quando a tarefa vai para a lixeira, é arquivada ou é excluída de vez? | Produtos | Requisito novo nas partes 1 e 5 |
