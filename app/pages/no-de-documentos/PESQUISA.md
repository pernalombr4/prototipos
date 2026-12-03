# Pesquisa: nós que geram documento a partir de modelo

Relatório completo, com fonte e data em cada linha, no repositório de pesquisa:
`pesquisa-de-mercado/runs/2026-12-03-nos-de-geracao-de-documentos/RELATORIO.md`.
São 22 produtos:
- os 5 obrigatórios: Notion, Twenty, ClickUp, monday e Pipefy;
- 6 de automação: n8n, Make, Zapier, Power Automate, Windmill e Retool;
- 11 que geram ou assinam documento, entre eles Carbone, PDFMonkey, Plumsail, Formstack, Templafy, PandaDoc,
  Clicksign e D4Sign.

**Como foi explorado:** todos só pela documentação (e pelo código aberto, no Twenty e no n8n), em 2026-12-03.
Nenhum print de referência foi capturado.

**Pendente: a exploração por dentro de 2 produtos.** A regra pede no mínimo 2 produtos explorados no uso. Os
mais próximos do caso são:
- **Pipefy:** gera PDF nativo e envia para o PipeSign. A redatora não tem sessão; a conta temporária pede o sim
  dela.
- **monday:** o bloco de aprovação com ramos e os apps de documento. A ajuda bloqueia a leitura automática.

## Como cada um resolve

| Produto | Como gera | Formatos | Aprovação depois | Serve ao ENSPACE | Não serve |
|---|---|---|---|---|---|
| **Pipefy** | Recurso nativo "PDF Generator": modelo no editor do pipe, painel de campos dinâmicos, prévia na geração manual, anexo no card | só PDF | aprovação por fase; PipeSign nativo, o assinado volta ao card | prévia; o arquivo volta ao registro; assinatura em seguida | só PDF; sem modelo Word |
| **monday** | Sem ação nativa; apps de terceiros (DocuGen, The PDF Maker) com Google Docs ou Word | PDF e DOCX pelo app | bloco de IA que pausa, com ramos aprovado e recusado (2026-08) | a aprovação com 2 ramos | depender de app de fora |
| **ClickUp** | Não gera. Só exporta o Doc | PDF, HTML, MD na exportação | aprovação por status | nada | não tem o recurso |
| **Notion** | Não gera. Conectores (DocsAutomator) com modelo no Google Docs | PDF, Google Doc | nenhuma nativa | laço até 3 níveis no modelo | não tem o recurso |
| **Twenty** | Nenhum dos 23 tipos de ação gera. A doc manda usar código + serviço externo | depende do serviço | "Send to Inbox" espera aprovar ou recusar | o e-mail aceita os arquivos do passo anterior | não tem o recurso |
| **n8n** | Sem nó de PDF. "Convert to File" monta XLSX ou CSV de uma lista, sem modelo; PDF e DOCX por nós de terceiros | XLSX, CSV, ODS, HTML | "Send and Wait", 1 saída com `approved` | **planilha a partir de lista**, sem modelo | aprovação sem arquivo e com 1 saída |
| **Make** | Google Docs: criar de modelo + baixar no formato. Word: "Fill out a document" | Google Doc, PDF, DOCX | só no Enterprise | pares tag e valor | 1 laço por documento |
| **Zapier** | Google Docs: 1 ação. Word: criar de modelo + "Convert Document to PDF" | Google Doc, DOCX, PDF | "Request Approval", com prazo, sem arquivo | 1 campo por marcador do modelo | sem laço |
| **Power Automate** | "Populate a Microsoft Word template" + "Convert Word Document to PDF" | DOCX, PDF | "Start and wait for an approval", **com anexo**, 1 saída + condição | o aprovador recebe o arquivo | 2 passos e espera de 1 minuto, por limite técnico |
| **Carbone** | 1 ação "render"; formato como campo, limitado pela família do modelo | modelo de texto → DOCX ou PDF; de planilha → XLSX ou PDF | nenhuma | **formato filtrado pelo modelo**; nome do arquivo com variáveis | nenhum |
| **PDFMonkey** | 1 ação; editor próprio | PDF | nenhuma | **prévia com PDF real ao lado do dado de teste** | modelo em HTML |
| **Plumsail** | 1 ação por tipo de modelo e 1 genérica; passo "Testar modelo" com marca d'água | DOCX, XLSX, PPTX, PDF | assinatura como entrega | teste com marca d'água | 1 ação por tipo repete o painel |
| **Templafy, Formstack, Documint** | 1 ação "Gerar documento", formato como campo | Word, Excel, PDF | Formstack: passo de aprovação no construtor | 1 nó para todos os formatos | nenhum |
| **PandaDoc** | gerar de modelo + enviar | documento PandaDoc | "Submit for approval" antes do envio; a recusa volta para edição | a recusa como caminho próprio | editor próprio |
| **Clicksign, D4Sign** | documento por modelo dentro do envelope | DOCX ou HTML de entrada | aprovador como papel do signatário | o ENSPACE já tem esse papel no nó Assinatura | resolve a assinatura, não a revisão interna |

## O padrão que todos seguem

- **A ação se chama "Gerar documento"** ou "Criar documento a partir de modelo". Nenhum produto tem 1 nó por formato.
- **O formato é campo da ação.** A conversão vira passo à parte só onde o modelo mora no Word ou no Google Docs.
- **O modelo limita o formato:** modelo de texto sai em DOCX ou PDF; modelo de planilha sai em XLSX ou PDF.
- **O nome do arquivo aceita variáveis** e a extensão entra sozinha.
- **Dado fixo e dado dinâmico usam o mesmo campo.** Nenhum produto separa "dados fixos" numa seção.
- **O arquivo volta ao registro** (anexo ou campo do item) e segue como dado para o próximo passo.
- **A aprovação é um passo próprio que pausa o fluxo,** com prazo opcional e a decisão como dado.
- **A assinatura vem depois,** nunca dentro da geração.

## O que nenhum deles faz

- **Prévia com dado real dentro do nó de automação.** Só os editores dos geradores mostram (PDFMonkey, Carbone).
- **O arquivo visível na tela de quem aprova.** O Power Automate chega perto: anexa no e-mail.
- **Carimbo de quem aprova aplicado ao documento no momento da aprovação.** É a chancela do ENSPACE.
- **3 saídas na aprovação** (aprovado, recusado, prazo esgotado).
- **Planilha XLSX a partir de modelo** em produto de gestão de trabalho.
- **Geração nativa** no ClickUp, no Notion, no monday e no Twenty: os 4 dependem de app ou código.
