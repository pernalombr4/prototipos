# 6. Valor e data do admin de ambientes

**Objetivo:** o en-admin recebe do admin de ambientes o valor no ambiente e a data em que a flag liga, mostra os 2 sem
editar, e a flag liga sozinha na data.

**Onde vale:** o en-admin de cada ambiente, na tela da flag e na lista de flags; o servidor que guarda as flags.

## Valor e data no en-admin (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF406 | O en-admin deve receber do admin de ambientes o valor no ambiente e a data em que a flag liga, conforme RN910. | O admin de ambientes marca 15/01/2027 09:00 para o timesheet; o en-admin de produção passa a ter essa data. | Essencial | Obrigatório |
| RF401 | Com o valor no ambiente Desligada e uma data marcada, o formulário da flag deve mostrar "Liga no ambiente em" só para leitura, com a data, a hora, o fuso e a origem "Admin de ambientes". | A flag do timesheet mostra "Liga no ambiente em 15/01/2027 09:00", "Horário de Brasília (UTC−3)", sem como editar. | Importante | Obrigatório |
| RF404 | Na lista de flags, a flag Desligada com data marcada deve mostrar o selo "Desligada" com um relógio no fim; o tooltip do selo, com o mouse ou com o foco do teclado, diz "Liga no ambiente em <data e hora>". | O mouse sobre o selo da flag do timesheet mostra "Liga no ambiente em 15/01/2027 09:00". | Desejável | Desejável |
| RF407 | A caixa do "Valor no ambiente" e o menu de 3 pontos da flag devem ter o atalho "Editar no admin de ambientes", que abre o admin de ambientes numa aba nova. | O atalho abre o admin de ambientes numa aba nova, e o en-admin continua aberto. | Desejável | Opcional |
| RF408 | O menu de 3 pontos da flag deve deixar de ter "Habilitar" e "Desabilitar". | O menu da flag do timesheet não tem "Habilitar" nem "Desabilitar". | Essencial | Obrigatório |

## Virada na data (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF402 | Na data e na hora marcadas, o sistema deve passar o valor no ambiente a Ligada, sem ação de ninguém, e manter "Quem pode mudar" como está. | Em 15/01/2027 às 09:00, Caio, membro de `cliente-a`, que não está na lista, passa a receber a flag Ligada; a flag continua "Ambiente e workspace". | Importante | Desejável |
| RF405 | A virada deve entrar no histórico da flag com o autor "Sistema". | O histórico mostra o evento de 15/01/2027 09:00 com o autor "Sistema". | Desejável | Opcional |

## Restrição e transição (RS, RT)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RS401 | O valor no ambiente e a data em que a flag liga não devem se editar no en-admin, conforme RN910. Imposto por Produtos. | O en-admin não tem campo nem rota que grave o valor no ambiente ou a data de ligar. | Essencial | Obrigatório |
| RT401 | Enquanto o admin de ambientes não existir, o time de desenvolvimento deve definir o valor no ambiente e a data de ligar por código ou pela configuração de cada ambiente. Critério de fim: o admin de ambientes no ar. | Hoje, ligar o timesheet em produção é uma mudança de configuração feita pelo dev; o en-admin mostra o valor novo depois dela. | Essencial | Obrigatório |
| RT402 | Enquanto o admin de ambientes não existir, o atalho "Editar no admin de ambientes" não deve aparecer. Critério de fim: o admin de ambientes no ar. | A caixa do "Valor no ambiente" e o menu de 3 pontos não têm o atalho. | Essencial | Obrigatório |
