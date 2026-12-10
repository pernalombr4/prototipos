# 1. Linha de totais na tabela de itens

**Objetivo:** quem usa a tabela de itens vê a soma, a média, o mínimo, o máximo ou a contagem de preenchidos e vazios
de cada coluna, sobre todos os itens do filtro, sem exportar para planilha.

**Onde vale:** Categorias › <categoria>, visualização em tabela da tela nova de itens: a linha de totais abaixo da
última linha, o botão de calculadora na coluna dos checkboxes e a engrenagem "Mais opções" da barra.

**Protótipo:** https://pernalombr4.github.io/prototipos/totalizadores/. Abre na tabela Carteira; na barra do protótipo,
"Papel › Só usa" mostra o que vê quem não edita a visualização, e "Cálculos" troca entre com cálculos, ligados sem
cálculo e desligados.

## Mostrar e esconder os cálculos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | Para quem pode editar a visualização (RN901), o menu da engrenagem "Mais opções" deve ter a opção de marcar "Mostrar cálculos", abaixo de Lixeira e Ações em lote. | Exemplo: "Papel › Edita a visualização": o menu mostra "Mostrar cálculos" marcado; "Papel › Só usa": o menu sem a opção. | Essencial | Obrigatório |
| RF202 | Cada visualização deve começar com "Mostrar cálculos" marcado e sem nenhum cálculo. | Exemplo: visualização nova em tabela: a opção marcada e nenhuma coluna com cálculo. | Essencial | Obrigatório |
| RF203 | Com "Mostrar cálculos" desmarcado, a tabela deve terminar na última linha, sem linha de totais e sem espaço reservado, para cada pessoa que usa a visualização. | Exemplo: desmarcar na Carteira: a linha de totais e o botão de calculadora somem, e o toast "Cálculos ocultos na visualização Carteira." aparece. | Essencial | Obrigatório |
| RF204 | Quando "Mostrar cálculos" é marcado de novo, a linha de totais deve voltar com os cálculos que estavam salvos. | Exemplo: Soma do Valor do contrato salva, desmarcar e marcar de novo: a Soma volta. | Essencial | Obrigatório |

## A linha de totais (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF205 | Com "Mostrar cálculos" marcado e 1 cálculo ou mais, a tabela deve mostrar a linha de totais abaixo da última linha da página, com a altura de uma linha da tabela, para cada pessoa que usa a visualização. | Exemplo: Carteira com Soma do Valor do contrato: a linha de totais abaixo da 10ª linha, com "Soma R$ 1.699.950,00". | Essencial | Obrigatório |
| RF206 | Com "Mostrar cálculos" marcado e nenhum cálculo, quem pode editar a visualização deve ver a linha de totais com "Calcular" em cada coluna, sempre visível. | Exemplo: "Cálculos › Ligados, sem cálculo" e "Papel › Edita a visualização": "Calcular" em cada coluna. | Essencial | Obrigatório |
| RF207 | Com "Mostrar cálculos" marcado e nenhum cálculo, quem só usa a visualização não deve ver a linha de totais. | Exemplo: "Cálculos › Ligados, sem cálculo" e "Papel › Só usa": a tabela termina na última linha. | Essencial | Obrigatório |
| RF208 | Cada coluna deve aceitar 1 cálculo, a 1ª coluna também. | Exemplo: Preenchidos na coluna Referência e Soma no Valor do contrato, ao mesmo tempo. | Essencial | Obrigatório |
| RF209 | A célula com cálculo deve mostrar a operação e o valor, alinhados como a coluna: à direita no campo número, à esquerda nos outros (RN906, RN907). | Exemplo: "Soma R$ 1.699.950,00" à direita na coluna Valor do contrato; "Preenchidos 32" à esquerda na coluna Cliente. | Essencial | Obrigatório |
| RF210 | Ao passar o mouse ou focar um valor, uma dica deve dizer sobre quantos valores o total foi calculado. | Exemplo: "Média de 25 valores preenchidos." na Média; "Contado sobre 32 linhas." em Preenchidos. | Desejável | Desejável |
| RF211 | Quando a pesquisa, o filtro ou o período mudam, o sistema deve recalcular cada valor da linha de totais (RN903). | Exemplo: pesquisar "Transportes Lima" na Carteira: a Soma passa a somar só os contratos encontrados. | Essencial | Obrigatório |
| RF212 | Com a linha de totais à vista, a borda de cima da paginação deve separar a linha de totais da paginação. | Exemplo: entre a linha de totais e "Mostrando 1 a 10 de 32 resultados" aparece 1 linha de borda, sem espaço vazio. | Importante | Desejável |

## Escolher o cálculo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF213 | Com 1 cálculo ou mais na visualização, cada célula sem cálculo deve mostrar "Calcular" ao passar o mouse na linha de totais ou com o foco do teclado, só para quem pode editar a visualização (RN901). | Exemplo: Carteira com Soma no Valor do contrato: passar o mouse na linha mostra "Calcular" nas outras colunas. | Essencial | Obrigatório |
| RF214 | "Calcular" e a célula com cálculo devem abrir o menu com as operações do tipo do campo (RN905), nos grupos "Número" e "Contagem", só nas colunas cujo campo a pessoa pode ler (RN904). | Exemplo: clicar no cálculo da coluna Desconto, em percentual: "Número" com Média, Mínimo e Máximo, sem Soma; "Contagem" com Preenchidos e Vazios. | Essencial | Obrigatório |
| RF215 | Na célula com cálculo, o menu deve marcar a operação atual e ter "Nenhum", que tira o cálculo da coluna. | Exemplo: clicar em "Soma R$ 1.699.950,00", "Nenhum": a célula volta a "Calcular" e o toast "Cálculo removido da visualização Carteira." aparece. | Essencial | Obrigatório |
| RF216 | Na coluna dos checkboxes, quem pode editar a visualização deve ter o botão só com o ícone de calculadora e a dica "Cálculos". | Exemplo: "Papel › Edita a visualização": o botão na linha de totais, alinhado aos checkboxes. | Importante | Obrigatório |
| RF217 | O botão "Cálculos" deve abrir o menu "Cálculos desta visualização", com cada coluna, a operação atual embaixo do nome e as operações num submenu, e "Ocultar cálculos" no fim. | Exemplo: o menu mostra "Valor do contrato" com "Soma" embaixo; o submenu dele tem as operações de número e de contagem. | Importante | Obrigatório |
| RF218 | "Ocultar cálculos" deve desmarcar "Mostrar cálculos" da visualização. | Exemplo: "Ocultar cálculos": a linha de totais some, e a engrenagem mostra "Mostrar cálculos" desmarcado. | Importante | Obrigatório |
| RF219 | Cada escolha de cálculo deve ficar salva na visualização, para todas as pessoas que a usam (RN908). | Exemplo: escolher Média em Parcelas e recarregar a página: a Média continua; outra pessoa que usa a Carteira vê a Média. O toast "Cálculo salvo na visualização Carteira." aparece. | Essencial | Obrigatório |
| RF220 | Quem só usa a visualização deve ver os valores, sem "Calcular", sem o botão de calculadora e sem menu ao clicar no valor. | Exemplo: "Papel › Só usa" com Soma salva: "Soma R$ 1.699.950,00" à vista e nada para editar. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI201 | a configuração da visualização (`config` de `c_model_views`) | Deve guardar a chave `totais`, hoje descartada pelo schema da visualização: `mostrar` (padrão sim), `tabela` (a operação de cada coluna, pelo `path` do campo, `{ "valor": "soma" }`) e `quadro` (a lista de cálculos de cada coluna do kanban, pelo valor da coluna, `{ "Assinado": [{ "campo": "valor", "operacao": "soma" }] }`). | Obrigatório |
| RI202 | a contagem de itens (`GET /ws/types/:slug/items/count`) | Preenchidos e Vazios saem dela, com o filtro, o período e a pesquisa da tela e o filtro de campo vazio. | Obrigatório |
| RI203 | agregação de itens (nova) | Deve devolver a Soma, a Média, o Mínimo e o Máximo de cada campo número pedido, em 1 chamada, no construtor de consulta da contagem de itens, com o filtro, a pesquisa e a permissão da lista e a conversão de número que o filtro de número já usa. | Obrigatório |
| RI205 | agregação de itens (nova) | Deve devolver, para cada cálculo, quantos valores preenchidos entraram nele. | Desejável |
| RI204 | `EnTable` do SDK | Deve ganhar o rodapé: 1 célula por coluna, também nas colunas de seleção e de ações, com o espaço para o botão e o valor de cada coluna. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P201 | O campo de uma coluna com cálculo é excluído ou muda de tipo: o cálculo some da visualização ou mostra um aviso? | redatora | Some: a chave `totais` limpa o campo ao salvar. Aviso: a célula mostra o motivo |
