# 6. Carimbar arquivos: o nó e a chancela do workspace

**Objetivo:** quem monta o fluxo escolhe os arquivos e uma chancela do workspace, e o fluxo entrega os arquivos carimbados em PDF.

**Depende de:** 4. Chancelas do workspace.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo: a lista "Nós Disponíveis", o modal do nó Carimbar arquivos e o card do nó; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, nó Carimbar arquivos.

## O nó na lista (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | O grupo "Arquivos" da lista "Nós Disponíveis" deve ter o nó "Carimbar arquivos", com a descrição "Aplica uma imagem nas páginas de um ou mais arquivos.". | O nó aparece no grupo e entra no fluxo por clique ou arraste. | Essencial | Obrigatório |
| RF202 | O modal deve agrupar os campos nas seções "Arquivos", "Carimbo" e "Arquivo gerado", que abrem e fecham no clique e começam abertas. | O nó novo mostra as 3 seções abertas. | Importante | Obrigatório |

## Os arquivos a carimbar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF203 | O campo "Arquivos a carimbar" deve aceitar arquivos enviados do computador em PDF, DOCX, DOC, ODT e RTF. | Exemplo: enviar "Condições gerais.pdf" põe o arquivo na lista. | Essencial | Obrigatório |
| RF204 | A área de envio deve aceitar também variável de arquivo arrastada do painel "Variáveis de Entrada". | Exemplo: a variável "PDF gerado" entra na lista, com o nó de origem. | Essencial | Obrigatório |
| RF205 | O campo deve aceitar até 10 entradas, somados arquivos e variáveis, e esconder a área de envio na 10ª. | Com 10 entradas, a área some e a lista continua. | Importante | Obrigatório |
| RF206 | A lista deve mostrar 1 linha por entrada: o arquivo com visualizar, baixar e remover; a variável com o nome, o nó, o valor de exemplo e remover. | Exemplo: a linha de "PDF gerado" só tem o botão de remover. | Importante | Obrigatório |
| RF207 | Se o formato do arquivo não é aceito, o campo deve recusar o arquivo e mostrar "Envie um arquivo PDF, DOCX, DOC, ODT ou RTF.". | Exemplo: um XLSX é recusado. | Importante | Obrigatório |
| RF208 | Se a variável não é de arquivo, o campo deve recusar a variável e mostrar "Este campo aceita somente variáveis de arquivo.". | Exemplo: soltar "Cliente" mostra o aviso. | Importante | Obrigatório |

## A chancela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF209 | O campo "Chancela" deve listar as chancelas do workspace, com o nome e a descrição, e mostrar a miniatura da escolhida. | Exemplo: escolher Filial Bogotá mostra a imagem dela ao lado do campo. | Essencial | Obrigatório |
| RF210 | O botão "Gerenciar chancelas" deve abrir Configurações › Chancelas. | O botão fica à direita do campo. | Importante | Desejável |
| RF211 | Enquanto a opção "Habilitar carimbo personalizado em documentos" está desligada, o campo deve impedir de salvar o nó e mostrar que é preciso ativá-la em Configurações, na seção Sistema. | Exemplo: desligar a opção deixa incompleto o nó que já usa chancela. | Importante | Obrigatório |

## O nome do arquivo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF212 | O campo "Nome do arquivo" deve ser opcional e aceitar texto, variáveis ou os 2 juntos. | Exemplo: "Contrato " com a variável Número do contrato. | Importante | Obrigatório |
| RF213 | Com o nome em branco, cada arquivo carimbado deve manter o nome do arquivo recebido. | Exemplo: "Contrato CT-0142.pdf" sai com o mesmo nome. | Essencial | Obrigatório |
| RF214 | Com nome preenchido e mais de 1 arquivo, a execução deve pôr um número no fim de cada nome. | Exemplo: 2 arquivos com o nome "Contrato" saem com números diferentes. | Importante | Obrigatório |

## Salvar e ver no fluxo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF215 | Se falta arquivo ou chancela, "Salvar e fechar" deve mostrar "Adicione um arquivo a carimbar." e "Selecione uma chancela ou arraste uma variável.", abrir a seção do erro e manter o modal aberto. | Com o nó novo, os 2 erros aparecem. | Essencial | Obrigatório |
| RF216 | O card do nó deve mostrar o nome da chancela, as páginas e a quantidade de arquivos quando há mais de 1. | Exemplo: "Filial Bogotá, em todas as páginas de 2 arquivos.". | Importante | Desejável |

## A execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF217 | A execução deve converter em PDF cada arquivo que não é PDF antes de carimbar. | Exemplo: um DOCX sai em PDF, com a chancela. | Essencial | Obrigatório |
| RF218 | A execução deve aplicar a chancela escolhida em cada arquivo, no canto inferior direito de cada página, no tamanho da imagem até 80 por 80 pontos. | Exemplo: um PDF de 3 páginas sai com a chancela nas 3. | Essencial | Obrigatório |
| RF219 | Quando uma variável traz mais de 1 arquivo, a execução deve carimbar cada um deles. | Exemplo: um campo de anexos com 3 PDFs entrega 3 arquivos carimbados. | Essencial | Obrigatório |
| RF220 | O nó deve entregar 1 PDF por arquivo recebido, na ordem da lista. | Exemplo: 2 arquivos entram e 2 saem, na mesma ordem. | Essencial | Obrigatório |

## Dados de Saída (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF221 | O painel "Dados de Saída" deve listar "Arquivo carimbado" ou, com mais de 1 arquivo, "Arquivos carimbados", e "Nome do arquivo". | Exemplo: com 2 arquivos na lista, a variável se chama "Arquivos carimbados". | Essencial | Obrigatório |
| RF222 | Os nós E-mail, Operações CRUD e Aprovação devem receber a variável do arquivo carimbado como recebem a do arquivo gerado. | Exemplo: o E-mail anexa o contrato carimbado. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P201 | Se a variável chega sem arquivo na execução, o nó ignora a entrada ou para? E se é a única entrada? | produto | O RF219. |
| P202 | Se a variável traz um arquivo de formato que o nó não converte, como uma imagem, a execução para com o motivo? | produto | O RF217. |
| P203 | Qual é o limite de arquivos e de tamanho por execução? A união de documentos da Assinatura, que é parecida, aceita 20 documentos e 150 MB. | time técnico | A recusa na execução. |
| P204 | Quando 1 dos arquivos falha, o nó para sem entregar os outros? Proposta: parar e dizer qual arquivo falhou. | produto | O RF220. |
