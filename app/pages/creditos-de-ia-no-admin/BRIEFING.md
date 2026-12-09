# Créditos de IA no admin: briefing

## A demanda como veio

2 demandas, que viram 2 cards (2 épicos).

**1. Uso ilimitado de créditos.** Card `USEC0A027E19B534D8C81423F0375CD0` do `desenvolvimento-enlighten2`, "Permitir uso de créditos ilimitados na carteira do user/workspace", copiado do trecho que é regra:

> No Admin, deve existir uma configuração na carteira do usuário que permita definir se ele utiliza:
> - **Créditos limitados:** segue a regra atual, bloqueando o uso quando não houver créditos disponíveis.
> - **Uso Ilimitado:** permite o uso dos recursos independentemente do saldo disponível na carteira.
>
> Quando o modo Ilimitado estiver habilitado:
> - o usuário não deve ser bloqueado por saldo insuficiente;
> - o consumo de créditos deve continuar sendo contabilizado;
> - os débitos devem continuar sendo registrados no histórico;
> - a carteira têm símbolo indicando o recurso "infinito";
> - a cobrança efetiva desse consumo deve ficar condicionada à futura implementação dos planos.

O card abre com o aviso de validar com o Raul antes de desenvolver, para não conflitar com o modelo de planos. Isso fica em aberto (DECISOES, perguntas).

**2. Renovação automática de créditos.** Demanda `PRO32D0CF6262F540ABB10F6B9A56DF7` do `produtos`:

> story pra criar funcionalidade de renovar créditos de ia por mês de acordo com o pacote contratado
>
> a funcionalidade é dependente de um sistema de gestão de planos no admin

E a redatora, nesta sessão (2026-12-09):

> voce tem que ler bem o backend do admin pra ver a logica ok? pq renovaçao de creditos de ia tem relaçao com as cotas de plano que começaram a ser criados la mas nao terminaram de ser criados, entao nao pode fugir da logica.

## Tela e jornada

- ENSPACE Admin, develop (`/a/financial/wallets`, `/a/financial/wallets/:id`): a carteira.
- ENSPACE Admin, develop (`/a/workspaces/:id`, `/a/subscriptions`, `/a/subscriptions/:id`, `/a/plans/:id`): plano, assinatura e cota.

## O que seria sucesso

- **Ilimitado:** o admin libera o uso de IA de um time interno numa carteira e não precisa mais recarregar à mão, e o consumo continua no histórico para cobrar depois.
- **Renovação:** o admin vê, no workspace, quantos créditos de IA o plano dá por período, quanto o workspace usou e quando volta ao valor cheio, e troca o plano dali.

## O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` (temas, `UX_REPORT.md`) por carteira, crédito, recarga, renovação, ilimitado e admin.

- **S3-F5** (tema `configuracoes-do-sistema`): a persona procurou "quanto custa e quanto dura" na Cobrança do workspace e achou só o saldo da carteira, "nenhum preço, nenhum plano, nenhuma renovação". Esperava ver "o que acontece quando acabar". É a mesma lacuna da renovação, vista do lado de quem usa.
- Nada sobre o admin interno nem sobre carteira ilimitada.

## O develop hoje (tela, 2026-12-09)

Visto no admin de develop, pelo Chrome da redatora, só leitura. Nenhum dado foi criado nem mudado.

| Tela | O que tem |
|---|---|
| Wallets (lista) | colunas ID, User (nome e e-mail), Reference, Workspaces, Balance, Created; busca "Search wallets...", período, Colunas; 1.327 carteiras |
| Clique na linha | gaveta à direita com as abas Data e Transactions |
| Detalhes da Carteira | barra "Carteira" com o menu (Adicionar Transação, Ver Transações), selo "active", Details (ID, Referência, Saldo "0 credits", Proprietário, Criado em, Atualizado em); aba Data com Identificação (Nome, Referência), Status (Ativo) e Salvar alterações |
| Adicionar Transação | janela "Adicionar Créditos": "Os créditos são convertidos em dólares (1 dólar = 100 créditos)", Crédito ou Débito, atalhos 100, 500, 1.000, 5.000 e Personalizado, Descrição com o exemplo "Recarga mensal" ([print](evidencias/develop-adicionar-creditos.jpg)) |
| Transactions | colunas ID, Type, Amount, Description, Wallet, Date; débitos "Uso BENI AI por … em …", 1 crédito a 4 por uso |
| Credit Requests | colunas ID, Status (Pendente, Aprovado), Valor, Usuário, Workspace ("Sem Workspace"), Carteira (com saldo; uma está em -9 credits), Criado |
| Planos | Basic, Standard e Advanced, todos Mensal, Preço (créditos) 0, 12 produtos cada |
| Produtos | 13 produtos; "Créditos de IA" (`ai_credits`), agregação sum, unidade crédito, não recorrente |
| Plano, aba Produtos | "Produtos do Plano (Charges): Define cotas e consumo medido para cada produto"; Advanced inclui 4000 crédito de Créditos de IA, "Overage: 0cr" ([print](evidencias/develop-produtos-do-plano.jpg)) |
| Editar produto do plano | Unidades incluídas, Permitir overage, Preço por overage (créditos) ([print](evidencias/develop-editar-produto-do-plano.jpg)) |
| Assinaturas | 2 assinaturas; colunas ID, Workspace, Plano, Status, Próx. renovação, Plano pendente, Criado |
| Detalhes da Assinatura | Plano atual, Início, Início do período, Fim do período (20/09/2026, já vencido), Plano pendente; à direita só "As assinaturas são gerenciadas pelo workspace. Use a página do workspace para alterar planos." ([print](evidencias/develop-detalhes-da-assinatura.jpg)) |
| Detalhes do Workspace | abas Data, Members, Logs, Statistics; nenhuma aba de plano; menu só com Bloquear |

### O fluxo de hoje para manter um time interno usando IA

1. O time fica sem saldo e o uso de IA para.
2. Alguém do admin abre Wallets e acha a carteira do dono do workspace.
3. Menu de 3 pontos > Adicionar Transação > Crédito, escolhe o valor, descreve ("Recarga mensal") e salva.
4. Repete quando acabar de novo.

## Como funciona no código (develop, 2026-12-09)

Lido pela skill `investigar-codigo`; a citação de arquivo e linha fica na sessão.

**Carteira**
- A carteira é de 1 usuário e atende vários workspaces: o uso de IA num workspace desconta da carteira ligada a ele.
- O modelo tem nome, referência, dono, status (ativo, inativo, suspenso), moeda, saldo e workspaces. Não tem modo, limite, plano nem renovação.
- O uso de IA para quando a carteira do workspace tem saldo abaixo de 1 crédito (erro 402). O processamento de arquivo e o módulo jurídico têm bloqueios parecidos, com mensagem própria.
- Cada uso de IA vira um débito na carteira, com a descrição "Uso BENI AI", "Uso do agente …" ou "Uso de IA", e o valor é o custo com margem.
- O saldo pode ficar negativo (o develop mostra uma carteira em -9).
- Pedido de crédito aprovado gera um crédito na carteira e uma fatura de recarga. A compra por pacote, pelo Stripe, também credita.

**Planos e cotas (plugin de planos, completo no back, sem tela no admin)**
- Plano tem intervalo mensal, anual ou nenhum. Cada produto do plano é uma cota: unidades incluídas, se permite excedente e o preço do excedente.
- "Créditos de IA" é um dos produtos. A cota inclusa é 1.000 no Basic, 2.000 no Standard e 4.000 no Advanced, com excedente a 1 crédito por unidade. O próprio código marca esses valores como a calibrar com o comercial.
- A assinatura liga 1 workspace a 1 plano, com início e fim do período e plano pendente.
- O uso medido conta por período. O período mensal tem 30 dias e começa na data da assinatura, não no dia 1.
- **A renovação já existe:** um processo diário avança o período das assinaturas vencidas sem Stripe e aplica o plano pendente. As do Stripe renovam pelo Stripe. Com o período novo, as cotas medidas voltam a zero de uso. Nada credita a carteira na renovação.
- Dentro da cota, o uso de IA não pede saldo e não desconta da carteira. Acima da cota, com excedente permitido, desconta da carteira ("Uso excedente: Créditos de IA"). Sem excedente permitido, bloqueia.
- Workspace sem assinatura segue a regra de hoje, só pela carteira. Plano que não tem o produto deixa o uso livre da cota, mas pede saldo.
- Troca de plano: subir vale na hora (a cota nova entra no período atual); descer fica agendado para a renovação. O admin pode criar a assinatura de um workspace.
- **Liga e desliga por ambiente** (`PLANS_MODE`): desligado (o padrão), as cotas não contam, nada renova e vale só a carteira; em simulação, conta e não bloqueia; ligado, vale tudo. A assinatura do develop com o período vencido desde 20/09 indica que lá está desligado. O admin não tem como ver esse estado.
- O back tem as rotas de admin para as cotas por workspace, a troca de plano e a renovação manual; o admin tem as funções, mas nenhuma tela as chama.

**O que isso muda nas 2 demandas**
- A renovação mensal dos créditos de IA é a cota do plano, que já renova. O que falta é o admin ver e operar isso (e os planos estarem ligados no ambiente).
- O uso ilimitado não existe em lugar nenhum. É campo novo na carteira e mudança na checagem de saldo.

## A casca da tela, item por item

Copiada do protótipo `admin-feature-flags` (2026-12-02) e conferida de novo no develop em 2026-12-09. Nada da casca é proposta.

| Parte | Como está |
|---|---|
| Barra do topo | foguete e "ENSPACE Admin", bandeira, chave de tema, a pessoa com o papel "Admin" |
| Menu lateral | busca com CTRL K; grupos Geral, Financeiro (Wallets, Transactions, Credit Requests), Infraestrutura, Product, Logs, Plans (Planos, Produtos, Assinaturas) e Configurações |
| Cabeçalho da página | seta de voltar e o nome da rota: "Carteiras", "Detalhes da Carteira", "Detalhes do Workspace", "Assinaturas", "Detalhes da Assinatura" |
| Tabela | barra com busca, período e Colunas; rodapé "Mostrando 1 - n de n resultado(s)", 25 por página e paginação |
| Página da entidade | barra lateral (nome da entidade, menu de 3 pontos, ícone, nome, selos, "Details") e as abas à direita |

### Achados da casca (não corrigidos)

- Detalhes da Assinatura e do Plano mostram a chave crua `entities.subscriptions.singleTitle` e `entities.plans.singleTitle` no lugar do título.
- O aviso da assinatura manda alterar o plano "na página do workspace", que não tem nenhuma aba de plano.
- O formulário da carteira oferece o status "Bloqueado", que o back não aceita (o back usa "suspenso").
- As telas de plano ainda enviam o preço no campo antigo em créditos; o back passou a guardar em centavos de dólar.
- Rótulos em inglês numa tela em português ("User", "Balance", "Details", "credits", "Transactions").

## Preparo

Nenhum. A exploração foi só de leitura no admin de develop.
