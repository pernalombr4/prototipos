# 3. Carteira ilimitada nas telas do admin

**Objetivo:** quem administra reconhece a carteira ilimitada pelo símbolo de infinito em cada tela que mostra o saldo,
e continua vendo quanto ela já debitou.

**Depende de:** 1. Regra do uso ilimitado no back.

**Onde vale:** o en-admin: a lista de carteiras (Financeiro › Wallets), os Detalhes da Carteira e a tela do
workspace.

**Protótipo:** https://pernalombr4.github.io/prototipos/creditos-de-ia-no-admin/?tela=carteira&id=1418&aba=data

## Lista de carteiras (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | Na coluna Balance da lista de carteiras, a carteira em "Uso ilimitado" deve mostrar "∞ Ilimitado" no lugar do saldo. | A carteira #1418 mostra "∞ Ilimitado"; a #1417 continua com "2450.00". | Essencial | Obrigatório |

## Detalhes da Carteira (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF211 | A carteira em "Uso ilimitado" deve ter o selo "∞ Ilimitado" ao lado do selo de status. | A carteira #1418 mostra "active" e "∞ Ilimitado". | Importante | Obrigatório |
| RF212 | Na lista Details da carteira ilimitada, "Saldo" deve mostrar "∞ Ilimitado". | A carteira #1418 mostra "Saldo: ∞ Ilimitado". | Essencial | Obrigatório |
| RF213 | A lista Details da carteira ilimitada deve ter a linha "Saldo registrado", com o saldo e os débitos de cada uso (RN903). | A carteira #1418 mostra "Saldo registrado: -1.284 credits". | Essencial | Obrigatório |
| RF214 | A lista Details da carteira ilimitada deve ter a linha "Ilimitado desde", com a data e a hora da troca de modo. | A carteira #1418 mostra "Ilimitado desde: 03/11/2026, 10:12". | Importante | Desejável |

## Tela do workspace (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF221 | Na lista Details do workspace, a linha "Carteira" deve mostrar "∞ Ilimitado" quando a carteira do proprietário está em "Uso ilimitado". | Um workspace da carteira #1418 mostra "Carteira: ∞ Ilimitado". | Importante | Obrigatório |
| RF222 | Quando a aba Plano do épico Renovação dos créditos de IA pela cota do plano existir, a seção "Carteira que paga o que passa da cota" deve mostrar "∞ Ilimitado" no lugar do saldo da carteira ilimitada. | Workspace com plano e carteira ilimitada: a seção mostra o e-mail e "∞ Ilimitado". | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P201 | A aba Cobrança que o cliente vê no workspace também mostra o infinito? | Redatora | Nova linha nesta parte, fora do admin |
