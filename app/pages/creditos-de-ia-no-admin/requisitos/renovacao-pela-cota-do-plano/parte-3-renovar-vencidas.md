# 3. Renovar assinaturas vencidas

**Objetivo:** quem administra vê as cotas a partir da assinatura e renova na hora as assinaturas sem Stripe que
venceram, sem esperar a renovação diária do sistema.

**Depende de:** 1. Aba Plano do workspace.

**Onde vale:** o en-admin, em Plans › Assinaturas (a lista) e nos Detalhes da Assinatura.

**Protótipo:** https://pernalombr4.github.io/prototipos/creditos-de-ia-no-admin/?tela=assinaturas

## Detalhes da Assinatura (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF501 | Os Detalhes da Assinatura devem mostrar a seção "Cotas do período" do workspace da assinatura, igual à da aba Plano. | Bruna abre a assinatura de Clínica Vida; as 8 cotas aparecem, com o aviso de período vencido. | Importante | Desejável |
| RF502 | O aviso "As assinaturas são gerenciadas pelo workspace..." deve ter o botão "Abrir workspace", que abre a aba Plano do workspace da assinatura. | Bruna clica em "Abrir workspace" na assinatura de Clínica Vida; abre a aba Plano de Clínica Vida. | Importante | Obrigatório |

## Renovar vencidas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF511 | A lista de Assinaturas deve ter o botão "Renovar vencidas agora" no topo. | O botão aparece acima da tabela, em contorno. | Essencial | Obrigatório |
| RF512 | O botão deve abrir o modal "Renovar assinaturas vencidas", com 1 linha por assinatura sem Stripe, ativa ou em atraso, com o fim do período no passado. | Com 2 vencidas, o modal diz "2 assinaturas sem Stripe com o período vencido." e mostra 2 linhas. | Essencial | Obrigatório |
| RF513 | Cada linha deve mostrar o workspace, o plano e o vencimento atual riscado, seguido do novo vencimento pela RN956. | Clínica Vida: Basic, 01/12/2026 riscado, seta e 31/12/2026. | Essencial | Obrigatório |
| RF514 | Com plano pendente, a linha deve mostrar o plano atual, uma seta e o plano pendente, que passa a valer na renovação (RN956). | Assinatura Standard com Basic pendente: "Standard → Basic". | Importante | Obrigatório |
| RF515 | O modal deve dizer "As cotas do período voltam ao valor incluído." (RN951) e "O sistema renova sozinho 1 vez por dia.". | Os 2 textos aparecem abaixo da lista e no rodapé. | Importante | Desejável |
| RF516 | Sem assinatura vencida, o modal deve mostrar "Nenhuma assinatura vencida" e "As assinaturas sem Stripe estão em dia.", só com o botão "Fechar". | Depois de renovar todas, Bruna abre o modal de novo e vê o estado vazio. | Importante | Obrigatório |
| RF517 | O botão de confirmar deve dizer quantas assinaturas renova: "Renovar 1 assinatura" ou "Renovar <N> assinaturas". | Com 2 vencidas: "Renovar 2 assinaturas". | Importante | Obrigatório |
| RF518 | Ao confirmar, a lista deve mostrar cada assinatura renovada com o status Ativa e a nova próxima renovação, e o toast diz quantas renovaram. | Toast "2 assinaturas renovadas"; Clínica Vida passa a Ativa, renovação 31/12/2026. | Essencial | Obrigatório |
| RF519 | Se a renovação de alguma assinatura falha, o admin deve avisar quantas falharam, além do toast das renovadas. | Resumo com 1 falha: o aviso diz "1 assinatura não renovou". | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI501 | `POST /a/plans/renewal/run` | Renova as vencidas e devolve o resumo: `localRenewed` (renovadas sem Stripe) e `failed` (falhas) dão os números da RF518 e da RF519. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P501 | A lista de assinaturas do admin só filtra por status. A lista do modal (sem Stripe e com o período vencido) sai do filtro no admin ou de um filtro novo no back? | Dev | Com muitas assinaturas, o admin teria de buscar todas as páginas antes de abrir o modal |
| P502 | O texto do aviso de falha (RF519) é uma proposta: o protótipo não mostra esse caso. | Redatora | Só o texto |
