# 2. Arquivo gerado

**Objetivo:** quem monta o fluxo dá nome ao arquivo com variáveis, escolhe se o arquivo fica num campo de anexos do item
e usa o arquivo nos próximos nós.

**Depende de:** 1. O nó e o formulário.

**Onde vale:** seção "Arquivo gerado" do modal "Gerar documento"; painel Variáveis de Saída do nó; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN101 | O arquivo gerado segue como variável de saída do nó em toda execução concluída, salvo ou não no item. | Com "Não salvar no item", o nó de Assinatura eletrônica seguinte ainda recebe o arquivo. | Obrigatório |

## Nome do arquivo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | O campo "Nome do arquivo" deve aceitar texto e variáveis arrastadas do painel Variáveis de Entrada, com a instrução "Aceita variáveis. A extensão entra sozinha.". | Exemplo: "Contrato " seguido da variável do número do contrato vira "Contrato {{nodes.trig.numero_do_contrato}}". | Essencial | Obrigatório |
| RF102 | Quando o nó executa, a execução deve trocar cada variável do nome pelo valor da execução e acrescentar a extensão do formato. | Exemplo: "Contrato {{nodes.trig.numero_do_contrato}}" em PDF, com o item CT-0142, gera "Contrato CT-0142.pdf". | Essencial | Obrigatório |
| RF103 | Enquanto o Nome do arquivo e o Formato estão preenchidos, o campo deve mostrar abaixo o exemplo do nome com os valores de um item da categoria. | Exemplo: "Com o item CT-0142: Contrato CT-0142 Aurora Logística.pdf". | Desejável | Opcional |

## Salvar o arquivo no item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF104 | O campo "Salvar o arquivo no item" deve listar "Não salvar no item" e os campos de anexos da categoria do gatilho, com "Não salvar no item" marcado no nó novo. | Exemplo: a categoria Contratos lista "Não salvar no item", "Contrato gerado" e "Contrato chancelado". | Essencial | Obrigatório |
| RF105 | Quando um campo de anexos está escolhido, a execução deve gravar o arquivo nesse campo do item do gatilho. | Exemplo: campo "Contrato gerado" escolhido; depois da execução, o item CT-0142 mostra o arquivo nesse campo. | Essencial | Obrigatório |
| RF106 | Com "Não salvar no item", a execução não deve gravar o arquivo no item (RN101). | O item continua sem o arquivo, e o nó seguinte recebe a variável. | Essencial | Obrigatório |

## Variáveis de saída (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF107 | O painel Variáveis de Saída do nó deve listar "Arquivo gerado" (Arquivo), "Nome do arquivo" (Texto) e "Formato" (Texto). | As 3 variáveis aparecem no painel. | Essencial | Obrigatório |
| RF108 | Quando o nó termina, a execução deve entregar o arquivo na variável "Arquivo gerado", no mesmo tipo Arquivo que os nós seguintes já recebem (RN101). | Exemplo: a variável arrastada para o arquivo do nó Assinatura eletrônica envia o documento gerado. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | O exemplo do nome usa qual item: o último item criado na categoria? | produto | O RF103. |
| P102 | Quando o campo de anexos já tem arquivo, o arquivo gerado se soma aos que estão lá ou substitui? | produto | O RF105. |
| P103 | Quando "Item com os dados" aponta para outro item que não o do gatilho, o arquivo vai para o item do gatilho ou para o item com os dados? | produto | O RF105. |
