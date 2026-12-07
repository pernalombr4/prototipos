# 2. Atualizar tarefas

**Objetivo:** quem monta o fluxo muda o status, o responsável, o prazo ou a prioridade das tarefas que a busca achou.

**Depende de:** 1. O nó e Ler várias tarefas.

**Onde vale:** modal "Operações de tarefas › Atualizar", seção "O que muda".

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN801 | O Atualizar muda só os campos ligados em "O que muda"; o resto da tarefa fica como está. | Só Prazo ligado: o status e o responsável não mudam. | Obrigatório |

## O que muda (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF801 | Com "Atualizar", o modal deve mostrar a seção "O que muda", com a ajuda "Só os campos ligados mudam." e uma chave para Status, Responsável, Prazo e Prioridade (RN801). | Cada chave desligada deixa o valor do campo desabilitado. | Essencial | Obrigatório |
| RF802 | Ligada a chave, o valor deve aceitar: em Status, Pendente, Em andamento, Bloqueada ou Concluída; em Responsável, um membro do workspace; em Prazo, uma data ou variável; em Prioridade, Baixa, Normal, Alta ou Urgente. | Exemplo: Prazo `{{adicionarDias(hoje; 3)}}`. | Essencial | Obrigatório |
| RF803 | Com a chave Status ligada, o modal deve mostrar a ajuda "Concluída só vale para tarefa comum. Aprovação e formulário ficam com quem responde." (RN952). | A ajuda aparece embaixo do Status. | Importante | Obrigatório |
| RF804 | Quando o nó executa, a execução deve mudar os campos ligados em cada tarefa achada, conforme a RN951 e a RN952. | Exemplo: as tarefas abertas de PND-0142 passam para Caio Nunes. | Essencial | Obrigatório |
| RF805 | Com "Atualizar", o painel Variáveis de Saída deve listar "Tarefas", "Quantidade" e "Recusadas" (RN953). | Exemplo: Status Concluída numa aprovação; a aprovação entra em "Recusadas". | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P801 | Concluir pelo fluxo uma tarefa comum que um fluxo espera faz aquele fluxo andar. Isso vale, ou a RN951 recusa também o status? | produto | A RN951. |
