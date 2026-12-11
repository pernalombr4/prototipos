# 2. Tela da base e lista de entradas

**Objetivo:** a pessoa abre uma base, vê as entradas numa tabela no padrão do produto, filtra por status e por
coluna, age numa entrada pelo menu da linha e em várias de uma vez pela seleção.

**Depende de:** 1. Dono, configuração e campos da base.

**Onde vale:** a tela de cada base, aba Entradas.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. Na barra de baixo, "Base de ofícios";
o seletor de estado mostra Vazio, Primeiro acesso e Erro; o seletor de perfil mostra a base só para ver (Joana
Freitas na base de ofícios).

## O topo e a barra (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF091 | O topo da base deve ter o botão de voltar para Bases de conhecimento, o nome da base em título e a descrição numa linha, acima das abas. | Respostas a ofícios judiciais abre com o título e a descrição acima da aba Entradas. | Importante | Obrigatório |
| RF092 | A barra deve ter, à direita, Colunas visíveis, a engrenagem com "Configurar a base" e "Nova entrada". | A engrenagem abre o menu com "Configurar a base", que abre o modal "Configurar Respostas a ofícios judiciais". | Essencial | Obrigatório |
| RF093 | "Nova entrada" deve abrir a entrada nova na gaveta, na coleção aberta. | Com a coleção Peru aberta, a entrada nova vem com a coleção Peru. | Essencial | Obrigatório |

## Botões de status (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF094 | A 2ª linha da barra deve ter os botões de status "Publicadas", "Rascunhos" e "Arquivadas", cada um com a quantidade de entradas da coleção aberta entre parênteses. | Coleção Peru: "Publicadas (15)", com a quantidade de publicadas no Peru. | Essencial | Obrigatório |
| RF095 | Clicar num botão de status deve deixar na tabela só as entradas daquele status. | "Rascunhos" mostra só rascunhos. | Essencial | Obrigatório |
| RF096 | Clicar de novo no botão de status ativo deve desligá-lo. | O 2º clique em "Rascunhos" volta a mostrar as entradas de cada status. | Importante | Obrigatório |

## A tabela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF097 | A tabela deve ter as colunas Ações, Título, Arquivos, Coleção, uma coluna para cada um dos 2 primeiros campos de Lista da base, Status, Criada em e Atualizada em, nesta ordem. | A base de ofícios mostra País e Tipo de ofício depois de Coleção, com Ações em 1º. | Essencial | Obrigatório |
| RF098 | A coluna Arquivos deve mostrar o clipe e a quantidade de arquivos da entrada. | Entrada com 1 PDF mostra o clipe e "1". | Importante | Obrigatório |
| RF099 | Com o mouse na coluna Arquivos, um quadro deve listar cada arquivo da entrada com o tamanho e o status da leitura: "Na fila", "Lendo", "Pronto para a IA" ou "Falhou". | O quadro mostra "Modelo assinado Peru Embargo de conta.pdf", o tamanho e "Pronto para a IA". | Importante | Desejável |
| RF100 | A coluna Criada em deve mostrar a data da 1ª gravação da entrada. | Entrada criada em 03/02/2026 e editada depois: Criada em continua 03/02/2026. | Importante | Obrigatório |
| RF101 | Cada coluna, menos Ações, deve ordenar e filtrar pelo cabeçalho, como as tabelas de itens; as colunas de data filtram com o seletor de data do produto. | Filtro de Atualizada em com "Últimos 30 dias" deixa só as entradas alteradas no mês. | Importante | Obrigatório |
| RF102 | O clique na linha deve abrir a entrada na gaveta. | Clique em "Embargo de conta (Peru)" abre a gaveta, com a lista atrás. | Essencial | Obrigatório |

## Menu da linha (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF103 | O menu ⋮ da linha deve ter, nesta ordem: Editar, Duplicar, Alterar status, Arquivar (Desarquivar na entrada arquivada), Enviar para Lixeira e Copiar Link. | O menu de uma publicada mostra as 6 ações. | Essencial | Obrigatório |
| RF104 | "Editar" deve abrir a entrada na página inteira. | "Editar" em "Embargo de conta (Peru)" abre a página da entrada, com o endereço próprio. | Essencial | Obrigatório |
| RF105 | "Duplicar" deve criar uma cópia da entrada como rascunho, com título, conteúdo, coleção e campos iguais aos da original. | Duplicada, a tabela ganha a cópia em Rascunho, e o toast "Entrada duplicada como rascunho." aparece. | Importante | Obrigatório |
| RF106 | "Alterar status" deve abrir o submenu com Rascunho, Publicada e Arquivada. | O submenu abre com os 3 status, também pela seta para a direita do teclado. | Essencial | Obrigatório |
| RF107 | A escolha no submenu deve gravar o status na entrada. | Publicada trocada para Rascunho: a coluna Status mostra Rascunho, e o toast "Entrada salva." aparece. | Essencial | Obrigatório |
| RF108 | "Desarquivar" deve devolver a entrada arquivada como publicada. | O toast "Entrada de volta como publicada." aparece, e o status vira Publicada. | Importante | Obrigatório |
| RF109 | "Enviar para Lixeira" deve mandar a entrada para a lixeira (RN904). | O toast "Entrada na lixeira por 30 dias." aparece, e a linha some. | Essencial | Obrigatório |

## Seleção em lote (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF110 | Com 1 ou mais entradas marcadas, a barra deve mostrar, à esquerda, a contagem "N Selecionadas", Publicar, Mais ações (Arquivar), Excluir e Limpar seleção, só com ícone e dica. | 2 marcadas: "2 Selecionadas" e os 4 botões aparecem na barra. | Essencial | Obrigatório |
| RF111 | "Publicar" deve publicar as entradas marcadas. | 2 rascunhos marcados e publicados: o toast "2 publicadas." aparece. | Essencial | Obrigatório |
| RF112 | "Arquivar", em Mais ações, deve arquivar as entradas marcadas. | 3 arquivadas: o toast "3 arquivadas." aparece. | Importante | Obrigatório |
| RF113 | "Excluir" deve abrir a confirmação "Excluir N entradas?" e, confirmada, mandar as entradas para a lixeira (RN904). | 2 excluídas: o toast "2 foram para a lixeira." aparece. | Essencial | Obrigatório |

## Estados e permissão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF114 | Enquanto a base ainda não recebeu a 1ª entrada, a tela deve mostrar o primeiro acesso da base: "A base <nome> está pronta para receber entradas", o texto e os 3 passos do protótipo. | Base recém-criada abre com o primeiro acesso. | Importante | Obrigatório |
| RF115 | Quando a base já teve entradas e está sem entrada, a tela deve mostrar "Nenhuma entrada nesta base" e o texto. | 2 entradas excluídas numa base de 2: o estado vazio aparece, sem os passos. | Importante | Obrigatório |
| RF116 | Quando o filtro ou a busca não acha entrada, a tabela deve mostrar "Nenhuma entrada encontrada. Troque a busca ou limpe os filtros." | Filtro de Título com "xyz": a mensagem aparece. | Importante | Obrigatório |
| RF117 | Se as entradas não carregam, a tela deve mostrar "Não foi possível carregar as entradas." e "Tentar de novo". | Com a rota fora do ar, o aviso aparece. | Importante | Obrigatório |
| RF118 | Enquanto a pessoa só tem Ver na base (RN903), a tela deve mostrar, abaixo das abas, o aviso "Seu cargo pode ver esta base..." do protótipo, sem "Nova entrada", sem a seleção e com só "Copiar Link" no menu da linha. | Joana em Respostas a ofícios judiciais vê o aviso e só as publicadas. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P091 | "Publicar" em lote numa entrada já publicada ou arquivada: ignora, ou publica a arquivada de volta? | produto | A contagem do toast e o status das arquivadas |
