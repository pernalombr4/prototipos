# Briefing: Conectores no catálogo de Apps

## A demanda como ela veio

> tem um card no enspace pedindo pra adicionar cards de 3 ou 4 novas integraçoes na tela de apps do enspace. busque por esse card e faça a prototipaçao disso, considerando a nova tela de integraçoes que ta disponivel em develop
>
> use /investigar-codigo e olhe em tela tambem como está em develop pra só usar a mesmíssima estética, sem mudanças

**O card:** user story "[INTEGRAÇÕES] ENCOURT, HubSpot, QuickBooks e Salesforce no catálogo de Apps", no workspace de desenvolvimento, status To Do, prioridade Alta, criada em 27/11/2026. Pede:

- 1 cartão para cada conector, juntos na categoria "Conectores" (RF001, RF002);
- logo, descrição e a linha "Compatível com" em cada cartão (RF003, RF005);
- o botão "Ver conector" no lugar de "Instalar Integração" (RF004);
- a página do conector com o logo, a descrição completa e "Abrir conector" como única ação, que abre o endereço numa aba nova (RF006 a RF008);
- fora do escopo: instalar, configurar ou mostrar o estado do conector dentro do ENSPACE (RN001).

Perguntas em aberto do card: S1 (os rótulos dos botões são proposta), P1 (quem entrega os logos claro e escuro), P2 (logo do Salesforce e do QuickBooks antes da aprovação nos programas de parceiros) e P3 (Salesforce e QuickBooks entram na 3.4.0 ou com "Em breve"). A P3 foi respondida em 30/11/2026: os 4 conectores entram disponíveis, sem "Em breve".

## Tela em jogo

Configurações › Integrações › Apps (`/workspaces/<ws>/settings/integrations/apps`) e a página de cada integração (`/settings/integrations/<slug>`).

## O que seria sucesso

O administrador encontra os 4 conectores no catálogo, entende o que cada um faz e chega ao site do conector com 2 cliques, sem achar que vai instalar algo dentro do ENSPACE.

## O que a pesquisa de UX já dizia

Procurei em `enspace-ux-research` (índice de temas, `UX_REPORT.md` e o tema `configuracoes-do-sistema`) por "integração", "apps", "catálogo" e "marketplace". Não havia auditoria da tela de Integrações: o relatório cita a aba Integrações só de passagem, como lugar que uma persona não abriu. Nada a herdar.

## O que o develop faz hoje (30/11/2026)

A tela é nova: entrou em develop em 27/11/2026 com a unificação dos provedores de assinatura e dos apps num catálogo só (card USEBF3A09 no código).

**URLs visitadas, no workspace de exploração:**

- `https://develop.enspace.io/workspaces/teste-ux/settings/integrations/apps`
- `https://develop.enspace.io/workspaces/teste-ux/settings/integrations/word_plugin`

**O catálogo, de cima para baixo** ([topo](evidencias/develop-catalogo-topo.jpg), [Canais e Documentos](evidencias/develop-catalogo-canais-e-documentos.jpg), [E-mails e IA](evidencias/develop-catalogo-emails-e-ia.jpg)):

1. Título "Integrações", a descrição e, abaixo, os botões "Como funciona" (tour guiado) e "Credenciais cadastradas".
2. Separador "Assinatura eletrônica" com 5 cartões de provedor: DocuSign, D4Sign, Adobe Acrobat Sign, ClickSign e CertiSign. Cada um com logo, selo "Sem credencial", nome, descrição de 2 linhas, linha de credenciais, selos de capacidade e "Gerenciar".
3. 1 separador por categoria do bootstrap, ordenado pelo nome traduzido: Canais de Mensagem (Whatsapp Twilio), Documentos (Word Plugin), E-mails (Sendgrid), Inteligência Artificial (OpenAI).
4. Cartão de app: logo h-10, selo "Instalada" ou "Não instalada" à direita, nome, descrição de 3 linhas e 1 botão outline no rodapé ("Instalar", "Gerenciar" ou, no Word Plugin, "Utilizar plugin"). O Word Plugin não tem selo de instalação.
5. Grade de 1, 2 e 3 colunas conforme a largura; esqueleto de 6 cartões enquanto carrega; aviso de erro com "Tentar novamente".

**A página do Word Plugin**, o modelo que o card cita ([print](evidencias/develop-word-plugin.jpg)): link "Integrações" com seta para voltar; cartão com logo, nome e o botão "Baixar manifesto (.xml)" à direita; cartão "Sobre" com a descrição inteira. A trilha mostra o nome da integração.

**O que já existe e serve:** a categoria vem do bootstrap (`category`), então "Conectores" entra como mais uma categoria, sem mudar a tela. O Word Plugin já prova o cartão sem selo de instalação e com outro rótulo de botão.

**O que não existe:** nenhuma integração tem link externo; o botão do cartão sempre leva à página da integração dentro do ENSPACE.

### Lido no código (en-space@develop 23ba274c0, 28/11/2026)

- O catálogo junta os provedores do en-signature com o catálogo do bootstrap e agrupa os apps por `category`, ordenando pelo texto traduzido, com "Outros" por último (`SettingsIntegrationsCatalog.vue`).
- O cartão de app escolhe o rótulo do botão por `appCardAction`: "Utilizar plugin" para o Word Plugin, "Instalar" sem instalação e "Gerenciar" com ela (`utils/catalog.ts`).
- O logo vem de `/images/integrations/<slug>[_dark].png`, um arquivo por slug (`utils/display.ts`).
- A página escolhe o botão do topo por `isDownloadOnlyIntegration`: o Word Plugin baixa o manifesto; os outros abrem o formulário de instalação (`SettingsIntegrationsAppPage.vue`).
- O tipo `Integration` já tem `additional_info`; o bootstrap do Word Plugin grava nele a chave `compatibility` (`config/functions/sysConfig/integrations/create.js`, no back).

### Achados da casca (ficam como estão)

- A trilha do catálogo termina em "apps", minúsculo: é o segmento da URL sem rótulo. Na página de uma integração, a trilha mostra o nome.
- O SDK de schemas não tem tipo de integração; o `mocks.ts` espelha o tipo do front.

## A casca da tela, item por item

Copiada do develop em 30/11/2026, a partir da casca do protótipo `timesheet` do mesmo dia ([print do menu](evidencias/develop-menu-integracoes.jpg)).

| Parte | Como está no develop |
|---|---|
| Menu, grupo Membro | Início, Spaceflows, Categorias (abre), Tarefas (abre), Agenda, Relatórios, Knowledge (abre) |
| Menu, grupo Módulos | Assinaturas |
| Menu, grupo Configurações | Visão Geral, Sistema, Estrutura, Gestão de Membros, Interface, E-mails, Integrações (aberta: Apps, Credenciais, Webhooks), Agentes de IA, Logs |
| Menu, grupo Ajuda | Releases, Documentação (externo) |
| Item ativo | Integrações › Apps |
| Barra do topo | menu, voltar, avançar, recarregar, início, trilha com CTRL B e estrela, bandeira, tema, Suporte, sino com 99+, avatar |
| Trilha | teste ux 2 › Configurações › Integrações › apps (ou o nome da integração) |

## Preparo por API

Nenhum. A exploração foi só de leitura, pela tela.

## Rodada 2: a tela do conector e o ambiente dedicado

**O pedido:** na tela do conector, o cliente de ambiente dedicado (um endereço próprio `*.enspace.io`) precisa informar o ambiente dele, e o conector precisa funcionar nesse ambiente. Hoje só funciona no ambiente compartilhado (be.enspace.io).

**A tela no ar (30/11/2026), só leitura, sem login** ([print](evidencias/conector-salesforce-onde-fica.jpg)):

- `https://salesforce.connector.enspace.io`: painel escuro com "Connect. Map. Sync."; cartão "Conecte o Salesforce ao ENSPACE", o que o conector lê e "Nunca apaga nada no Salesforce"; o bloco "Onde fica o seu Salesforce" com Produção, Sandbox (teste) e Domínio próprio (campo `suaempresa.my.salesforce.com`); "Conectar com Salesforce"; o rodapé "Você entra no Salesforce e autoriza. Depois, entra com o seu usuário do ENSPACE.";
- `https://external.integrations.enspace.io` (HubSpot): o mesmo desenho, sem bloco de ambiente;
- nenhuma das 2 pergunta onde fica o ENSPACE.

**O que se mediu, sem login:**

- a configuração pública de cada ambiente traz o endereço da API e o do login: o compartilhado usa `api.leif.enspace.io` e o realm `enspace`; um ambiente dedicado usa `api.<ambiente>.enspace.io` e um realm próprio, no mesmo servidor de login;
- a documentação de arquitetura dos conectores HubSpot, QuickBooks e Salesforce (26/11/2026) diz que eles falam com `api.leif.enspace.io` e com o realm `enspace`, com 1 client de login por conector;
- a documentação do ENCOURT diz que ele já aceita a instância (`api.<instância>.enspace.io`, padrão `api.leif.enspace.io`).
