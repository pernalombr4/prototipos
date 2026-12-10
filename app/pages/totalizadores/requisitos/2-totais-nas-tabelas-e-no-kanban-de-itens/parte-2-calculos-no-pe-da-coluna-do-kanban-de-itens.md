# 2. Cálculos no pé da coluna do kanban de itens

**Objetivo:** quem acompanha o kanban de itens vê, no pé de cada coluna, a soma, a média ou a contagem que interessa
naquela coluna, e no topo, quantos itens a coluna tem de verdade.

**Depende de:** 1. Linha de totais na tabela de itens.

**Onde vale:** Categorias › <categoria>, visualização em kanban da tela nova de itens: o topo e o pé de cada coluna e a
engrenagem "Mais opções" da barra.

**Protótipo:** https://pernalombr4.github.io/prototipos/totalizadores/. Na barra do protótipo, "Ir para › Contratos ·
Funil (kanban)". A coluna Encerrado começa sem cálculo; clicar num cálculo do pé ou em "Adicionar cálculo" abre o menu.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN301 | Cada coluna do kanban tem os seus cálculos, até 3. Uma coluna pode ter cálculo e a vizinha não. | Assinado com "Soma · Valor do contrato"; Encerrado sem cálculo. | Obrigatório |
| RN302 | Um cálculo (campo e operação) aparece no máximo 1 vez em cada coluna. | Adicionar "Soma · Valor do contrato" numa coluna que já o tem não cria a 2ª linha. | Obrigatório |

## Contagem do topo da coluna (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | O número do topo de cada coluna deve contar todos os itens da coluna que passam no filtro e na pesquisa (RN903), e não só os cartões carregados. | Exemplo: coluna Assinado com 120 itens e 50 cartões carregados: o topo mostra "120 Assinado". | Essencial | Obrigatório |

## O pé da coluna (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF302 | Com "Mostrar cálculos" marcado, o pé de cada coluna com cálculo deve mostrar 1 linha por cálculo, com o rótulo "<Operação> · <Campo>" e o valor (RN906, RN907), para cada pessoa que usa a visualização (RN908). | Exemplo: coluna Assinado: "Soma · Valor do contrato" e o valor em reais. | Essencial | Obrigatório |
| RF303 | O valor de cada cálculo deve cobrir todos os itens da coluna que passam no filtro e na pesquisa (RN903, RN904). | Exemplo: coluna com 120 itens e 50 carregados: a Soma soma os 120. | Essencial | Obrigatório |
| RF304 | O rótulo que não cabe na largura da coluna deve terminar em reticências, com o rótulo inteiro na dica. | Exemplo: "Preenchidos · Valor do contrato" cortado mostra o nome inteiro ao passar o mouse. | Desejável | Desejável |
| RF305 | Ao passar o mouse ou focar o valor, uma dica deve dizer sobre quantos valores o total foi calculado. | Exemplo: "Soma de 7 valores preenchidos."; "Contado sobre 8 linhas." | Desejável | Desejável |
| RF306 | Numa coluna sem cálculo, quem pode editar a visualização (RN901) deve ver "+ Adicionar cálculo" no pé, sempre visível. | Exemplo: coluna Encerrado: o pé com "Adicionar cálculo". | Essencial | Obrigatório |
| RF307 | Numa coluna sem cálculo, quem só usa a visualização não deve ver pé. | Exemplo: "Papel › Só usa": a coluna Encerrado termina no último cartão. | Essencial | Obrigatório |
| RF308 | Com "Mostrar cálculos" desmarcado, cada coluna deve terminar no último cartão, sem pé e sem espaço reservado, para cada pessoa que usa a visualização. | Exemplo: desmarcar no Funil de contratos: os pés somem das 4 colunas. | Essencial | Obrigatório |
| RF309 | Quando os cartões da coluna mudam (criar, mover, editar o campo calculado, filtrar ou pesquisar), o sistema deve recalcular o pé e o topo das colunas afetadas. | Exemplo: mover um contrato de R$ 48.000,00 de Assinado para Encerrado: a Soma de Assinado cai R$ 48.000,00, e o topo das 2 colunas muda. | Essencial | Obrigatório |

## Editar o cálculo no pé (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF310 | Para quem pode editar a visualização (RN901), clicar num cálculo do pé deve abrir o menu com: o nome da coluna ("Coluna Assinado"), "Aplicar a todas as colunas", as operações do campo (RN905), "Campo", "Adicionar cálculo" e "Remover cálculo". | Exemplo: clicar em "Soma · Valor do contrato" na coluna Assinado abre o menu nessa ordem. | Essencial | Obrigatório |
| RF311 | "Adicionar cálculo" do menu deve aparecer só enquanto a coluna tem menos de 3 cálculos. | Exemplo: coluna com 3 cálculos: o menu sem "Adicionar cálculo". | Essencial | Obrigatório |
| RF312 | "+ Adicionar cálculo" do pé deve abrir o nome da coluna, "Aplicar a todas as colunas" e a lista de campos, cada um com as operações dele (RN905). | Exemplo: coluna Encerrado: "Coluna Encerrado", a opção e os campos da categoria. | Essencial | Obrigatório |
| RF313 | "Aplicar a todas as colunas" deve vir desligado a cada vez que o menu abre. | Exemplo: ligar a opção, fechar o menu e abrir de novo: a opção desligada. | Essencial | Obrigatório |
| RF314 | Com "Aplicar a todas as colunas" desligado, trocar a operação, trocar o campo, adicionar e remover devem valer só para a coluna clicada. | Exemplo: remover "Soma · Valor do contrato" de Assinado: só Assinado perde o cálculo, e o toast "Cálculo removido da coluna Assinado." aparece. | Essencial | Obrigatório |
| RF315 | Com "Aplicar a todas as colunas" ligado, adicionar deve pôr o cálculo em cada coluna que ainda não o tem e tem menos de 3 cálculos (RN301, RN302). | Exemplo: adicionar "Média · Parcelas" com a opção ligada: as colunas com espaço ganham a Média, e o toast "Cálculo salvo em todas as colunas." aparece. | Essencial | Obrigatório |
| RF316 | Com "Aplicar a todas as colunas" ligado, trocar a operação ou o campo deve substituir aquele cálculo em todas as colunas e pôr o novo nas colunas que não o tinham e têm espaço. | Exemplo: trocar "Soma · Valor do contrato" por "Média · Valor do contrato" com a opção ligada: as 4 colunas mostram a Média. | Essencial | Obrigatório |
| RF317 | Com "Aplicar a todas as colunas" ligado, remover deve tirar aquele cálculo de todas as colunas. | Exemplo: remover "Soma · Valor do contrato" com a opção ligada: nenhuma coluna mostra a Soma, e o toast "Cálculo removido de todas as colunas." aparece. | Essencial | Obrigatório |
| RF318 | Quando a pessoa troca o campo de um cálculo e a operação atual não vale para o campo novo, o sistema deve usar a 1ª operação do campo novo. | Exemplo: "Soma · Valor do contrato", Campo › Cliente: vira "Preenchidos · Cliente". | Importante | Obrigatório |
| RF319 | Uma coluna nova (opção nova no campo que agrupa o kanban) deve nascer sem cálculo. | Exemplo: criar a opção "Suspenso" no campo Status: a coluna Suspenso aparece sem cálculo, com "Adicionar cálculo" para quem edita. | Importante | Obrigatório |
| RF320 | Quem só usa a visualização deve ver os valores do pé, sem menu e sem "Adicionar cálculo". | Exemplo: "Papel › Só usa": o clique no cálculo não abre menu. | Essencial | Obrigatório |
| RF321 | Cada mudança no pé deve ficar salva na visualização, para todas as pessoas que a usam (RN908). | Exemplo: remover o cálculo de Assinado e recarregar a página: Assinado continua sem cálculo. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI301 | a configuração da visualização (`config.totais.quadro` de `c_model_views`) | Deve guardar 1 lista de cálculos por coluna, com o valor da coluna como chave: `{ "Assinado": [{ "campo": "valor", "operacao": "soma" }] }`. A chave de uma coluna apagada fica guardada e não aparece. | Obrigatório |
| RI302 | agregação de itens (Soma, Média, Mínimo e Máximo) | Deve aceitar o agrupamento pelo campo da coluna e devolver os valores de todas as colunas em 1 chamada por quadro, com a união dos cálculos das colunas; cada coluna mostra os seus. | Obrigatório |
| RI303 | a contagem de itens (`GET /ws/types/:slug/items/count`) | O topo de cada coluna, Preenchidos e Vazios saem dela, com o filtro e a pesquisa da tela e o valor da coluna. | Obrigatório |
| RI304 | `EnKanbanBoard` do SDK | Deve ganhar o espaço no pé de cada coluna e receber de fora o número do topo da coluna, no lugar da quantidade de cartões carregados. | Obrigatório |
| RI305 | a configuração da visualização, ao salvar | O back-end pode apagar a chave de uma coluna que não existe mais no campo que agrupa o kanban. | Opcional |
