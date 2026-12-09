# Decisões: Caixas de e-mail com domínio próprio

## Requisitos e cards no ENSPACE · 2026-12-09

- **Pedido (literal):** "pode fazer os epicos/requisitos e criar os cards no enspace referentes ao desenvolvimento", e
  depois "pode criar os cards no formato de epicos + tarefas dentro do item como outros epicos com prototipo estao
  sendo refletidos no desenvolvimento-enlighten2, quando ja tiver todos os requisitos e prints pra botar la".
- **Épico pelo esforço, 2 épicos** (regra 40, sem confirmação):
  - `requisitos/lista-de-caixas/`, "Caixas de E-mail na lista padrão de Configurações": só tela, com o que o produto
    já tem. Lido no código: a tela de caixas usa o modelo `c-mailboxes` só com excluir
    (en-space@develop b0c9a4202, `src/pages/workspaces/[workspace]/settings/emails/Boxes.vue:25-41`), e o back já tem
    `PUT /c-mailboxes/:id` e a lista de mensagens da caixa (enlighten-api@develop e07caa525,
    `api/c-item-mailboxes/config/routes.json:5,47`). O modelo da caixa não guarda o último recebimento
    (`c-item-mailboxes.settings.json:14-55`): a data sai da mensagem mais recente (S3 da parte 2);
  - `requisitos/dominio-proprio/`, "Caixas de e-mail com domínio próprio": tudo o que pede back-end novo, em 5 partes
    (domínios, registros e verificação, caixa no domínio, remetente padrão, remetente no nó). Os eventos de domínio e
    de padrão no Histórico ficam nas partes 3 e 4, porque pedem o registro do evento no back.
- **Faixas de ID:** a lista usa 001 e 101 e RN901; o domínio próprio usa 301 a 701 e RN951, para os 2 épicos
  dividirem o mesmo `prints.json` sem ID repetido.
- **Cards no ENSPACE, gravados em 2026-12-09** (desenvolvimento-enlighten2, `user_story`, To Do, prioridade Media,
  branch develop, ligados entre si em Estórias Relacionadas):
  - USED69B870B11D845AEBCA11A476B43D, "[CAIXAS DE E-MAIL] Caixas de E-mail na lista padrão de Configurações",
    Melhoria, complexidade Média, tarefas 29734 e 29735;
  - USE1128E7E58E66415AA09EFFCEC1A44, "[CAIXAS DE E-MAIL] Caixas de e-mail com domínio próprio", Inovação,
    complexidade Muito complexa, tarefas 29736 a 29740.
- **Prints:** 69 prints em `evidencias/requisitos/`, a 1.600 px, sem ponteiro pelo detector. Os 11 requisitos sem tela
  (back, integração, conferência de 24 horas) dizem o motivo na tarefa.
- **Correção ao gerar os prints:** o card do nó E-mail não mostrava "Envia de <endereço>." desde que a versão "Como
  é hoje" saiu (commit 8b7c2dcd): a linha dependia de uma variável que ficou para trás. Volta a mostrar sempre.
- **Relevância proposta pelo agente** (a redatora confirma): Desejável em RF013, RF014, RF308, RF409, RF509, RF514,
  RF603, RF607, RF609 e RF704; Opcional em RF102, RF108, RF302, RF407, RF413 e RF418.

## Rodada 4 · 2026-12-09 · domínio, caixa e remetente padrão pela pesquisa

- **Pedidos da redatora, literais:**
  - "definir qual é a caixa padrão não deveria ser um campo aleatório antes da tabela. deveria ser um campo dentro do
    proprio form de ediçao"
  - "abrir caixa deve ir pra dentro do item mesmo, como acontece na tela de domínios."
  - "a tela de domínios ta MUITO identica a de modulo de assinturas. tem que diferenciar um pouquinho. pode manter a
    mesma identidade, mas cuidado pra nao confundir o user parecendo ser A MESMA tela."
  - "se sua pesquisa te der indicios de que é melhor amnter como ta hoje, voce pode manter, ok??"
- **Base:** a pesquisa "Consistência entre telas sem repetição", no repositório `pesquisa-de-mercado`
  (`runs/2026-12-09-consistencia-entre-telas/RELATORIO.md`). A redatora validou as 3 sugestões ("Aplica as 3"),
  inclusive a que diverge do pedido do remetente padrão.

### O que mudou

| Onde | Antes | Agora | Por quê |
|---|---|---|---|
| Remetente padrão | Bloco com seletor acima da lista de caixas | Selo na linha, "Usar como remetente padrão" e "Deixar de usar como padrão" no menu da linha, e 1 linha acima da lista que diz qual é o padrão, com a ajuda no "?" | Zendesk, Gmail, Freshdesk e Microsoft 365 definem o padrão pela linha. O campo no formulário só aparece quando o padrão tem escopo (HubSpot, por equipe), e o nosso vale para o workspace inteiro |
| Formulário de edição da caixa | Sem nada sobre o padrão | Na caixa padrão, 1 linha só de leitura: é o padrão e onde se troca | Mostra no formulário sem criar um 2º controle; nenhuma fonte repete o controle na linha e no formulário |
| Abrir caixa | Painel lateral | Página da caixa, com voltar e o nome na trilha, como o domínio | Carbon, Fluent, GitLab e NN/g: painel serve a consulta rápida; a caixa tem etapas, uso e ações. Abrir as 2 listas do mesmo jeito deixa o Voltar previsível |
| Página da caixa | Não existia | Composição própria: cabeçalho com o endereço e os selos, 2 faixas lado a lado (Recebimento e Envio) e os detalhes | Para não repetir a página do domínio: cada objeto mostra o que é dele |
| Página do domínio | Cópia da página da integração de assinatura: cartão do topo, "Configuração · X de 4 etapas" com a barra, "O que o domínio libera" e "Detalhes técnicos" | Cabeçalho sem cartão, com a última e a próxima conferência; a tabela de registros como conteúdo principal, com o "onde" e "Baixar registros (.csv)"; "Verificar registros" como ação principal; à direita, Verificação com o prazo de propagação, Dicas por painel de DNS e Como o domínio se comporta | Nenhum dos 14 produtos de domínio lidos usa cartão de parceiro nem "X de N" na tela do domínio; o "X de N" esconde o domínio verificado que perde um registro |
| Lista de Domínios | Coluna "Configuração" com "X de 4 etapas" | Coluna "Registros no DNS": Todos encontrados, Faltam N ou N com falha, com filtro | Acompanha a página: o estado vem dos registros |
| Tour da página do domínio | 6 passos, com as etapas | 5 passos, com os estados dos registros na legenda | A página mudou |

### Decisões

- **O que fica igual entre a página do domínio, a da caixa e a da integração:** voltar, trilha, cabeçalho com título,
  selo e ações à direita, "Como funciona" com o tour, o menu de mais ações, as palavras e as cores de estado.
- **O que muda:** o ícone (globo neutro no domínio, caixa no tom da marca na caixa, logo do parceiro só na integração),
  o dado-chave do cabeçalho e o conteúdo principal de cada página.
- **Sem os cartões de estado por protocolo** (pedido da redatora depois do print: "esses cards na tela pode tirar"):
  o protocolo fica na coluna Protocolo da tabela, e o balão diz para que ele serve e se é obrigatório.
- **Cabeçalho das listas no padrão de Configurações** (pedido da redatora: "o header dessas telas nao es´ta no padrao
  enspace. olhe as telas de logs, credenciais e webhooks"). Conferido no código do front e na tela do develop:
  - título e descrição como em Integrações › Webhooks: título curto em negrito e a descrição em cinza, sem título grande;
  - a barra de Credenciais e Logs: faixa com linha embaixo, busca suave e estreita (ponto vermelho e X quando há texto),
    funil riscado para limpar os filtros quando há filtro, e à direita colunas visíveis, a ação de criar e a seta que
    recolhe os filtros;
  - no topo, só o título e a descrição (ver "Ajuda em cada coluna", abaixo).
- **Recebimento e Envio em 2 cartões; Histórico em aba própria; sem "Usada em"** (pedido da redatora: "devem estar em
  cards diferentes recebimento e envio"; "'ultimo email em...' simplesmente poderia ser uma aba de histórico";
  "'usada em' pode tirar isso da ideia. nao tem como fazer isso. pode apagar tudo disso"):
  - a aba Recebimento e envio tem 2 cartões: Recebimento (selo e o endereço de encaminhamento, com o "i") e Envio
    (selo, 1 frase e "Abrir domínio");
  - a aba Histórico lista, do mais novo ao mais antigo: último e-mail recebido, domínio verificado ou com falha,
    escolha como remetente padrão (com quem escolheu) e a criação. Sem e-mail ainda, o topo diz "Nenhum e-mail recebido
    ainda". Os eventos saem do dado que o protótipo já tem; o histórico real depende de o produto registrar esses
    eventos (pergunta para o dev);
  - "Usada em" saiu de tudo: da caixa, da aba Caixas do domínio e do dado de exemplo (os nós de fluxo por caixa).
- **Balão na coluna Registros no DNS** (pedido da redatora: "poderiam ter um popover com informaçoes ao passar o mouse
  na falha, no que falta, em todos os encontrados"): ao passar o mouse em "Todos encontrados", "Faltam N" ou "N com
  falha", o balão diz o que fazer e lista os 4 registros, com o protocolo, o tipo e o nome, e o estado de cada um.
- **A caixa com 2 abas: Dados e Recebimento e envio** (substituído pela entrada acima: os 2 cartões e o Histórico) (pedido da redatora: "Não está dando para entender porque existem
  duas abas [...] não tem nada para editar ali [...] Se for porque não colocar numa aba só e colocar só como uma aba
  informativa um pouco mais organizada. E tá com muito texto também solto nessas abas"):
  - Recebimento e Envio viram 1 aba só de leitura, em 3 linhas com borda: Recebimento, Envio e Usada em. Cada linha
    tem o rótulo, o selo e 1 frase curta; "Abrir domínio" fica na linha do Envio;
  - o texto do Gmail e do encaminhamento foi para o "i" ao lado de "Encaminhar para". Saíram as linhas "Onde: ..." e
    "Cada e-mail novo cria uma entrada na Caixa de Triagem";
  - cada linha empilha selo e frase, para caber na gaveta estreita sem quebrar o texto letra por letra.
- **A aba Dados salva sozinha** (pedido da redatora: "esses botoes de salvar e descartar n fazem sentido. só vai salvar
  automaticamente, simplesmente"): o Nome salva ao sair do campo ou com Enter, com o aviso "Caixa <nome> salva."; o
  "Usar como padrão" salva ao ligar ou desligar, com o aviso de sempre. Sem Salvar e sem Descartar. A ajuda da chave
  diz o efeito antes do clique: quem ela substitui, ou que os e-mails passam ao remetente do ENSPACE.
- **Sem a versão "Como é hoje"** (pedido da redatora: "pode também tirar do protótipo o 'como é hoje'. ta desperdiçando
  codigo e deixando pesado a toa"): saíram o seletor da barra, a lista antiga de Caixas e os textos que só ela usava. A
  casca do produto continua (menu, barra do topo, trilha); o registro de como a tela era está nos prints `dev-*` e na
  seção "A casca da tela" do BRIEFING.
- **"Criar caixa neste domínio" abre o formulário por cima, sem trocar de tela** (pedido da redatora: "eu estou sendo
  redirecionada diretamente para a tela de caixas de e-mail. Isso não deve acontecer, deve renderizar só o formulário
  ali, assim como acontece com qualquer outro campo de relacionamento"):
  - na gaveta e na página do domínio, o botão abre o modal de criar caixa por cima, com o domínio já escolhido no
    Provedor. Ao salvar, a caixa entra na aba "Caixas neste domínio", o passo do encaminhamento aparece no mesmo modal
    e a pessoa continua no domínio;
  - é a mesma lógica do "+ Novo" no Provedor, que abre o "Adicionar domínio" por cima do formulário da caixa.
- **Topo dos Registros de DNS em 1 bloco de texto** (pedido da redatora: "vale organizar melhor esse topo"; de 2
  rascunhos, ela escolheu o de texto único com negrito):
  - os 3 botões sobem para a linha do título, e a descrição usa a largura toda; antes, os botões apertavam a descrição
    em 5 linhas;
  - a descrição diz só de onde vêm os registros ("O ENSPACE gerou estes registros..."). O que a pessoa faz fica num
    bloco de citação neutro, num parágrafo com 3 trechos em negrito: onde criar, quem cria e quanto tempo leva. Antes,
    a descrição e a faixa azul diziam 2 vezes que os registros vão no DNS, e a faixa tinha 2 linhas com ícone;
  - o bloco é neutro, não azul: é orientação, não alerta. "Dicas por painel de DNS" fica à direita dele;
  - "Baixar registros (.csv)" ganha contorno, como "Copiar todos"; sem contorno, parecia link.
- **Ajuda em cada coluna; topo só com título e descrição** (pedido da redatora: "todas as colunas da tabela devem ter o
  seu próprio tooltip [...] Só a coluna de ações que não precisa"; "se precisar ter um info maior no topo, aí sim ele
  vem na posição em que esses textos estão hoje ali em cima"):
  - cada coluna, menos Ações, tem um "i" ao lado do nome; o balão abre ao passar o mouse e no foco do teclado. O produto
    não tem ajuda por coluna (en-space@develop b0c9a4202, `EntityRendererManyTable.vue:439-453`: o balão do cabeçalho
    só repete o nome, para o rótulo cortado); é peça nova;
  - em Caixas, saíram as 2 linhas do topo. O remetente padrão e o remetente do ENSPACE estão na ajuda da coluna Nome;
    quem definiu e quando foi para o balão do selo; a regra do Envio, na ajuda da coluna Envio. O topo só ganha um
    aviso quando o remetente padrão não envia (o domínio dele falhou), com "Ver domínio";
  - Domínios ganhou descrição de tela, como Caixas: "Domínios próprios usados nos endereços das caixas de e-mail do
    workspace". O texto anterior explicava o conceito e falava em escritório;
  - texto neutro em todo o protótipo (pedido: "Não necessariamente o cliente é um escritório"): "escritório" saiu dos
    textos de interface nos 3 idiomas ("domínio próprio", "DNS do domínio", "servidor de e-mail do domínio", "o próprio
    endereço"), e os exemplos de domínio passaram a empresa.com.br, company.com e empresa.com. O nome do workspace e os
    endereços inventados do mocks continuam de um escritório de exemplo.
- **Abrir pela linha, na gaveta e na tela dedicada** (pedido da redatora: "o padrao das tabelas nao é ter algo linkado
  pra abrir. é, ao clicar, abrir a sidebar de ediçao ou informaçao quando os campos nao sao mais editaveis.
  basicamente o que ta na tela grande renderiza na sidebar"). Conferido no código do en-admin e do front, e na tela de
  Logs do develop:
  - nenhuma célula é link; o clique na linha abre a gaveta pela direita, redimensionável pela borda esquerda;
  - a gaveta e a tela dedicada mostram o mesmo componente: à esquerda o resumo da entidade (nome da entidade, ícone,
    título, subtítulo, selos, Detalhes e o menu ⋮), que se arrasta e recolhe; à direita as abas;
  - o menu da linha tem "Ir para a página" e "Ver", como no en-admin; na gaveta, "Ir para a página" fica no ⋮ do resumo;
  - caixa: a gaveta é de edição. A aba Dados edita o nome (endereço e domínio travados) e "Editar caixa" abre a gaveta
    nessa aba; o modal de edição deixa de ser usado. Abas Recebimento e Envio com o que antes estava em 2 cartões;
  - domínio: nada se edita, então a gaveta é de informação. Abas Registros de DNS (com Verificar registros) e Caixas
    neste domínio. A aba Verificação saiu (pedido da redatora: "essa aba do print tambem precisa ser mais bem
    organizada"): quase nada nela era dado do domínio. A última e a próxima conferência já estão no resumo; o prazo de
    propagação e as "Dicas por painel de DNS" (botão com balão) foram para a faixa "Onde", acima da tabela, onde a
    pessoa cria os registros; "Como o domínio se comporta" virou a legenda do último passo do tour. A redatora
    perguntou se a tela cheia devia voltar ao molde de Assinaturas, com só a gaveta igual ao admin; ficou o mesmo
    layout nos 2 lugares, porque o molde saiu pela pesquisa (o "X de N" esconde o domínio verificado que perde um
    registro) e 2 montagens quebram o "o que tá na tela grande renderiza na sidebar";
  - o "Como funciona" fica só na tela cheia: na gaveta ele cortava o nome das abas, e o tour é da tela inteira. O
    1º passo do tour aponta para o topo do resumo, não para a coluna inteira, para o balão não cair fora da tela. O aviso de falha fica
    logo abaixo das abas, em qualquer aba (pedido da redatora: "os avisos sempre devem ficar abaixo das abas, nunca
    acima");
  - a tela dedicada perdeu o link "Voltar": no produto ela não tem; volta-se pelo menu lateral.
- **"Usar como padrão" no formulário da caixa** (pedido da redatora: "deve ter um toggle no form das caixas de email
  dizendo \"Usar como padrão\", nao so uma opçao dentro do dropdown"). Chave no modal de criar e na aba Dados, além
  do menu ⋮, que continua. Ligável só quando a caixa envia (domínio do escritório verificado); desligada, a ajuda diz
  por quê. Ligada com outra caixa como padrão, a ajuda diz qual é e que ela deixa de ser ao salvar; desligada na caixa
  que é o padrão, diz que o workspace fica sem padrão. Na aba Dados, a mudança entra no Salvar e no Descartar, como o
  nome. A pesquisa da rodada (o padrão definido pela linha) continua valendo para a lista: a chave soma, não troca;
- **Modal de criar caixa sem a ajuda do Provedor e sem "Adicionar domínio"** (pedido: "a informaçao destacada no
  prnt deve sumir. nao tem como prevermos isso"; "o botao de adicionar dominio nao faz sentido estar ali"). No lugar
  do botão, o Provedor segue o campo de relacionamento com criação ligada do produto (lido em en-space@develop
  b0c9a4202, `EnlDropdownV2.vue:234-282` e `OptionCreateV2.vue:121-174`): no rodapé do dropdown, o botão verde
  "+ Novo" (`size xs`, `color success`, título "Criar nova opção"); ele fecha o dropdown e abre o formulário da outra
  entidade num modal por cima; salvo, a opção criada fica escolhida (`handleCreated`). Aqui o modal por cima é o
  "Adicionar domínio", com "Salvar" no lugar de "Adicionar e abrir a configuração", e a caixa continua com o que já
  foi digitado;
  - para o "+ Novo" levar a algum lugar, o domínio **pendente** passou a se escolher no Provedor (e "Criar caixa neste
    domínio" passou a valer para ele): a caixa recebe desde já, porque o recebimento não depende do domínio, e envia
    depois da verificação. 1 linha diz isso ao escolher. O domínio **com falha** continua desabilitado, e o botão da
    página dele explica que a caixa só se cria quando o domínio voltar a ser verificado.
- **O texto de interface diz "menu Ações", não o símbolo ⋮:** na fonte do produto o símbolo aparece como 2 pontos.
- **Dicas por painel de DNS:** Registro.br, Cloudflare e "Outros painéis". Nenhum SaaS lido na pesquisa cita o
  Registro.br; a dica é genérica (modo avançado da zona) e precisa de conferência antes de ir para o produto (P15).
- **A página do domínio perdeu "Detalhes técnicos":** quem adicionou e quando foi para o cabeçalho, com a última e a
  próxima conferência. O total de registros aparece na própria tabela.

### Conferido

- No Chrome, em PT e ES: a lista de caixas com a linha do padrão, tirar e devolver o padrão, o menu com "Usar como
  remetente padrão" desligado na caixa de domínio com falha, a edição da caixa padrão, a página da caixa recebendo e
  aguardando o 1º e-mail, a lista de domínios com "Registros no DNS", a página do domínio com falha e o tour em ES.
  Sem erro no console.
- Prints em `evidencias/proposta-30` a `proposta-56` (sem a 51 e a 52); os prints com o topo antigo das listas e com a página da caixa e do domínio no layout anterior (`proposta-21` a `proposta-29`) saíram, conferidos sem ponteiro. Os prints `proposta-12` a
  `proposta-18` ficam como registro da rodada 3.

### Em aberto, novas

| ID | Pergunta | A quem | O que muda |
|---|---|---|---|
| P15 | As dicas por painel de DNS (Registro.br, Cloudflare) estão certas para os registros que o ENSPACE gera? | dev do back ou suporte | Erradas, a dica atrasa a verificação; o texto sai ou muda |
| P16 | O "Baixar registros (.csv)" usa o formato que o painel de DNS importa (zona BIND, por exemplo) ou só uma planilha para a TI? | dev do back | No formato de zona, a TI importa sem digitar |

## Rodada 3 · 2026-12-09 · telas que se explicam, na lista padrão

- **Pedidos (literais):**
  - "na hora de adicionar um dominio a gente simplesmente coloca o arroba do domínio lá [...] Cadê o CRUD nessa tela?
    [...] Como que o usuário vai entender isso? De onde que estão vindo essas informações?"
  - "precisa elaborar melhor essa tela. uma boa inspiraçao pra voce pode ser o modulo de assinturas so pra voce ver
    quao descritivas sao as telas, os steps etc"
  - "Como eu vou saber qual é o remetente padrão? Como ele foi definido? [...] O envio, se só envia ou recebe envia,
    como que isso está definido? Não dá para editar a caixa [...] isso foi feito por DNS, foi feito dentro do
    Namespace. A tabela também não está do jeito certo [...] o botão de ações não está com 3 pontinhos [...] Tem que
    usar o nosso padrão".
  - "cada tabela deve ter fitro por coluna tambem (nosso padrao). faltou isso."
- **Base:** a página da integração de assinatura no develop (BRIEFING, "O padrão das Assinaturas") e a lista padrão
  das telas novas de Configurações, lidas no código do front na develop.

### O que mudou

| Onde | Antes | Agora | Por quê |
|---|---|---|---|
| Lista de Domínios | Tabela própria, menu ▾ | Lista padrão: barra com busca e colunas, `EnTable` com Ações em 1º e menu ⋮, rodapé com paginação | Pedido; é a lista de Credenciais, Assinaturas e Fluxos |
| Cabeçalho das tabelas | Rótulo e ordenação só em 3 colunas | Em cada coluna: ícone de ordenar, rótulo e o funil do filtro, com o ponto colorido quando há filtro aplicado; Ações fica sem filtro | Pedido; é o cabeçalho das listas do develop |
| Filtro por coluna | Não havia | Texto (Domínio, Email, Nome): "contém", "não contém" ou "é igual a" e o valor, com aplicar e remover. Opções (Estado, Configuração, Caixas, Envio): busca, Todos, Limpar e a lista para marcar. Data (Conferido em, Criado em): a partir de e até | Pedido; os 3 tipos do develop |
| Lista de Domínios | Sem coluna de progresso | Coluna Configuração: "X de 4 etapas" com a barra | Diz, sem abrir, o que falta |
| Menu ⋮ do domínio | Verificar e Excluir | Abrir domínio, Verificar agora, Copiar registros de DNS, Excluir | O CRUD visível: criar no topo, ler na página, excluir no menu |
| Adicionar domínio | Só o campo | O campo e "O que acontece depois", em 3 passos; o botão vira "Adicionar e abrir a configuração" | A pessoa sabe o que vem antes de clicar |
| Detalhe do domínio | Painel lateral com blocos soltos | Página inteira no padrão da integração de assinatura: cabeçalho, "Configuração" com 4 etapas e o progresso, Registros de DNS, Caixas neste domínio, "O que o domínio libera", "Como se comporta" e Detalhes técnicos | Pedido: telas e etapas descritivas como em Assinaturas |
| Etapas | Sem origem | Cada etapa diz onde acontece: "No ENSPACE", "No DNS do domínio, fora do ENSPACE", "No servidor de e-mail do escritório, fora do ENSPACE" ou "O ENSPACE confere sozinho" | Pedido: o que é feito no DNS e o que é feito no ENSPACE |
| Caixas neste domínio | Lista sem origem | Texto que diz de onde a lista vem (a caixa criada com o domínio no Provedor) e onde cada caixa é remetente | Pedido: de onde vêm as informações |
| "Como funciona" | Não havia | Tour no padrão da integração de assinatura, nas 2 telas, com "Passo X de N", Voltar, Pular e as setas do teclado | Explica a tela sem texto fixo a mais |
| Lista de Caixas (Proposta) | Lista antiga do develop, menu ▾ | Lista padrão, como a de Domínios | Pedido |
| Remetente padrão | Seletor e uma frase | O que ele é, quem escolhe (quem administra o workspace), quem escolheu e quando ("Definido por Renata Moura em 03/12/2026") e a regra das opções | Pedido: qual é, como e por quem foi definido |
| Selo "Remetente padrão" | Só o selo | Balão: "Escolhida no campo Remetente padrão do workspace, no topo desta tela." | Diz de onde o selo vem |
| Coluna Envio | Selo sem origem | Frase acima da tabela (a coluna vem do domínio da caixa) e, no balão do selo, o domínio que decide | Pedido: como o envio é definido |
| Detalhe da caixa | Não havia | Painel lateral no padrão do detalhe de credencial: 3 etapas (criar no ENSPACE, encaminhar no servidor do escritório, domínio verificado), onde a caixa é usada, Deletar e Editar | Mostra o que já foi feito e onde |
| Editar caixa | Não havia | O modal de criar em modo edição: o Nome se edita; o E-mail e o Provedor ficam travados, com o motivo | Pedido |

### Decisões

- **A tabela é o `UTable` do Nuxt UI, não o `EnTable` do SDK.** O `EnTable` não tem filtro por coluna nem slot de
  cabeçalho; as listas do develop usam o `UTable` com o cabeçalho de ordenar, rótulo e funil. A cópia fica em
  `_TabelaPadrao.vue` e `_FiltroDaColuna.vue`. Achado para o time do SDK: o `EnTable` não cobre o padrão de lista do
  produto.
- **"Como é hoje" segue sem filtro por coluna:** a lista de Caixas do develop ainda é a antiga.
- **O nome do domínio não se edita.** Os registros são gerados para o nome; outro nome é outro domínio. A página diz
  isso em "Como se comporta". Segue a credencial do develop, que também não se edita ("exclua e crie outra").
- **O endereço da caixa não se edita.** Os e-mails já chegam nele e as respostas voltam para ele. O modal diz isso
  embaixo dos campos travados.
- **"Como é hoje" continua com a lista antiga do develop.** A lista padrão é proposta, pedida pela redatora; a
  fronteira do BRIEFING ("A casca da tela") passa a dizer isso.
- **Etapa de encaminhamento e de domínio "Não se aplica"** na caixa do domínio do ENSPACE: ela recebe direto e não
  envia.
- **Estado "A fazer fora do ENSPACE"** no lugar de "Pendente" quando a ação é da TI do escritório. Com o "Onde", a
  pessoa sabe que o ENSPACE não faz a etapa por ela.

### Conferido

- No Chrome, em claro e escuro, PT, EN e ES: a lista e o tour, adicionar, a página nos 3 estados, Verificar agora, a
  lista de Caixas com o menu, o detalhe, a edição e o "Como é hoje". Sem `undefined` nem texto em PT nas outras
  línguas.
- Filtro por coluna: opções (Estado = Falhou dá 1 resultado), texto (Email contém o domínio do escritório tira a
  caixa do ENSPACE), data e ordenação crescente e decrescente; o rodapé conta o que sobra.
- Prints em `evidencias/proposta-10` a `proposta-20`, conferidos sem ponteiro.
- Sem evidência visual: o balão do selo e da coluna Envio (some quando o mouse sai para a captura sem ponteiro);
  conferido na tela.

### Em aberto, novas

| ID | Pergunta | A quem | O que muda |
|---|---|---|---|
| P12 | Quem pode escolher o remetente padrão: quem administra o workspace, ou também quem cria caixas? | redatora | Sem permissão, o seletor fica só de leitura, com o nome de quem escolheu |
| P13 | O endereço da caixa pode mudar, com aviso de que o encaminhamento do escritório precisa mudar junto? | redatora | Mudando, o modal de edição libera o E-mail e mostra o novo endereço de encaminhamento |
| P14 | O tour "Como funciona" abre sozinho na 1ª visita, como na integração de assinatura? | redatora | Abrindo sozinho, o ENSPACE guarda por pessoa que o tour já foi visto |

## Rodada 2 · 2026-12-08 · o protótipo conferido contra o back e o caso do cliente

- **Pedido (literal):** "voce eve usar /investigar-codigo pra ver se o front ta seguindo a logica de comportamento do
  back [...] e siga como contexto o relatório em anexo pra voce entender se o prototipo atende ao que precisa na sua
  revisao final". O relatório é a análise da gravação de uma analista elaborando subsídio (BRIEFING, "O caso que pede o
  D4").
- **Base:** código do front e do back na develop, em 2026-12-08 (BRIEFING, "Lido no código").

### O protótipo contra o back

| Ponto | O back hoje | O protótipo | Situação |
|---|---|---|---|
| Campos do nó E-mail | Provedor, Layout Base, Templates, Assunto, Corpo, Para, Cc, Cco, Responder para, Anexos padrão, Anexos | mesma ordem, com Remetente depois de Provedor | segue |
| Provedor do nó | só Enspace; SMTP e Integration desligados; a execução ignora | igual | segue |
| Remetente | o envio aceita um remetente; o nó não manda nenhum | o nó manda a caixa escolhida ou o padrão | proposta |
| Domínio não verificado | só com "Usar Remetente por Domínio", o remetente cai e sai `notification@enspace.io`, sem aviso | bloqueia e avisa | proposta (inverte o atual) |
| Onde o domínio se autentica | na conta SendGrid do cliente (chave da integração) | tela de domínio no workspace, sem dizer a conta | em aberto (P5) |
| Caixa recebe | só no domínio do ENSPACE; triagem casa pelo 1º destinatário | encaminhamento para um endereço interno no domínio do ENSPACE | segue o mecanismo; o back precisa achar a caixa pelo endereço interno |
| Endereço interno | `<x>.<y>@` é lido como endereço de item | era `contratos.escritorio-exemplo@…`, com ponto | **corrigido**: sem ponto, `contratos-escritorio-exemplo-com-br@…` |
| Resposta ao e-mail do fluxo | o e-mail manual do item e o modelo do fluxo antigo respondem para o endereço do item; o nó só tem texto livre | "Responder para" era texto livre | **mudado**: "Respostas voltam para o item" |
| Resposta que chega na caixa | entra na Caixa de Triagem como entrada nova, sem item | não dito | **dito** na ajuda da chave |
| E-mail enviado pelo nó no item | o nó não liga o e-mail ao item | não tratado | em aberto (P9) |

### O que mudou

- **O exemplo é o caso do cliente.** O fluxo virou "Elaboração de subsídio", e o nó, "E-mail ao cessionário", com
  assunto e corpo do pedido de termo de cessão. A caixa "Atendimento ao cliente" virou "Subsídios"
  (`subsidios@escritorio-exemplo.com.br`), e o nó já começa com ela como remetente: a escolha por nó (ponto 4) aparece
  ao abrir.
- **"Respostas voltam para o item"**, chave nova acima de "Responder para", ligada por padrão. Ligada, o campo mostra
  "Endereço do item de cada execução" e a resposta do cessionário entra na pasta E-mails do processo. Desligada, volta
  o campo livre, e a ajuda diz que a resposta entra na Caixa de Triagem como e-mail novo. Motivo: com o remetente no
  domínio do escritório, a resposta iria para a caixa do escritório, voltaria pelo encaminhamento e abriria uma entrada
  de triagem longe do processo. A regra do endereço do item já existe no e-mail manual e no fluxo antigo.
- **Endereço de encaminhamento sem ponto:** `<parte local>-<domínio com hífens>@box.enspace.io`. Com ponto, o
  recebimento tenta achar um item antes da caixa.
- **Código de confirmação do encaminhamento:** o passo "Como a caixa recebe" avisa que alguns provedores, como o
  Gmail, mandam um código para o endereço interno antes de ligar o encaminhamento, e que ele chega na Caixa de Triagem.
- Prints refeitos: `proposta-03`, `05`, `06` e `07`. Novo: `proposta-09-respostas-voltam-para-o-item`.

### O caso do cliente, atendido?

| O que a analista faz hoje | No protótipo |
|---|---|
| Envia o e-mail ao cessionário pelo domínio do escritório | o nó envia pela caixa "Subsídios", no domínio verificado |
| Precisa da resposta no processo | "Respostas voltam para o item" |
| Registra o envio no pacote | **não atendido**: o e-mail enviado pelo nó não fica no item (P9) |
| Envia só quando o contrato foi cedido | fora deste protótipo: é condição no fluxo, antes do nó |

### Em aberto, novas

| ID | Pergunta | A quem | O que muda |
|---|---|---|---|
| P9 | O e-mail enviado pelo nó passa a ficar ligado ao item, na pasta E-mails, como o do fluxo antigo? | dev do back, redatora | Sem isso, o registro do envio ao cessionário fica fora do processo, e a analista continua registrando à mão |
| P10 | O formato do endereço interno de encaminhamento: o dev define, desde que não tenha o formato do endereço do item | dev do back | Com ponto, a mensagem pode ser lida como resposta a um item |
| P11 | "Respostas voltam para o item" vem ligada por padrão em todo nó novo, ou só quando o fluxo tem item? | redatora | Fluxo sem item não tem endereço de item; a chave ficaria desligada e escondida |

## Rodada 1 · 2026-12-08 · o protótipo dos 5 pontos

- **Pedido:** os 5 pontos do `BRIEFING.md`, "A demanda, como veio" (domínios, caixa no domínio, remetente padrão,
  caixa por nó, aviso de domínio não verificado).
- **Base:** `BRIEFING.md` (develop e código em 2026-12-08) e `PESQUISA.md` (10 produtos).
- **Fronteira:** muda a tela Caixas de E-mail, o modal Criar Caixa de E-mail, o nó E-mail e a tela nova Domínios. Não
  muda a casca, menos a entrada Domínios no grupo E-mails; não mudam Modelos de E-mail, Integrações nem E-mails
  Enviados.

### A jornada

```mermaid
flowchart LR
  D[Domínios<br>Adicionar domínio] --> R[Registros de DNS<br>copiar e passar à TI]
  R --> V{Verificar agora<br>ou a cada 24 h}
  V -->|verificado| C[Caixas de E-mail<br>Novo E-mail no domínio]
  V -->|falhou| R
  C --> E[Encaminhamento<br>endereço interno]
  C --> P[Remetente padrão<br>do workspace]
  C --> N[Nó E-mail<br>campo Remetente]
  P -.sem escolha no nó.-> N
```

### 1. Domínios do workspace

- **Entrada nova "Domínios" no fim do grupo E-mails**, depois de Modelos de E-mail: é a única mudança da casca. Fica
  perto das caixas que dependem dela.
- **A tela segue a lista das Caixas:** mesmo cartão, mesma barra e mesma tabela antiga. Colunas: Ações, Domínio,
  Estado, Caixas, Conferido em. O domínio é um botão com contorno que abre o detalhe.
- **Menu da linha:** Ver registros de DNS, Verificar agora, Excluir domínio.
- **Adicionar domínio** pede só o domínio. O campo limpa o que a pessoa cola (`https://`, barra no fim, maiúsculas)
  e recusa domínio repetido ou inválido. A ajuda sugere subdomínio para separar os e-mails automáticos dos das
  pessoas. Ao adicionar, o detalhe abre direto nos registros.
- **O detalhe é uma lateral**, com o estado e a hora da conferência no topo, e:
  - um aviso que diz o que fazer em cada estado; no "falhou", nomeia o registro e quando ele existia;
  - "Verificar agora", com carregamento no botão e toast do resultado;
  - registros agrupados pelo que habilitam, cada grupo com estado (PESQUISA, Twenty): "Autenticação do envio"
    (Obrigatório, 3 CNAME) e "Política DMARC" (Recomendado, 1 TXT). Cada grupo diz, numa linha, o que se perde sem ele
    (PESQUISA, "O que nenhum deles faz", item 6);
  - Tipo, Nome e Valor com copiar em cada um; a linha que falhou fica marcada;
  - **"Onde o domínio é usado":** as caixas, o remetente padrão e os nós de fluxo (PESQUISA, item 5). Quem mexe no DNS
    sabe o que para de enviar.
- **Estados:** Pendente, Verificado e Falhou, com cor e ícone. O ENSPACE reconfere a cada 24 horas, também os já
  verificados: o registro apagado depois aparece como Falhou.
- **Excluir domínio** avisa quantas caixas deixam de enviar. As caixas ficam, só recebendo.
- **Registros:** o formato do SendGrid de domínio autenticado (3 CNAME), mais o DMARC. Valores inventados
  (`*.envio.example`).

### 2. Caixa no domínio do cliente

- **Provedor em 2 grupos:** "Domínio do ENSPACE" e "Domínios do workspace". Domínio pendente ou que falhou aparece
  desligado, com o selo do estado: a pessoa vê que existe e por que não pode usar (PESQUISA, Intercom e monday).
- **"Adicionar domínio" no modal** leva à tela Domínios (BRIEFING, S3-F4).
- **"Endereço da caixa: x@y"** abaixo dos campos, montado enquanto a pessoa digita.
- **A caixa recebe por encaminhamento** (PESQUISA, padrão 6): depois de Salvar, o modal vira o passo "Caixa criada.
  Falta o encaminhamento.", com o endereço interno, o botão de copiar e o aviso "Nenhum e-mail recebido ainda". O mesmo
  passo abre depois pelo menu da linha, "Ver como receber".
- **Coluna "Envio" na lista:** Recebe e envia, Domínio pendente, Domínio com falha ou Só recebe, com dica ao passar o
  mouse.

### 3. Remetente padrão do workspace

- **Bloco "Remetente padrão do workspace" acima da lista**, com o seletor: Remetente do ENSPACE ou uma caixa do
  workspace. Só caixa de domínio verificado pode ser escolhida (PESQUISA, Zendesk "Make default").
- **Selo "Remetente padrão"** ao lado do nome da caixa. O menu da linha tem "Usar como remetente padrão", desligado
  para caixa fora de domínio verificado.
- **O padrão não se deleta:** "Deletar" avisa para escolher outro antes.
- **O que o padrão envia:** notificações do sistema e e-mails sem remetente escolhido (nós com "Remetente padrão").

### 4. Caixa por nó

- **Campo "Remetente" depois de Provedor.** Opções: "Remetente padrão do workspace (endereço atual)" e as caixas do
  workspace no domínio do cliente, com o selo do estado do domínio.
- **Sem escolha, o nó segue o padrão atual:** trocar o padrão muda todos os nós que não escolheram (PESQUISA, item 4).
- **O card do nó no canvas diz "Envia de <endereço>"**: quem lê o fluxo sabe quem aparece para o destinatário.

### 5. Aviso de domínio não verificado

- **No nó:** a caixa de domínio pendente ou com falha pode ser escolhida (o fluxo pode estar sendo montado antes de a
  TI criar os registros), e o campo fica amarelo com o aviso "O domínio x não está verificado", o texto "a execução
  para com erro, e o e-mail não sai com outro remetente" e "Ver domínio". O card no canvas ganha "DOMÍNIO NÃO
  VERIFICADO" e a borda amarela.
- **No padrão:** se o domínio do padrão cai, a tela Caixas avisa que os e-mails sem remetente escolhido não saem e
  que as notificações do sistema saem pelo remetente do ENSPACE. O nó com "Remetente padrão" mostra o mesmo aviso.
- **Bloquear em vez de trocar** segue o Twenty e é o oposto do HubSpot e do que o ENSPACE faz hoje (BRIEFING, "Lido no
  código"). A exceção das notificações está em aberto (P1).

### Maquete

- **"Como é hoje"** mostra a tela Caixas sem o bloco do padrão, sem a coluna Envio e sem o menu novo, o Provedor só com
  o domínio do ENSPACE e o nó sem Remetente. As caixas no domínio do cliente continuam na lista para a comparação; no
  develop elas não existem.
- **"Verificação: passa ou falha"** na barra de baixo decide o resultado do próximo "Verificar agora". Na falha, o 1º
  registro do envio que não estava verificado falha, e os outros passam.
- **"Com dados", "Vazio", "Carregando" e "Erro ao carregar"** trocam o estado da lista de domínios.
- A data "Conferido em" e o "Nenhum e-mail recebido" são valores do mock.

### Crítica e acessibilidade

- Verificado no Chrome, em claro e escuro, PT e ES: as 5 jornadas, a falha e o domínio novo. Prints em
  `evidencias/proposta-01` a `proposta-08`, conferidos sem ponteiro.
- Corrigido nesta rodada: o nome `_dmarc` quebrava em 2 linhas; o endereço de encaminhamento era cortado no modal e
  agora quebra a linha (é o dado que a pessoa copia).
- **Achado do tema, fica como está:** a cor de aviso do tema (amarelo) fica abaixo de 4,5:1 em texto pequeno sobre
  fundo claro. Afeta todo aviso amarelo do produto, também os deste protótipo ("Nenhum e-mail recebido ainda",
  "DOMÍNIO NÃO VERIFICADO" no card). Ajuste no tema, para o dev do tema.
- Botão só de ícone (copiar, menu) com nome acessível; laterais e modais com título e descrição; seletor com o
  estado em texto, não só em cor.

### Em aberto

| ID | Pergunta | A quem | O que muda |
|---|---|---|---|
| P1 | Com o domínio do padrão caído, a notificação do sistema sai pelo remetente do ENSPACE (como no protótipo) ou também para? | redatora | Parar protege o remetente, mas a pessoa deixa de receber aviso de tarefa e prazo |
| P2 | A caixa no domínio do ENSPACE continua só recebendo, ou passa a enviar como `<nome>@box.enspace.io`? | redatora | Enviando, ela entra no padrão e no nó sem domínio próprio |
| P3 | Receber por encaminhamento basta, ou o cliente quer MX apontando para o ENSPACE? | redatora, com o cliente | MX pede mudança no recebimento, que hoje só aceita o domínio do ENSPACE |
| P4 | Quem pode usar qual caixa no nó: toda caixa, ou só as liberadas? É o P902 do card `USEEA43CA28…` | redatora | Com restrição, o Remetente do nó mostra só as liberadas |
| P5 | O domínio se autentica na conta SendGrid do ENSPACE (subusuário por workspace) ou na conta do cliente, pela integração que existe? | dev do back | Na conta do cliente, o workspace sem SendGrid instalado não tem a tela; na do ENSPACE, o ENSPACE cuida da cota e da reputação |
| P6 | A checagem de endereço repetido é global. Com domínio do cliente, ela passa a valer por domínio? | dev do back | `contato@` em 2 escritórios diferentes deixa de colidir |
| P7 | O "Usar Remetente por Domínio" do Modelo de E-mail continua, ou o remetente passa a vir só da caixa? | redatora, dev | Continuando, o nó precisa dizer qual vence: o remetente do modelo ou o do nó |
| P8 | O card `USEEA43CA28…` (caixa como remetente no compositor) e este dividem o envio pela caixa. Saem juntos ou este vem antes? | redatora | Define se a parte do envio pela caixa mora num card só |
