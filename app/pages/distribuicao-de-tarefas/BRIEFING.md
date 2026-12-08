# Distribuição de tarefas por grupo: briefing

## A demanda

Pedido da redatora em 2026-12-07, com o print de uma conversa entre o PO e o dev responsável. Os nomes ficam fora
porque o repositório é público.

> "O time de produto está com o desafio de automatizar vários processos do BPO do Space. Esse BPO é um BPO de
> processos jurídicos operacionais que tem muitas tarefas humanas hoje. [...] E aí, nos prints que vão junto dessa
> mensagem, vão uma ideia em relação a algo que a gente precisa de distribuição randômica de responsabilidade pelas
> tarefas ao longo dos fluxos (spaceflows) [...] use /prototipo e /investigar-codigo pra trazer uma sugestao. se eu
> validar voce aplica"

A conversa do print, em resumo:
- **PO:** distribuir tarefas entre os membros de um grupo de membros cadastrado, de forma aleatória e equilibrada
  (diferença de no máximo 1 tarefa entre os membros). 2 casos:
  - **Pelo botão:** há tarefas rápidas sem responsável; 1 clique distribui.
  - **No fluxo:** o Spaceflow cria a tarefa já atribuída pela mesma regra.
- **Dev:** dá para fazer, de 2 a 4 dias, baixa complexidade e valor considerável. O caso "No fluxo" é o mais
  interessante. Sugere olhar o e-flow legado.

Sugestão aprovada pela redatora em 2026-12-07 ("Sim, aplique"):
- 1 regra de distribuição com 2 portas: o "Atribuir a" do nó de tarefa do Spaceflow (primeiro) e as Tarefas Rápidas;
- 2 modos de equilíbrio: rodízio sorteado entre as tarefas distribuídas ou menor carga somando as pendentes;
- membro inativo fica fora; grupo sem ninguém elegível cai no "Responsável alternativo".

### O que seria sucesso

- A coordenadora do BPO escolhe um grupo no nó e esquece: cada tarefa nova chega a alguém, sem fila parada.
- Ninguém recebe 2 tarefas a mais que outro membro no mesmo ciclo.
- O acúmulo (tarefas que ficaram sem dono) se resolve num clique, com prévia antes de gravar.

### Os dados do projeto (produção, só leitura, 2026-12-07)

Workspace `projeto-eficiencia-operacional`, lido pelo MCP `enspace-producao`, sem gravar nada. Ele lista os processos
do BPO que podem ser automatizados. Os 2 processos cadastrados são diários e de alto volume:

| Processo | Volume |
|---|---|
| Embargos Hispânicos | 15.400 por mês |
| Embargos Brasil | 1.953 por mês |

Por esse volume, a distribuição na criação da tarefa resolve o dia a dia; o botão cobre o acúmulo e as exceções. A busca
por "distribui" em Oportunidade e Atividades não achou nada.

## O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` (2026-12-07) por "distribu", "atribu", "rodízio", "round robin" e "grupo", no
`UX_REPORT.md` e em `temas/`. Nada sobre distribuir tarefas ou atribuir por grupo. A única menção a grupo de membros
está em `temas/construtor-de-telas/auditoria.md`: a tela "Consultas (Grupo de Membros)" mostra os mesmos itens de
"Consultas" para quem não pertence a grupo nenhum. Não afeta esta demanda.

## A tela hoje (develop, workspace de exploração, 2026-12-07)

Exploração pela tela, no Chrome. Telas visitadas:

| Tela | Caminho |
|---|---|
| Tarefas › Rápidas | `/workspaces/<ws>/tasks/quick` (print `evidencias/develop-01-tarefas-rapidas.jpg`) |
| Gestão de Membros › Grupos | `/workspaces/<ws>/settings/access?tab=groups` |
| Spaceflow, nó de tarefa | `/workspaces/<ws>/settings/data/workflows/<id>` (print `evidencias/develop-02-no-atribuir-a.jpg`) |

### O fluxo real hoje, em passos (dividir 30 tarefas entre 4 pessoas)

1. Tarefas › Rápidas. O quadro mostra as tarefas por status; o cartão mostra o avatar do responsável.
2. Não há filtro rápido "sem responsável": é preciso montar o filtro por campo ou varrer o quadro.
3. Abrir cada tarefa e trocar o responsável, uma por uma, contando de cabeça quantas cada pessoa já tem.
4. No fluxo, o nó de tarefa aceita 1 pessoa fixa ou uma variável. Para alternar, só com lógica montada à mão no fluxo.

### O que já existe e funciona

- **Grupos de membros:** nome, descrição, ícone, membros e contador, em Gestão de Membros › Grupos. Hoje servem só
  para permissão.
- **Nó de tarefa, seção "Permissões e Responsabilidade da Tarefa":** "Atribuir a" (1 membro ou variável) e
  "Responsável alternativo", usado quando o primeiro não é membro.
- **Seleção na tabela de tarefas:** caixa de marcar por linha, total selecionado e "Excluir selecionados".

### Onde trava (achados)

- **Nenhuma forma de distribuir:** nem no nó, nem na lista. Tudo é 1 pessoa por vez.
- **Grupo não vale para tarefa:** o grupo existe, mas nenhuma tela de tarefa o oferece.
- **"Criar Grupo" recusa o nome preenchido:** no 1º Salvar, com o nome digitado, a janela disse "Nome do Grupo is
  required". Funcionou depois de apagar e redigitar o nome e sair do campo com Tab; a descrição digitada se perdeu.
  Mensagem em inglês numa tela em português. Achado de passagem, fora do escopo desta demanda; não investigado a fundo.

### Preparo

Criei o grupo "Equipe Embargos" no workspace de exploração, pela tela, para ver a criação de grupo. Nenhum preparo por
API.

## O que o código diz (develop, 2026-12-07)

Leitura pela skill `investigar-codigo`; a citação completa está na sugestão entregue à redatora. Aqui, em produto:

- **Lido no código:** o "Atribuir a" do nó de tarefa aceita 1 e-mail, da lista de membros ou de uma variável. Se o
  e-mail não for de um membro, entra o "Responsável alternativo". Não há opção de grupo.
- **Lido no código:** os grupos de membros guardam nome, membros e contador, e hoje só a permissão os lê.
- **Lido no código:** a seleção nas Tarefas Rápidas tem só "Excluir", que apaga uma tarefa por vez.
- **Lido no código:** o cartão do quadro de tarefas mostra o responsável.
- **Não existe no código:** sorteio, rodízio ou distribuição de responsável. Buscas: "random", "round robin",
  "distribut" e "shuffle" no plugin de fluxos e no front; só aparecem em geração de id.

Consequência para a proposta:
- **Pelo botão:** cabe no front com o que o produto tem (gravar o responsável tarefa por tarefa, como o "Excluir").
- **No fluxo:** back-end novo no nó que cria a tarefa. O rodízio precisa guardar quem já recebeu e aguentar execuções
  simultâneas: com cerca de 700 tarefas por dia, 2 execuções ao mesmo tempo não podem escolher a mesma pessoa.

## A casca da tela, item por item

Copiada do develop em 2026-12-07, em `_CascaDoEnspace.vue` (a partir da casca de `regras-de-tarefas`), em
`_TelaTarefasRapidas.vue` e em `_TelaSpaceflow.vue`. Nada aqui é proposta.

| Peça | Como está |
|---|---|
| Menu lateral, topo | avatar do workspace, nome e slug, seta; "Buscar" com ctrl K |
| Grupo Membro | Início, Spaceflows, Categorias ▾ (fechada), Tarefas ▾ (Painel com selo "Novo", Agendadas, Rápidas), Agenda, Relatórios, Knowledge ▾ |
| Grupo Configurações | Visão Geral, Sistema, Estrutura ▾, Gestão de Membros, Interface ▾, E-mails ▾, Integrações ▾, Agentes de IA, Logs |
| Barra do topo | recolher menu, voltar, avançar, recarregar, início; trilha com ctrl B e estrela; tema, Suporte, notificações, avatar |
| Tarefas Rápidas, abas | "Tarefas Rápidas" e "+ Visualizar"; a aba "Tabela" é uma visualização em tabela criada pelo "+ Visualizar" |
| Tarefas Rápidas, barra | "Pesquisar tarefas...", "Criado em", "Todo o período", exportar, colunas, arquivadas, lixeira, "+ Nova tarefa" com seta; "Filtros por campo" abaixo |
| Quadro | 4 raias por status; cartão com título, ⋮, descrição, avatar, prioridade, criação, vencimento e "Atrasada" |
| Rodapé | "Mostrando 1 a N de N resultados", "500 por página" |
| Spaceflow, editor | coluna de ícones, abas Editor, Execuções, Versões, Comentários e Logs, "1/5", Salvar; canvas em grade com nós, portas, zoom e minimapa |
| Modal do nó de tarefa | faixas laterais "Entrada" e "Saída"; seções Definição da Tarefa, Tempo de conclusão, Prazo final, Classificação e Permissões e Responsabilidade da Tarefa |
