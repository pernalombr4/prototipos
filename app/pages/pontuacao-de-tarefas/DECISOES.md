# Decisões: Pontuação de tarefas

## Rodada 1 · 2026-12-05

- **Pedido (literal):** "Sim, siga assim", em resposta a "Faço o protótipo novo e divido o card em 2 épicos, como proposto?".
- **Fronteira:** muda o que mostra, edita e calcula pontos nas Tarefas Rápidas e no nó "Criar tarefa rápida"; não muda a casca, as raias, o resto do cartão, o resto do painel nem o resto do nó.

### Os 2 épicos

| Épico | O que entra | Por quê separado |
|---|---|---|
| 1. Pontos visíveis e totalizador | Pontos no cartão, na tabela, no painel (ver e editar) e na criação; totalizador no pé da raia; Pontos na lista de campos e na ordenação da visualização | usa o que o produto já tem: o campo `points` existe, o totalizador existe no kanban de itens |
| 2. Regras de peso | Regras do workspace (base, lista, limites), cálculo na criação, explicação na tarefa, 3 modos no nó do Spaceflow | novo no back; precisa de seletor de valor por opção e de seletor de campo por relação fora do Spaceflow |

O andaime "Regras › Só o épico 1" mostra a tela sem nada do épico 2.

### Onde ver cada parte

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

### Decisões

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

### Descartado

| O que | Por quê |
|---|---|
| Fórmula com `math()` no lugar da lista | é o que o card quer tirar |
| Recalcular os pontos ao mudar a regra | o card proíbe |
| Testar as regras com um chamado de exemplo, no painel das regras e no nó | tirado na rodada 2, a pedido da redatora |
| Total no topo da raia, ao lado do nome (Notion, Twenty) | o ENSPACE já põe o totalizador no pé da coluna no kanban de itens |

### Não deu

- Exploração por dentro de concorrente: depende de conta, e não houve o sim para criar.
- O seletor de "Filtros por campo" das Tarefas Rápidas não foi lido; pode servir para escolher valor por opção.

### Maquete (não é proposta)

- Descrição da Nova tarefa em texto simples; no produto, editor de texto rico.
- O canvas do Spaceflow é só gatilho, nó e fim; as seções Geral e Datas do nó estão resumidas.
- Nova Visualização sem ícone, descrição, construtor do cartão, filtros e visibilidade.
- Barra: período, colunas, exportar, arquivadas, lixeira e "Filtros por campo" não funcionam.

### Perguntas que o protótipo levantou

| ID | Pergunta | O que muda |
|---|---|---|
| P1 | O nó precisa de regras próprias, ou só as do workspace bastam? O card deixa ao dev avaliar | sai o modo "Regras deste nó" e o épico 2 fica menor |
| P2 | Com regras do workspace e `task_points` no nó, qual vale? O protótipo: o modo escolhido no nó | regra de precedência |
| P3 | O totalizador vem ligado por padrão? No kanban de itens, vem desligado | padrão da visualização |
| P4 | Quem altera as regras: só quem administra o workspace? | permissão |
| P5 | A tarefa que muda de item ligado depois de criada mantém os pontos? O protótipo: mantém, como o card manda | regra de recálculo |

### Para o dev

- Hipótese, sem experimento: no nó, `task_points` com variável de relação (Chamado › Cliente › Tier) não resolve, porque só o nome e a descrição buscam o item relacionado. Confirmar num fluxo antes de estimar o modo "Regras deste nó".
- A explicação da pontuação não tem campo no `Task`; caberia em `meta`.

### Crítica e acessibilidade

Conferido na tela em 2026-12-05, em PT, EN e ES, claro e escuro, com os papéis Administra e Membro.

| Achado | O que foi feito |
|---|---|
| "Prioridade" (da tarefa) e "Chamados › Prioridade validada" (do item) confundiam na lista de regras | campo da tarefa mostra "Tarefa › Prioridade" |
| Aviso de limite e de regra incompleta em amarelo, texto pequeno sobre fundo claro, abaixo do contraste AA | texto em cinza escuro com o ícone de alerta em amarelo |
| "Pelas regras de pontuação: 1 ponto: base 1." com 2 dois-pontos | "Calculado pelas regras de pontuação. 1 ponto: base 1." |
| No painel do nó, o caminho do campo ficava cortado | painel do nó mais largo |
| Selo de pontos, totalizador e botões só de ícone | todos com nome acessível; o total da raia é lido como "Soma - Pontos na coluna Pendente: 17" |
| Regras em leitura para o Membro: campos desabilitados, com o aviso de cadeado no topo | mantido; o aviso explica por que não dá para editar |

## Rodada 2 · 2026-12-07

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

## Rodada 3 · 2026-12-07

- **Pedido (literal):** "pontos base e limites devem estar juntos, no topo do form. os 3 campos devem aparecer juntos numa seçao unica."
- **Fronteira:** muda só a ordem das seções do editor de regras (painel do workspace e nó do Spaceflow).

| O que | Por quê |
|---|---|
| Uma seção "Pontos base e limites" no topo, com Pontos base, Mínimo e Máximo lado a lado, na mesma largura | pedido da redatora; os 3 valem para o total, não para uma regra |
| Uma ajuda só para a seção: o que são os pontos base e que mínimo e máximo são opcionais | as 2 ajudas de antes viraram uma, no lugar do cabeçalho |
| A lista de regras vem depois, sem mudança | o pedido não toca nela |

Conferido na tela em 2026-12-07: painel do workspace em PT, no escuro.
