# 4. 1 linha por registro de uma lista

**Objetivo:** quem monta o fluxo transforma uma lista do fluxo, como o Repetidor de um formulário, em linhas da planilha.

**Depende de:** 3. Planilha montada no nó.

**Onde vale:** campo "Linhas da planilha" do modal do nó Gerar planilha; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, "Ver a proposta completa", nó Gerar planilha. O exemplo usa a lista "Serviços do mês" do Formulário.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN691 | O campo de uma lista só pode ser usado na planilha que tem 1 linha por registro da mesma lista. | "Serviço", de "Serviços do mês", não entra na planilha de 1 linha por execução. | Obrigatório |

## A lista (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF691 | "Linhas da planilha" deve oferecer "1 linha por registro de uma lista", que mostra o campo obrigatório Lista. | Escolher a opção mostra o campo Lista. | Essencial | Obrigatório |
| RF692 | Se nenhum nó anterior traz lista, a opção deve aparecer com cadeado e a dica "Nenhum nó anterior traz uma lista.". | Exemplo: um fluxo só com o Start sem Repetidor. | Importante | Desejável |
| RF693 | O campo Lista deve aceitar só 1 variável de lista. | Exemplo: soltar "Cliente" mostra "Este campo aceita somente variáveis de lista.". | Essencial | Obrigatório |
| RF694 | Quando a lista é escolhida, o nó deve criar 1 coluna por campo da lista. | Exemplo: "Serviços do mês" cria Serviço, Quantidade e Valor unitário. | Importante | Obrigatório |
| RF695 | Se o campo de uma lista é solto em uma planilha com outra escolha de linhas, o nó deve recusar o campo, dizer o motivo e oferecer o botão "Usar esta lista", que troca a escolha de linhas (RN691). | Exemplo: "Usar esta lista" muda para 1 linha por registro. | Importante | Obrigatório |
| RF696 | Quando a escolha de linhas muda, o nó deve remover as colunas cujos dados deixam de existir e mostrar um aviso com a quantidade, o motivo e o botão Desfazer. | Exemplo: "3 colunas removidas", e Desfazer traz as 3 de volta. | Importante | Obrigatório |
| RF697 | Sem lista, "Salvar e fechar" deve mostrar "Informe a lista que gera as linhas." e manter o modal aberto. | O erro aparece no campo Lista. | Essencial | Obrigatório |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF698 | A planilha deve ter 1 linha por registro da lista, na ordem dos registros, com as variáveis de fora da lista repetidas em cada linha. | Exemplo: 3 serviços geram 3 linhas, com o mesmo contrato nas 3. | Essencial | Obrigatório |
