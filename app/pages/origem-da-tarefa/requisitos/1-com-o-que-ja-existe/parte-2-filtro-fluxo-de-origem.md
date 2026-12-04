# 2. Filtro "Fluxo de origem"

**Objetivo:** o membro filtra o quadro de Tarefas Rápidas pelas tarefas que um ou mais fluxos criaram, ou pelas criadas à mão.

**Onde vale:** Tarefas › Rápidas, gaveta Filtros por campo, no quadro e na tabela.

**Protótipo:** https://pernalombr4.github.io/prototipos/origem-da-tarefa/. "Filtros por campo", na barra do quadro, abre a gaveta; o item "Fluxo de origem" fica no fim da lista.

## Filtro (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | Filtros por campo deve ter o item "Fluxo de origem", depois dos campos de hoje, recolhível como os outros. | A gaveta mostra Nome, Criada em, Vencimento, Prazo final, Status, Responsável, Prioridade, Descrição e Fluxo de origem. | Essencial | Obrigatório |
| RF102 | "Fluxo de origem" deve ter caixas de marcar: "Criadas à mão" e 1 opção por fluxo que criou tarefa que a pessoa vê (RN901). | Com tarefas de "Retorno ao cliente" e "Triagem de chamados": as opções são Criadas à mão, Retorno ao cliente e Triagem de chamados. | Essencial | Obrigatório |
| RF103 | Com 1 ou mais opções marcadas, o quadro deve mostrar só as tarefas das origens marcadas, somando as opções. | Marcar "Retorno ao cliente" e "Criadas à mão" mostra as tarefas desse fluxo e as criadas à mão. | Essencial | Obrigatório |
| RF104 | O botão "Filtros por campo" deve mostrar o número de opções marcadas em "Fluxo de origem", e "Limpar" desmarca as opções. | 2 opções marcadas: o botão mostra 2. "Limpar" volta o quadro ao estado sem filtro. | Importante | Obrigatório |
| RF105 | Quando o filtro não deixa tarefa no quadro, o quadro deve mostrar o estado vazio "Nenhuma tarefa com esta origem", com a frase "Nenhuma tarefa sua veio deste fluxo. Escolha outra origem ou veja todas." e o botão "Ver todas as origens", que limpa o filtro. | Filtro num fluxo sem tarefas abertas para a pessoa: o estado vazio aparece com o botão. | Importante | Desejável |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI101 | A lista de tarefas, com o filtro por `node_execution.workflow_execution.workflow` | Devolve só as tarefas dos fluxos marcados. "Criadas à mão" filtra `node_execution` vazio. | Obrigatório |
| RI102 | Análise de tarefas, com a dimensão `workflow` | Devolve os fluxos que criaram tarefas que a pessoa vê, para as opções de RF102. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S101 | A análise de tarefas devolve a dimensão `workflow` para qualquer membro, só com as tarefas que ele vê. | Back-end | Sem isso, as opções de RF102 viriam da lista de fluxos do workspace, com fluxos sem tarefa para a pessoa |
