# 2. Prazo da revisão

**Objetivo:** quem monta o fluxo dá um prazo à revisão e escolhe o que acontece quando ele vence: a tarefa fica
aberta, o fluxo segue pela saída Prazo esgotado ou segue como Rejeitado.

**Depende de:** 1. Modo Manual e quem revisa.

**Onde vale:** seção Execução do modal "Gerar documento", com o modo Manual; o card do nó no canvas; a execução do
fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/

## O prazo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF751 | Com o modo Manual, o formulário deve mostrar o campo Prazo, com o número e a unidade, horas ou dias, 2 dias no nó novo, e a instrução "Contado a partir da criação da tarefa.". | O nó novo no modo Manual mostra "2" e "dias". | Essencial | Obrigatório |
| RF752 | Quando a execução cria a tarefa, o Vencimento da tarefa deve ser a data de criação mais o prazo. | Exemplo: tarefa criada em 03/12/2026 às 14:07 com prazo de 2 dias vence em 05/12/2026 às 14:07. | Essencial | Obrigatório |

## Quando o prazo vencer (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF753 | O campo "Quando o prazo vencer" deve oferecer "Manter a tarefa aberta", marcado no nó novo, "Seguir pela saída Prazo esgotado" e "Seguir como Rejeitado", cada um com o "?" e a ajuda do protótipo. | O nó novo mostra "Manter a tarefa aberta". | Essencial | Obrigatório |
| RF754 | Com "Seguir pela saída Prazo esgotado", o card do nó deve ganhar a 3ª saída, Prazo esgotado (RN952). | O card mostra 3 pontos de saída. | Essencial | Obrigatório |
| RF758 | Com "Seguir pela saída Prazo esgotado", a seção Execução deve mostrar a instrução "O nó tem 3 saídas: Aprovado, Rejeitado e Prazo esgotado.". | A instrução troca de 2 para 3 saídas ao marcar a opção. | Desejável | Desejável |
| RF755 | Com "Manter a tarefa aberta", quando o prazo vence, a execução deve continuar esperando a decisão, com a tarefa marcada como atrasada. | Exemplo: a tarefa vencida mostra o selo de atrasada e continua na coluna dela. | Essencial | Obrigatório |
| RF756 | Com "Seguir pela saída Prazo esgotado", quando o prazo vence sem decisão, a execução deve cancelar a tarefa e seguir pela saída Prazo esgotado. | Exemplo: o nó E-mail ligado na saída Prazo esgotado avisa a gestora. | Essencial | Obrigatório |
| RF757 | Com "Seguir como Rejeitado", quando o prazo vence sem decisão, a execução deve cancelar a tarefa e seguir pela saída Rejeitado, com "Prazo esgotado" na variável "Motivo da rejeição". | A variável "Motivo da rejeição" vale "Prazo esgotado". | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P751 | Quando a saída Prazo esgotado tem ligação e a opção muda para outra, a ligação some sozinha ou o formulário pede confirmação? | produto | O RF754. |
