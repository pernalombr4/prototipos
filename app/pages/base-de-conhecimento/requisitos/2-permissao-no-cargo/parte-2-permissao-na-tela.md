# 2. A permissão nas rotas e na tela

**Objetivo:** cada pessoa vê e faz nas bases só o que o cargo dela permite, e a rota recusa o que o cargo não
permite, venha o pedido da tela, da API ou de uma integração.

**Depende de:** 1. Bases de conhecimento na tela do cargo.

**Onde vale:** as rotas `knowledge-bases`; a tela Bases de conhecimento; o item do menu.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. Na barra de baixo, o seletor de perfil:
Rafael Monteiro (Analista jurídico) não vê Políticas de RH; Joana Freitas (Atendente) vê só Procedimentos do
atendimento e Perguntas respondidas.

## As rotas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | A lista de bases deve devolver só as bases em que a pessoa tem Ver (RN901, RN904). | Pela API, com a chave de Joana Freitas, a lista devolve 2 bases. | Essencial | Obrigatório |
| RF102 | Se a pessoa pede uma base em que não tem Ver, a rota deve responder 403. | Joana pede Políticas de RH pela referência: 403. | Essencial | Obrigatório |
| RF103 | Se a pessoa sem Criar no grupo "Bases de conhecimento" pede para criar uma base, a rota deve responder 403 (RN903, linha 1). | Joana, sem Criar, tenta criar "Teste": 403, e nada é criado. | Essencial | Obrigatório |
| RF104 | Se a pessoa sem Editar na base pede para alterar a base, a rota deve responder 403 (RN903, linha 3). | Rafael, só com Ver em Perguntas respondidas, tenta renomear: 403. | Essencial | Obrigatório |
| RF105 | Se a pessoa sem Excluir na base pede para excluir a base, a rota deve responder 403 (RN903, linha 4). | Rafael, sem Excluir em Respostas a ofícios judiciais, tenta excluir: 403, e a base continua. | Essencial | Obrigatório |
| RF106 | Cada rota de documento e de busca de uma base deve exigir Ver na base. | Joana busca em Políticas de RH pela rota de busca da base: 403. | Essencial | Obrigatório |
| RF107 | A busca sem base escolhida deve procurar só nas bases em que a pessoa tem Ver. | Joana busca "férias" sem escolher base: nada de Políticas de RH volta. | Essencial | Obrigatório |

## A tela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF108 | Enquanto a pessoa não tem Ver em base alguma do workspace, o menu não deve mostrar o item Bases de conhecimento. | Cargo sem ação nas bases: Módulos mostra só Assinaturas. | Essencial | Obrigatório |
| RF109 | Enquanto a pessoa não tem Criar, a lista não deve mostrar "Nova base". | Joana não vê "Nova base". | Essencial | Obrigatório |
| RF110 | O menu ⋮ da base deve mostrar "Editar" só com Editar na base, e "Enviar para Lixeira" só com Excluir na base. | Rafael, só com Ver em Perguntas respondidas, vê só "Copiar Link" nessa base. | Essencial | Obrigatório |
| RF111 | Quando o workspace tem bases que a pessoa não vê, a lista deve mostrar, abaixo da tabela e com um cadeado, o aviso "Há N bases que você não vê." com o texto do protótipo. | Joana vê "Há 2 bases que você não vê. Quem administra cada base libera o acesso." | Importante | Desejável |
| RF112 | Se a pessoa abre pelo endereço uma base que não vê, a tela deve mostrar "Você não tem acesso a esta base" e o nome do dono da base, sem nada do conteúdo. | Joana abre o link de Políticas de RH: a tela mostra o aviso com "Fale com Lívia Arantes." | Essencial | Obrigatório |

## Não funcionais, restrições e transição (RNF, RS, RT)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RS101 | A permissão deve ser conferida no back, em cada rota; esconder o botão na tela não basta. Imposta por: decisão de produto D1 (permissão só no cargo). | Pela API, sem o botão na tela, a ação sem permissão volta 403. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | O aviso "Há N bases que você não vê" revela que as bases existem. Ele fica, ou sai? | produto | Sem o aviso, o RF111 sai, e a lista não diz o total do workspace |
