# 16. Modelo no nó: repetir um trecho

**Objetivo:** quem monta o fluxo escreve um trecho 1 vez, e o documento traz o trecho para cada registro de uma lista.

**Depende de:** 14. Modelo no nó: o texto com variáveis.

**Onde vale:** campo "Texto do documento" do nó Gerar PDF, botão "Blocos lógicos"; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, nó Gerar PDF, com "Modelo montado neste nó". Em "Ver a proposta completa", o nó Gerar DOCX mostra um texto pronto com o bloco.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN551 | O campo de uma lista só pode ser usado dentro de um bloco de repetição ligado à lista. | "Quantidade", de "Itens contratados", não entra fora do bloco. | Obrigatório |

## O bloco (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF551 | O botão "Blocos lógicos" deve ter a opção "Repetir um trecho", que insere o bloco no ponto do cursor ou em volta do texto selecionado. | O bloco aparece com o cursor no 1º campo. | Essencial | Obrigatório |
| RF552 | O campo "Lista a percorrer" deve aceitar só 1 variável de lista. | Exemplo: soltar "Cliente" mostra "Este campo aceita somente variáveis de lista.". | Essencial | Obrigatório |
| RF553 | Com a lista escolhida, o bloco deve mostrar 1 botão por campo da lista, que insere a variável do campo no trecho. | Exemplo: "Itens contratados" mostra Descrição, Quantidade e Valor. | Essencial | Obrigatório |
| RF554 | Se um campo de lista é solto fora do bloco ligado à lista, o editor deve recusar o campo e dizer onde o uso é aceito (RN551). | Exemplo: soltar "Quantidade" em um parágrafo comum mostra o aviso. | Importante | Obrigatório |
| RF555 | Um bloco de repetição deve aceitar um bloco "Mostrar apenas se" dentro dele, e o contrário. | Exemplo: repetir só os itens com valor maior que 1.000. | Importante | Obrigatório |
| RF556 | Se o bloco está sem lista, "Salvar e fechar" deve marcar o campo, mostrar "Preencha os campos obrigatórios dos blocos lógicos." e manter o modal aberto. | O campo da lista fica em vermelho. | Essencial | Obrigatório |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF557 | O documento deve trazer o trecho 1 vez por registro da lista, na ordem dos registros. | Exemplo: 4 itens contratados geram 4 parágrafos. | Essencial | Obrigatório |
