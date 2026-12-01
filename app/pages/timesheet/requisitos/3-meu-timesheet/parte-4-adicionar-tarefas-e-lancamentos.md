# 4. Adicionar tarefas e lançamentos

**Objetivo:** a pessoa põe na grade a tarefa que ainda não tem tempo no período, cria a tarefa que falta sem sair da
página e faz mais um lançamento num dia sem mexer no total da célula.

**Depende de:** 1. Grade da semana.

**Onde vale:** a grade da aba "Meu timesheet", na visão por dia.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet, Fase "Fase 2", menu Tarefas › Timesheet: o botão
"Adicionar tarefa" abaixo da grade, a grade vazia em "Próxima semana" e o relógio com + no hover da célula.

## Adicionar tarefa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF255 | Abaixo da grade, o botão "Adicionar tarefa" deve abrir a lista de tarefas, com a busca "Buscar tarefa rápida". | O clique em "Adicionar tarefa" abre a lista com o cursor na busca. | Essencial | Obrigatório |
| RF256 | A lista deve mostrar as tarefas rápidas que ainda não estão na grade e em que a pessoa é criadora, Responsável ou colaboradora; para o owner, cada tarefa do workspace que não está na grade. | Bruna, owner, vê "Preencher dados do novo fornecedor", que não tem linha na grade. | Essencial | Obrigatório |
| RF257 | A escolha de uma tarefa deve pôr a linha da tarefa na grade, sem tempo, e fechar a lista. | A linha nova mostra "-" em cada dia e o ▶. | Essencial | Obrigatório |
| RF258 | Se a busca não acha tarefa, a lista deve mostrar "Nenhuma tarefa encontrada." | Buscar "xyz" mostra o texto. | Importante | Obrigatório |
| RF259 | O rodapé da lista deve ter o botão "+ Nova tarefa", que fecha a lista e abre o formulário "Nova tarefa rápida". | O clique em "+ Nova tarefa" abre o formulário por cima da página. | Importante | Obrigatório |
| RF260 | O formulário "Nova tarefa rápida" deve abrir com o texto buscado no Nome, a pessoa como Responsável e a prioridade "Normal". | Buscar "Revisar proposta Beta" e clicar em "+ Nova tarefa" abre o formulário com esse nome. | Importante | Obrigatório |
| RF261 | "Criar" deve criar a tarefa em Tarefas Rápidas, mostrar o toast "Tarefa "<nome>" criada." e pôr a linha da tarefa nova na grade. | A tarefa "Revisar proposta Beta" aparece na grade e em Tarefas Rápidas. | Importante | Obrigatório |
| RF262 | O botão "Adicionar tarefa" só deve aparecer para quem registra tempo, na grade com colunas por dia. | No papel Leitor, o botão não aparece. | Importante | Obrigatório |

## Grade vazia (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF263 | No período sem linha, a grade deve mostrar "Nenhum tempo registrado neste período" e "Adicione tarefas à grade ou registre o tempo, com ou sem tarefa.", com os botões "Adicionar minhas tarefas abertas", "Repetir as tarefas da semana passada" e "Registrar tempo". | "Próxima semana", sem lançamento, mostra o texto e os 3 botões. | Importante | Obrigatório |
| RF264 | "Adicionar minhas tarefas abertas" deve pôr na grade cada tarefa não concluída em que a pessoa é criadora, Responsável ou colaboradora. | As tarefas concluídas da pessoa ficam fora da grade. | Importante | Desejável |
| RF265 | "Repetir as tarefas da semana passada" deve pôr na grade as tarefas com lançamento da pessoa na semana anterior à da grade (RN340). | Na semana de 07/12, entram as tarefas com tempo de 30/11 a 06/12. | Importante | Desejável |
| RF266 | "Registrar tempo" deve abrir o painel "Registrar tempo" do timer do topo, com "Sem tarefa" no campo Tarefa. | O painel abre no topo, pronto para o lançamento sem tarefa. | Importante | Obrigatório |

## Mais um lançamento na célula (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF267 | No hover, a célula deve mostrar o botão do relógio com +, com a dica "Novo lançamento" e o nome acessível "Adicionar lançamento em seg., 30/11". | O botão aparece no hover e no foco do teclado. | Importante | Obrigatório |
| RF268 | O clique no relógio com + deve abrir "Novo lançamento", com o dia e a tarefa da célula, o total da célula e a lista dos lançamentos da célula (origem, horário, nota e duração). | Na célula de 1h 35m, a lista mostra "09:00-10:35", "Leitura das cláusulas 1 a 8" e "1h 35m". | Importante | Obrigatório |
| RF269 | Abaixo da lista, "Novo lançamento" deve trazer o formulário de lançamento do épico "MVP", com o dia e a tarefa da célula; salvar soma o lançamento na célula e fecha o painel (RN342, RN343). | Lançamento de 30m, das 14:00 às 14:30, com a nota "Ajuste final", leva a célula de 1h 35m para 2h 5m. | Essencial | Obrigatório |
| RF270 | Na célula de um dia que não é hoje, o formulário deve ficar sem o ▶ do timer. | Na célula de segunda, com hoje na quinta, o formulário mostra só a duração e os horários. | Importante | Obrigatório |
| RF271 | Na linha "Sem tarefa", o lançamento feito pelo relógio com + deve ficar sem tarefa. | O lançamento entra na linha "Sem tarefa". | Importante | Obrigatório |

## Não funcionais, restrições e transição (RNF, RS, RT)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RS255 | "Nova tarefa rápida" deve ser o formulário de criação das Tarefas Rápidas do produto (Nome, Descrição, Responsável, Prioridade, Vencimento e Prazo final), com as validações dele, e não uma cópia. Imposta por: protótipo aprovado, decisão de 30/11/2026. | Um campo novo no formulário de criação aparece também aqui. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P255 | A linha adicionada sem lançamento continua na grade ao recarregar a página ou trocar de período? No protótipo, a linha some. | produto | Continuando, o back grava a linha vazia por pessoa e período |
| P256 | Na visão de 1 dia, "Repetir as tarefas da semana passada" olha a semana anterior à semana daquele dia, como no protótipo? | produto | Olhando o dia anterior, RF265 muda |
