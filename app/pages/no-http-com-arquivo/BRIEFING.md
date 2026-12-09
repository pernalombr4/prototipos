# Briefing: Nó HTTP com arquivo e token com renovação

## A demanda, como veio

Pedido da sessão principal, em 2026-12-08, com a aprovação da redatora para prototipar o item D6 da lista de
desenvolvimentos de um cliente do setor jurídico:

> Prototipar a evolução do nó **Requisição HTTP** do Spaceflow do ENSPACE.
>
> 1. **Receber arquivo na resposta.** Quando a API externa devolve um binário (PDF, imagem, DOCX), o nó guarda o
>    arquivo no workspace e expõe na saída um registro de arquivo (`id`, `name`, `url`, `mime`), como já faz a saída
>    `signed_document` do nó de Assinatura. Assim o nó CRUD grava esse arquivo num campo de arquivo do item, e o nó
>    E-mail o anexa.
> 2. **Enviar arquivo.** No corpo da requisição (multipart ou binário), escolher um arquivo de um campo do item ou de
>    uma variável de saída de outro nó.
> 3. **Autenticação JWT com renovação.** Configurar a chamada que obtém o token (URL, corpo, onde está o token na
>    resposta, validade). O nó reusa o token válido e pede outro quando ele vence ou quando a API responde 401, sem a
>    pessoa montar 2 nós para isso.
> 4. Estados de erro: resposta que não é arquivo, arquivo acima do limite, falha ao obter o token, token recusado
>    depois da renovação.

O cliente consulta sistemas externos que devolvem documentos em PDF e usam login por token JWT. O repositório é
público: o protótipo usa exemplos inventados ("API do tribunal", "Sistema jurídico", escritório "Jurídico Aurora").

## Telas e jornadas em jogo

1. **Configurações › Estrutura › Spaceflow › fluxo:** o modal do nó Requisição HTTP, abas Requisição e Resposta.
2. **A execução do fluxo** (aba Execuções do editor): o painel do nó com o resultado e o erro.
3. **Configurações › Integrações › Credenciais:** a lista e a janela Nova Credencial, onde mora a autenticação que o
   nó usa.

## O que seria sucesso

- Um fluxo baixa a certidão em PDF da API do tribunal, grava o arquivo num campo do item pelo CRUD e o envia por
  e-mail, sem nó de código nem serviço intermediário.
- Um fluxo protocola uma petição enviando o PDF do campo do item em multipart.
- Quem configura o fluxo cadastra o login da API uma vez; o token vence de hora em hora e o fluxo continua rodando.
- Quando algo falha, a execução diz qual das 4 coisas aconteceu, e a pessoa sabe onde corrigir.

## O que a pesquisa de UX já dizia

Procurado em `enspace-ux-research` (`temas/README.md`, as auditorias dos temas e `UX_REPORT.md`) por "HTTP",
"requisição", "webhook", "token", "credencial" e "integração": nenhuma fricção registrada sobre o nó HTTP nem sobre
credenciais.

## O que o develop faz hoje

Visto em 2026-12-08, no workspace de exploração, num fluxo criado para isso pela tela (fluxo 2032, "Consulta de
processo no sistema juridico"), com 1 nó Requisição HTTP arrastado para o canvas. O nó não foi salvo.

### O modal do nó

- Título com o globo e o nome; "Nome do Nó"; abas **Requisição** e **Resposta**, em 2 metades.
- **Requisição:** Método (GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS) e URL lado a lado; o separador
  "Autenticação" com o campo "Credencial" ("Por favor, selecione", lista as credenciais do workspace; o de
  exploração não tem nenhuma); o separador "Configurações Adicionais" com "Timeout (ms)" em 30.000; as seções
  recolhíveis "Corpo" (só em POST, PUT e PATCH; abas "JSON", com "Formatar", e "Construtor de JSON"), "Parâmetros
  de Consulta (0)" e "Cabeçalhos (2)" (content-type e accept, numerados, com "Adicionar").
- **Resposta:** "Schema de Saída" ("Defina a estrutura esperada da resposta usando CFields. Tem prioridade sobre o
  mapeamento legado."), "Importar JSON", a tabela Chave do Campo, Nome do Campo, Tipo do Campo, Caminho de Origem e
  Validação, vazia ("Nenhum dado") com "Adicionar"; abaixo, "Mapear Resposta (legado)", "Depreciado: prefira Schema
  de Saída acima."
- **Tipo do Campo** oferece Text, Textarea, Number, Email, Calendar, Dropdown, Multi Select, Switch, Relation,
  Relation Multi, Repeater, Address, Person, Chips, Currency, HTML e JSON. **Nenhum tipo de arquivo.**
- Rodapé: "Fechar"; com alteração, "Modificado", "Cancelar" e "Salvar e fechar".

![Credencial, com a lista vazia](evidencias/dev-01-requisicao-credencial.jpg)
![POST: Corpo em JSON e Cabeçalhos](evidencias/dev-02-post-corpo-e-cabecalhos.jpg)
![Resposta: Schema de Saída](evidencias/dev-03-resposta-schema-de-saida.jpg)
![Tipo do Campo sem arquivo](evidencias/dev-04-tipos-sem-arquivo.jpg)

### O card no canvas

"HTTP" em texto no lugar do ícone, "Requisição HTTP", "Integre via APIs para conectar sistemas e dados.", alças
laranja e "2 ERRO(S)" enquanto não está configurado. Fica em "Nós Disponíveis › Integrações".

### Credenciais

Menu Configurações › Integrações › Apps, **Credenciais** e Webhooks. A tela tem "Buscar credenciais...", "Nova
Credencial" e a tabela Ações, Nome, Slug, Tipo e Criado em ("Nenhuma credencial encontrada"; "25 por página"). A
janela Nova Credencial: "Crie uma nova credencial para este workspace.", Tipo (com "?", padrão "Bearer Token"),
Nome e "Credencial / Token", todos obrigatórios; Cancelar e Criar. A trilha mostra "credentials", em inglês.

![Credenciais](evidencias/dev-05-credenciais-lista.jpg)
![Nova Credencial](evidencias/dev-06-nova-credencial.jpg)

### Lido no código (develop, 2026-12-08)

- **Corpo:** só texto (JSON ou texto). Não há multipart nem envio de arquivo.
- **Resposta:** lida como JSON quando o content-type é JSON e como texto no resto. Um PDF chega corrompido, como
  texto. Não há limite de tamanho. A saída é status, tempo, URL, método e o corpo; os cabeçalhos da resposta não
  entram.
- **Erros que existem:** URL vazia, credencial não encontrada, "HTTP {status}" (o corpo da resposta de erro é
  descartado), erro de schema, timeout e o erro genérico. Timeout de 30 s, ajustável de 1 a 120 s. Sem nova
  tentativa. Redirecionamento vira erro.
- **Credenciais:** 3 tipos, Bearer Token, Basic Auth e Api Key (cabeçalho escolhido, padrão x-api-key), com o valor
  cifrado. Só dono e administrador gerenciam. Na edição, o tipo e o valor não aparecem. **Nenhum lugar obtém nem
  renova token.** A lista do nó mostra o tipo cru ("jwt") como descrição.
- **Arquivo entre nós:** a Assinatura guarda o documento assinado no workspace e devolve `{id, name, url, mime}`. O
  CRUD grava em campo de arquivo, imagem ou PDF só o arquivo que tem `id` do mesmo workspace; sem `id`, pula o campo
  sem erro. O E-mail aceita anexo como URL ou `{url, name, mime}`.
- **Limites de arquivo hoje:** 30 MB num ponto do servidor e 200 MB em outro; a configuração de 50 MB do admin não é
  aplicada.
- Nenhuma branch trata resposta binária, multipart ou renovação de token.

### O card antigo

`USE049916C860A34020A21BCB2BFC670` no `desenvolvimento-enlighten2`, "Evolução do nó HTTP para suportar retorno de
arquivos no schema de saída", To Do, Melhoria, prioridade Média, complexidade Complexa, sprint 04/2026, no formato
antigo. Pede o mesmo item 1 desta demanda: um serviço externo gera o PDF e o schema de saída não tem como expor o
arquivo.

### O que já existe e funciona

- Credencial fora do nó, escolhida no campo Credencial: o padrão do mercado (PESQUISA). A proposta acrescenta um tipo.
- O formato de arquivo entre nós (`{id, name, url, mime}`), que o CRUD e o E-mail já leem.
- Timeout configurável e a tela de execução com o JSON da saída de cada nó.

### Onde trava

1. **Arquivo na resposta:** chega como texto corrompido e não vira arquivo do workspace; o schema não tem tipo
   arquivo.
2. **Arquivo no corpo:** não há como enviar.
3. **Token que vence:** a credencial Bearer é fixa. Quando o token vence, o fluxo falha até alguém colar outro
   valor. A saída seria 2 nós (login e chamada) com o token passando por variável, sem renovar no 401.
4. **Erro:** "HTTP 401" sem o corpo da resposta não diz se o problema é o login, a permissão ou o token vencido.

### Achados da casca (ficam como estão)

- A trilha da tela de credenciais diz "credentials", em inglês, nos 3 idiomas.
- O campo Credencial do nó mostra o tipo técnico ("jwt") como descrição da opção.

### Não visto nesta rodada

- Uma execução do nó HTTP com erro, no develop: o fluxo não foi salvo nem executado. A tela de execução do protótipo
  segue a do protótipo `nos-de-dados-do-spaceflow`, copiada do develop em 2026-12-05.
- O status de uma execução com falha ("failed") não foi visto; o protótipo supõe o mesmo formato de "completed".
- Credencial com valor cadastrado: o workspace de exploração não tem nenhuma.
- Cancelar no modal do nó não fechou o modal no clique do teste; não foi investigado se é defeito.

## A casca da tela, item por item

Copiada do develop em 2026-12-08 (`_CascaDoEnspace.vue`, a partir da casca do protótipo `email-em-arquivo`):

- **Barra do topo:** voltar, avançar, recarregar, trilha, busca, suporte, notificações, idioma, tema e a conta.
- **Menu lateral:** o workspace no topo; Início, Spaceflows, Categorias, Tarefas, Agenda, Relatórios e Knowledge;
  Módulos com Assinaturas; Configurações com Visão Geral, Sistema, Estrutura (Categorias, Listas, Spaceflow), Gestão
  de Membros, Interface, E-mails, Integrações (Apps, Credenciais, Webhooks), Agentes de IA, Logs, Releases e
  Documentação.
- **Item ativo:** Spaceflow, com Estrutura aberta, no editor e na execução; Credenciais, com Integrações aberta, na
  tela de credenciais.
- **Trilha:** Configurações › Dados › Spaceflows › 2032 no fluxo; Configurações › Integrações › credentials nas
  credenciais.
- **Editor:** painel do fluxo (ícone, nome, versão, Ativo, CONTROLE, IDENTIFICAÇÃO, DETALHES com Gatilho Manual,
  HISTÓRICO), abas Editor, Execuções, Versões, Comentários e Logs, a grade, os cards e o zoom.
