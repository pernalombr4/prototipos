# 2. Liberar e voltar no admin

**Objetivo:** quem administra libera o uso ilimitado de uma carteira, ou volta para créditos limitados, vendo antes de
confirmar o que acontece com o uso de IA em cada workspace da carteira.

**Depende de:** 1. Regra do uso ilimitado no back.

**Onde vale:** o en-admin, nos Detalhes da Carteira (Financeiro › Wallets › carteira): a aba Data e o modal de
confirmação.

**Protótipo:** https://pernalombr4.github.io/prototipos/creditos-de-ia-no-admin/?tela=carteira&id=1416&aba=data

## Campo Uso de créditos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | A seção Status da aba Data deve ter o campo "Uso de créditos", com as opções "Créditos limitados" e "Uso ilimitado" (RN901). | Bruna abre a carteira #1416; o campo mostra "Créditos limitados". | Essencial | Obrigatório |
| RF102 | Cada opção do campo deve mostrar a descrição do efeito: "O uso de IA para quando o saldo fica abaixo de 1 crédito." e "O uso de IA não para por falta de saldo. Cada uso continua debitado da carteira e registrado nas transações.". | A lista aberta mostra as 2 descrições. | Importante | Obrigatório |
| RF103 | Quando o modo escolhido é diferente do gravado, "Salvar alterações" deve abrir o modal de confirmação, sem gravar. | Bruna escolhe "Uso ilimitado" e salva; o modal abre, e a carteira continua limitada. | Essencial | Obrigatório |
| RF104 | Quando o modo escolhido é o gravado, "Salvar alterações" deve gravar os outros campos sem abrir o modal. | Bruna muda só o Status e salva; o toast "Carteira atualizada" aparece sem modal. | Importante | Obrigatório |

## Confirmação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF111 | O modal deve ter o título "Liberar uso ilimitado" ou "Voltar para créditos limitados", conforme o modo escolhido. | Carteira ilimitada voltando: "Voltar para créditos limitados". | Essencial | Obrigatório |
| RF112 | O topo do modal deve mostrar o modo de antes, uma seta, o modo de depois e o "Saldo registrado" da carteira. | Carteira #1416: "Créditos limitados → Uso ilimitado", saldo 186 credits. | Importante | Obrigatório |
| RF113 | O saldo registrado abaixo de 1 crédito deve aparecer em destaque de erro. | Carteira #1418, com saldo -1.284, mostra o saldo em vermelho. | Importante | Desejável |
| RF114 | O modal deve listar cada workspace que a carteira atende, com as colunas Workspace, Plano (o nome ou "Sem plano") e "Uso de IA depois", pela RN904. | Carteira #1418 voltando para limitados: 2 linhas, cada uma com o efeito da tabela. | Essencial | Obrigatório |
| RF115 | Sem workspace na carteira, o modal deve dizer "O modo vale para os workspaces que passarem a usar a carteira." no lugar da lista. | Carteira #1409, sem workspace, mostra só o texto. | Importante | Obrigatório |
| RF116 | Ao liberar o uso ilimitado, o modal deve dizer "Cada uso continua debitado. O saldo registrado pode ficar negativo." (RN903). | A nota aparece abaixo da lista. | Importante | Obrigatório |
| RF117 | Ao voltar para limitados com o saldo abaixo de 1 crédito, o modal deve dizer "Uma recarga que deixe o saldo em 1 crédito ou mais libera o uso.". | Carteira #1418 voltando: a nota aparece. | Importante | Obrigatório |
| RF118 | Ao voltar para limitados com algum workspace com plano, o modal deve dizer "Dentro da cota do plano, o uso não depende do saldo.". | Carteira com 1 workspace com plano: a nota aparece. | Importante | Desejável |
| RF119 | O botão de confirmar deve ter o texto do título e gravar o modo e os outros campos do formulário. | Bruna confirma "Liberar uso ilimitado"; o toast "Carteira atualizada" aparece, e a carteira passa a ilimitada. | Essencial | Obrigatório |
| RF120 | "Cancelar" deve fechar o modal sem gravar. | Bruna cancela; a carteira continua no modo de antes. | Essencial | Obrigatório |
