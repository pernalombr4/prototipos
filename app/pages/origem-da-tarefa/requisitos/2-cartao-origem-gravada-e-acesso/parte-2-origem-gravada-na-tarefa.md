# 2. Origem gravada na tarefa

**Objetivo:** a tarefa continua dizendo de qual fluxo, execução e etapa veio quando o fluxo é apagado ou a execução sai do histórico.

**Depende de:** 1. Selo do fluxo no cartão.

**Onde vale:** Tarefas › Rápidas, cartão do quadro e sidebar do detalhe da tarefa; a criação de tarefa pelo nó Tarefa do Spaceflow.

**Protótipo:** https://pernalombr4.github.io/prototipos/origem-da-tarefa/. Em "Abrir o caso": "Fluxo apagado" e "Fora do histórico".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN601 | Na criação da tarefa pelo nó Tarefa, a tarefa grava a origem: o id e o nome do fluxo, o id, o código e a data e hora de início da execução e o nome da etapa. | Tarefa criada pela execução de 03/12/2026 do fluxo "Retorno ao cliente": a tarefa guarda esses 6 dados. | Obrigatório |
| RN602 | Enquanto o fluxo existe, a tela mostra o nome atual dele; o nome gravado vale quando o fluxo foi apagado. | Fluxo renomeado: a tarefa mostra o nome novo. Fluxo apagado: a tarefa mostra o último nome gravado. | Obrigatório |

## Fluxo apagado (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF601 | Quando o fluxo foi apagado, a sidebar deve mostrar o nome gravado do fluxo com a nota "(apagado)", em cinza e sem link (RN601, RN602). | Tarefa "Cobrar o contrato vencido em novembro": Fluxo "Cobrança de contrato vencido (apagado)". | Essencial | Obrigatório |
| RF602 | Quando o fluxo foi apagado, a sidebar deve mostrar o aviso "O fluxo foi apagado em <data>. A tarefa guarda o nome dele e a execução que a criou." (RN952). | O aviso aparece com a data em que o fluxo foi apagado. | Importante | Obrigatório |
| RF603 | O selo do fluxo apagado, no cartão, deve aparecer em cor apagada, com o nome gravado. | Cartão "Cobrar o contrato vencido em novembro": selo "Cobrança de contrato vencido" mais claro que os outros, sem risco no nome. | Importante | Desejável |

## Execução fora do histórico (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF611 | Quando a execução saiu do histórico do fluxo, a Execução deve mostrar a data e hora gravada, o selo "Fora do histórico", sem link; o botão de copiar continua copiando o código gravado (RN601). | Tarefa "Conferir a triagem do chamado de boleto": Execução com a data de 12/08/2026 e o selo "Fora do histórico". | Essencial | Obrigatório |
| RF612 | Quando a execução saiu do histórico, a sidebar deve mostrar o aviso "Esta execução saiu do histórico do fluxo. A data e o código ficam aqui para consulta." (RN952). | O aviso aparece; o nome do fluxo continua link. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI601 | Leitura da tarefa, no detalhe e na lista | Deve devolver a origem gravada (RN601), mais se o fluxo foi apagado, com a data, e se a execução ainda existe. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P601 | O que acontece com as execuções e com o nó executado da tarefa quando o fluxo é apagado? | Back-end | O caminho da tarefa até a execução depois do fluxo apagado e o texto de RF602 |
| P602 | O ENSPACE apaga execuções antigas do histórico? Com que prazo? | Back-end | Sem limpeza do histórico, RF611 e RF612 saem |
| S601 | As tarefas criadas antes da entrega recebem a origem gravada a partir do fluxo e da execução que ainda existem. | Back-end | Sem isso, a tarefa antiga com o fluxo apagado perde a origem |
