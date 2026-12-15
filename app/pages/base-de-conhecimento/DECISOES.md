# Decisões: Base de conhecimento universal

## Cards no ENSPACE · 2026-12-11

7 cards `user_story` no `desenvolvimento-enlighten2`, 1 por épico, na ordem de execução. Cada parte do épico é 1 tarefa do
card, com os requisitos em caixas de marcar e o print de cada grupo. Campos: status To Do, prioridade Média, branch develop
e aprovação do PO.

| Épico | Card | Tipo | Tarefas |
|---|---|---|---|
| 1 | [Ligar o módulo Base de conhecimento e criar as bases](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEEA65A1C17F08453C9B0BD55E81FCC) | Melhoria | 2 |
| 2 | [Permissão das bases de conhecimento no cargo](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE08294BBF00364DC1A677F15A43B61) | Inovação | 2 |
| 3 | [Entradas, coleções e campos da base](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE45FF03A64C4044A69AC5DFB71CE21) | Inovação | 6 |
| 4 | [Importar entradas e aposentar a tela antiga de perguntas](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE7B28542D80B142468927A84E6BED3) | Inovação | 3 |
| 5 | [Validade, versões e o que pede atenção](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEDC629A578BF94FB2804BDC96016B0) | Inovação | 3 |
| 6 | [A base nos agentes de IA, no BENI e no MCP](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE496471BB22124E349C2C3C85E5D62) | Inovação | 6 |
| 7 | [A base no Spaceflow](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEC87D30697B084CB99146BBAB81986) | Inovação | 3 |

## Rodada 5 · 2026-12-15 · revisão do Thiago: campos opcionais

- **Origem:** o Thiago tentou deixar campos da base obrigatórios, "como diz no RF079". "Obrigatório" ali é a relevância
  do requisito (o dev faz), não uma regra do campo: a base não tem campo obrigatório, e a entrada exige só o título
  (RN131).
- **Pedido (literal):** "Aplica a 1 e a 3".
- **Mudou:** a aba Campos de "Configurar a base" ganhou, abaixo do texto de explicação, a linha fixa "Os campos são
  opcionais: a entrada salva só com o título.", com o ícone de informação, em PT, EN e ES. Requisito RF396 na parte 1
  do épico 3, com print.
- **Fora do protótipo:** as próximas tarefas de revisão de protótipo explicam a coluna Relevância (regra na spec do
  agente de protótipos).

## Rodada 4 · 2026-12-15 · revisão do Thiago: hover em Renovar validade e ajuda da quantidade de entradas

- **Pedido (literal):** "ponto 3: hover entra" · "5: melhore a ajuda e confirme com ele no comentario, ja dizendo que
  melhorou a ajuda e mostrando o que foi feito."
- **Origem:** comentários do Thiago na tarefa de revisão do protótipo, em 14/12.
- **Mudou:**
  - "Renovar validade", em Mais ações da seleção, ganhou a dica "A validade das entradas marcadas passa para 12 meses a
    partir de hoje." (RF257, novo, na parte 1 do épico 5).
  - "Quantas entradas no máximo", no nó Base de conhecimento: o texto sob o campo diz "De 1 a 20. Limita só a resposta
    deste nó: a base continua com todas as entradas.", e o "?" diz "Quantas entradas a busca entrega ao próximo nó, das
    mais relevantes para as menos. Não muda a base nem o que o agente de IA consulta nela."
  - PT, EN e ES.
- **Fronteira:** muda a dica e a ajuda; não muda a regra de renovação (RN243) nem a faixa de 1 a 20 (RN372).
- **Em aberto:** P241 (12 meses fixos ou a validade da base) continua; a dica segue a RN243 de hoje.

## Rodada 3 · 2026-12-11 · permissão no cargo, IA no agente, gatilho do Spaceflow e tela do item do produto

- **Pedido (literal, em trechos):**
  - "Eu não sei se faz sentido a gente ter esse permissionamento aí, ou só na própria tela de permissões."
  - "se essa aba de uso pela IA deveria realmente estar dentro da base de conhecimento ou dentro dos próprios agentes
    de IA ou as duas coisas"
  - "A gente só precisa dos 2 cards, de agente de IA e dos fluxos do Spaceflow."
  - "Vale a gente criar um gatilho novo para os fluxos de Spaceflow que olhe para a base de conhecimento"
  - "quais avisos teremos na coluna de pede atenção?"
  - "É mais fácil ter um campo antes, simplesmente perguntando se é para ter validade ou não"
  - "o aviso de que a ia nao le é inutil. ta só sujando a tela."
  - "o modo como você fez a sidebar não é a sidebar do nosso código"
  - "as opções que você colocou dentro dos menus de ação, elas precisam estar padronizadas"
  - "todas as colunas precisam ter um filtro, e a coluna de validade está sem um filtro"
  - "badge de \"pronto pra ia\" é inutil"
  - "na aba de versões os botoes de restaurar e ver devem ser só ícones sem texto e tooltip"
  - "o nome do nó você deve deixar exatamente qual seria o nome original dele"
  - "O estado vazio e o estado inicial, de primeiro acesso daquela tela. São dois modos diferentes"
- **Base:** lido no código do front (en-space, develop, commit e0aa6c771) e do back (enlighten-api, develop, commit
  99eb068e0).

### O que o produto faz hoje (lido no código)

| Assunto | O que o código faz | Onde |
|---|---|---|
| Permissão | Por cargo, numa lista fixa de recursos; só a categoria tem permissão por registro. O plugin da base (`en-knowledge`) não confere permissão | front: tela de permissões do cargo; back: `plugins/en-knowledge/` |
| Base e IA | O agente guarda as bases que consulta (`knowledge_base_ids`); a base não sabe quais agentes a usam | `plugins/en-ai/schemas/agents.ts:49`, `plugins/en-ai/services/agents/resolver.ts:258` |
| Gaveta do item | Gaveta sem cabeçalho; dentro, 2 colunas: à esquerda a visão rápida (recolhida por padrão, título só leitura, status, menu ⋮, seções com rótulo em maiúsculas); à direita as pastas (Visão Geral, Comentários, Logs, Tarefas) e o formulário, com o título como campo comum e o rodapé Sair sem salvar, Salvar como rascunho e Salvar | `src/components/shared/SharedResizableDrawer.vue`, `src/components/entity/items/view/one/EntityItemsViewOnePage.vue`, `src/components/shared/SharedTwoCols.vue`, `src/components/entity/shared/EntitySharedDetailSidebarRenderer.vue` |
| Página inteira do item | Abre só pelo "Editar" do menu da linha; o clique na linha abre a gaveta | mesma tela do item, rota do item |
| Menu da linha | 1 grupo, coluna Ações fixa à esquerda. Itens: Editar, Duplicar, Enviar para Lixeira, Copiar Link. Tarefas: Editar, Duplicar, Alterar status (submenu), Arquivar, Enviar para Lixeira, Copiar Link Externo | tabela de itens e de tarefas rápidas |
| Filtro de data | Na barra, ao lado da busca: atalhos (Todo o período, Últimos 7, 14 e 30 dias, 3 e 6 meses, Último ano), calendário de 2 meses, Dia único ou Intervalo, Limpar data. Coluna de data não tem filtro no cabeçalho | `src/components/tables/parts/TablesPartsDateRangeFilter.vue`, `src/components/shared/SharedDateRangePicker.vue` |
| Campo de arquivo | Área "Clique ou arraste um arquivo...", lista com ícone, nome, tamanho e data, e os botões ver, baixar e remover; a prévia abre num modal | `src/assets/fkCustom/inputs/EnlFile/EnlFileV2.vue` |
| Spaceflow | O gatilho se identifica por tipo, escopo e ação, e já existe gatilho fora de item (caixa de e-mail, agenda, tarefa, assinatura). A base não emite evento e nenhum nó fala com ela | `plugins/en-workflows/nodes/triggers/trigger.ts`, `plugins/en-workflows/docs/pt-BR/nodes/` |
| Documento da base | Tem status de indexação (pendente, indexando, indexado, falhou); não tem validade, rascunho nem origem | `plugins/en-knowledge/schemas/knowledge-document.ts` |

### Decisões

| # | Pergunta | Decisão da redatora |
|---|---|---|
| D1 | Permissão dentro da base ou na tela de permissões | Só na tela do cargo: "Bases de conhecimento" com criar, ver, editar e excluir, e ação por base, como a categoria. A aba Permissões e o cadeado de coleção saíram |
| D2 | Uso pela IA na base, no agente ou nos 2 | No agente; a base só mostra. A aba Uso pela IA saiu. A regra "só publicadas e dentro da validade" vale sempre. Onde é usada lista os agentes e abre cada um |
| D3 | Ponto de contato com o Spaceflow | O nó de Início de hoje, com a base de conhecimento como mais uma entidade do evento e 4 eventos (criada, atualizada, excluída, vencida), filtro por coleção. O nó faz buscar, ler, criar, atualizar e arquivar; não exclui. Os 2 mostram os Dados de Saída (ajustado depois do 4º envio; antes era um gatilho próprio) |
| D4 | Avisos da coluna Pede atenção | Vencidas, Vencem em breve e Rascunhos para revisar (os que a IA ou um fluxo propôs). Cada aviso abre a base já filtrada |

### O que mudou

| Onde | Rodada 2 | Rodada 3 |
|---|---|---|
| Validade da entrada | Data, botões +6 e +12 meses e o seletor Sem validade embaixo | "Tem validade" primeiro; a data aparece só com ele ligado. O padrão vem da configuração da base |
| Avisos de IA na entrada | "A IA não lê: é rascunho" e o selo "Pronto para a IA" no anexo | Fora |
| Entrada | Gaveta própria, com o título no cabeçalho | Tela do item do produto: visão rápida à esquerda, pastas Visão Geral e Versões, título como campo, rodapé do produto. Clique na linha abre a gaveta; "Editar" abre a página inteira |
| Menu da linha da entrada | Abrir, Duplicar, Arquivar, Excluir | Editar, Duplicar, Alterar status, Arquivar, Enviar para Lixeira, Copiar Link |
| Menu da linha da base | Abrir, Configurar, Excluir | Editar, Perguntar ao BENI, Enviar para Lixeira, Copiar Link |
| Filtro da coluna Validade e Atualizada em | Sem filtro de data | O seletor de data do produto dentro do filtro da coluna |
| Anexos | Lista própria, com leitura simulada | Campo de arquivo do produto |
| Versões | Botões com texto | Só ícone, com dica |
| Onde é usada | Agentes, fluxos e o quadro dos canais (tela, IA, Spaceflow, API, MCP) | Só os 2 cartões; o agente abre por "Abrir agente" |
| Configurar a base | Geral, Campos, Permissões, Uso pela IA | Geral e Campos |
| Nó e gatilho no Spaceflow | Nome simulando a configuração | Nome original ("Base de conhecimento", "Entrada da base de conhecimento") e "Configure o nó para começar" quando está em branco |
| Andaime | Com dados, Vazio, Carregando, Erro | Mais "Primeiro acesso", em toda tela: lista, base, Onde é usada e Spaceflow |
| Topo da base | Voltar e as abas na mesma linha; o nome só na trilha | Voltar, o nome da base em título e a descrição numa linha, acima das abas, no padrão do título do Início |
| Topo da lista de bases | Sem título; a barra no alto, como Credenciais, Logs e Assinaturas | "Bases de conhecimento" em título e a descrição numa linha, no mesmo padrão do topo da base |
| Pede atenção na lista | Até 3 avisos lado a lado (vencidas, vencem em breve, rascunhos para revisar) | 1 aviso só, "N entradas pedem atenção", na cor do mais grave. Com o mouse em cima, um quadro lista cada pendência com a ação que ela pede; clicar numa abre a base filtrada |
| Nome da base na lista | Nome, descrição cortada, o número de coleções e o selo "Veio da tela antiga" | Nome e descrição. Com o mouse em cima, um cartão mostra a descrição inteira, o dono, as coleções e a data de criação, como o membro na tela de Logs. O selo da tela antiga saiu |
| Colunas da lista | Ações, Nome, Entradas, Pede atenção, Dono, Atualizada em | Mais Coleções (depois de Nome) e Criada em (antes de Atualizada em) |
| Arquivos da entrada | O clipe e a quantidade embaixo do título | Coluna Arquivos com o clipe e a quantidade; com o mouse em cima, um quadro lista cada arquivo com tamanho e se a IA já leu |
| Filtros rápidos da base | Só o nome (Publicadas, Rascunhos...) | O nome com a quantidade da coleção aberta: "Publicadas (73)" |
| Validade na tabela | Texto que mudava de tamanho: "Válida até 06/12/2027", "Vence em 4 dias", "Vencida há 6 dias" | Só a data, do mesmo tamanho em toda linha; a cor e o ícone dizem o estado (cinza válida, amarelo vence em breve, vermelho vencida). Com o mouse em cima, a dica diz "Vence em N dias" ou "Vencida há N dias". Sem data: "Sem validade" |
| Colunas das entradas | Sem data de criação | Criada em, antes de Atualizada em (a data da versão 1) |
| Versões da entrada | Cartões empilhados numa faixa de 672 px | Linha do tempo (`UTimeline`) na largura da gaveta, da versão atual para a primeira; ver e restaurar ficam na linha de cada versão |
| Onde é usada | 2 cartões numa grade com largura máxima, sobrando espaço à direita | Os 2 cartões dividem a largura toda |
| Gatilho do fluxo | Um nó próprio, "Entrada da base de conhecimento", com Base, Quando, antecedência e coleções | O nó de Início do produto: Iniciar por, Entidade do Evento e "Quando a entrada for". A base entra na lista de entidades como "(Base de conhecimento) <base>", depois de Tarefas e dos itens; os eventos têm a descrição de cada um, como "Quando o item for" |
| Nome do gatilho no fluxo | "Entrada da base de conhecimento" | O evento, como "Item criado" no produto: "Entrada vencida", "Entrada criada". A descrição diz quando: "15 dias antes de uma entrada vencer em <base>" |
| Campos do nó da base | "?" sem texto; o seletor "Só publicadas" ao lado do limite, desalinhado; um quadro SAÍDA no fim do formulário | Todo campo com "?" e texto de ajuda, e instrução embaixo onde ajuda a decidir; 1 campo por linha, o seletor embaixo do rótulo; o quadro saiu |
| Saída dos nós | Faixa SAÍDA parada | A faixa abre os Dados de Saída, como no produto: busca e a árvore de variáveis com nome, tipo e chave. Muda com a operação (buscar, ler, criar, atualizar, arquivar) e com o evento do Início |
| Perguntar ao BENI no topo da base | Botão com o BENI e o texto, do lado de Nova entrada | Só o rosto do BENI, na largura de um botão de ícone, com a dica "Perguntar ao BENI". A cada 12 s, dá um pulinho de 2 s; com o mouse em cima, fala. Quem pede menos movimento no sistema não vê o pulo |

- **Vazio e primeiro acesso:** vazio é a tela que já teve dado e ficou sem nenhum (só o título, o texto e as
  ações); primeiro acesso explica o que é a tela e lista os 3 passos para começar.
- **Perguntar ao BENI:** pedido da redatora depois do 1º envio da rodada ("pode ser só a carinha do beni com uma
  animaçao que chame atençao, mas com menor largura"). O desenho do BENI ocupa só o meio do quadro, então o
  avatar passa um pouco da borda do botão, e a barra mantém a altura.
- **Entradas, versões e Onde é usada:** pedido da redatora depois do 3º envio: arquivos "numa coluna a mais chamada
  arquivos ... com um popover"; a quantidade de volta "dentro do título mesmo do filtro"; a validade "deveria simplesmente
  ser a data"; "um campo de criado em"; nas versões "um componente que vá fazendo uma linha do tempo" na largura certa; e
  Onde é usada sem a coluna vazia. Na validade, segui o padrão de data de prazo do Linear, do Jira e do ClickUp: a data
  fixa, a cor pelo estado e o tempo relativo na dica, sem estudo novo nesta rodada.
- **Lista de bases:** pedido da redatora depois do 2º envio: título e subtítulo também na lista; "o que pede atenção,
  você precisa resumir ... em uma badge única que com hover tem um popover mostrando exatamente quais são as ações";
  coleções em outra coluna; um popover na descrição "como acontece na tela de logs, com a coluna que mostra o membro";
  tirar "Veio da tela antiga"; e a coluna Criada em. Na tela de Logs, a célula do membro abre um `UPopover` em modo hover
  com 500 ms de espera e um cartão de 288 px, e o fundo da célula fica `bg-primary/20` com o mouse em cima (en-space,
  develop, commit 17e896ca4, `src/components/entity/audit-logs/view/many/EntityAuditLogsViewManyTable.vue` e
  `src/components/entity/members/view/one/EntityMembersViewOneColumn.vue`); o cartão da base copia esse comportamento.
  O aviso de atenção abre em 200 ms, porque é o atalho para a ação. As 3 pendências não se somam 2 vezes: vencidas e
  vencem em breve contam só publicadas, e rascunhos só rascunhos.
- **Título da base:** pedido da redatora depois do 1º envio ("gostaria de ter o titulo da pagina ali no header antes
  das abas"). O Início do produto abre com título em `text-2xl` e negrito e uma linha de descrição embaixo
  (en-space, develop, commit e0aa6c771, `src/components/common/WelcomeCard.vue`); a base copia esse formato. A lista
  de bases continua sem título, como Credenciais, Logs e Assinaturas (rodada 2).
- **Spaceflow:** pedido da redatora depois do 4º envio: "help e/ou instruction em TODOS os campos" do nó, o
  alinhamento do seletor, sem "esse blockquote de saída"; no gatilho, "não ta semantico ... Quando? Entrada venceu",
  e "Seria exatamente o nosso nó de início de hoje, mas é um gatilho a mais para ele"; e "em todos os nós do
  Spaceflow ... prototipar também a aba de saída, para a gente ver exatamente as variáveis de saída". O Início copia os
  campos, os textos e as descrições do formulário do gatilho do produto (en-space, develop, commit 17e896ca4,
  `src/components/workflow/nodes/triggers/WorkflowNodeTriggerForm.vue`); o painel copia os Dados de Saída do modal do
  nó e a árvore de variáveis (`src/components/workflow/editor/WorkflowNodeEditorModal.vue`,
  `WorkflowVariableTree.vue`). A árvore usa o `UTree` do Nuxt UI. A busca devolve `data.total` e `data.entradas[]`; ler
  devolve `data.entrada` com conteúdo, campos e anexos (o texto do anexo só com "Ler o texto dos anexos" ligado);
  criar e atualizar devolvem id, título, coleção, status, versão e link; arquivar, id e status. O Início devolve o
  evento, a base e a entrada, com o dono e os campos da base; "Vencida" soma os dias para vencer, e "Atualizada" soma
  os valores anteriores.
- **Gatilho e nó em branco:** no Vazio e no Primeiro acesso, o nó e o gatilho abrem sem base nem filtro.
- **BENI no chat do SDK:** pedido da redatora depois do 5º envio: "Na nossa SDK, a gente tem todo o benoi, o front
  dele construído. Você deve usar esse front padrão, não inventar um ... numa sidebarzinha ali do lado, que só jogue a
  tela para o lado". O painel do lado direito empurra a tela, sem cobrir nada, e usa as peças do chat do
  `@be-enlighten/enspace-sdk-ui`: o cabeçalho do painel (histórico, nova conversa, tela cheia, fechar), o cabeçalho com
  o BENI e o campo da pergunta. As mensagens usam o `UChatMessages` com a mesma configuração da sessão do SDK. A
  sessão inteira do SDK (`EnAiChatsViewOneSession`) busca o chat no servidor e pede o pacote `ai`, então o protótipo
  monta as peças sem dados e simula a resposta com as entradas da base, as fontes e "Ler entrada inteira". As peças
  vêm do arquivo de cada uma, porque o índice do SDK carrega também a sessão. O antigo `_Perguntar.vue` saiu.
- **Espaçamento do título:** pedido da redatora depois do 5º envio ("melhorar o espaçamento entre título, subtítulo e
  o campo de busca"): mais espaço acima do título e entre o título e a descrição, nas 2 telas.
- **Coleções no Início:** a instrução virou frase ("Se nenhuma coleção for selecionada, o fluxo considera todas as
  coleções da base"), a pedido da redatora ("Não é vazio, todas as coleções da base ... Pode colocar um texto mais
  corrido").
- **Primeiro acesso:** pedido da redatora ("Tá muito torto esse texto, tem que melhorar o alinhamento disso"): o texto
  fica centrado numa largura maior e os 3 passos viram um cartão com número em círculo, um passo por linha.
- **Carregando:** pedido da redatora ("Deve ser skeleton. A gente, por padrão, usa skeleton"): a tabela mostra 8
  linhas de `USkeleton` com as colunas de verdade, o rodapé esconde a contagem e Onde é usada mostra 3 linhas de
  esqueleto em cada cartão.
- **A base como módulo do workspace:** pedido da redatora ("ela deixa de ser uma tela específica para o usuário criar
  pelo caminho de interface, telas, colocar ela dentro de um menu, ela passa a estar sempre disponível, ela é ativável
  nas configurações"), com a jornada aprovada depois da pesquisa ("Yes, apply it"). A pesquisa de como a concorrência
  liga e cria a base está em `pesquisa-de-mercado\runs\2026-12-11-base-de-conhecimento-ativacao\RELATORIO.md`.
  - Em Configurações › Sistema, o quadro Módulos (Correção Monetária, Comparações, Juridico, o mesmo do produto) ganha
    o interruptor Base de conhecimento, com "?". Só quem administra o workspace muda; os outros veem desligado para
    edição.
  - Ligado e salvo, o item Bases de conhecimento aparece em Módulos no menu, ao lado de Assinaturas. Ninguém monta
    tela em Interface › Telas: a entrada Knowledge › Knowledge Base, que o teste-ux montou com a tela nativa, sai.
  - O aviso de sucesso é o do produto ("Dados alterados com sucesso!") e traz "Abrir as bases".
  - Desligar pede confirmação com a lista de onde as bases são usadas (agentes de IA e fluxos). O conteúdo fica
    guardado; o menu perde o item e a lista mostra o estado de módulo desligado, com "Abrir Sistema" para quem
    administra.
  - Nova base ganha Dono (começa em quem cria) e Como começar: em branco, importar de uma categoria ou de uma
    planilha, cada opção com "?". Quando não é em branco, a base nasce e a importação abre já na origem escolhida.
    Importar arquivos saiu da criação a pedido da redatora ("importar arquivos nao deve existir aqui"); ele continua
    no Importar de dentro da base.
  - Quem vê cada base continua sendo o cargo (D1).
- **Cabeçalho do BENI sem "Uso pela IA":** a pedido da redatora ("pode tirar do prototipo tambem"), o painel diz
  "Lê só entradas publicadas e dentro da validade." A aba Uso pela IA saiu na decisão D2, e a regra vale sempre:
  o painel deixou de mostrar rascunho e vencida em base nenhuma.
- **Busca sem resultado:** a paleta mostrava sempre a linha "Perguntar ao BENI", e o aviso "Nenhuma entrada contém" nunca
  aparecia. Quando nenhuma entrada contém o termo, a paleta mostra o aviso, com o botão do BENI embaixo (RF179).
- **Restaurar versão e salvar a entrada:** os 2 quebravam ao copiar a entrada com as versões. Agora restaurar grava a
  versão nova "Restaurada da versão N", mostra o toast e deixa a gaveta aberta na linha do tempo (RF276).
- **Menu na largura do develop:** o menu da casca tinha 208 px e o do develop tem 240 px; com a largura certa, o nome
  Bases de conhecimento cabe inteiro.

### Fronteira

- A casca muda só no menu, porque a demanda é o menu: sai Knowledge › Knowledge Base e entra Bases de conhecimento
  em Módulos, quando o módulo está ligado. A tela Sistema copia a do develop (`dev-04-modulos-em-sistema.jpg`); o que
  é proposta nela é o interruptor Base de conhecimento e o aviso ao desligar.
- A gaveta e a página da entrada copiam a tela do item do produto; o que é proposta dentro dela
  é a validade, a pasta Versões e os campos da base.
- O filtro de data dentro do filtro da coluna é proposta: no produto, o filtro de data fica só na barra.
- No Início, o que é proposta é a base na lista de entidades, "Quando a entrada for", "Quando iniciar" e Coleções.
  Os outros tipos de início, Tarefas, os itens e as condicionais continuam como hoje e não estão desenhados aqui.

### Não deu

- A tela de permissões do cargo e a tela do agente não estão prototipadas: as decisões D1 e D2 mudam essas telas,
  e o protótipo só mostra o lado da base.
- 2 suspeitas, lidas só no código e sem prova na tela: as bases escolhidas no agente parecem não chegar à busca da
  IA, e a ferramenta de busca parece consultar todas as bases quando o agente não escolhe nenhuma. Para confirmar,
  é preciso um teste em develop.
- A checagem de tipos (`vue-tsc`) parou por falta de memória antes de ler o código; a conferência foi pela tela, em
  PT, ES, claro e escuro, sem erro no console.

### Crítica e acessibilidade

- O rodapé da página inteira ficava atrás da barra do andaime: ganhou margem.
- "Alterações não salvas" aparecia ao abrir a entrada sem editar, porque o editor reescreve o HTML ao montar;
  corrigido.
- O "Nome do Nó" abria vazio e obrigatório; agora abre com o nome original, como o produto faz.
- Os botões só de ícone (versões, anexos, recolher a visão rápida) têm nome para leitor de tela e dica.
- O submenu Alterar status abre pelo teclado (seta para a direita).
- A barra do andaime cobria o fim da tela no primeiro acesso: a tela agora mede a barra e termina acima dela, e o
  painel do BENI também.
- CSS próprio: nenhum.

### Ver

| Print | O que mostra |
|---|---|
| `evidencias/proposta-01-lista-de-bases.jpg` | A lista com título, a coluna Coleções e 1 aviso de atenção por base, com Bases de conhecimento em Módulos no menu |
| `evidencias/proposta-32-modulo-em-sistema.jpg` | Configurações › Sistema com o interruptor Base de conhecimento ligado e o aviso com "Abrir as bases" |
| `evidencias/proposta-33-aviso-ao-desligar.jpg` | A confirmação ao desligar o módulo, com os agentes e fluxos que usam as bases |
| `evidencias/proposta-34-nova-base-como-comecar.jpg` | Nova base com Dono e as 3 formas de começar |
| `evidencias/dev-04-modulos-em-sistema.jpg` | O quadro Módulos como está hoje no develop |
| `evidencias/proposta-04-perguntar-ao-beni.jpg` | O chat do BENI ao lado da base, com a resposta e as fontes |
| `evidencias/proposta-31-beni-escuro-es.jpg` | O chat do BENI no escuro e em espanhol, com as perguntas de exemplo |
| `evidencias/proposta-29-lista-no-primeiro-acesso.jpg` | A lista no Primeiro acesso, com o texto centrado e o cartão dos 3 passos |
| `evidencias/proposta-30-carregando-em-skeleton.jpg` | A base no Carregando, com a tabela em skeleton |
| `evidencias/proposta-19-o-que-pede-atencao.jpg` | O quadro do aviso de atenção, com cada pendência e a ação que ela pede |
| `evidencias/proposta-20-cartao-da-base.jpg` | O cartão do nome da base: descrição inteira, dono, coleções e data de criação |
| `evidencias/proposta-21-lista-escuro-es.jpg` | A lista no escuro e em espanhol, com Creada el e Actualizada el |
| `evidencias/proposta-02-tela-da-base.jpg` | O menu da entrada com Alterar status aberto |
| `evidencias/proposta-03-rascunho-da-ia.jpg` | A gaveta: visão rápida, pastas e o rodapé de um rascunho proposto pela IA |
| `evidencias/proposta-12-entrada-em-pagina.jpg` | A entrada em página inteira, aberta por Editar |
| `evidencias/proposta-13-filtro-de-validade.jpg` | O filtro da coluna Validade com o seletor de data em Intervalo |
| `evidencias/proposta-07-onde-e-usada.jpg` | Onde é usada com os 2 cartões e "Abrir agente" |
| `evidencias/proposta-17-onde-e-usada-no-primeiro-acesso.jpg` | Onde é usada no Primeiro acesso |
| `evidencias/proposta-16-base-no-primeiro-acesso.jpg` | A base no Primeiro acesso, com os 3 passos |
| `evidencias/proposta-08-fluxo-com-o-no.jpg` | O fluxo 701 com o nó pelo nome original |
| `evidencias/proposta-09-no-base-de-conhecimento.jpg` | O nó com ajuda em todo campo e os Dados de Saída da busca abertos |
| `evidencias/proposta-14-gatilho-da-base.jpg` | O Início com a base como entidade, "Vencida" e 15 dias antes |
| `evidencias/proposta-25-inicio-com-a-base-como-entidade.jpg` | O Início com uma base como entidade e a instrução nova de Coleções |
| `evidencias/proposta-26-quando-a-entrada-for.jpg` | Os 4 eventos da entrada, com a descrição de cada um |
| `evidencias/proposta-27-saida-do-inicio.jpg` | Os Dados de Saída do Início: evento, base e entrada |
| `evidencias/proposta-28-inicio-escuro-es.jpg` | O Início com os Dados de Saída, no escuro e em espanhol |
| `evidencias/proposta-15-nos-em-branco.jpg` | O Início e o nó em branco no Primeiro acesso |
| `evidencias/proposta-22-validade-so-com-a-data.jpg` | A coluna Validade só com a data, nas 3 cores, e a coluna Criada em |
| `evidencias/proposta-23-arquivos-e-filtros-com-contagem.jpg` | Os filtros com a quantidade e o quadro da coluna Arquivos |
| `evidencias/proposta-24-versoes-em-linha-do-tempo.jpg` | As versões em linha do tempo, com o conteúdo da versão 1 aberto |
| `evidencias/proposta-18-beni-no-topo.jpg` | O BENI no topo da base, com a dica aberta pelo teclado |

O print `proposta-05-permissoes.jpg`, citado na rodada 1, saiu com a aba Permissões; está no git até o commit fbad5c23.

## Rodada 2 · 2026-12-11 · cabeçalho no padrão do produto, busca da base e Perguntar ao BENI

- **Pedido (literal):**
  - "o botao Perguntar à base deve ser, na verdade, perguntar ao beni."
  - "Na hora de fazer a busca dentro da base de conhecimento, também tem um botão ali em cima, perguntar à base. Que
    deve ter o título trocado, e a busca tem uma troca entre palavra e significado. Isso não deveria acontecer.
    Deveria simplesmente funcionar a busca global, que a gente tem no Nuxt.UI e no Nuxt, como ferramenta. A gente usa
    no repositório Endocs."
  - "Visualmente, o header está um pouco bagunçado, está um pouco apertado. Colocar que a IA lê algumas entradas não é
    uma informação interessante, então pode tirar. Dá para a gente tentar deixar um pouquinho mais objetivo e um pouco
    mais no padrão dos headers das telas do Enspace mesmo."
- **Base:** lido no código do front (en-space, develop, commit e0aa6c771) como Credenciais, Logs, Assinaturas,
  Webhooks e Agentes de IA montam o topo, e no en-docs como a busca funciona (`UContentSearch` com atalho).

### O que o produto faz no topo das telas

- Credenciais, Logs e Assinaturas não têm título nem descrição acima da tabela: o nome da tela fica na trilha.
- As 3 usam a mesma barra (`TablesPartsDataToolbar`):
  - à esquerda, a busca, o período e o funil riscado;
  - à direita, relatórios, colunas visíveis, a ação da tela e a de criar (`size="sm"`, ícone de mais);
  - numa 2ª linha, os filtros (Assinaturas usa 3 seletores; a tabela de itens usa os filtros rápidos em botões).
- Importar, na tabela de itens, fica no menu da engrenagem ("Ações em lote", ícone de upload), com Lixeira.
- A seleção aparece dentro da barra, à esquerda: a contagem em verde, um separador e as ações.
- Webhooks é a única com título e descrição (`UPageCard` sem fundo); Agentes de IA abre direto nas abas (`UTabs`
  em `variant="link"`).

### O que mudou

| Onde | Rodada 1 | Rodada 2 |
|---|---|---|
| Lista de bases | Título, descrição e coluna IA ("8 de 11") | Sem título nem descrição; sem a coluna IA; Importar entradas na engrenagem |
| Topo da base | Voltar, ícone, nome, descrição, a linha "A IA lê N de M entradas" e 4 botões; abas embaixo | Voltar (ícone) e as abas na mesma linha; o nome fica na trilha |
| Barra da base | Campo de busca com o alternador Palavra e Significado | Busca da base; à direita, colunas, engrenagem (Configurar a base, Importar entradas), Perguntar ao BENI e Nova entrada |
| Filtros rápidos | Linha própria, com contagem, abaixo da barra | 2ª linha da barra, sem contagem, com ícone; clicar de novo desliga |
| Seleção | Faixa própria acima da tabela, com 5 botões com texto | Dentro da barra: contagem, Publicar, Mais ações (Mover, Renovar, Arquivar), Excluir e limpar, só com ícone e dica |
| Busca | Filtrava a tabela; Significado reordenava por relevância | Paleta do Nuxt UI (`UDashboardSearch`, o mesmo comando do `UContentSearch` do en-docs): acha pelo título, pelos campos e pelo texto enquanto se digita, agrupa por coleção (na base) ou por base (na lista), abre a entrada; atalho `/` |
| Perguntar à base | Botão com ícone de brilho | "Perguntar ao BENI", com o BENI do produto (`@be-enlighten/beni-avatar`); a 1ª linha da busca leva o termo ao BENI, que já abre com a pergunta feita; na lista, pergunta em todas as bases que a pessoa vê |
| Coluna Relevância e ícone "A IA não lê" | Na tabela | Fora: a relevância fica só no Perguntar ao BENI |

### Decisões

- **Por que a busca é uma paleta e não o campo do produto:** foi o pedido ("a busca global ... do Nuxt UI").
  O botão tem o lugar e a largura do campo de busca do produto (`w-48`), então a barra continua igual às outras.
- **Atalho `/`, não `Ctrl K`:** o `Ctrl K` já é a busca do workspace, no menu lateral.
- **Busca por significado só no BENI:** a busca da base acha por palavra (aproximada); quando a pessoa quer achar
  pelo sentido, a 1ª linha da paleta passa o termo ao BENI.
- **Regras gravadas de outras rodadas, aplicadas aqui:**
  - sem selo NOVO no Spaceflow: o nó e o gatilho novos têm a aparência dos outros nós;
  - escolha dentro de modal em dropdown com "?" por opção: a Operação do nó e o status da importação deixaram de
    ser cartões.

### Fronteira

- A barra de cima (`_BarraDaLista.vue`) deixou de ser só cópia: a busca virou proposta, e o comentário diz isso.
  Engrenagem, 2ª linha de filtros e seleção na barra são cópia do que o produto já faz.
- O resto da casca continua igual.

### Não deu

- O BENI tem 20 px no botão e na paleta: o desenho dele ocupa só o meio do quadro, e fica pequeno. O componente não
  tem prop de tamanho; está registrado para a próxima rodada.
- O texto dos modelos de ofício no mock repete o fecho ("Quedamos a disposición..."); a busca mostra o primeiro
  trecho sem variável, que nos modelos é quase sempre esse.
- A troca de tela ainda deixa a área em branco por cerca de 1 s.

### Crítica e acessibilidade

- A barra cabe numa linha a 1.600 px com a seleção ativa; com rótulos nos botões da seleção, quebrava em 2.
- Os botões só de ícone da seleção e da engrenagem têm nome para leitor de tela e dica.
- Conferido em PT e ES; nenhum texto estoura.
- CSS próprio: nenhum.

### Ver

| Print | O que mostra |
|---|---|
| `evidencias/proposta-01-lista-de-bases.jpg` | A lista sem título, sem a coluna IA, com a busca e a engrenagem |
| `evidencias/proposta-02-tela-da-base.jpg` | Voltar e abas no topo, a barra no padrão e os filtros rápidos na 2ª linha |
| `evidencias/proposta-10-busca-da-base.jpg` | A busca da base aberta pelo `/`, com a linha do BENI e as entradas da coleção Peru |
| `evidencias/proposta-04-perguntar-ao-beni.jpg` | O BENI aberto com a pergunta que veio da busca |
| `evidencias/proposta-11-selecao-na-barra.jpg` | 2 entradas selecionadas, com as ações dentro da barra |
| `evidencias/proposta-07-onde-e-usada.jpg` | A aba Onde é usada com o topo novo |
| `evidencias/proposta-08-fluxo-com-o-no.jpg` | O fluxo 701 sem selo NOVO |
| `evidencias/proposta-09-no-base-de-conhecimento.jpg` | A Operação do nó em dropdown, com "?" por opção |


## Rodada 1 · 2026-12-11 · a proposta inteira

- **Pedido (literal):** "nao precisa medir o custo, só protitpar / mas antes me traga sua proposta no corpo do chat
  aqui. como seria seu prototipo?", e, depois da proposta no chat: "Sim, prototipar".
- **Escopo aprovado no chat:** várias bases por workspace, com coleção; criar, ler, atualizar e excluir na tela, no
  agente de IA, no Spaceflow, na API e no MCP; o Spaceflow entra pela aba "Onde é usada"; a tela antiga de perguntas
  vira a base "Perguntas respondidas", por importação.

### O que mudou

| Onde | Hoje no develop | Na proposta | Por quê |
|---|---|---|---|
| Knowledge Base | 1 campo "Buscar Pergunta", que não devolve nada | Lista de bases com dono, entradas, o que pede atenção e quanto a IA lê | S2-F2 e S2-F3 da pesquisa de UX; o mercado tem várias bases por conta (Guru, HubSpot, Notion, Pipefy) |
| Tela da base | Não existe | Coleções na lateral, busca por Palavra ou por Significado, filtros rápidos (vencidas, rascunhos), seleção em lote | Os 76 modelos do caso real cabem numa base, com 5 coleções por país no lugar de 5 categorias |
| Entrada | Pergunta e resposta de categoria | Título, texto rico, campos da base, coleção, dono, validade, anexos com o status da leitura pela IA, versões com restaurar | Guru e Notion ligam validade a dono; o anexo só ajuda a IA quando a tela diz se foi lido |
| Configurar | Não existe | Geral, Campos, Permissões (cargo, grupo ou membro; Ver, Editar ou Administrar; base inteira ou coleção) e Uso pela IA | A IA segue a permissão de quem pergunta em todos os produtos lidos; "só publicadas e dentro da validade" vem do Guru |
| Perguntar à base | Não existe | Mostra as candidatas com trecho e relevância, e "Ler entrada inteira", como o agente faz | Deixa a pessoa ver o que o agente encontra antes de ligar a base a ele |
| Importar | Não existe | 3 passos: de onde (categoria, planilha, arquivos ou a tela antiga), mapa de campos e revisão (rascunho ou publicada) | Pipefy cria a base em 3 etapas; a migração dos 76 modelos e das perguntas antigas precisa de caminho |
| Onde é usada | Não existe | Agentes e fluxos que usam a base, "Ligar a um agente", "Desligar" e a tabela de canais por operação | Porta do Spaceflow aprovada no chat |
| Spaceflow | Só o nó Agente de IA alcança a base | Nó "Base de conhecimento" (buscar por campos ou por significado, ler, criar, atualizar, arquivar) e gatilho de entrada (criada, publicada, venceu, arquivada), com o selo NOVO | Nenhum produto lido liga o vencimento a um fluxo com responsável; o fluxo 701 separa escolher o modelo de escrever a minuta |

### Fronteira

- **Casca copiada, não é proposta:** menu, barra do topo, trilha ("KnowledgeBase", também em português, como no
  develop), editor do Spaceflow (abas, painel, grade, cards, zoom) e o modal de nó com as faixas ENTRADA e SAÍDA.
- **Peças de lista copiadas do `caixas-com-dominio-proprio`, com 3 mudanças:**
  - `_BarraDaLista.vue`: um slot depois da busca, para o alternador Palavra e Significado;
  - `_BarraDaLista.vue`: a busca passou de `w-48` para `w-64`, porque o texto de busca por significado é uma frase;
  - `_TabelaPadrao.vue`: a coluna de seleção com caixa de marcar (todas, indeterminado e por linha), para as ações em lote.
- **Andaime, não é proposta:** a barra de baixo com a tela, o estado da lista, o fluxo, o perfil e Reiniciar.

### Decisões

- **Coleção, não subcategoria:** coleção é pasta dentro da base, com permissão própria opcional (o cadeado). Uma base
  por assunto, não por país.
- **Entrada com campos:** os campos da base (País, Tipo de ofício, Órgão, Prazo) filtram a tela e a busca exata do nó.
  A busca por significado fica para o que o item não diz.
- **Validade:** a entrada vencida continua na base para as pessoas; a IA deixa de ler quando a base pede "só
  publicadas e dentro da validade". O dono recebe o aviso antes, e o fluxo 702 transforma o vencimento em tarefa.
- **Rascunho da IA:** o agente e o fluxo gravam rascunho por padrão; uma pessoa publica. Na tabela de canais, o agente
  atualiza e arquiva só com aprovação, e não exclui.
- **3 perfis no andaime** para ver a permissão funcionando: o Owner administra tudo; o Analista jurídico edita a base de
  ofícios e não vê Políticas de RH; a Atendente lê a base de ofícios, edita a do atendimento e também não vê
  Políticas de RH. A coleção México tem regra própria, que dá ao grupo
  Atendimento N2 só a leitura dela.
- **A tela antiga vira base:** "Perguntas respondidas" chega pela importação, com a IA desligada até alguém ligar.
- **Excluir:** base e entrada vão para a lixeira por 30 dias, como Notion e monday.

### Não deu

- **Pesquisa de UX:** S2-F1 (a tela nasce fora do menu) fica para o épico; o protótipo entra pelo item que já existe.
- **Menu e trilha em inglês** em português: achado da casca, mantido como está.
- **A lista de bases rola para o lado abaixo de 1.400 px:** a coluna Atualizada em sai da tela. Fica para a próxima
  rodada, com a largura das colunas.
- **Contagem dos filtros rápidos** mostra o total da base, não o resultado da busca.

### Maquete

- A leitura dos anexos pela IA (Na fila, Preparando, Pronto) anda sozinha em segundos.
- A busca por significado e o Perguntar à base usam relevância simulada, com corte em 60%, como a busca do back.
- O fluxo não executa: o canvas é desenho, e só os 2 elementos novos abrem configuração.
- A importação cria entradas em memória; a planilha é um arquivo de exemplo.
- Tudo volta ao começo com Reiniciar ou ao recarregar a página.

### Crítica e acessibilidade

- **Crítica de design (skill `design:design-critique`):** o cabeçalho da base empurrava a tabela para baixo; as ações
  subiram para a linha do título e a descrição ficou em até 2 linhas. A tabela de permissões rolava para o lado; os
  seletores ficaram mais estreitos e a gaveta de configuração, mais larga.
- **Acessibilidade (skill `design:accessibility-review`):** o cadeado da coleção ganhou o nome para leitor de tela; as
  barras de relevância e de preparo saíram do leitor de tela, porque o número ao lado já diz o valor; o título da
  entrada e o nome da base só marcam erro quando há mensagem. Os botões só de ícone têm nome.
- **Texto (skill `design:ux-copy`):** a ajuda de "Só entradas publicadas e dentro da validade" foi reescrita na ordem
  direta.
- **CSS próprio:** nenhum.

### Ver

| Print | O que mostra |
|---|---|
| `evidencias/proposta-01-lista-de-bases.jpg` | As bases, o que pede atenção e quanto a IA lê |
| `evidencias/proposta-02-busca-por-significado.jpg` | A base de ofícios com coleções por país e a busca por significado com relevância (trocado na rodada 2) |
| `evidencias/proposta-03-rascunho-da-ia.jpg` | Entrada proposta pelo agente de triagem, em rascunho, com o aviso para revisar |
| `evidencias/proposta-04-perguntar-a-base.jpg` | Perguntar à base: candidatas com trecho e relevância (trocado na rodada 2) |
| `evidencias/proposta-05-permissoes.jpg` | Permissões por cargo, membro e grupo, na base inteira ou numa coleção |
| `evidencias/proposta-06-importar-mapa-de-campos.jpg` | Importar de uma categoria: o mapa de campos |
| `evidencias/proposta-07-onde-e-usada.jpg` | Agentes e fluxos que usam a base |
| `evidencias/proposta-08-fluxo-com-o-no.jpg` | O fluxo 701 com o nó Base de conhecimento |
| `evidencias/proposta-09-no-base-de-conhecimento.jpg` | A configuração do nó, com as 6 operações |
