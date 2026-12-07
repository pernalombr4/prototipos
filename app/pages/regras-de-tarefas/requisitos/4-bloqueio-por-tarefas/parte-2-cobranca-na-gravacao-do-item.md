# 2. Cobrança na gravação do item

**Objetivo:** a regra de bloqueio vale em toda gravação de item, porque o servidor a cobra antes de gravar. Quem grava
um item que a regra barra recebe as regras atendidas e as Tarefas Rápidas que seguram o item.

**Depende de:** 1. As regras de bloqueio.

**Onde vale:** a validação que o servidor faz antes de gravar o item, na atualização feita pela tela do item, pelo
quadro, pela API de itens, pelo MCP, pelo BENI e pelos nós do Spaceflow.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN351 | Cada Tarefa Rápida que segura o item vai na recusa com o nome, o status e o responsável dela. | "Gravar o tutorial no Tango", Em andamento, Lívia Assunção. | Obrigatório |

## A cobrança (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF351 | Antes de gravar cada item, o servidor deve conferir as regras de bloqueio ativas da categoria do item, conforme RN966. | Exemplo: atualizar a DEM-4109 para Em produção, com 2 Tarefas Rápidas abertas, não grava; o Status continua Aprovada para deploy. | Essencial | Obrigatório |
| RF352 | Quando a regra barra a gravação, o servidor deve devolver o nome de cada regra atendida e a lista das Tarefas Rápidas que seguram o item (RN351). | Exemplo: a recusa da DEM-4109 traz "Em produção exige as tarefas concluídas" e as 2 tarefas, cada uma com nome, status e responsável. | Essencial | Obrigatório |
| RF353 | Quando a gravação não muda campo de regra ativa, o servidor deve gravar o item sem conferir as tarefas (RN967). | Exemplo: mudar o Responsável da DEM-4115, em Em produção com tarefa Pendente, grava. | Essencial | Obrigatório |
| RF354 | Quando o item não tem Tarefa Rápida ligada, o servidor deve gravar o item (RN968). | Exemplo: a DEM-4107, sem tarefa, vai para Em produção. | Essencial | Obrigatório |
| RF355 | A gravação feita por Assinaturas deve passar sem a cobrança (RN971). | Exemplo: o retorno do assinador muda o Status de um item com Tarefa Rápida Pendente. | Essencial | Obrigatório |
| RF356 | A tarefa arquivada ou na lixeira deve contar para a regra e liberar o item só quando a regra marca a ação (RN965). | Exemplo: regra sem "Na lixeira" marcada: a tarefa Pendente na lixeira segura o item. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI351 | Atualização de item pela API, uma a uma e em lote | Deve devolver o erro de validação com o status HTTP <a definir> e, no corpo, as regras atendidas (id e nome) e as Tarefas Rápidas que seguram o item (id, nome, status e responsável). O SDK, o MCP e o BENI repassam essa lista. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P351 | Na gravação em lote, os itens que a regra não barra gravam e os outros voltam na resposta, ou o lote inteiro é recusado? | produto e time técnico | O RI351 e um requisito do lote. |
| P352 | Que outros caminhos, além de Assinaturas, gravam o item sem a cobrança (importação de planilha, integração)? | produto e time técnico | O RF355. |
| P353 | O BENI, ao receber a recusa, lista as tarefas na conversa ou só repassa a mensagem de erro? | produto | Um requisito do BENI. |
