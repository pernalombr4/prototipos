# Decisões: tarefas concluídas por regra

## A proposta em 1 parágrafo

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

## A jornada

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

## Critérios de aceite (para o card)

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

## Rodada 3, ajuste · 2026-12-07

- **Pedido (literal):** "o form ta bom, o schema dele. mas perceba que esteticamente tem uns campos grandes, outros na
  metade do tamanho ou mesmo 1/3 e ta dando sensçaao de "quebrado". deixe mais fluida a aparencia"
- **Mudou só a aparência do formulário da regra; campos e ordem ficam iguais:**
  - "Categoria do item" ocupa a largura inteira, como Nome e Descrição;
  - "Ativa" vira uma linha inteira em caixa, com o rótulo e a ajuda à esquerda e a chave à direita;
  - na condição, o campo e os valores dividem a linha em 1/3 e 2/3, em vez de campo fixo e valores no resto;
  - Status e Ações que liberam ficam cada um numa caixa igual à do Grupo 1, lado a lado.
- **Por que assim:** toda peça do formulário ocupa a largura inteira ou uma fração fixa da linha, e as caixas repetem a
  mesma borda e o mesmo fundo. Nenhum CSS próprio: só utilitários do Tailwind sobre componentes do Nuxt UI.

## Rodada 3 · 2026-12-07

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

## Rodada 2 · 2026-12-05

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

## Rodada 1 · 2026-12-05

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
