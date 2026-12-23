# 3. Gerar PDF: listas no mapa

**Objetivo:** quem monta o fluxo liga o trecho que se repete no modelo a uma lista do fluxo, e o PDF traz o trecho 1 vez por registro.

**Depende de:** 2. Gerar PDF: mapa de variáveis.

**Onde vale:** seção "Mapa de variáveis" do modal do nó Gerar PDF, com um modelo que tem repetição; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, nó Gerar PDF, com o modelo "Aditivo contratual".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN071 | Uma lista do fluxo é um campo Repetidor, com 1 registro por linha preenchida, ou um campo de Relação Múltipla, com 1 registro por item relacionado. | "Itens contratados" com 4 linhas é uma lista de 4 registros. | Obrigatório |
| RN072 | Um campo de lista do modelo só pode ser ligado a um campo da lista do fluxo que está ligada à lista dele. | Com a lista ligada a "Itens contratados", Descrição não aceita "Cliente". | Obrigatório |

## A lista e os campos dela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF071 | O mapa deve mostrar cada lista do modelo em 1 linha com o selo "Lista" e, abaixo, recuada, 1 linha por campo da lista. | Exemplo: "Itens contratados" com o selo e, abaixo, Descrição, Quantidade e Preço. | Essencial | Obrigatório |
| RF072 | A caixa da lista deve aceitar só variável de lista, por arraste ou pela lista de variáveis. | Exemplo: soltar "Cliente" mostra "Este campo aceita somente variáveis de lista.". | Essencial | Obrigatório |
| RF073 | Enquanto a lista não está ligada, a caixa de cada campo dela deve ficar desligada, com "Ligue a lista primeiro". | Exemplo: sem lista ligada, a caixa de Descrição não abre. | Essencial | Obrigatório |
| RF074 | Quando a lista é ligada, o mapa deve ligar sozinho os campos com nome interno igual nos 2 lados. | Exemplo: Descrição e Quantidade aparecem ligadas. | Importante | Obrigatório |
| RF075 | A caixa de cada campo da lista deve oferecer só os campos da lista ligada (RN072). | Exemplo: soltar um campo de outra lista mostra "Este campo aceita somente os campos da lista ligada.". | Essencial | Obrigatório |
| RF076 | Quando a lista ligada muda, o mapa deve desfazer a ligação dos campos dela e repetir a ligação pelo nome interno. | Exemplo: trocar "Itens contratados" por "Serviços do mês" religa Quantidade e deixa Descrição sem ligação. | Importante | Obrigatório |
| RF077 | O painel "Variáveis de Entrada" deve mostrar, abaixo de cada lista, os campos dela, para arrastar. | Exemplo: "Itens contratados" mostra Descrição, Quantidade e Valor. | Importante | Obrigatório |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF078 | Quando o nó executa, a execução deve repetir o trecho do modelo 1 vez por registro da lista ligada, na ordem dos registros. | Exemplo: 4 itens contratados geram 4 linhas no PDF. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P071 | O modelo pode usar os campos de um item relacionado por Relação Simples. No mapa, o item relacionado aparece como 1 linha para ligar, com os campos recuados, ou cada campo dele aparece como variável? O protótipo não mostra esse caso. | produto | As linhas do mapa e a RN071. |
| P072 | Se a lista ligada chega vazia, o trecho não aparece no documento? | produto | O RF078. |
