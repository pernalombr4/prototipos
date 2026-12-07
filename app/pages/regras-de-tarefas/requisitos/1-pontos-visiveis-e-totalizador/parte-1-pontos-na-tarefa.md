# 1. Pontos na tarefa

**Objetivo:** o membro vê os pontos de cada tarefa no quadro e no painel, e informa o número ao criar ou editar a tarefa.

**Onde vale:** Tarefas › Rápidas: o cartão do quadro, o painel da tarefa (DETALHES e "Detalhes da tarefa") e o modal "Nova tarefa".

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas/. Clique num cartão para abrir o painel; "Papel › Membro" mostra o campo sem edição.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | Só quem criou a tarefa ou administra o workspace pode alterar os pontos dela. | Membro que não criou a tarefa vê o número sem poder alterar. | Obrigatório |

## Selo no cartão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | O cartão da tarefa com mais de 0 pontos deve mostrar o selo de pontos, com o ícone de estrela e o número, ao lado do selo da prioridade. | Tarefa "Corrigir o acesso negado ao painel financeiro" com 10 pontos: selos "Urgente" e "10". | Essencial | Obrigatório |
| RF002 | O cartão da tarefa com 0 pontos deve ficar sem o selo de pontos. | Tarefa com 0 pontos: só o selo da prioridade. | Importante | Obrigatório |
| RF003 | Ao passar o mouse no selo, o sistema deve mostrar a dica com o total ("10 pontos"). | Selo "10": dica "10 pontos". | Importante | Desejável |

## Pontos no painel da tarefa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF011 | O painel da tarefa deve mostrar "Pontos" em DETALHES e no formulário "Detalhes da tarefa". | Painel da tarefa com 10 pontos: "Pontos 10" nos 2 lugares. | Essencial | Obrigatório |
| RF012 | Quando quem pode alterar os pontos (RN001) muda o número no formulário "Detalhes da tarefa" e sai do campo, o sistema deve gravar o número na tarefa. | Quem criou a tarefa troca 10 por 12 e sai do campo: toast "Pontos alterados para 12.", e o cartão mostra "12". | Essencial | Obrigatório |
| RF013 | Para quem não pode alterar os pontos (RN001), o formulário deve mostrar o número sem edição, com o cadeado e o texto "Somente quem criou a tarefa ou administra o workspace altera os pontos.". | "Papel › Membro" no protótipo: o número, o cadeado e o texto, sem campo editável. | Essencial | Obrigatório |
| RF014 | O campo Pontos, no painel e no modal "Nova tarefa", deve aceitar só número inteiro a partir de 0 (RN901). | Digitar "-3" e sair do campo: o campo fica em 0. O botão "−" para em 0. | Importante | Obrigatório |

## Pontos na criação da tarefa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF021 | O modal "Nova tarefa" deve ter o campo "Pontos", depois de Prioridade, começando em 0, com a ajuda "Número inteiro, a partir de 0.". | Abrir "Nova tarefa": "Pontos 0" abaixo de Prioridade. | Essencial | Obrigatório |
| RF022 | Ao criar, o sistema deve gravar os pontos informados na tarefa (RN901). | Criar "Revisar contrato" com 5 pontos: o cartão mostra o selo "5". | Essencial | Obrigatório |
