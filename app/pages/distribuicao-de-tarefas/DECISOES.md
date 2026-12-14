# Distribuição de tarefas por grupo: decisões

## Rodada 7 · 2026-12-14

- **Pedido (literal):** "d7: a distribuiçao de rodizio de tarefas precisa ter as regras explicitas. nao é simplesmente
  aleatorio: tem qeu ter equilibrio. entao precisamos considerar na conta que o numero de tarefas seja equilibrado entre
  os usuarios do grupo em questao. nao distribuir de novo pra ultima pessoa que recebeu e outras regras que façam
  sentido." (retorno do tech lead, trazido pela redatora); depois, "botao sortear de novo nao deve sair, ok?".
- **Fronteira:** a regra de `distribuicao.ts`, a ajuda dos 2 critérios (PT, EN, ES) e os requisitos dos 2 épicos. Telas,
  rótulos e o "Sortear de novo" ficam como estavam.

| Regra | Antes | Agora |
|---|---|---|
| Quem entra | membro ativo do grupo | membro ativo do grupo com acesso à categoria do item (RN901; fecha o P2) |
| Revezamento | ordem sorteada, diferença de no máximo 1 | o mesmo, e o ciclo novo não começa por quem recebeu a última do anterior (RN904) |
| Menos tarefas pendentes | empate por sorteio | empate vai para quem recebeu há mais tempo; só o empate que sobra é sorteado (RN903) |
| 2 seguidas | podia acontecer na virada do ciclo e no "Menos tarefas pendentes" | com 2 ou mais membros ativos, ninguém recebe 2 seguidas, nos 2 critérios (RN905) |

- Ajuda do Revezamento: "Os membros recebem 1 tarefa por vez, em ordem sorteada. A diferença entre eles é de no máximo
  1 tarefa, e ninguém recebe 2 seguidas." Ajuda do outro critério: "Cada tarefa vai para o membro com menos tarefas
  pendentes, e ninguém recebe 2 seguidas. No empate, vai para quem recebeu há mais tempo."
- O nó guarda, além do ciclo, quem recebeu a última tarefa e quando cada membro recebeu (RF310, RF312).
- **Descartado:** tirar o sorteio e distribuir na ordem da lista do grupo. A redatora manteve o "Sortear de novo"; o
  equilíbrio vem das regras, não da ordem fixa.
- **Não deu:** o acesso à categoria não aparece na tela; o mock não tem membro sem acesso. A prévia do botão não conhece o
  histórico real, então o empate por "quem recebeu há mais tempo" só se vê depois da 1ª tarefa da prévia.
- **Conferido:** teste da regra com 4 membros e 30 tarefas em 3 sementes (diferença de no máximo 1, nenhuma repetição
  seguida) e 400 tarefas seguidas no nó, sem repetição; no navegador, a janela com a ajuda nova, 6 cliques em "Sortear
  de novo" com prévias diferentes e 20 execuções do fluxo, console sem erro.
- **Ver:** RN901 a RN905 nos 2 `epico.md`; RF013, RF016 e RF205 com print novo.

## Aprovado e cards no ENSPACE · 2026-12-08

- **Pedido (literal):** "finalizando o prototipo, pode criar os epicos e o card no enspace, workspace
  desenvolvimento-enlighten2 referente a essa demanda".
- **Requisitos:** `requisitos/`, em 2 épicos pela regra "Épico pelo esforço":
  - `pelo-botao/`: usa o que o produto já tem (grupos da Gestão de Membros e o responsável da tarefa); 2 partes;
  - `no-fluxo/`: pede back-end novo no Spaceflow (o sorteio na execução e o revezamento guardado por nó); 2 partes.
  - Os prints dos requisitos ficam em `evidencias/requisitos/`, gerados de `requisitos/prints.json`.
- **Cards** no `desenvolvimento-enlighten2`, na `user_story`, cada um com a descrição do épico, o Critério de Aceite
  (`criterio-de-aceite.md` de cada épico) e o link do protótipo. Responsável, tipo, prioridade, status e branch em branco.
  - "[TAREFAS] Distribuir tarefas pelo botão nas Tarefas Rápidas", id 608855, tarefas 28545 e 28546:
    https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEDDF5C75F6AA64B87A76D671F994C4
  - "[SPACEFLOW] Distribuir tarefas no fluxo do Spaceflow", id 608857, tarefas 28547 e 28548:
    https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEB71FCDAAB5A0406DBCD626AD3FBBF
- **Card de eficiência** PROBB388237943A4D4490B1C379F0818 (workspace `produtos`): a descrição ganhou o grupo
  "Distribuição de tarefas por grupo", com os 2 cards; o resto ficou como estava. Tarefas novas:
  - "Garantir o desenvolvimento da distribuição de tarefas por grupo" (28549), da redatora, pendente, com os 2 cards;
    conclui quando os 2 chegam a Em Produção;
  - "Protótipo da distribuição de tarefas por grupo" (28550), da redatora, concluída;
  - "Revisar o protótipo da distribuição de tarefas por grupo" (28551), do Thiago Arruda, pendente.
- **No índice:** o protótipo passa a **aprovado**.
- **Relevâncias confirmadas pela redatora** ("Confirmo"): Opcional só o RF035; Desejável RF002, RF011, RF013, RF016,
  RF021, RF022, RF033, RF034, RF104, RF114, RF202, RF206, RF209, RF211, RF220 e RN303; o resto, Obrigatório.

## Rodada 6 · 2026-12-08

- **Pedido (literal):** "o modal da distribuiçao nao precisa desse blockquote no inicio. ou ele pode simplesmente trazer
  a quantidade atual de tarefas sem responsável, que vao entrar na distribuição".
- **Fronteira:** só o topo da janela Distribuir.

| Antes (rodada 3) | Agora |
|---|---|
| aviso em caixa no corpo: "Entram as 28 tarefas pendentes sem responsável do workspace, apareçam ou não na tela…" | sem caixa; a linha abaixo do título diz **"28 tarefas sem responsável entram na distribuição."** |
| abaixo do título: "O sistema sorteia o responsável de cada tarefa entre os membros ativos do grupo." | saiu; o "Critério do sorteio" já explica |
| pela seleção: "Entram só as 3 tarefas selecionadas na tabela." no aviso | abaixo do título: "3 tarefas selecionadas entram na distribuição." |
| sem tarefa sem responsável: aviso e "Fechar" | abaixo do título: "Nenhuma tarefa pendente está sem responsável.", sem corpo, e "Fechar" |

- A janela ficou mais curta e, com 8 membros, cabe sem rolagem.
- A frase sobre a busca e os filtros saiu junto com o aviso. Se a dúvida "entram as que o filtro esconde?" voltar, ela
  pode ir no "?" do botão "Distribuir".
- Conferido no Chrome: PT, EN ("28 unassigned tasks are included.") e ES; o caso vazio; a seleção de 2 linhas; console
  sem erro. Print: `evidencias/proto-01-janela-distribuir.jpg` (substituído).

## Rodada 5 · 2026-12-08

- **Pedido (literal):** "ta ruim a posição do botão. e o titulo grande. titulo pode ser só distribuir com o icone. e deve
  estar ao lado do filtro de todo o periodo, como tava antes".
- **Fronteira:** só o botão da barra das Tarefas Rápidas. A janela Distribuir não muda.

| Antes (rodada 3) | Agora |
|---|---|
| "Distribuir tarefas sem responsável", à direita, antes de "+ Nova tarefa" | **"Distribuir"** com o ícone de embaralhar, logo depois de "Todo o período", com o mesmo tamanho dos vizinhos |
| sem dica | o "?" do botão (tooltip) diz "Distribuir tarefas sem responsável" |

- **Com linhas selecionadas na tabela, o botão da barra some:** a barra de seleção já tem "Distribuir", e 2 botões iguais
  lado a lado confundem. Sem seleção, ele volta.
- A janela continua com o título "Distribuir tarefas sem responsável" e o aviso de que entram todas as pendentes sem
  responsável do workspace.
- Conferido no Chrome: a posição, a janela aberta pelo botão, a troca com a barra de seleção, o rótulo em EN
  ("Distribute") e ES ("Distribuir"), claro e escuro. Print: `evidencias/proto-03-barra-distribuir.jpg` (substitui
  `proto-03-barra-distribuir-escuro-es.jpg`).

## Rodada 4 · 2026-12-08

- **Pedido (literal):** "nao precisa ser MEMBRO. dá pra ser user externo inclusive. ppode botar “um usuario definido”, ou
  “uma pessoa”, “Um responsavel definido”. essa ultima parece a melhor opção."
- **Fronteira:** só textos do bloco "Atribuir a" do nó, nos 3 idiomas.

| Antes | Agora |
|---|---|
| opção "Um membro definido" | **"Um responsável definido"** (EN "A set assignee", ES "Un responsable definido") |
| campo "Membro" | **"Responsável"** (EN "Assignee", ES "Responsable") |
| "?" da opção: "o mesmo membro" | "a mesma pessoa, membro do workspace ou usuário externo, escolhida na lista ou vinda de uma variável do fluxo" |
| ajuda do campo e do "Responsável alternativo" falavam em membro | falam em pessoa e em responsável |

"Um membro sorteado de um grupo" continua: o sorteio só escolhe entre membros do grupo.

Conferido na versão publicada (Chrome, PT, EN e ES): a opção, o campo "Responsável" e as ajudas com o texto novo.
`evidencias/proto-02-no-atribuir-a-grupo.jpg` foi trocado pela lista com "Um responsável definido".

## Rodada 3 · 2026-12-08

- **Pedido (literal):** "na tela de tarefas rapidas os botoes de 28 sem responsavel e distribuir 28 tarefas parecendo
  filtros rapidos ta ruim tambem. deve ter uma opção simplesmente de “distribuir tarefas sem responsavel”, e o
  usuario usa isso se quiser. essa opçao independe de estar filtrada por tarefas sem responsavel ou nao. o modal
  simplesmente deve explicar issso".
- **Fronteira:** muda a barra das Tarefas Rápidas (sai o atalho, entra o botão) e o topo da janela Distribuir. Não muda
  o quadro, a tabela, a seleção, o nó do Spaceflow nem a casca.

### O que mudou

| Antes (rodadas 1 e 2) | Agora |
|---|---|
| atalho "28 sem responsável", que filtrava a lista, e "Distribuir 28 tarefas" ao lado, com cara de filtro rápido | botão **"Distribuir tarefas sem responsável"**, de contorno com ícone, no grupo da direita, antes de "+ Nova tarefa" |
| a janela distribuía o que o atalho mostrava | a janela pega **todas as tarefas pendentes sem responsável do workspace**, sem olhar busca nem filtro, e diz isso num aviso no topo |
| título "Distribuir N tarefas" | pelo botão: **"Distribuir tarefas sem responsável"**; pela seleção da tabela: "Distribuir N tarefas" |
| (sem caso vazio) | sem nenhuma tarefa sem responsável, a janela mostra só o aviso e "Fechar" |

### Decisões

- **O botão não filtra e não mostra número.** Ele é uma ação: abre a janela, e a janela diz quantas tarefas entram.
- **O aviso no topo da janela diz o alcance:** "Entram as 28 tarefas pendentes sem responsável do workspace, apareçam ou
  não na tela com a busca e os filtros atuais. As tarefas que já têm responsável não mudam."
- **Pela seleção da tabela, o aviso diz "Entram só as N tarefas selecionadas na tabela."** e continua a opção do que
  fazer com as que já têm responsável.
- **Contorno neutro com ícone,** para não competir com "+ Nova tarefa" e não parecer link.
- **Sai do andaime** o atalho "Ir para › Tarefas sem responsável"; "Janela Distribuir" abre a janela pelo botão.

### Conferido na tela (2026-12-08, Chrome, PT, EN e ES, claro e escuro)

- Com a busca "Anexar" mostrando 6 tarefas, a janela pegou as 28 sem responsável e disse isso no aviso.
- Distribuir as 28 e reabrir: "Nenhuma tarefa pendente está sem responsável." e só "Fechar".
- Tabela com 3 linhas selecionadas: "Distribuir 3 tarefas", "Entram só as 3 tarefas selecionadas na tabela." e a
  opção para as que já têm responsável.
- EN e ES sem `undefined` nem travessão; o botão cabe na barra em espanhol. Console sem erro.
- Prints: `evidencias/proto-01-janela-distribuir.jpg` (substituído) e `evidencias/proto-03-barra-distribuir-escuro-es.jpg`
  (substitui `proto-03-quadro-distribuido-escuro.jpg`), conferidos pelo detector de seta.

## Rodada 2 · 2026-12-08

- **Pedido (literal, resumido):** "na hora de configurar responsabilidade da tarefa deve ser possível selecionar se é
  grupo ou user (aí coloque numa linguagem facil pro usuario isso) e se for grupo é distribuiçao randomica";
  "grupo e user na mesma lista no campo atribuir a, ta horrivel"; o nome "Como equilibrar" "ta ruim. deve ser titulo
  objetivo"; o painel "Distribuição deste nó" "pode apagar. isso nao é informaçao pra estar no canvas de configuraçao".
- **Fronteira:** muda só o bloco "Atribuir a" do modal do nó e o nome do critério (no nó e na janela Distribuir). Não
  muda o resto do modal, o canvas, as Tarefas Rápidas nem a casca.

### O que mudou

| Antes (rodada 1) | Agora |
|---|---|
| "Atribuir a" com grupos e membros na mesma lista | "Atribuir a" é a escolha: **"Um membro definido"** ou **"Um membro sorteado de um grupo"**, com "?" por opção |
| (o campo de membro era o próprio "Atribuir a") | abaixo, só o campo da escolha: **"Membro"** (membros e variáveis, como hoje) ou **"Grupo"** (grupos com o número de membros ativos) |
| "Como equilibrar": "Só estas tarefas" e "Somando as tarefas pendentes" | **"Critério do sorteio"**: **"Revezamento"** e **"Menos tarefas pendentes"**, no nó e na janela Distribuir |
| painel "Distribuição deste nó" (rodada, quem falta, contagem, últimas tarefas) | **saiu**; o nó só configura |
| nota "fora do sorteio" no painel | vai na ajuda do campo "Grupo", quando o grupo tem membro inativo |

### Decisões

- **A escolha vem antes do campo.** É o que fazem Jira ("Assign work item": "Specify user", "Smart value", "User in a
  group") e HubSpot ("Rotate between": "Specific users" ou "Teams"). Só o ClickUp mistura pessoas e times na mesma
  lista, e lá a tarefa aceita vários responsáveis; no ENSPACE ela tem 1. Fonte: `COMPLEMENTO.md` da pesquisa de
  2026-12-07 (resumo em `PESQUISA.md`).
- **2 opções, e não 3 (membro, variável, grupo).** O pedido junta "membro/variável" num lado e grupo no outro, e o campo
  de hoje já aceita os 2. Se o dev preferir separar a variável, vira a 3ª opção sem mudar o resto.
- **Rótulo "Atribuir a" mantido** no campo da escolha: lido junto, "Atribuir a: Um membro sorteado de um grupo" diz o
  que acontece sem termo técnico.
- **"Critério do sorteio"** diz do que o campo trata. "Revezamento" (todos recebem 1 antes de alguém receber a 2ª) e
  "Menos tarefas pendentes" (empate por sorteio) dizem a regra no próprio nome; o "?" e a ajuda abaixo completam.
- **Ícones:** pessoa para "Um membro definido", embaralhar para o sorteio, chaves para variável, grupo para "Grupo",
  repetir para "Revezamento" e balança para "Menos tarefas pendentes".
- **Trocar de "Um membro definido" para o sorteio e voltar não apaga o que foi escolhido** em cada lado.
- **A ajuda do "Responsável alternativo" muda com a escolha**, como na rodada 1.

### Onde ver

Spaceflows › duplo clique em "Analisar embargos" › "Permissões e Responsabilidade da Tarefa" › "Atribuir a".

### Conferido na tela (2026-12-08, Chrome, PT, EN e ES, claro e escuro)

- "Atribuir a" abre com as 2 opções, cada uma com "?". "Um membro definido" mostra só o campo "Membro", com as
  seções "Membros" e "Variáveis"; a variável escolhida troca o ícone do campo.
- Voltar ao sorteio mantém o grupo escolhido antes; "Grupo" mostra quem está fora do sorteio por estar inativo.
- O selo "Distribui entre" some do nó do canvas quando a escolha é "Um membro definido".
- "Critério do sorteio" com "Revezamento" e "Menos tarefas pendentes", no nó e na janela Distribuir.
- 20 execuções simuladas: 2 ou 3 tarefas para cada um dos 8 membros ativos.
- Console sem erro; nenhum `undefined` nem travessão em EN e ES.
- Prints novos: `evidencias/proto-02-no-atribuir-a-grupo.jpg` (substitui o da rodada 1) e
  `evidencias/proto-04-no-criterio-do-sorteio.jpg`, ambos conferidos pelo detector de seta.

## Rodada 1 · 2026-12-07

> O painel "Distribuição deste nó" e o nome "Como equilibrar" descritos abaixo saíram na rodada 2.

- **Pedido (literal):** "use /prototipo e /investigar-codigo pra trazer uma sugestao. se eu validar voce aplica" e, depois
  da sugestão, "Sim, aplique".
- **Fronteira:** muda o "Atribuir a" do nó de tarefa do Spaceflow, o selo no nó, a barra e a seleção das Tarefas Rápidas e
  a janela nova Distribuir; não muda a casca, o resto do modal do nó, o quadro, a tabela nem o rodapé.

### A proposta em 1 parágrafo

Uma regra de distribuição, usada em 2 lugares. No nó de tarefa do Spaceflow, o "Atribuir a" passa a listar também os
grupos de membros; escolhido um grupo, cada tarefa que o fluxo cria vai para um membro ativo do grupo, pelo modo de
equilíbrio escolhido. Nas Tarefas Rápidas, o atalho "N sem responsável" filtra o acúmulo e o botão "Distribuir" (na barra
e na seleção da tabela) abre uma janela com a prévia por membro antes de gravar.

### Onde ver cada parte

| Parte | Caminho no protótipo |
|---|---|
| Caso 2, no fluxo | menu Spaceflows › duplo clique em "Analisar embargos" › seção "Permissões e Responsabilidade da Tarefa" |
| Execução do fluxo | andaime › "Execução do fluxo" › "1 tarefa" ou "20 tarefas": o painel do nó e as Tarefas Rápidas mostram o resultado |
| Caso 1, pelo botão | Tarefas › Rápidas › "28 sem responsável" › "Distribuir 28 tarefas" |
| Caso 1, pela seleção | Tarefas › Rápidas › aba Tabela › marcar linhas › "Distribuir" |

### Decisões

- **"Atribuir a" com grupos, em vez de um 2º campo "modo".** A pesquisa mostrou que a estratégia mora na ação de
  atribuir (ClickUp, Asana, Jira). O seletor ganha a seção "Grupos: distribuir entre os membros", com o ícone de
  embaralhar e o número de membros ativos; "Membros" continua igual.
- **2 modos de equilíbrio, num USelect com "?" por opção:**
  - **"Só estas tarefas" (padrão):** sorteia a ordem do grupo, dá 1 para cada, sorteia de novo quando todos receberam.
    Diferença máxima de 1 entre os membros, no ciclo. É o pedido literal.
  - **"Somando as tarefas pendentes":** vai para quem tem menos tarefas pendentes; empate se sorteia. Equilibra a carga
    real, mas quem já está cheio pode ficar sem receber.
- **Membro inativo fica fora do sorteio** e aparece numa nota "fora do sorteio".
- **Grupo sem membro ativo:** a tarefa vai para o "Responsável alternativo", que o nó já tem. A ajuda do campo muda
  conforme o modo.
- **Painel "Distribuição deste nó":** rodada atual, "X de Y já receberam", avatares de quem falta, barras de quanto cada
  um recebeu e as últimas tarefas criadas. Ninguém no mercado mostra isso, e é o que deixa a coordenadora conferir a
  promessa de diferença máxima de 1.
- **Trocar o grupo zera a rodada.**
- **Selo "Distribui entre <grupo>" no nó do canvas**, para ver no fluxo sem abrir o modal.
- **Janela Distribuir:** grupo, modo, o que fazer com as que já têm responsável (manter ou redistribuir), prévia com
  barra por membro e "Sortear de novo". Só grava no "Distribuir"; o aviso de sucesso tem "Desfazer".
- **Atalho "N sem responsável"** no lugar e no desenho do atalho que a barra já tem; com ele ligado, "Distribuir N
  tarefas" ao lado.
- **Na seleção da tabela, "Distribuir" antes de "Excluir selecionados"**, com o mesmo peso.

### Decisões em aberto para a redatora

1. **Equilíbrio contado sobre o quê:** só as tarefas do rodízio (padrão) ou somando as pendentes. O protótipo mostra os 2.
2. **Quem entra no grupo no meio do ciclo:** no protótipo, entra na rodada seguinte. A alternativa é entrar já e
   receber até igualar.
3. **Ausência:** o ENSPACE tem sinal de ausência do membro? Sem ele, só "inativo" fica fora.
4. **Tarefas que já têm responsável, no botão:** manter (padrão) ou redistribuir. O protótipo oferece os 2.
5. **Membro sem acesso à categoria do item:** entra no sorteio ou fica fora?
6. **e-flow legado:** o dev sugeriu avaliar. Fica fora do protótipo, como pergunta para o dev.
7. **Exploração por dentro de ClickUp e HubSpot:** precisa de conta; depende do sim da redatora.

### Para o dev

- O rodízio no fluxo guarda o estado por nó (rodada, quem já recebeu) e aguenta execuções simultâneas: 2 execuções ao
  mesmo tempo não podem escolher a mesma pessoa.
- O lote do botão sai numa operação só, com o resultado de todas as tarefas de uma vez.

### Maquete (não é proposta)

- Dado em memória (`useState`): o reload zera tudo.
- A barra de andaime ("Ir para", estados da lista, "Execução do fluxo", "Voltar ao começo") é ferramenta do protótipo.
- O sorteio usa um gerador com semente (`distribuicao.ts`) para que "Sortear de novo" mude a prévia.
- Casca: itens do menu, abas do editor, seções fechadas do modal, Exportar, Colunas, Arquivadas, Lixeira e "+ Nova
  tarefa" avisam "fora do protótipo".
- "Excluir selecionados" não exclui.

### CSS fora do Nuxt UI

| Onde | O quê | Por quê |
|---|---|---|
| `_ModalDoNo.vue` | `[writing-mode:vertical-rl]` nas faixas "Entrada" e "Saída" | cópia do modal do develop; o Nuxt UI não tem texto vertical |
| `_TelaSpaceflow.vue` | fundo em grade (`bg-[linear-gradient(...)]`, `[background-size:32px_32px]`) | cópia do canvas do develop |
| `_CascaDoEnspace.vue` | `[--sidebar-width:12.5rem]` | largura do menu do develop, herdada da casca de `regras-de-tarefas` |

Nenhum `<style>`, `:deep()` ou `!important`.

### Conferido na tela (2026-12-07, Chrome, PT, EN e ES, claro e escuro)

- Janela Distribuir: 28 tarefas entre 8 membros ativos saem 4 ou 3 para cada; "Sortear de novo" muda a prévia; o modo
  "Somando as tarefas pendentes" fecha com a soma de cada membro em 6 ou 7.
- Seleção na Tabela: com 3 linhas que já têm responsável, a prévia avisa e "Distribuir também" redistribui.
- "Desfazer" no aviso devolve os responsáveis de antes (as 28 voltam a "sem responsável").
- Nó: 20 execuções simuladas deixam os membros com 44 e 43 tarefas; o grupo vazio mostra o aviso e cai no responsável
  alternativo.
- Console sem erro; nenhum texto `undefined` nem travessão em EN.

### Crítica e acessibilidade

- **Corrigido:** depois de distribuir, o atalho "sem responsável" continuava ligado e a tela ficava vazia, sem mostrar
  quem recebeu. Agora o atalho desliga e o quadro mostra os cartões distribuídos em destaque.
- **Corrigido:** a prévia da janela Distribuir tinha rolagem própria dentro da janela que também rola. Saiu a rolagem
  interna.
- **Corrigido:** o texto do atalho "N sem responsável" tinha contraste de 1,91:1 no tema claro (amarelo sobre branco).
  O texto foi para a cor padrão (19,6:1); a borda e o ícone continuam amarelos.
- **Corrigido:** "Distribuir N tarefas" na barra virou contorno com ícone, para não competir com "+ Nova tarefa".
- **Sem correção, porque é do tema e do Nuxt UI que o produto usa:** botão magenta cheio ("Fechar", 3,39:1),
  placeholder "Por favor, selecione" (3,03:1) e iniciais do avatar (4,18:1).
- **Sem correção:** no painel "Distribuição deste nó", as barras de 41 e 40 tarefas ficam quase iguais; o número ao lado
  é o que diferencia. Os avatares de "Faltam nesta rodada" se sobrepõem, como o grupo de avatares do Nuxt UI.
- **A confirmar com o dev:** o aviso "Cada responsável recebe o aviso de tarefa atribuída" supõe que a notificação de
  tarefa atribuída também dispara na distribuição.
- **Sem checagem de tipos:** o repositório não tem `vue-tsc`; a conferência foi pela tela e pelo console.

### Ver

- https://pernalombr4.github.io/prototipos/distribuicao-de-tarefas
- `evidencias/proto-01-janela-distribuir.jpg`, `evidencias/proto-02-no-atribuir-a-grupo.jpg`,
  `evidencias/proto-03-quadro-distribuido-escuro.jpg` (trocado na rodada 3 por `proto-03-barra-distribuir-escuro-es.jpg`)
