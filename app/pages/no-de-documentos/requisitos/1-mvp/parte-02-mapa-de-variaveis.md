# 2. Gerar PDF: mapa de variáveis

**Objetivo:** quem monta o fluxo diz qual dado do fluxo preenche cada variável do modelo, mesmo quando os nomes são diferentes.

**Depende de:** 1. Gerar PDF: o nó, o modelo e o arquivo.

**Onde vale:** seção "Mapa de variáveis" do modal do nó Gerar PDF; o card do nó; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, nó Gerar PDF, seção "Mapa de variáveis".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN041 | Uma variável do modelo corresponde a uma variável do fluxo quando os nomes internos são iguais e a do fluxo não é arquivo nem item. | `cliente` no modelo corresponde a `cliente` do Start. | Obrigatório |
| RN042 | O mapa pertence ao nó. O modelo da categoria não muda. | 2 fluxos usam o mesmo modelo, cada um com o seu mapa. | Obrigatório |

## As linhas do mapa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF041 | Quando o modelo escolhido tem variáveis, o modal deve mostrar a seção "Mapa de variáveis", entre "Modelo" e "Arquivo gerado", com 1 linha por variável e as colunas "No modelo" e "No fluxo". | Exemplo: um modelo com 7 variáveis mostra 7 linhas. | Essencial | Obrigatório |
| RF042 | A coluna "No modelo" deve mostrar o nome da variável e, abaixo, o nome interno. | Exemplo: "Cliente" e `cliente`. | Importante | Obrigatório |
| RF043 | Quando o modelo é escolhido, o mapa deve ligar sozinho cada variável que tem correspondência (RN041). | Exemplo: Cliente, CNPJ e Valor mensal aparecem ligados ao Start. | Essencial | Obrigatório |
| RF044 | Quando o modelo muda, o mapa deve listar as variáveis do modelo novo e manter a ligação das que já estavam no modelo anterior, pelo nome interno. | Exemplo: a ligação de Cliente continua depois da troca. | Importante | Desejável |
| RF045 | Acima das linhas, o mapa deve mostrar a explicação que começa por "As variáveis têm um nome no modelo da categoria e podem ter outro nome neste fluxo.". | O texto inteiro aparece como no protótipo. | Importante | Obrigatório |

## Ligar uma variável (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF046 | A caixa da coluna "No fluxo" deve aceitar uma variável arrastada do painel "Variáveis de Entrada". | Exemplo: arrastar "Razão social" para Cliente liga as 2. | Essencial | Obrigatório |
| RF047 | O clique na caixa deve abrir a lista das variáveis do fluxo, separada por nó, com busca pelo nome, pelo nó e pelo valor de exemplo. | Exemplo: buscar "razão" mostra "Razão social". | Essencial | Obrigatório |
| RF048 | A lista deve oferecer "Usar o texto "<texto digitado>"", que liga a variável do modelo a um texto fixo. | Exemplo: digitar "São Paulo" e usar o texto preenche Foro com "São Paulo". | Importante | Obrigatório |
| RF049 | A caixa ligada deve mostrar o nome da variável, o nó, o valor de exemplo e o ✕ que desfaz a ligação. | Exemplo: "Cliente", "Start (gatilho)" e "Aurora Logística". | Essencial | Obrigatório |
| RF050 | Se a variável solta é arquivo, item ou lista, a caixa deve recusar e mostrar "Este campo não aceita arquivo, item nem lista.". | Exemplo: soltar "Documentos anexos" mostra o aviso. | Importante | Obrigatório |
| RF051 | Se a variável ligada deixou de existir no fluxo, a caixa deve mostrar "Esta variável não existe mais no fluxo.". | Exemplo: excluir o nó de origem mostra o aviso na linha. | Importante | Obrigatório |

## O que falta ligar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF052 | A linha não ligada deve mostrar "Não encontrada", quando não há correspondência no fluxo, ou "Sem ligação", quando quem monta o fluxo desfez a ligação. | Exemplo: "Cláusula de reajuste" mostra "Não encontrada". | Essencial | Obrigatório |
| RF053 | O mapa deve mostrar a contagem "<n> de <total> ligadas", com a barra de progresso. | Exemplo: "5 de 7 ligadas". | Importante | Obrigatório |
| RF054 | O mapa deve ter os filtros "Todas" e "Sem ligação", cada um com a quantidade. | Exemplo: "Sem ligação (2)" deixa 2 linhas. | Importante | Desejável |
| RF055 | Com mais de 5 variáveis, o mapa deve mostrar a busca "Buscar variável...", pelo nome e pelo nome interno. | Exemplo: "valor" deixa "Valor mensal". | Desejável | Desejável |
| RF056 | Enquanto há variável sem ligação, o mapa deve mostrar no fim o aviso "<n> variáveis sem ligação. As variáveis sem ligação não são preenchidas: no documento gerado, o local delas fica em branco.", com o singular para 1. | Exemplo: com 2 sem ligação, o aviso começa por "2 variáveis sem ligação". | Essencial | Obrigatório |
| RF057 | Com variável sem ligação, o nó deve salvar e mostrar no card quantas faltam. | Exemplo: "Modelo Contrato de prestação de serviços. 2 variáveis sem ligação.". | Importante | Obrigatório |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF058 | Quando o nó executa, a execução deve preencher cada variável do modelo com o valor da variável do fluxo ou o texto fixo que o mapa liga à variável (RN902). | Exemplo: Cliente ligado a "Razão social" sai como "Aurora Logística Ltda.". | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI041 | Leitura das variáveis de um Template de Documentos: rota <a definir> | Deve devolver, por variável do modelo, o nome interno e o nome de exibição e, na lista, os campos dela. Não foi encontrada leitura dessas no produto. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P041 | De onde vem o nome de exibição da variável do modelo ("Cliente" para `cliente`): do campo da categoria com o mesmo nome interno? E quando o campo não existe na categoria? | time técnico | O RF042 e a RI041. |
