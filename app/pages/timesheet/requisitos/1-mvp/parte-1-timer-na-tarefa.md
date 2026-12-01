# 1. Timer na tarefa

**Objetivo:** a pessoa liga e para o timer na tarefa rápida aberta, troca de tarefa sem perder o tempo marcado e vê o
tempo de cada pessoa na tarefa.

**Onde vale:** Tarefas > Rápidas, painel da tarefa, aba Tarefa, seção "Detalhes da tarefa", em cada tarefa rápida,
inclusive a criada pelo Spaceflow (RN140).

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Na barra de baixo, "Fase" em "MVP"; "Abrir exemplo"
abre a tarefa de cada caso ("Sem nenhum tempo registrado", "Com tempo de 2 pessoas", "Timer de outra pessoa rodando",
"Tarefa sem vínculo com você"); "Papel" troca entre owner, membro e Leitor.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | O total da tarefa é a soma das durações dos lançamentos dela, de cada pessoa, mais o tempo corrido de cada timer rodando nela. | Bruna com 6h 35m e Débora com 1h na tarefa, mais o timer de Débora rodando há 10m: total 7h 45m. | Obrigatório |

## O campo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | Em "Detalhes da tarefa", o sistema deve mostrar o campo "Tempo registrado" na linha da Prioridade, cada um com metade da largura da linha. | O campo aparece à direita de Prioridade; numa tela estreita, os 2 ficam um embaixo do outro. | Essencial | Obrigatório |
| RF002 | Enquanto a tarefa não tem lançamento nem timer rodando da pessoa, o campo deve mostrar o botão "Iniciar" e o texto "Nenhum tempo registrado". | "Preencher dados do novo fornecedor" mostra "Iniciar" e "Nenhum tempo registrado". | Essencial | Obrigatório |
| RF003 | Enquanto a tarefa tem lançamento, o campo deve mostrar o total da tarefa (RN001) e a quantidade de lançamentos. | "Revisar contrato de fornecimento da Alfa Embalagens" mostra o total e "4 lançamentos". | Essencial | Obrigatório |
| RF004 | Enquanto o timer da pessoa roda na tarefa, o campo deve mostrar o botão "Parar" e o relógio do timer, em horas, minutos e segundos. | Depois de "Iniciar", o campo mostra "Parar" e "0:00:05", que avança a cada segundo. | Essencial | Obrigatório |
| RF005 | Quando a pessoa clica no total do campo, o sistema deve abrir o painel "Tempo registrado", com o "Total da tarefa" e a lista "Lançamentos". | O painel abre abaixo do campo, com "Total da tarefa 7h 35m". | Essencial | Obrigatório |

## Iniciar e parar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF006 | Quando a pessoa clica em "Iniciar", o sistema deve iniciar o timer dela na tarefa, conforme RN131 e RN133. | O campo passa a "Parar" e ao relógio; o timer da barra do topo mostra o mesmo relógio. | Essencial | Obrigatório |
| RF007 | Quando a pessoa clica em "Parar", o sistema deve gravar o timer como lançamento (RN138) e mostrar o aviso "<duração> registrados em "<tarefa>".". | Timer de 25 minutos parado: "25m registrados em "Preencher dados do novo fornecedor".", e o total passa a 25m. | Essencial | Obrigatório |
| RF008 | Quando a pessoa inicia o timer numa tarefa com o timer dela rodando em outra, o sistema deve gravar o timer anterior (RN132) e mostrar o aviso "Timer de "<tarefa anterior>" parado: <duração> registrados." com "O timer agora conta para "<tarefa nova>".". | Timer em "Preencher dados do novo fornecedor" há 12m; "Iniciar" em "Revisar contrato de fornecimento da Alfa Embalagens": o aviso diz "Timer de "Preencher dados do novo fornecedor" parado: 12m registrados.". | Essencial | Obrigatório |
| RF009 | Quando a pessoa clica em "Desfazer" no aviso da troca, o sistema deve apagar o lançamento gravado na troca e voltar a contar o timer anterior desde o início original. | Depois do Desfazer, o timer roda em "Preencher dados do novo fornecedor" com o relógio que tinha antes, e a outra tarefa fica sem timer. | Essencial | Obrigatório |
| RF010 | O timer deve continuar contando quando a pessoa fecha o painel da tarefa, troca de tela ou recarrega a página. | Timer iniciado, página recarregada 2 minutos depois: o relógio mostra 0:02:00 ou mais. | Essencial | Obrigatório |
| RF011 | Quando a tarefa é concluída com timer rodando nela, o sistema deve gravar cada timer (RN142) e mostrar "Tarefa concluída." com "O timer que estava rodando nela foi parado e registrado." (ou "Os <n> timers que estavam rodando nela foram parados e registrados."). | "Concluir tarefa" em "Atualizar planilha de horas faturáveis do cliente Gama", com o timer de Débora rodando: o lançamento de Débora aparece na lista. | Essencial | Obrigatório |

## Lançamentos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF012 | A lista "Lançamentos" deve agrupar os lançamentos por pessoa, com o nome e o total dela; o grupo de quem abriu vem primeiro, e os outros, do maior total para o menor. | Em "Revisar contrato de fornecimento da Alfa Embalagens": Bruna Tavares primeiro, depois Débora Lins. | Essencial | Obrigatório |
| RF013 | Quando a lista abre com lançamentos de 2 ou mais pessoas, cada grupo deve vir fechado; com 1 pessoa, o grupo vem aberto. | Com Bruna e Débora, os 2 grupos vêm fechados; numa tarefa só com Bruna, o grupo dela vem aberto. | Importante | Obrigatório |
| RF014 | Cada lançamento deve mostrar a origem (RN139), a data, o horário de início e fim, a nota, a marca de Faturável e a duração, do mais recente ao mais antigo. | Linha "30 de nov. · 09:00-10:35", nota "Leitura das cláusulas 1 a 8", marca de Faturável e "1h 35m"; o ícone de origem diz "Registrado pelo timer". | Essencial | Obrigatório |
| RF015 | Enquanto um timer roda na tarefa, o grupo da pessoa dona do timer deve mostrar a linha "Rodando agora" com o relógio. | Em "Atualizar planilha de horas faturáveis do cliente Gama", o grupo de Débora mostra "Rodando agora" e o relógio avançando. | Importante | Obrigatório |
| RF020 | Enquanto o timer da pessoa roda na tarefa, o total do grupo dela deve somar o tempo corrido do timer. | Débora com 1h gravada e o timer rodando há 10m: o grupo dela mostra 1h 10m. | Importante | Obrigatório |
| RF016 | Enquanto a tarefa não tem lançamento nem timer rodando, a lista deve mostrar "Nenhum tempo registrado nesta tarefa.". | "Preencher dados do novo fornecedor" mostra o texto. | Importante | Obrigatório |

## Quem registra (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF017 | Se a pessoa não registra tempo na tarefa (RN134), o sistema deve mostrar o botão "Iniciar" desabilitado, com a dica "Somente o criador, o Responsável e os colaboradores registram tempo nesta tarefa.". | Bruna como membro em "Conferir notas fiscais de entrada": "Iniciar" fica visível e desabilitado, com a dica. | Essencial | Obrigatório |
| RF018 | Se a pessoa não registra tempo na tarefa (RN134), o painel "Tempo registrado" deve mostrar os lançamentos (RN137) e o aviso "Somente o criador, o Responsável e os colaboradores registram tempo nesta tarefa." no lugar do registro. | O painel abre com o aviso de cadeado e a lista, sem formulário. | Essencial | Obrigatório |
| RF019 | Se a pessoa é do tipo Leitor (RN136), o painel "Tempo registrado" deve mostrar o aviso "Seu tipo de membro permite apenas leitura. Registrar tempo exige outro tipo de membro." no lugar do registro. | Leitor abre "Revisar contrato de fornecimento da Alfa Embalagens": vê o total, a lista e o aviso. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI001 | Timer rodando, guardado no back como lançamento sem fim <a definir> | Cada tela que mostra o timer deve ler o timer do back, não do navegador: o campo e a barra do topo mostram 1 timer só por pessoa (RN131), em cada aba e aparelho. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | A pessoa que deixa de ser Responsável ou colaboradora com o timer rodando na tarefa: o timer continua até ela parar? | Produtos | Requisito novo de parada do timer |
| S1 | A conclusão para os timers por qualquer caminho: o painel, o quadro, a mudança de status, a API e o Spaceflow. | Produtos e dev do back | RF011 vale também fora do painel |
