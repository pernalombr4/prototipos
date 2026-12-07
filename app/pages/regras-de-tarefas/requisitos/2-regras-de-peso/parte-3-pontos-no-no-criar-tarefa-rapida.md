# 3. Pontos no nó Criar tarefa rápida

**Objetivo:** quem monta o fluxo escolhe como a tarefa criada pelo nó é pontuada: pelas regras do workspace, por regras próprias do nó ou pelo número ou variável de hoje.

**Depende de:** 2. Cálculo e explicação na tarefa.

**Onde vale:** Spaceflow, nó "Criar tarefa rápida", seção Classificação, campo "Pontos da tarefa".

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas/. "Ir para › Abrir o nó Criar tarefa rápida no Spaceflow" abre o nó; o canvas é resumido, e o que vale é o painel do nó.

## Como pontuar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF701 | O campo "Pontos da tarefa" deve oferecer "Como pontuar", com 3 opções: "Regras do workspace", "Regras deste nó" e "Número ou variável", cada uma com a ajuda dela. | A seção Classificação mostra as 3 opções. | Essencial | Obrigatório |
| RF702 | O nó novo deve abrir em "Regras do workspace". | Pôr um nó novo no fluxo: "Regras do workspace" marcado. | Essencial | Obrigatório |
| RF703 | O nó que já tem o número ou a variável de pontos preenchido deve abrir em "Número ou variável", com o valor que tinha. | Nó com "{{trigger.horas_estimadas}}": abre em "Número ou variável", com a variável. | Essencial | Obrigatório |
| RF704 | Sem regras de pontuação salvas no workspace, "Regras do workspace" deve ficar fora das opções. | Workspace sem regras: só "Regras deste nó" e "Número ou variável". | Importante | Obrigatório |

## Regras do workspace no nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF711 | Com "Regras do workspace", o nó deve mostrar o resumo das regras ("9 regras e 1 ponto base. Valem para toda tarefa rápida nova do workspace.") e o botão "Ver as regras". | O resumo e o botão no lugar do editor. | Importante | Obrigatório |
| RF712 | "Ver as regras" deve abrir o painel "Regras das Tarefas Rápidas" na aba Pontuação. | Clicar: Tarefas › Rápidas com a aba Pontuação aberta. | Importante | Desejável |
| RF713 | A tarefa criada pelo nó em "Regras do workspace" deve receber os pontos das regras do workspace, sobre a tarefa e o item ligado. | Fluxo "Triagem de chamados" com chamado VIP 3, Urgente e Bug: 11 pontos, origem "Calculado pelas regras do workspace na criação da tarefa.". | Essencial | Obrigatório |

## Regras deste nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF721 | Com "Regras deste nó", o nó deve mostrar o editor de regras da aba Pontuação: pontos base, mínimo, máximo e a lista de regras. | O editor dentro da seção Classificação. | Essencial | Obrigatório |
| RF722 | Os campos das regras do nó devem vir das variáveis do gatilho do fluxo, navegando pela relação, com a ajuda "Os campos vêm do gatilho do fluxo. Para usar o campo de outro item, siga a relação: Chamado › Cliente › Tier.". | O seletor chega a "Chamado › Cliente › Tier". | Essencial | Obrigatório |
| RF723 | A tarefa criada pelo nó em "Regras deste nó" deve receber os pontos dessas regras, com a origem "Calculado pelas regras do nó, no fluxo <fluxo>, na criação da tarefa." (RN951 a RN958). | Tarefa criada pelo fluxo "Triagem de chamados": a origem cita o fluxo. | Essencial | Obrigatório |

## Número ou variável (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF731 | Com "Número ou variável", o nó deve mostrar o campo "Pontos", com a ajuda "Número inteiro ou variável do fluxo. Valor que não é número grava 0.", e gravar na tarefa o valor resolvido, como hoje. | Variável que resolve "6": 6 pontos, origem "Número definido pelo fluxo Triagem de chamados.". | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P701 | O nó oferece 3 jeitos de pontuar: as regras do workspace, regras montadas só para aquele nó, e o número ou variável de hoje. As regras só do nó servem ao fluxo que precisa de uma conta diferente da do workspace. Esse 3º jeito entra agora? | Produtos, com Dev | Não entra: saem RF721 a RF723, o nó fica com "Regras do workspace" e "Número ou variável", e a parte encolhe. |
| P702 | Só vale se "Regras deste nó" entrar (P701). A regra do nó lê o campo de outro item pela relação (Chamado › Cliente › Tier). Hoje, o campo de pontos do nó já lê uma variável assim? | Dev | Não lê: o cálculo do nó precisa aprender a seguir a relação, e a estimativa sobe. |
