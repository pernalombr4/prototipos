# 3. Quem não pode abrir o fluxo

**Objetivo:** quem recebe a tarefa e não pode abrir o fluxo sabe de onde ela veio e como pedir acesso, sem link que leva a erro.

**Onde vale:** Tarefas › Rápidas, sidebar do detalhe da tarefa e cabeçalho da aba Tarefa.

**Protótipo:** https://pernalombr4.github.io/prototipos/origem-da-tarefa/. "Abrir o caso" › "Sem acesso ao fluxo" abre a tarefa no perfil "Membro do Suporte", que não abre os fluxos de compras e de onboarding.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN701 | Quem não pode abrir o fluxo vê o nome do fluxo, a data da execução e a etapa, sem link para o fluxo nem para a execução. | Membro sem acesso ao fluxo "Aprovação de compras acima de R$ 5.000": vê o nome, a data e "Aprovação do Financeiro", sem link. | Obrigatório |

## Sem acesso (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF701 | Para quem não pode abrir o fluxo, Fluxo e Execução devem aparecer como texto, sem link, cada um com o ícone de cadeado (RN701). | Tarefa "Aprovar a compra de 12 notebooks", perfil sem acesso: nome e data sem link, com cadeado. | Essencial | Obrigatório |
| RF702 | Passar o mouse ou focar o cadeado deve mostrar "Você vê o nome para saber de onde a tarefa veio. Para abrir o fluxo e a execução, peça acesso a quem administra o workspace." | A dica aparece no passar do mouse e no foco do teclado, e o leitor de tela lê o mesmo texto. | Importante | Obrigatório |
| RF703 | A sidebar deve mostrar embaixo da lista DETALHES o aviso de acesso, com o texto do cadeado (RN952). | Perfil sem acesso: o aviso aparece no lugar do aviso "O fluxo espera esta tarefa". | Importante | Desejável |
| RF704 | Com a sidebar recolhida, a linha "Fluxo" do cabeçalho da aba Tarefa deve mostrar o nome sem link para quem não pode abrir o fluxo (RN701). | Perfil sem acesso: o nome aparece como texto. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI701 | Leitura da origem da tarefa | Deve devolver o nome do fluxo, a data da execução e a etapa também para quem não pode abrir o fluxo, e dizer se a pessoa pode abri-lo. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P701 | Quem conta como "pode abrir o fluxo"? Hoje a página do fluxo e as execuções abrem para qualquer membro do workspace, e o item Spaceflows do menu depende do cargo. | Produtos | Se a regra continua a de hoje, esta parte vale só para o cargo sem Spaceflows no menu |
