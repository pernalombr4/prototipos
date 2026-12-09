# 1. Aba Plano do workspace

**Objetivo:** quem administra vê, na tela do workspace, o plano, quando a assinatura renova, quanto de cada cota o
workspace já usou no período e qual carteira paga o que passa da cota.

**Onde vale:** o en-admin, na tela do workspace (Detalhes do Workspace): a aba Plano e a lista Details.

**Protótipo:** https://pernalombr4.github.io/prototipos/creditos-de-ia-no-admin/?tela=workspace&id=4&aba=plano

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN301 | Um workspace sem assinatura não tem cota: o uso de IA desconta da carteira do proprietário, como hoje. | Workspace sem plano usa 50 créditos de IA; a carteira do proprietário perde 50 créditos. | Obrigatório |

## Assinatura (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | A tela do workspace deve ter a aba "Plano", depois de "Statistics". | Bruna abre o workspace Operações Sul; a aba Plano aparece por último. | Essencial | Obrigatório |
| RF302 | Com uma assinatura ativa ou em atraso, a aba Plano deve mostrar o bloco "Assinatura" com Plano atual, Status, Período atual e Próxima renovação. | Operações Sul: Standard, Ativa, 27/11/2026 a 27/12/2026, próxima renovação 27/12/2026. | Essencial | Obrigatório |
| RF303 | O bloco "Assinatura" deve mostrar em "Renovação" quem renova: "Pelo Stripe, com a cobrança do plano" na assinatura do Stripe (RN957) e "Pelo sistema, sem cobrança do plano" na assinatura sem Stripe (RN956). | Clínica Vida, sem Stripe, mostra "Pelo sistema, sem cobrança do plano". | Importante | Obrigatório |
| RF304 | Com um plano pendente, o bloco "Assinatura" deve mostrar "Plano pendente" com o plano pendente e a data em que o plano pendente passa a valer. | Assinatura Standard com descida para Basic agendada mostra "Basic a partir de" e a data do fim do período. | Importante | Obrigatório |
| RF305 | Sem assinatura ativa ou em atraso, a aba Plano deve mostrar o estado vazio "Este workspace não tem plano", com o texto da RN301 e o botão "Assinar plano". | Workspace sem plano: o estado vazio aparece, sem o bloco de cotas. | Essencial | Obrigatório |
| RF306 | A lista Details do workspace deve ter a linha "Plano", com o nome do plano e a próxima renovação, ou "Sem plano". | Operações Sul: "Standard · próxima renovação 27/12/2026". | Importante | Desejável |

## Cotas do período (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF311 | Com assinatura, a aba Plano deve mostrar a seção "Cotas do período", com 1 linha por produto do plano e as colunas Produto (nome e código), Uso no período, Restante e Ao passar da cota. | Operações Sul mostra 8 linhas, de Créditos de IA a Membros Standard. | Essencial | Obrigatório |
| RF312 | A linha de Créditos de IA deve ser a 1ª da seção. | Em qualquer workspace com plano, Créditos de IA vem antes de OCR de Documentos. | Importante | Obrigatório |
| RF313 | A coluna Uso no período deve mostrar "<usado> de <incluído>" e uma barra com a proporção usada. | Créditos de IA: "2.340 de 2.000", barra cheia. | Essencial | Obrigatório |
| RF314 | Quando o uso passa do incluído, a coluna Restante deve mostrar "<N> acima da cota" em destaque de alerta, no lugar do número. | 2.340 de 2.000 mostra "340 acima da cota". | Essencial | Obrigatório |
| RF315 | A coluna Ao passar da cota deve mostrar "Desconta <N> créditos da carteira por unidade a mais" quando o produto permite excedente (RN954) e "Bloqueia o uso" quando não permite (RN955). | Tarefas Externas, a 40 por unidade: "Desconta 40 créditos da carteira por unidade a mais". | Essencial | Obrigatório |
| RF316 | A linha de uma cota recorrente deve dizer "Contagem de agora. Não volta a zero na renovação." (RN952). | A linha de Membros Full mostra o texto abaixo do uso. | Importante | Obrigatório |
| RF317 | Com o período em dia, abaixo do título "Cotas do período" deve aparecer "As cotas medidas no período voltam ao valor incluído em <data>, na renovação da assinatura." (RN951). | Operações Sul: "...voltam ao valor incluído em 27/12/2026...". | Importante | Obrigatório |
| RF318 | Com o fim do período no passado, abaixo do título "Cotas do período" deve aparecer um aviso de alerta "O período terminou em <data> e a assinatura ainda não renovou.", no lugar do texto da RF317. | Clínica Vida, com o período até 01/12/2026, mostra o aviso amarelo com o ícone de alerta. | Essencial | Obrigatório |

## Carteira que paga o excedente (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF321 | A aba Plano deve ter a seção "Carteira que paga o que passa da cota", com o texto da RN953 e da RN954, o e-mail do proprietário e o saldo da carteira. | Operações Sul: "marina.okabe@operacoessul.com.br · 186 credits". | Importante | Obrigatório |
| RF322 | O saldo abaixo de 1 crédito deve aparecer em destaque de erro. | Carteira com 0 credits mostra o saldo em vermelho. | Importante | Desejável |
| RF323 | O botão "Abrir carteira" deve abrir os Detalhes da Carteira do proprietário. | Bruna clica em "Abrir carteira" em Operações Sul; abre a carteira #1416. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI301 | `GET /a/plans/quotas/[workspaceId]` | É a fonte da seção "Cotas do período": `used`, `included_units`, `remaining`, `allow_overage`, `overage_price` e `recurring` de cada produto. | Obrigatório |
