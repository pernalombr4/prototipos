# Briefing: Pontuação de tarefas

## A demanda

Card `USE611954B4C4C84F538858A1234C9F3`, "Pontuação de tarefas por lista de regras de peso" (user story, To Do, workspace desenvolvimento-enlighten2), lido em 2026-12-05. Trechos literais:

> "Precisamos evoluir a configuração de pontuação das tarefas para permitir que a regra seja definida de forma estruturada, sem depender da escrita de expressões no `task_points`."

> "tarefas criadas manualmente pela tela de Tarefas rápidas nascem sempre com 0 pontos, sem uma configuração global"

> "A pontuação da tarefa será: pontos base + soma de todas as regras que forem atendidas."

> "No nó do Spaceflow que cria a tarefa, como alternativa ao preenchimento atual de `task_points`." e "Em uma configuração global de pontuação de tarefas, acessível pela tela de Tarefas rápidas"

> "OBS.: VALE O DEV AVALIAR SE SÓ A GLOBAL JÁ SERIA O SUFICIENTE"

> "11 pontos: base 1, cliente VIP 3 +3, urgente +2, bug +5."

> "a pontuação continua sendo definida no momento da criação da tarefa e não deve ser recalculada automaticamente depois"

O card também pede: operadores é igual a, é diferente de, está entre uma lista, maior que, menor que, está vazio, não está vazio; peso positivo ou negativo; piso e teto opcionais; regra com campo removido marcada na configuração; campo escolhido pelo seletor de campos, navegando por relação; valor escolhido pela opção do campo.

Pedido da sessão de origem (2026-12-05): revisar o card e o protótipo `tarefas-rapidas` contra o código, sugerir mudanças e, com o ok, fazer o protótipo e reescrever o card no formato de épico. Resposta da redatora à proposta: "Sim, siga assim" (protótipo novo e 2 épicos).

## O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` (2026-12-05) por "pontua", "pontos", "points", "totaliz", "peso" e "tarefas r", no `UX_REPORT.md` e em todos os `temas/`. Nada sobre pontuação, pontos de tarefa ou totalizador. "Peso" aparece só como "peso visual" (Agenda, S1-F2). Nenhum tema cobre as Tarefas Rápidas.

## A tela hoje (develop, workspace de exploração, 2026-12-05)

Exploração pela tela, em Tarefas › Rápidas e no nó "Criar tarefa rápida" do Spaceflow. Nenhum preparo por API.

| Lugar | O que tem | Pontos |
|---|---|---|
| Quadro (visualização "Tarefas Rápidas") | 4 raias por status, cartão com título, ⋮, descrição, avatar, prioridade, criação, vencimento e "Atrasada" | não aparece |
| Pé da raia | nada | sem totalizador |
| Nova tarefa | Nome, Descrição, Responsável, Colaboradores, Prioridade, Vencimento, Prazo final | sem campo |
| Painel da tarefa | DETALHES (ID, Ticket, Responsável, Vencimento, Prazo final, Concluída em, Criado em, Atualizado em) e "Detalhes da tarefa" | não aparece |
| Nova Visualização | Tabela: lista de campos; Kanban: Agrupar por, Ordenar cartões, construtor do cartão por posição | Pontos fora da lista de campos |
| Nó "Criar tarefa rápida" | campo numérico de pontos (`task_points`) | aceita número ou variável |

## O que o código diz (develop, 2026-12-05)

Leitura pela skill `investigar-codigo`; a citação completa está na avaliação entregue à sessão de origem. Aqui, em produto:

- **Lido no código:** a tarefa já tem o campo `points`, inteiro, mínimo 0, padrão 0, gravado na criação e na edição. Quem criou a tarefa ou administra o workspace pode editá-lo.
- **Lido no código:** o nó do Spaceflow grava `task_points` em `points`; texto com variável é resolvido, e valor que não é número vira 0 sem aviso.
- **Lido no código, sem experimento (hipótese):** no nó, só o nome e a descrição da tarefa buscam o item relacionado; os pontos não seguem relação (Chamado › Cliente › Tier).
- **Lido no código:** o kanban das tarefas tinha um totalizador, retirado em 31/03/2026. O kanban de itens tem o totalizador completo: campo numérico com soma, contagem, média, mínimo e máximo, casas decimais, rótulo, desligado por padrão, guardado na visualização.
- **Lido no código:** o Painel de tarefas já soma os pontos das tarefas rápidas.
- **Lido no código:** o construtor de condicionais tem os operadores igual, diferente, maior, menor, maior ou igual, menor ou igual, contém, preenchido e vazio, com valor em texto livre e sem navegar por relação. A árvore de variáveis do Spaceflow navega por relação.
- **Não existe no código:** nenhuma configuração de pontuação por regra, em front ou back, em nenhuma branch.

Consequência para a proposta: o épico 1 (mostrar e totalizar) usa o que o produto já tem; o épico 2 (regras) é novo no back e precisa de um seletor de valor por opção e de um seletor de campo por relação fora do Spaceflow.

## A casca da tela, item por item

Copiada do develop em 05/12/2026, em `_CascaDasTarefas.vue`. Nada aqui é proposta.

| Peça | Como está |
|---|---|
| Menu lateral, topo | avatar do workspace, nome e slug, seta; "Buscar" com ctrl K |
| Grupo Membro | Início, Spaceflows, Categorias ▾, Tarefas ▾, Agenda, Relatórios, Knowledge ▾ |
| Grupo Módulos | Assinaturas |
| Grupo Configurações | Visão Geral, Sistema, Estrutura ▾, Gestão de Membros, Interface ▾, E-mails ▾, Integrações ▾, Agentes de IA, Logs |
| Grupo Ajuda | Releases, Documentação (link externo) |
| Barra do topo | recolher menu, voltar, avançar, recarregar, início; trilha com ctrl B e estrela; tema, Suporte, notificações, avatar |
| Abas | "Tarefas Rápidas" e "+ Visualizar" |
| Barra da lista | "Pesquisar tarefas...", "Criado em", "Todo o período", exportar, colunas, arquivadas, lixeira, "+ Nova tarefa" com seta |
| Abaixo da barra | "Filtros por campo" |
| Raias | ícone, "N Pendente", ponto de cor, fundo em degradê, "Nenhum Resultado" |
| Rodapé | "Mostrando 1 a 4 de 4 resultados", "500 por página" |

## Preparo

Nenhum. A exploração foi só de leitura da tela.
