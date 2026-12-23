# 1. Chancela do workspace

**Objetivo:** a pessoa escolhe, no painel do Word, entre a própria chancela e uma chancela do cadastro do workspace, e a chancela do workspace entra no documento na posição, nas páginas e no tamanho escolhidos.

**Onde vale:** a seção Chancela da camada "Chancelar documento" e da camada "Salvar em um item" do painel do ENSPACE no Word.

**Protótipo:** https://pernalombr4.github.io/prototipos/chancela-no-word/, botão "Chancelar", Tipo de chancela "Chancela do workspace".

## O tipo de chancela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF501 | A seção Chancela deve mostrar o campo "Tipo de chancela", com o "?" "A imagem da chancela: a sua (chancela do usuário) ou uma do cadastro do workspace (chancela do workspace).". | O campo aparece no início da seção Chancela. | Essencial | Obrigatório |
| RF502 | O campo "Tipo de chancela" deve oferecer "Chancela do usuário", marcada ao abrir a camada, com a ajuda "A sua chancela, cadastrada em Configurações › Chancelas.", e "Chancela do workspace", com a ajuda "Uma chancela do cadastro do workspace, em Configurações › Chancelas.". | As 2 opções aparecem, cada uma com o "?". | Essencial | Obrigatório |
| RF503 | Com a opção de chancela por membro desligada nas configurações do workspace, o campo "Tipo de chancela" deve ficar em "Chancela do workspace", sem poder trocar, com a instrução "A chancela do usuário está desligada nas configurações do workspace, em Sistema.". | Exemplo: com a opção desligada, a camada abre na Chancela do workspace. | Essencial | Obrigatório |
| RF504 | Se o membro não tem chancela cadastrada, o aviso "Você não tem chancela cadastrada." deve dizer "Peça a quem administra o workspace para cadastrar a sua chancela em Configurações › Chancelas. Até lá, use uma chancela do workspace." e ter o botão "Usar uma chancela do workspace", que troca o tipo para "Chancela do workspace". | Exemplo: Otávio Prado clica no botão, e o campo "Chancela" aparece. | Essencial | Obrigatório |

## A chancela do cadastro (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF505 | Com "Chancela do workspace", a seção deve mostrar o campo "Chancela", obrigatório, com as chancelas do workspace do cadastro (RN951), o placeholder "Selecione uma chancela" e a instrução "As chancelas ficam no ENSPACE, em Configurações › Chancelas.". | Exemplo: a lista mostra Jurídico Aurora, Filial Buenos Aires, Filial Bogotá e Diretoria financeira. | Essencial | Obrigatório |
| RF506 | Cada opção do campo "Chancela" deve ter o "?" com a descrição da chancela no cadastro. | Exemplo: o "?" de Filial Bogotá mostra "Advogado responsável: Andrés Galeano.". | Importante | Desejável |
| RF507 | A chancela escolhida deve aparecer em miniatura ao lado do campo "Chancela". | Exemplo: escolher Filial Bogotá mostra a miniatura dela. | Importante | Desejável |
| RF508 | Abaixo do campo "Chancela", o botão "Gerenciar chancelas" deve abrir Configurações › Chancelas no ENSPACE, no navegador. | O botão abre a tela do cadastro. | Importante | Desejável |
| RF509 | Com "Chancela do workspace", a seção deve mostrar o campo "Tamanho da chancela", com o "?" "Automático usa o tamanho da imagem, até 80×80. Personalizado define a largura e a altura.", e as opções "Automático (tamanho da imagem, até 80×80)", marcada ao abrir a camada, e "Personalizado". | O campo aparece abaixo da posição. | Essencial | Obrigatório |
| RF510 | Com "Personalizado", a seção deve mostrar os campos "Largura" e "Altura", cada um com a instrução "De 1 a 80.", e a chancela entra nessa largura e nessa altura, em pontos. | Exemplo: Personalizado com largura 60 e altura 40 aplica a chancela em 60 por 40. | Essencial | Obrigatório |
| RF511 | Se a largura ou a altura está fora de 1 a 80, o botão não deve aplicar, e o campo mostra "Use um número de 1 a 80.". | Exemplo: altura 120 mostra o erro. | Essencial | Obrigatório |
| RF512 | Se a Chancela do workspace está escolhida sem chancela no campo "Chancela", o botão não deve aplicar, e o campo mostra "Selecione uma chancela.". | O clique sem chancela mostra o erro no campo. | Essencial | Obrigatório |

## A aplicação e o resultado (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF513 | A chancela do workspace deve entrar no documento com a imagem do cadastro na hora de aplicar (RN952), na posição, nas páginas e no tamanho escolhidos. | Exemplo: Filial Bogotá com "Somente a última página" entra depois do último parágrafo, à direita. | Essencial | Obrigatório |
| RF514 | O resultado deve dizer "a chancela <nome>" no lugar de "a sua chancela". | Exemplo: "A chancela Jurídico Aurora entrou depois do último parágrafo, à direita.". | Importante | Obrigatório |
| RF515 | Se a chancela escolhida deixou de existir no cadastro ou a imagem não pode ser lida, a camada deve mostrar "A chancela não foi aplicada." com "A chancela <nome> não existe mais em Configurações › Chancelas. Nada foi inserido no documento." e "Tentar de novo", e nada é inserido nem salvo (RN954). | Exemplo: Filial Bogotá é excluída com a camada aberta; aplicar mostra "A chancela Filial Bogotá não existe mais em Configurações › Chancelas. Nada foi inserido no documento.". | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S501 | Suposição: o plugin lê o cadastro de chancelas pela API do cadastro de chancelas do card [\[SPACEFLOW\] MVP: gerar, aprovar e carimbar um PDF](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE883A9CE772AF40C0B246FAAA302FF), com o nome, a descrição e a imagem de cada chancela do workspace. | time técnico | O RF505 e o RF506. |
