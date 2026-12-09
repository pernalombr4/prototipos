# Créditos de IA no admin: decisões

## Rodada 1 · 2026-12-09

- **Pedido (literal):** "prototipar, no painel admin do ENSPACE, 2 funcionalidades da carteira de en-credits, que são 2 coisas diferentes e viram 2 cards separados" e "renovaçao de creditos de ia tem relaçao com as cotas de plano que começaram a ser criados la mas nao terminaram de ser criados, entao nao pode fugir da logica."
- **Mudou:**
  - 1 protótipo com as 2 propostas, porque as 2 vivem na mesma casca e a aba Plano mostra a carteira que paga o excedente; os requisitos saem em 2 épicos, 1 por card.
  - **Carteira ilimitada:** campo "Uso de créditos" na seção Status do formulário da carteira, com Créditos limitados e Uso ilimitado, em lista suspensa com a descrição de cada opção.
  - Salvar a troca de modo abre a confirmação com os workspaces que a carteira atende; voltar para limitados com saldo abaixo de 1 avisa que o uso de IA para até uma recarga.
  - Carteira ilimitada: o infinito com "Ilimitado" no Saldo da lista, no Saldo da barra lateral, no selo e no detalhe Carteira do workspace; a barra ganha "Saldo registrado" (o saldo real, que pode ficar negativo) e "Ilimitado desde".
  - **Renovação:** aba Plano no fim das abas do workspace, com a assinatura (plano, status, período, próxima renovação, quem renova, plano pendente), Trocar plano, Cancelar troca agendada, as cotas do período e a carteira que paga o excedente.
  - Cotas do período: Créditos de IA primeiro, uso com barra, restante ou "acima da cota", e o que acontece ao passar (desconta da carteira por unidade, ou bloqueia). O texto de cima diz a data em que as cotas medidas voltam ao valor incluído.
  - Trocar plano: lista com os 3 planos e os créditos de IA de cada um; o aviso diz se vale agora (subir) ou na renovação (descer), como o back já faz.
  - Workspace sem plano: estado vazio com "Assinar plano".
  - Detalhes da Assinatura: o aviso ganha "Abrir workspace", e as cotas do período aparecem embaixo.
  - Assinaturas: botão "Renovar vencidas agora", com confirmação que lista as assinaturas vencidas sem Stripe.
  - Planos desligados no ambiente: aviso na aba Plano (andaime liga e desliga).
- **Fronteira:** muda a lista e a página da carteira, a página do workspace (aba Plano e 2 detalhes), a página e a lista de assinaturas; não muda o menu, Transactions, Credit Requests, Planos, Produtos nem as outras abas do workspace.
- **Descartado:**
  - Creditar a carteira todo mês com os créditos do plano. Motivo: o back já resolve a renovação pela cota do plano, que não passa pela carteira; creditar a carteira cobraria 2 vezes e foge da lógica dos planos.
  - Cartões para escolher o modo da carteira. Motivo: decisão anterior da redatora (escolha em lista suspensa, com a descrição por opção).
  - Selo "Novo" nas peças propostas. Motivo: decisão anterior da redatora (nada marca o que é proposta na tela).
- **Não deu:** explorar por dentro, com conta, 2 produtos de referência. Por quê: a pesquisa desta rodada ficou nas páginas públicas; precisa do sim da redatora para usar conta dela ou criar uma.
- **Maquete:**
  - Tudo em memória; recarregar volta ao começo.
  - O clique na linha da lista abre a página da carteira; no admin abre a gaveta com as mesmas abas.
  - Adicionar Transação, Nova Transação, Bloquear, busca por período e paginação estão na tela e não fazem nada.
  - As abas Data, Members, Logs e Statistics do workspace mostram só o rótulo.
  - "Planos no ambiente" é andaime: hoje o admin não tem como saber se os planos estão ligados.
- **Componentes e CSS:** nenhum CSS próprio. Lista suspensa com descrição por opção (`USelect`, item `description`), barra de uso (`UProgress`), aviso (`UAlert`), estado vazio (`UEmpty`), confirmação (`UModal`).
- **Perguntas em aberto:**
  - P1 (Raul): a carteira ilimitada pode conviver com os planos assim? O uso dentro da cota não passa pela carteira; o excedente e o workspace sem plano descontam dela, e com o modo ilimitado nada para por saldo.
  - P2 (Raul): no workspace com plano e Créditos de IA em bloqueio ao passar da cota, a carteira ilimitada também libera esse bloqueio? O card fala só de "saldo insuficiente"; o protótipo não libera.
  - P3: o saldo registrado continua descontando e pode ficar negativo, como o protótipo mostra? Ou a carteira ilimitada para de descontar e só registra?
  - P4: o modo ilimitado vale também para o processamento de arquivo e o módulo jurídico, que hoje bloqueiam por saldo, ou só para IA?
  - P5: a Cobrança do workspace (a tela que o cliente vê) também mostra o infinito?
  - P6: os planos estão ligados em produção? Sem isso, nenhuma cota conta e nada renova. O admin deve avisar quando estão desligados (o back não diz isso hoje)?
  - P7: a "renovação por mês de acordo com o pacote contratado" é a cota do plano (o que o protótipo mostra) ou existe também um pacote avulso que renova sozinho?
  - P8 (comercial): os valores da cota (1.000, 2.000 e 4.000 créditos de IA) estão confirmados? O código marca como a calibrar.
- **Conferido na tela (Chrome, claro e escuro, PT, EN e ES):**
  - lista de carteiras, carteira ilimitada, troca de modo com a confirmação, aba Plano acima da cota, Trocar plano (descer fica agendado), Assinaturas e Renovar vencidas agora;
  - estados: planos desligados, cotas com erro, workspace sem plano;
  - a renovação do protótipo segue a do back: grants locais vencidos (ativos ou em atraso, sem Stripe) avançam de período até passar de hoje, aplicam o plano pendente e voltam a Ativa.
- **Corrigido na conferência:**
  - "2.340 de 2.000 crédito": a unidade do produto vem do banco no singular; o uso mostra só os números.
  - "Desconta 1 crédito(s)": singular e plural certos.
  - Saldo da lista: voltou ao formato do admin (`2450.00`, sem cor); o vermelho para saldo abaixo de 1 era melhoria de passagem na casca.
  - A aba padrão do workspace voltou a ser Data, como no admin; os atalhos e "Abrir workspace" abrem a aba Plano.
  - Célula vazia com "-" no lugar do travessão.
- **Preço do excedente:** o back guarda em `overage_price_usd_cents` e desconta esse número do saldo da carteira, que o admin chama de "credits". O protótipo escreve "Desconta N créditos da carteira por unidade a mais", na unidade que o admin já mostra.
- **Crítica:**
  - A aba Plano junta 3 blocos (assinatura, cotas, carteira); Créditos de IA fica na 1ª linha, em negrito, porque é o assunto da demanda.
  - Trocar plano fica no topo da assinatura, em contorno; a ação que muda cobrança pede o modal com o efeito escrito (agora ou na renovação).
  - Liberar uso ilimitado e voltar para limitados pedem confirmação com os workspaces atingidos, porque o efeito passa da carteira.
  - "Renovar vencidas agora" repete o que o sistema faz 1 vez por dia; a confirmação diz isso, para o botão não parecer obrigatório.
- **Acessibilidade (medido no claro, sobre branco):**
  - texto de aviso amarelo do tema (`text-warning`) dava 1,91:1; trocado por `text-warning-700 dark:text-warning-300` (4,93:1), como no `configuracoes-do-sistema`;
  - "∞ Ilimitado" em `text-primary` dava 3,39:1; trocado por `text-primary-700 dark:text-primary-400`;
  - saldo abaixo de 1 na aba Plano em `text-error-700 dark:text-error-400`, a escala que o admin já usa no formulário de transação;
  - a barra de uso tem `aria-label` com o produto e a porcentagem; a cor nunca é o único sinal (o texto diz "acima da cota" e "Bloqueia o uso");
  - achado da casca, fica como está: o valor das transações em `text-success` dá 2,49:1 e em `text-error` dá 3,81:1 no claro (é assim no admin).

### Ajuste · Renovar vencidas

- **Pedido (literal):** "muito texto nesse modal e pouco recurso visual. feio, confuso e com sensação de que ta qebrado os alinhamentos dos elementos no front."
- **Mudou:**
  - O modal deixou de usar a confirmação de texto e virou uma lista em grade, com 3 colunas alinhadas: Workspace, Plano e Vencimento.
  - Cada linha mostra o efeito no dado: o plano com a seta para o plano agendado e o vencimento riscado com a seta para o novo.
  - O texto caiu para 1 linha de descrição, 1 linha das cotas com ícone e 1 nota no rodapé ("O sistema renova sozinho 1 vez por dia").
  - O botão diz quantas renova ("Renovar 2 assinaturas"). Sem nada vencido, o modal mostra o estado vazio e só "Fechar".
  - Maquete: a assinatura da Comercial Vértice venceu em 05/12/2026, para a lista mostrar o caso com troca de plano agendada.
- **Descartado:** a frase "As assinaturas do Stripe renovam pelo Stripe". A descrição já diz "sem Stripe".

### Ajuste · Confirmação do modo da carteira

- **Pedido:** refazer a confirmação de "Uso de créditos" no mesmo padrão da renovação ("Sim, refaça").
- **Mudou:**
  - Faixa de cima com o modo de antes e o de depois em selos com ícone, e o saldo registrado à direita (em vermelho abaixo de 1).
  - Lista em grade com Workspace, Plano e "Uso de IA depois", 1 linha por workspace atendido.
  - O efeito por workspace segue o back: sem plano e saldo abaixo de 1, "Bloqueado até recarga"; com plano, "Para ao passar da cota", porque o uso dentro da cota não confere saldo; com saldo, "Para abaixo de 1 crédito"; no ilimitado, "Não para por saldo".
  - As frases longas viraram até 2 notas curtas com ícone embaixo da lista.
  - O botão de confirmar leva o ícone do modo novo.
  - A confirmação de texto (`_Confirmacao.vue`) saiu: nenhuma tela usa mais.

### Correção · Trocar plano segue o back (depois da aprovação)

- **Motivo:** ao escrever os requisitos, a leitura do back mostrou regras da troca de plano que o protótipo não seguia. A redatora pediu que a renovação não fuja da lógica do back.
- **Mudou:**
  - Subir de plano numa assinatura do Stripe: o aviso diz que o Stripe cobra do proprietário a diferença proporcional até o fim do período, e fica em amarelo com o ícone de cartão.
  - Subir de plano fica desabilitado, com o motivo embaixo do campo, em 3 casos: assinatura sem Stripe (o back recusa), assinatura em atraso (o back recusa) e planos desligados (o back só sobe com os planos ligados).
  - Com troca agendada, "Trocar plano" fica desabilitado, com o tooltip "Cancele a troca agendada antes de escolher outro plano" (o back recusa a 2ª troca).
- **Não mudou:** descer de plano fica agendado para a renovação em qualquer assinatura; assinar plano cria a assinatura sem Stripe, sem cobrança.

### Ajuste · Período vencido em aviso

- **Pedido da redatora:** o texto "O período terminou em <data> e a assinatura ainda não renovou." vira aviso de alerta (UAlert amarelo, com ícone de triângulo), na mesma posição, logo abaixo do título "Cotas do período".
- Com o período em dia, o texto simples sobre a renovação continua como estava.
