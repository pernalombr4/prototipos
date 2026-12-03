# Épico: Feature flags em 3 níveis: ambiente, workspace e usuário

**O que é:** a feature flag do ENSPACE passa a ligar e desligar uma funcionalidade em 3 níveis: no ambiente inteiro, em
cada workspace e para cada usuário. Hoje ela liga só usuário a usuário, pela tela de funcionalidades beta ou pelo admin.
Com os 3 níveis, Produtos liga a funcionalidade no admin, sem deploy: primeiro no workspace interno, depois nos
workspaces-piloto e, na data do lançamento, para todos. O timesheet é a 1ª funcionalidade que entra no ar atrás de uma
flag. Tudo aqui é back-end novo e tela nova no admin.

**Onde vale:** o admin do ENSPACE (Produto › Features, a tela da flag e a lista de flags); a leitura das flags pelo
front e pelo back; a tela de funcionalidades beta do usuário.

**Fora do escopo:**
- os recursos por plano (o registro de recursos que o plano do workspace libera): é outro controle, que continua como está;
- ligar por cargo, por percentual de usuários ou por atributo do workspace;
- tirar do código a flag de uma funcionalidade já lançada: é trabalho de cada funcionalidade;
- criar a flag de cada funcionalidade (a do timesheet entra nos cards do timesheet).

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Regra dos 3 níveis no servidor](parte-1-regra-dos-3-niveis.md) | Os estados do ambiente, o porte, a lista de workspaces, a ordem de decisão, a migração das flags de hoje e a consulta do front e do back pelo workspace | | É a base: as outras partes gravam e mostram o que esta regra decide |
| [2. Configurar no admin](parte-2-configurar-no-admin.md) | O estado do ambiente e o porte no formulário da flag, a aba Workspaces e a lista de flags com o estado e o porte, filtrável | 1 | Sem a tela, Produtos não liga a flag sem dev |
| [3. Tela de funcionalidades beta e troca de workspace](parte-3-tela-beta-e-troca-de-workspace.md) | Só a flag em Beta aparece com chave para o usuário, e o front lê as flags de novo ao trocar de workspace | 1 | Muda o que o usuário vê hoje; se entrega depois da regra, sem esperar o admin |
| [4. Histórico da flag](parte-4-historico-da-flag.md) | Quem mudou cada nível, o quê e quando, na tela da flag | 1 e 2 | Lê o que as partes 1 e 2 gravam |
| [5. Data de virada](parte-5-data-de-virada.md) | A flag passa a "Ligada para todos" sozinha, na data e na hora marcadas no admin | 1 e 2 | Sem ela, Produtos liga para todos à mão no dia; fica por último |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O estado de cada nível de uma flag vale só no ambiente em que foi gravado. | Ligar a flag do timesheet para o workspace `produtos` no admin de develop não liga a flag em produção. | Obrigatório |
| RN902 | Cada flag tem 1 estado no ambiente, entre 4: "Desligada", "Por workspace", "Beta" e "Ligada para todos". | A flag do timesheet nasce "Desligada", passa a "Por workspace" para o teste interno e a "Ligada para todos" no lançamento. | Obrigatório |
| RN903 | A 1ª linha da tabela abaixo que se aplica decide o valor da flag para 1 usuário num workspace. | Ver a tabela RN903.1 a RN903.6. | Obrigatório |
| RN904 | Toda flag nova nasce "Desligada", sem workspace na lista. | O deploy que traz o código do timesheet cria a flag desligada: nenhum cliente vê o timesheet. | Obrigatório |
| RN905 | O deploy mantém o estado, a lista de workspaces e as preferências de uma flag que já existe. | Produtos liga a flag para 3 workspaces; o deploy seguinte mantém os 3. | Obrigatório |
| RN906 | Só a equipe com acesso ao admin muda o estado, a lista de workspaces e o valor forçado de um usuário. | O owner de um workspace de cliente não liga a flag do timesheet para o próprio workspace. | Obrigatório |
| RN907 | Cada flag tem 1 porte, entre 3: "Grande", "Média" e "Pequena", que diz o tamanho da funcionalidade atrás dela. | O timesheet é "Grande"; a troca de um rótulo de botão é "Pequena". | Obrigatório |

**RN903, a ordem de decisão** (o valor que o usuário recebe no workspace em que está):

| Linha | Se... | O valor é |
|---|---|---|
| RN903.1 | o estado no ambiente é "Desligada" | desligada, para todos |
| RN903.2 | o admin forçou um valor para o usuário | o valor forçado |
| RN903.3 | o workspace está na lista da flag | o estado do workspace na lista (ligada ou desligada), para todo membro dele |
| RN903.4 | o estado no ambiente é "Ligada para todos" | ligada, mesmo para quem desligou na tela beta antes |
| RN903.5 | o estado no ambiente é "Beta" | a escolha do usuário na tela beta; sem escolha, o valor padrão da flag |
| RN903.6 | o estado no ambiente é "Por workspace" | desligada |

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
| Documentação | A documentação de suporte do Lab cobre a mudança da tela de funcionalidades beta antes do lançamento. |

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Ambiente | Uma instalação do ENSPACE, com o próprio admin: develop ou produção | |
| Estado no ambiente | O valor da flag para todos no ambiente, entre os 4 da RN902 | "Estado no ambiente" |
| Lista de workspaces | Os workspaces com estado próprio na flag, ligada ou desligada | Aba "Workspaces" |
| Valor forçado | O valor que o admin grava para 1 usuário, que o usuário não troca | "Forçado" |
| Porte | O tamanho da funcionalidade atrás da flag, entre os 3 da RN907 | "Porte" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | O valor forçado do usuário (RN903.2) vence a lista de workspaces (RN903.3): é o mais específico, como na flag de hoje, em que o forçado vence a escolha do usuário. | Produtos | Com o workspace acima do forçado, desligar a flag num workspace desliga também quem foi forçado nele |
| S2 | "Ligada para todos" tira a flag da tela de funcionalidades beta, e "Beta" é o comportamento de hoje. | Produtos | Se "Ligada para todos" mantiver a chave, quem desligou continua podendo desligar |
| P1 | O estado do workspace na lista também aparece para o owner do workspace, em algum lugar do produto? | Produtos | Tela nova no workspace, fora deste épico |
