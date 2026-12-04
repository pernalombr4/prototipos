# Briefing: Timesheet nas tarefas rápidas

## 1. A demanda, como veio

Mensagem 1 (2026-11-30):

> "precisamos criar um timesheet pro enspace. vamos quase literalmente copiar o clickup. pode ate pesquisar outros produtos que tenham timesheet pra ver se tem forma melhor de funcionar. mas o front estamos quase certos de que sera quase identico ao do clickup (botao no header, a exata mesma estrutura do campo de timer na tarefa, modo de dar play, modo de empilhar - se pode 2 timesheets ao mesmo tempo ou nao...) as regras do clickup fazem perfeito sentido pra nós (as permissoes deles pra timesheet tambem), a tela de timesheet, sair em relatorio... [...] saiba que no enspace vamos fazer somente nas tarefas rápidas, ignore as agendadas. use /investigar-codigo antes de fechar a proposta pra nao propor nada que seja ILOGICO em relaçao a como nosso backend funciona hoje"

Mensagem 2, depois da proposta (2026-11-30), em resumo e com as frases dela entre aspas:

- **Relatório:** "nao é uma tela de relatorio de tarefas rapidas". A extração que já existe na tela de tarefas rápidas passa a vir "com uma coluna reservada com a soma dos tempos do timesheet".
- **Lista e quadro:** "nao faz sentido o tempo registrado ficar no pe da raia se ele é tempo DA TAREFA". O tempo "pode ser tag do card da tarefa se o user quiser", e isso entra no construtor de visualizações: "é mais uma parte do escopo".
- **Decisões:**
  1. as tarefas do Spaceflow entram sozinhas, porque são tarefas rápidas;
  2. a tarefa concluída aceita lançamento. Antes, é preciso outro card de user story: a concluída abre em modo leitura, com o timesheet aberto para edição. Esse card é dependência do G10. "ta incomodo isso hoje e atrapalha em outros cenarios (nao consigo ver o que foi preenchido na tarefa de jeito nenhum)";
  3. quem registra: criador, Responsável, colaboradores e owner; lançar pelo outro e ver a equipe, owner ou cargo com permissão nova;
  4. número solto vale horas, com prévia da leitura e aviso acima de 24h;
  5. ficam a chave Faturável e a nota; as tags de lançamento ficam fora;
  6. a jornada de trabalho entra na versão completa, prevista no protótipo e fora do MVP.

O card que pede o MVP é o "[G10] Timesheet para tarefas rápidas (MVP)", no workspace de desenvolvimento.

## 2. Tela e jornada em jogo

- **Tela:** Tarefas Rápidas (`/workspaces/<workspace>/tasks/quick`), com o quadro, a tabela, o painel lateral da tarefa, o modal de visualização e a extração do relatório.
- **Barra do topo:** o timer entra entre Suporte e o sino, em toda tela do workspace.
- **Página nova (fase 2):** Timesheet, dentro do grupo Tarefas do menu.
- **Jornada:** a pessoa começa uma tarefa, liga o timer, troca de tarefa ao longo do dia, corrige o que esqueceu, revisa a semana e, na fase 3, envia para aprovação. O gestor vê o tempo da equipe e extrai o relatório.

## 3. O que seria sucesso

- O dev implementa o MVP sem adivinhar regra: cada estado do timer, cada porta de lançamento e cada permissão estão na tela.
- O tempo aparece onde a tarefa aparece (cartão, tabela, painel) só quando a visualização pede.
- A extração sai com a coluna Timesheet sem tela nova de relatório.
- A tarefa concluída mostra o que foi feito e continua aceitando tempo.

## O que a pesquisa de UX já dizia

Procurei "timesheet", "apontamento", "cronômetro", "timer", "horas" e "tempo registrado" em `enspace-ux-research` (`temas/README.md`, as auditorias e o `UX_REPORT.md`). Nada sobre registro de tempo. As auditorias de tarefas rápidas não tratam a tarefa concluída.

## Fase 2: o develop hoje

Workspace de exploração `teste-ux`, em 2026-11-30, pelo Chrome. Toda a jornada abaixo foi feita pela tela.

### A jornada, em passos

1. Tarefas > Rápidas abre no quadro, com 4 raias (Pendente, Em andamento, Bloqueada, Concluída). Print `evidencias/hoje-quadro.jpg`.
2. "+ Visualizar" abre o modal Nova Visualização: Nome, Descrição, Ícone e Tipo (Tabela ou Kanban). Print `evidencias/hoje-nova-visualizacao.jpg`.
3. No Kanban, o "Construtor visual de cartão" tem Nome, Descrição, Tags, campo de usuário e campos de data. Print `evidencias/hoje-construtor-de-cartao.jpg`.
4. "Adicionar tag" oferece só Status, Responsável, Responsável externo, Colaboradores e Prioridade. Print `evidencias/hoje-tags-do-cartao.jpg`.
5. O ícone de extrair relatório abre o menu "Relatório Padrão". Print `evidencias/hoje-relatorio-padrao.jpg`.
6. "Relatório Padrão" abre o modal "Formato de extração" com Excel, CSV e DBF. Print `evidencias/hoje-formato-de-extracao.jpg`.
7. Concluí a tarefa de teste "Revisar tela de cadastro", criada pela tela (tipo `generic`): ela reabre em leitura, com os campos desabilitados e sem rodapé. Print `evidencias/hoje-tarefa-manual-concluida.jpg`.

### O que já existe e funciona

- A tarefa rápida tem criador, 1 Responsável, colaboradores, prioridade, prazo, pontos e item opcional.
- O quadro e a tabela vêm de visualizações salvas, com o cartão montado no construtor.
- A extração é assíncrona e respeita as colunas da visualização aberta na tabela.

### Onde trava

- **Nada de tempo:** nenhuma tela, campo ou coluna registra tempo.
- **Tarefa concluída do Spaceflow:** troca o formulário por "Esta tarefa já foi concluída." e não deixa ver o que foi preenchido (relato da redatora, confirmado no código abaixo).
- **Tags do cartão:** só aceitam campo de opção. Um campo de duração não entra.
- **Extração pelo quadro:** ignora a visualização e sai com todas as colunas.

### Achados de texto (a casca não muda; ficam registrados)

- A pílula de status do painel da tarefa mostra o valor cru (`pending`, `completed`), sem tradução.

## O que o código diz

Leitura pela skill `investigar-codigo` em 2026-11-30, na branch develop (front e back). O código diz o que está na branch; a tela confirmou os itens da seção anterior.

- **Não existe registro de tempo** em nenhuma branch: nenhuma entidade, campo, rota ou tela. É obra nova de back-end: uma entidade de lançamento com membro, workspace, tarefa opcional, início, fim, nota, faturável e origem.
- **O timer rodando mora no servidor** como lançamento aberto (início sem fim). Só assim ele aparece em outra aba e garante 1 timer por pessoa. O aviso entre abas usa o canal em tempo real de cada usuário, o mesmo do sino.
- **Tarefas do Spaceflow** moram na mesma base das tarefas rápidas e entram sem regra extra. As tarefas programadas do fluxo da categoria são outra entidade e ficam fora.
- **Permissões:** as tarefas rápidas têm criar, ler, editar e excluir no cargo; quem escreve na tarefa é quem tem vínculo com ela (criador, Responsável); o cargo não decide. As permissões novas ("Ver o timesheet da equipe", "Registrar tempo por outras pessoas") entram no catálogo de cargos com o mesmo padrão de chave.
- **Coluna da tabela:** as colunas vêm de um modelo fixo do front. "Tempo registrado" é atributo novo do modelo, com o total vindo da API.
- **Tag do cartão:** a regra do construtor aceita só campo de opção nas tags e no "Agrupar por". A duração pede separar o que as tags aceitam do que o "Agrupar por" aceita, no front e no `EnKanbanBoard` do SDK.
- **Extração:** as colunas são fixas no back e recortadas pela visualização. A coluna Timesheet pede linha nova no modelo do relatório, rótulo nos 3 idiomas e o valor na projeção dos dados. O total precisa vir do back: a extração roda num processo que lê a API, e somar no navegador não chega lá.
- **Tarefa concluída (a dependência):**
  - há 6 tipos de tarefa rápida: `generic` (manual e nó Tarefa), `form`, `approval`, `crud` (preencher campos do item), `start` (iniciar fluxo) e `signature`;
  - desde 2026-04-06, o painel troca o conteúdo da ação por "Esta tarefa já foi concluída." quando o status é concluída ou cancelada;
  - o modo leitura de cada tipo já existe no componente da ação e ficou inalcançável;
  - a API já devolve as respostas, o resultado da aprovação, quem concluiu e quando; ela recusa editar a concluída;
  - o `generic` nunca teve seção de ação e já abre em leitura;
  - no `crud`, a leitura mostraria o valor atual do item, não o que foi enviado na tarefa. Isso pede decisão no card da dependência.

## A casca da tela, item por item

Copiada do develop (`teste-ux`, 2026-11-30). Mora em `_CascaDoEnspace.vue`.

| Parte | Como está |
|---|---|
| Menu, topo | nome do workspace, slug, seletor; "Buscar..." com CTRL K |
| Menu, Membro | Início, Spaceflows, Categorias (expansível), Tarefas (aberto: Painel com selo Novo, Agendadas, Rápidas), Agenda, Relatórios, Knowledge (expansível) |
| Menu, Módulos | Assinaturas |
| Menu, Configurações | Visão Geral, Sistema, Estrutura (expansível), Gestão de Membros |
| Barra do topo, esquerda | recolher menu, voltar, avançar, recarregar, início, trilha (workspace > Tarefas > Rápidas) |
| Barra do topo, direita | CTRL B, estrela, bandeira do idioma, tema, Suporte, sino com contador, avatar |
| Proposta na casca | o timer entre Suporte e o sino; o subitem Timesheet (selo Novo) em Tarefas, a partir da fase 2 |

**Fase 4 (rodada 12, copiada em 2026-12-04):** a listagem da categoria e a gaveta do item vêm de pasta-de-apontamentos, que copiou o develop em 11 e 12/11/2026 (listagem, gaveta "Item em painel lateral", painel de informações, barra de pastas, Visão Geral e pasta Tarefas). A tabela é a EnTable, como em campos-do-item-por-formulario (25/11/2026). Moram em `_TelaCategoria.vue`, `_ListaDaCategoria.vue`, `_PainelDoItem.vue`, `_BarraDePastas.vue`, `_VisaoGeralDoItem.vue` e `_PastaTarefas.vue`. Os filhos de Categorias no menu (Contratos, Fornecedores, Reembolsos) são do mock.
