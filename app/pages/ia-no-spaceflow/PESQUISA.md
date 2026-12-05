# Pesquisa: IA que constrói fluxos

Fonte completa, com 29 produtos, estudos e todas as URLs (acesso em 2026-12-05): repositório `pesquisa-de-mercado`,
`runs/2026-12-05-ia-na-construcao-de-fluxos/RELATORIO.md`. Aqui fica o que serve ao protótipo.

- **No uso, por dentro, com a conta da redatora:** ClickUp e Notion (2026-12-05). Prints em `evidencias/ref-*.jpg`,
  recortados para tirar nome e e-mail de pessoas.
- **Só documentação:** os demais. O n8n, a Make e a Zapier pedem conta nova; a conta temporária fica para quando a
  redatora disser sim.

## As 5 obrigatórias

### ClickUp [no uso]

- **Como resolve:**
  1. Na lista, "Automatizar" abre o painel com as abas Automações, Fluxos de trabalho (Beta) e Webhooks.
  2. Em Automações, a seção "Sugestões" traz 2 automações "Sugerida pela IA para esta Lista" ("Route Research Requests",
     "Prompt Research Analysis"), lidas do nome e dos status da lista, cada uma com "+ Adicionar"
     ([ref-clickup-01](evidencias/ref-clickup-01-automacoes-sugeridas-pela-ia.jpg)).
  3. Fluxos de trabalho tem modelos prontos ("Pipeline de revisão de conteúdo", "Triagem e direcionamento de bugs") e
     "Criar fluxo de trabalho" ([ref-clickup-02](evidencias/ref-clickup-02-modelos-de-fluxo.jpg)).
  4. O editor abre um canvas com o Acionador e a paleta à esquerda; o passo "Agente" usa o Brain
     ([ref-clickup-03](evidencias/ref-clickup-03-editor-de-fluxo.jpg)).
  5. A área de IA tem uma barra "Acione um fluxo de trabalho quando uma tarefa passar para o status..." para descrever o
     fluxo. No plano da conta, o Brain está bloqueado com 0 crédito, e a tela diz isso no rodapé e no cartão "Desbloqueie a
     IA do Brain" ([ref-clickup-04](evidencias/ref-clickup-04-brain-bloqueado.jpg)).
- **Serve:** sugestão de automação lida da própria lista, no lugar onde a pessoa já está; o estado sem crédito explícito.
- **Não serve:** abrir o editor criou um fluxo vazio "Fluxo de trabalho de <pessoa>" sem a pessoa pedir; precisei
  excluir. No Spaceflow, nada nasce sem o "Criar".

### Notion [no uso]

- **Como resolve:**
  1. Agents na barra lateral › "+" › "Create with AI chat": a pessoa descreve o trabalho e o Notion AI rascunha
     instruções, gatilhos e acessos (doc).
  2. A tela do agente abre num campo de conversa. Sem crédito, o campo dá lugar ao aviso de que os agentes estão
     pausados, com "Upgrade to Business" ([ref-notion-01](evidencias/ref-notion-01-agente-sem-credito.jpg)).
  3. Settings mostra Triggers, Instructions e Tools and access em seções, com "Agent won't run until you save" no topo e
     o botão "Help me update instructions" flutuando sobre a seção ([ref-notion-02](evidencias/ref-notion-02-ajuda-para-instrucoes.jpg)).
- **Serve:** a configuração como rascunho que só vale depois de salvar; a ajuda da IA presa à seção que a pessoa edita.
- **Não serve:** a ajuda vale para o agente inteiro, não para uma automação de database; a doc não mostra a IA gerando a
  automação clássica.

### Twenty CRM [código aberto, lido no GitHub]

- **Como resolve:**
  - o chat de IA tem cerca de 19 ferramentas de fluxo: criar o fluxo completo, alterar passo, ligar e desligar arestas,
    validar, ativar, desativar, rodar, listar execuções e ler a execução que falhou;
  - `create_complete_workflow` monta gatilho, passos e ligações numa chamada e calcula as posições; nasce desligado;
  - `validate_workflow` roda a mesma checagem da ativação e devolve os problemas por passo;
  - a skill "Workflow Building" manda perguntar quando falta informação, explicar cada passo, confirmar antes de excluir e,
    sem caixa de e-mail conectada, montar com o campo vazio e não ativar;
  - os mesmos verbos estão no servidor MCP.
- **Serve:** é o desenho mais próximo do Spaceflow: o fluxo nasce desligado, a validação é a da ativação, a pendência
  fica no nó e a IA de fora usa as mesmas ferramentas.
- **Não serve:** a doc não descreve a tela; o chat é global e devolve link, sem painel no canvas.

### monday.com [só documentação, ajuda com 403]

- **Como resolve:** o Sidekick, fora do beta em 2026, é a porta de IA com contexto de boards, docs e pessoas; o "New
  Automation Builder" (beta fechado) aceita prompt em texto e condições em linguagem natural; o monday workflows tem "Build
  workflow" a partir do chat; o MCP de plataforma tem "Create Automation".
- **Serve:** 1 assistente só (o Sidekick) para tudo, e a criação de automação também pelo MCP.
- **Não serve:** 5 mensagens grátis por dia por pessoa no Standard e no Pro pune quem itera.

### Pipefy [só documentação]

- **Como resolve:** botão de IA na home abre um chat; a pessoa descreve o processo e "Create a Pipe" devolve o link para
  o pipe com formulário, fases e campos. O agente de IA do pipe usa a descrição do campo como instrução, e o campo entra no
  texto por "/" ou "@".
- **Serve:** descrição de campo como contexto de IA; referência a campo por "@" no texto.
- **Não serve:** não achei a IA criando automação clássica (gatilho e ação) a partir de descrição; cria o pipe inteiro, e
  o desenho é de assistente global, fora do construtor.

## As de automação

### n8n [só documentação]

- **Como resolve:** o n8n Assistant (sem o rótulo Preview desde a 3.0, de 2026-10-27) é um chat lateral sobre o canvas
  que cria, edita, testa e depura. Mostra um plano para aprovar, pede a credencial num cartão sem mandar segredo ao
  modelo, lê as execuções que falharam e ganhou "Fix with n8n Assistant" no aviso de erro (3.3, 2026-11-17).
- **Serve:** o painel lateral com o canvas visível; o atalho do erro que abre o mesmo painel; o cartão de credencial.
- **Não serve:** créditos por token separados dos créditos de execução, que a pessoa não sabe estimar.

### Make [só documentação]

- **Como resolve:** a Maia (beta desde 2026-08-12) tem os modos "Build together" e "Plan first", este com "Reject",
  "Revise" e "Accept and build". Monta o cenário à vista, módulo a módulo, pergunta quando falta informação e desfaz por
  turno ("Revert to this version"). Não ativa nada.
- **Serve:** o plano antes de montar com as 3 saídas; a montagem visível; o desfazer por turno.

### Zapier [só documentação]

- **Como resolve:** o Copilot tem "Auto-build" e "Ask as you build" (que confirma cada passo); a Zapier recomenda
  começar pelo 2º. "Show reasoning" mostra por que escolheu a conta conectada; checkpoints revertem; a aba Troubleshoot
  explica o erro sem corrigir sozinha. Em beta, Zaps construídos por Claude ou ChatGPT pelo Zapier MCP.
- **Serve:** o modo com confirmação como padrão para quem começa.

### Workato AIRO [só documentação]

- **Como resolve:** mostra as conexões antes de montar; "View update details" mostra o que mudou em cada atualização;
  "Restore" volta a um estado anterior; o log de auditoria marca "(via AIRO)".
- **Serve:** a marca de autoria da IA no histórico e o "ver o que mudou".
- **Não serve:** esconde o canvas enquanto monta; "Restore" descarta a edição manual feita depois, sem avisar.

### Power Automate [só documentação]

- **Como resolve:** a Microsoft tirou o Copilot do designer e o "Describe it to design it" em 2026-11-30. Indica um
  plugin em assistente externo e o Copilot Studio com MCP. O "Create expression with Copilot" continua, em preview.
- **Serve:** a ajuda local na expressão sobrevive; a IA de fora vira porta de primeira classe.

## O padrão que todos seguem

- **Chat lateral com o canvas visível** (n8n, Make, Zapier, Workato, HubSpot, Airtable). Os botões por nó só abrem esse
  chat com o nó anexado.
- **Plano ou confirmação antes de montar**, com aprovar, ajustar e recusar (Make, Zapier, n8n).
- **O fluxo gerado nasce desligado ou em rascunho**, e só a pessoa ativa (Twenty, HubSpot, Airtable, Jira, ServiceNow,
  Make, Zapier, Notion).
- **Desfazer por turno da conversa**, nunca nó a nó.
- **Segredo nunca passa pelo chat.** A conexão entra por cartão próprio.

Divergir disso pede motivo escrito no `DECISOES.md`.

## O que nenhum deles faz

- **Aceitar ou recusar cada nó** que a IA mudou. O protótipo testa como alternativa, no andaime.
- **Testar com 1 registro real sem gravar nada** antes de ativar. O mais perto é o teste por passo da Zapier, que grava.
- **Dizer na tela o que a IA leu** do workspace (categoria, campos, cargos) para montar.
- **Resolver "o gestor" para uma pessoa** sem perguntar. Ninguém faz; o certo é perguntar.
- **Sugestão de automação lida do workspace inteiro.** O ClickUp sugere a partir de 1 lista; ninguém documenta a IA lendo
  o workspace para propor.
