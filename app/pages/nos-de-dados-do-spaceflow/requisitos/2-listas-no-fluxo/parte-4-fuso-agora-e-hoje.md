# 4. Fuso do fluxo, Agora e Hoje

**Objetivo:** quem monta o fluxo usa a data e a hora da execução no fuso do cliente e faz contas de data e de lista sem
nó HTTP.

**Onde vale:** o painel do fluxo, à esquerda do editor; a aba ENTRADA, painel Variáveis de Entrada, do modal de cada nó.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN301 | Agora é a data e a hora em que o nó executa; Hoje é a data desse momento (RN901). | Execução em 07/12/2026 às 09:00, fuso São Paulo: Agora vale 07/12/2026 09:00; Hoje vale 07/12/2026. | Obrigatório |
| RN302 | A tabela a seguir define o resultado de cada função. Política: Única. | Linha 1: `{{adicionarDias(hoje; 7)}}` em 07/12/2026 vale 14/12/2026. | Obrigatório |

| Linha | Função | Resultado | Exemplo |
|---|---|---|---|
| 1 | `adicionarDias(data; dias)` | a data somada ao número de dias; com número negativo, subtrai | `{{adicionarDias(hoje; 7)}}` |
| 2 | `diasEntre(data1; data2)` | os dias corridos entre as 2 datas | `{{diasEntre(hoje; "2026-12-14")}}` vale 7 |
| 3 | `formatarData(data; formato)` | a data escrita no formato, no fuso do fluxo | `{{formatarData(agora; "DD/MM/AAAA HH:mm")}}` |
| 4 | `inicioDaSemana(data)` | a segunda-feira da semana da data | `{{inicioDaSemana(hoje)}}` vale 07/12/2026 |
| 5 | `contar(lista)` | quantos itens a lista tem | `{{contar(Buscar pendências.itens)}}` |
| 6 | `juntar(lista; campo; separador)` | o campo de cada item da lista, num texto, com o separador entre eles | `{{juntar(Buscar pendências.itens; Título; ", ")}}` |

## Fuso do fluxo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | O painel do fluxo deve ter o campo "FUSO DO FLUXO", com a lista de fusos e a ajuda "Agora, Hoje e as funções de data usam este fuso.". | Exemplo: escolher "Manaus (GMT-04:00)" muda o valor de Hoje mostrado na aba ENTRADA. | Essencial | Obrigatório |

## Data e hora (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF302 | O painel Variáveis de Entrada de cada nó deve abrir com o grupo "Data e hora", com o texto "No fuso do fluxo: <fuso>" e as variáveis Agora e Hoje (RN301). | Exemplo: "No fuso do fluxo: São Paulo (GMT-03:00)". | Essencial | Obrigatório |
| RF303 | Arrastar Agora ou Hoje para um campo do nó deve gravar a variável, que a execução troca pelo valor (RN301). | Exemplo: Hoje arrastado para "Último lembrete" no Atualizar grava a data da execução. | Essencial | Obrigatório |

## Funções (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF304 | O painel Variáveis de Entrada deve ter o grupo "Funções", com cada função da RN302, a ajuda, o exemplo e o "Resultado agora". | Exemplo: `adicionarDias(data; dias)` mostra "Soma ou subtrai dias de uma data." e o resultado de hoje mais 7 dias. | Essencial | Obrigatório |
| RF305 | Clicar numa função deve copiar o exemplo e mostrar "Copiado". | O exemplo colado no campo E-mail do nó roda na execução. | Importante | Desejável |
| RF307 | Arrastar uma função para um campo do nó deve soltar o exemplo no campo. | O exemplo aparece no campo onde a função foi solta. | Importante | Desejável |
| RF306 | Quando o nó executa, cada função num campo deve ser trocada pelo resultado da RN302. | Exemplo: "Vence em {{diasEntre(hoje; Prazo)}} dias" vira "Vence em 7 dias". | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P301 | Qual fuso o fluxo novo e os fluxos que já existem recebem: o do workspace, o de São Paulo ou o UTC de hoje? | produto | O valor inicial do RF301 e o resultado dos fluxos salvos. |
| P302 | Se uma função recebe um valor que não é data ou lista, a execução para com erro ou grava o campo vazio? | produto | O RF306. |
| P303 | As funções usam `;` entre os argumentos, como no protótipo. O separador conflita com a sintaxe de variáveis e funções que o produto já tem? | time técnico | A sintaxe da RN302. |
