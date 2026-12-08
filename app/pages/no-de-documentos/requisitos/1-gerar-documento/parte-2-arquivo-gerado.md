# 2. Arquivo gerado

**Objetivo:** quem monta o fluxo dá nome ao arquivo com variáveis e usa o arquivo, guardado no workspace, nos próximos nós:
o nó Operações CRUD grava o arquivo num campo do item, e o nó E-mail o anexa.

**Depende de:** 1. O nó e o formulário.

**Onde vale:** seção "Arquivo gerado" do modal "Gerar documento"; painel Variáveis de Saída do nó; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN101 | O nó guarda o arquivo gerado no workspace em toda execução concluída e o entrega na variável de saída "Arquivo gerado". O nó não grava o arquivo no item: quem grava é o nó Operações CRUD. | Para ter o contrato no campo "Contrato gerado", o fluxo tem o nó Operações CRUD depois do Gerar documento, com a variável "Arquivo gerado" nesse campo. | Obrigatório |
| RN102 | A variável "Arquivo gerado" é um arquivo do workspace no mesmo formato do "Documento assinado" do nó de Assinatura: ID, nome, URL e tipo do arquivo. Os nós que já recebem o documento assinado recebem o arquivo gerado do mesmo jeito. | O nó Operações CRUD grava o "Arquivo gerado" num campo de anexos como já grava o "Documento assinado". | Obrigatório |

## Nome do arquivo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | O campo "Nome do arquivo" deve aceitar texto e variáveis arrastadas do painel Variáveis de Entrada, com a instrução "Aceita variáveis. A extensão entra sozinha.". | Exemplo: "Contrato " seguido da variável do número do contrato vira "Contrato {{nodes.trig.numero_do_contrato}}". | Essencial | Obrigatório |
| RF102 | Quando o nó executa, a execução deve trocar cada variável do nome pelo valor da execução e acrescentar a extensão do formato. | Exemplo: "Contrato {{nodes.trig.numero_do_contrato}}" em PDF, com o item CT-0142, gera "Contrato CT-0142.pdf". | Essencial | Obrigatório |
| RF103 | Enquanto o Nome do arquivo e o Formato estão preenchidos, o campo deve mostrar abaixo o exemplo do nome com os valores de um item da categoria. | Exemplo: "Com o item CT-0142: Contrato CT-0142 Aurora Logística.pdf". | Desejável | Opcional |

## Onde o arquivo fica (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF109 | A seção "Arquivo gerado" deve mostrar, abaixo do Nome do arquivo, o aviso "O arquivo fica guardado no workspace", com o texto "Ele segue na variável Arquivo gerado. Para gravar num campo do item, use o nó Operações CRUD depois deste.". O formulário não tem campo para escolher um campo do item. | O aviso aparece em toda origem e todo formato. | Essencial | Obrigatório |
| RF110 | Quando o nó termina, a execução deve guardar o arquivo no workspace, com o nome do RF102, antes de seguir para o próximo nó (RN101). | Exemplo: com o item CT-0142, a variável "Arquivo gerado" da execução traz um ID, o nome "Contrato CT-0142.pdf", a URL do arquivo e o tipo "application/pdf". | Essencial | Obrigatório |
| RF111 | O nó Operações CRUD deve gravar a variável "Arquivo gerado" num campo de anexos, de imagem ou de PDF do item, como já grava o "Documento assinado" (RN102). | Exemplo: nó Operações CRUD que atualiza o item do gatilho com "Contrato gerado" igual a "Arquivo gerado"; depois da execução, o item CT-0142 mostra "Contrato CT-0142.pdf" nesse campo. | Essencial | Obrigatório |

## Variáveis de saída (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF107 | O painel Variáveis de Saída do nó deve listar "Arquivo gerado" (Arquivo), com as propriedades ID, Nome, URL e Tipo do arquivo, "Nome do arquivo" (Texto) e "Formato" (Texto), e abaixo o texto "Arquivo gerado é o arquivo guardado no workspace, como o Documento assinado do nó de Assinatura. Use no nó Operações CRUD para gravar num campo do item, ou no nó E-mail para anexar.". | As 3 variáveis, as 4 propriedades e o texto aparecem no painel. | Essencial | Obrigatório |
| RF108 | Quando o nó termina, a execução deve entregar o arquivo na variável "Arquivo gerado" (RN102). | Exemplo: a variável arrastada para o arquivo do nó Assinatura eletrônica envia o documento gerado; arrastada para os anexos do nó E-mail, anexa o documento. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | O exemplo do nome usa qual item: o último item criado na categoria? | produto | O RF103. |
| P104 | O arquivo guardado no workspace que nenhum nó grava em item fica para sempre ou sai depois de um prazo? | time técnico | O RF110. |
