# 1. O nó, o modelo da categoria e o arquivo

**Objetivo:** quem monta o fluxo adiciona o nó Gerar PDF, escolhe um modelo da categoria, dá nome ao arquivo e usa o PDF nos próximos nós.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo: a lista "Nós Disponíveis", o modal do nó Gerar PDF e o card do nó; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, nó Gerar PDF.

## O nó na lista (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | A lista "Nós Disponíveis" deve mostrar o grupo "Arquivos", no lugar de "Documentação", com o nó "Gerar PDF" e a descrição "Gera um PDF a partir de um modelo e dos dados do fluxo.". | O grupo Arquivos mostra o nó sem o selo "Em Breve". | Essencial | Obrigatório |
| RF002 | Quando quem monta o fluxo clica no nó da lista ou o arrasta para o fluxo, o editor deve adicionar o nó e abrir o modal dele. | Exemplo: arrastar "Gerar PDF" cria o card do nó e abre o modal. | Essencial | Obrigatório |
| RF003 | O modal deve agrupar os campos nas seções "Modelo" e "Arquivo gerado", que abrem e fecham no clique e começam abertas. | O nó novo mostra as 2 seções abertas. | Importante | Obrigatório |

## O modelo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF004 | O campo "Categoria do modelo" deve listar as categorias do workspace, incluída a que não inicia o fluxo. | Exemplo: em um fluxo de Contratos, a lista oferece Propostas. | Essencial | Obrigatório |
| RF005 | O campo "Modelo" deve listar os Templates de Documentos da categoria escolhida. | Exemplo: Contratos lista "Contrato de prestação de serviços". | Essencial | Obrigatório |
| RF006 | Quando a categoria muda, o campo "Modelo" deve ficar vazio. | Exemplo: trocar Contratos por Clientes limpa o modelo. | Essencial | Obrigatório |
| RF007 | O botão "Abrir o modelo", ao lado do campo, deve abrir o modelo escolhido em Templates de Documentos da categoria, em outra aba. | Sem modelo escolhido, o botão fica desligado. | Desejável | Desejável |
| RF008 | Se a categoria não tem modelo, o campo deve dar lugar ao aviso "A categoria <categoria> não tem modelo de documento." e ao botão "Criar modelo na categoria", que abre Templates de Documentos da categoria. | Exemplo: uma categoria sem modelo mostra o aviso com o nome dela. | Importante | Obrigatório |

## O nome do arquivo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF009 | O campo "Nome do arquivo" deve aceitar texto, variáveis arrastadas do painel "Variáveis de Entrada" ou os 2 juntos. | Exemplo: "Contrato " seguido da variável Número do contrato. | Essencial | Obrigatório |
| RF010 | Se a variável solta no nome é um arquivo, um item ou uma lista, o campo deve recusar a variável e mostrar "Este campo não aceita arquivo, item nem lista.". | Exemplo: soltar "Item" mostra o aviso, e o nome não muda. | Importante | Obrigatório |

## Salvar e ver no fluxo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF011 | Se falta campo obrigatório, "Salvar e fechar" deve mostrar o erro em cada campo, abrir a seção do erro e manter o modal aberto. | Exemplo: sem modelo e sem nome, aparecem "Selecione um modelo." e "Informe o nome do arquivo.". | Essencial | Obrigatório |
| RF012 | Quando os campos obrigatórios estão preenchidos, "Salvar e fechar" deve gravar a configuração do nó e fechar o modal. | Reabrir o nó mostra os valores salvos. | Essencial | Obrigatório |
| RF013 | O card do nó deve mostrar "Modelo <nome do modelo>." e, enquanto a configuração está incompleta, "Escolha o modelo do documento.". | Exemplo: "Modelo Contrato de prestação de serviços.". | Importante | Desejável |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF014 | Quando o nó executa, a execução deve preencher cada variável do modelo com a variável do fluxo de mesmo nome e gerar o PDF. | Exemplo: o PDF do contrato CT-0142 traz o cliente Aurora Logística. | Essencial | Obrigatório |
| RF015 | A execução deve trocar cada variável do nome do arquivo pelo valor dela e acrescentar ".pdf". | Exemplo: "Contrato " com o número CT-0142 gera "Contrato CT-0142.pdf". | Essencial | Obrigatório |
| RF016 | A execução deve guardar o PDF no workspace antes de seguir para o próximo nó (RN901). | A variável de saída traz um arquivo que abre pela URL. | Essencial | Obrigatório |

## Dados de Saída (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF017 | O painel "Dados de Saída" deve listar "PDF gerado" (arquivo) e "Nome do arquivo" (texto). | As 2 variáveis aparecem no painel e nos nós seguintes. | Essencial | Obrigatório |
| RF018 | Os nós E-mail e Operações CRUD devem receber a variável "PDF gerado": o 1º anexa o arquivo, e o 2º grava o arquivo em um campo do item. | Exemplo: o item CT-0142 recebe "Contrato CT-0142.pdf" no campo "Contrato gerado". | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI001 | Variável "PDF gerado" | Deve ter o formato da variável "Documento assinado" do nó de Assinatura (ID, nome, URL e tipo do arquivo), que os outros nós já recebem. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P001 | O arquivo que nenhum nó grava em um item fica guardado no workspace sem prazo ou sai depois de um tempo? | time técnico | O prazo em que o arquivo guardado continua disponível. |
