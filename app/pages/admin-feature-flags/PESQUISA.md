# Pesquisa: feature flags em 3 níveis no admin

Data: 2026-12-02.

Fase 3 do protótipo `admin-feature-flags`: como produtos de mercado e ferramentas de feature flag resolvem os
pontos da proposta (estado no ambiente, alvo por workspace, confirmação de mudança perigosa, histórico, virada
agendada, porte da flag e flags de um tenant).

**Fontes:** só documentação pública, central de ajuda e código aberto (Twenty, no GitHub `twentyhq/twenty`).
Nenhuma conta criada e nenhum login feito. A exploração por dentro, com conta, ficou de fora porque pede o sim da
redatora (`AGENTE_PESQUISA_MERCADO.md`, "Explorar o produto por dentro").

**Sem print:** pesquisa só por documentação e código.

## Resumo para o desenho

| Ponto da proposta | Quem já faz | Como |
|---|---|---|
| Estado no ambiente | LaunchDarkly, Unleash, GrowthBook, Flagsmith | Liga e desliga por ambiente; desligado no ambiente ignora toda regra |
| Lista de tenants por flag | GrowthBook, LaunchDarkly, PostHog, Twenty | Lista de IDs reutilizável (GrowthBook), segmento de organizações (LaunchDarkly), condição por grupo (PostHog), chave por workspace (Twenty) |
| Beta em que o usuário escolhe | ClickUp, monday.com, PostHog, Twenty | Página "Labs" com 1 chave por funcionalidade |
| Confirmação de mudança perigosa | LaunchDarkly, PostHog | Digitar o nome do ambiente; diálogo ao promover para todos |
| Histórico | LaunchDarkly, Unleash, PostHog, Flagsmith | Log com quem, quando, ambiente e diff antes/depois, com filtros |
| Virada agendada | LaunchDarkly, PostHog, Unleash, Flagsmith, GrowthBook | Data, hora e fuso; lista de mudanças pendentes |
| Tipo ou porte da flag | Unleash, LaunchDarkly | Tipo com vida útil esperada (Unleash); temporária ou permanente (LaunchDarkly); tags; filtro por tipo |
| Flags de um tenant | Twenty | Aba "Feature Flags" na tela do workspace, no admin |

---

## Notion

**Como resolve**

1. Não há página de funcionalidades beta para o dono do workspace na documentação pública.
2. O beta das novas abas do app desktop chega pela versão do app: a pessoa atualiza, reinicia e a novidade aparece.
3. A página do beta diz que não há o que ligar e não há como voltar ao modo anterior.
4. Integrações em teste levam o rótulo "(beta)" no nome, na central de ajuda.
5. O dono da organização abre cada workspace no console da organização e ajusta as funcionalidades ligadas nele.

**De onde:** https://www.notion.com/help/new-tabs-in-the-notion-desktop-app,
https://www.notion.com/help/guides/everything-about-setting-up-and-managing-an-organization-in-notion

**Serve para o ENSPACE**
- Rótulo "Beta" no nome da funcionalidade: o usuário sabe que é teste sem abrir outra tela.
- Console da organização que liga funcionalidade por workspace: confirma que o nível workspace existe em SaaS grande.

**Não serve**
- Beta sem chave de saída: o ENSPACE já deixa o usuário ligar e desligar, e a proposta mantém isso.
- Liberação por versão do app: o ENSPACE é web, sem versão instalada.

## Twenty CRM (código aberto)

**Como resolve, no painel admin** (leitura do código em `twentyhq/twenty`, ramo principal em 2026-12-02)

1. O admin do servidor abre Settings > Admin Panel e busca o workspace.
2. A tela do workspace tem abas: Info, Billing, Members, Feature Flags e Chats.
3. A aba Feature Flags só aparece para quem tem a permissão de gerenciar flags.
4. A aba lista todas as flags do workspace numa tabela de 3 colunas: nome, descrição e uma chave liga/desliga.
5. O admin vira a chave. A tela muda na hora, sem confirmação, e grava pela mutação `updateWorkspaceFeatureFlag`.
6. Se a gravação falha, a chave volta ao valor anterior e um aviso de erro aparece.
7. O valor mora numa tabela `featureFlag` com 1 linha por par chave e workspace. Não há valor de ambiente nem de
   usuário: o nível único é o workspace.
8. Para virar a flag em muitos workspaces de uma vez, existe um comando de terminal `feature-flag:update`: 1
   workspace, um lote ou todos, com modo de teste (`--dry-run`) que só registra o que faria.

**Como resolve, para o cliente (Lab)**

1. Parte das flags é marcada como pública no código, com nome, descrição, ícone e imagem opcional.
2. O administrador do workspace abre Settings > Lab e vê essas flags em cartões, cada um com uma chave.
3. Ao virar a chave, a flag muda para o workspace inteiro, não só para a pessoa.
4. O painel admin mostra a mesma flag com o mesmo nome e descrição do Lab.

**De onde:**
- `packages/twenty-front/src/pages/settings/admin-panel/SettingsAdminWorkspaceDetail.tsx`
- `packages/twenty-front/src/modules/settings/admin-panel/constants/SettingsAdminFeatureFlagMetadata.ts`
- `packages/twenty-front/src/modules/settings/lab/components/SettingsLabContent.tsx`
- `packages/twenty-server/src/engine/core-modules/feature-flag/feature-flag.entity.ts`
- `packages/twenty-server/src/engine/core-modules/feature-flag/constants/public-feature-flag.const.ts`
- `packages/twenty-server/src/database/commands/update-feature-flag.command.ts`
- `packages/twenty-docs/developers/contribute/capabilities/backend-development/feature-flags.mdx`

**Serve para o ENSPACE**
- Aba de flags dentro da tela do tenant no admin: é o item "na tela do tenant, a lista das flags em que ele está".
- Nome legível e descrição de 1 frase por flag, iguais no admin e na tela do cliente.
- Comentário no código com data de remoção da flag temporária: indício de que a flag tem prazo, que o ENSPACE pode
  tornar campo.
- Virada em lote com modo de teste: base para "Ligada para todos" mostrar antes quantos workspaces e usuários mudam.

**Não serve**
- Chave sem confirmação e sem histórico: o próprio Twenty não registra quem virou a flag.
- Sem nível de ambiente: virar para todos só pelo terminal, fora da tela.
- O Lab liga para o workspace inteiro; no ENSPACE o beta é escolha de cada usuário.

## ClickUp

**Como resolve**

1. A pessoa abre My Settings e entra no ClickUp Labs.
2. Escolhe o nível: Beta (mais estável) ou Alpha (mais cedo, menos acabado). Troca quando quiser.
3. Entrar liga os experimentos do nível. Cada experimento tem a própria chave.
4. A mudança vale depois de recarregar a página.
5. Experimento novo do nível liga sozinho para quem já está no Labs.
6. A escolha vale só para a pessoa e acompanha a conta em todo workspace onde o Labs está disponível.
7. A disponibilidade varia por workspace. A página não descreve controle do administrador.

**De onde:** https://clickup.com/labs

**Serve para o ENSPACE**
- Beta como escolha pessoal, com chave por funcionalidade: é o modelo da tela de funcionalidades beta do ENSPACE e
  do estado "Beta (o usuário escolhe)".
- "A disponibilidade varia por workspace": confirma a soma de nível workspace com escolha do usuário.

**Não serve**
- 2 níveis de maturidade (Alpha e Beta) para o usuário: a proposta tem 1 só, e o porte da flag é outra coisa.
- Sem visão de administrador: não ajuda a desenhar a tela do admin.

## monday.com

**Como resolve**

1. A pessoa clica na foto do perfil e abre monday.labs.
2. Cada funcionalidade em teste tem um botão Activate.
3. Cada usuário ativa na própria conta; ativar não liga para os colegas.
4. O administrador decide quem pode usar o monday.labs por uma permissão de conta.
5. Parte dos betas é fechada: o cliente pede acesso ao suporte, com o ID da conta, e a monday libera para aquela conta.
6. Funcionalidade em alpha pode sair do Labs sem aviso na tela.

**De onde:** https://support.monday.com/hc/en-us/articles/360002138760-What-is-monday-labs-,
https://support.monday.com/hc/en-us/articles/360003457320-Account-permissions

**Serve para o ENSPACE**
- Beta fechado liberado por conta a pedido do suporte: é o estado "Por workspace", operado por quem atende o cliente.
- Permissão que controla quem vê o Labs: reforça que o nível workspace limita o que o usuário pode escolher.

**Não serve**
- Funcionalidade que some do Labs sem aviso: o ENSPACE precisa do histórico para explicar ao cliente.

## Pipefy

**Como resolve**

1. O Admin Panel abre pelo menu do perfil, para super admin e admin da empresa.
2. A página do painel novo leva "(Alpha)" no título e avisa que não está disponível para todos.
3. Betas maiores entram por convite: a Pipefy chama clientes para um programa de teste de 2 funcionalidades.
4. A documentação pública não mostra chave de beta para o administrador nem para o usuário.

**De onde:** https://help.pipefy.com/en/articles/9532592-admin-panel-alpha,
https://community.pipefy.com/news-and-announcements-49/guest-permission-and-request-area-beta-program-1587

**Serve para o ENSPACE**
- Beta por convite de empresa: é o estado "Por workspace" com a lista mantida pelo time.
- Rótulo de fase no título da tela.

**Não serve**
- Sem tela pública de controle: não há passo a passo de administração para copiar.

## LaunchDarkly

**Como resolve o estado no ambiente**
1. A lista de flags mostra, por ambiente, se a flag está On ou Off e quantas avaliações teve.
2. Uma barra mostra a fatia de contextos que recebe cada valor.

**Como alveja tenant**
1. Os contextos têm tipo: usuário, organização ou outro que o time cria.
2. A flag mira contextos pela chave (alvo individual) ou por segmento.
3. A documentação recomenda alvo individual só para poucos contextos e segmento para grupos maiores, como contas de
   um plano.

**Como confirma mudança perigosa**
1. O ambiente pode exigir confirmação: ao salvar, a pessoa digita o nome ou a chave do ambiente.
2. Com aprovação ligada, virar a flag na lista abre um pedido de aprovação em vez de aplicar.

**Como mostra o histórico**
1. Um ícone de relógio em qualquer página abre o Change history, já filtrado pela página de origem.
2. Cada entrada mostra quem mudou, o recurso, o ambiente, a data, a lista de mudanças e o diff antes/depois.
3. Filtros: recurso, projeto, ambiente e ação. Cada entrada e cada filtro têm link para compartilhar.

**Como agenda**
1. Na aba Targeting, a pessoa faz a mudança e clica em Review and save.
2. Clica no calendário e escolhe data, hora e fuso.
3. Escreve um comentário e confirma digitando o nome do ambiente.
4. Clica em Schedule changes. A mudança fica no painel de mudanças pendentes.

**Como marca tipo e tamanho**
1. Toda flag é temporária ou permanente.
2. A lista filtra por tipo, tags, responsável, ciclo de vida (ativa, pronta para tirar do código, pronta para
   arquivar, arquivada, obsoleta) e data de criação.
3. O menu Display mostra ou esconde colunas: chave, descrição, responsável, tags e data de criação.

**De onde:** https://launchdarkly.com/docs/home/flags/list,
https://launchdarkly.com/docs/home/releases/confirmation,
https://launchdarkly.com/docs/home/releases/scheduled-changes-create,
https://launchdarkly.com/docs/home/releases/change-history,
https://launchdarkly.com/docs/home/flags/context-kinds

**Serve para o ENSPACE**
- Digitar o nome para confirmar: modelo para "Ligada para todos" e "Desligada".
- Filtro por tipo e colunas que se escondem: a coluna Porte entra como filtro e coluna, no mesmo padrão.
- Fuso explícito no agendamento, ao lado da data e da hora.
- Histórico com diff e filtro por ambiente: base para o filtro por nível.

**Não serve**
- Segmento com regra de atributo: o ENSPACE precisa de lista explícita de workspaces, sem montar regra.
- Fluxo de aprovação com revisor: o admin do ENSPACE é um time pequeno; a confirmação basta.

## Unleash

**Como resolve o estado no ambiente**
1. Cada flag tem estratégias de ativação próprias em cada ambiente.
2. A flag só liga num ambiente quando tem pelo menos 1 estratégia ali.
3. Várias estratégias somam com "ou": basta 1 passar.

**Como marca tipo e tamanho**
1. Toda flag tem 1 de 5 tipos, cada um com vida útil esperada:
   - lançamento (release): 40 dias;
   - experimento: 40 dias;
   - operacional: 7 dias;
   - interruptor de emergência (kill switch): permanente;
   - permissão: permanente.
2. O administrador muda a vida útil padrão de cada tipo em Configure > Feature flag types.
3. Passado o prazo do tipo, a flag ganha a marca "potencialmente velha" (potentially stale), sozinha.
4. Tags com tipo e cor agrupam por time, produto ou função. A busca e a API filtram por tag e por estado em cada
   ambiente.

**Como confirma e agenda**
1. Pedido de mudança (change request) se liga por ambiente, com até 10 aprovações.
2. Aprovado, o pedido pode ser agendado para uma janela de manutenção.
3. A mudança agendada pode ser reagendada, aplicada já ou rejeitada, mas não editada.
4. Ela fica suspensa se a flag for arquivada ou a regra mudar antes da hora.

**Como mostra o histórico**
1. Log geral em Admin settings > Event log, com filtro por data, tipo de evento, projeto, flag e usuário.
2. Log por flag numa aba da própria flag.
3. Cada evento guarda quem, quando, o estado novo e o anterior. Exporta em CSV ou JSON.

**De onde:** https://docs.getunleash.io/concepts/feature-flags,
https://docs.getunleash.io/concepts/change-requests,
https://docs.getunleash.io/concepts/events,
https://docs.getunleash.io/reference/api/unleash/search-features

**Serve para o ENSPACE**
- Tipo com vida útil e aviso automático de flag velha: o porte (Grande, Média, Pequena) pode trazer prazo esperado
  e o mesmo aviso.
- Log por flag e log geral com filtros: o histórico da proposta cabe nos 2 lugares.
- Mudança agendada que se suspende quando a flag muda antes da hora: regra para a virada agendada.

**Não serve**
- Tipos pelo propósito técnico (experimento, operacional): o porte do ENSPACE mede o tamanho da entrega, não o
  propósito. Os 2 eixos podem coexistir, mas o tipo do Unleash não substitui o porte.
- Estratégia por porcentagem: fora do escopo da proposta.

## PostHog

**Como resolve o beta que o usuário escolhe (Early access)**
1. O time cria a funcionalidade em Early Access Management; o PostHog cria a flag ligada a ela.
2. A funcionalidade passa por fases: rascunho, conceito, alfa, beta e disponível para todos (GA).
3. No conceito, o usuário se inscreve mas a flag fica desligada. Em alfa e beta, a flag liga para quem se inscreveu.
4. A escolha do usuário vence as outras condições da flag.
5. O admin busca um usuário na tela da funcionalidade e o inscreve ou retira à mão.
6. Ao promover para GA, um diálogo de confirmação pergunta se libera para todos, inclusive quem saiu.
7. Depois do GA, a funcionalidade não se edita mais.

**Como alveja tenant**
1. Cada condição escolhe se casa por usuário ou por grupo (empresa, por exemplo).
2. O exemplo da documentação garante 1 empresa a 100% e, noutra condição, 10% dos usuários.
3. Todos os usuários do mesmo grupo recebem o mesmo valor.

**Como agenda**
1. Aba Schedule da flag: tipo de mudança (status, condição ou variantes), data e hora.
2. Repetição opcional, com presets de horário comercial.
3. O fuso é o do projeto; sem fuso, vale UTC.
4. A aba lista as mudanças ativas e futuras e, abaixo, o histórico das que já rodaram.

**Como mostra o histórico**
1. Aba History na flag, com quem e quando.
2. Na lista de flags, um painel lateral mostra a atividade de todas as flags.

**De onde:** https://posthog.com/docs/feature-flags/early-access-feature-management,
https://posthog.com/docs/feature-flags/scheduled-flag-changes,
https://posthog.com/docs/feature-flags/user-and-group-targeting,
https://posthog.com/docs/settings/activity-logs

**Serve para o ENSPACE**
- Inscrição do usuário que vence as outras regras: igual à ordem da proposta (valor forçado do usuário antes do
  workspace).
- Diálogo de promoção que pergunta o destino de quem saiu: a virada para "Ligada para todos" precisa dizer o que
  acontece com quem desligou no beta.
- Lista de agendamentos dentro da flag, com futuros e passados separados.

**Não serve**
- Fuso do projeto inteiro: o admin do ENSPACE atende clientes em mais de 1 fuso; o fuso vai no campo.
- Funcionalidade travada depois do GA: o ENSPACE precisa poder desligar de novo.

## GrowthBook

**Como resolve**
1. Cada flag liga ou desliga por ambiente. Desligada num ambiente, sai da resposta da API e ignora toda regra.
2. Grupos salvos guardam listas de IDs (digitadas ou por CSV) ou condições de atributo, e se reutilizam em várias
   flags.
3. Para mirar empresas, a lista usa um atributo marcado como identificador de empresa.
4. Toda edição vira rascunho; vai ao ar ao publicar. Pode exigir aprovação (plano Enterprise).
5. Guarda o histórico de todas as versões e reverte para uma anterior.
6. Qualquer regra pode ligar ou desligar numa data e hora.

**De onde:** https://docs.growthbook.io/features/targeting,
https://docs.growthbook.io/features/rules,
https://docs.growthbook.io/features/environments

**Serve para o ENSPACE**
- Desligada no ambiente vence tudo: é a primeira regra da ordem de decisão da proposta.
- Lista de IDs de empresa com adicionar e remover: modelo para a lista de workspaces com busca.

**Não serve**
- Rascunho e publicação para toda edição: pesa demais para virar 1 workspace.

## Flagsmith

**Como resolve**
1. Cada flag tem um valor padrão por ambiente.
2. Segmentos sobrescrevem o padrão; vários segmentos se avaliam de cima para baixo e vence o primeiro que casa.
3. A sobrescrita por identidade (usuário) vence a do segmento.
4. O admin abre a página de usuários, acha a identidade e muda a flag só para ela.
5. Com pedido de mudança ligado, mudar o padrão do ambiente ou um segmento exige pedido; a sobrescrita por usuário
   aplica na hora.
6. O pedido de mudança pode levar data e hora para entrar no ar.
7. O log de auditoria registra mudanças de segmento, de identidade e de pedido.

**De onde:** https://docs.flagsmith.com/managing-identities/,
https://docs.flagsmith.com/advanced-use/change-requests,
https://docs.flagsmith.com/system-administration/audit-logs

**Serve para o ENSPACE**
- 3 níveis com a mesma ordem da proposta: usuário vence segmento, que vence o ambiente.
- Confirmação forte para o nível ambiente e aplicação direta para o usuário: a proposta pede confirmação só em
  "Ligada para todos" e "Desligada".

**Não serve**
- O "desligado no ambiente vence tudo" da proposta não existe no Flagsmith: lá o usuário pode sobrescrever o
  ambiente. O ENSPACE precisa explicar essa diferença na tela.

---

## O padrão que todos seguem

1. **O estado no ambiente aparece na lista**, na própria linha da flag, sem abrir a flag (LaunchDarkly, Unleash,
   GrowthBook).
2. **Desligar no ambiente corta tudo** nos produtos de flag com interruptor de ambiente (GrowthBook, LaunchDarkly);
   abaixo dele, o mais específico vence (Flagsmith, PostHog).
3. **Tipo ou prazo da flag é campo, com filtro na lista**: temporária ou permanente (LaunchDarkly), 5 tipos com vida
   útil (Unleash), e tags livres nos 2. Flag que passa do prazo ganha marca automática.
4. **Mudança no nível amplo pede mais atrito que no nível estreito**: digitar o nome do ambiente ou pedir aprovação
   para o ambiente; sobrescrita de usuário aplica na hora (LaunchDarkly, Flagsmith, PostHog).
5. **Histórico com quem, quando, onde e o antes e depois**, em 2 lugares: dentro da flag e num log geral com filtros
   (LaunchDarkly, Unleash, PostHog).
6. **Agendamento com data, hora e fuso**, e a lista de pendentes dentro da flag (LaunchDarkly, PostHog).
7. **Tenant é alvo por lista de IDs ou por grupo**, nunca por regra que o admin monta à mão para 1 cliente
   (GrowthBook, LaunchDarkly, PostHog, Twenty).
8. **Beta escolhido pelo usuário vive numa página "Labs"** com 1 chave por funcionalidade, nome e descrição curta
   (ClickUp, monday.com, Twenty).

## Rodada 11 · 2026-12-04: o histórico da flag como linha do tempo

Pedido da redatora: a aba Histórico com cara de histórico, uma linha do tempo das ações. Fontes: documentação
pública, consultada em 2026-12-04.

| Produto | Como mostra o histórico de 1 flag |
|---|---|
| LaunchDarkly | "Change history" de 1 ambiente por vez, com a troca de ambiente no topo; cada entrada traz o recurso, o ambiente, a data, a lista do que mudou e o antes e depois; volta a flag a uma versão anterior. ([doc](https://launchdarkly.com/docs/home/releases/change-history)) |
| Unleash | Linha do tempo de eventos com filtro por ambiente; os eventos próximos no tempo se agrupam, e o detalhe aparece ao passar o mouse. O Event log, à parte, filtra por data, tipo, projeto, flag e usuário e exporta. ([eventos](https://docs.getunleash.io/concepts/events), [event log](https://docs.getunleash.io/reference/event-log)) |
| PostHog | Aba History dentro da flag, com quem e quando; o activity log geral fica nas configurações. ([doc](https://posthog.com/docs/settings/activity-logs)) |
| GrowthBook | Log geral em Settings, com as mudanças de flags, experimentos e configurações; exporta. ([doc](https://docs.growthbook.io/account/audit-logs.md)) |
| Flagsmith | Audit log filtrável, com webhook para mandar os eventos para fora. ([doc](https://docs.flagsmith.com/system-administration/audit-logs)) |

O que vai para o desenho:
1. **1 linha do tempo por flag, com filtro**, não 1 por aba: nenhum dos 5 repete o histórico em cada aba.
2. **Ação em lote vira 1 evento**, como o agrupamento do Unleash.
3. **O antes e depois fica embaixo da frase**, como o diff do LaunchDarkly, só nas mudanças de campo.
4. **O recorte por workspace vem de um atalho** ("Ver o histórico" no menu do workspace), no lugar do seletor de
   ambiente do LaunchDarkly.

Fica de fora: voltar a uma versão anterior (LaunchDarkly) e exportar (Unleash, GrowthBook). Os 2 não entraram no
pedido.

## O que nenhum deles faz

1. **Porte da entrega (Grande, Média, Pequena).** Os tipos medem propósito ou prazo, nunca o tamanho do que a flag
   esconde. O porte do ENSPACE é eixo novo; dá para somar a ele um prazo esperado, como o Unleash faz com o tipo.
2. **Estado "Por workspace" como valor do ambiente.** Nos produtos de flag, o ambiente é ligado ou desligado e a lista
   de alvos é uma regra dentro dele. Nenhum oferece as 4 opções num só seletor.
3. **Explicar ao admin por que um usuário vê ou não vê a flag**, juntando os 3 níveis numa frase. O LaunchDarkly
   mostra a fatia de cada valor, não o motivo de 1 pessoa.
4. **Mostrar, antes de confirmar "Ligada para todos", quantos workspaces e usuários mudam.** O Twenty tem um modo de
   teste no terminal, fora da tela.
5. **Lista das flags de um tenant com o nível de onde vem o valor.** O Twenty mostra as flags do workspace, mas só o
   valor, sem dizer se veio do ambiente, do workspace ou do usuário.
6. **SaaS de processo (Notion, ClickUp, monday.com, Pipefy) não mostra a tela do admin interno.** Só a parte do
   cliente é pública; o painel do time deles não aparece na documentação.
