# 4. Tempo na tarefa concluída

**Objetivo:** quem registra na tarefa lança, corrige e exclui o próprio tempo depois que a tarefa é concluída.

**Depende de:** 1. Timer na tarefa; 2. Lançamento digitado, edição e exclusão; o card "[TAREFAS RÁPIDAS] Tarefa
concluída abre em modo leitura, com o que foi preenchido", que abre a concluída em modo leitura com o aviso de quem
concluiu.

**Onde vale:** o painel da tarefa rápida concluída, de cada tipo (a tarefa manual e as criadas pelo Spaceflow), e o
campo "Tarefa" do painel "Registrar tempo" da barra do topo.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Na barra de baixo, "Fase" em "MVP" e "Abrir exemplo"
em "Concluída: formulário do Spaceflow" ou "Concluída: tarefa manual"; clique no total do campo "Tempo registrado".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN091 | Numa tarefa rápida concluída, o tempo registrado continua aceitando lançamento, edição e exclusão, conforme RN134 e RN135. É a exceção à regra que deixa a tarefa concluída só ser reaberta. | Em "Validar dados do contrato de locação", concluída, Bruna lança 20m de revisão; o resto da tarefa continua em leitura. | Obrigatório |

## O campo na concluída (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF091 | Quando quem registra na tarefa (RN134) abre o painel "Tempo registrado" de uma tarefa concluída, o sistema deve mostrar o aviso "A tarefa está concluída. O tempo continua aberto para registro e correção." acima do formulário (RN091). | "Validar dados do contrato de locação" mostra o aviso, o formulário e a lista. | Essencial | Obrigatório |
| RF092 | Na tarefa concluída, o sistema deve aceitar o lançamento digitado da pessoa, conforme RN091. | "20m" salvo na concluída: o total sobe 20m, e o lançamento aparece no grupo da pessoa. | Essencial | Obrigatório |
| RF093 | Na tarefa concluída, o sistema deve aceitar a edição e a exclusão do lançamento da pessoa, conforme RN091. | O ⋮ do lançamento de Bruna em "Enviar relatório mensal de chamados" abre "Editar" e "Excluir", e os 2 gravam. | Essencial | Obrigatório |
| RF094 | Na tarefa concluída, o botão "Iniciar" do campo deve iniciar o timer da pessoa (RN131, RN133). | "Iniciar" em "Enviar relatório mensal de chamados" mostra "Parar" e o relógio. | Desejável | Desejável |
| RF095 | O campo deve ficar aberto na tarefa concluída de cada tipo: a manual e as criadas pelo Spaceflow. | "Enviar relatório mensal de chamados" (manual) e "Validar dados do contrato de locação" (formulário do Spaceflow) aceitam lançamento. | Essencial | Obrigatório |
| RF096 | O campo "Tarefa" do painel "Registrar tempo" deve listar também as tarefas concluídas em que a pessoa registra (RN134), com o ícone de concluída. | A busca "Validar" no painel do topo mostra "Validar dados do contrato de locação" com o ícone de concluída. | Importante | Desejável |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI091 | Rotas que gravam, editam e excluem lançamento <a definir> | Devem aceitar lançamento em tarefa concluída (RN091), enquanto a gravação dos outros campos da tarefa concluída continua recusada, como hoje. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P91 | A tarefa concluída aceita timer, ou só lançamento digitado? O protótipo deixa iniciar o timer; o aviso fala em "registro e correção". | Produtos | RF094 sai ou fica |
| S91 | Registrar, editar ou excluir tempo na concluída não muda o status, a data de conclusão nem quem concluiu. | Produtos | Requisito novo se a conclusão tiver de mudar |
