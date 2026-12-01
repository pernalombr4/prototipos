# Épico: Conectores no catálogo de Apps

**Problema:** os 4 conectores da Enlighten (ENCOURT, HubSpot, QuickBooks e Salesforce) funcionam fora do ENSPACE, e o cliente não encontra nenhum deles em Configurações › Integrações › Apps. Além disso, HubSpot, QuickBooks e Salesforce só conectam a contas do ambiente compartilhado (be.enspace.io): o cliente de ambiente dedicado não consegue usá-los.

**Proposta:** HubSpot, QuickBooks e Salesforce passam a conectar também a um ambiente dedicado, informado pelo cliente na tela do conector. Depois, o catálogo de Apps ganha a aba "Conectores", com 1 card para cada conector; o card abre a página do conector no ENSPACE, e a página abre o site do conector numa aba nova.

**Onde vale:** a tela de conexão do HubSpot, do QuickBooks e do Salesforce, no site de cada conector; Configurações › Integrações › Apps, em todo workspace, e a página de cada conector que abre a partir do card.

**Protótipo:** https://pernalombr4.github.io/prototipos/conectores-no-catalogo-de-apps/. A barra de baixo da tela é a barra do protótipo: "Ir para Conectores" abre a aba Conectores. O botão "Abrir conector" do protótipo abre o site real de cada conector.

**Regra de lançamento:** entra na release 3.4.0, com os 4 conectores disponíveis.

**Fora do escopo:** instalar, configurar ou mostrar o estado do conector dentro do ENSPACE; mudar as integrações que o catálogo já mostra.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Ambiente dedicado nos conectores](parte-1-ambiente-dedicado-nos-conectores.md) | A escolha "Onde fica o seu ENSPACE" na tela do HubSpot, do QuickBooks e do Salesforce, o login e a API do ambiente informado, o aviso de endereço inválido e as contas já conectadas sem mudança | | O catálogo aparece em todo ambiente: sem esta parte, o cliente de ambiente dedicado vê o conector, abre a página dele e não consegue conectar |
| [2. Aba Conectores no catálogo de Apps](parte-2-aba-conectores-no-catalogo.md) | As abas "Integrações" e "Conectores" em Apps, os 4 cards, a página de cada conector e o botão que abre o site dele | 1 | Só pode ir ao ar quando os conectores aceitam o ambiente dedicado |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | Cada conector é instalado e configurado no próprio site; o catálogo do ENSPACE apresenta o conector e abre o site dele. | O administrador conecta o HubSpot em external.integrations.enspace.io, fora do ENSPACE. | Obrigatório |
| RN002 | Cada ambiente do ENSPACE tem endereço, API e login próprios: o compartilhado é be.enspace.io, e cada ambiente dedicado é `<ambiente>.enspace.io`. | Uma conta de suaempresa.enspace.io não entra pelo login de be.enspace.io. | Obrigatório |

## Conectores

| Conector | Descrição | Compatível com | Endereço |
|---|---|---|---|
| ENCOURT | Monitora processos, publicações e intimações dos tribunais e entrega cada captura no ENSPACE, como item de uma categoria ou como execução de um Spaceflow. | Tribunais brasileiros e Domicílio Judicial Eletrônico | https://www.encourt.io |
| HubSpot | Leva o negócio do HubSpot ao ENSPACE como contrato, com empresa, contatos, valores e o PDF do orçamento, e devolve ao negócio o documento assinado, a etapa e o status do contrato. | HubSpot (app do Marketplace) | https://external.integrations.enspace.io |
| QuickBooks | Leva orçamentos, faturas, ordens de compra, contas a pagar, clientes e fornecedores do QuickBooks Online ao ENSPACE e devolve ao registro o arquivo assinado, o status e a nota interna. | QuickBooks Online | https://quickbooks.connector.enspace.io |
| Salesforce | Leva qualquer objeto do Salesforce ao ENSPACE como contrato, com os registros ligados e os arquivos, e devolve ao registro os campos, o documento assinado e o status do contrato. | Salesforce Enterprise, Unlimited, Performance e Developer | https://salesforce.connector.enspace.io |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | Os rótulos "Ver conector", "Abrir conector" e "Conectores" são proposta. | Produtos | O texto da aba e dos botões |
| S2 | O ENCOURT já aceita o endereço de um ambiente dedicado, pela documentação dele; isso não foi conferido na tela. | Time do ENCOURT | O ENCOURT entra na parte 1 |
| P1 | Quem entrega o logo de cada conector, nas versões para tema claro e escuro? | Produtos e design | Os cards da parte 2 esperam os arquivos |
| P2 | O logo do Salesforce e o do QuickBooks podem aparecer antes da aprovação nos programas de parceiros da Salesforce e da Intuit, ainda pendente em 25/11/2026? | Comercial | Os cards mostram o logo ou só o nome do conector |
| P4 | O botão "Abrir conector" leva o endereço do ambiente de onde o membro saiu, para o campo do ambiente chegar preenchido na tela do conector? | Produtos | Um requisito a mais em cada parte |
