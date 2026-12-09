# 1. Regra do uso ilimitado no back

**Objetivo:** a carteira guarda o modo de uso, e a cobrança de IA deixa de bloquear por saldo a carteira em "Uso
ilimitado", sem deixar de debitar.

**Onde vale:** o back: a carteira (en-financial), a cobrança de uso de IA e as rotas de carteira do admin.

## Modo da carteira (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | A carteira deve guardar o modo de uso, com os 2 valores da RN901. | Exemplo: carteira #1418 gravada com "Uso ilimitado"; a leitura devolve "Uso ilimitado". | Essencial | Obrigatório |
| RF002 | Cada carteira que já existe deve ficar em "Créditos limitados" depois da migração (RN901). | Depois do deploy, todas as carteiras de develop devolvem "Créditos limitados". | Essencial | Obrigatório |
| RF003 | Quando o modo passa a "Uso ilimitado", a carteira deve guardar a data e a hora da troca. | Bruna libera a carteira #1418 em 03/11/2026 às 10:12; a leitura devolve essa data. | Importante | Obrigatório |
| RF004 | Quando o modo volta a "Créditos limitados", a data da RF003 deve ser apagada. | Carteira #1418 volta para limitados; a leitura não devolve mais a data. | Importante | Desejável |

## Cobrança de IA (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF011 | Enquanto a carteira está em "Uso ilimitado", a cobrança de IA deve aceitar o uso com saldo abaixo de 1 crédito (RN902). | Exemplo: carteira ilimitada com saldo 0; o BENI responde, e o uso não volta com erro de saldo. | Essencial | Obrigatório |
| RF012 | Enquanto a carteira está em "Uso ilimitado", cada uso de IA deve gerar a transação de débito, mesmo com o saldo negativo (RN903). | Uso de 30 créditos com saldo 10: transação "Debit" de 30 e saldo -20. | Essencial | Obrigatório |
| RF013 | Enquanto a carteira está em "Créditos limitados", a cobrança de IA deve seguir a regra de hoje: bloqueia com saldo abaixo de 1 crédito. | Carteira limitada com saldo 0: o uso de IA volta com o erro de saldo de hoje. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI001 | `GET /a/financial/wallets` e `GET /a/financial/wallets/[id]` | Devem devolver o modo de uso, no campo <a definir>, e a data da RF003, no campo <a definir>. | Obrigatório |
| RI002 | `PUT /a/financial/wallets/[id]` | Deve receber o modo de uso no mesmo campo da RI001. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P001 | No workspace com plano e um produto que bloqueia ao passar da cota, a carteira ilimitada também libera esse bloqueio? A demanda fala só de "saldo insuficiente"; o protótipo não libera. | Raul | A RF011 passaria a valer também para o bloqueio da cota |
| P002 | O modo ilimitado vale também para o processamento de arquivo e o módulo jurídico, que hoje bloqueiam por saldo, ou só para IA? | Redatora | Novas linhas em "Cobrança de IA", uma por cobrança |
| P003 | A troca de modo precisa ficar no log de auditoria do admin, com quem mudou e quando? | Redatora | Nova linha em "Modo da carteira" |
