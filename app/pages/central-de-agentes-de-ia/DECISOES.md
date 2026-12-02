# Decisões

## Rodada 7 · 2026-12-01

- **Pedido (literal):** "Sim, rodada 7", em resposta a "Começo a rodada 7 com a aba Plugins?". Antes: "voce nao aplicou a ideia dos plugins com skills, conectores etc. o que houve com essa ideia?". A ideia vem da rodada 5: "essa aba skills nao poderia ser algo como plugins do claude? [...] aí teríamos conectores, skills, plugins... tudo mais centralizado, disponibilizados pelo enspce e podendo criar/instalar tambem de fora".
- **Fronteira:** a aba "Manuais de revisão" vira **Plugins**, com as sub-abas Skills, Plugins e Conectores; o cadastro do agente ganha a aba **Skills**, depois de Conhecimento. Não mudam a Central, as outras abas do topo, as outras abas do cadastro nem a casca. O formulário do manual de revisão é o mesmo da rodada 2.
- **Prints:** `evidencias/proposta-36` (lista de Skills), `proposta-37` (Plugins), `proposta-38` (o que vem no plugin Contratos, em espanhol), `proposta-39` (Conectores, em espanhol), `proposta-40` (aba Skills do agente), `proposta-41` e `proposta-42` (criar skill com o BENI e o rascunho no formulário) e `proposta-43` (MVP: a aba se chama Skills e só tem a lista).

### O que mudou

| Onde | Antes | Agora |
|---|---|---|
| Aba do topo | Manuais de revisão | Plugins: sub-abas Skills, Plugins e Conectores, como as sub-abas das Políticas |
| Skills | não existia | tabela no modelo das outras (Ações primeiro, base que conta, selecionados na barra); colunas Skill, Quando usar, Origem, Usada por N agentes e Usos em 30 dias; filtros de tipo e de origem |
| Manuais de revisão | cards numa aba própria | um tipo de skill na mesma lista; abrem o mesmo formulário de manual |
| Nova skill | não existia | 3 caminhos: escrever, criar com o BENI (descrever o processo ou colar uma conversa que deu certo) e manual de revisão |
| Formulário da skill | não existia | gaveta estreita: nome, Quando usar, instruções, arquivos de apoio, agentes que usam e ativa; a do ENSPACE abre só para leitura, com "Duplicar para editar" |
| Plugins | não existia | cards do ENSPACE e do workspace, com o que trazem (skills, conectores, ferramentas), Instalar, Desinstalar com confirmação quando há agente usando e Novo plugin (junta skills e conectores do workspace) |
| Conectores | não existia | as integrações do workspace em cards, por categoria, com o que o agente passa a poder fazer e o plugin em que vêm |
| Cadastro do agente | sem skills | aba Skills: a mesma árvore das Políticas, um grupo por plugin, grupos com skill ligada já abertos, contagem na base; no Revisor, o grupo com manual vem primeiro |
| Histórico do agente | | acompanha também as skills ligadas |
| Andaime | | atalho "Skills do agente"; no MVP, Plugins e Conectores saem e a aba se chama Skills |

### Decisões de forma

- **Skill lida sob demanda.** O agente vê o nome e o "Quando usar" de cada skill ligada e carrega as instruções só quando o pedido combina: é o desenho das skills do Claude, e o motivo de 10 skills não pesarem como 10 documentos fixados. Por isso o campo "Quando usar" é obrigatório e tem ajuda própria.
- **Plugin é pacote, skill é a unidade.** O agente liga skills, não plugins: instalar o plugin só disponibiliza o conteúdo. Desinstalar tira as skills dele dos agentes, com a lista dos afetados antes.
- **Conector em card, skill em tabela.** Skills crescem para dezenas e pedem busca e colunas; plugins e conectores são catálogo, com poucos itens e uma ação (Instalar), como nos produtos lidos.
- **"Skills" fica em inglês** nos 3 idiomas, ao lado de "Plugins" (decisão registrada na rodada 5).
- Instalar de fora (servidor MCP por endereço, com aprovação de quem administra) continua na rodada 8.

### O que o código diz (leitura de 2026-12-01)

Pela skill investigar-codigo, só na develop (back `c16ca25df`, front `6a2ec0735`); relatório completo nas notas da sessão.

| Peça | Hoje no código | Para o MVP |
|---|---|---|
| Manual de revisão | existe, com tela; manuais do sistema e do workspace; o Revisor lê o manual por ferramenta | entra como tipo de skill sem back novo |
| Skill genérica | não existe (nenhum modelo, rota ou tela de skill, template de prompt ou macro) | entra no MVP por ser contexto do agente, mas pede back novo: tabela de skills e o vínculo com o agente. Só no front, a skill viraria texto copiado nas instruções, sem vínculo nem atualização |
| Conectores | o catálogo de integrações e a instalação por workspace existem; o agente não usa integração como ferramenta e não há cliente MCP | fora do MVP: pede back novo |
| Plugins | o servidor já agrupa ferramentas e agentes por módulo (o jurídico traz 5 ferramentas e um agente), mas o registro é global, sem instalar por workspace | fora do MVP: pede back novo |

### Fica para depois

- As ferramentas que um conector traz ainda não aparecem na aba Ferramentas do agente.

### Segunda parte: a Central com números e fila (2026-12-01)

- **Pedido (literal):** "pode seguir com a central". O plano da rodada 5: "central em 3 camadas: números que filtram a lista (ativos, erros em 7 dias, confirmações pendentes, sem dono, créditos do mês), fila de pendências, alternador Cards e Tabela com filtros em chips e ações em lote."
- **Fronteira:** muda a aba Agentes da Central (números, fila, alternador, tabela, chips, ações em lote, Definir dono). Não mudam os cards (só ganham o selo "Sem dono"), as outras abas, o cadastro do agente nem a casca.
- **Prints:** `evidencias/proposta-44` (números e fila sobre os cards), `proposta-45` (tabela com 2 selecionados e as ações em lote na barra), `proposta-46` (Definir dono de 2 agentes) e `proposta-47` (MVP, em espanhol: Ativos, Sem responsable e a fila só com o agente sem dono).

| Onde | Antes | Agora |
|---|---|---|
| Números | não existiam | 5 números entre a barra e a lista: Ativos, Erros em 7 dias, Confirmações pendentes e Sem dono filtram a lista (selecionar de novo tira o filtro); Créditos no mês ordena por consumo |
| Fila de pendências | não existia | as ações à espera de confirmação, as execuções com erro nos últimos 7 dias e os agentes cujo dono saiu do workspace; cada linha leva à ação que resolve (Abrir execução, Ver execução, Definir dono) e tem Dispensar; mostra 3 e abre o resto em "Ver todas" |
| Visualização | só cards | alternador Cards e Tabela à direita da barra, antes de Criar Novo Agente |
| Tabela | não existia | EnTable das outras abas: Ações primeiro com o ⋮, Agente, Status, Modelo, Ferramentas (com as que pedem confirmação), Dono, Conversas, Créditos e Editado em; a base conta e pagina |
| Ações em lote | não existiam | com linhas selecionadas, a barra mostra "N Selecionados" e Ativar, Desativar, Definir dono e Excluir (com confirmação e a lista dos agentes) |
| Filtros | só o seletor de origem | o número e a origem escolhidos aparecem em chips acima da lista, cada um com o X, e Limpar filtros |
| Dono | sempre um membro | Definir dono no menu do agente, na fila e em lote; o agente cujo dono saiu mostra o nome riscado e o selo "Sem dono" |

- **Decisões de forma:**
  - **Número que filtra, não painel.** Os números são botões que filtram a mesma lista, sem gráfico: o gráfico de uso fica em Execuções e no Desempenho do agente (painel enxuto, 1 visualização por lugar).
  - **Créditos ordena, não filtra.** Não há corte que faça sentido em créditos; o número leva à ordem "Mais créditos", que também entrou no seletor de ordem.
  - **Fila curta.** Só o que pede alguém agora. Agente inativo ou sem uso não entra: é estado, não pendência, e já aparece no status.
  - **Sem dono = o dono saiu do workspace.** O dado novo do mock é a pessoa que saiu (Paulo Siqueira, dono de Consulta de processos). Quem saiu não aparece mais como candidato a dono nem a editor.
  - **Os 7 dias contam da execução mais recente do mock** (16/11), porque o mock de execuções para nessa data.
  - **Agentes do sistema** continuam em cards abaixo, nas 2 visualizações. Com um número escolhido, eles saem: os números contam só os do workspace.
- **No MVP:** ficam Ativos e Sem dono, e a fila só com "Sem dono". Erros, confirmações e créditos dependem de Execuções, Confirmação e Desempenho, fora do recorte; a tabela perde Conversas e Créditos.
- **O slot de ações do bloco de selecionados** (`_SelecionadosDaLista.vue`) é proposta: na tabela de itens do develop, ele só tem a ação de remover.

### Correção da redatora: manuais em sub-aba própria e plugin com o BENI (2026-12-01)

- **Pedido (literal):** "realmente manual de revisao deve ficar dentro de skills? nao deveria ser outra abinha dentro do botao de skills, plugins, conectores? com tooltip de cada uma?" e "pode usar o beni pra criar skill, mas nao pode usar pra criar plugin. adicione pra criar plugin tambem".
- **Prints:** `evidencias/proposta-48` (sub-aba Manuais de revisão, com a dica dela aberta), `proposta-49` (menu Novo plugin), `proposta-50` e `proposta-51` (criar plugin com o BENI: a descrição e a proposta para revisar) e `proposta-52` (MVP: aba "Skills e manuais", com as 2 sub-abas).

| Onde | Antes | Agora |
|---|---|---|
| Sub-abas de Plugins | Skills, Plugins, Conectores; o manual era um tipo de skill na lista | Skills, Manuais de revisão, Plugins, Conectores; cada sub-aba tem a dica do que guarda ao passar o mouse |
| Lista de skills | filtro de tipo e o tipo embaixo do nome | só skills de instruções, sem o filtro de tipo; "Nova skill" fica com Escrever e Criar com o BENI |
| Manuais de revisão | dentro da lista de skills | sub-aba com a mesma tabela (coluna Manual), o texto de como o Revisor usa o manual e o botão Novo manual |
| Novo plugin | só montar à mão | menu com Montar plugin e Criar com o BENI |
| Criar plugin com o BENI | não existia | a pessoa descreve a área; o BENI propõe nome, descrição, skills novas e os conectores que a área pede, tudo marcado; desmarcar tira do pacote; Criar plugin cria as skills, instala o plugin e abre o detalhe dele |
| Aba Skills do agente | os manuais apareciam para todo agente | o grupo de manuais aparece só no Revisor |
| MVP | aba "Skills", com manuais e skills na mesma lista | aba "Skills e manuais", com as sub-abas Skills e Manuais de revisão |

- **Por que a sub-aba:** o manual tem formulário próprio (regras, itens, formato do parecer) e um só usuário, o Revisor, que o oferece no chat. Na mesma lista das skills, ele pedia o filtro de tipo para ser achado.
- **O plugin do BENI nasce com skills em rascunho:** cada skill proposta entra com instruções genéricas de 3 passos, para revisar na sub-aba Skills. O BENI não reaproveita skill que já existe; fica para quando a proposta tiver back.
- **Maquete:** o BENI não chama IA. O nome sai do trecho antes dos dois-pontos, cada trecho separado por vírgula ou "e" vira uma skill, e os conectores saem por palavra (e-mail, WhatsApp, assinatura).
- **A dica das sub-abas é `UTooltip`** no rótulo, como pediu a redatora; as abas do topo continuam com o "i" e o popover da rodada 6.

#### A coluna Origem em 3 colunas

- **Pedido (literal):** "sobre a origem, na tabela de skills (print), tem muita informaçao numa coluna só. fragfmente essas informaçoes em mais de uma coluna. acho que sao 2 ou 3."
- **Print:** `evidencias/proposta-53` (tabela de skills com Origem, Plugin e Criada por).

| Coluna | O que mostra |
|---|---|
| Origem | ENSPACE (selo) ou Do workspace (prédio) |
| Plugin | o plugin que traz a skill, ou "Avulsa" quando ela não está em nenhum |
| Criada por | avatar e nome de quem criou a skill do workspace; "ENSPACE" nas do produto |

- **No MVP** a coluna Plugin some, porque o MVP não tem plugins; Origem e Criada por ficam.
- Vale também para a sub-aba Manuais de revisão, que usa a mesma tabela.

#### "Usada por" leva ao agente

- **Pedido (literal):** "na lista de skills deve dar pra acessar o agente por esse popover. deve estar linkado proa gente".
- **Prints:** `evidencias/proposta-54` (popover com cada agente e a seta de abrir) e `proposta-55` (o agente aberto na aba Skills, com a skill marcada).
- Cada agente do popover abre o cadastro dele já na aba Skills, onde a skill aparece ligada. O popover fecha no clique.
- A lista "Agentes que usam" do detalhe do plugin segue o mesmo padrão.

#### Importar e exportar skill, manual e plugin

- **Pedido (literal):** "deve ter a opçao de exportar tambem entao! porque aí conseguimos trocar de um workspace pra outro. mas se outras ferramentas de ia NAO tiverem a opçao de EXPORTAR as skills e plugins, nem coloque isso."
- **A condição se cumpre:** Claude, Gemini e ChatGPT exportam skill, e existe o padrão aberto Agent Plugins para plugin. O levantamento, com fonte e data, está no `PESQUISA.md`, "Rodada 7: as outras IAs exportam skill e plugin?".
- **Prints:** `proposta-56` a `proposta-60` (plugin: menu, arquivo, revisão, plugin importado, exportar) e `proposta-61` a `proposta-64` (skill: menu, revisão, exportar na linha, exportar em lote).

| Onde | Importar | Exportar |
|---|---|---|
| Skills | "Nova skill" ganha "Importar skill": .zip ou SKILL.md, de outro workspace ou de outra IA | menu da linha e ação em lote; sai no formato SKILL.md |
| Manuais de revisão | "Novo manual" vira menu com Escrever e Importar; só arquivo de outro workspace do ENSPACE | menu da linha e ação em lote; só outro workspace do ENSPACE lê |
| Plugins | "Novo plugin" ganha "Importar plugin": .zip no padrão Agent Plugins ou do ENSPACE | menu do card e botão no detalhe; sai no padrão Agent Plugins |

- **O passo de revisão** mostra 3 grupos antes de importar:
  - **Entra:** skills e arquivos de apoio, com caixa para desmarcar;
  - **Entra com ajuste:** skill com nome repetido (escolher "Manter as duas" ou "Substituir a existente") e conector (já instalado, ou "Instalar em Integrações");
  - **Fica de fora, com o motivo:** script (o agente não executa código), comando, hook e conector que o ENSPACE não tem.
- **Skill e plugin do ENSPACE não se exportam:** todo workspace já tem. No lote, o aviso diz quantas ficaram de fora.
- **A skill importada chega sem agente.** O aviso diz para ligá-la na aba Skills do agente.
- **No MVP, importar e exportar não aparecem.** O código do produto não tem nada disso hoje.
- **Plugin com manual de revisão:** o manual vai no arquivo, mas só outro workspace do ENSPACE o lê. Outra IA importa só as skills e os conectores.
- **Agente inteiro fica fora.** Não existe formato comum entre as ferramentas: Copilot Studio, Agentforce e Glean exportam cada um no seu.
- **Maquete:** o arquivo não é lido. Qualquer arquivo, ou "Usar um arquivo de exemplo", mostra o conteúdo de exemplo; exportar mostra o aviso com o nome do arquivo, sem baixar nada.
- **Sem print do manual:** o modal é o mesmo da skill, com 1 item em "Entra" (conferido na tela em 2026-12-01).

### Correção da redatora: números em Execuções, filtro na coluna e logos (2026-12-01)

- **Pedido (literal):**
  - "a aba d agentes nao deve ter graficos. esses graficos que estao la podem passar pra exeucçoes. contagem de agentes atviso nao precisa, por exemplo. passe pra essa aba de execuçoes so o que fizer sentido"
  - "pendencias pode tirar.essa tabela nao vai dar pra fazer."
  - "manuais de revisao pode ser a ultima sub-aba"
  - "os conectores devem ter a logo oficial dos produtos relacionados."
  - "e em todas as tabelas do prototipo, as colunas devem ter filtro nelas mesmas. como no enspce nas tabelas de itens e tarefas."
  - Depois: "aqui no dashboard tem espaço sobrando abaixo. o card ta muito mais pra baixo que o dash em si", "o grafico de "por agente" ta mostrando so 5 agentes. e se o user tiver 100 cadastrados? [...] teria um scroll?" e "nos cards dos agente a badge de ativo e inativo nao pode ocupar o espaço que sobra entre o titulo com truncamento e os 3 pontinhos de açao?"
  - Depois: "a visao em tabela deve ser unificada nos agentes, nao deve ter 2 agrupamentos como os cards possuem (do workspace e outro)".
- **Fronteira:** mudam a aba Agentes (sem números nem fila, tabela única, selo de status no topo do card), a aba Execuções (números e gráficos), a ordem das sub-abas de Plugins, a logo dos conectores e o cabeçalho de todas as tabelas. Não mudam o cadastro do agente, as Políticas nem a casca.
- **Prints:**
  - `evidencias/proposta-65`: Execuções com os 3 números e os 2 painéis da mesma altura;
  - `proposta-66`: o número Erros filtra a coluna Estado (ponto no funil);
  - `proposta-67`: tabela única de agentes, com os do sistema no fim;
  - `proposta-68` e `proposta-69`: filtro da coluna Dono (lista, com "Sem dono") e da coluna Agente (texto, "contém");
  - `proposta-70`: cards com o status entre o nome e o ⋮;
  - `proposta-71` e `proposta-72`: Conectores com as logos, no escuro e no claro.

| Onde | Antes | Agora |
|---|---|---|
| Aba Agentes | 5 números e a fila de pendências acima da lista | só a barra e a lista |
| Aba Execuções | gráficos sem números | Erros e Aguardando confirmação filtram a coluna Estado (selecionar de novo tira); Créditos no período é só leitura |
| Painéis de Execuções | Por agente mostrava 5 agentes e a altura sobrava | os 2 painéis com a mesma altura; Por agente lista todos, do que mais roda ao que menos roda, com rolagem dentro do painel; selecionar um filtra a tabela |
| Fila de pendências | lista de confirmações, erros e agentes sem dono | saiu |
| Sub-abas de Plugins | Skills, Manuais de revisão, Plugins, Conectores | Skills, Plugins, Conectores, Manuais de revisão |
| Conectores | ícone genérico | logo oficial do produto em cada card, no detalhe do plugin, no plugin criado com o BENI e na revisão de importação |
| Filtro das tabelas | seletores na barra (origem, ordem) e chips | funil no cabeçalho de cada coluna, como nas tabelas de itens e de tarefas do develop |
| Tabela de agentes | 2 grupos, como os cards | 1 tabela; os do sistema entram no fim, com o selo "Sistema", células vazias e o dono "Agente do sistema. Não é editável" |
| Card do agente | status embaixo, ao lado do tipo | status no topo, entre o nome e o ⋮; o tipo (Revisor) vira uma linha da lista |

- **Os números que ficaram:** Ativos e Sem dono saíram (a lista já mostra os 2 na coluna Status e no selo "Sem dono"). Erros, Aguardando confirmação e Créditos foram para Execuções, onde contam execuções no período escolhido.
- **O filtro da coluna copia o do produto:**
  - funil cinza que fica primário com filtro, com o ponto;
  - popover "Filtrar <coluna>" com o controle do tipo: lista com busca, Todos e Limpar; texto com "contém", "não contém" e "igual a"; número com "igual a", "maior que" e "menor que"; data com De e Até.
  - O produto usa o funil do Solar; o protótipo só tem Lucide, então o funil é o do Lucide.
- **Desvio de forma:** a `EnTable` não expõe slot para o cabeçalho. O funil entra no `th` de cada coluna por `Teleport` (`_FiltrosNoCabecalho.vue`), procurando a coluna pelo rótulo. No produto, o dev põe o funil no cabeçalho da própria tabela.
- **Tabelas com o funil:** Agentes, Execuções, Skills, Manuais de revisão e a tabela de documentos (Conhecimento e arquivos do agente).
- **Agentes do sistema na tabela:** ficam fora das ações em lote. Se a seleção tem algum, o aviso diz quantos ficaram de fora. A linha não abre o cadastro; o ⋮ tem Abrir no chat e Duplicar, como no card do sistema.
- **Logos:** as 6 dos assinadores e do SendGrid são as da tela de integrações do develop, com a versão clara e a escura. O WhatsApp não está lá: a logo vem do Simple Icons, na cor da marca.
- **Mais agentes no mock:** 16 agentes a mais, com execuções, para o gráfico Por agente mostrar o caso de 20 agentes com rolagem.
- **No MVP:** a aba Agentes perde os números que tinha (Ativos e Sem dono) e a fila. O filtro da coluna vale no MVP: é o mesmo componente das tabelas de itens.

#### Aviso de acesso sem o azul no texto e uso por modelo

- **Pedido (literal):** "usar o prose component do nuxt de blockquote aqui atrapalhou um pouco por limitar em uso de cor. tente criar o componente organicamente mesmo, no memo formato, mas permitindo usar melhor as cores (nao ficar tudo 100% azul). poder usar a fonte "branca"/cinza que voce ta usando no retante pode ser bom por exemplo" e "nas exeucçoes pode ter grafico de uso por modelo tambem".
- **Prints:** `evidencias/proposta-73` (Execuções com o painel Por modelo), `proposta-74` e `proposta-75` (aviso "Quem cria e edita agentes", no escuro e no claro).
- **Aviso de acesso (Políticas):** o banner era um `UAlert` subtle, que pinta título, texto e botão com a cor do alerta. Agora é um bloco próprio no mesmo formato:
  - azul só no contorno, no fundo leve e no ícone da chave;
  - título em branco (texto de destaque), explicação e cargos em cinza, "Hoje têm a permissão" mais apagado;
  - coroa do Owner em amarelo; botão "Abrir Cargos e permissões" neutro.
- **CSS próprio:** o bloco do aviso. O `ui` do `UAlert` troca a cor do título e da descrição, mas a redatora pediu o componente montado à mão, para ter as cores livres em cada pedaço.
- **Por modelo (Execuções):** terceiro painel, ao lado de Por dia e Por agente, com a mesma altura e rolagem.
  - mostra os créditos de cada modelo nas execuções visíveis, do que mais consome ao que menos, e quantas execuções usaram o modelo;
  - segue o período e os filtros da tabela, como os outros 2;
  - não filtra a tabela: a tabela não tem coluna de modelo;
  - em tela menor que 1280 px, os painéis ficam 2 por linha.

#### Estado vazio dos agentes só com as 2 portas (2026-12-02)

- **Pedido (literal):** "ta ruim essa parte. extremamente apertada desnecessariamente. e nao sei se faz sentido mostrar os possíveis templates aí. acho que bastam os 2 botoes de criar com ia ou começar do zero".
- **Prints:** `evidencias/proposta-76` (escuro) e `proposta-77` (claro), com o estado Vazio do andaime.
- **O que mudou:**
  - saíram os 3 cartões de modelo pronto; os modelos continuam dentro de "Descrever o agente";
  - ficam "Descrever o agente" e "Começar do zero", em tamanho grande; o segundo em contorno neutro;
  - o bloco ganhou altura (respiro em cima e embaixo) e o texto, largura maior: antes cabia em 24rem e quebrava a cada 4 palavras;
  - o texto deixou de citar modelo pronto: "Descreva o que o agente deve fazer e o BENI monta a primeira versão, ou comece do zero."
- **CSS próprio:** nenhum; só o `size` e o `ui` do `UEmpty`.

#### Vazio é nada instalado: Instalados e Descobrir, como no Claude (2026-12-02)

- **Pedido (literal):** "nas skills e plugins o estado vazio parece errado. a questao nao é nao ter criados no workspace ainda. é nao ter instalados tambem. quando o cara começa, ele começa do zero. mesmo os do enspace nao vem ja instalados. vem disponiveis ali, mas nao instalados. faz sentido? copie o comportamento dos plugins do claude nesse sentido. como o claude faz esse comportamento, faremos no nosso prototipo tambem (comportamento do vazio = nao instalado)".
- **Referência:** no Claude, Customize > Plugins mostra o que está instalado; a aba Discover lista o catálogo oficial, e cada plugin entra com "Add". Nada vem instalado; o administrador da organização pode pôr plugins para instalar sozinhos ([Browse skills, connectors, and plugins in one directory](https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory), [Install plugins](https://claude.com/docs/cowork/guide/plugins), lidos em 2026-12-02).
- **Prints:** `evidencias/proposta-78` (Skills sem nada instalado), `proposta-79` (Descobrir skills), `proposta-80` (Descobrir plugins), `proposta-81` (o plugin instalado do catálogo) e `proposta-82` (Conectores sem nada instalado, no escuro).
- **O que mudou:**
  - Skills, Manuais de revisão, Plugins e Conectores ganharam **Instalados** e **Descobrir**, com a contagem de cada um; a sub-aba abre em Instalados;
  - Instalados mostra só o que o workspace usa; Descobrir mostra o que o ENSPACE oferece e ainda não está instalado, cada item com Instalar;
  - a skill e o manual do ENSPACE se instalam sozinhos, sem o plugin; o cartão diz em que plugin eles também vêm. Instalada sozinha, a coluna Plugin mostra "Avulsa", e o ⋮ ganha Desinstalar;
  - o conector instalado ganhou o ⋮ com Desinstalar;
  - Instalados sem nada mostra o vazio com "Descobrir ..." como ação principal e criar (com o BENI ou à mão) ao lado; Descobrir sem nada diz que tudo do ENSPACE já está instalado.
- **Estado Vazio do andaime:** agora é o workspace que acaba de começar: nenhuma skill, manual, plugin ou conector instalado, e nada criado no workspace. O catálogo do ENSPACE fica inteiro em Descobrir. Instalar no Vazio funciona; voltar ao Cheio devolve o estado de antes.
- **No cadastro do agente (aba Skills):** a skill do ENSPACE instalada sozinha aparece no grupo ENSPACE, fora dos plugins.
- **CSS próprio:** nenhum.

#### Cartões de Execuções, Regras e consumo, "Novo xxx" e sem Usos em 30 dias (2026-12-02)

- **Pedido (literal):**
  - "na tela de execuçoes tem que ocupar melhor o espaço da lateral direita superior. ta vazio ali pq nao tem um quarto card no topo. se nao for ter, tem que aumentar a largura dos 3 cards da primeira linha pra nao deixar essa sobra";
  - "na aba de politicas, a subaba de consumo na verdade deve ter consumo e tambem a seçao de regras das açoes. mude o nome da aba pra abarcar esses 2 temas e coloque as 2 coisas juntas ali";
  - "os botoes de criar devem ter nome padronizado. ou vai ser só "+ criar", ou "+ novo xxx" [...] eu apostaria em "+ novo xxx"";
  - "em nenhuma TABELA deve ter a informaçao de usos em 30 dias. isso deve ser deletado de todas as TABELAS em que foi colocado".
- **Prints:** `evidencias/proposta-83` (Execuções), `proposta-84` (Regras e consumo), `proposta-85` (tabela de skills) e `proposta-86` (botão Novo agente).
- **O que mudou:**
  - Execuções: os 3 cartões (Erros, Aguardando confirmação, Créditos) dividem a largura toda, sem a sobra à direita;
  - Políticas: a sub-aba Consumo virou **Regras e consumo**, com as regras das ações (confirmação obrigatória e domínios de e-mail) em cima e o limite de créditos embaixo; a sub-aba Ferramentas ficou só com a lista de ferramentas liberadas;
  - botões de criar no padrão "+ Novo xxx": "Criar Novo Agente" virou "Novo agente", e o título do modal e do cadastro do agente novo também. Nova skill, Novo manual e Novo plugin já seguiam o padrão. O botão que confirma dentro do formulário continua com o verbo ("Criar agente", "Criar skill");
  - a coluna "Usos em 30 dias" saiu da tabela de Skills e da de Manuais de revisão, as 2 tabelas que a tinham.
- **Fica como está:** as colunas Conversas e Créditos da tabela de agentes (visão completa); elas não dizem 30 dias. (Mudou na subseção seguinte: Conversas virou Execuções.)
- **CSS próprio:** nenhum.

#### Desempenho do agente só com o que existe em Execuções (2026-12-02)

- **Pedido (literal):** "outreo ponto: ao acessar os agentes, tem uma aba de desempenho. ela ta errada hoje. ela mostra dados que nao existem na aba de execuçoes da central de agentes. só poderia ser mostrado ali o que ja existe como dado na central de execuçoes, mas com um filtro especifico por agente, mostrando só o que compete àquele agente. ajuste isso melhorando a aba de exeucçoes e adequando a de desempenho dentro do agente"
- **Prints:** `evidencias/proposta-87` (Execuções com o cartão Execuções e o gráfico de ferramentas), `proposta-88` (Desempenho do agente, escuro), `proposta-89` (gráficos e últimas execuções do agente) e `proposta-90` (Desempenho no tema claro).
- **Fronteira:** muda a aba Desempenho do cadastro do agente, os cartões e gráficos de Execuções e as colunas de uso da tabela de agentes; não muda a tabela de Execuções, o resumo da execução nem as outras abas.
- **O que mudou:**

| Onde | Antes | Agora |
|---|---|---|
| Desempenho do agente | "Desempenho nos últimos 30 dias": conversas, pessoas, créditos, respostas bem avaliadas, confirmações pedidas e canceladas pelo usuário, tirados de um campo de uso que Execuções não tem; divisão por modelo inventada (o padrão com peso 6) e ferramentas com percentuais fixos (72, 41, 23, 12, 6) | "Desempenho": o mesmo painel de Execuções com as execuções deste agente. Cartões Execuções, Erros, Aguardando confirmação e Créditos; gráficos Execuções por dia, Por modelo e Ferramentas mais usadas; filtro de período igual ao de Execuções; as 5 últimas execuções |
| Caminho para Execuções | Botão "Ver nas Execuções" | "Ver execuções", "Ver as N execuções", cartão de Erros ou Aguardando e cada linha das últimas execuções abrem Execuções com a coluna Agente filtrada; o cartão filtra também o Estado e a linha abre o resumo daquela execução |
| Execuções | Cartões Erros, Aguardando confirmação e Créditos; gráficos por dia, por agente e por modelo numa linha | Cartão novo **Execuções** (total no período) antes dos outros 3; gráfico novo **Ferramentas mais usadas** (quantas vezes cada ferramenta aparece nas ações); os 4 gráficos em 2 por linha |
| Tabela de agentes | Colunas Conversas e Créditos do campo de uso inventado; ordem "Mais usados" e "Mais créditos" pelo mesmo campo | Coluna **Execuções** e Créditos somados das execuções do agente; as 2 ordens pelos mesmos totais |

- **Decisões de forma:**
  - um componente só para os cartões e os gráficos (`_PainelDeExecucoes.vue`), usado nas 2 telas: o número de um lugar sempre bate com o do outro (58 execuções de Respostas a ofícios no gráfico Por agente e no Desempenho dele);
  - no Desempenho, "Por agente" sai (há 1 agente só) e "Execuções por dia" ocupa a largura toda;
  - o campo de uso inventado saiu do mock: nenhuma tela lê mais conversas, pessoas ou avaliação.
- **CSS próprio:** nenhum.

#### Menos abas no cadastro do agente: Recursos e Atividade (2026-12-02)

- **Pedido (literal):** "tente resumir mais as abas do form de criaçao/ediçao de agentes. ta com MUITAS abas e em telas perquenas isso daria um problemao de ux. traga um plano pra unificar algumas abas que façam sentido, se achar espaço. nao execute. só planeje por enquanto"
- **Plano proposto:** 4 abas (Configuração, Recursos, Testar, Atividade), com a aparência do BENI no avatar do topo e o Acesso num botão Compartilhar.
- **Validação (literal):** "faz sentido juntar atividade e recursos. o resto nao mexeria por enquanto. mas pode aplicar essas junçoes que validei"
- **Prints:** `evidencias/proposta-91` (Recursos com as 3 seções fechadas), `proposta-92` (Atividade com Desempenho aberto), `proposta-93` (atalho do Histórico abre Atividade na seção Histórico) e `proposta-94` (MVP com 4 abas).
- **Fronteira:** juntam-se só Ferramentas, Conhecimento e Skills (Recursos) e Desempenho e Histórico (Atividade). Essencial, Personalização, Acesso e Testar ficam como estavam, e o conteúdo de cada seção é o da aba antiga.
- **O que mudou:**

| Escopo | Antes | Agora |
|---|---|---|
| Completo | Essencial, Personalização, Ferramentas, Conhecimento, Skills, Acesso, Testar, Desempenho, Histórico (9) | Essencial, Personalização, **Recursos**, Acesso, Testar, **Atividade** (6) |
| MVP | Essencial, Personalização, Ferramentas, Conhecimento, Skills, Testar (6) | Essencial, Personalização, Recursos, Testar (4) |
| Agente novo | 7 abas, sem Desempenho e Histórico | 5 abas, sem Atividade |

- **Decisões de forma:**
  - cada seção abre e fecha (`UAccordion`, várias abertas ao mesmo tempo) e mostra no cabeçalho o resumo do que tem dentro: "7 ligadas · 4 pedem confirmação", "2 documentos do agente · 4 do workspace", "2 ligadas", "58 execuções · 365 créditos", "7 versões". O título da aba antiga saiu de dentro da seção, porque o cabeçalho já o mostra;
  - Recursos abre com tudo fechado (ver a correção abaixo); Atividade, com Desempenho aberto;
  - quem chega por um caminho que apontava para uma aba antiga entra na aba nova com a seção certa aberta e à vista: "Configurar ferramentas" do Essencial, o atalho "Skills do agente", o "Usada por" da lista de Skills e os agentes do detalhe do plugin, "Ver a versão N" das Execuções e os atalhos do andaime;
  - Recursos e Atividade usam a gaveta larga, como Ferramentas e Desempenho usavam;
  - de passagem: a ajuda dos cartões de Execuções quebra linha em vez de cortar, porque no Desempenho o cartão "Aguardando confirmação" é estreito.
- **CSS próprio:** nenhum.

#### Correção da redatora: Recursos fechado e Base de conhecimento por último (2026-12-02)

- **Pedido (literal):** "quando o user abrir a aba de recursos deve vir tudo colapsado (ferramentas, conhecimento e skills) e a ordem deve ser: ferramentas skills base de conhecimento (este nome)"
- **Print:** `evidencias/proposta-95` (Recursos com as 3 seções fechadas, na ordem nova).
- **O que mudou:**
  - a aba Recursos abre com as 3 seções fechadas, toda vez que a pessoa entra nela pela aba, mesmo que tenha aberto alguma seção antes;
  - ordem: Ferramentas, Skills, Base de conhecimento;
  - a seção se chama "Base de conhecimento" (EN "Knowledge base", ES "Base de conocimiento"). A aba Conhecimento da Central não mudou de nome, porque o pedido foi sobre a seção do cadastro;
  - quem chega por um atalho que aponta para uma seção ("Configurar ferramentas", "Usada por" de uma skill) entra em Recursos só com aquela seção aberta.

#### Correção da redatora: fora o "Aguardando confirmação" (2026-12-02)

- **Pedido (literal):** "saiba que é impossível termos o dado de conversas aguardando confirmaçao. e isso é até invasivo de se mostrar. corte isso do prototipo INTEIRO. de qualquer aba ou form que tiver isso"
- **Prints:** `evidencias/proposta-96` (Execuções com 3 cartões: Execuções, Erros e Créditos) e `proposta-97` (Desempenho do agente com os mesmos 3 cartões).
- **O que saiu:**
  - o cartão "Aguardando confirmação" de Execuções e do Desempenho do agente; os cartões passam a 3, na largura toda;
  - o estado "Aguardando confirmação" da execução: some da coluna Estado, do filtro da coluna, das cores do gráfico "Por agente" e da legenda;
  - o resultado "Aguardando" da ação e a linha "Aguardando <pessoa> confirmar" no resumo da execução;
  - as 2 execuções de exemplo paradas à espera de confirmação (ofício 3320 e triagem dos chamados de hoje). Nas execuções geradas, a faixa que caía em "aguardando" virou "concluída". Respostas a ofícios passa de 58 para 57 execuções, e Triagem de chamados, de 65 para 64;
  - a função que listava as confirmações pendentes (não aparecia em tela desde a correção de 2026-12-01);
  - "responde pelas pendências dele" no texto de Definir dono: fica "O dono edita o agente e recebe os avisos de erro."
- **O que fica, porque não é esse dado:**
  - "pede confirmação" como regra da ferramenta no cadastro do agente ("4 pedem confirmação"): é configuração, não o estado de uma conversa;
  - o cartão de confirmação no chat da própria pessoa ("Aguardando sua confirmação") e o roteiro da aba Testar: é a pessoa vendo a ação na conversa dela, no momento de confirmar;
  - "Confirmada por <pessoa>" e "Cancelada por <pessoa>" no resumo da execução: registram o que já aconteceu.

#### Correção da redatora: Execuções no padrão do Painel de tarefas (2026-12-02)

- **Pedido (literal):** "olhe a tela do dash de tarefas com /investigar-codigo veja o esqeuamd e filtros no front pro user. faça algo similar pra tela de execuçoes. nao como voce fez que clicando em erros filtra. veja tambem como o dash de tarefas se comporta com clique em cards/areas dos dashes. veja tambem em tela (develop) alem do codigo."
- **Prints:** `evidencias/proposta-98` (Execuções com o filtro Agente, o período e os 4 cartões), `proposta-99` (lista lateral aberta pelo gráfico "Por agente") e `proposta-100` (Desempenho do agente com o mesmo painel).
- **O que o Painel de tarefas faz** (código lido só para referência, e tela conferida em develop, workspace teste-ux, em 2026-12-02):
  - a página usa o painel do SDK (`en-space@develop 980f6be08 src/pages/workspaces/[workspace]/tasks/dashboard.vue`, que monta `EnTasksDashboard` de `en-sdk@develop 696dc27 packages/ui/src/components/tasks/insights/EnTasksDashboard.vue`);
  - topo: título, o intervalo por extenso ("03 de nov a 02 de dez") e o período em segmentos (Últimos 30 dias, Últimos 90 dias, Personalizado);
  - barra de filtros (`TasksInsightsFilterBar.vue`, no mesmo pacote): o botão "Filtro" abre as dimensões; escolhida uma, os valores com a contagem, em caixas de marcar; cada filtro vira uma etiqueta "Dimensão: valor" com X; "Limpar filtros" tira todos. O filtro vale para todos os painéis;
  - cartões: número com linha do tempo ou barra de progresso, no componente de cartão do SDK;
  - clique: qualquer número, cartão ou item de gráfico abre uma lista lateral com o rótulo clicado no título, "N tarefas" embaixo e a tabela dos registros (`EnTasksDashboard.vue:17-23` e `:220-229`). Clicar numa linha abre a tarefa. Nada filtra a página.
- **O que mudou em Execuções:**
  - a barra do topo passa a ser a do Painel de tarefas: "Filtro" (Agente, Origem, Modelo, Estado) com etiquetas à esquerda; à direita, o intervalo por extenso, o período do SDK (`EnDashboardPeriodPicker`, 90 dias por padrão) e Exportar;
  - os filtros e o período valem para os cartões, os gráficos e a tabela "Todas as execuções". A busca e o filtro de coluna continuam só na tabela;
  - 4 cartões do SDK (`EnStatCard`): Execuções e Créditos com linha do tempo, Erros com barra do total, e Duração média (novo);
  - clicar num cartão ou num item dos gráficos "Por agente", "Por modelo" e "Ferramentas mais usadas" abre a lista lateral daquele número, com a tabela das execuções; clicar numa linha abre o resumo da execução. Antes, Erros filtrava a coluna Estado da tabela: isso saiu;
  - "Ver execuções" no cadastro do agente chega com a etiqueta "Agente: <nome>" já posta.
- **O que mudou no Desempenho do agente:** o mesmo painel, com "Filtro" sem a dimensão Agente e o mesmo período. A lista lateral não tem a coluna Agente; a linha leva ao resumo, em Execuções.
- **De passagem no develop:** no Painel de tarefas, clicar no centro do gráfico de rosca não abre nada; só a legenda abre a lista. Não foi copiado para cá.

#### Correção da redatora: Atividade e Histórico em abas separadas (2026-12-02)

- **Pedido (literal):** "desempenho e historico nao devem ser 2 cards diferentes dentero de atividade. tudo linear na pagina ou separar em 2 abas atividade e historico"
- **Escolha:** 2 abas. O painel de desempenho é longo (filtro, 4 cartões, 4 gráficos e as últimas execuções); com o Histórico embaixo, as versões ficariam no fim da rolagem. E o Histórico serve a outra tarefa: ver e restaurar a configuração.
- **Prints:** `evidencias/proposta-101` (aba Atividade) e `proposta-102` (aba Histórico).
- **O que mudou:**
  - o cadastro passa de 6 para 7 abas: Essencial, Personalização, Recursos, Acesso, Testar, Atividade e Histórico (no MVP continuam 4, porque Acesso, Atividade e Histórico saem);
  - Atividade mostra o painel direto, sem seção recolhível e sem o título "Desempenho", que repetia o nome da aba: o topo é a ajuda e "Ver execuções", como o Histórico, que abre com a ajuda dele;
  - "Ver a versão N" (resumo da execução) e o atalho do Histórico abrem a aba Histórico;
  - agente novo continua sem as 2 abas, porque ainda não tem execução nem versão.
- **Fica:** Recursos continua com as 3 seções recolhíveis (Ferramentas, Skills, Base de conhecimento).

#### Correção da redatora: a tabela de Execuções na aba Atividade (2026-12-02)

- **Pedido (literal):** "o lugar em "atividade" que é a tabela de ultimas execuçoes deveria justamente ser a tabela de todas as execuçoes, só filtrada por aquele agente. mas nao modifique as colunas da tabela e tal. assim, reaproveitamos componentes"
- **Print:** `evidencias/proposta-103` (aba Atividade com a tabela "Todas as execuções").
- **O que mudou:**
  - a tabela de Execuções virou componente (`_TabelaDeExecucoes.vue`): título, busca, filtros de coluna, as 9 colunas com as mesmas larguras, menu de ações e paginação. Execuções e a aba Atividade usam o mesmo;
  - na aba Atividade, a lista das 5 últimas execuções saiu; no lugar, essa tabela com as execuções do agente, já passadas pelo período e pelo "Filtro" do painel (57 em 90 dias, em 3 páginas de 25);
  - a coluna Agente continua, porque o pedido foi não mexer nas colunas. As 9 colunas somam 1354 px e a gaveta tem cerca de 980 px: a tabela rola na horizontal, como em tela estreita;
  - clicar numa linha leva a Execuções com o resumo aberto, como a lista fazia; "Ver a versão N" do menu abre o Histórico do agente.
- **De passagem:** "Ver a versão N" passou a ser uma função só (`abrirVersaoDaExecucao`), usada pela tabela e pelo rodapé do resumo.

## Rodada 6 · 2026-12-01

- **Pedido (literal):** "Sim, rodada 6", em resposta a "Começo a rodada 6, com versões do agente e Execuções?". Antes, sobre a proposta da pesquisa: "fora isso, valido".
- **Escolhas da redatora (2026-12-01),** perguntadas porque a proposta voltava ao que a rodada 2 tirou:
  - versões: "Histórico sem rascunho". Salvar continua gravando direto; cada salvamento entra num histórico com autor, data e o que mudou, e dá para restaurar;
  - execuções: "Resumo das ações". As ferramentas que o agente usou, em ordem, com o resultado de cada uma, o tempo e os créditos, sem entrada e saída técnicas.
- **Fronteira:** muda a aba Atividade (agora Execuções), ganha a aba Histórico no cadastro do agente e a linha de versão no topo do cadastro; não muda o Salvar, as outras abas, a Central nem a casca.
- **Prints:** `evidencias/proposta-14` (lista de execuções), `proposta-15` (resumo de uma execução do chat), `proposta-16` (Histórico do agente) e `proposta-17` (execução vinda do Spaceflow).

### O que mudou

| Onde | Antes | Agora |
|---|---|---|
| Aba do topo | **Atividade**: 1 linha por ação que grava, envia ou cobra | **Execuções**: 1 linha por pedido ao agente, com a coluna Ações primeiro, Início, Agente com a versão (v7), Origem (Chat, Spaceflow ou Teste, com quem pediu ou o fluxo), Item, Resumo ("4 ações, 2 confirmadas"), Estado, Duração e Créditos. Filtros por agente, origem e estado. |
| Clicar na execução | Não abria nada | Painel à direita com origem, quem pediu ou o fluxo, item, modelo, início, duração, créditos, o pedido e o **Resumo das ações** em linha do tempo: cada ferramenta com o que fez, o resultado (Feita, Confirmada, Cancelada, Aguardando, Erro, Simulada), quem confirmou, o tempo e os créditos. Erro aparece em texto simples. Botões "Abrir item" e "Ver a versão N". |
| Cadastro do agente | Sem histórico | Aba **Histórico**, depois de Desempenho: cada versão com autor, data, os campos que mudaram em etiquetas, "Ver alterações" (antes e depois de cada campo; lista com o que entrou e saiu) e "Restaurar esta versão". |
| Topo do cadastro | Nome e status | Mais "Versão 7, salva por Renata Lopes em 16 de nov. de 2026". |
| Salvar | "Agente salvo." | "Agente salvo como versão 8." Sem mudança, "Nada mudou desde a última versão.", e nenhuma versão nova. |
| Desempenho | "Ver na Atividade" | "Ver nas Execuções", que abre a lista já filtrada pelo agente. |
| Card do agente na Central | Base com o dono e "412 conversas em 30 dias" | Base só com o dono. Pedido: "nos cards dos agentesna tela inicial do menu pode tirar a informaçao de x conversas em 30 dias. tire isso da base do card." O uso continua na ordem "Mais usados" e no Desempenho. |

### Decisões de forma

- **Restaurar não apaga nada.** A configuração da versão antiga é gravada como versão nova ("Restaurou a versão 4."), e o chat passa a usá-la na hora. Com alteração não salva no cadastro, o aviso diz que ela se perde.
- **A versão liga as 2 telas.** A execução mostra com que versão o agente rodou; "Ver a versão N" abre o Histórico com essa versão expandida. É o que responde "o agente mudou ou o pedido foi diferente?".
- **Spaceflow como origem é o que existe hoje.** O nó "Agente de IA" do Spaceflow já roda um agente do workspace pelo slug e guarda os passos (código lido em 2026-12-01). As execuções do Spaceflow no exemplo só usam ferramentas que executam direto; a confirmação sem pessoa no chat continua pergunta em aberto (rodada 9, gatilhos).
- **Leitura entra no resumo.** A Atividade só listava o que grava, envia ou cobra; o resumo mostra tudo o que o agente usou, porque explica o caminho até a ação.
- **Larguras fixas na tabela.** A `EnTable` divide as colunas por igual; sem `columnSizing`, a coluna Ações ficava tão larga quanto Agente.

### CSS próprio

Nenhum. Linha do tempo no `UTimeline`, painel no `USlideover`, tabela na `EnTable` do SDK com `columnSizing`.

### Descartado

- Rascunho, publicar e "Comparar versões" (continua valendo a rodada 2).
- Entrada e saída técnicas de cada ferramenta e o "Ver rastro" (rodada 2 e escolha de 2026-12-01).

### Maquete

- O histórico de exemplo existe para "Respostas a ofícios" (7 versões) e "Triagem de chamados" (3); os outros agentes começam na versão 1.
- As 12 execuções são fixas; o total "1.482 execuções" é texto. "Abrir item" e "Exportar CSV" só mostram um aviso.

### Correções da redatora na mesma rodada (2026-12-01)

3 mensagens com prints. Trechos literais:
- Conhecimento: "o botao de açoes ta numa coluna na direita e nao na esquerda. tabela tambem num formato diferente do nosso"; "quantos agentes usam nao interessa informar ali"; "esses helps deveriam ser helps da coluna SE FOREM UTEIS"; "deereia ser um texto informativo no topo da tela, antes do campo de arquivo/texto".
- Todas as abas: "a tela de agentes nao devria fazer isso tambem? e permitir filtro mesmo assim, exatamente como nos manuais de revisao?"; "vale toda aba ter um "i" com um help ali"; "na aba atividade falta tambem uma caixa de busca à esquerda dos filtros"; "copiar o modelo que existe na tela de itens ou tarefas (tabela de itens ou tarefas). só usar /investigar-codigo".
- Políticas: "da pra aninhar na vertical (modelos do alibaba abaixo do alibaba escondidos por um chvron)"; "o liberar todos pode ser simplesmente um checkbox no header"; "deveria ser "ferramentas liberadas" e por padrao vem todas selecionadas"; "vale agrupar sob chevrons dentro do mesmo tema de tools"; "o aviso dos cargos e permissoes vale estar num blockquote de uma corzinha especifica"; "talvez essa tela tenha que ser dividida em subabas".

**Fronteira:** muda a tabela de documentos, a barra e a base das tabelas, as abas do topo, a lista de agentes e a aba Políticas. Não muda o cadastro do agente (além da tabela de documentos), o chat nem a casca.

**Prints:** `evidencias/proposta-18` (agentes do workspace e do sistema), `proposta-19` (Execuções com a busca e a base da tabela), `proposta-20` (Conhecimento na tabela do ENSPACE, com 2 selecionados), `proposta-21` (ajuda "i" da aba), `proposta-22` (Políticas, modelos em árvore) e `proposta-23` (Políticas, ferramentas liberadas com busca).

| Onde | Antes | Agora |
|---|---|---|
| Tabela de documentos | tabela HTML própria, ⋮ na última coluna | EnTable do SDK com caixa de seleção, Ações primeiro (⋮ vertical) e a base da tabela de itens |
| Barra do Conhecimento | "4 documentos · 697 KB" e "4 agentes usam este conhecimento" | busca e período; ao marcar linhas, "2 Selecionados" com Remover selecionados, como na tabela de itens |
| Notas abaixo da tabela | 3 linhas (para todos os agentes, leitura, fixado) | o "para todos os agentes" virou aviso azul no topo, antes do envio; "Fixado" virou a dica do botão Fixar; a nota da leitura saiu |
| Base das tabelas | só o rodapé da EnTable, sem contador | cópia do paginador da tabela de itens: "Mostrando 1 a 12 de 12 resultados", itens por página e páginas (Conhecimento, documentos do agente, Execuções) |
| Barra das Execuções | filtros e "1.482 execuções nos últimos 30 dias" | busca à esquerda, período e os filtros; o total sai (a base conta) |
| Nota das Execuções | texto abaixo da tabela | virou a ajuda da aba |
| Abas do topo | sem explicação | "i" em cada aba, com popover ao passar o mouse; as notas soltas de Manuais e o subtítulo de Políticas viraram essa ajuda |
| Agentes | 1 grade com os 2 tipos misturados | "Do workspace (5)" e "Do sistema (3)", como nos Manuais; busca, origem e ordem continuam |
| Quem gerencia (Políticas) | faixa com chips de borda, que pareciam clicáveis | banner azul com quem tem a permissão em texto e o botão Abrir Cargos e permissões |
| Políticas | 4 faixas empilhadas com divisórias | 3 sub-abas: Modelos, Ferramentas e Consumo, com o número de liberados na sub-aba |
| Modelos liberados | 1 linha por provedor, modelos lado a lado; botão Liberar todos | árvore: provedor fechado num chevron, modelos um abaixo do outro, contexto e custo à direita; caixa do cabeçalho marca todos |
| Ferramentas | "Ferramentas bloqueadas" num dropdown de 51 | "Ferramentas liberadas", todas marcadas por padrão, em árvore por tema (Itens, Tarefas, Utilitários, Jurídico, Estrutura, Pessoas, Workspaces), com o efeito de cada uma e busca |
| Regras das ações | dentro da faixa Ações | abaixo da árvore, na sub-aba Ferramentas |

**Como a base da tabela foi copiada:** lida no código do front pela skill investigar-codigo em 2026-12-01: o paginador da tabela de itens e de tarefas, a barra de ferramentas com busca e período, e o bloco de selecionados com a ação em lote. As 3 cópias moram em `_BaseDaTabela.vue`, `_PeriodoDaLista.vue` e `_SelecionadosDaLista.vue`, cada uma com o comentário "nada aqui é proposta". O filtro de período do produto abre um calendário ao lado dos períodos prontos; a cópia traz só os períodos prontos.

**Ajuda de coluna:** a EnTable não tem espaço no cabeçalho para um ícone de ajuda (o cabeçalho é só o rótulo). A única ajuda útil, o que é "Fixado", foi para a dica do botão de cada linha.

**O que veio do protótipo de permissões, e o que não veio:** veio o cabeçalho de grupo com caixa e contador "2/3", a caixa no cabeçalho que marca tudo e as sub-abas. Não veio a matriz de várias ações por linha (Ver, Criar, Editar...), porque aqui cada modelo e cada ferramenta só tem liberado ou não.

**Forma:** a árvore é um componente só, `_ArvoreDeSelecao.vue`, usado por Modelos e Ferramentas. A UTable aninhada do Nuxt UI foi descartada: a seleção em grupo com estado parcial pede a caixa no cabeçalho do grupo, que a árvore própria resolve com UCheckbox e UButton.

**Captura:** os prints 22 e 23 mostram 1 grupo aberto (e, no 23, a busca), porque com mais grupos abertos a página rola e a barra de rolagem dá falso alarme no detector de seta.

### Segunda leva de correções do cadastro (2026-12-01)

Trechos literais:
- Modelo padrão: "como o usuario define qual modelo vai ser o padrao pros agentes dele?"
- Ferramentas: "na hora de criar os agentes nao tem nenuhma tool liberada ainda. com a mudança de na config ter tools liberadas, nao deveria já seguir o padrão do workspace? e avisar que pode personaizar mas ta seguindo o padrao?"
- Personalização: "pode tirar ícone da personalizaçao. agora é avatarzinho com a cor, pode botar chapeuzinho... veja toda a personalizaçao possivel com /investigar-codigo pra colocar la"; "eu diria que uma coluna unica faz mais sentido aí. vale olhar pra TODAS as abas e ver onde tem ganho em ter 2 colunas e onde só fica confuso. na aba de acesso tambem nao precisa de 2 colunas."
- Essencial: "as frases (até 4) que dá pra botar devem ser um repetidor assim como o campo de regras para o agente."
- Testar: "casos de teste nao devem poder usar conversas salvas. é só na hora o teste, bem local mesmo. cuidado com promessas muito audaciosas. e a comparaçao entre agentes deve permitir a comparaçao entre 2 só por vez. nao 3."

**Resposta à pergunta do modelo padrão:** hoje não existe padrão do workspace. Cada agente tem o próprio campo de modelo, e os agentes do sistema usam o padrão fixo do servidor. A proposta põe o "Modelo padrão do workspace" em Políticas > Modelos.

**Fronteira:** muda Políticas > Modelos e o cadastro do agente (Essencial, Personalização, Ferramentas, Acesso e Testar). As Execuções perdem a origem "Teste". Não muda a Central (além do BENI com acessório nos cards), o chat nem a casca.

**Prints:**
- `evidencias/proposta-24`: Personalização com o mascote;
- `proposta-25`: Essencial em 1 coluna, com as sugestões em repetidor e as ferramentas seguindo o padrão;
- `proposta-26`: agente novo com o aviso das ferramentas do workspace;
- `proposta-27`: Testar com 2 modelos e sem casos salvos;
- `proposta-28`: modelo padrão do workspace.

| Onde | Antes | Agora |
|---|---|---|
| Políticas > Modelos | só a árvore de liberados | campo "Modelo padrão do workspace" acima da árvore. Na árvore, o padrão leva o selo "Padrão do workspace" e fica com a caixa travada (sempre liberado). Os outros liberados mostram "Tornar padrão" ao passar o mouse |
| Agente novo | modelo fixo no código e nenhuma ferramenta | começa com o modelo padrão e com todas as ferramentas liberadas nas Políticas, cada uma no modo padrão |
| Aba Ferramentas | sem relação com as Políticas | aviso azul "usa as 48 ferramentas liberadas [...] Para personalizar, desligue as que ele não precisa". Depois de mexer, vira "Personalizado: 47 das 48" com "Voltar ao padrão do workspace" |
| Essencial, resumo das ferramentas | só a contagem | a contagem e a linha "Segue o padrão do workspace. Para personalizar, use a aba Ferramentas." |
| Personalização, ícone | 12 ícones e 8 cores soltas | sai. No lugar, o Mascote BENI: prévia ao vivo, 6 temas prontos, cor do corpo, final do gradiente, cor dos olhos e acessório de cabeça (Nenhum e mais 6) |
| Personalização, colunas | 2 colunas (campos e regras) | 1 coluna, na ordem do produto |
| Essencial | 2 colunas (textos à esquerda, modelo, tipo e status à direita) | 1 coluna, na ordem do produto; Tipo e Status lado a lado, por serem 2 seletores curtos |
| Sugestões na conversa nova | campo de tags | repetidor como as Regras, até 4, com contador de 60 caracteres por linha. A linha nova já recebe o foco (vale também para as Regras) |
| Acesso | 2 colunas (quem usa e quem edita) | 1 coluna, com divisória entre as 2 seções |
| Testar, casos de teste | lista salva, "Salvar como caso de teste" e "Rodar todos" com Passou e Falhou | saem. A conversa de teste fica só na tela: o texto da aba diz que ela não é salva e some ao sair da aba ou ao começar outra |
| Testar, "Simular ferramentas que gravam" | resultado sem gravar | sai, por ser promessa de back-end grande (simular cada uma das 51 ferramentas). No lugar, "Pedir confirmação de toda ação que grava": o que grava para no cartão, mesmo o que no chat executa direto. Confirmada, a ação acontece de verdade |
| Testar, comparar | até 3 modelos, com "Adicionar modelo" | 2 modelos, sempre lado a lado |
| Execuções | origem "Teste" e resultado "Simulada" | saem, porque o teste não fica registrado |

**Revisão das 2 colunas, aba por aba:**
- ficam com 2 colunas a comparação do Testar (é o objetivo dela) e os números do Desempenho (cartões e gráficos, que se leem soltos, sem ordem);
- passam a 1 coluna Essencial, Personalização e Acesso: são formulários, e a segunda coluna quebrava a ordem de preenchimento;
- Ferramentas, Conhecimento e Histórico já eram 1 coluna.

**Tema do BENI, lido no código pela skill investigar-codigo (2026-12-01):** o cadastro de agente do develop já guarda o tema do mascote, com 4 campos: cor do corpo, final do gradiente, cor dos olhos e acessório de cabeça. Os rótulos de lá foram mantidos: "Cor do Corpo", "Final do Gradiente do Corpo", "Cor dos Olhos" e "Acessório de Cabeça", com Gorro, Coroa, Capacete, Chapéu de Festa, Gorro de Natal e Chapéu Stan. O pacote do BENI ainda tem humor, forma do corpo e um 7º chapéu (de palha), que o cadastro não usa: ficaram de fora. Os 6 temas prontos imitam o estúdio de exemplo do pacote.

**Mocks:** 3 agentes ganharam acessório (Triagem com capacete, Consulta de processos com gorro, Cobrança com chapéu de festa), para o card mostrar o recurso.

**Captura:** os prints 24 a 28 foram feitos com a barra de rolagem escondida no navegador, por um estilo posto só durante a captura. A barra é o falso alarme conhecido do detector de seta (x=1565); a imagem não foi editada. Os 5 passam no detector.

### Terceira leva: barra do andaime, MVP, gráficos e ajustes (2026-12-01)

Trechos literais:
- Barra: "os estados nao sao esses. estado é: inicial, cheio, vazio, sem permissao... qualquer coisa assim. o resto que voce botou ali é atalho. otimize a proposta da barra de ferramentas do prototipo"
- MVP: "faça um filtro na barra tambem só pro que seria o mvp. o mvp deve ter tudo o que diz respeito a melhorar conhecimento dos agentes, contexto etc e outras funcionalidades bem fáceis (que dao pra fazer sem mexer no back, de acordo com /investigar-codigo )"
- Gaveta: "ta sobrando espaço demais aqui nessa sidebar agora"
- Card: "no card do agente, o noem do criador + avatar devem estar alinhados à direita"
- Políticas: "a contagem de 16 de 19 liberados deve estar na base da tabela"
- Execuções: "voce acha que a tela de execuçoes dos agentes deve ter tambem graficos? outros produtos tem isso? entao ter graficos e logo abaixo a tabela de execuçoes descrita. graficos simples"

**Fronteira:** muda a barra do andaime, os estados da aba aberta (carregando, sem permissão, erro e o vazio em todas as listas), a largura da gaveta do agente, o rodapé do card, a base das árvores de Políticas e o topo de Execuções. Não muda a casca, o chat nem o conteúdo das abas do agente.

**Prints:**
- `evidencias/proposta-29`: agente no MVP, com a gaveta estreita;
- `proposta-30`: Central no MVP;
- `proposta-31`: Execuções com gráficos;
- `proposta-32`: Políticas com a contagem na base;
- `proposta-33` a `proposta-35`: os estados carregando, sem permissão e erro.

| Onde | Antes | Agora |
|---|---|---|
| Barra do andaime | 10 botões soltos de "estado", que misturavam telas e camadas | 3 grupos. **Estado** (Carregando, Cheio, Vazio, Sem permissão, Erro) vale para a aba aberta. **Escopo** (Completo, MVP) tem um "i" com o que entra e o que fica de fora. **Atalhos** é um menu que abre cada camada já no ponto, agrupado por Agentes, Execuções e Chat. O grupo Cartão só aparece com o chat de confirmação aberto |
| Carregando | não existia | esqueleto no formato de cada aba: cards em Agentes e Manuais, linhas em Conhecimento e Execuções, banner e árvore em Políticas. A barra fica no mesmo lugar, para a tela não pular |
| Vazio | só a Central | também Conhecimento, Manuais (o do sistema continua, com o convite para criar o próprio) e Execuções. Políticas não tem vazio: o botão fica desabilitado, com o motivo no tooltip |
| Sem permissão | não existia | a tela diz que a Central depende da permissão Gerenciar agentes, a quem pedir e quem tem hoje |
| Erro | não existia | "Não foi possível carregar esta aba", com "Tentar novamente", que carrega e volta ao cheio |
| Gaveta do agente | 1 largura (`max-w-5xl`), com sobra nas abas de 1 coluna | Essencial, Personalização e Acesso usam `max-w-3xl`; Ferramentas, Conhecimento, Testar, Desempenho e Histórico, a larga; comparar modelos, a maior |
| Card do agente | dono à esquerda | dono e avatar à direita |
| Políticas | "16 de 19 liberados" no texto de ajuda | na base da árvore, no lugar da base das tabelas |
| Execuções | só a tabela | 2 gráficos acima: execuções por dia (barras) e por agente (barra por estado, com legenda). Os 2 seguem a busca, o período e os filtros da barra. A pesquisa de 2026-12-01 achou o mesmo em Stack AI, Dust, Botpress, AWS AgentCore e Zendesk |
| Mocks de Execuções | 12 execuções em 3 dias | mais 132 inventadas, 144 no total em 30 dias, com semente fixa, para o gráfico e a paginação |

**A árvore de Políticas e as outras tabelas:** a árvore não usa o `EnTable`. O `EnTable` não tem grupo que abre e fecha com caixa de marcar no cabeçalho. A árvore copia o cabeçalho e, agora, a base das tabelas.

**O recorte do MVP, lido no código pela skill investigar-codigo** (develop do back e do front, 2026-11-30):

| Recurso | No MVP? | Por quê |
|---|---|---|
| Conhecimento do agente e do workspace | sim | o back já tem bases, documentos, envio e busca; o front ainda não usa |
| Arquivo fixo no agente | sim | é conhecimento (pedido da redatora), mesmo pedindo back |
| Manuais de revisão (categoria, busca, limites) | sim | o back já guarda a categoria e os limites maiores |
| Instruções, papel, abordagem, regras e mascote | sim | o cadastro já tem |
| Ferramentas por tema, com lê/grava | sim | o back já manda o tema e o efeito |
| Criar descrevendo | sim | o front pode usar a inferência estruturada que já existe |
| Modelos prontos, duplicar, ativar e desativar | sim | só front |
| Testar com escolha de modelo e comparar 2 | sim | o teste já aceita o modelo; comparar são 2 chamadas |
| Sugestões na conversa nova | não | o agente não tem o campo |
| Modelos permitidos por agente | não | não existe; o chat aceita qualquer modelo |
| Acesso (quem usa, quem edita) | não | o agente só tem grupo e dono |
| Confirmação antes de gravar | não | não existe para agente; o modo Planejamento do BENI é por turno |
| Histórico de versões | não | não existe versão de agente |
| Desempenho | não | o uso por agente só se lê no admin |
| Execuções | não | o chat grava só o texto; só o Spaceflow guarda as ferramentas |
| Políticas e modelo padrão do workspace | não | não há configuração de IA por workspace |

No MVP, o teste do agente mostra a minuta montada com o conhecimento, no lugar do cartão de confirmação. O teste com vários turnos pede back (o endpoint recebe 1 mensagem); o protótipo não trava isso.

**Achado de passagem, lido no código e não testado na tela:** o agente guarda as bases de conhecimento ligadas, mas o chat não repassa essa lista à busca automática de conhecimento. Hoje o conhecimento chega pela ferramenta de busca, que procura em todas as bases do workspace. Se a tela confirmar, o MVP do conhecimento pede essa correção no back.

**Captura:** os prints 29 a 35 têm a barra de rolagem escondida por um estilo posto só durante a captura (falso alarme do detector em x=1565). Os 7 passam no detector. O "i" do Escopo abre ao passar o mouse e ficou sem print, porque a captura não pode mostrar o ponteiro.

## Rodada 5 · 2026-12-01

- **Pedido (literal):**
  - "os textos neste print estao errados. voce traduziu membro full. é full mesmo, sem traduçao. e no enspace nao tem admin, e sim owner."
  - "mas analise o prototipo do sistema de permissoes. veja se nao deveria estar NAS PERMISSOES essa config, e nao nesta tela."
  - "essa tela de politicas ta feia. parecendo meio amadora. muito blocada, sem usar bem o espaço horizontal da tela, dentre outros fatores. precisa dar mais sensaçao de fluidez aí"
  - "na tela de CONHECIMENTO, o tamanho dos arquivos estar em token nao tem a minima logica. tem que ser em mb, gb, bt... e o botao \"substituir por versao nova\" pode ser simplesmente substituir ou editar quando for texto e nao arquivo"
- **Fronteira:** muda a aba Políticas inteira, o menu de cada documento do Conhecimento e os textos que falavam em administrador e membro completo; não muda o resto da Central nem a casca.
- **Prints:** `evidencias/proposta-12` (Políticas com alteração pendente) e `proposta-13` (menu do documento).

### Quem cria agentes: vai para os cargos

- O develop já tem a permissão de cargo **"Gerenciar agentes"** (`ai::agents`), lida no código em 2026-12-01: as rotas de criar, editar e excluir agente exigem essa permissão. O protótipo de permissões (`permissoes-de-cargos`) já a lista na área IA.
- A escolha "Quem cria agentes" nas Políticas repetia essa regra num segundo lugar, com outra lógica (por tipo de membro). Sai.
- No lugar, a faixa "Quem cria e edita agentes" mostra o Owner e os cargos que têm a permissão, com quantas pessoas, e o botão "Abrir Cargos e permissões".
- Os outros textos seguem a mesma regra: "Quem tem a permissão Gerenciar agentes mantém a lista" e "sempre edita".
- **Pergunta em aberto:** separar "Criar agentes" de "Gerenciar todos os agentes" (hoje é 1 permissão só).

### Textos de licença

- "Full" e "Owner" ficam sem tradução nos 3 idiomas, como no ENSPACE. "Administrador" sai: o ENSPACE não tem esse papel.

### Tamanho do documento

- O Tamanho em KB e MB entrou no commit 4d0a0fb e já está publicado. O print do pedido era da versão anterior.

### Menu do documento

| Tipo | Antes | Agora |
|---|---|---|
| Arquivo | "Substituir por versão nova", que só trocava a versão | "Substituir": abre a janela de arquivo; o escolhido vira a versão nova |
| Texto | O mesmo "Substituir por versão nova" | "Editar": abre o formulário de "Escrever texto" já preenchido; salvar gera a versão nova |

### Políticas: o novo desenho

| Antes | Agora |
|---|---|
| Coluna estreita (`max-w-4xl`), um bloco embaixo do outro | Cada assunto numa faixa: título e explicação à esquerda, controles à direita, na largura da tela |
| Modelos em 8 caixas soltas, uma por provedor | Uma lista, 1 linha por provedor: a caixa do provedor marca todos (com traço quando parcial), os modelos ao lado; contagem "16 de 19 liberados" e "Liberar todos" |
| Campos empilhados com ajuda embaixo | Cada campo em linha: nome e ajuda à esquerda, o controle à direita (`UFormField` horizontal) |
| "Salvar políticas" fixo no fim da página | No topo, só quando algo mudou: "Alterações não salvas", "Descartar" e "Salvar alterações", como em Cargos; sem mudança, "Tudo salvo" |
| Sem movimento | Faixas entram em cascata; o aviso de pendência entra com transição e pulsa |

- **CSS próprio:** nenhum. Faixas e linhas usam as classes do Tailwind e o `UFormField` horizontal do Nuxt UI, no padrão de configurações dos templates dele.

### Próximas rodadas: proposta da pesquisa

Da pesquisa de 2026-12-01 (`PESQUISA.md`, "Rodada 5"). Nada disso está no protótipo ainda; cada rodada pede o ok da
redatora.

> **Revisto em 2026-12-01, depois da rodada 5.** A redatora validou a proposta com 2 mudanças:
> - a aba Skills vira **Plugins**, um catálogo com 3 tipos (pedido: "essa aba skills nao poderia ser algo como plugins do claude? [...] aí teríamos conectores, skills, plugins... tudo mais centralizado, disponibilizados pelo enspce e podendo criar/instalar tambem de fora"). Base: ChatGPT e Claude empacotam skills e conectores em plugins; o Microsoft Agent 365 junta plugins, skills e servidores MCP em Agents > Tools;
> - a rodada 6 respeita a decisão da rodada 2: histórico sem rascunho e Execuções com o resumo das ações, sem rastro técnico (resposta da redatora em 2026-12-01).
>
> A ordem nova: **6** histórico e Execuções; **7** aba Plugins (skills e plugins do ENSPACE e do workspace, criar skill) e a Central com números e fila; **8** conectores e instalação de fora, com aprovação; **9** gatilhos, ciclo de vida, casos de teste e feedback. "Skills" fica em inglês, ao lado de "Plugins".

- **Rodada 6, a base (o que todo produto tem):**
  - versões do agente: o editor grava num rascunho; "Publicar" com nota; histórico com autor e data; "Restaurar"; o card mostra "Rascunho pendente";
  - a aba Atividade passa a listar execuções: origem (chat, Spaceflow, agenda), agente, versão, estado, duração e créditos; abrir mostra cada chamada de ferramenta, com entrada, saída e tempo.
- **Rodada 7, a suíte:**
  - aba **Skills** no topo, para instruções reutilizáveis ("como fazer" um processo da casa); os Manuais de revisão viram um tipo de skill; colunas Ações, Nome, Quando usar, Dono, Status, **Usada por N agentes**, Usos em 30 dias; criar conversando com o BENI ou a partir de uma conversa que deu certo; aba Skills no editor do agente;
  - central em 3 camadas: números que filtram a lista (ativos, erros em 7 dias, confirmações pendentes, sem dono, créditos do mês), fila de pendências, alternador Cards e Tabela com filtros em chips e ações em lote.
- **Rodada 8, a autonomia:**
  - aba Gatilhos no editor: agenda, evento do item (criado, campo alterado, mudou de etapa) e nó do Spaceflow;
  - ciclo de vida e dono: desativar com motivo, arquivar, transferir dono, filtro "Sem dono";
  - casos de teste salvos, com "Rodar todos" e modo "Simular", que não grava;
  - feedback (polegar com motivo) e tempo economizado no Desempenho.
- **Depois:** alertas por limite, coluna de conformidade com a política, exportar e importar agente, sugestões de melhoria a partir das conversas.

**A vantagem do ENSPACE:** um agente disparado pela mudança de etapa, que segue um manual da casa como skill e deixa a
execução registrada no item. Nenhum produto lido oferece isso pronto.

**Perguntas para a redatora:** "Skills" ou "Habilidades" no rótulo; separar "Criar agentes" de "Gerenciar todos os
agentes"; agente disparado sem pessoa no chat, a ferramenta com confirmação vira tarefa de aprovação ou fica bloqueada.

## Rodada 4 · 2026-12-01

- **Pedido (literal):**
  - "nessa tela os dois botoes de texto ou arquivo devem estar dentro da propria area de arrastar arquivo, como é em outros sistemas. isso tambem vale pro mesmo campo no form de criaçao/ediçao do agente"
  - "esse topo da tela de agenets de ia ta um pouco diferente do padrao do enspace. olhe as telas de relatorios, dashboard de tarefas, logs, credenciais e webhooks. [...] o posicionamento e estilo dos filtros... tudo deve ser mais similar ao modelo geral que ta sendo usado, mantendo o design system e usando /nuxt-ui sempre."
  - "o botao de atualizar dentro da tela de agentes pode ser deletado. ja tem botao de atualizar no header do enspace."
  - "o tamanho dos arquivos continua em token dentro do form de criaçao ou ediçao de agentes. ta errado isso. tem que ser tamanho normal de arquivo"
- **Fronteira:** muda o topo das abas Agentes, Conhecimento, Manuais de revisão, Atividade e Políticas e a área de enviar documento; não muda o conteúdo das listas, o cadastro do agente nem a casca.
- **Prints:** `evidencias/proposta-08` a `proposta-11`; develop em `develop-13` e `develop-14` (BRIEFING, "Rodada 4").

### O que mudou

| Onde | Antes | Agora |
|---|---|---|
| Agentes | Título grande, descrição, "Atualizar", busca larga, origem em botões cheios e ordem em caixa | A faixa das listas: busca pequena, Origem e Ordenar discretos, "Criar Novo Agente" pequeno à direita. Sem título e sem "Atualizar". |
| Conhecimento do workspace | Título, descrição, botões acima da área | A faixa com busca e, à direita, documentos, tamanho somado e quantos agentes usam. A descrição vai para as notas embaixo. |
| Manuais de revisão | Título, descrição, "Novo manual" grande | A faixa com busca, Categoria e "Novo manual" pequeno; a descrição vai para a nota embaixo. |
| Atividade | Título, descrição, "Exportar" com texto, filtros em caixas | A faixa com Agente e Resultado discretos; à direita, o total e exportar só com ícone, como nos Logs. A descrição vai para a nota embaixo. |
| Políticas | Título grande | Título pequeno com descrição, como em Webhooks: é formulário, não lista. |
| Enviar documento (workspace e agente) | "Escrever texto" e "Enviar arquivo" acima da área | Os 2 botões dentro da área de soltar. |
| Coluna Tamanho e total (workspace e agente) | Em tokens ("12 mil tokens") | Em KB e MB, como o arquivo aparece no computador ("412 KB", "1,3 MB"). |

### Decisões de forma

- **A faixa vira componente** (`_BarraDaLista.vue`), copiada do develop e medida nele: quem mudar o padrão muda num lugar só.
- **A área de soltar é o `UFileUpload` do Nuxt UI**, variante área, com os botões no slot `actions` e `interactive` desligado: clicar na área não abre a janela de arquivo, e cada botão faz só o que diz.
- **Tamanho em KB e MB; capacidade em tokens.** O tamanho é do arquivo, e a pessoa o reconhece. A capacidade do conhecimento continua em tokens, porque descreve o contexto do modelo, que se mede assim.
- **Filtro em `USelect` ghost**, que fica com a cara do filtro "Todo o período" e mostra a escolha atual no próprio botão.

### CSS próprio

Nenhum. A faixa usa as classes que o develop usa; a área é o `UFileUpload`.

### Achados de passagem no develop (sem correção aqui)

- O topo da Central de Agentes IA é o único das telas olhadas com título grande e "Atualizar" dentro da página; o cabeçalho do ENSPACE já tem "Atualizar".

## Rodada 3 · 2026-12-01

- **Pedido (literal):** "Sim, tirar", em resposta a "Tiro do protótipo a biblioteca de Modelos de resposta?". Antes, na rodada 2: "a demanda seria resolvida se ativassemos a base de conhecimento pros agentes usarem".
- **Fronteira:** saem a biblioteca de Modelos de resposta e a aba do agente; muda a origem da minuta no chat; o resto fica como na rodada 2.
- **Print:** `evidencias/proposta-07-minuta-do-conhecimento.jpg`.

### O que mudou

| Antes | Agora |
|---|---|
| Aba **Modelos de resposta** no topo, com a biblioteca do workspace | Sai. As respostas aprovadas são um documento do **Conhecimento**, fixado. |
| Aba **Modelos de resposta** no cadastro do agente | Sai. O agente lê o documento pela aba **Conhecimento**. |
| Minuta com o selo "Modelo de resposta S1: ..." | Minuta com o selo "Resposta tirada de Respostas prontas a ofícios v7.pdf". Os campos preenchidos continuam destacados e editáveis, e o campo sem valor ainda trava o "Copiar minuta". |
| Agente "Respostas a ofícios" com 6 modelos vinculados | Instruções e regra apontam para o documento de respostas prontas, já fixado no conhecimento do agente. |

### Decisões de forma

- **A minuta continua no chat.** O que resolve a demanda é o agente montar o texto aprovado sem reescrever; o documento fixado é lido inteiro, então o agente tem o texto completo de cada resposta.
- **O destaque dos campos vem do que o agente preencheu**, não de campos cadastrados numa biblioteca. Sem a biblioteca, a minuta não mostra mais o tipo do campo, só de onde veio o valor (ofício, analista, sistema).

### Descartado

- Biblioteca de Modelos de resposta, com código, "quando usar", campos tipados e vínculo por agente (pedido da redatora).

### Maquete

- A resposta S1 está escrita no roteiro do chat (`conversa.ts`); no produto, vem do documento fixado.

## Rodada 2 · 2026-11-16

- **Pedido (literal, trechos):**
  - "O agente gerado nasce inativo > nao precisamos disso. a pessoa pode definir o status na hora de criar"
  - "Central vazia que mostra os modelos prontos > [...] colocar nos requisitos exatamente o mapa de preenchimento do form de cada modelo [...] No máximo 10. E conte nisso os agentes q seriam muito úteis pro próprio enspace."
  - "Selo "Alterações não publicadas" > isso nao faz sentido pq nao trabalhamos com rascunho ali"
  - Modelos de resposta: "nao foque nisso pra demanda. [...] a demanda seria resolvida se ativassemos a base de conhecimento pros agentes usarem, talvez. [...] me proponha no chat."
  - "Playbooks sem mudança > pode sugerir alterações ali também pra melhorar"
  - "base de conhecimento + arquivos. pode ser algo similar. pode ter uma geral pra todos os agentes e uma por agente"
  - "“Ver rastro” [...] pode deletar isso. nao faremos."
  - "“Salvar rascunho” nao teremos."
  - Depois: "poed tirar a aba de versoes e o sistema de versionamento dos agentes. bote um salvamento normal mesmo, como ja é hoje."
- **Fronteira:** muda o conhecimento (aba nova no topo e aba do agente), a aba Playbooks (agora Manuais de revisão), os modelos prontos, o Salvar e o Testar; não muda a casca, a biblioteca de Modelos de resposta nem as abas Acesso, Desempenho, Atividade e Políticas.
- **Prints:** `evidencias/proposta-02` a `proposta-06`.

### O que mudou

| Pedido | Como ficou |
|---|---|
| Status na criação | Agente gerado, duplicado ou de modelo nasce Ativo; a pessoa muda o Status no cadastro antes de criar. |
| Sem rascunho e sem versão | Saem "Salvar rascunho", "Publicar versão N", o selo "Alterações não publicadas" e a aba Versões. **Salvar** grava direto, como hoje; o chat usa o que foi salvo. |
| Rastro | Sai "Ver rastro" do Testar. |
| Conhecimento | Aba **Conhecimento** no topo, para o workspace, e aba **Conhecimento** no agente, com a lista do workspace (liga e desliga) e a deste agente. Barra de capacidade: até ela, tudo é lido inteiro; acima, o agente lê inteiros só os **fixados** e busca nos outros os trechos de cada pergunta. Arquivo ou texto escrito na hora. Substitui "Arquivos de referência" e o seletor de bases da rodada 1. |
| Manuais de revisão | Nome único, busca, filtro por categoria, severidade e uso no cartão, Ativar e Desativar, "Duplicar para editar" no do sistema. Formulário com categoria, instruções em área de texto, formato e tom explicados, regras com severidade, ordem e duplicar, item obrigatório, limites da API e prévia do resultado ao lado. |
| Modelos prontos | 10 modelos (Jurídico, Contratos, Atendimento, Financeiro, Suprimentos, Marketing e 2 do ENSPACE), que preenchem todo o cadastro. Mapa para os devs em `MODELOS-PRONTOS.md`, gerado de `modelos-prontos.json`. |

### Decisões de forma

- **Capacidade medida no menor modelo permitido, metade do contexto.** A outra metade fica para a conversa. Passar da capacidade não é erro: o modo muda e a tela diz. Erro só quando os fixados não cabem.
- **Uma lista de documentos para workspace e agente** (`_TabelaDeDocumentos.vue`), com a coluna Leitura ("Fixado" ou "Automática").
- **Formato e tom do manual em `USelect` com a explicação na opção**, não em cartões (memória da redatora).
- **Prévia do manual fixa ao lado do formulário** em tela larga, embaixo no celular.
- **Modelos prontos num JSON**: o protótipo e o mapa leem o mesmo arquivo, e as Políticas cortam modelo desligado e ferramenta bloqueada na hora de aplicar.

### Descartado

- Rascunho, publicação, versões e "Comparar versões" (pedido da redatora).
- "Ver rastro" (pedido da redatora).
- Agente novo forçado a Inativo (pedido da redatora).
- Os 3 modelos da rodada 1 que não entram nos 10: Resumo de item, Boas-vindas a clientes e Dúvidas internas (esta última vira o próprio conhecimento do workspace).

### Maquete

- Enviar arquivo ao agente gera o PDF grande de exemplo (640 mil tokens), para mostrar a busca por trechos; no workspace, gera "Código de conduta.pdf".
- A prévia do manual é um exemplo fixo: as regras de posição par "falham" e o último item opcional "falta".
- "Abrir o Conhecimento do workspace" fecha o cadastro sem salvar.

### CSS próprio

Nenhum nesta rodada.

### Achados de passagem no develop (sem correção aqui)

- Os manuais do sistema aparecem repetidos dezenas de vezes no workspace de exploração.
- Os limites da tela dos manuais são menores que os da API, e a categoria do manual nunca aparece.

## Rodada 1 · 2026-11-16

- **Pedido (literal):** as 5 melhorias da demanda (confirmação antes de ferramenta sensível; modelo padrão e modelos permitidos no chat; arquivos de referência; aba Testar igual ao chat, com comparação de modelos; biblioteca de modelos de resposta com campos) e, da redatora: "voce deve fazer uma pesquisa /deep-research vendo como o mercado de SAAS e ERPs, alem de sistemas juridicos e sistemas de gestao de tarefa apresentam CONSTRUTORES DE AGENTES DE IA [...] e aí voce junta no prototipo o que mais faltar, pra deixar completo nosso desnenho de hoje. aí teremos uma central de agentes de ia como um produto completo. nao precisa botar no protitpo uma simulaçao de como é hoje."
- **Fronteira:** muda a Central de Agentes de IA inteira (lista, cadastro, teste, chat) e entram 4 abas no topo; não muda a casca (menu lateral, barra do topo, trilha), a aba Personalização nem a aba Playbooks.
- **Forma:** 1 protótipo, sem tela "como é hoje" (pedido da redatora). A casca copiada do develop continua em volta, pela regra 37.
- **Ver:** https://pernalombr4.github.io/prototipos/central-de-agentes-de-ia/ (os estados ficam na barra do protótipo, embaixo). Print: `evidencias/proposta-01-chat-com-minuta.jpg`.

### O que a proposta muda, por demanda

| Demanda | Onde está | Como |
|---|---|---|
| 1. Confirmação | Editor > Ferramentas; chat | Cada ferramenta ligada tem o modo **Pede confirmação** ou **Executa direto**; o padrão é pedir para tudo que não só lê. No chat, o cartão mostra a ação com os valores, e a pessoa confirma, edita ou cancela. Estados: pendente, executando, confirmado, cancelado, erro e lote |
| 2. Modelos | Editor > Essencial; seletor do chat e do Testar | **Modelo padrão** com o nome do modelo, agrupado por empresa; **Modelos permitidos no chat** em seleção múltipla. O seletor mostra só os permitidos e diz "Padrão do agente: <modelo>". Com 1 modelo, vira rótulo fixo com cadeado e a dica "Modelo definido pelo agente". Trocar de agente volta ao padrão dele |
| 3. Arquivos | Editor > Conhecimento; chat | Enviar, listar (nome, tamanho, data, quem enviou, versão), substituir e remover. Medidor do espaço no contexto de cada modelo permitido; arquivo que não cabe avisa e oferece tirar os modelos. No chat, "Lê 2 arquivos de referência", discreto, abre a lista |
| 4. Testar | Editor > Testar | A mesma conversa do chat: várias mensagens, anexo, os modelos permitidos, as ferramentas ligadas e cada chamada visível. "Simular ferramentas que gravam", "Comparar modelos" (até 3 colunas, tempo e créditos, "Usar como padrão"), "Ver rastro" e casos de teste com "Rodar todos" |
| 5. Modelos de resposta | Aba "Modelos de resposta" do topo; Editor > Modelos de resposta; chat | Biblioteca do workspace com código, nome, "quando usar", texto com `{{campos}}`, tabela dos campos (tipo, de onde vem, obrigatório, exemplo) e pré-visualização. O agente vincula os modelos. No chat, a minuta destaca cada campo preenchido; clicar corrige; campo sem valor trava o "Copiar minuta" |

### O que entrou além da demanda (PESQUISA)

- **Criar agente com 3 portas:** descrever em linguagem natural, partir de 1 dos 6 modelos ou começar do zero.
- **Rascunho e versões:** "Salvar rascunho" não muda o chat; "Publicar versão N" põe no ar. A aba Versões restaura uma versão antiga como rascunho.
- **Acesso:** quem usa no chat (todos, cargos, grupos, pessoas) e quem edita (dono e editores). O agente age com as permissões de quem conversa.
- **Desempenho:** conversas, pessoas, créditos, avaliação, confirmações e cancelamentos em 30 dias.
- **Atividade:** toda ação que grava, envia ou cobra, com quem confirmou, o modelo e os créditos.
- **Políticas:** quem cria agentes, modelos liberados, ferramentas bloqueadas, confirmação obrigatória para o que envia, cobra ou muda acessos, domínios de e-mail e limite de créditos.
- **Sugestões na conversa nova:** até 4 frases por agente.
- **Card da central:** modelo, modelos no chat, ferramentas que pedem confirmação, arquivos, dono e conversas em 30 dias; menu com Editar, Testar, Abrir no chat, Duplicar, Desativar e Excluir.

### Decisões de forma

- **O cadastro continua na gaveta da direita.** Essencial, Personalização e Testar ficam onde estão; as abas novas entram entre elas (regra 20). Ficou larga (`max-w-5xl`) e alarga para `max-w-7xl` ao comparar modelos.
- **Ferramentas vira aba própria**, e a Essencial guarda o resumo com o link "Configurar ferramentas": o endereço de quem já procurava ali continua.
- **Agente novo nasce sem nenhuma ferramenta.** Hoje vazio = todas as 51; o mercado inteiro faz o contrário (PESQUISA).
- **O efeito separa "grava" em 5:** grava no workspace, envia para fora, consulta paga, sai do ENSPACE, muda acessos. O risco de cada um é diferente.
- **"Confirmar e não perguntar de novo nesta conversa" só para o que grava.** O que envia, cobra ou muda acessos pergunta sempre (Dust).
- **A consulta paga mostra o custo no cartão**, antes de executar. Ninguém no mercado faz.
- **Modelo de resposta mora na biblioteca do workspace**, e o agente só vincula: o mesmo texto aprovado serve a mais de um agente e muda num lugar só.
- **O editor do modelo de resposta é texto simples com a detecção de `{{ }}`, não o TipTap.** O modelo vai à minuta como texto puro, sem formatação; o TipTap traria negrito e lista que a minuta não usa. Se o produto quiser formatação, troca-se pelo `UEditor` com uma extensão de campo.
- **Listas da biblioteca e da atividade na `EnTable`**, como as listas do produto.
- **O cartão de confirmação é o `UChatTool` variante card**, que o Nuxt UI indica para fluxos de aprovação. A conversa usa o `UChatMessage`.
- **Tipo e status em `USelect`**, não em cartões (memória da redatora: dropdown em vez de cartões).
- **O filtro da central abre em "Todos"**, e não em "Workspace" como hoje: com os do sistema em cartão tracejado, a lista completa mostra a diferença na primeira olhada.

### Jornada

```text
Central ──Criar Novo Agente──> Criar (descrever | modelo | do zero) ──> Editor
   │                                                                   │
   └──card──────────────────────────────────────────────────────────> Editor
                                                                       │
   Essencial · Personalização · Ferramentas · Conhecimento · Modelos de resposta
   · Acesso · Testar (conversa, simular, comparar, rastro, casos) · Versões · Desempenho
                                                                       │
                                     Salvar rascunho │ Publicar versão N
                                                                       ▼
Chat (canto da tela) ──agente──> seletor de modelo (permitidos) ──> mensagem
   ├─ ferramenta que lê: 1 linha
   ├─ ferramenta que grava, envia ou cobra: cartão (Confirmar | Editar | Cancelar)
   └─ modelo de resposta: minuta com campos destacados ──> Copiar minuta
```

### Maquete

- "Gerar rascunho" não chama IA: espera 1,4 s e preenche com o texto do modelo "Respostas a ofícios".
- As conversas são roteiros fixos (`conversa.ts`); a resposta a uma mensagem nova é um texto de exemplo.
- Enviar arquivo de referência sempre gera o PDF grande de exemplo (1.260 páginas), para mostrar o aviso de tamanho.
- Comparar modelos mostra a mesma resposta nas colunas; tempo e créditos são inventados a partir da faixa de custo.
- Os casos de teste dão sempre o mesmo resultado (2 passam, 1 falha).
- Atividade, Desempenho e Playbooks são estáticos. "Exportar CSV", "Baixar", "Transferir", "Comparar com a versão no ar" e "Histórico" não fazem nada.
- Janela de contexto e faixa de custo dos modelos são inventadas (`catalogo.ts`, marcadas INVENTADO).
- O texto da conversa, dos agentes e dos modelos de resposta é dado e fica só em português; a interface troca nos 3 idiomas.
- Recarregar volta tudo ao começo.

### CSS próprio

- `[scrollbar-width:none]` na barra de abas do editor: o `UTabs` com 9 abas transborda e mostrava a barra de rolagem por cima das abas. O `ui` do `UTabs` 4.11.1 não tem slot para a lista; consulta: `get-component-metadata` do `Tabs`.

### Não deu

- **Print das referências da pesquisa.** Por quê: as telas exigem conta paga ou login corporativo; a pesquisa leu a documentação.
- **O `Beni` só aparece no navegador** (`ClientOnly`). Por quê: renderizado no servidor, ele quebra a hidratação da página inteira. O mesmo acontece no protótipo `ia-no-campo-html`, que não é desta pasta.

### Achados de passagem no develop (sem correção aqui)

- Rótulos sem tradução na central: "Agents", "Playbooks", "icon", "active".
- Placeholders sem acento no cadastro.
- Selo do tipo do agente com o valor cru.
- O "Filtro de ferramentas" mostrou "Exibindo 0 opções" no workspace de exploração.

### Crítica e acessibilidade

- Todo botão só com ícone tem `aria-label`; o cartão de confirmação tem `role="group"` com o nome da ação e o estado.
- Cor nunca é o único sinal: o efeito da ferramenta tem ícone e texto; o campo sem valor da minuta mostra o nome do campo entre chaves.
- O contador de regras (255 caracteres) e o resumo dos casos de teste anunciam a mudança (`aria-live`).
- Movimento respeita `prefers-reduced-motion` (`main.css`).
- Sem correção nesta rodada: o seletor de cor do BENI usa o código hexadecimal como nome acessível.
