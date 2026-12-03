# Feature flags no admin: decisões

## Rodada 1 · 2026-12-02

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
