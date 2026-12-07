# Decisões: IA no Spaceflow

## Rodada 3 · 2026-12-07 · o chat do Beni com as peças do SDK

- **Pedido (literal):** "voce fez o chat do beni dentro do spaceflow, mas nao usou o chat do beni construido na sdk. tem
  que manter o padrao. nao vamos recriar só pq ta ali dentro. a interaçao com o chat pode ser diferente, mas o modo por
  exemplo... é dfinido na base, nao no topo. veja isso com /investigar-codigo , como é o beni hoje. veja na sdk e no
  enspace. o botao no nó também ta ruim. pode ser só "perguntar ao beni" ou simplesmente "beni" e o botao ali no topo com
  alguma animação simples pra chamar atençao, nem que seja animaçao só com hover."
- **Como é o Beni hoje, no código** (lido em `en-sdk@develop f6a3006` e `en-space@develop 7c94044f9`):
  - o front não desenha chat próprio: o flutuante é o `EnAiChatsSharedFloat` do SDK, embrulhado em
    `src/components/ai/AiChatFloat.vue:29`;
  - o campo de mensagem é o `EnAiChatsFormsPrompt`: anexo à esquerda e o slot `footer-right` para os controles
    (`packages/ui/src/components/ai/chats/AiChatsFormsPrompt.vue:5` e `:99`);
  - o modo fica nesse slot, na base: `EnAiChatsControlsModePill`, que alterna Padrão e Planejamento
    (`AiChatsFormsCreate.vue:321`, `AiChatsViewOneSession.vue:711`, `packages/ui/README.md:169`);
  - o topo é o `EnAiChatsSharedDockHeader` (histórico, nova conversa, tela cheia, fechar) e o `EnAiChatsSharedHeader`
    (avatar do Beni, seletor de agente e o slot `header-right`);
  - o schema já tem lugar para o contexto do fluxo: `Chat.metadata.workflow_context`
    (`packages/schemas/src/en-ai.ts:101`). O front ainda não manda esse campo.
- **O que mudou:**
  - o painel do Beni no editor usa 4 peças do SDK, as mesmas do chat flutuante: `EnAiChatsSharedDockHeader`,
    `EnAiChatsSharedHeader`, `EnAiChatsFormsPrompt` e `EnAiChatsControlsModePill`. Os rótulos, os ícones e as traduções
    vêm delas;
  - o modo saiu do topo e foi para a base do campo, como no SDK. Os nomes passam a ser os do SDK: Padrão e
    Planejamento (antes "Montar direto" e "Planejar primeiro");
  - o seletor de agente mostra "Construtor de fluxos", aberto por padrão no editor, e "Beni", o geral;
  - "O que o Beni lê" virou um botão de ícone no `header-right`, com a lista num balão;
  - o nó anexado ("Nó: Avisar o solicitante") entra como selo dentro do campo, no slot `files-preview`;
  - o que é diferente do chat flutuante é só a interação do Spaceflow: o painel fica encaixado à direita do canvas, o
    plano, a montagem ao vivo, o resumo e o teste com 1 item continuam nas mensagens;
  - o botão do modal do nó virou "Perguntar ao Beni", em tom suave;
  - "Pedir ao Beni", no topo, ganhou uma animação só no hover: o ícone gira e cresce, e um brilho atravessa o botão.
    Com `prefers-reduced-motion`, nada se move;
  - o Beni flutuante ficou como o do SDK: o avatar sozinho, com sombra e um leve aumento no hover.
- **Por que o painel não usa a peça inteira do SDK (`EnAiChatsViewOneSession`):** ela busca a conversa no back
  (`@ai-sdk/vue`, `@pinia/colada`) e o protótipo não tem back-end. As 4 peças usadas são visuais, sem busca de dado.
- **Ponto para o dev:** o painel do editor deve ser o mesmo chat do Beni, com o agente Construtor de fluxos e o
  `workflow_context` preenchido com o fluxo aberto. Nenhum componente de chat novo.
- **Maquete:** as 4 peças entram por caminho de arquivo, não pelo registro automático do SDK. O registro automático
  carrega também o `EnAiChatsViewOneSession`, que pede pacotes que o protótipo não instala (`ai`, `@ai-sdk/vue`,
  `@pinia/colada`).
- **CSS próprio:** nenhum. A animação do botão é Tailwind (`group-hover`, `motion-safe`, `translate-x`).
- **Ver:** `evidencias/proto-02` a `proto-08` (refeitos nesta rodada).

## Rodada 2 · 2026-12-07 · o modal Novo Workflow numa tela só

- **Pedido (literal):** "esse modal de criaçao ta feio. nao sei explicar. olhe como os concorrentes fazem. nao acho que
  deveria ser 2 abas. deveria ser algo mais chamativo e numa unica aba. se a pessoa ta difitando ali ela pode decidir
  fazer por ia a qualquer momento... algo assim. tambem ta feia a lista de sugestoes a partir do workspace... pouco
  chamativo visualmente. mas nao exagere."
- **O que os concorrentes fazem:**
  - n8n: o canvas vazio mostra "Add first step" e o "Build with AI" na mesma tela, sem escolha prévia
    ([docs](https://docs.n8n.io/advanced-ai/ai-workflow-builder/));
  - Zapier: a caixa de descrição fica no topo do editor de um Zap novo, e os passos em branco logo abaixo
    ([ajuda](https://help.zapier.com/hc/en-us/articles/15703650952077));
  - ClickUp: as automações sugeridas pela IA são linhas com ícone, título e a origem ("Sugerida pela IA para esta
    Lista") e um botão de adicionar (print `ref-clickup-01`).
- **O que mudou:**
  - as abas "Descrever ao Beni" e "Em branco" saíram; o modal é uma tela só;
  - a Descrição de hoje virou o campo de destaque "O que este fluxo deve fazer?", com o Beni ao lado, borda e fundo
    na cor primária e o rodapé "O Beni lê este workspace. O fluxo nasce desligado." com o contador de 300;
  - o mesmo texto serve às 2 saídas do rodapé: "Continuar com o Beni" (primária) manda o pedido ao Beni; "Criar em
    branco" (contorno) cria o fluxo vazio e guarda o texto como descrição. A pessoa escreve primeiro e decide depois;
  - as sugestões viraram linhas numa caixa: ícone da categoria em fundo primário claro, o texto da sugestão e, embaixo,
    de onde o Beni tirou a ideia (categoria, campo ou cargo). A escolhida ganha o ícone de marcado e o fundo claro;
  - Nome e Ícone ficam na mesma linha, embaixo. O Nome é opcional com o Beni e obrigatório em branco: o erro "Dê um
    nome ao fluxo para criar em branco." só aparece quando a pessoa clica em "Criar em branco" sem nome;
  - sem crédito de IA, o aviso fica no topo, o campo volta a se chamar Descrição, as sugestões somem e "Criar em
    branco" vira o botão primário.
- **Ponto para o dev:** a Descrição do develop tem limite de 300 caracteres e o protótipo mantém o limite. Se o pedido
  ao Beni precisar de mais, o limite muda só no pedido, e a descrição grava os 300 primeiros.
- **CSS próprio:** nenhum. A caixa do campo é `border`, `bg-linear-to-b from-primary/5` e `focus-within:ring` do
  Tailwind, com o `UTextarea` em `variant="none"` dentro; as linhas de sugestão são `button` com utilitários.
- **Ver:** `evidencias/proto-01-novo-workflow-com-o-beni.jpg` (refeito nesta rodada).

## Rodada 1 · 2026-12-05 · o Beni constrói fluxos

- **Pedido (literal):** "A gente precisa de uma função, um agente, um plugin, uma skill, qualquer coisa do tipo. O que
  fizer mais sentido para IA do Nspace, para fazer construção de fluxos no Spaceflow. Basicamente um builder de fluxos
  do Spaceflow. [...] é um chat que aparece na hora que o cara vai criar o fluxo e ele pode conversar com a IA em vez de
  começar do zero. E a IA já lê o workspace todo dele [...] mas é também ter um botãozinho ali de IA dentro do
  construtor de Spaceflow". A proposta foi apresentada no chat e a redatora respondeu "Validado, prototipe".
- **Base:**
  - `BRIEFING.md`: o Spaceflow e o Beni no develop, onde trava e o que o código já tem;
  - `PESQUISA.md`: 10 produtos com construtor de fluxos e IA, o padrão que todos seguem e o que nenhum faz.

### A fronteira

| Muda (proposta) | Não muda (cópia do develop) |
|---|---|
| O campo "O que este fluxo deve fazer?" no modal Novo Workflow, com as sugestões do workspace (rodada 2: sem abas) | O menu lateral, a barra do topo e a trilha |
| O chat do Beni encaixado à direita do canvas, com o fluxo à vista (rodada 3: montado com as peças de chat do SDK, modo na base) | A lista de Spaceflows (colunas, busca, rodapé) |
| Plano, montagem ao vivo, resumo e desfazer no chat | O painel do fluxo, as abas e o paginador do editor |
| Os selos Novo e Alterado nos nós, e as ligações novas tracejadas | Os campos Nome e Ícone do modal Novo Workflow |
| Pendência no nó, Validar e Testar com 1 item | O canvas: nós, saídas, zoom, minimapa e o botão de adicionar nó |
| O fluxo nasce Desligado, também o criado em branco | A aba Execuções e o detalhe da execução |
| "Perguntar ao Beni" e "Escrever com o Beni" no modal do nó | O botão flutuante do Beni por cima do minimapa |
| "Explicar com o Beni" no menu ⋮ do fluxo e "Pedir ao Beni" na barra das abas, com animação no hover (rodada 3) | |
| "Corrigir com o Beni" no nó que falhou na execução | |
| O ponto de "Alterações não salvas" no Salvar | |

### As 5 jornadas

```mermaid
flowchart LR
  L[Lista de Spaceflows] -->|Novo Workflow| M[Descrever ao Beni]
  M -->|Continuar com o Beni| P[Pergunta: quem aprova?]
  P --> PL[Plano: Aprovar, Pedir ajuste, Recusar]
  PL -->|Aprovar e montar| B[Montagem ao vivo no canvas]
  B --> R[Resumo: Esconder o que mudou, Voltar à versão anterior]
  R --> V[Validar e Testar com 1 item]
  V -->|pendência resolvida| A[Ativar, com confirmação]
  E[Editor de um fluxo ativo] -->|Pedir ao Beni| PL
  E -->|menu ⋮ Explicar| X[Explicação com destaque dos nós]
  E -->|modal do nó| N[Escrever com o Beni / Perguntar sobre o nó]
  F[Execução que falhou] -->|Corrigir com o Beni| D[Diagnóstico e correção proposta]
  D -->|Aplicar correção| V
```

1. **Criar com o Beni.** A pessoa descreve o processo ou escolhe uma sugestão tirada do workspace. O Beni lê a
   categoria, os campos, as opções do Status, os cargos e as caixas de e-mail, pergunta o que não dá para deduzir
   ("Quem aprova?"), mostra o plano com o que vai usar do workspace e só monta depois do Aprovar. O fluxo nasce
   Desligado; a caixa de envio que faltou vira pendência no nó e trava a ativação.
2. **Editar por conversa.** Num fluxo ativo, "Inclua a Diretoria nas compras acima de R$ 50.000" passa pelo mesmo
   plano. O resumo diz quantos nós e ligações mudaram e que as execuções seguem na versão no ar até salvar.
3. **Beni no nó.** No modal do e-mail, "Escrever com o Beni" devolve o texto com os campos do item em destaque, e nada
   entra no Corpo sem o Usar. "Perguntar ao Beni sobre este nó" abre o mesmo chat com o nó anexado.
4. **Explicar.** O Beni explica o fluxo em 5 passos; passar o mouse ou o Tab em cada passo acende os nós dele no canvas.
5. **Corrigir falha.** Na execução 1284, o nó "Status: Aprovado" gravou uma opção que o campo não tem. O Beni compara
   com as opções do campo, mostra o antes e o depois e aplica só no Aplicar correção. O teste com o SC-0418 simula o
   caminho sem gravar nem enviar.

### Por que assim

- **Um chat só, encaixado ao lado do canvas.** É o padrão do n8n, do Make, da Zapier e do Workato (`PESQUISA.md`, "O
  padrão que todos seguem"). No develop, expandir o chat sai do fluxo (print dev-07); aqui expandir alarga o painel e
  o canvas continua à vista. Os botões do nó, da execução e do menu ⋮ abrem esse mesmo chat com o contexto anexado:
  nenhuma IA nova por tela.
- **"Descrever ao Beni" como aba do Novo Workflow, aberta por padrão** (trocado na rodada 2 por uma tela só). A demanda pede o chat "na hora que o cara vai
  criar o fluxo". A aba Em branco continua com os campos de hoje, para quem já sabe montar.
- **Plano antes de montar, no modo Planejamento** (rodada 3: nome do SDK; antes "Planejar primeiro"). O chat do Beni já tem o modo Planejamento (print dev-05). A
  pessoa leiga entende o plano em frases antes de ver nós; o modo Padrão monta direto, para quem já confia.
- **Montagem ao vivo, nó a nó, com Parar.** A pessoa vê onde cada nó entra. Parar deixa o canvas com o que já foi
  montado e oferece Continuar ou Voltar à versão anterior.
- **Desfazer pelo pedido inteiro.** "Voltar à versão anterior" troca o grafo de uma vez, como o desfazer do editor já
  faz (até 50 passos, `BRIEFING.md`).
- **Revisão nó a nó só como alternativa, no andaime.** Nenhum produto pesquisado aceita ou recusa cada nó. Fica para
  comparar com a revisão por mudança. Recusar um nó o tira do canvas e liga o nó anterior ao seguinte, para o fluxo
  não ficar com saída solta.
- **O fluxo nasce Desligado.** Twenty, HubSpot, Airtable, Make, Zapier e Notion fazem assim. No develop todo fluxo nasce
  ativo, sem rascunho; o status inativo já existe no back.
- **"O Beni lê" à vista.** O cabeçalho do chat diz o que o Beni lê ("Lê este fluxo (8 nós) e o workspace") e o plano
  lista as peças do workspace que vai usar. Nenhum produto pesquisado mostra isso.
- **Testar com 1 item sem gravar.** O mais perto no mercado é o teste por passo da Zapier, que grava. Aqui o caminho é
  simulado, com Aprovado ou Recusado escolhido pela pessoa nos nós de aprovação.
- **Pergunta quando não dá para deduzir.** "O gestor do solicitante" aparece desabilitado porque o workspace não tem
  esse campo; o Beni não inventa quem aprova.

### O que cada estado do Beni mostra (andaime "Estado")

| Estado | Na tela |
|---|---|
| Beni normal | As 5 jornadas |
| Erro na próxima resposta | "Não foi possível responder agora. Nada mudou no fluxo." com Tentar de novo, que refaz o pedido |
| Sem crédito de IA | Aviso no lugar do campo de mensagem; no Novo Workflow, o campo volta a ser a Descrição, as sugestões somem e só "Criar em branco" aparece (rodada 2); os botões de IA do nó e da execução ficam desabilitados |
| Sem permissão de editar | Aviso no topo do chat; o Beni explica e responde, mas recusa mudar o fluxo; o switch e o Salvar ficam desabilitados |

### Descartado nesta rodada

- **Ferramentas de fluxo no MCP do ENSPACE.** O MCP não lê nem cria fluxo (21 ferramentas). Cabe como demanda de back à
  parte, sem tela.
- **Sugestão do próximo nó no canvas**, como o "next step" do Make. Fica para a rodada 2, se a redatora quiser.
- **Credencial pelo chat.** Nenhum nó do protótipo pede segredo; a regra de mercado (segredo nunca passa pelo chat)
  vale quando a pesquisa chegar aos nós HTTP.

### Não deu

- **Ver o Beni montando no develop.** O Beni de hoje não tem ferramenta de fluxo (print dev-08): a montagem ao vivo é
  proposta sem equivalente para comparar.
- **O rótulo do status inativo no develop.** O protótipo escreve "Desligado". Confirmar o rótulo que a lista do develop
  usa antes do card.

### Maquete (o que o protótipo finge)

- As respostas do Beni são roteiro. Texto digitado fora do roteiro recebe uma resposta genérica que aponta as sugestões
  e o andaime; "prazo", "tempo", "explique", "diretoria" e "corrigir" seguem o roteiro.
- Os nomes que vêm do workspace (categoria, campo, opção, cargo, caixa de e-mail, assunto do e-mail) ficam em português
  nos 3 idiomas: são dado da pessoa, não texto da interface.
- O andaime (barra de baixo) fica em português.

### CSS próprio

Nenhum. Só Tailwind e Nuxt UI; conferido com a busca por `<style`, `:deep(` e `!important` nos `.vue` da pasta.

### Crítica e acessibilidade

- **Usabilidade:**
  - o cabeçalho do chat (o que o Beni lê e o Modo) ocupava cerca de 70 px fixos. Resolvido na rodada 3: o Modo foi para
    a base do campo e o que o Beni lê virou botão de ícone;
  - no zoom que cabe o fluxo inteiro (60 %), o texto do nó fica pequeno. É o comportamento do canvas do develop; o zoom
    manual resolve.
- **Hierarquia:** a ação principal de cada passo é a única preenchida (Continuar com o Beni, Aprovar e montar, Aplicar
  correção, Usar); as outras são contorno ou fantasma.
- **Acessibilidade:**
  - o chat é região viva (`aria-live`); o "Pensando" e a geração do e-mail são `status`; o erro é `alert`;
  - todo botão só de ícone tem rótulo (fechar, expandir, histórico, anexar, enviar, abrir o nó);
  - os passos da explicação e as linhas da revisão nó a nó acendem o nó também pelo teclado;
  - o minimapa é `role="img"` com rótulo;
  - os nós apagados no canvas (fora do destaque) perdem contraste de propósito; o destacado mantém o contraste normal.
- **Console:** só o aviso de hidratação do ícone de ordenação do `EnTable`, do SDK, em modo dev; não é do protótipo.

### Achados de passagem (não são proposta)

- O botão flutuante do Beni cobre o minimapa do editor (já no `BRIEFING.md`).
- A trilha da execução aberta começa em "Spaceflows" e a do editor em "Configurações". Está assim no develop.

### Ver

- Prints da proposta: `evidencias/proto-01` a `proto-08`.
- Prints do develop: `evidencias/dev-01` a `dev-08`. Referências: `evidencias/ref-clickup-*` e `ref-notion-*`.
