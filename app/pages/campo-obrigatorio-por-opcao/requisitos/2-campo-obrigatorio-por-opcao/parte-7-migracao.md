# 7. Migração

**Objetivo:** os campos que já são obrigatórios hoje, sozinhos ou com visibilidade condicional, passam para a regra
nova sem o admin refazer nada.

**Depende de:** 1. A regra no campo.

**Onde vale:** campos e formulários de cada categoria, em cada workspace, na entrega.

## Conversão (RT)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RT601 | Na entrega, a migração deve manter "Obrigatório" marcado em cada campo que o tem nas Validações Básicas e gravar a escolha "Sempre". Critério de fim: migração concluída em cada workspace. | Exemplo: o Título, obrigatório antes, abre com "Obrigatório" e "Sempre". | Essencial | Obrigatório |
| RT602 | Na entrega, cada campo obrigatório num formulário com visibilidade condicional "<campo de opções> Igual <valor>", só com Igual, ligadas por Ou, sobre 1 campo de opções, deve ganhar "Obrigatório" nas Validações Básicas e a escolha "Só em algumas opções", com esse campo de opções e esses valores marcados. Critério de fim: migração concluída em cada workspace. | Exemplo: o Motivo do cancelamento, obrigatório e visível com "Status Igual cancelado", abre com "Só em algumas opções", Status e Cancelado marcado. | Essencial | Obrigatório |
| RT603 | A migração deve deixar a visibilidade condicional de cada campo como estava. | Exemplo: o Motivo do cancelamento continua com "Status Igual cancelado" nas Condicionais. | Essencial | Obrigatório |
| RT604 | A migração deve deixar como está cada caso que não cabe no RT602 (outro operador, condição E, mais de 1 campo de opções, um campo com regras diferentes em 2 ou mais formulários) e listar cada um num relatório por workspace, com a categoria, o campo, o formulário e o motivo. | Exemplo: um campo com "Status Não é igual aberto" fica como está e aparece no relatório. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P601 | Onde fica o relatório do que não converte e quem o recebe (o admin do workspace, produtos ou o suporte)? | produto | O RT604. |
