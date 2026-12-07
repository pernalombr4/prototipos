# 1. O nó e Ler várias tarefas

**Objetivo:** quem monta o fluxo busca tarefas por critérios, de um item ou de qualquer item, e usa a lista e a
quantidade nos nós seguintes.

**Onde vale:** a paleta "Nós Disponíveis", grupo Ações; o modal "Operações de tarefas", seção "Quais tarefas"; as
saídas do nó no canvas.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN751 | Uma tarefa entra na busca quando atende a cada critério preenchido; o critério vazio ou com "Qualquer" não filtra. | Item PND-0142 e Status Pendente: entram só as tarefas pendentes de PND-0142. | Obrigatório |
| RN752 | A busca traz até o número de "Até quantas tarefas". | Limite 50 com 80 tarefas pendentes: entram 50. | Obrigatório |

## O nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF751 | A paleta "Nós Disponíveis" deve mostrar "Operações de tarefas" no grupo Ações, com a descrição "Lê, atualiza ou exclui tarefas, de um item ou de qualquer item.". | O nó se arrasta para o canvas. | Essencial | Obrigatório |
| RF752 | O campo Operação deve oferecer "Ler várias tarefas", "Atualizar" e "Excluir", com a ajuda de cada uma. | "Ler várias tarefas" mostra "Devolve as tarefas que atendem aos filtros e a quantidade. Não muda nada.". | Essencial | Obrigatório |
| RF753 | O título do modal deve ser "Operações de tarefas › <operação>". | Exemplo: "Operações de tarefas › Excluir". | Importante | Desejável |

## Quais tarefas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF754 | O campo "Item vinculado" deve aceitar uma referência ou uma variável de item, com a ajuda "Vazio: tarefas de qualquer item.". | Exemplo: a variável "Item" do gatilho busca as tarefas de PND-0142. | Essencial | Obrigatório |
| RF755 | O campo Status deve aceitar mais de 1 status: Pendente, Em andamento, Bloqueada e Concluída. | Exemplo: Pendente, Em andamento e Bloqueada. | Essencial | Obrigatório |
| RF756 | O campo Tipo deve aceitar mais de 1 tipo (Comum, Aprovação, Formulário) e mostrar "Qualquer tipo" quando está vazio. | Exemplo: só Aprovação. | Importante | Obrigatório |
| RF757 | O campo Responsável deve oferecer "Qualquer responsável" e os membros do workspace. | Exemplo: Caio Nunes. | Importante | Obrigatório |
| RF758 | O campo Prazo deve oferecer "Qualquer prazo", "Só as atrasadas" e "Sem prazo". | "Só as atrasadas" traz a tarefa com prazo vencido e status diferente de Concluída. | Importante | Obrigatório |
| RF759 | O campo Criada deve oferecer "De qualquer jeito", "Por um fluxo" e "À mão". | "Por um fluxo" deixa de fora a tarefa criada por uma pessoa. | Importante | Desejável |
| RF760 | O campo "Até quantas tarefas" deve aceitar de 1 a 500 (RN752). | Exemplo: 50. | Essencial | Obrigatório |

## Ler várias tarefas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF761 | Com "Ler várias tarefas", o nó deve ter as saídas "Encontrou", quando a busca traz 1 tarefa ou mais, e "Não encontrou", quando não traz tarefa. | No canvas, o cartão do nó tem as 2 saídas. | Essencial | Obrigatório |
| RF762 | Com "Ler várias tarefas", o painel Variáveis de Saída deve listar "Tarefas", "Quantidade" e "Primeira tarefa". | Exemplo: "Quantidade" vale 3 para as 3 tarefas pendentes de PND-0142. | Essencial | Obrigatório |
| RF763 | Quando o nó executa com "Ler várias tarefas", a execução não deve mudar tarefa. | As 3 tarefas continuam com o status e o responsável que tinham. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P751 | A busca inclui as Tarefas Rápidas e as tarefas criadas pelo nó Tarefa do Spaceflow? O protótipo considera as 2. | time técnico | O alcance da RN751. |
| P752 | Em que ordem a busca devolve as tarefas quando passa do limite? | produto | Quais tarefas a RN752 deixa de fora. |
