# Totalizadores: briefing

## A demanda

Pedido da redatora, em 2026-12-10 ([cliente] substitui o nome do cliente, porque o repositório é público):

> "um cliente ([cliente]) quer que tenhamos a funcionalidade de totalizador em TABELAS de itens e KANBAN de itens,
> além de tabelas e kanbans de TAREFAS (tarefas rapidas)
> basicamente ao criar uma nova visualizaçao de itens ou tarefas voce escolhe se é kanban ou tabela.
> as duas formas precisam ter seus totalizadores.
> tome cuidado com o que vai propor, no final, porque, a depender, isso muda o desenvolvimento/prototipo de PONTOS nas
> tarefas, que previu um totalizador simples. se precisar alterar, vai ter que alterar lá também e/ou entender qual a
> ordem de execução desses itens."

Complemento da redatora, durante a construção:

> "ha um totalizador antigo, que funciona só no kanban antigo, ja criado. veja como pode aproveitar o backend dele pra
> reduzir o trabalho. mas se a logica antiga estiver errada, aí pode criar uma nova. o frontend desse totalizador sempre
> goi extremamente confuso pros usuarios, entao isso precisaria ter proposta nova. mas uma proposta nova, com ux boa,
> seguindo a logica do nosso backend pra reduzir trabalho é a melhor das formas SE POSSIVEL"

**Sucesso:** quem usa uma tabela ou um kanban de itens ou de Tarefas Rápidas vê a soma, a média, o mínimo, o máximo
ou a contagem de um campo, sobre tudo o que o filtro mostra, sem exportar para planilha.

## O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` (índice de temas, `UX_REPORT.md` e auditorias) por totalizador, soma, rodapé e
kanban. Nenhuma fricção registrada trata de totais.

## A tela hoje

O develop não foi revisto nesta rodada: a aprovação do Authenticator expirou sem resposta. A casca e as telas vêm das
cópias olhadas no develop pelos protótipos vizinhos:

- tela nova de itens, barra de visualizações e barra de ferramentas: `visualizacoes-da-tela-de-itens` (23/10/2026);
- Tarefas › Rápidas, abas, barra, quadro por status e cartão: `regras-de-tarefas` (05/12/2026).

Hoje, no produto:

| Onde | Totalizador |
|---|---|
| Kanban antigo de itens (tela antiga) | Sim, no pé de cada coluna, configurado coluna por coluna. É o que a redatora chama de confuso. |
| Kanban novo de itens | Não. O espaço do totalizador existe no código, desligado. |
| Tabela de itens | Não. Teve um de 2025-09-16 a 2026-09-30, tirado por falta de uso. |
| Kanban e tabela de Tarefas Rápidas | Não. O protótipo `regras-de-tarefas` (épico 1 de Pontos) propõe o do kanban. |

## O que o código diz (develop, 2026-12-10)

Lido no front, no back e no SDK pela cópia só de leitura. O texto descreve o comportamento; as citações ficaram no
rascunho da sessão.

**O totalizador do kanban antigo não tem back-end:**

- calcula no navegador, só sobre os cartões já carregados na coluna;
- guarda a configuração no navegador de cada pessoa, com uma chave feita só do valor da coluna. A mesma coluna
  "Assinado" em 2 categorias divide a configuração, e outra pessoa, ou outro navegador, não vê o total;
- oferece como campo numérico todo campo cujo nome contém "amount", "price", "value" ou "cost", mesmo sem ser número;
- pede a moeda à mão (Real, Dólar, Euro), em vez de usar a do campo;
- a "Contagem" conta os cartões carregados, não os preenchidos.

A lógica está errada nos 5 pontos. Nada dela se aproveita no back-end.

**O que o back-end já tem e a proposta reaproveita:**

| Precisa de | Já existe | Falta |
|---|---|---|
| Contagem de itens por coluna e por filtro | a contagem de itens (`GET /ws/types/:slug/items/count`), com os mesmos filtros e permissões da lista | nada |
| Preenchidos e vazios de um campo do item | a mesma contagem, com o filtro de campo vazio | nada |
| Soma, média, mínimo e máximo de campo do item | a conversão do valor do campo numérico, que o filtro de número já faz no banco | uma agregação no mesmo construtor de consulta da contagem |
| Soma de pontos e contagem de tarefas, por status | a análise de tarefas (`POST /ws/tasks/analytics`): medida `points` ou `count`, quebra por `status`, mesmo filtro (`_where`) e visibilidade da lista | nada |
| Média de pontos | a mesma análise: soma ÷ contagem | nada |
| Mínimo e máximo de pontos | não existe | 2 medidas na análise |
| Guardar os cálculos na visualização | a visualização (`c_model_views`) guarda `config`, mas descarta chave desconhecida | a chave `totais` no schema |
| Rodapé na tabela e no pé da coluna | o `EnTable` e o `EnKanbanBoard` do SDK não têm espaço para isso | 1 espaço no rodapé de cada um |

## A casca da tela, item por item

Nada aqui é proposta; vem das cópias citadas acima.

| Parte | Itens |
|---|---|
| Menu lateral | workspace com ícone e referência; Buscar com Ctrl K; Membro: Início, Spaceflows, Categorias (aberta, com Contratos e Todos), Tarefas (aberta, com Agendadas e Rápidas), Agenda, Knowledge; Configurações: Visão Geral, Sistema, Estrutura, Gestão de Membros, Interface, E-mails, Integrações, Agentes de IA, Logs; Ajuda: Releases, Documentação |
| Barra do topo | voltar, avançar, recarregar, início, trilha, Ctrl B, estrela, idioma, tema, Suporte, sino 99+, avatar |
| Itens | barra de visualizações em pílulas com "+ Visualizar"; barra com Pesquisar registros, Criado em, Todo o período, Exportar, Colunas, Filtros, Configurações da tabela e Novo registro; tabela com seleção, ⋮ e paginação "Mostrando 1 a 10 de N resultados" |
| Tarefas Rápidas | abas de visualização com "+ Visualizar"; barra com Pesquisar tarefas, Criado em, Todo o período, Exportar, Colunas, Tarefas arquivadas, Lixeira e Nova tarefa; Filtros por campo; quadro por status (Pendente, Em andamento, Bloqueada, Concluída) com contagem no topo |

## Preparo

Nada preparado por API. O dado é inventado: a categoria Contratos com 32 itens (Valor do contrato em moeda, Parcelas,
Desconto em percentual, 2 valores vazios e 7 descontos vazios, para mostrar a regra do vazio) e 24 Tarefas Rápidas com
pontos de 0 a 13.
