# Créditos de IA no admin: pesquisa

Páginas públicas (docs, central de ajuda, preço e o código aberto do Twenty), acessadas em 2026-12-09. Sem login e sem print: nesta rodada, nenhum produto passou por exploração por dentro (ver "Não deu" no `DECISOES.md`).

## Notion

[Manage your AI credits](https://www.notion.com/help/manage-your-ai-credits)

- **Como resolve:** cada membro dos planos Business e Enterprise recebe 2 saldos mensais de crédito de IA. O saldo zera no início do ciclo de cobrança, sem acumular. Acabou, só o recurso de IA para. O dono pode ligar um saldo comprado e compartilhado, com limite, que vem desligado. O membro pede mais crédito com um motivo, e o dono aprova ou recusa.
- **Serve:** a cota renova no ciclo da assinatura, não no dia 1, como o plano do ENSPACE; a pessoa vê o uso, o saldo e a data em que volta.
- **Não serve:** a cota por membro; no ENSPACE a cota é do workspace.

## Twenty CRM

[Preço](https://twenty.com/pricing) e o código aberto (`twentyhq/twenty`, a tela de admin `SettingsAdminWorkspaceBillingContent`)

- **Como resolve:** créditos por usuário por mês, conforme o plano, mais pacote avulso. Renova na virada do período da assinatura no Stripe. A sobra passa para o mês seguinte, até 2 vezes a cota. O saldo é um conjunto de concessões (plano, sobra, bônus, compensação, venda, compra), cada uma com validade; o admin interno só concede compensação e venda, com motivo. A tela do admin interno mostra o saldo, o período (início e fim) com usado, concedido pelo plano, extra, total e restante, e a lista de concessões.
- **Serve:** é a referência mais próxima do admin do ENSPACE. O "período com usado, incluído e restante" é o que a aba Plano mostra.
- **Não serve:** o acúmulo da sobra. No ENSPACE a cota volta ao valor incluído; acumular seria regra nova.

## ClickUp

Central de ajuda (artigos 37837088720151 e 34741383911959; a página bloqueia leitura automática, li o trecho indexado)

- **Como resolve:** um saldo de créditos de IA para o workspace inteiro, com compra mensal em blocos. Renova todo mês, sem acumular. Acabou, os recursos que gastam crédito param até renovar ou até a compra. O admin vê o total e o uso por recurso; não há relatório por membro.
- **Serve:** o bloqueio só do que consome crédito, sem derrubar o resto.
- **Não serve:** a compra em bloco pelo cliente; o admin do ENSPACE é interno.

## monday.com

[monday AI credits](https://monday.com/blog/ai-agents/monday-ai-credits/) (a página oficial de ajuda bloqueia leitura automática)

- **Como resolve:** saldo da conta, comprado junto com os assentos, com mínimo mensal por plano (1.000, 2.000 e 3.000). Avisa o admin em 80% e 100%. Em 100%, parte da IA continua por pouco tempo e depois para. Governança por recurso e por usuário, com limite mensal por usuário.
- **Serve:** o aviso antes de acabar e o uso por recurso.
- **Não serve:** o limite por usuário; não veio de nenhuma das 2 fontes.

## Pipefy

[AI credits](https://help.pipefy.com/en/articles/12001177) e [Usage Stats](https://help.pipefy.com/en/articles/14602433)

- **Como resolve:** créditos por organização, pacotes extras de 500 a 50 mil, consumo de 1 a 3 créditos por execução conforme o plano. As 2 páginas se contradizem sobre a cota ser única ou mensal. O admin vê o total consumido por agente e assistente, com filtros.
- **Serve:** o detalhe do consumo por quem consumiu, que o ENSPACE já tem nas transações.
- **Não serve:** renovação, o que acontece ao acabar e ilimitado não estão documentados.

## Stripe Billing (credit grants)

[Billing credits](https://docs.stripe.com/billing/subscriptions/usage-based/billing-credits)

- **Como resolve:** cada concessão de crédito tem início, validade opcional e prioridade, e passa por pendente, concedida, esgotada, vencida ou anulada. Só abate na fatura; o que passa do saldo vira cobrança, não bloqueio. O resumo mostra saldo contábil e saldo disponível.
- **Serve:** a separação entre saldo contábil e saldo disponível, que é o que a carteira ilimitada precisa mostrar (o infinito e o saldo registrado).

## Orb

[Prepurchase](https://docs.withorb.com/product-catalog/prepurchase)

- **Como resolve:** a alocação do plano cria um bloco de crédito em cada data de cobrança. O bloco vence no fim do ciclo, nunca, ou em N dias. Trocar ou cancelar o plano vence os blocos. O excedente sai na fatura; para bloquear, um alerta de saldo esgotado dispara um webhook. O livro tem débito automático, inclusão e retirada manual, vencimento e estorno.
- **Serve:** a cota que nasce em cada ciclo da assinatura.

## Metronome

[Credits and commits](https://docs.metronome.com/pricing-packaging/apply-credits-commits/)

- **Como resolve:** o crédito recorrente gera, no início de cada período, uma concessão com livro próprio, alinhada à data de ancoragem, com proporcional no primeiro e no último período. Com duração de 1 período, a sobra vence; com mais, acumula por esse número de períodos. O excedente é cobrado.

## Anthropic (Claude Enterprise)

[Spend limits API](https://platform.claude.com/docs/en/manage-claude/spend-limits-api)

- **Como resolve:** limite de gasto por membro, herdado na ordem usuário, grupo, assento, organização. Zera no dia 1 de cada mês, em UTC. Limite vazio quer dizer ilimitado, e a tela mostra a palavra "unlimited"; zero quer dizer só o uso incluído no plano. O admin vê o gasto do período por membro e a origem do limite.
- **Serve:** é o único "ilimitado" documentado, e ele aparece como um estado do limite, ao lado do gasto que continua contado.

## Vercel e Supabase

[Vercel spend management](https://vercel.com/docs/spend-management) · [Supabase cost control](https://supabase.com/docs/guides/platform/cost-control)

- **Como resolvem:** orçamento por ciclo de cobrança, com avisos. Na Vercel, o orçamento não para o uso sozinho; o bloqueio é uma opção à parte. No Supabase, o teto ligado barra o excedente até o próximo ciclo; desligado, cobra.
- **Serve:** "bloquear ao acabar" e "cobrar o excedente" são as 2 saídas, escolhidas por produto. É o "Permitir overage" do plano do ENSPACE.

## O padrão que todos seguem

1. A cota renova sozinha a cada período, a partir do plano (Notion, ClickUp, monday, Twenty, Orb, Metronome).
2. O período segue o ciclo da assinatura, não o dia 1 (Notion, Twenty, Orb, Metronome, Vercel, Supabase). Exceção: Anthropic, no dia 1 em UTC.
3. A cota do plano não acumula; quem acumula põe teto (Twenty, 2 vezes; Metronome, N períodos).
4. O crédito comprado ou concedido fica separado da cota do plano, com validade própria (Twenty, Orb, Stripe, Notion).
5. Ao acabar, 2 modelos: bloqueia só a IA (Notion, ClickUp, monday, Supabase com teto) ou cobra o excedente (Stripe, Orb, Metronome, Supabase sem teto).
6. O admin vê o período atual com usado, incluído e restante, e o saldo é um livro de lançamentos.

O plano do ENSPACE já segue 1, 2, 3, 5 e 6 no back. A proposta só mostra isso no admin.

## O que nenhum deles faz

- Nenhum mostra um símbolo de infinito. O único ilimitado documentado (Anthropic) aparece como texto.
- Nenhum dos 5 obrigatórios oferece um modo ilimitado de créditos de IA.
- Nenhum documenta o que acontece com o histórico de consumo quando se liga ou desliga um modo sem limite. A carteira ilimitada do ENSPACE precisa decidir isso (saldo registrado que fica negativo; perguntas no `DECISOES.md`).
