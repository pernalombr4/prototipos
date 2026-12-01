# 3. Timer no topo e lançamento sem tarefa

**Objetivo:** a pessoa liga, vê e para o timer de qualquer tela do workspace, com ou sem tarefa, registra tempo sem
tarefa e confere o que lançou hoje.

**Depende de:** 1. Timer na tarefa; 2. Lançamento digitado, edição e exclusão.

**Onde vale:** a barra do topo de cada tela do workspace, entre "Suporte" e o sino, e o painel "Registrar tempo" que
abre dali.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Na barra de baixo, "Fase" em "MVP". O botão do
cronômetro fica no topo, à esquerda do sino.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN061 | O tempo de hoje da pessoa é a soma dos lançamentos dela que começaram hoje (RN141), com e sem tarefa, mais o tempo corrido do timer dela. | Lançamento de 40m hoje e timer rodando há 10m: "Hoje: 50m". | Obrigatório |

## O botão e o relógio (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF061 | Enquanto a pessoa não tem timer rodando, a barra do topo deve mostrar o botão do cronômetro, com a dica "Registrar tempo", entre "Suporte" e o sino, em cada tela do workspace. | O botão aparece em Tarefas > Rápidas e em Início, na mesma posição. | Essencial | Obrigatório |
| RF062 | Quando a pessoa clica no botão do cronômetro, o sistema deve abrir o painel "Registrar tempo". | O painel abre abaixo do botão, alinhado à direita. | Essencial | Obrigatório |
| RF063 | Enquanto o timer da pessoa roda, a barra do topo deve mostrar o relógio do timer e o botão ■ "Parar timer" no lugar do cronômetro. | Timer iniciado na tarefa: o topo mostra "0:00:05" e o ■. | Essencial | Obrigatório |
| RF064 | Quando a pessoa clica no ■, o sistema deve gravar o timer (RN138) sem abrir o painel e mostrar "<duração> registrados em "<tarefa>".". | Timer sem tarefa parado depois de 30m: "30m registrados em "Sem tarefa".". | Essencial | Obrigatório |
| RF065 | Quando a pessoa para o mouse sobre o relógio, o sistema deve mostrar o nome da tarefa do timer (ou "Sem tarefa") e "Hoje: <duração>" (RN061). | Hover no relógio: "Preencher dados do novo fornecedor" e "Hoje: 45m". | Desejável | Desejável |
| RF066 | Quando a pessoa clica no relógio, o sistema deve abrir o painel "Registrar tempo". | O painel abre com o timer rodando no topo do formulário. | Essencial | Obrigatório |
| RF067 | O timer do topo e o campo "Tempo registrado" da tarefa devem mostrar o timer único da pessoa (RN131). | Timer iniciado no campo aparece no topo; parado pelo ■ do topo, o campo volta a "Iniciar". | Essencial | Obrigatório |

## O painel "Registrar tempo" (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF068 | O painel deve mostrar o título "Registrar tempo", "Hoje: <duração>" (RN061), o formulário de lançamento do campo "Tempo registrado" e a lista "Lançamentos de hoje". | Bruna com 40m lançados hoje e sem timer: "Hoje: 40m". | Essencial | Obrigatório |
| RF069 | O formulário do painel deve ter o campo "Tarefa", com "Sem tarefa" como 1ª opção, a busca "Buscar tarefa rápida" e as tarefas em que a pessoa registra (RN134). | Bruna como membro não vê "Conferir notas fiscais de entrada" na lista; como owner, vê. | Essencial | Obrigatório |
| RF070 | Quando a pessoa clica em "Iniciar timer" no painel, o sistema deve iniciar o timer na tarefa escolhida, ou sem tarefa com "Sem tarefa", com a nota e o "Faturável" preenchidos. | "Sem tarefa" e "Iniciar timer": o topo mostra o relógio, e o hover diz "Sem tarefa". | Essencial | Obrigatório |
| RF071 | Enquanto o timer da pessoa roda, o painel deve mostrar acima da duração o relógio, o nome da tarefa e o botão "Parar timer", no lugar do botão "Iniciar timer". | Painel aberto com o timer em "Sem tarefa": a faixa mostra "0:01:10", "Sem tarefa" e "Parar timer", e o botão "Iniciar timer" some. | Essencial | Obrigatório |
| RF073 | Quando a pessoa salva um lançamento com "Sem tarefa", o sistema deve gravar o lançamento sem tarefa (RN146) e mostrar "<duração> registrados em "Sem tarefa".". | "30m" com a nota "Reunião de equipe" e "Sem tarefa": o lançamento entra em "Lançamentos de hoje" com "Sem tarefa". | Essencial | Obrigatório |
| RF074 | O campo "Tarefa" do painel deve ter, no rodapé da lista, o botão "+ Nova tarefa", que abre o formulário de criação da tarefa rápida com o texto buscado como nome e, depois de criar, deixa a tarefa nova escolhida. | Busca "Cotação de frete", sem resultado: "+ Nova tarefa" abre a criação com o nome "Cotação de frete"; criada, a tarefa fica escolhida, e o painel continua aberto. | Desejável | Desejável |
| RF075 | Se a pessoa é do tipo Leitor (RN136), o painel deve mostrar "Seu tipo de membro permite apenas leitura. Registrar tempo exige outro tipo de membro." no lugar do formulário. | Leitor abre o painel: vê o aviso e "Lançamentos de hoje" vazio. | Essencial | Obrigatório |

## Lançamentos de hoje (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF076 | A lista "Lançamentos de hoje" deve mostrar os lançamentos da pessoa que começaram hoje (RN141), do mais recente ao mais antigo, com a origem (RN139), a tarefa (ou "Sem tarefa"), o horário, a nota, a marca de Faturável e a duração. | Bruna, hoje: "Atualizar planilha de horas faturáveis do cliente Gama", "08:30-09:10", "40m". | Essencial | Obrigatório |
| RF077 | Enquanto a pessoa não tem lançamento hoje, a lista deve mostrar "Nenhum tempo registrado hoje.". | Pessoa sem lançamento hoje vê o texto. | Importante | Obrigatório |
| RF078 | Quando a pessoa clica em "Retomar" num lançamento, o sistema deve iniciar um timer novo na mesma tarefa (ou sem tarefa), com a nota e o "Faturável" do lançamento, sem alterar o lançamento. | "Retomar" no lançamento de 40m: o timer começa do zero na mesma tarefa, e o lançamento de 40m continua na lista. | Essencial | Obrigatório |
| RF072 | Quando a pessoa clica em "Retomar" com o timer dela rodando, o sistema deve gravar o timer anterior (RN132) e mostrar o aviso "Timer de "<tarefa anterior>" parado: <duração> registrados.", com "Desfazer". | Timer em "Sem tarefa"; "Retomar" no lançamento de "Atualizar planilha de horas faturáveis do cliente Gama": o aviso diz "Timer de "Sem tarefa" parado", e o Desfazer volta o timer sem tarefa. | Essencial | Obrigatório |
| RF079 | Se a pessoa não registra mais na tarefa do lançamento (RN134), o botão "Retomar" deve ficar desabilitado. | Lançamento numa tarefa de que Bruna saiu como colaboradora: "Retomar" desabilitado. | Importante | Obrigatório |
| RF080 | Quando a pessoa clica em "Excluir" num lançamento da lista, o sistema deve apagar o lançamento e mostrar "Lançamento de <duração> excluído." com "Desfazer". | O lançamento sai da lista, e "Hoje" cai na mesma duração. | Importante | Obrigatório |

## Outras abas e aparelhos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF081 | Quando o timer da pessoa inicia, para ou troca de tarefa numa aba ou aparelho, cada outra aba aberta da pessoa deve mostrar o novo estado no timer do topo e no campo "Tempo registrado", sem recarregar a página, em até <a definir> segundos. | 2 abas abertas; timer iniciado na aba 1: a aba 2 mostra o mesmo relógio no topo. | Essencial | Obrigatório |
| RF082 | Quando o timer da pessoa para ou troca de tarefa numa aba, cada outra aba aberta da pessoa deve mostrar o aviso da parada ou da troca que a aba de origem mostrou. | Troca de tarefa na aba 1: a aba 2 mostra "Timer de "<tarefa anterior>" parado: <duração> registrados.". | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI061 | Canal em tempo real de cada usuário, o mesmo do sino | Deve levar a cada aba aberta da pessoa o evento de timer iniciado, parado e trocado, com a tarefa, o início e a duração gravada <a definir>. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P61 | Em quantos segundos a outra aba precisa mostrar o novo estado do timer? | Produtos e dev do back | Número de RF081 |
| P62 | O aviso que chega na outra aba também traz o "Desfazer"? | Produtos | RF082 |
