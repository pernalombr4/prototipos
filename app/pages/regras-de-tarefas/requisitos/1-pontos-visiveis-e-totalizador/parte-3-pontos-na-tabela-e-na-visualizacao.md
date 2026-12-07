# 3. Pontos na tabela e na visualização

**Objetivo:** o membro monta uma visualização das Tarefas Rápidas que mostra e ordena as tarefas por pontos.

**Onde vale:** Tarefas › Rápidas: a visualização em tabela e o modal "Nova Visualização" (Tabela e Kanban).

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas/. A aba "Por pontos" é uma tabela com a coluna Pontos; "+ Visualizar" abre o modal.

## Coluna Pontos na tabela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | A tabela das Tarefas Rápidas deve ter a coluna "Pontos", com o selo de pontos da tarefa. | Aba "Por pontos": a coluna Pontos mostra "10" na tarefa de 10 pontos. | Essencial | Obrigatório |
| RF202 | A coluna "Pontos" deve ordenar a tabela pelos pontos, nos 2 sentidos, como as outras colunas ordenáveis. | Tabela com 12, 10 e 1 ponto: na ordem do maior, 12 vem primeiro; no clique seguinte, 1 vem primeiro. | Importante | Obrigatório |

## Pontos na Nova Visualização (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF211 | No modal "Nova Visualização", tipo Tabela, "Pontos" deve aparecer em "Campos disponíveis", como os outros campos da tarefa. | Buscar "Pon": aparece Pontos; clicar põe a coluna em "Colunas selecionadas". | Essencial | Obrigatório |
| RF212 | No tipo Kanban, "Ordenar cartões em cada coluna por" deve oferecer Pontos. | Kanban ordenado por Pontos: em cada coluna, o cartão de mais pontos vem primeiro. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P201 | A lista de tarefas da API já ordena por pontos? | Dev | Se não ordena, RF202 e RF212 pedem mudança no back. |
