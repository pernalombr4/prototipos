# 11. Aprovação: quando o prazo final acabar

**Objetivo:** quem monta o fluxo define o que acontece com a tarefa e com o fluxo quando o prazo final acaba sem decisão.

**Onde vale:** grupo "Prazo final da tarefa" do modal do nó Aprovação; o card do nó; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, nó Aprovação, grupo "Prazo final da tarefa".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN331 | Uma tarefa de aprovação concluída antes do prazo final segue pela decisão. O fim do prazo não muda uma decisão tomada. | Aprovada no 4º dia de um prazo de 5: o fluxo segue por Aprovado. | Obrigatório |

## A escolha no nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF331 | O grupo "Prazo final da tarefa" deve ter o campo "Quando o prazo final acabar", com "Manter a tarefa aberta", marcada no nó novo, "Seguir pela saída Prazo esgotado" e "Seguir como Rejeitado". | A lista mostra as 3 opções, cada uma com a ajuda dela. | Essencial | Obrigatório |
| RF332 | Enquanto a tarefa não tem prazo final, o campo deve ficar desligado, com "Informe o prazo final para escolher.". | Exemplo: apagar o valor do prazo desliga o campo. | Importante | Obrigatório |
| RF333 | Com "Seguir pela saída Prazo esgotado", o card do nó deve ter a 3ª saída, "Prazo esgotado", que aceita ligação com outro nó. | Exemplo: ligar a 3ª saída a um E-mail de aviso. | Essencial | Obrigatório |
| RF334 | O nó Aprovação que já existe deve continuar com "Manter a tarefa aberta". | Um fluxo de hoje executa como antes. | Essencial | Obrigatório |

## A execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF335 | Com "Manter a tarefa aberta", a tarefa deve ficar atrasada e aberta, com o fluxo à espera da decisão. | É o comportamento de hoje. | Essencial | Obrigatório |
| RF336 | Com "Seguir pela saída Prazo esgotado", a execução deve cancelar a tarefa no fim do prazo e seguir pela 3ª saída. | Exemplo: o E-mail ligado à saída é enviado. | Essencial | Obrigatório |
| RF337 | Com "Seguir como Rejeitado", a execução deve cancelar a tarefa no fim do prazo e seguir por Rejeitado, com o motivo "Prazo esgotado". | Exemplo: a variável do motivo traz "Prazo esgotado". | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P331 | Qual é o valor da variável Aprovação quando o fluxo sai por "Prazo esgotado"? | time técnico | O dado que os nós seguintes recebem. |
| P332 | Ao trocar a opção com a 3ª saída já ligada, a ligação sai do fluxo ou o editor pede confirmação? | produto | O RF333. |
