# Decisões: origem da tarefa

## A proposta em 1 parágrafo

A tarefa criada pelo Spaceflow diz de onde veio, dentro da tela de Tarefas Rápidas como ela é hoje. Na sidebar do
detalhe, a lista DETALHES ganha 3 itens depois de Ticket, no padrão que a Tarefa Programada já usa: **Fluxo** (o nome,
sempre visível), **Execução** (a data e hora, com o status) e **Etapa do Fluxo** (o nome do nó que criou a tarefa). O
item de origem já aparece em Ticket e no subtítulo da sidebar. Quem pode abrir o fluxo tem o nome e a execução como
link; quem não pode vê o nome com um cadeado, que explica como pedir acesso. Embaixo da lista, 1 aviso curto diz o que
importa: "o fluxo espera esta tarefa" enquanto ela está aberta, ou o que aconteceu com o fluxo (apagado, execução fora
do histórico, erro numa etapa seguinte). Com a sidebar recolhida, o cabeçalho da aba Tarefa ganha a linha "Fluxo", ao
lado de Vencimento e Reference. O Logs de Auditoria nomeia o fluxo e a execução no evento de criação. No quadro, o
cartão ganha o selo do fluxo ao lado do selo da prioridade, e Filtros por campo ganha o item "Fluxo de origem". Na
execução, a trilha diz os nomes no lugar dos ids, e o nó Tarefa mostra a tarefa criada, com o link de volta.

## A jornada

```mermaid
flowchart LR
    A["Tarefas Rápidas: cartão com o selo do fluxo"] -->|"abrir"| B["Detalhe: Fluxo, Execução e Etapa do Fluxo na sidebar"]
    F["Filtros por campo: Fluxo de origem"] --> A
    B -->|"nome do fluxo (quem pode)"| C["Página do fluxo"]
    B -->|"data da execução (quem pode)"| D["Execução: nó Tarefa com a tarefa criada"]
    D -->|"Abrir a tarefa"| B
    B -->|"aba Item"| E["Item que disparou o fluxo"]
    B -->|"Logs de Auditoria"| G["O fluxo criou esta tarefa"]
```

## Requisitos e card · 2026-12-04

- **Pedido (literal):** "validado. pode criar os épicos (se for mais de um) ou o epico se for um só. crie e registre no
  enspace card + tarefas do card e me devolva tabelado o que foi rciado com link"
- **Validado:** o protótipo da rodada 2, como está. As decisões em aberto das rodadas 1 e 2 seguem o protótipo; ficam
  como pergunta no card só a regra de quem pode abrir o fluxo, o efeito de apagar o fluxo e a limpeza do histórico de
  execuções.
- **Corte em 2 épicos** (skill `requisitos`, "Épico pelo esforço"):
  1. **Fluxo e execução de origem na tarefa rápida**, só tela, com o back de hoje: a origem na sidebar do detalhe, o
     filtro "Fluxo de origem", o fluxo no Logs de Auditoria e o caminho da execução para a tarefa. Base lida no código
     em 2026-12-04: o nó executado já leva à execução e ao fluxo, a lista de tarefas já filtra pelo fluxo, e o registro
     de auditoria já grava o nó executado.
  2. **Origem no cartão, gravada na tarefa e com acesso ao fluxo**, back novo: o selo no cartão (a lista não devolve o
     fluxo de cada tarefa), a origem gravada (fluxo apagado e execução fora do histórico) e o cadeado de quem não pode
     abrir o fluxo (regra em aberto).
- **Requisitos:** `requisitos/README.md`, 1 pasta por épico. Os IDs não se repetem entre os épicos (o épico 2 começa em
  501), porque os prints dos 2 moram em `evidencias/requisitos/` com 1 `prints.json` só.
- **Prints de requisito:** 28 prints para 37 requisitos; 9 sem tela (rotas e leitor de tela). RF003 e RF703 marcam o
  alvo por script antes do contorno.
- **Cards no ENSPACE** (desenvolvimento-enlighten2), com o link do protótipo e o critério de aceite no campo próprio:
  - `USEA9367655F694413A8C50BDCA77133` (606057), "[TAREFAS] Origem da tarefa: fluxo e execução no detalhe, no filtro,
    no log e na execução", tarefas 27710 a 27713;
  - `USE792F62799F4F43189E43142288457` (606058), "[TAREFAS] Origem da tarefa: selo do fluxo no cartão, origem gravada
    e acesso ao fluxo", tarefas 27714 a 27716;
  - responsável, tipo, prioridade, status e branch ficaram em branco: o pedido não disse.
- **Conferido na tela** em 2026-12-04: a aba Tarefas de cada card mostra as partes, e a tarefa aberta mostra as caixas e
  o print.

## Rodada 2 · 2026-12-03

- **Pedido (literal):** "voce deve prototipar com o front da tarefa rapida exatamente como é hoje. a sidebar nao ta
  igual. isso mudaria o nosso desenho. use /investigar-codigo e olhe a tela em develop pra ver exatamente como funciona
  nossa sidebar pra enquadrar sua ideia no que temos hoej"
- **Mudou:**
  1. **A tela é a de hoje.** O protótipo copia do develop, item por item, o quadro, a barra, Filtros por campo, as
     colunas, o cartão, o rodapé, a gaveta do detalhe, a sidebar e as abas, conferidos na tela e no código do front de
     2026-12-03 (BRIEFING, "A casca da tela, item por item").
  2. **Sidebar do detalhe:** Fluxo, Execução e Etapa do Fluxo entram na lista DETALHES, depois de Ticket, com os ícones
     de fluxo, de executar e de camadas. Fluxo e Execução são link para quem pode abrir; sem acesso, cadeado com a
     explicação. Com a sidebar recolhida, os 3 ícones ficam na coluna, na cor da marca, e mostram o valor ao passar o
     mouse.
  3. **Aviso:** embaixo da lista DETALHES, no lugar que a sidebar já reserva para conteúdo extra, 1 aviso curto.
  4. **Cabeçalho da aba Tarefa:** a linha "Fluxo", no padrão de Vencimento e Reference. O cabeçalho só aparece com a
     sidebar recolhida, como hoje.
  5. **Logs de Auditoria:** o evento de criação segue o formato de hoje (ponto, avatar, selos "Criou" e "via
     Workflow"); muda o avatar, que vira o ícone do fluxo, e o texto, que nomeia o fluxo e a execução.
  6. **Cartão:** o selo do fluxo fica ao lado do selo da prioridade, no lugar onde o cartão já mostra selos.
  7. **Filtro:** "Fluxo de origem" vira 1 item de Filtros por campo, com 1 opção por fluxo e "Criadas à mão".
- **Fronteira:** muda a lista DETALHES da sidebar, o cabeçalho da aba Tarefa, o 1º evento do Logs de Auditoria, os
  selos do cartão, a lista de Filtros por campo, a trilha da execução e o painel do nó Tarefa. Não muda: a estrutura da
  gaveta, as abas, o formulário, o rodapé, a barra do quadro, as Tarefas Programadas, a página e o editor do fluxo.
- **Por que assim:**
  - a sidebar já é o lugar dos dados da tarefa, e a Tarefa Programada já mostra "Nome do Fluxo" e "Etapa do Fluxo" ali:
    a proposta usa o padrão que o produto tem, sem bloco novo;
  - o item de origem não ganhou linha própria porque Ticket e o subtítulo da sidebar já mostram a referência dele, e a
    aba Item abre o item;
  - "Disparada por" saiu da sidebar e ficou só no Logs de Auditoria: a sidebar diz o que a tarefa é, e o log diz o que
    aconteceu;
  - o aviso ficou embaixo da lista porque ali ele não empurra o formulário da aba Tarefa, o problema do bloco da rodada 1;
  - o filtro entrou em Filtros por campo porque é onde o membro já filtra o quadro.
- **Decisões em aberto para a redatora** (as da rodada 1 continuam, com estes ajustes):
  1. **Identificador da execução:** a sidebar mostra a data e hora, e o botão de copiar copia o código. Falta decidir se
     o número da execução (30546) aparece no lugar da data.
  2. **Nome do item na sidebar:** "Fluxo", como pede o espaço da sidebar, ou "Nome do Fluxo", igual à Tarefa Programada.
     O mesmo vale para "Etapa do Fluxo", que já segue a Tarefa Programada.
  3. **Lugar dos 3 itens:** depois de Ticket (protótipo), juntando a origem, ou no fim da lista, depois de Atualizado em.
  4. **Sidebar recolhida por padrão:** no quadro, o develop abre a gaveta com a sidebar recolhida até a pessoa mexer
     nela. Nesse estado, a origem aparece na linha "Fluxo" do cabeçalho e nos 3 ícones da coluna. O protótipo segue o
     develop no clique do cartão; os atalhos de "Abrir o caso" abrem com a sidebar aberta, e o atalho "Sidebar
     recolhida" mostra o outro estado. Falta decidir se a tarefa criada por fluxo abre com a sidebar aberta.
  5. **Bloco do aviso:** o slot embaixo da lista (protótipo) ou um selo junto dos selos de status.
  6. As decisões 2 a 8 da rodada 1 seguem abertas; a 9 (lugar do bloco) saiu com o bloco.
- **Descartado:**
  - **o bloco Origem no topo da aba Tarefa** (rodada 1): estrutura nova que a tela de hoje não tem, e empurrava o
    formulário para baixo;
  - **o filtro "Origem" na barra do quadro** (rodada 1): a barra de hoje não tem filtro solto; os filtros moram em
    Filtros por campo;
  - **a linha "Origem" no cabeçalho em todas as abas** (rodada 1): o cabeçalho de hoje fica só na aba Tarefa e só com a
    sidebar recolhida;
  - **a linha "Item de origem" na sidebar:** repetiria Ticket.
- **Não deu:**
  - o conteúdo dos 8 campos de Filtros por campo: só o item "Fluxo de origem" filtra;
  - o editor da descrição, o seletor de responsável e as datas são desenho, sem edição;
  - o ícone da tarefa do develop vem de uma coleção de ícones que o repositório de protótipos não tem; ficou o ícone de
    prancheta mais próximo;
  - os prints da rodada 2 saíram do site publicado, porque o servidor local, de outra sessão, não gerou as classes
    novas de estilo.
- **Achados laterais:**
  - o status cru ("pending") aparece também na sidebar do develop, nos selos;
  - com a gaveta na largura padrão, o botão "Salvar alterações" aparece cortado no rodapé da aba Tarefa (no develop e no
    protótipo, que copia o rodapé).
- **Maquete:** a mesma da rodada 1, com 1 atalho a mais em "Abrir o caso": "Sidebar recolhida". "Atualizado em" agora
  segue a criação ou a conclusão da tarefa.
- **CSS próprio:** nenhum (`<style>`, `:deep()` e `!important` não aparecem na pasta). Estilo inline só para a animação
  `entrada`.
- **Crítica e acessibilidade:**
  - **Hierarquia:** na sidebar, os 3 itens novos têm o ícone na cor da marca e o mesmo peso dos outros itens; o olho
    acha a origem sem que ela brigue com o nome da tarefa.
  - **Leitor de tela:** o link do fluxo tem o rótulo "Abrir o fluxo <nome>"; o cadeado tem o texto da explicação; os
    ícones da sidebar recolhida têm o nome do item; o selo do cartão tem o texto escondido "Criada pelo fluxo <nome>".
  - **Teclado:** o botão de copiar aparece também no foco, além do passar do mouse.
  - **Movimento:** os itens novos entram com a animação curta da casa; quem pede menos movimento não a vê.
  - **Alvo de toque:** os ícones da sidebar recolhida têm 32 px, como no develop.
  - **Nome longo:** na sidebar aberta, o nome do fluxo corta em 1 linha, como os outros valores; o nome inteiro aparece
    ao passar o mouse e na linha "Fluxo" do cabeçalho.
- **Ver:** https://pernalombr4.github.io/prototipos/origem-da-tarefa · prints em `evidencias/`:
  `proto-06-quadro-com-selo-do-fluxo.jpg`, `proto-07-sidebar-com-a-origem.jpg`, `proto-08-sidebar-recolhida.jpg`,
  `proto-09-sem-acesso-ao-fluxo.jpg`, `proto-10-filtros-por-campo.jpg`. O develop de hoje: `dev-06` a `dev-08`.

## Rodada 1 · 2026-12-03

- **Pedido (literal):** "uma tarefa precisa indicar qual fluxo a gerou e a execuçao do fluxo que a gerou. de modo claro
  pro user. como outros sistemas fazem isso? o outro chat vai precisar olhar pra isso com /prototipo fazendo uma
  pesquisa pra definir"
- **Mudou:**
  1. **Cartão:** o pé do cartão mostra o ícone do Spaceflow e o nome do fluxo, com a dica "Criada pelo fluxo <nome>".
     A tarefa criada à mão não ganha selo.
  2. **Filtro Origem** na barra do quadro: Todas as origens, Criadas à mão e 1 opção por fluxo que tem tarefa sua.
  3. **Detalhe:** a linha "Origem: <fluxo> · Execução de <data>" no cabeçalho, que leva ao bloco; o bloco Origem no topo
     da aba Tarefa, com fluxo, execução, etapa, item, quem disparou e o aviso.
  4. **Logs de Auditoria:** o 1º evento diz "O fluxo <nome> criou esta tarefa", com o ícone do fluxo no lugar do avatar,
     e embaixo "Execução de <data>, disparada por <gatilho>".
  5. **Execução:** a trilha diz "Spaceflows > <fluxo> > Execuções > <data>"; o painel do nó Tarefa ganha o bloco
     "Tarefa criada", com nome, responsável, status e "Abrir a tarefa".
- **Fronteira:** muda o cartão e a barra de Tarefas Rápidas, o cabeçalho, a aba Tarefa e a aba Logs de Auditoria do
  detalhe, a trilha da execução e o painel do nó Tarefa. Não muda: Tarefas Programadas (já têm "Nome do Fluxo" e "Etapa
  do Fluxo"), a página do fluxo, o editor do fluxo, as permissões de cargo, o resto do detalhe da tarefa.
- **Por que assim:**
  - o nome do fluxo fica sempre visível porque é a resposta a "por que recebi isto?"; esconder o nome de quem não tem
    acesso deixa a pergunta sem resposta (pesquisa: nenhum produto explica isso ao membro);
  - a execução aparece na tarefa porque nenhum produto da pesquisa faz isso por padrão, e é o que o pedido nomeia;
  - a execução se identifica pela data e hora porque é o que o membro reconhece; o código vai junto, pequeno, porque é o
    que a aba Execuções lista e o que o suporte pede;
  - o fluxo vira autor no log porque é o padrão de 6 produtos (monday.com, Pipefy, Asana, ClickUp, Jira, Twenty), e hoje
    o ENSPACE atribui a criação a quem clicou em Executar;
  - o caminho inverso fecha o ciclo: quem chega pela execução encontra a tarefa sem procurar no quadro;
  - o aviso "o fluxo espera esta tarefa" diz ao membro o efeito de concluir, que hoje ele não sabe.
- **Decisões em aberto para a redatora:**
  1. **Identificador da execução:** data e hora, mais o código (protótipo), ou o número da execução (30546), que hoje só
     aparece no endereço da página.
  2. **Quem conta como "pode abrir o fluxo":** hoje a lista de fluxos, a página do fluxo e as execuções abrem para
     qualquer membro do workspace; o item Spaceflows do menu depende do cargo. Mantida essa regra, o caso "Sem acesso"
     só aparece para o cargo sem Spaceflows no menu. O protótipo mostra o caso por fluxo para a decisão ficar visível.
  3. **O que o link do fluxo abre:** a página do fluxo como está hoje (protótipo) ou a versão que rodou. A execução já
     mostra a versão que rodou.
  4. **O que vê quem não tem acesso ao fluxo:** no protótipo, vê o nome, a execução sem link, a etapa e o item. Falta
     decidir se o item segue a permissão da categoria dele.
  5. **Gravar a origem na tarefa na hora da criação** (nome do fluxo, id e data da execução, etapa) ou resolver na
     leitura. Gravar faz a origem sobreviver ao fluxo apagado e à execução fora do histórico; resolver na leitura mostra
     o nome atual do fluxo.
  6. **Texto da execução fora do histórico:** "Esta execução saiu do histórico do fluxo. A data e o código ficam aqui
     para consulta." Depende de o ENSPACE apagar execuções antigas, o que não li.
  7. **Tarefa criada à mão:** mostra "Criada à mão, por <pessoa> em <data>" no mesmo bloco (protótipo) ou não mostra
     bloco.
  8. **Fluxo apagado:** o protótipo mostra a execução ainda "Em andamento". O que acontece com a execução quando o fluxo
     é apagado não foi lido; o texto depende disso.
  9. **Lugar do bloco:** no topo da aba Tarefa (protótipo), acima do formulário, ou recolhido numa linha que abre. Em tela
     baixa, o bloco aberto empurra o formulário para baixo.
- **Descartado:**
  - **link para o editor do fluxo:** o membro não monta fluxo; o link leva à página do fluxo, com as execuções;
  - **esconder o nome do fluxo de quem não tem acesso:** é o que ServiceNow e Asana fazem, e deixa o membro sem resposta;
  - **o diagrama inteiro na tarefa** (Camunda): pesado para o membro; o bloco diz a etapa e o link leva ao desenho;
  - **risco no nome do fluxo apagado, no cartão:** lia como "concluído"; ficou a cor apagada, e o selo "Fluxo apagado" no
    bloco.
- **Não deu:**
  - Pipefy, Jira e HubSpot no uso: pedem conta temporária, que depende do sim da redatora;
  - no ClickUp, ver o que aparece para quem não pode editar automação: a conta de pesquisa é a dona do espaço;
  - a retenção das execuções do Spaceflow e o efeito de apagar o fluxo nas execuções: não lidos;
  - o desenho da execução é uma fila de nós, sem o editor de grafo do develop;
  - os prints saíram em 800x500, o tamanho do painel do navegador usado.
- **Achado lateral:** o detalhe da tarefa no develop mostra o status cru ("pending"), sem tradução. O protótipo traduz;
  o modo "Como é hoje" mostra o cru.
- **Maquete:**
  - 12 tarefas: 8 de fluxo, 4 à mão; 5 fluxos, 1 com nome longo e 1 apagado; execuções em andamento, concluída, com erro
    e fora do histórico; tarefas genérica, de aprovação e de formulário;
  - 2 perfis em "Ver como": Administrador e Membro do Suporte, que não abre os fluxos de compras e de onboarding;
  - estados: Quadro cheio, Sem tarefas, Carregando, Erro, Como é hoje;
  - "Abrir o caso" abre direto: a tarefa do develop, com item de origem, sem acesso, fluxo apagado, fora do histórico,
    execução com erro e criada à mão;
  - o nome do fluxo e o item abrem um aviso com o destino, porque a página do fluxo e o item ficam fora do protótipo.
- **CSS próprio:** nenhum (`<style>`, `:deep()` e `!important` não aparecem na pasta). Estilo inline só para a animação
  `entrada` e para a grade do desenho da execução.
- **Crítica e acessibilidade** (design:design-critique, com os pontos de acessibilidade):
  - **Hierarquia:** no detalhe, o olho vai ao nome da tarefa e depois ao nome do fluxo, em negrito; a execução e o resto
    ficam em texto menor. Certo para a pergunta do membro.
  - **1 aviso só** no pé do bloco, o mais importante, para não virar parede de alertas.
  - **Leitor de tela:** o pé do cartão tem o texto escondido "Criada pelo fluxo <nome>", e o nome visível fica fora da
    leitura, para não repetir; o link do fluxo tem o rótulo "Abrir o fluxo <nome>"; "Ver execução" é botão com texto;
    o bloco é uma seção com título.
  - **Movimento:** o nó em andamento pulsa; quem pede menos movimento no sistema operacional não vê o pulso.
  - **Alvo de toque:** o botão de copiar o código tem 24 px, bom no desktop e pequeno no toque.
  - **Contraste:** selos e avisos usam a correção de contraste da casa (`tema-contraste.ts`).
  - **Corrigido nesta rodada:** o risco no fluxo apagado e o gatilho com maiúscula no meio da frase do log.
- **Ver:** https://pernalombr4.github.io/prototipos/origem-da-tarefa · prints em `evidencias/`:
  `proto-01-quadro-e-filtro-origem.jpg`, `proto-02-bloco-origem.jpg`, `proto-03-execucao-e-tarefa-criada.jpg`,
  `proto-04-sem-acesso-ao-fluxo.jpg`, `proto-05-log-com-o-fluxo-como-autor.jpg`. O develop de hoje: `dev-01` a `dev-05`.
