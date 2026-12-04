# 4. Kanban

**Objetivo:** quem arrasta um cartão para uma coluna que exige dado preenche na hora só os campos que faltam; quem
desiste vê o cartão voltar para a coluna de origem.

**Depende de:** 1. A regra no campo; 2. Cobrança na API e no Spaceflow.

**Onde vale:** visualização Kanban da categoria, agrupada pelo campo de opções da regra (Categorias › uma categoria ›
visualização Kanban).

**Protótipo:** https://pernalombr4.github.io/prototipos/campo-obrigatorio-por-opcao

## A coluna que exige dado (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | A coluna de uma opção marcada na regra de algum campo deve mostrar o ícone de prancheta no cabeçalho, com a dica "Exige: <campos>" ao passar o mouse. | Exemplo: a coluna Cancelado mostra a prancheta e "Exige: Motivo do cancelamento". | Importante | Desejável |

## A janela "Mover para" (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF302 | Quando a pessoa solta o cartão numa coluna cuja opção exige campos vazios no item, o quadro deve abrir a janela "Mover para <opção>" só com os campos que faltam. | Exemplo: soltar a DEM-4106 em Cancelado abre "Mover para Cancelado" com o Motivo do cancelamento. | Essencial | Obrigatório |
| RF303 | A janela deve dizer "Para mover, preencha o campo abaixo." com 1 campo e "Para mover, preencha os <n> campos abaixo." com mais de 1, e mostrar o título do item, a referência e "<origem> para <destino>". | Exemplo: "DEM-4106 · Em progresso para Cancelado". | Importante | Obrigatório |
| RF304 | "Mover para" › <opção>, no menu do cartão, deve abrir a janela "Mover para <opção>" quando a opção exige campos vazios. | Exemplo: menu do cartão › Mover para › Cancelado abre a janela. | Essencial | Obrigatório |
| RF305 | Se a pessoa clica em Mover com um campo vazio, a janela deve mostrar "Preencha para mover." no campo e não gravar. | A janela continua aberta com a mensagem. | Essencial | Obrigatório |
| RF306 | Quando a pessoa preenche os campos e clica em Mover, o quadro deve gravar a opção e os campos juntos (RN906) e mostrar "Movido para <opção>". | Exemplo: a DEM-4106 fica em Cancelado com o motivo preenchido. | Essencial | Obrigatório |
| RF307 | Quando a pessoa clica em Cancelar, aperta Esc, fecha pelo X ou clica fora da janela, o quadro deve devolver o cartão à coluna de origem, sem gravar, e mostrar "Nada mudou. O cartão voltou para a coluna de origem.". | Exemplo: soltar em Cancelado e apertar Esc deixa a DEM-4106 em Em progresso. | Essencial | Obrigatório |
| RF308 | Quando os campos exigidos já estão preenchidos no item, o quadro deve mover o cartão sem abrir a janela. | Exemplo: uma demanda com o motivo já preenchido vai para Cancelado direto. | Essencial | Obrigatório |
| RF309 | O menu do cartão deve dizer "Mover para", como a janela. | O menu mostra "Mover para", não "Enviar para". | Desejável | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P301 | O `EnKanbanBoard` do SDK não tem um lugar próprio no cabeçalho da coluna para o sinal; usar o ícone da coluna troca o ícone que ela já tiver. O sinal pede um lugar novo no SDK? | time técnico (SDK) | O RF301. |
