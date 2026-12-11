# Base de conhecimento universal: pesquisa

22 produtos, em documentação acessada em 2026-12-11. O relatório inteiro, com todas as fontes, está no repositório de
pesquisa: `pesquisa-de-mercado/runs/2026-12-11-base-de-conhecimento/RELATORIO.md`, seção 3. O detalhe por produto
está em `evidencias/concorrencia.md` e nas notas por frente, em `evidencias/notas/`.

## O que o mercado faz e onde o protótipo usa

| Padrão | Quem faz | No protótipo |
|---|---|---|
| Várias bases por conta, com coleção dentro | Guru (coleção, pasta, card), HubSpot (até 100 bases no Enterprise), Notion, Harvey (projetos do Vault), Pipefy (base por pipe) | Lista de bases; coleções na lateral da base |
| O agente aponta para parte da base | Rovo (espaço ou página-mãe), Guru (coleção, pasta, campo), Glean (coleção acima de 500 documentos), Pipefy (`dataSourceIds` por agente) | Uso pela IA: quais agentes; o nó do Spaceflow escolhe base e filtro |
| Entrada com campos que filtram a busca | Salesforce Knowledge (artigo como registro; a Data Library escolhe os campos indexados), Guru, Harvey (campos no Vault, em acesso antecipado) | Campos da base; busca por campos no nó; filtro da tabela |
| Validade com dono e lembrete | Guru (30 dias a 1 ano; agente "só verificado"), Notion (página verificada com dono e data), Glean | Validade com +6 e +12 meses, aviso ao dono, "só publicadas e dentro da validade" |
| A IA escreve rascunho e uma pessoa publica | Zendesk Knowledge builder, Intercom, HubSpot, Salesforce, Guru (MCP cria rascunho) | Selo "Rascunho da IA" e o alerta na entrada |
| CRUD pela API e pelo MCP | Notion, ClickUp, monday.com, Airtable, Guru, Rovo, Harvey; apagar quase sempre vai para a lixeira | Tabela "Por onde cada operação acontece"; exclusão com 30 dias de lixeira |
| Citação do trecho | Lexis, Harvey, ClickUp; Pipefy mostra no log o documento, a seção e o trecho | Perguntar à base com trecho e relevância |

## Os 5 que a redatora pediu para olhar

| Produto | Como guarda conhecimento | O que o protótipo leva |
|---|---|---|
| Notion | Páginas e wikis em quantos espaços quiser; página verificada com dono e data; MCP cria, lê, edita e manda para a lixeira | Verificação com dono vira a validade da entrada |
| Twenty | Não tem base: usa Skills em Markdown, notas e arquivos do registro; a permissão "Ask AI" por cargo; a citação aparece como chip | A permissão da base vale também para o agente |
| ClickUp | Docs e wikis, mais de 1 wiki só no Enterprise; o ClickUp Brain dá prioridade às wikis; MCP lista e baixa anexos | Anexo da entrada entra na busca, com o status da leitura |
| monday.com | Workdocs no workspace ou numa coluna do board; o agente recebe arquivos soltos (PDF, MD, TXT) e acesso a boards; API de docs com criar, duplicar e excluir | Separar "base" de "arquivo solto do agente": no protótipo, tudo é entrada de uma base |
| Pipefy | "Knowledge Base (formerly Skills)" por pipe; fontes PDF, consulta a pipe ou database (até 30 registros) e texto (até 3.500 caracteres); "quando usar" por fonte; criação em 3 etapas | Importar em 3 passos; o "quando usar" vira o primeiro parágrafo das entradas de procedimento |

## Mais 3 de referência

- **Guru:** coleção, pasta e card; validade de 30 dias a 1 ano com verificador; o agente pode ler só o verificado. É o
  modelo mais próximo da proposta.
- **Salesforce Knowledge com Agentforce:** o artigo é um registro com campos; a Data Library escolhe quais campos a
  busca indexa. Base do "campo filtra a busca".
- **Harvey:** o Vault guarda os documentos do escritório por projeto, com campos e API (10 requisições por minuto); a
  resposta cita a passagem. Referência do caso jurídico.

## O que ninguém faz

- Nenhum liga o vencimento de um conteúdo a um fluxo com responsável e prazo. O protótipo mostra isso no fluxo 702,
  com o gatilho "Entrada venceu".
- Nenhum junta campos estruturados, validade e busca por significado filtrada por campo. O nó do fluxo 701 busca por
  campos antes de a IA escrever.
- Nenhum agente autônomo escolhe e envia um modelo de resposta sozinho: a Intercom diz que o Fin não usa macro na
  resposta ao cliente. O fluxo 701 separa escolher o modelo (nó Base de conhecimento) de escrever a minuta (nó Agente de IA).

## O que o ENSPACE já tem, pelo código

Lido pela skill `investigar-codigo`, detalhe em `evidencias/estado-atual-no-codigo.md` do mesmo relatório:
- o back já tem bases, documentos, envio e busca semântica, sem tela;
- o agente guarda a lista de bases (`knowledge_base_ids`), mas o chat não repassa essa lista à busca;
- a tela de hoje filtra as perguntas públicas respondidas no navegador, sem IA.
