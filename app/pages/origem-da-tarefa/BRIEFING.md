# Briefing: origem da tarefa

## A demanda, como ela veio

Pedido da redatora, em 2026-12-03:

> "uma tarefa precisa indicar qual fluxo a gerou e a execuçao do fluxo que a gerou. de modo claro pro user. como outros sistemas fazem isso? o outro chat vai precisar olhar pra isso com /prototipo fazendo uma pesquisa pra definir"

O leitor é quem recebe a tarefa: membro, não técnico. A tela precisa responder:
- qual fluxo gerou a tarefa;
- qual execução desse fluxo gerou a tarefa;
- como chegar ao fluxo e à execução, respeitando a permissão de quem vê.

## A tela em jogo

| Tela | Endereço no develop | Papel aqui |
|---|---|---|
| Tarefas Rápidas (quadro) | `/workspaces/<ws>/tasks/quick` | onde a tarefa do Spaceflow cai hoje |
| Detalhe da tarefa | painel por cima do quadro | onde a origem precisa aparecer |
| Página do fluxo | `/workspaces/<ws>/workflows/<id>` | abas Execuções e Logs; botões Abrir Editor e Executar Workflow |
| Execução do fluxo | `/workspaces/<ws>/workflows/<id>/executions/<id>` | abas Fluxo de Execução, Detalhes, Comentários e Logs |
| Editor do fluxo | `/workspaces/<ws>/settings/data/workflows/<id>` | fora do escopo |

## O que seria sucesso

- Quem abre a tarefa entende, sem saber o que é Spaceflow, de onde ela veio e por que existe.
- Quem pode abrir o fluxo chega a ele e à execução em 1 clique.
- Quem não pode abrir vê o nome e uma explicação, nunca um link que leva a erro.
- Na execução, o nó que criou a tarefa leva de volta a ela.

## O que a pesquisa de UX já dizia

Nada. O `enspace-ux-research` não tem estudo, chamado ou entrevista sobre origem de tarefa, autoria de automação ou
ligação entre tarefa e execução (busca em 2026-12-03 por tarefa, origem, fluxo, Spaceflow, execução e automação).

## O que o develop faz hoje

Visto em 2026-12-03 no develop, workspace de exploração, com um fluxo de teste criado pela tela.

### O fluxo real, em passos

1. Em Spaceflows, o fluxo "Retorno ao cliente (teste origem da tarefa)" tem 3 nós: Start manual, Tarefa e End. O nó
   Tarefa cria "Entrar em contato com o cliente", atribuída a uma pessoa.
2. "Executar Workflow" cria a execução. Ela fica "Trabalhando" até a tarefa ser concluída.
3. A tarefa aparece em **Tarefas Rápidas**, igual a uma criada à mão. Print: `evidencias/dev-01-tarefas-rapidas.jpg`.
4. O detalhe mostra nome, Vencimento, Reference e o selo de status "pending", sem tradução. Nenhum campo diz de onde a
   tarefa veio. Print: `evidencias/dev-02-detalhe-da-tarefa.jpg`.
5. A aba Logs de Auditoria diz "<pessoa> criou uma Tarefa", com os selos "Criou" e "via Workflow". A pessoa é quem
   clicou em Executar, não o fluxo; o selo não diz qual fluxo e não tem link. Print: `evidencias/dev-03-logs-de-auditoria.jpg`.
6. Na página do fluxo, a aba Execuções lista Referência, Status, Versão e Iniciado em. A trilha mostra o id:
   "Spaceflows > 2014". Print: `evidencias/dev-04-execucoes-do-fluxo.jpg`.
7. Na execução, a trilha mostra os ids ("Spaceflows > 2014 > Execuções > 30546"). O painel do nó Tarefa traz status,
   datas, Conexões, Configuração e o JSON bruto de entrada e saída; não leva à tarefa criada. Print:
   `evidencias/dev-05-no-tarefa-na-execucao.jpg`.

### O que já existe e serve

- A tarefa guarda a ligação: o campo `node_execution` aponta para o nó executado, que aponta para a execução, que aponta
  para o fluxo e o item. O detalhe da tarefa pela API devolve o nó (id, referência, status), sem a execução nem o fluxo
  resolvidos.
- O painel de análise de tarefas do back já percorre essa cadeia para filtrar por "workflow de origem".
- As **Tarefas Programadas**, do fluxo da categoria (o motor antigo), já têm as colunas "Nome do Fluxo" e "Etapa do
  Fluxo": é o precedente dentro do produto.
- A saída do nó Tarefa já traz o id, a referência e o nome da tarefa criada: o caminho inverso tem o dado.

### A casca da tela, item por item

Vista no develop em 2026-12-03 e conferida no código do front da mesma data. A casca fica em `_CascaDoEnspace.vue`;
o cartão, a gaveta e a sidebar, em `_CartaoDeTarefa.vue`, `_PainelDaTarefa.vue` e `_SidebarDaTarefa.vue`:

| Item | Como está no develop | No protótipo |
|---|---|---|
| Topo do menu | avatar, nome e slug do workspace, seta | igual, com workspace fictício "Atendimento" |
| Busca | "Buscar..." com Ctrl K | igual |
| Grupo Membro | Início, Spaceflows, Categorias, Tarefas (Agendadas, Rápidas), Agenda, Relatórios, Knowledge | igual; Relatórios entrou desde a cópia de setembro |
| Grupo Módulos | Assinaturas | igual; grupo novo desde setembro |
| Grupo Configurações | Visão Geral, Sistema, Estrutura, Gestão de Membros, Interface, E-mails, Integrações, Agentes de IA, Logs | igual |
| Grupo Ajuda | Releases, Documentação | igual |
| Barra do topo | recolher, voltar, avançar, recarregar, início, trilha com Ctrl B e estrela, idioma, tema, Suporte, sino, avatar | igual |
| Abas do quadro | "Tarefas Rápidas" e "+ Visualizar" | igual |
| Barra do quadro | "Pesquisar tarefas...", "Criado em", "Todo o período"; à direita, exportar, colunas, arquivadas, lixeira, "+ Nova tarefa" e seta; na 2ª linha, "Filtros por campo" | igual |
| Filtros por campo | gaveta à esquerda, com título, frase "Os mesmos filtros da tabela" e 1 item recolhível por campo: Nome, Criada em, Vencimento, Prazo final, Status, Responsável, Prioridade, Descrição. Print: `evidencias/dev-08-filtros-por-campo.jpg` | igual; o conteúdo dos 8 campos não foi copiado |
| Colunas | Pendente, Em andamento, Bloqueada, Concluída, com ícone, contador, ponto de cor e fundo em degradê da cor da coluna | igual |
| Cartão | altura fixa; nome e menu ⋮; descrição; avatar; selo da prioridade; no pé, selos de criação, vencimento e "Atrasada" | igual |
| Rodapé do quadro | "Mostrando 1 a N de N resultados", "500 por página" e paginação | igual |
| Detalhe | gaveta à direita, por cima do quadro, com 2 colunas: a sidebar e as abas | igual, com cerca de 700 px de largura, o padrão do develop |
| Sidebar do detalhe | aberta (320 px): "Tarefa", ícone, nome, referência do item ou "-", selos (status cru e "Atrasada") e DETALHES: ID, Ticket, Responsável, Vencimento, Prazo final, Concluída em, Criado em, Atualizado em, com botão de copiar ao passar o mouse. Recolhida (56 px): só os ícones, e cada um mostra o valor ao passar o mouse. Botão » e « na borda, embaixo. Print: `evidencias/dev-06-sidebar-da-tarefa-aberta.jpg` | igual; o develop guarda a escolha no navegador, o protótipo guarda só enquanto a página está aberta |
| Abas do detalhe | Tarefa, Item (quando a tarefa tem item), Comentários, Logs de Auditoria; os nomes encurtam quando a gaveta é estreita | igual |
| Cabeçalho da aba Tarefa | nome, Vencimento, Prazo final, Reference e selos; aparece só com a sidebar recolhida | igual |
| Aba Tarefa | "Detalhes da tarefa": Nome, Descrição (editor com IA e contagem de palavras), Responsável, Colaboradores, Prioridade e DATAS; rodapé Salvar alterações, Guardar progresso, Concluir tarefa | igual; o editor é desenho, sem edição |
| Logs de Auditoria | ponto verde, avatar, selos "Criou" e "via Workflow", "<pessoa> criou uma Tarefa", data | igual |
| Execução | abas, linha de status, desenho com grade, painel do nó à direita | simplificado: o desenho é uma fila de nós |

**O precedente que a proposta segue.** A tela da Tarefa Programada (o fluxo da categoria) já mostra, na mesma lista
de detalhes, "Nome do Fluxo" e "Etapa do Fluxo", com os ícones de fluxo e de camadas. Print:
`evidencias/dev-07-sidebar-da-tarefa-programada.jpg`.

### Onde trava

- Quem recebe a tarefa não sabe que ela veio de um fluxo, nem de qual, nem por que existe.
- O log de auditoria atribui a criação a quem disparou o fluxo: parece que essa pessoa criou a tarefa à mão.
- Da tarefa não se chega ao fluxo nem à execução; da execução não se chega à tarefa.
- A trilha da execução mostra ids, que o membro não reconhece.

### Preparo do cenário

Criei pela tela, no workspace de exploração do develop, o fluxo de teste (id 2014) e a execução 30546. A tarefa 16422
continua pendente lá. Nenhum dado de cliente entrou no protótipo: os valores do `mocks.ts` são inventados.

## O dado da tarefa

| O que a tela mostra | De onde vem | Observação |
|---|---|---|
| Nome do fluxo | execução > `workflow` > `name` | some se o fluxo for apagado; a proposta grava o nome na tarefa |
| Ícone do fluxo | fluxo > `icon` | |
| Execução (data e hora) | execução > `created_at` | |
| Código da execução | execução > `reference` | é o que a aba Execuções lista |
| Status da execução | execução > `status` | working, completed, error |
| Etapa | nó executado > `node.data.label` | o nome que quem montou o fluxo deu ao nó |
| Item de origem | execução > `item` | só quando o gatilho é de item |
| Disparada por | gatilho do fluxo (`trigger_ref`) e quem executou | o rótulo legível não vem pronto |
| Pode abrir | cargo de quem vê | regra a decidir (DECISOES.md) |
