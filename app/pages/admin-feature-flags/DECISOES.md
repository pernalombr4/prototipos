# Feature flags no admin: decisões

## Requisitos e card no ENSPACE · 2026-12-04

- **Pedido (literal):** "pode criar o epico e o card (ou cards, no plural) no enpace pra essa demanda", e depois "ou
  voce pode complementar os cards que ja existem no enspace sobre essa flag (se ja existirem), editando-os com o
  prototipo conforme fizer sentido".
- **Card que já existia:** "[FEATURE FLAGS] Feature flags em 3 níveis: ambiente, workspace e usuário", criado em
  2026-12-03 pela sessão do timesheet, com 5 tarefas, e do qual dependem os cards do timesheet. A redatora escolheu
  levar tudo para ele, sem card novo ("Tudo no card atual").
- **Onde mora o documento:** `requisitos/` desta pasta, que passa a ser a fonte do épico. O
  `timesheet/requisitos/0-feature-flags/` não foi editado e ficou com o modelo anterior (4 estados no ambiente).
- **Épico pelo esforço:** 1 épico só. Tudo pede back-end novo ou tela nova no admin; nada se entrega com o que o
  produto já tem.
- **Partes (8):** 1, 2, 4, 5 e 6 reescrevem as 5 tarefas que já existiam (a 3, a 4 e a 5 antigas mudam de número e
  de nome); 3. Lista de flags, 7. Aba Features do workspace e 8. Lançamento e saída do código são tarefas novas. A
  lista de flags saiu da parte 2 pelo sinal de tamanho (27 linhas contra a mediana de 11).
- **IDs:** os do card antigo ficam com o mesmo número onde o requisito continua (RF001 a RF010, RF101 a RF115, RF201
  a RF204, RF301 a RF304, RF401 a RF405); o texto muda ao modelo do protótipo. Saíram, antes de o dev começar:
  RF403 (trocar a data de virada, que passa ao admin de ambientes) e RN903.6 (a tabela RN903 tem 5 linhas). Os IDs
  propostos na nota da sessão do timesheet não foram usados: o documento numera pelas partes.
- **Sem ordenação na coluna Workspaces:** a nota propunha ordenar pela quantidade, e o protótipo não ordena. O
  requisito não entrou.
- **Prints:** 32 prints em `evidencias/requisitos/`, a 1.680 px de largura (a 1.280 px, a lista de flags cortava
  Níveis, Workspaces, Tipo e Prazo de remoção). Sem ponteiro, pelo detector.
- **Gravado no ENSPACE em 2026-12-04** (pedido: "Pode enviar e gravar"): descrição e critério de aceite do card
  USEB1DA2E0E5597430C9184FC97A62B4 reescritos; tarefas 27343, 27344, 27345, 27346 e 27347 reescritas como partes 1,
  2, 4, 5 e 6; tarefas novas 27805 (parte 3), 27806 (parte 7) e 27807 (parte 8). Conferido na tela: 8 tarefas, com
  as caixas de marcar e os prints.

## Rodada 11 · 2026-12-04

- **Pedido (literal):** "nesse caso do print nao seria melhor nao deixar incluir, com essa justificativa? nao sei... ainda tem esse outro caso de a lista nao vale nessa flag... nao ta confuso pro user? --- a aba historico dentro da feature flag deve ter cara de historico mesmo, timeline das açoes, do tipo: ativada no ambiente x, ativada no workspace tal... ou uma timeline por aba ali, o que fizer mais sentido. veja como os concorrentes fazem ou como quer propor". A redatora aprovou o plano: "Pode aplicar as 2".
- **Fronteira:** mudam a aba Workspaces da flag que não muda por workspace, a confirmação da aba Dados, a coluna
  Workspaces da lista, a coluna "Valor final" da aba Features do workspace e a aba Histórico. O resto fica.

### 1. A lista só existe enquanto a flag muda por workspace

A lista guardada que não valia gerava 3 avisos diferentes (o aviso da aba Workspaces, os ícones apagados da coluna
Workspaces e o "Workspace ignorado") e deixava montar uma lista que não ia valer.

- Desligar "Muda por workspace" tira todos os workspaces da lista. A confirmação diz quantos saem e quais (até 4
  nomes e "e mais N"), e cada saída entra no histórico junto com a mudança de nível.
- Na flag que não muda por workspace, a aba Workspaces não tem tabela nem "Incluir workspaces": mostra "Esta flag
  vale igual para todos os workspaces", a frase de como ligar e o botão "Abrir a aba Dados".
- Saem o aviso amarelo, os ícones apagados com alerta e o "Workspace ignorado". A função de estado `incluir` recusa
  a flag que não muda por workspace.
- Ligar a chave de novo começa com a lista vazia; quem quiser refazer a lista consulta o histórico.
- As escolhas dos usuários continuam guardadas quando "Muda pelo usuário" desliga: o pedido foi só sobre a lista.
- Mocks: as flags 5 e 10 perdem a lista; a flag 5 ganha no histórico a mudança de nível com os 2 workspaces que
  saíram. O atalho do andaime passa a se chamar "Flag que não muda por workspace".

### 2. Histórico em linha do tempo

1 linha do tempo por flag, com filtro, como os concorrentes (`PESQUISA.md`, rodada 11). Componente: `UTimeline` do
Nuxt UI.

- Agrupada por dia (Hoje, Ontem, a data), do mais recente ao mais antigo.
- Cada evento é 1 frase com o autor em negrito e a hora: "Bruna Tavares desligou a flag no workspace Cliente B",
  "Admin de ambientes marcou a ativação no ambiente para 15/01/2027, 09:00", "Sistema criou a flag, desligada no
  ambiente". O ícone do nível (ambiente, workspace, usuário) fica no marcador, na cor do nível.
- Mudança de campo leva o antes, riscado, e o depois numa linha menor embaixo.
- Ação em lote vira 1 evento: "incluiu 3 workspaces na lista, ligada" com os nomes embaixo; a mudança de nível leva
  embaixo "2 workspaces saíram da lista:" e os nomes. Mais de 3 nomes: "e mais N", que abre a lista.
- Filtros: os botões de nível ficam e entra a busca por workspace, usuário ou autor.
- O menu ⋮ de cada workspace da aba Workspaces ganha "Ver o histórico", que abre a aba Histórico com a busca
  preenchida pela referência. É a visão por workspace, sem uma segunda linha do tempo.
- O registro do histórico ganha o campo `lote`, que junta os registros de uma ação só. É campo novo para o back.
- Mocks: a flag 2 ganha os registros das inclusões da lista dela, para o histórico bater com a lista.

### Prints

Novos: `proposta-flag-sem-lista`, `proposta-confirmacao-lista-sai`, `proposta-menu-ver-historico`,
`proposta-historico-do-workspace`, `proposta-historico-escuro-es`. Refeitos: `proposta-historico`,
`proposta-workspace-funcionalidades`, `proposta-lista-de-features`. Apagados, porque mostram o estado que saiu:
`proposta-coluna-workspaces-nao-vale` e `proposta-flag-desligada-com-lista`.

## Rodada 10 · 2026-12-04

- **Pedido (literal):** "nao ta dando pra compreender bem as labels das tabelas. coloque termos mais diretos. é um admin. para de florear. "vale para os membros" nao diz nada."
- **Fronteira:** mudam só os rótulos das colunas, 2 textos de célula e a frase da aba Features do workspace.
  Ajudas, filtros, formulário e dados ficam.

### Decisões

Rótulo de coluna em 1 ou 2 palavras, com o nome da coisa. O "i" ao lado explica o resto.

| Tabela | Antes | Agora (PT · EN · ES) |
|---|---|---|
| Aba Features do workspace | Funcionalidade | Flag · Flag · Flag |
| | Quem pode mudar | Níveis · Levels · Niveles |
| | Na lista | Neste workspace · This workspace · Este workspace |
| | Valor no ambiente | Ambiente · Environment · Entorno |
| | Vale para os membros | Valor final · Final value · Valor final |
| Lista de flags | Valor no ambiente | Ambiente · Environment · Entorno |
| | Quem pode mudar | Níveis · Levels · Niveles |
| | Sai do código | Prazo de remoção · Removal deadline · Plazo de eliminación |
| Aba Workspaces da flag | Estado | Valor · Value · Valor |
| Aba Histórico da flag | Alvo | O que mudou · What changed · Qué cambió |

- Célula: "Cada usuário escolhe" vira "Usuário escolhe"; "A lista não vale nesta flag" vira "Workspace
  ignorado: a flag não muda por workspace".
- A ajuda de "Valor final" diz a ordem: ambiente, workspace, usuário, sem o valor forçado.
- A frase da aba Features do workspace: "Flags com valor próprio neste workspace. Só entram flags que mudam
  por workspace; nas demais, vale o valor do ambiente."
- O formulário da flag e o painel de detalhes mantêm "Valor no ambiente", "Quem pode mudar" e "Sai do código
  até": são rótulos de campo, com espaço para a frase inteira.

### Prints refeitos

`proposta-workspace-funcionalidades`, `proposta-lista-de-features`, `proposta-coluna-sai-do-codigo`,
`proposta-aba-workspaces` e `proposta-historico`. Os prints de filtro e de tooltip das rodadas 4 a 9 mostram
o rótulo antigo no cabeçalho; o comportamento que eles provam não mudou.

## Rodada 9 · 2026-12-04

- **Pedido (literal):** "te enviei prints de colunas com muita informaçao. ou poderiam ser divididas em 2 colunas, ou pelo menos ali no desligado a informaçao de quando liga deveria ser um popover com hover do mouse na badge de desligada? nao sei. sugira. / a segunda imagem acho que deveriam ser 2 colunas diferente smesmo, pq parecem informaçoes vindas de 2 cmapos diferentes do form"
- **Fronteira:** mudam só as células de "Valor no ambiente" e "Sai do código" da lista de flags, e entra a
  coluna Tipo. As outras colunas ficam.

### Decisões

- **Tipo ganha coluna própria**, antes de "Sai do código", com filtro de várias escolhas (Lançamento,
  Mudança que exige ação, Teste com usuários, Operação), como o Porte. São 2 campos do formulário, e o
  tipo também serve para filtrar. "Sai do código" fica só com o prazo.
- **A data de virada vai para o tooltip do selo "Desligada"**, e não para uma coluna. Ela só existe na flag
  desligada com virada marcada, então a coluna ficaria vazia em quase todas as linhas. O selo ganha um
  relógio no fim, para avisar que há data; o tooltip ("Liga no ambiente em 15/01/2027, 09:00") abre com o
  mouse e com o foco do teclado, e o selo leva a data no rótulo acessível. Tooltip, e não popover: o
  conteúdo é 1 linha de texto, sem ação, e o popover pediria clique.
- A ajuda do "i" das 2 colunas explica o relógio e o Tipo.

### Prints (sem a barra de andaime)

Novos: `proposta-selo-com-data-de-ligar` (o tooltip do Timesheet, aberto pelo teclado) e
`proposta-filtro-tipo`. Refeitos: `proposta-lista-de-features`, `proposta-coluna-sai-do-codigo` e
`proposta-filtro-sai-do-codigo`.

## Rodada 8 · 2026-12-03

- **Pedido (literal):** "observe que seu form ta muito exagerado ali nas configs do admin. ao po nto de nem caber as coisar direito / naso precisa de tanto esforço estetico. simplifique a estetica em si, usando campos mais simples, mas mantendo as funçoes todas que ja levantou"
- **Fronteira:** muda só a aparência das seções "Flags e Comportamento" e "Lançamento e saída do código" da
  aba Dados. Os campos, as regras, as validações, as sugestões e a confirmação ficam iguais.

### Decisões

- **Campos comuns do formulário, na mesma grade de 2 colunas de "Informações Gerais"**, sem caixa em volta,
  sem moldura de "Novo" e sem as frases de explicação das seções.
- **Valor no ambiente e "Liga no ambiente em"** viram campos desabilitados com o cadeado, como a Chave. O
  atalho "Editar no admin de ambientes" vira link embaixo do valor.
- **"Quem pode mudar":** as 2 chaves lado a lado, só com o rótulo; 1 frase embaixo explica o grupo.
- **A cadeia das regras (3 cartões) vira a frase "Resultado"**, que já dizia o valor de cada nível; ela
  continua mudando enquanto se edita. `_CadeiaDaRegra.vue` sai.
- **A trilha do lançamento (cartões) vira 1 linha de texto:** "Trilha: Aviso ao cliente 02/11/2026 ›
  Liga no ambiente 01/12/2026 › ...". O visto marca o que passou, o negrito o próximo marco, o amarelo com
  alerta o prazo vencido. Os meses da trilha (opcional, ligada com opção de desligar, obrigatória) ficam
  na ajuda do Tipo.
- **Datas sem ícone dentro do campo.** A sugestão de "Sai do código até" vai para a ajuda do campo; o link
  "Usar esta data" fica no canto do rótulo.

### Prints (sem a barra de andaime)

Refeitos: `proposta-regras-da-flag`, `proposta-gaveta-da-flag`, `proposta-confirmacao-das-regras`,
`proposta-lancamento-exige-acao`, `proposta-flag-fora-do-codigo`, `proposta-regras-escuro-es` e
`proposta-atalho-admin-de-ambientes`.

## Rodada 7 · 2026-12-03

- **Pedido (literal):** "aba de features dentro do workspace (deve ser possível eu ter controle por ali tambem, adicionar feature àquele workspace desd que seja ativavel por workspace)"
- **Fronteira:** muda só a aba nova da tela do workspace. As abas Data, Members, Logs e Statistics, a barra
  lateral e a aba Workspaces da flag ficam como estão.

### Decisões

- **A aba se chama "Features"**, como o item do menu e como as outras abas da tela do workspace, que o admin
  mostra em inglês. Antes era "Funcionalidades".
- **"Incluir features"**, no topo à direita, como "Incluir workspaces" na aba Workspaces da flag. O modal
  traz as flags e o estado delas neste workspace (Ligada ou Desligada); cada opção mostra a chave e o valor
  no ambiente, para quem escolhe saber o que a inclusão muda.
- **Só entram as flags que mudam por workspace e estão no código**, sem as que já têm o workspace na lista.
  Embaixo do campo, a ajuda diz quantas flags não mudam por workspace e como incluí-las (ligar "Muda por
  workspace" na aba Dados da flag). Sem essa frase, a flag que falta pareceria um erro.
- **Coluna Ações primeiro, com o menu de 3 pontos:** ligar ou desligar neste workspace, abrir a flag, tirar da
  lista. O clique direito na linha abre o mesmo menu. É o menu da aba Workspaces da flag, visto do outro lado.
- **Ligar, desligar e tirar pedem confirmação**, com o nome da flag no título e o efeito nos membros do
  workspace; o histórico da flag registra a mudança no nível Workspace, como na aba Workspaces da flag.
- **Flag fora do código:** a linha fica só para leitura, com o ícone de arquivo no lugar do menu.
- **A flag que não muda por workspace e já tem o workspace na lista** continua aparecendo, com o aviso "A lista
  não vale nesta flag", e pode sair da lista pelo menu.
- Entra a busca da tabela, como na aba Workspaces da flag.

### Prints (sem a barra de andaime)

Novo: `proposta-workspace-incluir-features` (o modal com as 2 flags que dá para incluir em cliente-piloto).
Refeito: `proposta-workspace-funcionalidades` (a aba Features com o menu de ações aberto).

## Rodada 6 · 2026-12-03

- **Pedido (literal):** "e a coluna de workspaces nao tem que ter frase, tem que ter os ícones ali dos workspaces como se fosse usuarios e um truncamento com popover pra ver a ista dos workspaces ativados ali."
- **Fronteira:** muda só a célula da coluna Workspaces da lista de flags. O cabeçalho, a ordenação pela quantidade e as outras colunas ficam.

### Decisões

- **Os ícones dos workspaces da lista, empilhados como avatares de usuário** (`UAvatarGroup`, tamanho
  `sm`), com o ícone de cada workspace. Até 4 ícones; do 5º em diante, "+N".
- **Ligados primeiro**, em ordem alfabética; o ícone do desligado na lista fica mais claro.
- **O clique abre o popover** com o total ("8 workspaces na lista") e 2 grupos, Ligada e Desligada, cada
  um com a quantidade; em cada linha, o ícone, o nome e a referência. A lista rola quando passa da altura.
  O clique não abre a gaveta da flag.
- **Flag que não muda por workspace:** os ícones ficam apagados, com o alerta ao lado, e o popover abre
  com o aviso de que a lista não vale e fica guardada. Sai a frase "n na lista, não vale".
- **Sem workspace na lista:** a célula fica vazia. "Não muda por workspace" sai: a coluna "Quem pode
  mudar", ao lado, já mostra isso nos ícones dos níveis.
- **O popover mostra a lista inteira, ligados e desligados.** O pedido fala dos ativados; os desligados
  entram num grupo à parte porque também estão na lista e mudam o valor do workspace. Se a lista do
  popover deve ter só os ligados, é 1 linha a tirar.
- A ajuda do "i" da coluna explica os ícones, o clique e o alerta.
- A flag 2 "Novo Editor de Workflows" ganhou 5 workspaces no mock (8 no total), para o "+N" e a rolagem
  aparecerem.

### Prints (sem a barra de andaime)

Novos: `proposta-coluna-workspaces` (o popover da flag 2, com os 8) e `proposta-coluna-workspaces-nao-vale`
(o popover da flag 10, com o aviso). Refeitos, porque mostravam as frases: `proposta-coluna-sai-do-codigo`,
`proposta-filtro-sai-do-codigo` e `proposta-filtro-quem-pode-mudar`.

## Rodada 5 · 2026-12-03

- **Pedido (literal):** "realmente esses 3 niveis devem estar num campo so de dropdown pra serem controlados? nao sao toggles diferentes entre si? o que parece fazer mais sentido? nao tenda a concordar xcomigo so porque discordei --- outro ponto: o link da docs que coloca ali no en-admin controla o banner que aparece pro user quando tem flag de usuario pra ligar e desigar. mas se nao tiver flag de user isso nem precisa ser preenchido. --- veja se vale colocar as datas relacionadas as rollout da funcionalidade aí no admin, pra trabalhar com notificaçoes no futuro. como ta na apresentaçao em pptx, funcionalidades qeu sao breaking changes pro user ter um controle de 3 meses em vez de um, a data pra deletar a flag do codigo... coisas do tipo / e na hora de tirar a flag do codigo temos que entender se ela vai SUMIR do admin ou ficar com um status de inativa, deletada, algo do tipo"
- **Fronteira:** mudam o campo "Quem pode mudar", o lugar da URL da Docs, a seção nova "Lançamento e saída do código", a coluna nova da lista e o estado da flag fora do código. A cadeia das regras, a confirmação, a aba Workspaces e o histórico ficam; o histórico só ganha as linhas novas.
- **Ver:** "Flag do timesheet" (lançamento), a flag 8 "Nova Visualização de Itens" (mudança que exige ação), a flag 7 (prazo vencido) e a flag 12 "Nova Tela de Login" (fora do código; aparece com o filtro "Fora do código" da coluna "Sai do código").

### "Quem pode mudar": 2 chaves, e não 1 lista de 4 opções

A lista de 4 opções saiu. No lugar, 2 chaves independentes: "Muda por workspace" e "Muda pelo usuário".

- Os 2 níveis são independentes: cada um é sim ou não, e as 4 combinações valem. Uma lista de 4 opções
  esconde isso e obriga a ler as 4 frases para achar a combinação.
- O formulário de hoje do en-admin já usa chave para sim ou não ("Ativo", "Oculto", "Valor Padrão").
- Um nível novo amanhã é 1 chave a mais; na lista, dobraria as opções (8).
- O que a lista tinha de bom (o efeito em frase) continua: cada chave diz o que faz, e a cadeia embaixo
  dá o resultado da combinação.
- O nome da combinação ("Ambiente e workspace" etc.) fica só onde se lê: selo, coluna da lista, filtro e
  histórico. Ali ele resume, e não se edita.
- As 2 chaves ficam num grupo com o título "Quem pode mudar", cada uma com o próprio rótulo para o leitor
  de tela (dentro do `UFormField`, as 2 recebiam o mesmo id e o nome "Quem pode mudar").

### URL da Docs só quando a flag muda pelo usuário

Sai de "Informações Gerais" e aparece ao lado do "Valor inicial para o usuário", com a chave "Muda pelo
usuário" ligada. Lido no código: `en-space@develop 459b819a5 src/components/FeatureBetaAlert.vue:111-114`
usa o `docsUrl` no "Saiba mais" do banner da tela nova, e `EntityFeaturesViewManyTable.vue:294`, na tela de
funcionalidades do usuário. As 2 telas só existem para quem escolhe, então sem o nível do usuário o campo
não tem onde aparecer. O valor fica guardado quando a chave desliga.

### Datas do lançamento: o que entrou

Seção nova "Lançamento e saída do código", com o tipo da flag e as datas da trilha da apresentação de deploy
contínuo. Elas servem às notificações do futuro; nenhuma notificação entra agora.

| Campo | Quando aparece | Por quê |
|---|---|---|
| Tipo: Lançamento, Mudança que exige ação, Teste com usuários, Operação | sempre | define a trilha e quais datas valem (apresentação e pesquisa: tipo e data de expiração de toda flag) |
| Liga no ambiente em (só leitura) | sempre | é a data do admin de ambientes (rodada 3); depois de ligar, vira "Ligou no ambiente em", lida do histórico |
| Aviso ao cliente em | Mudança que exige ação | começa o mês 1, opcional |
| Obrigatória em | Mudança que exige ação | é o "Agir até" do changelog; pelo menos 30 dias depois do aviso e depois de ligar no ambiente (mês 3 depois do mês 2) |
| Sai do código até | todos, menos Operação | prazo da engenharia para tirar a flag; sugere 30 dias depois de ligar (Lançamento) ou da data obrigatória (Mudança que exige ação), com "Usar esta data"; na mudança que exige ação, precisa vir depois da data obrigatória |

- A trilha embaixo das datas mostra os marcos na ordem (mês 1, 2 e 3 na mudança que exige ação), com o
  visto no que passou, o próximo em destaque e o prazo de sair do código vencido em amarelo. Atualiza antes
  de salvar.
- Operação não tem prazo: a flag de operação fica no código (é o desligamento de emergência).
- A lista ganha a coluna "Sai do código": o prazo, "Prazo vencido em" em amarelo, "Sem prazo", "Fica no
  código" ou "Fora do código desde", com o tipo embaixo. Filtro de várias escolhas: No código, Prazo vencido,
  Fora do código. O padrão esconde as fora do código.
- O tipo e as datas entram no histórico.

**O que não entrou:** os passos D-30, D-15, D-10, D-5 e D-1 da apresentação. São o calendário do time
(congelar, testar, avisar pilotos), e não estado da flag; as datas que o cliente sente (aviso, liga,
obrigatória) e a de sair do código já dão o gatilho para cada notificação.

### Flag fora do código: fica, só leitura

A flag que sai do código continua no admin, com o selo "Fora do código" e a data. Não some.

- **Histórico e auditoria:** quem ligou, quando, para quais workspaces. Sumir apaga a resposta a "o que o
  cliente X via em outubro".
- **Feedbacks e preferências:** lido no código, `enlighten-api@develop 435e0a686
  plugins/en-features/services/features.ts:34-43` apaga as preferências e os feedbacks junto com a feature.
  Sumir perde o que os usuários escreveram.
- **A chave não se reusa:** lido no código, `plugins/en-features/config/seeds/index.ts:8-9` cria a feature
  pela chave (`uniqueField: 'key'`) com `strategy: 'skip'`: tirar a chave do código não apaga a linha, e uma
  flag nova com a chave antiga herdaria a linha velha, com lista e escolhas. O caso Knight Capital (pesquisa,
  `RELATORIO.md`) é o risco de reusar flag antiga. Com a flag guardada, a chave fica reservada.
- **Não atrapalha:** o filtro padrão da lista a esconde.

Na flag fora do código: aviso no topo da aba Dados, formulário só leitura e sem Salvar, aba Workspaces sem
incluir nem ações, e a linha "Fora do código" no histórico, com o autor "Sistema".

### Prints (sem a barra de andaime)

Novos: `proposta-lancamento-exige-acao`, `proposta-flag-fora-do-codigo`, `proposta-coluna-sai-do-codigo` e
`proposta-filtro-sai-do-codigo`. Refeitos: `proposta-regras-da-flag` (as 2 chaves e a URL da Docs),
`proposta-gaveta-da-flag`, `proposta-confirmacao-das-regras` e `proposta-regras-escuro-es`. Saiu
`proposta-quem-pode-mudar` (a lista de 4 opções aberta).

### Perguntas em aberto

- **Quem marca "fora do código"?** Proposta: o back, sozinho, no deploy em que a chave some do código (autor
  "Sistema"). Marcar à mão deixa flag no código marcada como fora, e o contrário.
- **As datas do lançamento são do ambiente ou da flag?** O protótipo as põe no en-admin, iguais em todo
  ambiente, e só a de ligar vem do admin de ambientes. Se cada ambiente tiver a sua trilha, elas sobem para
  o admin de ambientes.
- **Dono da flag para as notificações:** sugestão de um campo "Responsável", para saber a quem avisar do
  prazo vencido. Não entrou.

## Rodada 4 · 2026-12-03

- **Pedido (literal):** "pode ter um atalho pra ir pro painel de fora pra editar ambientes, e um help em cada coluna com um "i" ao lado da label da tabela"
- **Respostas às perguntas da rodada 3 (literal):** "sobre quem pode mudar: por enquanto nao teremos regra pra isso. qualquer um com acesso ao admin na seçao de produtos pode." e "p5: pode deixar neste épico como aviso, mas nao vamos definir o escopo disso. só tem que deixar claro pro dev que precisamos ter isso e que por enquanto teremos que achar uma forma de controlar por codigo ou config dos ambientes somente com dev tendo o controle disso"
- **Fronteira:** entram o atalho para o admin de ambientes e o "i" de ajuda nos cabeçalhos das 4 tabelas. O resto fica.

### Decisões

- **O atalho "Editar no admin de ambientes" fica em 2 lugares:** na caixa do "Valor no ambiente", à
  direita do selo, como botão de contorno com o ícone de link externo (botão não é link); e no menu de 3
  pontos da flag, que volta com essa única ação. No produto, abre o admin de ambientes numa aba nova; no
  protótipo, mostra o aviso do que faria, porque o admin de ambientes não existe. No produto, enquanto
  ele não existe, o atalho não aparece (suposição; está nos requisitos).
- **O cadeado fica ao lado do selo** e o rótulo "Admin de ambientes" sai da caixa: o botão já diz para onde
  o valor leva, e a ajuda embaixo continua dizendo que o painel só exibe o valor.
- **Toda coluna com dado tem o "i" depois do rótulo** (a coluna Ações não tem): lista de Features, aba
  Workspaces da flag, aba Histórico e aba Funcionalidades do workspace. A ajuda abre no tooltip, com o
  mouse ou com o foco do teclado; o "i" é um botão com a ajuda no `aria-label`, e o clique nele não ordena
  a coluna. Um só componente para todos (`ajudaDaColuna`, em `apoio.ts`), que a coluna "Vale para os
  membros" também passou a usar.
- **"Quem pode mudar" não tem regra própria de acesso:** qualquer pessoa com acesso à seção Product do
  en-admin muda. A pergunta da rodada 3 está respondida.
- **O admin de ambientes entra no épico como aviso, sem escopo:** precisamos dele, e até ele existir o time de
  desenvolvimento controla o valor no ambiente e a data de virada, por código ou pela configuração de cada
  ambiente. O texto do aviso está na nota de requisitos.

### Prints (sem a barra de andaime)

Novos: `proposta-atalho-admin-de-ambientes` (com o aviso do clique), `proposta-menu-da-flag` e
`proposta-ajuda-da-coluna` (tooltip do "Valor no ambiente", aberto pelo foco do teclado). Refeitos:
`proposta-regras-da-flag` e `proposta-lista-de-features`.

## Rodada 3 · 2026-12-02

- **Pedido (literal):** "O que te falei sobre as regras, lembre-se de que tudo deve ser configurável. Produtos deve poder escolher as possibilidades dos 3 níveis. Mas saiba que um dos níveis não vai ser controlado pelo painel admin que você tá vendo. Esse admin é por ambiente. Teremos um super admin acima dele pra ser um admin de ambientes. Então a informação de se ta ativado no ambiente ou não simplesmente vai CHEGAR nesse admin aí que hoje é o en-admin. Então não tem como essa informação especificamente ser editável no en-admin que você tá prototipando. Esteja atento a isso. E deixe isso claro nos requisitos também"
- **Fronteira:** muda quem edita o valor no ambiente e a data de virada. O esquema da rodada 2 (3 regras, 4 opções de "Quem pode mudar", cadeia, lista guardada) fica. A casca não muda.
- **Ver:** atalho "Flag do timesheet" na barra de baixo e, nela, o botão "Admin de ambientes: ligar".

### Quem define cada regra

| Regra | Quem define | No en-admin |
|---|---|---|
| Valor no ambiente | o admin de ambientes, acima do en-admin | só leitura, com cadeado e "Admin de ambientes" |
| Data em que liga no ambiente | o admin de ambientes | só leitura, quando existe |
| Quem pode mudar (workspace, usuário) | produtos, no en-admin | editável |
| Valor inicial para o usuário | produtos, no en-admin | editável |
| Lista de workspaces e valor forçado por usuário | produtos, no en-admin | editável |

### Decisões

- **"Valor no ambiente" vira caixa de leitura:** o selo Ligada ou Desligada, o cadeado e a origem, e a ajuda
  "Definido no admin de ambientes. Este painel apenas exibe o valor." O cartão do ambiente na cadeia leva a
  mesma origem.
- **"Liga no ambiente em" também é só leitura** e aparece só quando o admin de ambientes marcou uma data.
  Nos detalhes da barra, a data vem com "· Admin de ambientes".
- **Sai o menu de 3 pontos da flag:** "Ligar no ambiente" e "Desligar no ambiente" eram as únicas ações
  dele. A barra da entidade esconde o botão quando o menu fica vazio.
- **A confirmação ao salvar só lista efeitos de nível:** o workspace que sai ou entra com lista e o usuário
  que sai. O valor no ambiente não muda mais por aqui.
- **O histórico registra o que chega do admin de ambientes**, com o autor "Admin de ambientes" e o ícone de
  servidor, no nível Ambiente. A mudança feita no en-admin continua com o nome da pessoa.
- **Simulação no andaime:** o botão "Admin de ambientes: ligar" (ou "desligar") faz o valor chegar, como
  chegaria do admin de cima. Ele atualiza o selo, a cadeia, a lista e o histórico, e apaga a data de virada
  quando a flag liga.

### Prints (sem a barra de andaime)

Refeitos nesta rodada: `proposta-regras-da-flag`, `proposta-quem-pode-mudar`,
`proposta-confirmacao-das-regras`, `proposta-gaveta-da-flag`, `proposta-historico` (com 3 linhas do admin
de ambientes) e `proposta-regras-escuro-es`. Os outros da rodada 2 não mostram campo do ambiente editável e
ficam.

### Pergunta em aberto (respondida na rodada 4)

- "Quem pode mudar" é por ambiente (o en-admin de cada ambiente define o seu) ou também chega do admin de
  ambientes? O protótipo supõe por ambiente, editável no en-admin, porque o pedido diz que só o valor no
  ambiente chega de cima.

## Rodada 2 · 2026-12-02

> A rodada 3 tirou do en-admin a edição do valor no ambiente, a data de virada e o menu de 3 pontos.

- **Pedido (literal):** "tem feature que vai ativar direto por ambiente, independente dos workspaces. em todo workspace vai ativar. tem feature que vai ativar por ambiente e ainda vai poder ser ativada ou desativada em workspaces tem feature que vai ativar por workspace e ainda poder ser tivada ou desativada por usuario tem feature que é por usuario, simplesmente / tem feature que vai poder ser sobrescrita pelas preferencias do workspace definidas no admin tem feature que vai poder ser sobrescrita pelas preferencias do usuario tem feature que simplesmente produtos vai controlar mas nao vai poder ser sobrescrita pelo cliente/pelo usuario em lugar nenhum --- esse schema de regras precisa estar contido nos requisitos e na logica visual do prototipo tambem, ok? precisa ser possivel configurar essas logicas todas."
- **Fronteira:** muda o modelo da flag e tudo o que mostra o estado: formulário, barra da entidade, menu de 3 pontos, lista de Features, abas Workspaces, Histórico e Funcionalidades. A casca não muda.
- **Ver:** atalho "Flag com os 3 níveis" na barra de baixo, ou `?tela=flag&id=2&aba=dados`.

### O esquema de regras

O estado de 4 opções sai. Cada flag passa a ter 3 regras, todas definidas por produtos no admin:

| Regra | Valores | Na tela |
|---|---|---|
| Valor no ambiente | Ligada, Desligada | "Valor no ambiente" |
| Muda por workspace | sim, não | "Quem pode mudar", 1 campo com 4 opções: "Só o ambiente", "Ambiente e workspace", "Ambiente e usuário", "Ambiente, workspace e usuário" |
| Muda pelo usuário | sim, não | (o mesmo campo) |

Os 7 casos do pedido cabem nessas combinações:

| Caso | Valor no ambiente | Quem pode mudar | Flag do mock |
|---|---|---|---|
| Ativa direto por ambiente, em todo workspace | Ligada | Só o ambiente | Nova Tela de Releases |
| Ativa por ambiente e muda por workspace | Ligada ou Desligada | Ambiente e workspace | Nova Visualização de Itens, Timesheet |
| Ativa por workspace e muda por usuário | Desligada | Ambiente, workspace e usuário | Novo Editor de Workflows |
| Por usuário, simplesmente | Ligada | Ambiente e usuário | BENI nos Campos HTML |
| Sobrescrita pelo workspace, no admin | qualquer | um nível com workspace | |
| Sobrescrita pelo usuário | qualquer | um nível com usuário | |
| Só produtos controla | Ligada ou Desligada | Só o ambiente | Nova Tela de Logs |

Ordem de decisão (a RN903 proposta): o valor forçado pelo admin vence; a base é o valor no ambiente; com
workspace, o valor da lista vence a base; com usuário e base Ligada, cada usuário escolhe (sem escolha, o
valor inicial); senão, vale a base. O texto inteiro proposto para os requisitos, com RN, RF e perguntas
em aberto, foi para a sessão do timesheet (nota `admin-feature-flags-esquema-de-regras.md` na pasta de
notas compartilhada); nenhum documento de requisito foi editado.

### Decisões

- **"Quem pode mudar" é 1 seletor de 4 opções, e não 2 chaves.** Cada opção leva a frase do efeito, como o
  seletor do estado da rodada 1, e o nome da opção é o mesmo na lista, no filtro, no selo e no histórico.
- **A cadeia das regras fica embaixo dos campos:** 3 cartões na ordem da decisão (Ambiente, Workspace,
  Usuário), o nível que não muda tracejado e apagado, e a frase do resultado com o número de workspaces da
  lista. Ela muda enquanto se edita, antes de salvar, para quem configura ver o efeito sem abrir outra aba.
- **O valor forçado por usuário aparece como nota da cadeia** ("vence todos os níveis"), e não como 4º
  cartão: ele é por pessoa e mora na aba Preferências, que não muda.
- **"Valor inicial para o usuário" troca o Valor Padrão** e só aparece quando o usuário muda a flag. Nos
  detalhes da barra, o mesmo.
- **"Ligar no ambiente em" troca "Ligar para todos em"** e só aparece com o ambiente desligado: a virada
  muda só o valor no ambiente.
- **A confirmação lista cada efeito numa linha:** o valor no ambiente que muda (com quantos workspaces),
  o nível de workspace que sai ou entra com lista, o nível de usuário que sai. Salvar sem efeito sobre
  ninguém (porte, nome, ligar o nível do usuário) não pede confirmação.
- **A lista e as escolhas ficam guardadas quando o nível delas sai.** Na flag que não muda por workspace, a
  aba Workspaces mostra a lista apagada, com o aviso e o botão "Abrir a aba Dados"; a lista de Features diz
  "n na lista, não vale", em amarelo, ou "Não muda por workspace".
- **Na lista de Features, "Quem pode mudar" mostra os 3 níveis em ícones** (globo, prédio, pessoa, na
  ordem da decisão; o que não muda fica apagado) e o nome. O filtro marca várias opções, como o do Porte.
- **Na aba Funcionalidades do workspace, sai a coluna Porte e "Quem pode mudar" fica só nos ícones**, com o
  nome no tooltip: com 6 colunas, "Vale para os membros" saía da tela. Essa coluna diz "Cada usuário
  escolhe" com o valor inicial embaixo, e avisa quando a lista não vale.
- **O menu de 3 pontos** passa a "Ligar no ambiente" ou "Desligar no ambiente", com a mesma confirmação.

### Componentes e CSS

- A cadeia era `_CadeiaDaRegra.vue` (saiu na rodada 8), com flex. O Tailwind não gerou a grade de colunas arbitrárias
  (`grid-cols-[1fr_auto_...]`), como não gerou a largura da rodada 1, e os cartões saíam empilhados.
- Os ícones dos níveis são `UIcon` com `aria-label` ("Workspace: Não muda neste nível"), para não depender
  da cor.

### Prints (sem a barra de andaime)

`proposta-regras-da-flag`, `proposta-quem-pode-mudar`, `proposta-confirmacao-das-regras`,
`proposta-lista-de-features`, `proposta-filtro-quem-pode-mudar`, `proposta-aba-workspaces`,
`proposta-flag-desligada-com-lista`, `proposta-historico`, `proposta-workspace-funcionalidades`,
`proposta-gaveta-da-flag` e `proposta-regras-escuro-es`. Saíram os 3 prints do estado de 4 opções
(`proposta-estado-no-ambiente`, `proposta-confirmacao-ligada-para-todos`, `proposta-workspace-escuro-es`).
No escuro, a barra de rolagem foi escondida antes da captura: o detector de seta lia a seta da barra como
ponteiro.

### Onde cada requisito mora (vale sobre a tabela da rodada 1)

| Requisito proposto | Onde |
|---|---|
| RF001, RF101, RF102, RF116 | aba Dados, "Flags e Comportamento" |
| RF103 | aba Dados ao salvar, e o menu de 3 pontos |
| RF109 | aba Workspaces (flag "Nova Tela de Logs") |
| RF110, RF111 | lista de Features |
| RF112 | workspace `enspace-interno`, aba Funcionalidades |
| RF401 | aba Dados, "Ligar no ambiente em" |

### Não deu

- A tela de funcionalidades do usuário (parte 3) não está no protótipo: é do produto, não do admin. A
  regra dela (só as flags que mudam pelo usuário e dão base Ligada) está no texto dos requisitos.

## Rodada 1 · 2026-12-02

A rodada 2 troca o estado de 4 opções desta rodada pelo esquema de regras. O resto vale.

- **Pedido (literal):** "precisamos poder fazer o controle disso no admin, entao so prototipar esse front de acordo com como o front ja é hoje la. só adicionar funcionalidades." E: "na tabela de feature flags tem que ter uma coluna dizendo se é uma funcionalidade grande, média ou pequena (pode ser uma tag, o que fizer mais sentido no codigo, mas tem que ser filtravel)".
- **Fronteira:** muda a lista de Features (colunas e filtros), o formulário da flag, a barra da entidade da flag (badges, detalhes e o menu de 3 pontos), entram as abas Workspaces e Histórico na flag e a aba Funcionalidades no workspace. Não muda o menu lateral, a barra do topo, o cabeçalho, a tabela do admin, a gaveta, as abas Traduções, Estatísticas, Preferências e Feedbacks, nem as abas de hoje do workspace.
- **Só as telas que mudam** (pedido da redatora na mesma rodada: "prototipe só a tela nova (ou AS telas novas, se precisar de mais de uma)"): as abas que ficam iguais aparecem só pelo rótulo, para o dev ver onde as novas entram, com o aviso "Esta aba fica como está hoje". A lista de workspaces e as outras telas do menu também ficam de fora. O valor forçado por usuário continua na aba Preferências de hoje, sem mudança.
- **Ver:** https://pernalombr4.github.io/prototipos/admin-feature-flags/ · atalhos na barra de baixo · `?tela=flag&id=11&aba=workspaces` abre direto a flag do timesheet.

### Onde cada requisito mora

| Requisito | Onde |
|---|---|
| RF101, RF102 | aba Dados, seção "Flags e Comportamento": "Estado no ambiente" com as 4 opções e a frase de cada uma; Valor Padrão só em Beta |
| RF103 | aba Dados ao salvar, e o menu de 3 pontos da flag ("Desligar a flag") |
| RF113 | aba Dados, "Informações Gerais": Porte |
| RF104 a RF109 | aba Workspaces da flag |
| RF110, RF111, RF114, RF115, RF404 | lista de Features |
| RF112 | tela do workspace, aba Funcionalidades |
| RF301 a RF304, RF405 | aba Histórico da flag |
| RF401, RF403 | aba Dados: "Ligar para todos em", com o fuso ao lado e o botão de apagar |

### Decisões

- **Porte é badge de escolha com filtro de coluna**, como Status e Risco já são no en-admin (`EntitySharedFieldsChoice` na célula e `EntitySharedFiltersChoice` no funil do cabeçalho). Tag livre não serve: o filtro precisa de valores fixos. O filtro do Porte marca mais de 1 porte (RF115); o do Estado marca 1, como os filtros de hoje.
- **Cores do Porte sem leitura de bom ou ruim** (Grande primária, Média secundária, Pequena neutra): verde, amarelo e vermelho já são do Risco, e as 2 colunas ficam lado a lado.
- **Estado no ambiente é 1 seletor com as 4 opções e a frase do efeito de cada uma**, no lugar das chaves Habilitada e Oculta. A frase diz quem vê a funcionalidade, porque "Por workspace" e "Beta" não se explicam pelo nome.
- **A confirmação diz quantos são atingidos.** "Ligada para todos" diz quantos workspaces do ambiente passam a ver; "Desligada" diz quantos workspaces da lista estavam ligados. Vem da pesquisa: quanto maior o alcance, mais atrito, e nenhum dos 10 produtos mostra o número antes de confirmar.
- **Aba Workspaces logo depois de Dados; Histórico no fim.** As abas de hoje ficam na ordem de hoje.
- **Na aba Workspaces, a coluna Ações vem primeiro, com o rótulo "Ações" e o menu ⋮ vertical**, e o clique direito na linha abre o mesmo menu, como nas listas do admin.
- **Incluir workspaces é um modal com busca múltipla e o estado escolhido antes de incluir** (Ligada ou Desligada). A busca não oferece quem já está na lista (RF106) e guarda o termo depois de cada escolha, para marcar vários seguidos.
- **O menu de 3 pontos da flag** troca "Habilitar Feature/Desabilitar Feature" por "Desligar a flag" (com a mesma confirmação) ou, com a flag desligada, "Mudar o estado", que abre a aba Dados.
- **"Ligar para todos em" some quando o estado já é "Ligada para todos"**: não há o que ligar. Salvar "Ligada para todos" apaga a data marcada, e o histórico registra a saída da data.
- **Na lista, a data de virada fica embaixo do badge do estado** ("Liga para todos em 15/01/2027 09:00"), em vez de uma coluna a mais.
- **A aba Funcionalidades do workspace tem a coluna "Vale para os membros"**, que aplica a RN903 sem o valor forçado de cada usuário. Com a flag desligada no ambiente, a linha diz "Desligada pelo ambiente", mesmo com o workspace ligado na lista. Sem essa coluna, a equipe lê "Ligada" e conclui errado.
- **Histórico: filtro por nível com os botões do filtro de escolha**, na barra da tabela. O autor da virada automática é "Sistema", com avatar de robô.

### Componentes e CSS

- Tabela: `UTable`, como no en-admin (`tables/DataTable.vue`), e não `EnTable`: o admin não usa o SDK de UI.
- Data e hora: `UInput type="datetime-local"`. O `UInputDate` pede o `@internationalized/date`, que o app não instala.
- Ícones: só lucide. Cache e Migrations usam ícones de outra coleção no admin; entram os mais próximos.
- Sem CSS próprio, fora 1 caso: a largura da barra da entidade vai em `style` (`clamp(18rem, 36%, 37.5rem)`), porque a classe `w-[clamp(...)]` não foi gerada e a barra crescia com a descrição longa.

### Maquete

- O campo de data e o período da tabela não filtram; a paginação mostra 1 página.
- As abas Traduções, Estatísticas, Preferências e Feedbacks da flag e Data, Members, Logs e Statistics do workspace mostram só o aviso de que ficam como estão.
- A gaveta não muda de largura.
- Os itens do menu, menos Features, abrem o aviso "Esta tela fica como está hoje". A tela do workspace se abre pela aba Workspaces da flag ou pelo atalho da barra de baixo.
- Recarregar a página volta tudo ao começo.

### Crítica e acessibilidade

- O filtro de coluna marca o botão escolhido com `aria-pressed` e o funil tem rótulo para leitor de tela.
- A coluna "Vale para os membros" tem o "i" com a explicação no tooltip e no `aria-label`.
- Estado não depende só de cor: cada badge de estado tem ícone e texto.
- A confirmação usa o botão vermelho só para "Desligada" e para tirar workspace; "Ligada para todos" usa o primário.
- Ponto fraco que fica: com 7 abas, a gaveta corta os rótulos (já corta com 5 hoje). É achado da casca, não desta proposta.

### Não deu

- O print das abas Preferências e da página do workspace no develop: as 2 mostram e-mail de gente de verdade, e o repositório é público.
- A exploração dos concorrentes por dentro, com conta: a pesquisa ficou nas páginas públicas e na documentação.

### O que o protótipo pede de mudança nos requisitos

Sugestões para a sessão do timesheet; nenhum documento de requisito foi editado.

- O menu de 3 pontos da flag (Habilitar e Desabilitar hoje) não tem requisito: falta dizer o que ele faz com os 4 estados.
- RF103: o texto da confirmação pode trazer o número de workspaces atingidos.
- RF112: a coluna "Vale para os membros" responde se a funcionalidade aparece de fato; vale virar requisito.
- RF301: a troca de porte também entra no histórico.
- RF401 e RF404: com a flag já "Ligada para todos", a data de virada não aparece nem no formulário nem na lista.
