# Épico: Feature flags em 3 níveis: ambiente, workspace e usuário

**O que é:** a feature flag do ENSPACE passa a valer em 3 níveis: o ambiente inteiro, cada workspace e cada usuário.
Cada flag tem o valor no ambiente, que chega do admin de ambientes, e 2 chaves que Produtos liga no en-admin, sem
deploy: "Muda por workspace" e "Muda pelo usuário". O admin também guarda o tipo da flag, as datas do lançamento e o
prazo de tirar a flag do código. O timesheet é a 1ª funcionalidade que entra no ar atrás de uma flag. Tudo aqui é
back-end novo e tela nova no admin.

**Onde vale:** o en-admin de cada ambiente (Product › Features: a lista de flags e a tela da flag; a tela do
workspace); a leitura das flags pelo front e pelo back; a tela de funcionalidades do usuário.

**Protótipo:** https://pernalombr4.github.io/prototipos/admin-feature-flags/, aprovado em 04/12/2026. O protótipo mostra os
textos em português, inglês e espanhol, pelo seletor de idioma.

**Admin de ambientes:** um admin acima do en-admin de cada ambiente, que ainda não existe e cujo escopo não está
neste épico. É nele que se definem o valor no ambiente e a data em que a flag liga. Até ele existir, o time de
desenvolvimento controla os 2 por código ou pela configuração de cada ambiente.

**Fora do escopo:**
- o admin de ambientes;
- as notificações do lançamento (aviso ao cliente, data obrigatória, prazo vencido para a engenharia): o tipo e as
  datas existem para alimentá-las depois;
- os recursos por plano (o registro de recursos que o plano do workspace libera): é outro controle, que continua
  como está;
- ligar por cargo, por percentual de usuários ou por atributo do workspace;
- tirar do código a flag de uma funcionalidade já lançada: é trabalho de cada funcionalidade;
- criar a flag de cada funcionalidade (a do timesheet entra nos cards do timesheet).

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Regra dos 3 níveis no servidor](parte-1-regra-dos-3-niveis.md) | As 3 regras de cada flag, a lista de workspaces, a ordem de decisão do valor, a migração das flags de hoje e a leitura pelo front e pelo back | | É a base: as outras partes gravam e mostram o que esta regra decide |
| [2. Configurar a flag no admin](parte-2-configurar-no-admin.md) | "Quem pode mudar" no formulário da flag, a confirmação ao salvar e a aba Workspaces | 1 | Sem a tela, Produtos não muda a flag sem dev |
| [3. Lista de flags](parte-3-lista-de-flags.md) | As colunas Ambiente, Níveis, Workspaces e Porte, com filtro, e a ajuda de cada coluna | 1 | Mostra o que a parte 1 guarda; se entrega junto ou depois da 2 |
| [4. Tela de funcionalidades e troca de workspace](parte-4-tela-de-funcionalidades-e-troca-de-workspace.md) | Só a flag que muda pelo usuário aparece com chave para ele, e o front lê as flags de novo ao trocar de workspace | 1 | Muda o que o usuário vê hoje; se entrega depois da regra, sem esperar o admin |
| [5. Histórico da flag](parte-5-historico-da-flag.md) | A linha do tempo de quem mudou o quê e quando, com "Ver o histórico" por workspace | 1 e 2 | Lê o que as partes 1 e 2 gravam |
| [6. Valor e data do admin de ambientes](parte-6-valor-e-data-do-admin-de-ambientes.md) | O en-admin recebe e mostra o valor no ambiente e a data em que a flag liga, e a flag liga sozinha na data | 1 e 2 | Depende do admin de ambientes; até lá, o dev controla por código |
| [7. Aba Features do workspace](parte-7-aba-features-do-workspace.md) | A tela do workspace lista e controla as flags em que o workspace está na lista | 1 e 2 | É o mesmo controle da aba Workspaces, pelo lado do workspace |
| [8. Lançamento e saída do código](parte-8-lancamento-e-saida-do-codigo.md) | O tipo da flag, as datas da trilha, o prazo de remoção na lista e a flag fora do código só para leitura | 2 e 3 | O timesheet não precisa dela para sair; fica por último |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O valor de cada nível de uma flag vale só no ambiente em que foi gravado. | Ligar a flag do timesheet para o workspace `enspace-interno` no admin de develop não liga a flag em produção. | Obrigatório |
| RN902 | Cada flag tem 3 regras: o valor no ambiente (Ligada ou Desligada), se muda por workspace (sim ou não) e se muda pelo usuário (sim ou não). A combinação das 2 últimas tem 1 nome, entre 4: "Só o ambiente", "Ambiente e workspace", "Ambiente e usuário" e "Ambiente, workspace e usuário". | O timesheet nasce Desligada, "Ambiente e workspace"; no lançamento, o admin de ambientes o passa a Ligada. | Obrigatório |
| RN903 | O valor da flag para 1 usuário num workspace sai da ordem da tabela RN903 abaixo. | Ver a tabela RN903.1 a RN903.5. | Obrigatório |
| RN904 | Toda flag nova nasce com o valor no ambiente Desligada e sem workspace na lista. | O deploy que traz o código do timesheet cria a flag desligada: nenhum cliente vê o timesheet. | Obrigatório |
| RN905 | O deploy mantém as regras, a lista de workspaces e as preferências de uma flag que já existe. | Produtos liga a flag para 3 workspaces; o deploy seguinte mantém os 3. | Obrigatório |
| RN906 | Quem tem acesso à seção Product do en-admin muda "Quem pode mudar", o valor inicial para o usuário, a lista de workspaces e o valor forçado, sem permissão própria para cada um. Ser owner de um workspace não dá esse acesso. | O owner de um workspace de cliente não liga a flag do timesheet para o próprio workspace. | Obrigatório |
| RN907 | Cada flag tem 1 porte, entre 3: "Grande", "Média" e "Pequena", que diz o tamanho da funcionalidade atrás dela. | O timesheet é "Grande"; a troca de um rótulo de botão é "Pequena". | Obrigatório |
| RN908 | A lista de workspaces existe só enquanto a flag muda por workspace. Desligar "Muda por workspace" tira da lista cada workspace dela. | Produtos troca o timesheet para "Só o ambiente"; Cliente Piloto e ENSPACE Interno saem da lista e passam a seguir o valor no ambiente. | Obrigatório |
| RN909 | O usuário só escolhe onde a base (RN903.2 e RN903.3) é Ligada. Onde a base é Desligada, a funcionalidade não aparece para o usuário, nem na tela de funcionalidades. | Flag Desligada no ambiente, "Ambiente, workspace e usuário", com `cliente-piloto` ligado na lista: só os membros de `cliente-piloto` escolhem. | Obrigatório |
| RN910 | O valor no ambiente e a data em que a flag liga no ambiente são definidos no admin de ambientes e chegam ao en-admin de cada ambiente. O en-admin mostra os 2 e não os edita. | O admin de ambientes liga o timesheet em produção; o en-admin de produção passa a mostrar "Ligada", com a origem "Admin de ambientes". | Obrigatório |
| RN914 | As escolhas dos usuários e o valor inicial ficam guardados quando "Muda pelo usuário" desliga e voltam a valer quando a chave liga de novo. | Produtos desliga e religa "Muda pelo usuário" no timesheet; Caio, que tinha desligado, continua com a flag desligada. | Obrigatório |

**RN903, a ordem de decisão** (o valor que o usuário recebe no workspace em que está):

| Linha | Se... | O valor é |
|---|---|---|
| RN903.1 | o admin forçou um valor para o usuário | o valor forçado |
| RN903.2 | (sempre) | a base é o valor no ambiente |
| RN903.3 | a flag muda por workspace e o workspace está na lista | a base passa a ser o valor do workspace na lista (Ligada ou Desligada) |
| RN903.4 | a flag muda pelo usuário e a base é Ligada | a escolha do usuário; sem escolha, o valor inicial para o usuário |
| RN903.5 | nenhuma linha acima decidiu | a base |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o padrão do admin, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte do Lab cobre a mudança da tela de funcionalidades antes do lançamento. |

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Ambiente | Uma instalação do ENSPACE, com o próprio en-admin: develop ou produção | |
| Admin de ambientes | O admin acima do en-admin de cada ambiente, onde se definem o valor no ambiente e a data de ligar | "Admin de ambientes" |
| Valor no ambiente | O valor da flag para todos no ambiente, Ligada ou Desligada | "Valor no ambiente", coluna "Ambiente" |
| Níveis | Os níveis que podem mudar o valor no ambiente: o workspace e o usuário | "Quem pode mudar", coluna "Níveis" |
| Lista de workspaces | Os workspaces com valor próprio na flag, Ligada ou Desligada | Aba "Workspaces" |
| Valor forçado | O valor que o admin grava para 1 usuário, que o usuário não troca | aba "Preferências" |
| Porte | O tamanho da funcionalidade atrás da flag, entre os 3 da RN907 | "Porte" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | O valor forçado vence todos os níveis (RN903.1), também o valor no ambiente Desligada e a flag "Só o ambiente": quem força é Produtos, e "ninguém sobrescreve" fala do cliente e do usuário. | Produtos | Com "Desligada vence o forçado", o forçado só vale com a base Ligada |
| P1 | O valor do workspace na lista também aparece para o owner do workspace, em algum lugar do produto? | Produtos | Tela nova no workspace, fora deste épico |
