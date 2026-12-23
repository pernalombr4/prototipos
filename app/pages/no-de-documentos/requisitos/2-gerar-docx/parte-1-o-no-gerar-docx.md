# 1. O nó Gerar DOCX

**Objetivo:** quem monta o fluxo gera um arquivo do Word a partir de um modelo da categoria ou de um texto montado no nó, com os dados do fluxo.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo: a lista "Nós Disponíveis", o modal do nó Gerar DOCX e o card do nó; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, "Ver a proposta completa", nó Gerar DOCX.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN401 | O nó guarda o DOCX gerado no workspace e o entrega na variável de saída. O arquivo só entra em um campo do item pelo nó Operações CRUD. | Para gravar a proposta no item, o fluxo tem o Operações CRUD depois do Gerar DOCX. | Obrigatório |

## O nó e o formulário (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF401 | O grupo "Arquivos" da lista "Nós Disponíveis" deve ter o nó "Gerar DOCX", com a descrição "Gera um documento do Word a partir de um modelo e dos dados do fluxo.". | O nó aparece no grupo e entra no fluxo por clique ou arraste. | Essencial | Obrigatório |
| RF402 | O modal deve ter os campos do nó Gerar PDF, com comportamento igual: Modelo a usar, Categoria do modelo, Modelo, Mapa de variáveis, Texto do documento, com os blocos lógicos e a tabela de itens, e Nome do arquivo. | Exemplo: o mapa liga sozinho as variáveis de mesmo nome. | Essencial | Obrigatório |
| RF403 | Se falta campo obrigatório, "Salvar e fechar" deve mostrar o erro em cada campo, abrir a seção do erro e manter o modal aberto. | Com o nó novo, aparecem "Selecione o modelo a usar." e "Informe o nome do arquivo.". | Essencial | Obrigatório |
| RF404 | O card do nó deve mostrar "Modelo <nome do modelo>.", com a quantidade de variáveis sem ligação quando há, ou "Modelo montado no nó.". | Exemplo: "Modelo Aditivo contratual. 1 variável sem ligação.". | Importante | Desejável |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF405 | Quando o nó executa, a execução deve preencher o modelo da categoria ou o texto do nó, como no PDF, e gerar o DOCX. | O DOCX abre no Word com a formatação do modelo ou do editor. | Essencial | Obrigatório |
| RF406 | A execução deve trocar cada variável do nome do arquivo pelo valor dela e acrescentar ".docx". | Exemplo: "Aditivo CT-0142.docx". | Essencial | Obrigatório |

## Dados de Saída (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF407 | O painel "Dados de Saída" deve listar "DOCX gerado" (arquivo) e "Nome do arquivo" (texto), que os nós E-mail, Operações CRUD, Aprovação e Carimbar arquivos recebem (RN401). | Exemplo: o E-mail anexa "Aditivo CT-0142.docx". | Essencial | Obrigatório |
