# Regras de tarefas: decisões

## Totalizador por coluna, igual às rodadas 4 e 5 do protótipo totalizadores · 2026-12-10

- **Pedido:** "validado. pode atualizar o prototipo de pontos tambem."
- **Fronteira:** muda só o totalizador do quadro. O cartão, a tabela "Por pontos", o painel e as regras ficam iguais.

| O que | Antes | Agora |
|---|---|---|
| Onde se configura | botão "Totalizador" da barra e modal "Totalizador do quadro" | no pé de cada coluna: "+ Adicionar cálculo" e o clique no cálculo |
| De quem são os cálculos | do quadro, iguais em todas as colunas | de cada coluna, até 3; "Aplicar a todas as colunas" (desligado a cada abertura do menu) leva a ação ao quadro |
| Ligar e desligar | remover o último cálculo no modal | engrenagem "Mais opções › Mostrar cálculos", só no quadro e só para quem configura; desligado, nenhum pé e nenhum espaço |
| Ligado, sem cálculo | sem pé | quem configura vê "+ Adicionar cálculo" em cada coluna; quem só usa não vê pé |
| Quem só usa | via os totais de todas as colunas | vê os totais só das colunas com cálculo, sem menu e sem engrenagem |

- **Engrenagem nova:** a barra das Tarefas Rápidas não tem engrenagem no produto; ela entra igual à da tela de itens,
  como no protótipo `totalizadores`.
- **Andaime:** "Cálculos: Com cálculos · Ligados, sem cálculo · Desligados", só na tela das Tarefas Rápidas.
- **Requisitos:** a Parte 2 do épico 1 foi reescrita (RN102 e RN104, RF105 a RF111, RF118 novo, RF116); o épico e
  o critério de aceite acompanham.
- **Ainda não feito:** os prints da Parte 2 em `evidencias/requisitos/` (o `prints.json` ainda descreve o totalizador
  antigo) e a tarefa 2 do card no ENSPACE, até a redatora autorizar a atualização do card.
- **Prints:** `evidencias/totalizador-01-menu-da-coluna.jpg`, `evidencias/totalizador-02-aplicar-em-todas.jpg` e
  `evidencias/totalizador-03-engrenagem.jpg`.

## Totalizador igual ao do protótipo totalizadores · 2026-12-10

- **Pedido:** a proposta do protótipo `totalizadores`, validada pela redatora em 2026-12-10, com os 4 ajustes na
  Parte 2 do épico 1 de Pontos.
- **Fronteira:** muda só o totalizador do quadro (botão, modal e pé da coluna). O resto do protótipo fica igual.

| O que | Antes | Agora |
|---|---|---|
| Configuração | engrenagem e modal "Configurações do totalizador" em cada coluna | 1 configuração para o quadro, no modal "Totalizador do quadro", com até 3 cálculos (Campo e Operação) |
| Modal do botão "Totalizador" | só o interruptor "Mostrar o total de pontos" | o mesmo modal do protótipo `totalizadores` (o componente é importado de lá) |
| Operações | Soma, Contagem, Média, Mínimo, Máximo | Soma, Média, Mínimo, Máximo; a contagem já está no topo da coluna |
| Base do cálculo | as tarefas carregadas | todas as tarefas da coluna no filtro e na pesquisa, pela análise de tarefas |
| Coluna vazia | "--" na Soma | 0 na Soma; "--" na Média, no Mínimo e no Máximo |
| Casas decimais, rótulo personalizado, Redefinir | no modal da coluna | saem: o rótulo é "<Operação> - Pontos" e a Média tem até 2 casas |

- **Requisitos:** a Parte 2 foi reescrita (RN102, RN103 e RF117 novos; RF104, RF115 e o antigo RF111 saíram; RF111
  agora é "Adicionar cálculo"). O épico, o critério de aceite e o README dos requisitos acompanham.
- **Acabamento visual (mesmo dia):** o pé da raia segue a rodada 2 do protótipo `totalizadores`: linha fina dentro
  da raia, rótulo "Soma · Pontos" em 12px cinza e valor em 14px médio. A Parte 2 e o épico usam "·" no rótulo.
- **Ainda não feito:** os prints da Parte 2 em `evidencias/requisitos/` e a tarefa 2 do card no ENSPACE continuam
  com o totalizador antigo, até a redatora autorizar a atualização do card.

## Unificação · 2026-12-07

- **Pedido (literal):** "seu protótipo realmente deve ser o mesmo dos pontos de tarefas. pode unificar tudo. se precisar
  mude o nome do caminho pra regras-de-tarefas ou algo assim pra fazer sentido. tem regras da tarefa e regras dos pontos,
  entao cabe.

  um prototipo so vai servir pra 2 demandas diferentes:

  pontos de tarefas e a sua parte."
- **Fronteira:** muda a organização. Cada demanda propõe o mesmo que propunha antes; as 2 únicas mudanças de proposta
  estão marcadas abaixo como "novo".

### O que mudou

| O que | Como ficou |
|---|---|
| Endereço | `/regras-de-tarefas`. Os 2 endereços antigos saíram do ar. |
| Casca | a da retenção (`_CascaDoEnspace.vue`), que navega entre Tarefas › Rápidas, o quadro de Demandas, a tela do item e o Spaceflow. A casca só de Tarefas da pontuação saiu. |
| Tarefas › Rápidas | a tela da pontuação (abas, barra, quadro e tabela, painel da tarefa, Nova tarefa, Visualizar, os 4 estados) no lugar da cópia simplificada da retenção. |
| Referência do item no cartão | **novo na pontuação:** o cartão mostra a referência do item ligado. DEM abre a tela da demanda; CHA avisa que fica fora do protótipo. |
| Lista de Tarefas Rápidas | 1 só: as 11 dos chamados (pontuação) e as 14 das demandas (retenção). Concluir uma tarefa nas Tarefas Rápidas libera o item no quadro. |
| Pontos nas tarefas das demandas | **novo na retenção:** as tarefas das demandas ganharam pontos pelas regras do workspace: 1 ponto cada, os pontos base, porque nenhuma é Urgente nem tem chamado ligado. |
| Membros | as 2 equipes juntas, 8 pessoas. |
| Painel "Regras das Tarefas Rápidas" | 1 painel, 2 abas, nesta ordem. Pontuação, a 1ª e a que abre: o antigo painel "Regras de pontuação"; desde a resposta da redatora ao P501, em 2026-12-07, cada alteração se salva sozinha, sem "Salvar regras" nem confirmação. Bloqueio por tarefas (antes "Retenção do item"): a lista e a regra; pela mesma resposta, a regra também se salva sozinha, sem o botão Salvar. Cada aba tem um "?" ao lado do nome: no hover, um popover explica a aba (o texto que antes ficava solto no topo dela). Com o épico escolhido no andaime, fica só a aba dele. Ordem, nome e "?" a pedido da redatora, em 2026-12-07. |
| Spaceflow | 2 telas: o nó Atualizar no editor do fluxo "Demanda aprovada vai para produção" (retenção) e o nó Criar tarefa rápida do fluxo "Triagem de chamados" (pontuação, ainda maquete). "Ver regras", no nó da pontuação, abre o painel na aba Pontuação. |
| Andaime | "Ir para" com as telas das 2 partes; Épico, Papel e Lista, nos 3 idiomas. Épico tem 3 botões (a pedido da redatora, em 2026-12-07): **Pontos** (sem a aba Bloqueio por tarefas; o quadro e a tela do item gravam sem a janela; as telas da retenção ficam desligadas no "Ir para"), **Bloqueio por tarefas** (sem selo, coluna, totalizador, campo de pontos, visualização "Por pontos" e aba Pontuação; o nó Criar tarefa rápida fica desligado) e **Ambos**. Substitui "Épicos 1 e 2 / Só o épico 1": o épico de pontos mostra os 2 épicos da pontuação juntos. |
| Documentos | `BRIEFING.md`, `PESQUISA.md` e este arquivo em 2 partes; as prints da pontuação levam o prefixo `pontos-`. |

### Para onde foi cada arquivo

| Antes | Agora |
|---|---|
| `tarefas-concluidas-por-opcao/*` | `regras-de-tarefas/*`, com o mesmo nome |
| `pontuacao-de-tarefas/_EditorDeRegras`, `_ModalNovaTarefa`, `_NoCriarTarefa`, `_NovaVisualizacao`, `_PainelDaTarefa`, `_QuadroDeTarefas`, `_SeletorDeCampo`, `_SeloDePontos`, `_TabelaDeTarefas`, `_Totalizador` (.vue), `pontuacao.ts`, `quadro.ts`, `rotulos.ts` | `regras-de-tarefas/`, com o mesmo nome |
| `pontuacao-de-tarefas/mocks.ts` e `textos.ts` | `mocksPontos.ts` e `textosPontos.ts` |
| `pontuacao-de-tarefas/_RegrasDePontuacao.vue` | `_AbaPontuacao.vue` (a aba do painel) |
| `pontuacao-de-tarefas/index.vue` (a tela das Tarefas) | `_TelaTarefasRapidas.vue` |
| `pontuacao-de-tarefas/_CascaDasTarefas.vue` | saiu; vale `_CascaDoEnspace.vue` |
| `pontuacao-de-tarefas/evidencias/*.jpg` | `evidencias/pontos-*.jpg` |

As rodadas abaixo citam os nomes de antes.

### Decisões em aberto para a redatora

1. **2 jeitos de salvar no mesmo painel:** respondida em 2026-12-07 (P501): as 2 abas salvam sozinhas. A aba
   Pontuação e a regra de bloqueio já mudaram ("Salvamento automático da regra" na Parte 2).
2. **Quem edita:** respondida em 2026-12-07 (P102 e P951): as 2 abas seguem a ação "Configurar" das Tarefas Rápidas.
3. **Nó Criar tarefa rápida:** segue maquete, com o canvas resumido. Entra no editor do Spaceflow completo, como o nó
   Atualizar, antes do card?
4. **Cards:** o protótipo serve a 2 demandas. Cada uma segue com o próprio card e o link para este endereço.
   Na pontuação, o combinado com a redatora já fecha os cards: o épico 1 (pontos visíveis e totalizador) vira um card
   novo, e o épico 2 (regras de peso) fica no card USE611954B4C4C84F538858A1234C9F3. O bloqueio virou 2 cards: o épico 3 (referência no cartão) e o épico 4 (bloqueio por tarefas), na seção "Requisitos do bloqueio por tarefas".

A pergunta 6 da Parte 2 ("1 botão para as 2 regras") fica respondida: 1 botão "Regras", 2 abas.

**Nome da regra (2026-12-07):** "Retenção do item" virou "Bloqueio por tarefas" (EN "Task lock", ES "Bloqueo por
tareas"), a pedido da redatora, porque "retenção" não dizia o que a regra faz. O nome vale para a aba, a regra ("regra
de bloqueio"), a seção do nó Atualizar e a janela do quadro. As rodadas da Parte 2 e as prints `proto-*` citam o nome
antigo.

### Conferido na tela (2026-12-07, PT, tema claro)

- Tarefas › Rápidas com as tarefas dos chamados e das demandas e a referência do item no cartão:
  `evidencias/unificado-01-tarefas-rapidas.jpg`.
- O botão Regras abre o painel na aba Pontuação; a 2ª aba é Bloqueio por tarefas: `unificado-02-aba-pontuacao.jpg` e
  `unificado-03-aba-bloqueio-por-tarefas.jpg` (refeitas em 2026-12-07, com a ordem, o nome e o "?" novos; ES conferido).
- O "?" da aba abre o popover no hover: `unificado-06-ajuda-da-aba.jpg`.
- Épico "Bloqueio por tarefas": sem pontos no cartão e sem a visualização "Por pontos", e o painel só com a aba
  Bloqueio por tarefas: `unificado-07-epico-bloqueio.jpg`. Épico "Pontos": o painel só com a aba Pontuação.
- A referência DEM-4106 abre a demanda na aba Tarefas.
- O nó Criar tarefa rápida, com o menu em Estrutura › Spaceflow: `unificado-04-no-criar-tarefa.jpg`.
- Mover DEM-4109 para Em produção no quadro abre a janela com as 2 tarefas abertas e os responsáveis pelo nome:
  `unificado-05-janela-do-quadro.jpg`.
- Console sem erro.

### Requisitos do bloqueio por tarefas · 2026-12-07

- **Pedido (literal):** "agora escreva os requisitos do epico de bloqueio de tarefas relacionadas a itens".
- **Onde estão:** em `requisitos/`, ao lado dos 2 épicos dos pontos, em 2 épicos pela regra do esforço (skill
  `requisitos`):
  - `3-referencia-do-item-no-cartao/REQUISITOS.md`: com o que já existe. O quadro das Tarefas Rápidas já carrega o item
    ligado de cada tarefa (`en-space@develop daefc10b5 src/components/entity/tasks/view/many/EntityTasksViewManyKanban.vue:164`);
    falta mostrar a referência no cartão;
  - `4-bloqueio-por-tarefas/`: as novidades, em 5 partes (as regras, a cobrança no servidor, a janela no quadro e na
    tela do item, a mudança pendente e o nó Atualizar). A validação de hoje não consulta tarefa, e o plugin de tarefas
    não guarda configuração (rodada 3 da Parte 2).
- **IDs:** os 2 épicos dos pontos já ocupam as faixas 001 a 299, 501 a 799 e 901 a 959. Os do bloqueio ficam em faixas
  livres, para os prints de `evidencias/requisitos/` não se sobreporem: parte 1 em 301, parte 2 em 351, parte 3 em 401,
  parte 4 em 451, parte 5 em 851, o épico em 961 e a referência no cartão em 801. Ficam com 3 dígitos porque o
  `conferir_requisitos.py` e o `prints-de-requisito.mjs` só leem ID de 3 dígitos.
- **Corte:** a parte 1 passa de 1,5 vez a mediana (22 linhas): fica inteira, porque a lista sem a regra não deixa criar
  nada, e o QA só confere as 2 juntas.
- **Conferência:** o `conferir_requisitos.py` só acusa "Rápida" (nome da Tarefa Rápida, lido como termo vago) e os
  absolutos que são a regra ("Pendente nunca libera", "nenhuma Tarefa Rápida segura").
- **Respostas da redatora (07/12/2026):**
  - "sem execeçoa de papel": a RN973 diz que a regra cobra cada pessoa, inclusive quem administra; a P961 saiu;
  - "resolva a sobreposiçao criando uma regra logica": com 2 regras atendidas na mesma gravação, a tarefa libera o
    item só se cada regra a libera (RN972, sem "em revisão"); a P962 saiu. O protótipo já fazia assim;
  - "quem tiver permissao pra configurar tarefas": RN303 na parte 1. O nome da permissão e o que vê quem não a tem
    vêm da sessão dos pontos: a ação "Configurar" das Tarefas Rápidas. A aba Bloqueio ganhou o mesmo modo de leitura
    da aba Pontuação (aviso com cadeado, menu ⋮ só com "Ver", regra com os campos desabilitados, sem Salvar), em
    RF321 a RF324 e RI301 (print `evidencias/unificado-08-bloqueio-sem-permissao.jpg`); a P301 saiu;
  - "falha o nó mas só se tiver regra. no caso, já fica valendo pra nós antigos. mas se nao tiver regra cadastrada nao
    tem pq falhar nada": os nós já salvos abrem com "Falhar o nó" (RF860), e o nó só falha quando a gravação aciona
    uma regra ativa (RN851); a P851 saiu.
- **Em aberto para a redatora:** lote na API (P351), concluir tarefa de
  outra pessoa na janela (P401) e onde a mudança pendente se guarda (P451).
- **Cards (07/12/2026), com o sim da redatora ("Criar os 2 cards"):** no `desenvolvimento-enlighten2`, com os
  campos do card de pontos (prioridade Baixa, branch da próxima minor, To Do, teste do PO):
  - épico 3: [USE587D2E57C95148E8894A29E7D033C](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE587D2E57C95148E8894A29E7D033C)
    (id 607576), tipo Melhoria, 1 documento só: as caixas e os 3 prints ficam na descrição, sem tarefas;
  - épico 4: [USED19C4D5C25BC4A4494AD45FC7AAD8](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USED19C4D5C25BC4A4494AD45FC7AAD8)
    (id 607578), tipo Inovação, com as tarefas 28384 a 28388 (as 5 partes).
- **Prints de requisito:** 37 prints em `evidencias/requisitos/` (commit 5d093d2), com as cenas `bq*` no
  `requisitos/prints.json`. Sem print, com o motivo no `prints.json`: a parte 2 inteira (regra do servidor), RF321
  (tela de permissões fora do protótipo), RF407 e RF457 (recusa vinda de outra sessão), RF860 e RF856 a RF859 (nós
  salvos antes da entrega, execução e log).
- **RF312 mudou para o que o protótipo faz:** trocar a categoria volta a regra a 1 grupo com 1 condição sem valor.
- **RF855 no protótipo (a pedido da redatora, em 07/12/2026):** no nó Atualizar, "Tarefas Rápidas › Regras" virou
  link dentro da frase "Configure as regras em Tarefas Rápidas › Regras.". O clique leva às Tarefas Rápidas com o painel
  "Regras das Tarefas Rápidas" aberto na aba "Bloqueio por tarefas". É link, e não botão, porque fica no meio da frase.

### Não deu

- **Link antigo:** quem tem o link de `pontuacao-de-tarefas` ou de `tarefas-concluidas-por-opcao` cai no 404. Um card do
  ENSPACE com um desses links precisa do endereço novo.

## Parte 1: Pontuação de tarefas
### Rodada 1 · 2026-12-05

- **Pedido (literal):** "Sim, siga assim", em resposta a "Faço o protótipo novo e divido o card em 2 épicos, como proposto?".
- **Fronteira:** muda o que mostra, edita e calcula pontos nas Tarefas Rápidas e no nó "Criar tarefa rápida"; não muda a casca, as raias, o resto do cartão, o resto do painel nem o resto do nó.

#### Os 2 épicos

| Épico | O que entra | Por quê separado |
|---|---|---|
| 1. Pontos visíveis e totalizador | Pontos no cartão, na tabela, no painel (ver e editar) e na criação; totalizador no pé da raia; Pontos na lista de campos e na ordenação da visualização | usa o que o produto já tem: o campo `points` existe, o totalizador existe no kanban de itens |
| 2. Regras de peso | Regras do workspace (base, lista, limites), cálculo na criação, explicação na tarefa, 3 modos no nó do Spaceflow | novo no back; precisa de seletor de valor por opção e de seletor de campo por relação fora do Spaceflow |

O andaime "Regras › Só o épico 1" mostrava a tela sem nada do épico 2 (saiu na unificação: o andaime Épico agora separa pontos e bloqueio por tarefas).

#### Onde ver cada parte

| Parte | Onde no protótipo |
|---|---|
| Pontos no cartão | quadro: selo com estrela ao lado da prioridade; passar o mouse mostra a explicação |
| Totalizador | pé de cada raia: "Soma - Pontos"; a engrenagem abre "Configurações do totalizador" |
| Coluna Pontos | aba "Por pontos" (tabela ordenada por pontos) |
| Pontos na visualização | "+ Visualizar": "Pontos" com selo "Novo" na lista de campos; no Kanban, em "Ordenar cartões" |
| Pontos no painel | clique num cartão: DETALHES e o campo "Pontos"; com o papel "Membro", só leitura |
| Explicação | painel: "Como a pontuação foi calculada", com base, regras atendidas e total |
| Pontos na criação | "Nova tarefa": campo "Pontos" depois de Prioridade, com o cálculo das regras ao vivo |
| Regras do workspace | botão "Regras de pontuação" na barra |
| Campo removido | regra 9 da lista: "Canal" riscado e o aviso |
| Nó do Spaceflow | andaime "Spaceflow": seção Classificação, "Pontos da tarefa" |

#### Decisões

| O que | Por quê |
|---|---|
| Protótipo novo, sobre a tela de hoje, e não iteração do `tarefas-rapidas` | o `tarefas-rapidas` é um redesenho inteiro da tela; a pontuação precisa ser julgada no lugar onde ela vai entrar |
| Regras em painel lateral aberto pela barra das Tarefas Rápidas | o card pede "acessível pela tela de Tarefas rápidas"; o painel lateral é o padrão de configuração da tela |
| O botão das regras tem rótulo e contorno, os vizinhos são só ícone | regra que não se acha não é usada; ação clicável leva contorno e ícone |
| Membro vê as regras em leitura, com cadeado | quem pergunta "por que tantos pontos?" precisa ler a regra sem pedir a quem administra |
| Cada linha: campo, condição, valor, peso | o formato do card e o padrão de HubSpot e Zoho |
| Campo pelo seletor em camadas (Tarefa, Item ligado › Chamados › Cliente › Tier) | o card pede navegar por relação; a camada mostra de onde vem o campo |
| Valor pela opção do campo, nunca texto livre | o card pede "VIP 3", não o valor técnico; o construtor de condicionais de hoje usa texto livre e não serve aqui |
| "Está entre uma lista" vira "é um destes", com escolha de várias opções | é o que a condição faz; "entre" sugere intervalo numérico |
| Operadores por tipo: opção (igual, diferente, um destes, vazio, preenchido), número (igual, maior, menor, vazio, preenchido) | não se oferece "maior que" para Tier |
| Peso aceita negativo e mostra o sinal (+3, -2) | o card pede desconto para chamado interno |
| Pontos base, mínimo e máximo juntos numa seção no topo; as regras vêm depois | base e limites valem para o total (rodada 3, a pedido da redatora) |
| O total nunca fica abaixo de 0, mesmo sem piso | o campo `points` aceita só a partir de 0 |
| Regra incompleta ou com campo removido fica fora da conta, com aviso na linha | o card pede aviso na configuração e que a execução não pare |
| Salvar pede confirmação: "as tarefas que já existem não mudam" | o card proíbe recalcular; a pesquisa mostra que mudar regra pede decisão sobre o passado |
| A explicação se grava na criação, com o total | a regra pode mudar depois; a tarefa precisa explicar o número que tem |
| Tarefa sem explicação gravada (criada antes) diz isso no tooltip | 0 pontos sem motivo parece erro |
| Selo de pontos só quando a tarefa tem mais de 0 | o cartão já é cheio; o 0 não informa |
| Na criação, Pontos começa com o cálculo das regras sobre a tarefa; trocar o número vira "definido à mão", com o atalho "Usar o cálculo das regras (n)" | a tarefa criada no quadro não tem item, então só as regras sobre a tarefa contam; quem cria pode saber mais que a regra |
| Editar Pontos no painel: quem criou ou administra; salva ao sair do campo | a mesma condição do campo no produto; o padrão de salvar do painel |
| Totalizador: o modelo do kanban de itens (campo, operação, casas, rótulo), sem moeda | é o que o produto já tem; moeda não cabe em pontos |
| Totalizador ligado por padrão, com Soma | o motivo da demanda é ver a carga por coluna; ver a pergunta P3 |
| Nó: 3 modos ("Regras do workspace", "Regras deste nó", "Número ou variável") | o card pede a lista no nó como alternativa ao `task_points`, e o `task_points` continua |
| Nó novo abre em "Regras do workspace"; nó com `task_points` preenchido abre em "Número ou variável" | o fluxo que existe não muda de comportamento |
| "Regras deste nó" usa os campos do gatilho, pela árvore de variáveis | a árvore do Spaceflow já navega por relação |

#### Descartado

| O que | Por quê |
|---|---|
| Fórmula com `math()` no lugar da lista | é o que o card quer tirar |
| Recalcular os pontos ao mudar a regra | o card proíbe |
| Testar as regras com um chamado de exemplo, no painel das regras e no nó | tirado na rodada 2, a pedido da redatora |
| Total no topo da raia, ao lado do nome (Notion, Twenty) | o ENSPACE já põe o totalizador no pé da coluna no kanban de itens |

#### Não deu

- Exploração por dentro de concorrente: depende de conta, e não houve o sim para criar.
- O seletor de "Filtros por campo" das Tarefas Rápidas não foi lido; pode servir para escolher valor por opção.

#### Maquete (não é proposta)

- Descrição da Nova tarefa em texto simples; no produto, editor de texto rico.
- O canvas do Spaceflow é só gatilho, nó e fim; as seções Geral e Datas do nó estão resumidas.
- Nova Visualização sem ícone, descrição, construtor do cartão, filtros e visibilidade.
- Barra: período, colunas, exportar, arquivadas, lixeira e "Filtros por campo" não funcionam.

#### Perguntas que o protótipo levantou

| ID | Pergunta | O que muda |
|---|---|---|
| P1 | O nó precisa de regras próprias, ou só as do workspace bastam? O card deixa ao dev avaliar | sai o modo "Regras deste nó" e o épico 2 fica menor |
| P2 | Com regras do workspace e `task_points` no nó, qual vale? O protótipo: o modo escolhido no nó | regra de precedência |
| P3 | O totalizador vem ligado por padrão? No kanban de itens, vem desligado | padrão da visualização |
| P4 | Quem altera as regras: só quem administra o workspace? | permissão |
| P5 | A tarefa que muda de item ligado depois de criada mantém os pontos? O protótipo: mantém, como o card manda | regra de recálculo |

#### Para o dev

- Hipótese, sem experimento: no nó, `task_points` com variável de relação (Chamado › Cliente › Tier) não resolve, porque só o nome e a descrição buscam o item relacionado. Confirmar num fluxo antes de estimar o modo "Regras deste nó".
- A explicação da pontuação não tem campo no `Task`; caberia em `meta`.

#### Crítica e acessibilidade

Conferido na tela em 2026-12-05, em PT, EN e ES, claro e escuro, com os papéis Administra e Membro.

| Achado | O que foi feito |
|---|---|
| "Prioridade" (da tarefa) e "Chamados › Prioridade validada" (do item) confundiam na lista de regras | campo da tarefa mostra "Tarefa › Prioridade" |
| Aviso de limite e de regra incompleta em amarelo, texto pequeno sobre fundo claro, abaixo do contraste AA | texto em cinza escuro com o ícone de alerta em amarelo |
| "Pelas regras de pontuação: 1 ponto: base 1." com 2 dois-pontos | "Calculado pelas regras de pontuação. 1 ponto: base 1." |
| No painel do nó, o caminho do campo ficava cortado | painel do nó mais largo |
| Selo de pontos, totalizador e botões só de ícone | todos com nome acessível; o total da raia é lido como "Soma - Pontos na coluna Pendente: 17" |
| Regras em leitura para o Membro: campos desabilitados, com o aviso de cadeado no topo | mantido; o aviso explica por que não dá para editar |

### Rodada 2 · 2026-12-07

- **Pedido (literal):** "pode tirar o testar as regras. nao da pra ter isso. alem disso, o form ta bom, o schema dele. mas perceba que esteticamente tem uns campos grandes, outros na metade do tamanho ou mesmo 1/3 e ta dando sensçaao de \"quebrado\". deixe mais fluida a aparencia"
- **Fronteira:** muda só a aparência do editor de regras (painel do workspace e nó do Spaceflow) e tira o teste; a ordem e o conteúdo do formulário ficam como estavam.

| O que | Por quê |
|---|---|
| Sai "Testar as regras" do painel das regras e "Testar com o chamado" do nó | pedido da redatora: não dá para ter no produto |
| As seções com o mesmo cabeçalho: título, ajuda em cinza e linha divisória entre elas | antes, "Pontos base" era rótulo de campo e as outras eram título de seção, cada uma com um tamanho |
| Pontos base, Mínimo e Máximo na mesma grade de 3 colunas, com a mesma largura; o campo base fica na largura da coluna Campo das regras | antes, base com 192 px, limites com 160 px e as regras na largura toda davam a sensação de tela quebrada |
| Colunas da regra proporcionais (Campo, Condição, Valor, Peso), sem largura fixa no Peso | o Peso de largura fixa ficava apertado ao lado das outras colunas |
| A ajuda do peso ("Peso positivo soma...") sobe para a ajuda da seção Regras | uma ajuda por seção, no mesmo lugar |

Conferido na tela em 2026-12-07: painel do workspace em PT no escuro, nó do Spaceflow em ES no escuro.

### Rodada 3 · 2026-12-07

- **Pedido (literal):** "pontos base e limites devem estar juntos, no topo do form. os 3 campos devem aparecer juntos numa seçao unica."
- **Fronteira:** muda só a ordem das seções do editor de regras (painel do workspace e nó do Spaceflow).

| O que | Por quê |
|---|---|
| Uma seção "Pontos base e limites" no topo, com Pontos base, Mínimo e Máximo lado a lado, na mesma largura | pedido da redatora; os 3 valem para o total, não para uma regra |
| Uma ajuda só para a seção: o que são os pontos base e que mínimo e máximo são opcionais | as 2 ajudas de antes viraram uma, no lugar do cabeçalho |
| A lista de regras vem depois, sem mudança | o pedido não toca nela |

Conferido na tela em 2026-12-07: painel do workspace em PT, no escuro.

### Requisitos da pontuação · 2026-12-07

- **Pedido (literal):** "escreva os requisitos e o card a partir do regras-de-tarefas atualizado. finalizou agora".
- **Onde estão:** `requisitos/1-pontos-visiveis-e-totalizador/` (com o que já existe: a tarefa já tem o campo de pontos)
  e `requisitos/2-regras-de-peso/` (as novidades: regras por workspace e cálculo na criação), cada um com 3 partes. O
  índice dos 4 épicos da pasta está em `requisitos/README.md`.
- **Cards:** o épico 1 vira card novo; o épico 2 reescreve o card de pontuação que já existia, com o pedido da redatora.
- **Prints:** `requisitos/prints.json`, com as cenas da pontuação; os requisitos do servidor saem com o motivo no lugar
  do print.
- **Em aberto para a redatora:** totalizador ligado por padrão (P101), quem edita o totalizador (P102), a API ordenar por
  pontos (P201), quem edita as regras (P951), os 2 jeitos de salvar (P501), reaproveitar a árvore de variáveis do
  Spaceflow (P502), as regras próprias do nó (P701) e a variável pela relação (P702).

### Respostas da redatora · 2026-12-07

| Pergunta | Resposta (literal) | O que mudou |
|---|---|---|
| P101, totalizador ligado por padrão | "nao, tem que ativar. defina onde o user vai ativar isso." | O totalizador começa desligado. O botão "Totalizador" da barra do quadro abre o modal "Totalizador do quadro", com a chave que liga o total nas 4 colunas, para todos que usam a visualização. A engrenagem de cada coluna continua para ajustar a coluna. RF105 a RF110. |
| P102, quem edita o totalizador | "tem que seguir as mesmas permissoes de quem pode configurar tarefas (talvez tenha que criar uma permissao nova ...)" | Lido no código: a permissão de Tarefas Rápidas tem só criar, ver, editar e excluir, sem configurar. Concordo com a permissão nova: a ação "Configurar" nas Tarefas Rápidas (RF571, RF572). No épico 1, que não depende do 2, quem configura é o Proprietário (RN101). |
| P201, a API ordenar por pontos | "nao precisa" | A pergunta saiu. RF202 e RF212 ficam como estavam. |
| P951, quem edita as regras | "olhe pelas permissoes tambem" | A mesma ação "Configurar" (RN501); o Proprietário tem sempre, e o Visualizador não recebe. |
| P501, P502, P701, P702 | "nao entendi" | Reescritas em linguagem direta. P502 e P702 são do dev; P501 e P701 seguem com a redatora. |
| P501, os 2 jeitos de salvar | "nao matenha diferença. tem que salvar automatico nos 2" | A aba Pontuação salva cada alteração sozinha, 700 ms depois da última mexida, sem "Salvar regras", "Cancelar" nem confirmação. O pé mostra "Salvando..." e "Alterações salvas", no lugar do toast de cada alteração. Máximo menor que o mínimo não se salva, e os limites salvos continuam valendo. RF515, RF551, RF554, RF556 e RF557; saíram RF552, RF553 e RF555. A aba Bloqueio por tarefas (gaveta com Salvar) foi repassada à sessão do bloqueio, com as palavras da redatora. |
| P701, as regras só do nó | "as regras do nó pode botar agora mesmo." | "Regras deste nó" fica no nó Criar tarefa rápida (RF721 a RF723), e a pergunta saiu. O P702 (a variável pela relação) segue com o dev. |
| P502, P702 e o resto | "de resto aceito as sugestoes" | P502 e P702 ficam no card como perguntas ao dev. |

Leitura do código (rascunho, fora do card): `en-space@develop a2d6ea0e7 src/composables/usePermissions.ts:64` (Tarefas
Rápidas com create, read, update e delete) e `enlighten-api@develop fcf3b733a
plugins/en-workspaces/class/modules/PermissionsManager.ts:337` (Proprietário com tudo, Visualizador só lê).

## Parte 2: Bloqueio por tarefas (antes "Retenção do item")
### A proposta em 1 parágrafo

A configuração mora nas **Tarefas Rápidas**, no nível do workspace: o botão **Regras** da barra das Tarefas Rápidas
abre o painel **Regras das Tarefas Rápidas**, aba **Retenção do item**. A Tarefa Rápida é do workspace e só aponta
para o item; a categoria não tem ligação com tarefa. Cada **regra de retenção** diz de que **categoria** são os itens,
**quando o item recebe** certos valores (grupos de condições: 1 campo de opções da categoria e os valores aceitos por
condição; dentro do grupo, todas valem; entre grupos, basta 1) e **quais Tarefas Rápidas liberam o item** (status Em
andamento, Bloqueada, Concluída e as ações Arquivada e Na lixeira; Pendente sempre segura). Contam todas as Tarefas
Rápidas do item, de qualquer origem; as Tarefas Programadas não contam; item sem Tarefa Rápida grava. A regra cobra a
gravação que muda um campo dela e deixa o item atendendo a regra, na validação que o servidor faz antes de gravar
qualquer item, menos a de Assinaturas. No quadro, a coluna de um valor cobrado ganha o ícone; mover com Tarefa Rápida
que segura o item abre a janela **Mover para <opção>**, com o nome da regra e as tarefas; na tela do item, a janela
**Salvar o item**. "Abrir as tarefas do item" guarda a **mudança pendente** na aba Tarefas. No Spaceflow, o nó
Atualizar ganha a seção **Retenção do item**, com o select "Quando uma regra de retenção segurar o item": Falhar o nó
(padrão) ou Ignorar a regra neste nó.

### A jornada

```mermaid
flowchart LR
    T["Tarefas › Rápidas"] -->|"Regras"| A["Painel Regras das Tarefas Rápidas › Retenção do item"]
    A -->|"Criar regra ou o nome"| B["Regra de retenção › Definição"]
    B -->|"Salvar ou voltar"| A
    T -->|"referência do item no cartão"| H
    B -->|"a regra vale no quadro"| D["Quadro de Demandas › coluna com o ícone"]
    D -->|"Mover para, com Tarefa Rápida que segura"| E["Janela Mover para <opção> › Regra de retenção: <nome>"]
    D -->|"nada segura"| F["Cartão na coluna nova"]
    E -->|"Concluir nas linhas, depois Mover"| F
    E -->|"Cancelar ou Esc"| G["Cartão volta à coluna de origem"]
    E -->|"Abrir as tarefas do item"| H["Aba Tarefas do item › Mudança pendente"]
    H -->|"liberar as tarefas, depois Mover para <opção>"| F
    B -->|"a regra vale no Spaceflow"| S["Nó Atualizar › Retenção do item › Falhar o nó ou Ignorar a regra"]
```

### Critérios de aceite (para o card)

Lista viva: cada rodada atualiza. Vira o card depois da aprovação do protótipo.

**Regras das Tarefas Rápidas**
1. A barra das Tarefas Rápidas tem o botão "Regras", que abre o painel "Regras das Tarefas Rápidas", com as abas
   "Retenção do item" e "Pontuação" (a pontuação é do protótipo Pontuação de tarefas).
2. A aba Retenção do item lista as regras do workspace numa tabela: Ações (1ª coluna, menu ⋮ com Editar, Duplicar,
   Ativar ou Desativar e Excluir), Nome, Ativa, Categoria, Quando o item recebe e Liberam o item. Sem regra, o estado
   vazio com "Criar regra".
3. "Criar regra", "Editar" e o nome da regra abrem a regra no mesmo painel, aba Definição, com a seta que volta à lista:
   - Nome (até 50 caracteres), Descrição (até 100) e Ativa;
   - "Categoria do item": 1 categoria do workspace; trocar a categoria limpa as condições;
   - "Quando o item recebe": grupos de condições; cada condição tem 1 campo de opções da categoria escolhida, "é um de"
     e 1 ou mais valores; "Condição (e)" soma condição ao grupo; "Grupo (ou)" soma grupo;
   - "Tarefas Rápidas que liberam o item": Status (Em andamento, Bloqueada, Concluída) e Ações (Arquivada, Na
     lixeira). Padrão: Concluída, Arquivada e Na lixeira. Pendente não é opção: sempre segura;
   - Salvar só libera com Nome, categoria, 1 valor em cada condição e 1 status ou ação marcados; o tooltip diz o que
     falta.
4. A regra avisa quantos itens da categoria já atendem à regra com Tarefa Rápida que ela não libera, e diz que a regra
   não muda esses itens: cobra a próxima gravação que mexer nos campos da regra.
5. A regra guarda o valor interno de cada opção. Renomear a opção não muda a regra.
6. Regra desativada fica salva e não cobra nenhuma gravação.

**Quando a regra cobra**
7. A regra trata só dos itens da categoria dela. O item atende a regra quando atende a 1 dos grupos; dentro do grupo,
   todas as condições.
8. A regra cobra a gravação que muda um campo da regra e deixa o item atendendo a regra. Gravação que não mexe nos
   campos da regra passa.
9. Contam todas as Tarefas Rápidas ligadas ao item, de qualquer origem: tela, Spaceflow, API e tarefa externa.
   Arquivadas e na lixeira contam, e liberam só se a regra marcar a ação. As Tarefas Programadas não contam.
10. Item sem Tarefa Rápida grava.
11. A regra vale em toda gravação do item, porque o servidor a cobra antes de gravar: tela do item, quadro (arrasto e
    "Mover para"), API, MCP, BENI e Spaceflow (no nó Atualizar, a opção do nó decide). A gravação feita por Assinaturas
    não é cobrada.
12. O servidor recusa a gravação com o nome das regras e a lista das Tarefas Rápidas que seguram o item: nome, status e
    responsável.

**Quadro e tela do item**
13. A coluna de um valor que alguma regra ativa da categoria cobra mostra o ícone de lista com marcas e, ao passar o
    mouse, "Pode exigir as Tarefas Rápidas concluídas." com o nome das regras.
14. Soltar o cartão na coluna, ou "Mover para" no menu do cartão, com Tarefa Rápida que segura o item, abre a janela
    "Mover para <opção>": o item, "<origem> → <destino>", "Regra de retenção: <nomes>" e as Tarefas Rápidas que
    seguram.
    - A Tarefa Rápida genérica tem "Concluir" na linha, com a permissão de hoje; as de aprovação e de formulário dizem
      onde concluir.
    - "Mover" só libera quando nada mais segura o item; Cancelar, Esc, o X e o clique fora devolvem o cartão.
    - "Abrir as tarefas do item" devolve o cartão, guarda a mudança e abre a aba Tarefas do item.
15. Quando nada segura o item, o cartão move direto, como hoje.
16. Na tela do item, Salvar uma mudança que a regra cobra (Status, Tipo ou Prioridade, conforme as regras) abre a
    janela "Salvar o item", com as mesmas linhas.
17. A aba Tarefas do item mostra a mudança guardada: "Mudança pendente: <campo> para <valor>", a contagem de Tarefas
    Rápidas liberadas e o botão da ação ("Mover para <opção>" ou "Salvar a mudança"), que só libera quando nada mais
    segura o item; "Descartar" esquece a mudança.
18. Se a recusa vier do servidor (outra sessão criou tarefa, API), o quadro abre a mesma janela com a lista que o
    servidor devolveu, no lugar do texto fixo de erro de hoje.

**Spaceflow**
19. O nó Operações CRUD › Atualizar ganha a seção "Retenção do item", abaixo de Campos da Ação, com o select "Quando
    uma regra de retenção segurar o item":
    - "Falhar o nó" (padrão): o nó não grava o item e a execução termina com erro; o log lista as Tarefas Rápidas
      abertas, com nome, status e responsável;
    - "Ignorar a regra neste nó": o nó grava o item; o log da execução registra que a regra foi ignorada;
    - cada opção tem o "?" com a explicação.
20. Quando os Campos da Ação levam um campo a um valor que alguma regra ativa da categoria do nó cobra, a seção mostra
    "Este nó pode acionar a regra: <nome>" e o campo e o valor; desativar a regra tira o aviso.
21. A seção tem o atalho "Configure as regras em Tarefas Rápidas › Regras.".

### Salvamento automático da regra · 2026-12-07

- **Pedido (literal, P501):** "nao matenha diferença. tem que salvar automatico nos 2"
- **O que muda na regra de bloqueio:**
  - sai o botão Salvar, o tooltip "Preencha o Nome..." e o toast "Regra salva";
  - cada alteração se salva 700 ms depois da última mexida, como na aba Pontuação;
  - o pé da regra mostra "Cada alteração se salva sozinha." e, à direita, "Salvando..." e "Alterações salvas";
  - voltar à lista ou fechar o painel antes da pausa grava na hora;
  - a regra incompleta também se salva: ela guarda a chave Ativa como a pessoa deixou e não cobra nenhuma gravação até
    ter Nome, 1 valor em cada condição e 1 status ou ação que libera. O aviso "Regra incompleta. Ela fica salva e não
    cobra nenhuma gravação." diz o que falta;
  - na lista, a regra incompleta mostra "Incompleta" na coluna Ativa, e a regra sem nome, "(Sem nome)".
- **Por que a chave Ativa não desliga sozinha:** foi a 1ª versão, e o teste mostrou o problema. A regra ativa que ficava
  incompleta numa edição voltava desativada ao ser reaberta, e a pessoa precisava lembrar de religar. Guardar a chave e
  só deixar de cobrar enquanto a regra está incompleta segue a regra incompleta da Pontuação ("Ela fica fora da conta
  até ter campo, condição e valor").
- **No papel Membro** nada muda: a regra abre só para leitura, sem o pé do salvamento e sem o aviso.
- **Requisitos (parte 1 do épico 4):** RN301 passa a dizer quando a regra cobra; RF316 e RF320 trocam o botão Salvar
  pelo salvamento automático e pelo pé; entram RF325 (salvar depois de parar de digitar), RF326 (gravar ao sair),
  RF327 (aviso da regra incompleta) e RF328 ("Incompleta" na lista); RF324 troca "Salvar" por "o pé do salvamento".
- **Fronteira:** muda só a gravação da regra e o que ela mostra; campos, ordem, lista e janelas ficam como estavam.
- **Card e acompanhamento:** a tarefa 1 do card USED19C4D5 (bloqueio por tarefas) foi regravada com os requisitos e os
  prints novos (RF315, RF316 a RF327 e RF328). No workspace produtos, a ação "Garantir que os desenvolvimentos de que o
  time de Produtos precisa cheguem a produção" ganhou o grupo "Bloqueio por tarefas e referência no cartão", as tarefas
  28391 e 28392 (1 por card) e o Thiago Arruda em Colaboradores, a pedido da redatora.

### Rodada 3, ajuste · 2026-12-07

- **Pedido (literal):** "o form ta bom, o schema dele. mas perceba que esteticamente tem uns campos grandes, outros na
  metade do tamanho ou mesmo 1/3 e ta dando sensçaao de "quebrado". deixe mais fluida a aparencia"
- **Mudou só a aparência do formulário da regra; campos e ordem ficam iguais:**
  - "Categoria do item" ocupa a largura inteira, como Nome e Descrição;
  - "Ativa" vira uma linha inteira em caixa, com o rótulo e a ajuda à esquerda e a chave à direita;
  - na condição, o campo e os valores dividem a linha em 1/3 e 2/3, em vez de campo fixo e valores no resto;
  - Status e Ações que liberam ficam cada um numa caixa igual à do Grupo 1, lado a lado.
- **Por que assim:** toda peça do formulário ocupa a largura inteira ou uma fração fixa da linha, e as caixas repetem a
  mesma borda e o mesmo fundo. Nenhum CSS próprio: só utilitários do Tailwind sobre componentes do Nuxt UI.

### Rodada 3 · 2026-12-07

- **Pedido (literal):** "nao tem como as regras de tarefa estarem dentro da categoria de demandas. olhe o nosso codigo
  com /investigar-codigo

  nao é a topografia correta das nossas entidades, da nossa arquitetura. tarefas nao sao da categoria. os itens são.
  colocar regra de tarefa dentro da categoria é loucura. regras de tarefa são das tarefas, propriamente.

  isso é regra do próprio item, talvez. regras do item que interagem com as item_task vinculadas a ele.

  poderia ser uma regra de view tambem, mas nesse caso nao é porque tem que valer independente de visualizaçao, no
  spaceflow etc... entao pense melhor onde deveria alocar isso.

  sugira e se eu validar voce aprova". Proposta validada: "Sim, refaça assim".
- **O que o código mostra** (`enlighten-api@develop fcf3b733a`):
  - a categoria tem os campos e os itens, sem ligação com tarefa (`docs/pt-BR/concepts.md:36-38`);
  - a Tarefa Rápida é do workspace e aponta para 1 item, num vínculo opcional; o item não aponta de volta
    (`plugins/en-tasks/models/tasks.settings.json:110-111`);
  - toda gravação de item passa por 1 caminho, com a validação antes de gravar: tela, formulário, Spaceflow, integração,
    IA e MCP (`plugins/en-types/docs/dev/item-lifecycle.md:109` e `:411-422`; `plugins/en-types/services/items.ts:412`);
  - o nó que atualiza o item já passa ao caminho único uma opção que dispensa uma validação, o modelo do "Ignorar a
    regra neste nó" (`plugins/en-workflows/nodes/helpers/run-crud.ts:165`);
  - a validação não consulta tarefa hoje (nenhum `en-tasks` nem `tasks` nos services do `en-types`), e o plugin de
    tarefas não guarda configuração (só `tasks` e `task_permissions`).
- **Mudou:**
  - saiu a regra da categoria: o 12º cartão e a seção da categoria (arquivos `_TelaCategoria.vue` e `_TelaRegras.vue`
    apagados);
  - tela nova Tarefas › Rápidas (`_TelaTarefasRapidas.vue`), com o botão Regras na barra e a referência do item ligado
    no cartão, que abre a tela do item;
  - painel "Regras das Tarefas Rápidas" (`_PainelRegras.vue`): abas Retenção do item e Pontuação, a lista com a coluna
    Categoria e a regra no mesmo painel, com "Categoria do item";
  - a regra ganhou a categoria; a 3ª regra de exemplo é de Chamados, com os campos dessa categoria;
  - nomes: "Regra de Tarefas" virou "regra de retenção"; a seção do nó Atualizar virou "Retenção do item", e o atalho
    aponta para "Tarefas Rápidas › Regras";
  - casca: Tarefas › Rápidas abre a tela nova; Estrutura › Categorias ficou fora do protótipo;
  - andaime: Ir para começa nas Tarefas Rápidas, no painel e na regra Em produção.
- **Fronteira:** muda a barra das Tarefas Rápidas (o botão Regras), o painel novo, a referência do item no cartão da
  tarefa, os nomes na janela e no nó Atualizar; não muda a casca, a página da categoria, o quadro e a tela do item
  (fora o nome da regra na janela), o editor do Spaceflow e os outros campos do nó.
- **Por que assim:**
  - nas Tarefas Rápidas, não na categoria nem no item: a tarefa é do workspace e aponta para o item; a regra diz o que
    as Tarefas Rápidas fazem com o item ligado; 1 lugar só para as regras de todas as categorias;
  - a categoria como escopo da regra: os campos das condições são os da categoria, e a regra precisa de 1 conjunto de
    campos;
  - a cobrança no servidor, na validação antes de gravar: é o único ponto por onde toda gravação passa, e assim a regra
    vale fora de qualquer visualização;
  - no item (1 configuração por item) e em cada tarefa ("esta tarefa segura o item"): descartados (ver abaixo);
  - o mesmo painel da pontuação: o protótipo Pontuação de tarefas já pôs as regras de pontuação no painel aberto pela
    barra das Tarefas Rápidas; 2 botões de regras na mesma barra confundem.
- **Decisões em aberto para a redatora** (as 4 da rodada 2 continuam):
  1. **Pergunta 4, reformulada:** alguém (o administrador do workspace, por exemplo) pode gravar o item mesmo com
     Tarefa Rápida aberta? O protótipo não tem essa exceção: a regra vale para todos.
  2. **Concluir na janela:** a janela pode concluir Tarefa Rápida de outra pessoa? Hoje a aba Tarefas permite a quem pode
     editar a tarefa.
  3. **"Enviar para" ou "Mover para":** o menu do cartão do kanban diz "Mover para"; o de tarefa, "Enviar para". O
     protótipo segue o produto em cada lugar.
  4. **Regras que se sobrepõem:** a janela junta as Tarefas Rápidas que qualquer regra atendida não libera e mostra o
     nome de todas. Confirmar.
  5. **Quem edita as regras:** o protótipo deixa todos editarem. O protótipo Pontuação de tarefas deixa só quem
     administra o workspace alterar as regras de pontuação. Vale o mesmo aqui?
  6. **1 botão para as 2 regras:** o protótipo Pontuação de tarefas usa o botão "Regras de pontuação". Este propõe 1
     botão "Regras", com uma aba por tipo de regra. Os 2 protótipos precisam chegar ao mesmo botão antes do card.
- **Descartado:**
  - a regra na categoria (rodada 2). Motivo: a categoria não tem ligação com tarefa;
  - a regra em cada item. Motivo: o item não tem configuração própria, e cada item precisaria ser configurado;
  - a regra em cada tarefa. Motivo: contraria a resposta 3 da rodada 2 ("só rapida, de todas as origens"), porque a
    tarefa criada sem a marca deixaria o item livre;
  - a regra de visualização. Motivo: a regra precisa valer fora da tela, no Spaceflow e na API (pedido da rodada 3).
- **Não deu:**
  - ver a tela de Tarefas Rápidas no develop nesta rodada: o develop pediu login. A casca veio do protótipo Pontuação
    de tarefas, que a copiou do develop em 2026-12-05;
  - o detector de seta deu "ok" numa print com a seta do mouse: conferi as 5 prints a olho, e todas estão sem a seta.
- **Maquete:**
  - tudo grava em memória; recarregar a página volta ao começo;
  - só Demandas tem itens; a regra de Chamados aparece na lista e abre, mas não cobra nada no protótipo;
  - a aba Pontuação mostra o aviso de onde está a pontuação; o resto da barra das Tarefas Rápidas mostra "Fora do
    protótipo";
  - a referência do item no cartão da tarefa é atalho do protótipo para a tela do item; no develop, a referência fica
    no painel da tarefa.
- **Crítica e acessibilidade:**
  - conferido no Chrome:
    - Tarefas Rápidas com o botão Regras e o painel com as 3 regras, em escuro e em claro;
    - a regra de Chamados oferece só os campos de Chamados (Status e Severidade);
    - regra nova em ES, com o Salvar desabilitado; lista em EN, no tema claro;
    - a aba Pontuação mostra 1 aviso e a aba ativa continua Retenção do item;
    - a referência DEM-4102 do cartão abre a demanda na aba Tarefas;
    - Salvar o Status Cancelado na DEM-4102 e "Mover para › Cancelado" no quadro abrem a janela com "Regra de
      retenção: Bug só fecha sem tarefa pendente";
    - o nó Atualizar com a seção Retenção do item e o aviso da regra Em produção;
    - console sem erro;
  - corrigido na conferência: a aba Pontuação disparava 2 avisos (o foco e o clique ativam a aba);
  - limites da conferência: Duplicar, Excluir, Ativar ou Desativar e trocar a categoria com condições preenchidas foram
    conferidos só pelo código.
- **CSS próprio:** nenhum.
- **Ver:** https://pernalombr4.github.io/prototipos/tarefas-concluidas-por-opcao
  - `evidencias/proto-r3-01-tarefas-rapidas.jpg`: as Tarefas Rápidas com o botão Regras;
  - `proto-r3-02-painel-de-regras.jpg`: o painel com as 3 regras e a coluna Categoria;
  - `proto-r3-03-regra-de-retencao.jpg`: a regra dos bugs, com a categoria e os 2 grupos;
  - `proto-r3-04-janela-do-quadro.jpg`: a janela "Mover para Cancelado" com "Regra de retenção";
  - `proto-r3-05-no-atualizar.jpg`: o nó Atualizar com a seção Retenção do item.

### Rodada 2 · 2026-12-05

- **Pedido (literal):** "sobre suas perguntas:
  1. or enquanto pode decirid onde a config mora.
  2. isso podem ser outros status ou açoes
  3. só rapida, de todas as origens. item sem nenhuma task passa por cima
  4. nao entendi.
  5. sim, deve valer. deve ser uma config dentro do spaceflow. assinatura nao conta pra isso
  6. varias opçoes ou campos diferentes. mas pode ser um campo por regra e possibilidade de adicionar varias regras no
     esquema ou/e. tipo grupo de condicionais
  7. fica fora."
- **Como li cada resposta:**
  1. Eu decido onde a configuração mora, por enquanto. Escolhi uma seção da categoria, porque a resposta 6 pede regra
     com campos diferentes, e uma regra com 2 campos não cabe dentro de 1 campo.
  2. O que libera a tarefa pode ser status ou ação: Em andamento, Bloqueada e Concluída, mais Arquivada e Na lixeira.
  3. Só Tarefas Rápidas, de qualquer origem. Item sem Tarefa Rápida grava.
  4. A pergunta 4 não ficou clara; reformulada abaixo.
  5. A regra vale nas gravações de sistema; no Spaceflow, quem decide é uma opção do nó; Assinaturas não é cobrada.
  6. Cada condição é 1 campo; a regra junta condições em grupos (e dentro, ou entre grupos), como as Condicionais.
  7. O caminho inverso fica fora.
- **Mudou:**
  - saiu a regra do campo de opções: o bloco "Exige as tarefas do item concluídas" na gaveta do Status e o "Exige:
    Tarefas concluídas" na Definição (arquivos `_TelaCampos.vue` e `_RegraDeTarefas.vue` apagados);
  - página da categoria Demandas, copiada do develop (`develop-03`), com o 12º cartão "Regras de Tarefas";
  - seção "Regras de Tarefas": a lista com 2 regras de exemplo e a gaveta da regra, com grupos de condições, o que
    libera e o aviso de impacto;
  - quadro: o ícone e o tooltip vêm das regras ativas; a janela mostra "Regra de Tarefas: <nomes>" e só Tarefas
    Rápidas;
  - tela do item: Salvar cobra Status, Tipo e Prioridade, conforme as regras; a janela "Salvar o item"; a mudança
    pendente guarda qualquer campo da regra;
  - Spaceflow: o editor do fluxo "Demanda aprovada vai para produção" e o nó Atualizar com a seção "Regras de
    tarefas";
  - andaime: Ir para com 6 pontos (página da categoria, Regras de Tarefas, a regra Em produção, o quadro, o DEM-4109 e
    o nó Atualizar no Spaceflow).
- **Fronteira:** muda a página da categoria (o 12º cartão), a seção nova Regras de Tarefas, o cabeçalho da coluna do
  kanban, a janela ao mover ou salvar, o topo da aba Tarefas do item e a seção nova no nó Atualizar; não muda a casca,
  os 11 cartões, o cartão e o menu do kanban, o quadro e a tabela das tarefas, o editor do Spaceflow e os outros campos
  do nó.
- **Por que assim:**
  - seção da categoria, não campo: a regra cruza campos (resposta 6), e as Condicionais e as Regras de Responsabilidade
    já moram nessa página com a mesma forma (lista e gaveta);
  - grupos com "e" dentro e "ou" entre eles: é o desenho que a redatora descreveu ("tipo grupo de condicionais"), e o
    exemplo dos bugs pede os 2 (Tipo Bug e Status Cancelado, ou Prioridade Crítica e Status Cancelado);
  - Arquivada e Na lixeira como ação que libera, marcadas por padrão: a aba Tarefas esconde as 2, e quem arquiva ou
    joga fora uma tarefa já decidiu que ela não vai ser feita;
  - Pendente fora das opções: uma regra em que Pendente libera não segura nada;
  - a regra cobra só quando a gravação mexe num campo dela: senão, mudar o Responsável de um item já em Em produção
    com tarefa aberta seria recusado, e a regra travaria os itens antigos;
  - o aviso de impacto na gaveta: o admin vê quantos itens já estão no valor com tarefa aberta antes de salvar;
  - no Spaceflow, "Falhar o nó" por padrão: é o que a regra pede em toda gravação; "Ignorar" fica para o fluxo que
    precisa passar (resposta 5);
  - o select com "?" por opção, não cartões: é o padrão dos modais de configuração.
- **Decisões em aberto para a redatora:**
  1. **Pergunta 4, reformulada:** alguém (o administrador do workspace, por exemplo) pode gravar o item mesmo com
     Tarefa Rápida aberta? O protótipo não tem essa exceção: a regra vale para todos. Freshservice e Jira deixam um
     papel passar por cima.
  2. **Concluir na janela:** a Tarefa Rápida genérica se conclui na janela, com a permissão de hoje. A janela pode
     concluir tarefa de outra pessoa? Hoje a aba Tarefas permite a quem pode editar a tarefa.
  3. **"Enviar para" ou "Mover para":** o menu do cartão do kanban diz "Mover para"; o de tarefa, "Enviar para". O
     protótipo segue o produto em cada lugar.
  4. **Regras da mesma categoria que se sobrepõem:** a janela junta as Tarefas Rápidas que qualquer regra atendida não
     libera e mostra o nome de todas. Confirmar que é esse o comportamento esperado.
- **Descartado:**
  - a regra dentro do campo de opções (rodada 1). Motivo: não cabe regra com campos diferentes (resposta 6);
  - cobrar as Tarefas Programadas. Motivo: resposta 3;
  - cobrar a gravação de Assinaturas. Motivo: resposta 5.
- **Não deu:**
  - ver no develop o estado vazio de uma seção da categoria: o texto e o "Adicionar" seguem as outras listas do produto;
  - ver o nó Atualizar no develop nesta rodada: a cópia veio do protótipo `nos-de-dados-do-spaceflow`, que o copiou
    do develop em 2026-12-05.
- **Maquete:**
  - tudo grava em memória; recarregar a página volta ao começo;
  - os 11 cartões da página da categoria e as abas do Spaceflow fora Editor mostram o aviso "Fora do protótipo";
  - no Spaceflow, o nó não roda: a seção mostra a opção e o aviso, sem execução nem log;
  - o tipo dos campos e os rótulos das opções nas regras vêm do `mocks.ts` em português nos 3 idiomas, como o dado do
    workspace.
- **Crítica e acessibilidade:**
  - conferido no Chrome:
    - página da categoria com o 12º cartão, em claro;
    - lista de regras em escuro, em EN e ES; gaveta de regra nova em ES, com o Salvar desabilitado;
    - gaveta da regra dos bugs, com os 2 grupos;
    - quadro: DEM-4102 › Mover para › Cancelado abre a janela com "Regra de Tarefas: Bug só fecha sem tarefa pendente"
      e 1 Tarefa Rápida;
    - "Abrir as tarefas do item" e a mudança pendente; a tarefa enviada para Bloqueada libera o item, porque a regra
      dos bugs marca Bloqueada;
    - Spaceflow: o nó Atualizar com a seção, o select com "?" nas 2 opções e o aviso da regra Em produção;
    - console sem erro;
  - corrigido na conferência:
    - a coluna Ações ficava no fim da tabela: passou a 1ª coluna;
    - as condições cortavam na tabela: 1 linha por condição, com "e" e "OU";
    - o erro vermelho aparecia no select de valores antes de a pessoa escolher: saiu;
  - acessibilidade:
    - o Salvar desabilitado explica o que falta no tooltip;
    - status e ações que liberam têm texto, além da cor;
    - contraste não medido: as cores são os tokens do tema copiado do en-docs;
  - limites da conferência:
    - Duplicar, Excluir e Ativar ou Desativar foram conferidos só pelo código e pelo menu aberto;
    - o arrasto continua sem teste: o arrasto sintético não move cartão no `EnKanbanBoard`.
- **CSS próprio:** nenhum (`<style>`, `:deep()` e `!important` não aparecem nos arquivos da pasta).
- **Ver:** https://pernalombr4.github.io/prototipos/tarefas-concluidas-por-opcao
  - `evidencias/develop-03-pagina-da-categoria.jpg`: a página da categoria no develop;
  - `proto-r2-01-pagina-da-categoria.jpg`: a página com o cartão "Regras de Tarefas";
  - `proto-r2-02-gaveta-da-regra.jpg`: a gaveta da regra dos bugs, com os 2 grupos;
  - `proto-r2-03-janela-do-quadro.jpg`: a janela "Mover para Cancelado" com o nome da regra;
  - `proto-r2-04-bloqueada-libera.jpg`: a mudança pendente pronta depois de a tarefa ir para Bloqueada;
  - `proto-r2-05-no-atualizar.jpg`: o nó Atualizar com a seção "Regras de tarefas" e o aviso.

### Rodada 1 · 2026-12-05

- **Pedido (literal):** "Sim, prototipe", depois da recomendação do relatório
  `pesquisa-de-mercado\runs\2026-12-05-trava-de-status-por-tarefas-abertas\RELATORIO.md`.
- **Mudou:**
  - pasta nova `tarefas-concluidas-por-opcao`, com a casca e a tela de Campos copiadas do `campo-obrigatorio-por-opcao`
    (sem a proposta dele) e a tela do item copiada do develop em 2026-12-05;
  - gaveta do Status, Regras e Condições: o bloco "Exige as tarefas do item concluídas", no estilo da rodada 6 do
    vizinho;
  - gaveta do Status, Definição: "Exige: Tarefas concluídas" nas opções marcadas e a nota abaixo da lista;
  - quadro de Demandas: o ícone na coluna Em produção; a janela "Mover para <opção>" com as tarefas abertas;
  - tela da demanda: painel da esquerda, abas, Visão Geral (maquete), aba Tarefas com as 2 visões e a mudança
    pendente no topo;
  - andaime: Ir para (4 pontos) e Voltar ao começo.
- **Fronteira:** muda a aba Regras e Condições dos campos de opções (bloco novo), a lista de opções na aba Definição (o
  "Exige"), o cabeçalho da coluna do kanban (ícone e tooltip), a janela ao mover e o topo da aba Tarefas do item (a
  mudança pendente); não muda a casca, a tabela de Campos, as outras abas da gaveta, o cartão do kanban, o menu do
  cartão, o quadro e a tabela das tarefas.
- **Por que assim:**
  - a regra mora no campo de opções, ao lado de onde o vizinho mostra "Exige: <campo>": o quadro só lê um campo de
    opções, e o admin acha num lugar só o que 1 opção exige (recomendação, item 6);
  - opção marcada, não "fechamento" fixo: a demanda pede "um valor específico", e nenhum produto pesquisado deixa
    escolher a opção (PESQUISA, "O que nenhum deles faz");
  - os status que liberam são configuráveis: a demanda pede "ou em outro status que se configure", e o Jira deixa o
    admin escolher;
  - a janela lista as tarefas e conclui as genéricas ali: o ClickUp e o Dynamics mostram só a contagem e mandam para
    outra tela; o caso das 28 tarefas abertas à mão pede concluir sem sair do quadro;
  - a mudança pendente na aba Tarefas fecha o caminho de volta: quem sai do quadro para concluir não precisa voltar
    ao quadro para mover.
- **Decisões em aberto para a redatora** (as 7 perguntas do relatório, respondidas na rodada 2):
  1. **Onde a regra mora:** no campo de opções (o protótipo) ou numa regra da categoria? Freshservice usa a
     configuração do service desk; Jira, a transição; Pipefy, o campo de conexão.
  2. **O que conta como concluída:** o protótipo deixa o admin escolher os status. Arquivadas e lixeira ficam fora,
     porque a aba Tarefas as esconde por padrão; Programada Removida libera por padrão, porque o encerramento do
     fluxo marca as abertas como Removida e elas não voltam. Confirmar os 3.
  3. **Quais tarefas contam:** o protótipo escolhe por família (Rápidas, Programadas), não por origem (manual,
     Spaceflow, externa, assinatura) nem por tipo. Item sem tarefa passa. Nenhum produto pesquisado filtra por tipo.
  4. **Passar por cima:** o protótipo não tem papel de exceção, como Freshservice e Jira. A alternativa é escolher, por
     regra, entre aviso (o ClickUp) e trava.
  5. **Gravação de sistema:** o protótipo cobra em toda gravação, como o vizinho decidiu para o obrigatório por
     opção. Hoje o nó do Spaceflow pula a cobrança de obrigatórios; um fluxo que leva o item a Em produção com tarefa
     aberta passa a falhar.
  6. **Quantos campos e valores:** o protótipo deixa marcar várias opções em qualquer campo de opções da categoria;
     mostra só o Status.
  7. **O caminho inverso:** fora do protótipo. Avançar o item sozinho quando a última tarefa conclui pede uma consulta
     que o Spaceflow não tem hoje.
  8. **Concluir na janela:** a Tarefa Rápida genérica se conclui na janela, com a permissão de hoje. Confirmar se a
     janela pode concluir tarefa de outra pessoa (hoje a aba Tarefas permite a quem pode editar a tarefa).
  9. **"Enviar para" ou "Mover para":** o mesmo ponto da decisão 5 do vizinho.
- **Descartado:**
  - aviso que deixa passar, como o ClickUp. Motivo: a demanda pede impedir, e o relatório mostra que o aviso não
    resolve (pedido de 2024 no ClickUp por trava de verdade);
  - automação que desfaz o status, como o monday. Motivo: o item muda 2 vezes e o histórico registra as 2;
  - regra só no servidor, com o texto fixo de erro no quadro. Motivo: quem arrasta não saberia o que falta.
- **Não deu:**
  - ver o kanban de itens ao vivo. Por quê: o workspace de exploração não tem visualização kanban de itens; o quadro
    segue o código do SDK 0.21, como no vizinho;
  - explorar Freshservice e Pipefy no uso. Por quê: pedem conta temporária e o sim da redatora (PESQUISA, lacunas);
  - conferir os rótulos "Em andamento", "Concluída" e "Removida" da Tarefa Programada na tela: o item do develop só
    tinha 1 tarefa programada, Aguardando. Os rótulos vêm do código.
- **Maquete:**
  - tudo grava em memória; recarregar a página volta ao começo;
  - o SDK guarda ordem e colunas ocultas dos quadros no `localStorage` (`storage-key` do protótipo);
  - a Visão Geral do item é um formulário curto (Título, Status, Tipo, Prioridade, Responsável de produto), não o
    formulário real da categoria;
  - "Abrir tarefa" na Tarefa Programada conclui a tarefa na hora; no produto, ela abre para executar a ação;
  - o kanban de tarefas do develop confirma antes de gravar o arrasto; o protótipo grava direto;
  - as abas do item fora Visão Geral e Tarefas, as abas da gaveta fora Definição e Regras e Condições, os ícones das
    barras, Nova tarefa, Visualizar e os filtros só mostram o aviso "Fora do protótipo".
- **Crítica e acessibilidade:**
  - conferido no Chrome, em claro e escuro, em PT, EN e ES:
    - a regra na gaveta e o "Exige" na Definição;
    - o ícone na coluna Em produção;
    - a janela pelo "Mover para" do cartão, com "Concluir" na linha;
    - "Abrir as tarefas do item" e a mudança pendente, de 1 a 4 de 4;
    - a Tarefa Programada concluída pela visão Tarefas Programadas e "Mover para Em produção";
    - o DEM-4110, sem tarefa aberta, vai direto para Em produção;
    - Salvar na Visão Geral com tarefa aberta abre a mesma janela;
    - console sem erro;
  - corrigido na conferência:
    - o Mover desabilitado parecia habilitado: passou a neutro e suave;
    - "Aprovada para deploy para Em produção" era ambíguo: origem e destino ficam separados por seta;
    - a Tarefa Programada Concluída mostrava a ampulheta: o ícone segue o status;
  - acessibilidade:
    - status de tarefa com texto, além da cor;
    - o Mover desabilitado explica o motivo no tooltip;
    - o ícone da coluna tem descrição;
    - contraste não medido: as cores são os tokens do tema copiado do en-docs;
  - limites da conferência:
    - o arrasto não foi testado: o arrasto sintético não move cartão no `EnKanbanBoard`. O arrasto e o "Mover para" chamam a mesma função;
    - na Visão Geral, abrir a janela rola a página e esconde a barra do topo. É falha do protótipo, não da proposta.
- **CSS próprio:** nenhum (`<style>`, `:deep()` e `!important` não aparecem nos arquivos da pasta).
- **Ver:** https://pernalombr4.github.io/prototipos/tarefas-concluidas-por-opcao
  - `evidencias/develop-01-aba-tarefas-rapidas.jpg` e `develop-02-aba-tarefas-programadas.jpg`: a aba Tarefas do item no develop;
  - `proto-01-regra-no-campo-status.jpg`: o bloco "Exige as tarefas do item concluídas" na gaveta do Status;
  - `proto-02-opcoes-com-exige.jpg`: "Exige: Tarefas concluídas" nas opções;
  - `proto-03-janela-mover-para.jpg`: a janela com as 3 tarefas que seguram o item;
  - `proto-04-mudanca-pendente.jpg`: a aba Tarefas com a mudança pendente, 1 de 4;
  - `proto-05-pendente-pronta.jpg`: a mudança pendente pronta, com "Mover para Em produção" liberado.
