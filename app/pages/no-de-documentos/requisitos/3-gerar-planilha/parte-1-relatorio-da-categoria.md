# 1. O nó com o relatório da categoria

**Objetivo:** quem monta o fluxo gera uma planilha com as colunas de um relatório que a categoria já tem.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo: a lista "Nós Disponíveis", o modal do nó Gerar planilha e o card do nó; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, "Ver a proposta completa", nó Gerar planilha, com a origem "Relatório da categoria".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN601 | O relatório guarda as colunas, e não os itens. Quem escolhe os itens é o nó. | 2 fluxos usam o mesmo relatório com itens diferentes. | Obrigatório |

## O nó e os dados (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF601 | O grupo "Arquivos" da lista "Nós Disponíveis" deve ter o nó "Gerar planilha", com a descrição "Gera uma planilha XLSX, XLS ou CSV com um relatório da categoria ou com os dados do fluxo.". | O nó aparece no grupo e entra no fluxo por clique ou arraste. | Essencial | Obrigatório |
| RF602 | O modal deve agrupar os campos nas seções "Dados da planilha" e "Arquivo gerado", que abrem e fecham no clique e começam abertas. | O nó novo mostra as 2 seções. | Importante | Obrigatório |
| RF603 | O campo Categoria deve listar as categorias do workspace, e o campo Relatório, os relatórios de itens da categoria e o "Relatório Padrão". | Exemplo: Contratos lista "Faturamento por contrato". | Essencial | Obrigatório |
| RF604 | O botão "Abrir o relatório" deve abrir o relatório escolhido em Relatórios da categoria, em outra aba. | Com o "Relatório Padrão", o botão fica desligado. | Desejável | Desejável |
| RF605 | O campo "Ordenar por" deve listar os campos da categoria, menos os de anexo. | Exemplo: ordenar por Número do contrato. | Importante | Obrigatório |

## O arquivo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF606 | O campo "Formato do arquivo" deve oferecer XLSX, marcado no nó novo, e CSV, cada opção com a ajuda dela. | A lista mostra as 2 opções. | Essencial | Obrigatório |
| RF607 | O campo obrigatório "Nome do arquivo" deve aceitar texto, variáveis arrastadas ou os 2 juntos. | Exemplo: "Contratos " com a variável Data da execução. | Essencial | Obrigatório |
| RF608 | Se falta campo obrigatório, "Salvar e fechar" deve mostrar o erro em cada campo, abrir a seção do erro e manter o modal aberto. | Exemplo: "Selecione um relatório." e "Informe o nome do arquivo.". | Essencial | Obrigatório |
| RF609 | O card do nó deve mostrar "Relatório <nome>." e, enquanto a configuração está incompleta, "Escolha os dados da planilha.". | Exemplo: "Relatório Faturamento por contrato.". | Importante | Desejável |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF610 | Quando o nó executa, a execução deve gerar 1 linha por item da categoria, com as colunas do relatório, na ordem delas, e o nome de cada coluna na 1ª linha. | Exemplo: 6 contratos geram 7 linhas, com o cabeçalho. | Essencial | Obrigatório |
| RF611 | A coluna de expressão do relatório deve sair com o valor calculado. | Exemplo: "Total em 12 meses" sai com o valor mensal vezes 12. | Essencial | Obrigatório |
| RF612 | A execução deve pôr as linhas na ordem do campo de "Ordenar por" e acrescentar a extensão do formato ao nome do arquivo. | Exemplo: "Contratos 23-12-2026.xlsx", por número do contrato. | Essencial | Obrigatório |

## Dados de Saída (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF613 | O painel "Dados de Saída" deve listar "Planilha gerada" (arquivo) e "Nome do arquivo" (texto), que os nós E-mail, Operações CRUD e Aprovação recebem (RN901). | Exemplo: o E-mail anexa a planilha. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P601 | O CSV usa vírgula ou ponto e vírgula, e em que codificação? Proposta: a mesma da extração de hoje. | time técnico | O RF606. |
| P602 | A execução usa a permissão de quem para ler os itens: de quem iniciou o fluxo ou a do próprio fluxo? | produto e time técnico | Os itens que entram no RF610. |
