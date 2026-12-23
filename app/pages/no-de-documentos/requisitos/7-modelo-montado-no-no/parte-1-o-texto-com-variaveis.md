# 1. O texto com variáveis

**Objetivo:** quem monta o fluxo escreve o documento no próprio nó, com os dados do fluxo.

**Onde vale:** seção "Modelo" dos modais dos nós Gerar PDF e Gerar DOCX; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, "Ver a proposta completa", nó Gerar DOCX.

## O modelo a usar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF501 | A seção "Modelo" deve começar pelo campo obrigatório "Modelo a usar", com "Modelo da categoria" e "Modelo montado neste nó", cada opção com a ajuda dela. | O nó novo mostra o campo vazio. | Essencial | Obrigatório |
| RF502 | O nó que já existe com modelo da categoria deve abrir com "Modelo da categoria" marcado. | Um nó salvo antes desta entrega executa como antes. | Essencial | Obrigatório |
| RF503 | Com "Modelo montado neste nó", o modal deve mostrar o campo "Texto do documento" no lugar da categoria e do modelo, sem a seção "Mapa de variáveis". | Exemplo: trocar a opção troca os campos. | Essencial | Obrigatório |
| RF504 | O aviso de categoria sem modelo deve oferecer também o botão "Montar neste nó", que marca "Modelo montado neste nó". | Exemplo: uma categoria sem modelo mostra os 2 botões. | Importante | Desejável |

## O editor (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF505 | O editor deve ter desfazer, refazer, título 1, título 2, negrito, itálico, sublinhado, lista, lista numerada e alinhamento. | Exemplo: o título centralizado sai centralizado no documento. | Essencial | Obrigatório |
| RF506 | O editor deve aceitar variáveis arrastadas do painel "Variáveis de Entrada", no ponto em que são soltas, e mostrar cada uma pelo nome. | Exemplo: "Para: Cliente, CNPJ CNPJ.", com as variáveis destacadas. | Essencial | Obrigatório |
| RF507 | Se a variável é arquivo, item ou lista, o editor deve recusar a variável e mostrar "Este campo não aceita arquivo, item nem lista.". | Exemplo: soltar "Item" mostra o aviso. | Importante | Obrigatório |
| RF508 | O editor deve ter o botão "Ampliar", que aumenta o espaço dele no modal, e "Reduzir", que volta ao tamanho inicial. | O botão troca de nome no clique. | Desejável | Desejável |
| RF509 | Se o texto está vazio, "Salvar e fechar" deve mostrar "Escreva o texto do documento." e manter o modal aberto. | O erro aparece no campo. | Essencial | Obrigatório |
| RF510 | O card do nó deve mostrar "Modelo montado no nó.". | O texto aparece no lugar do nome do modelo. | Desejável | Desejável |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF511 | Quando o nó executa, a execução deve trocar cada variável do texto pelo valor dela e gerar o arquivo com a formatação do editor, no formato do nó. | Exemplo: o mesmo texto sai em PDF no Gerar PDF e em DOCX no Gerar DOCX. | Essencial | Obrigatório |
| RF512 | A variável sem valor na execução deve sair em branco. | Exemplo: item sem CNPJ deixa o local vazio. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P501 | Ao trocar "Modelo montado neste nó" por "Modelo da categoria", o texto escrito fica guardado no nó? No protótipo, fica. | produto | O RF503. |
