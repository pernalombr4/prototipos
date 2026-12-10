# Totalizadores: decisões

## Status e Nome fora do pé do quadro de Tarefas Rápidas · 2026-12-10

- **Pedido:** "Não, ficam fora", em resposta à pergunta se Status e Nome entram na lista de campos do pé do quadro.
- **Por quê:** Status é o campo da coluna (Vazios dá sempre 0) e Nome é obrigatório.
- **O que mudou:** no quadro de Tarefas Rápidas, "Adicionar cálculo" e o submenu Campo oferecem Responsável,
  Prioridade, Pontos e Vencimento. A tabela de Tarefas Rápidas continua com todas as colunas. No requisito, a pergunta
  saiu e o RF101 da parte 2 do épico 1 diz "menos Status e Nome".

## Rodada 5 · 2026-12-10 · cálculos ligados, sem nenhum cálculo

- **Pedido:** "tá ligado o cálculo, mas está vazio, nenhuma coluna configurada. Como que fica esse espaço separado ali
  na raia do Kanban? E isso também lá nas tabelas precisa ser prototipado."
- **Quem só usa:** não vê nada. A tabela termina na última linha e a coluna do kanban no último cartão, igual aos
  cálculos desligados.
- **Quem edita a visualização:**
  - tabela: a linha de totais aparece, com a altura de uma linha, o botão da calculadora e "Calcular" em cada coluna,
    sempre visível. Antes, "Calcular" só aparecia ao passar o mouse, e a linha vazia parecia espaço sobrando;
  - com 1 cálculo ou mais, "Calcular" volta a aparecer só ao passar o mouse nas colunas sem cálculo;
  - kanban: cada coluna termina em "+ Adicionar cálculo", numa linha de texto pequeno. É a única porta para o
    primeiro cálculo da coluna, por isso fica visível.
- **Prints:** `evidencias/itens-tabela-sem-calculo.jpg`, `evidencias/itens-tabela-sem-calculo-so-usa.jpg`,
  `evidencias/itens-quadro-sem-calculo.jpg` e `evidencias/itens-quadro-sem-calculo-so-usa.jpg`.

## Achado da casca · 2026-12-10 · espaço acima da paginação

- **Pedido:** "no nosso prototipo pode eliminar esse espaço desnecessario ok? e pode incluir pra tirarem ele dali
  tambem, como parte do desenvolvimento ou um card a parte bem simples".
- **No produto:** a paginação da tabela de itens é uma faixa com fundo e bordas próprias, com 8 px de margem acima.
  Entre a última linha da tabela e a faixa fica uma tira vazia.
- **No protótipo:** a cópia tinha 16 px. A paginação agora encosta na tabela:
  - com os cálculos ligados, a borda da paginação separa a linha de totais da paginação;
  - com os cálculos desligados, a borda da última linha da tabela faz a separação, sem linha dupla.
- **Para o produto:** a correção é independente desta demanda e pode entrar antes ou depois dela. Vai nos requisitos
  como parte própria, no épico do que dá para fazer hoje, ou num card à parte:
  - **Problema:** entre a última linha da tabela de itens e a paginação sobra uma tira vazia de 8 px, que parece
    espaço reservado;
  - **Proposta:** a paginação encosta na tabela, sem a margem de cima, e mantém a borda que separa as 2;
  - **Critério de aceite:** na tabela de itens, com 1 página ou mais, a borda de cima da paginação fica colada à
    borda de baixo da última linha, sem linha dupla, no tema claro e no escuro.
  - O kanban usa a mesma paginação, com borda e cantos arredondados; ali o espaço separa o quadro da paginação e
    fica como está.

## Rodada 5 · 2026-12-10 · cálculos próprios de cada coluna do kanban

- **Pedido:** "quando eu coloco pra remover calculo em uma raia, removo em todas. isso nao deveria acontecer. posso
  querar uma com calculo e outra sem".
- **Fronteira:** muda só o pé da coluna do kanban (itens e Tarefas Rápidas). A tabela, a engrenagem e o protótipo de
  Pontos ficam iguais.
- **Decisão:**
  - cada coluna tem os seus cálculos, até 3; uma coluna pode ter cálculo e a vizinha não;
  - o menu do cálculo e o de "Adicionar cálculo" começam pelo nome da coluna ("Coluna Assinado") e pela opção
    "Aplicar a todas as colunas", desligada a cada vez que o menu abre;
  - **desligada:** trocar a operação, trocar o campo, adicionar e remover valem só para a coluna clicada, com o aviso
    "Cálculo salvo na coluna Assinado." ou "Cálculo removido da coluna Assinado.";
  - **ligada:** a mesma ação vale para o quadro inteiro:
    - adicionar põe o cálculo em toda coluna que ainda não o tem e tem espaço;
    - trocar substitui aquele cálculo (mesmo campo e operação) em todas as colunas, e o põe nas que não o tinham;
    - remover tira aquele cálculo de todas as colunas;
  - coluna sem cálculo mostra "+ Adicionar cálculo" a quem edita; quem só usa não vê pé nessa coluna;
  - a coluna Encerrado do Funil de contratos começa sem cálculo, para mostrar o caso.
- **Por que a opção começa desligada:** a redatora esperava que remover numa raia mexesse só nela. Ligada por padrão,
  o erro relatado continuaria acontecendo.
- **Impacto na solução:**
  - **o que se guarda:** a chave `totais.quadro` da visualização passa de 1 lista para 1 lista por coluna, com o valor
    da coluna como chave (`{ "Assinado": [{ campo, operacao }] }`);
  - **coluna nova** (opção nova no campo que agrupa) nasce sem cálculo; quem edita adiciona nela ou usa "Aplicar a
    todas as colunas";
  - **coluna apagada:** a chave dela fica na configuração e não aparece; o back-end pode limpar ao salvar;
  - **cálculo no back-end:** continua 1 chamada por quadro. A consulta agrupada pelo campo da coluna pede a união dos
    cálculos de todas as colunas, e cada coluna mostra os seus;
  - **Pontos (regras-de-tarefas, épico 1, parte 2):** os requisitos dizem "1 configuração para o quadro". Mudam quando
    esta regra for levada para lá, depois da validação deste protótipo.
- **Prints:** `evidencias/itens-quadro-com-totais.jpg`, `evidencias/itens-quadro-menu-da-coluna.jpg` e
  `evidencias/itens-quadro-aplicar-em-todas.jpg`.
- **Cálculos desligados (engrenagem › Mostrar cálculos):**
  - a tabela termina na última linha, sem linha de totais;
  - as colunas do kanban terminam no último cartão, sem pé;
  - nada guarda espaço para os cálculos.
  - O espaço acima da paginação saiu: ver "Achado da casca" abaixo.
- **Andaime:** "Cálculos: Com cálculos · Ligados, sem cálculo · Desligados" põe todas as visualizações num dos 3
  estados, para comparar a tela. Prints: `evidencias/itens-tabela-calculos-desligados.jpg` e
  `evidencias/itens-quadro-calculos-desligados.jpg`.

## Rodada 4 · 2026-12-10 · estado vazio, engrenagem e kanban sem botão na barra

- **Pedido:** o rodapé vazio da tabela parecia espaço em branco. A redatora pediu:
  - uma entrada sempre visível na coluna dos checkboxes;
  - que quem configura possa desligar os cálculos na engrenagem que já existe;
  - que o kanban se edite na própria raia, sem botão extra na barra.

  Validou a proposta ("Sim, aplique"), só neste protótipo; o de Pontos recebe a mesma regra depois que este for
  validado.
- **Fronteira:**
  - muda o rodapé da tabela, o pé da coluna do kanban e a engrenagem "Mais opções";
  - sai o botão "Totalizador" da barra do kanban, com o modal;
  - a barra de ferramentas continua igual.
- **Referência:**
  - editar na própria coluna, com a escolha valendo para o quadro: Notion, Twenty e Attio ("+ Add calculation"
    sempre à vista no fim da etapa);
  - ligar e desligar o resumo nas opções da visualização: GitHub ("Field sum"), HubSpot ("Lane summary") e Linear;
  - botão próprio na barra só o NocoDB tem.
- **Decisão:**
  - **Tabela:** quem edita a visualização tem um botão só com o ícone de calculadora, fixo na coluna dos
    checkboxes e alinhado a eles, com a dica "Cálculos". Ele abre "Cálculos desta visualização":
    - cada coluna, com a operação atual embaixo do nome e as operações num submenu;
    - no fim, "Ocultar cálculos";
    - "Calcular" continua nas células vazias, ao passar o mouse, como atalho.
  - **Quem só usa a visualização:** sem nenhum cálculo, não vê a linha de totais.
  - **Engrenagem:** "Mostrar cálculos" entra como opção de marcar no menu "Mais opções" da tabela e do kanban de
    itens, ligada por padrão e só para quem edita a visualização.
    - Desligada, somem a linha de totais, o pé das colunas, o botão "Cálculos" e o "Calcular", para todos.
    - Os cálculos escolhidos ficam guardados na visualização e voltam ao religar.
  - **Tarefas Rápidas:** ganham a engrenagem "Mais opções", por enquanto só com "Mostrar cálculos", para quem
    configura as Tarefas Rápidas. Arquivadas e Lixeira continuam como botões soltos na barra, como no produto.
  - **Kanban:** sem o botão "Totalizador" e sem o modal; tudo se edita no pé da raia, e a mudança vale para todas
    as colunas.
    - Sem cálculo, o pé de cada coluna mostra "+ Adicionar cálculo", sempre à vista.
    - Com 1 ou 2 cálculos, "Adicionar cálculo" fica no menu de cada cálculo, entre "Campo" e "Remover cálculo". O pé
      não guarda linha vazia para ele: a primeira versão reservava a linha para o botão que só aparecia ao passar o
      mouse, e a redatora reprovou o espaço sobrando.
  - **Altura da linha de totais da tabela:** a mesma de uma linha da tabela, 44 px, com o mesmo espaçamento interno.
    A paginação encosta nela (de 16 px para 8 px), porque sobrava espaço embaixo dos totais.
- **`_ModalDoQuadro.vue`:** saiu em 2026-12-10, quando o protótipo de Pontos recebeu esta regra.
- **O menu "Mais opções" é cópia do produto:** Lixeira e Ações em lote, com o mesmo ícone de engrenagem. O rótulo
  "Configurações da tabela" do protótipo vizinho saiu.
- **Prints:** `evidencias/itens-tabela-com-totais.jpg`, `evidencias/itens-quadro-com-totais.jpg`,
  `evidencias/itens-tabela-menu-calculos.jpg`, `evidencias/itens-engrenagem-mostrar-calculos.jpg`,
  `evidencias/itens-quadro-adicionar-calculo.jpg` e `evidencias/tarefas-engrenagem-mostrar-calculos.jpg`.

## Rodada 3 · 2026-12-10 · editar no pé do kanban

- **Pedido:** "mesmo com o papel de quem edita nao consigo editar no kanban. libere o editor ali tambem".
- **Fronteira:** muda só o pé da coluna do kanban, para quem edita a visualização. O botão "Totalizador" e o modal
  continuaram nesta rodada e saíram na rodada 4.
- **Decisão:**
  - clicar num cálculo do pé abre o menu com as operações do campo (Número e Contagem), "Campo", para trocar o campo,
    e "Remover cálculo";
  - "Calcular" aparece ao passar o mouse na coluna, enquanto o quadro tem menos de 3 cálculos, e abre a lista de
    campos com as operações de cada um;
  - o menu começa por "Vale para todas as colunas": a mudança vale para o quadro, e todas as colunas mudam juntas,
    com o aviso "Totalizador salvo no quadro.";
  - o mesmo cálculo (campo e operação) não entra 2 vezes;
  - quem só usa a visualização vê os valores, sem menu e sem "Calcular".
- **Print:** `evidencias/itens-quadro-editar-no-pe.jpg`.

## Rodada 2 · 2026-12-10 · acabamento visual

- **Pedido:** a redatora aprovou o funcionamento e achou a tela "feia": textos de tamanhos diferentes, o Σ numa
  coluna e a operação escrita nas outras, e o rodapé igual ao cabeçalho da tabela. Validou a proposta visual
  ("Sim, aplique").
- **Fronteira:** muda só a aparência da linha de totais e do pé da coluna, aqui e no protótipo de Pontos. O
  funcionamento da rodada 1 fica igual.
- **Referência:** ClickUp (imagem da ajuda oficial: o total na última linha do grupo, sem fundo, na letra das
  células), Notion (print `ref-notion-01`), Twenty, Baserow e NocoDB: rodapé sem fundo, operação em cinza antes do
  valor, "Calcular" só ao passar o mouse.

| O que | Rodada 1 | Rodada 2 |
|---|---|---|
| Fundo do rodapé da tabela | o do cabeçalho, em caixa arredondada | o das linhas, com borda superior mais forte |
| Tamanhos de texto | 4 (11px, 12px, 14px semibold e o botão "Calcular") | 2: operação em 12px cinza e valor em 14px médio |
| 1ª coluna | Σ e "32 itens" | aceita cálculo como as outras; a contagem fica na paginação |
| "Calcular" | botão sempre visível, com seta e margem própria | texto em 12px, alinhado à coluna, só ao passar o mouse na linha ou com o foco do teclado |
| Pé da coluna do kanban | faixa clara com o rótulo quebrando em 2 linhas | linha fina dentro da coluna; rótulo numa linha, com reticências e o nome inteiro na dica |
| Separador do rótulo | "Soma - Valor do contrato" | "Soma · Valor do contrato" |

## Rodada 1 · 2026-12-10

- **Pedido:** a proposta validada pela redatora em 2026-12-10 ("validado, pode montar o protótipo"), com o complemento
  de aproveitar o back-end do totalizador antigo e redesenhar a tela dele.
- **Fronteira:** muda a linha de totais da tabela, o pé da coluna do kanban e o botão "Totalizador" com o modal dele.
  Não mudam a casca, a barra de visualizações, a barra de ferramentas, os cartões, as colunas e a paginação.

### Onde ver cada parte

| Parte | Como chegar |
|---|---|
| Linha de totais da tabela de itens | abre assim: Contratos › Carteira |
| Kanban de itens com Soma do valor | a pílula "Funil de contratos" |
| Modal "Totalizador do quadro" | saiu na rodada 4; o kanban se edita no pé da coluna |
| Kanban e tabela de Tarefas Rápidas | menu lateral, Tarefas › Rápidas; abas Tarefas Rápidas e Lista |
| O que quem só usa a visualização vê | andaime, Papel › Só usa |

### Decisões

1. **Tabela: 1 cálculo por coluna, no rodapé.**
   - Toda coluna aceita 1 cálculo, a 1ª também. A contagem de linhas fica em "Mostrando 1 a 10 de 32 resultados"
     (rodada 2).
   - Quem edita a visualização vê "Calcular" nas colunas sem cálculo, ao passar o mouse na linha (rodada 2). O menu traz as operações do tipo do campo:
     - **Número:** Soma, Média, Mínimo e Máximo. Percentual não tem Soma: somar 5% e 3% não dá um número que sirva;
     - **Contagem:** Preenchidos e Vazios.
   - Com um cálculo escolhido, a célula mostra a operação e o valor; clicar reabre o menu, com "Nenhum" para tirar.
   - A dica do valor diz sobre quantos valores ele foi calculado ("Média de 25 valores preenchidos").
   - Cada mudança salva na visualização, para todas as pessoas, com o aviso "Cálculo salvo na visualização Carteira."
2. **Kanban: até 3 cálculos, os mesmos em todas as colunas, no pé.** Desde a rodada 5, cada coluna tem os seus.
   - O botão "Totalizador" da barra abre o modal "Totalizador do quadro", com até 3 linhas de Campo e Operação e a
     prévia na 1ª coluna.
   - O pé de cada coluna lista "<Operação> · <Campo>" e o valor (rodada 2).
   - Sem cálculo, a coluna não tem pé.
   - Fica no pé, como o kanban antigo e o protótipo de Pontos, porque o topo da coluna já leva ícone, contagem, nome
     e cor.
3. **O total cobre todas as páginas do filtro e da pesquisa, e a contagem do topo da coluna também.**
   - Hoje a contagem do topo do kanban novo conta só os cartões carregados.
   - A proposta pede a contagem do back-end, que já existe.
4. **O formato vem do campo:**
   - moeda com o símbolo do campo;
   - percentual como percentual;
   - as casas decimais do campo;
   - a Média ganha até 2 casas.
5. **Vazio:**
   - Soma de nada é 0;
   - Média, Mínimo e Máximo sem valor mostram "--";
   - Preenchidos e Vazios contam linhas.
6. **Quem configura:** quem pode editar a visualização. Nas Tarefas Rápidas, quem tem a permissão de configurar as
   Tarefas Rápidas, como a redatora decidiu para Pontos (P102). Quem só usa vê os cálculos e não vê "Calcular" nem
   o botão "Totalizador".
7. **Permissão:**
   - o total conta só as linhas que a pessoa vê na lista;
   - campo que a pessoa não pode ler não entra no menu nem mostra total.
8. **Ao recalcular** (pesquisa, filtro, novo cálculo), o valor passa por um esqueleto curto: no produto é 1 chamada
   ao back-end.

### O back-end: o que se aproveita

O totalizador antigo não tem back-end: calcula no navegador e guarda no navegador. Nada dele se aproveita. O que se
aproveita é a API de hoje:

| Lista | Operação | Como sai |
|---|---|---|
| Itens | Preenchidos, Vazios, contagem da coluna | a contagem de itens que já existe, com o filtro da tela |
| Itens | Soma, Média, Mínimo, Máximo | **novo:** 1 agregação no mesmo construtor de consulta da contagem, com a conversão de número que o filtro já usa; no kanban, agrupada pelo campo da coluna |
| Tarefas | Soma de Pontos, contagem, por status | a análise de tarefas que já existe (medida `points` ou `count`, quebra `status`) |
| Tarefas | Média de Pontos | a mesma análise: soma ÷ contagem |
| Tarefas | Mínimo e Máximo de Pontos | **novo:** 2 medidas na análise |
| Tarefas | Preenchidos e Vazios de Responsável e Vencimento | a contagem de tarefas que já existe, com o filtro de campo vazio |
| As 2 | guardar os cálculos | **novo:** a chave `totais` na configuração da visualização |
| As 2 | mostrar | **novo no SDK:** o rodapé no `EnTable` e o pé da coluna no `EnKanbanBoard` |

### O que muda no protótipo e no card de Pontos

Validado pela redatora em 2026-12-10. Card "Pontos nas Tarefas Rápidas e totalizador no quadro", Parte 2:

| Requisito | Antes | Agora |
|---|---|---|
| RF101 | calcula sobre as tarefas carregadas | calcula sobre todas as tarefas do filtro, pela análise de tarefas |
| RF104, RF111, RF116 | engrenagem e configuração em cada coluna | 1 configuração para o quadro; sai a engrenagem por coluna |
| RF107 | o modal só tem o interruptor "Mostrar o total de pontos" | o modal "Totalizador do quadro" com Campo e Operação, Pontos e Soma de padrão |
| RF103 | coluna vazia mostra "--" na Soma | a Soma mostra 0 |

No épico de Pontos, a Operação oferece Soma, Média, Mínimo e Máximo sobre Pontos; as contagens ficam fora, porque
toda tarefa tem pontos (o padrão é 0). Mínimo e Máximo pedem 2 medidas novas na análise de tarefas; se o épico de
Pontos entrar antes delas, sai com Soma e Média.

### Ordem de execução

1. Pontos com o totalizador ajustado: dá para fazer hoje, com a análise de tarefas.
2. Back-end: a agregação de itens, Mínimo e Máximo nas tarefas e a chave `totais` na visualização.
3. SDK: o rodapé do `EnTable` e o pé da coluna do `EnKanbanBoard`.
4. Tela: a linha de totais nas tabelas de itens e de tarefas e o kanban de itens.
5. Regras de peso (épico 2 de Pontos), depois do passo 1, sem mudança.

### Descartado

- **Cálculo diferente em cada coluna do kanban:** é o que confunde hoje, e nenhum dos 17 produtos faz. Revisto na
  rodada 5: cada coluna tem os seus cálculos, com "Aplicar a todas as colunas". Vale a rodada 5.
- **Moeda escolhida à mão, casas decimais e rótulo personalizado:** o formato vem do campo, e o rótulo
  "<Operação> - <Campo>" é o mesmo do protótipo de Pontos.
- **Total no topo da coluna, como Notion e Twenty:** o topo do kanban do ENSPACE já está cheio.
- **Total da seleção:** fica para depois.

### Não deu

- Rever o develop nesta rodada: a aprovação do Authenticator expirou. A casca vem dos protótipos vizinhos.

### Perguntas em aberto

- P1. A visualização antiga guarda o totalizador só no navegador. Na migração, ele se perde. Avisar quem usa?
- P2. Campo calculado (fórmula, campo de outra categoria) entra no menu de número?
- P3. Data com "Mais antiga" e "Mais recente", como Twenty e ClickUp: entra agora ou depois?
- P4. No celular, a linha de totais aparece?

### Crítica e acessibilidade

- O rodapé usa a mesma célula de cabeçalho do `EnTable`, então lê como parte da tabela.
- Cada valor tem nome para leitor de tela ("Valor do contrato: Soma, R$ 1.699.950,00") e recebe foco pelo teclado.
- O pé da coluna do kanban tem `role="status"`, e o leitor anuncia quando o número muda.
- Contraste: o rótulo da operação usa `text-muted` sobre `bg-elevated` e o valor usa `text-highlighted`.
