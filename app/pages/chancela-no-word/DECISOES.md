# Decisões: chancela no plugin do Word

## Tarefas no card de eficiência · 2026-12-08
- O card PROBB388237943A4D4490B1C379F0818 (eficiência operacional, workspace `produtos`) ganhou "Protótipo da chancela
  no Word Plugin" (28539), da redatora, concluída, e "Validar o protótipo da chancela no Word Plugin com o caso do
  cliente" (28541), do Thiago Arruda, pendente. Registro completo no `DECISOES.md` do `no-de-documentos`.

## Rodada 6 e requisitos · 2026-12-07
- **Pedido (literal):** "antes de fazer commit, aguarde 15 min pro chat pai seu já ter terminado os novos requisitos e
  voce pega o que precisar como parte das suas regras/requisitos pra botar nos epicos/cards do enspace".
- **O que veio do `no-de-documentos`** (rodadas 10 e 11 e os requisitos delas, commit `c5797f7`):
  - a chancela do membro passa a morar no cadastro de chancelas, em Configurações › Chancelas, junto das chancelas do
    workspace. O botão Chancela do modal do membro não muda na tela e grava no mesmo cadastro;
  - o nó escolhe só entre as chancelas do workspace (RN939 de lá): o plugin já fazia assim;
  - a opção "chancela por membro" (`enable_stamp_custom`) é a mesma que a P2 tratava. O andaime passou a chamar a
    chave de "Chancela por membro ligada no workspace", como lá.
- **Mudou:**
  - os textos que mandavam à Gestão de Membros passam a dizer Configurações › Chancelas, nos 3 idiomas: a ajuda da
    Chancela do usuário, "Cadastrada em", o aviso de quem não tem chancela e o erro. O tamanho continua "Definido em
    Gestão de Membros", porque o modal do membro não muda;
  - o erro de quando a chancela some diz qual chancela ("A chancela Jurídico Aurora não existe mais...") e o que não
    aconteceu: nada inserido no Word, o PDF não salvo no item ou o PDF não gerado. Antes, dizia "sua chancela" também
    na chancela do workspace e "não foi salvo no item" no PDF baixado;
  - a nota "A chancela é uma imagem no PDF" vira "no documento", porque aparece também no Word;
  - a ajuda de "Numa cópia em PDF" deixa de dizer "em todas as páginas" e passa a "nas páginas escolhidas".
- **Requisitos** (`requisitos/`), em 2 épicos pelo esforço:
  - **1. Chancela do usuário no Word**, com o que o produto já tem (a chancela do membro na API de membros, a opção
    `enable_stamp_custom` e o envio de arquivo ao campo): 1. Chancelar no documento do Word; 2. Salvar em um item, em
    DOCX;
  - **2. Chancela do workspace e PDF no Word**, o que é novo: 1. Chancela do workspace (depende do cadastro do épico
    "Chancela no documento" do Spaceflow); 2. Cópia em PDF (rota nova que converte e chancela); 3. PDF em Salvar em um
    item; 4. Tamanho da chancela do usuário (a API de membros devolve só a imagem, sem o tamanho);
  - lido no código (`enlighten-api@develop fcf3b733a`): `custom_seal` está no schema de membros
    (`plugins/en-workspaces/schemas/members.ts:27`) e `seal_configuration` não; `enable_stamp_custom` está no schema
    do workspace (`plugins/en-workspaces/schemas/workspace.ts:15`);
  - a parte "Cópia em PDF" passou do sinal de corte (23 linhas contra a mediana de 15) e se dividiu: o formato PDF em
    Salvar em um item virou a parte 3;
  - os IDs do épico 2 ficam nas faixas 5xx a 8xx e RN95x, para não repetir os do épico 1 nos prints e no ENSPACE.
- **Em aberto** (nos documentos dos épicos):
  - P901: a chancela inserida no Word pode ser movida ou apagada (era a P5);
  - P101: o arquivo se soma aos do campo ou substitui (era a P3, junto da P102 do `no-de-documentos`);
  - P102: o campo Item lista só os itens que a pessoa pode editar (era a P4);
  - P951: quem vê a lista de chancelas do workspace (era a P6, junto da P932 do `no-de-documentos`);
  - P001: com a opção de chancela por membro desligada e sem o épico 2, o botão Chancelar some ou fica desligado;
  - P801: o tamanho da chancela do usuário segue a resposta da P652 do `no-de-documentos`.
- **Corrigido depois da rodada:** a falha ao aplicar (chave "A chancela some ao aplicar") só acontecia com a chancela
  do usuário. Passa a valer também para a chancela do workspace, como a RF515 pede; o texto do erro já existia.
- **Cards no ENSPACE** (`desenvolvimento-enlighten2`, `user_story`, 2026-12-07), sem responsável, prioridade nem
  status, como os do `no-de-documentos`:
  - `USE9E3F96D6ED894157B1F6CB860373A`: "[WORD PLUGIN] Chancela do usuário no Word: inserir no documento e salvar em
    um item", com 2 tarefas;
  - `USE1B26D1306D9A4A78B81813802A7E2`: "[WORD PLUGIN] Chancela do workspace e PDF no Word: cadastro, cópia em PDF e
    tamanho do membro", com 4 tarefas;
  - no `produtos`, o item `PROBB388237943A4D4490B1C379F0818` (eficiência operacional) ganhou o grupo "Chancela no
    Word Plugin", com os 2 cards, e 1 tarefa por card, que se conclui quando ele chega a Em Produção.

## Rodada 5 · 2026-12-07
- **Pedido:** responder P1, P3, P4 e P5 com o que o protótipo `no-de-documentos` fixou. A redatora validou a rodada 9
  de lá (commit `e0269ec`): cadastro de chancelas do workspace em Configurações › Chancelas, Tipo de chancela pelo
  cadastro, por variável, do usuário ou escolhida por quem revisa, e Páginas "Todas" ou "Somente a última página".
- **Mudou:**
  - **P1 respondida.** A Chancela única sai. Entra a **Chancela do workspace**: a pessoa escolhe uma chancela do
    cadastro (miniatura, nome e a descrição no "?" de cada opção) e não envia imagem no painel. O plugin guarda o id,
    como o nó. "Gerenciar chancelas" abre o cadastro no ENSPACE;
  - o plugin oferece 2 tipos: Chancela do usuário e Chancela do workspace. "Por variável" e "Escolhida por quem
    revisa" ficam de fora: no plugin quem escolhe é a própria pessoa, na hora;
  - **Páginas**, como no nó: "Todas as páginas" ou "Somente a última página", nas 2 camadas;
  - **No Word, com "Somente a última página"**, a chancela entra depois do último parágrafo, como uma assinatura. A
    posição vira só o lado: "À direita, depois do texto" ou "À esquerda, depois do texto". O resultado diz "A chancela
    Jurídico Aurora entrou depois do último parágrafo, à direita.";
  - **Numa cópia em PDF, com "Somente a última página"**, a chancela vai no canto escolhido da última página, e a prévia
    só aparece nela;
  - com o carimbo personalizado desligado em Sistema (P2), o tipo fica travado em Chancela do workspace;
  - a pessoa sem chancela cadastrada vê "Usar uma chancela do workspace";
  - todos os prints da proposta voltam a 1568 por 744.
- **O que a documentação do Word diz:** a chancela depois do último parágrafo é a mesma imagem embutida da rodada 3
  (`insertInlinePictureFromBase64`, WordApi 1.2), inserida no fim do corpo do documento, e não no cabeçalho ou no
  rodapé. Vale no Word para a web, Windows e Mac. O cabeçalho e o rodapé do Word repetem em todas as páginas da seção:
  por isso a última página não usa o rodapé.
- **Fronteira:** muda o campo Tipo de chancela, o campo novo Chancela, o campo novo Páginas, as opções de Posição no
  Word com a última página e a prévia na página. Não muda a casca nem o fluxo das 2 camadas.
- **Prints da rodada:**
  - ![As 3 abas e a barra do documento](evidencias/proposta-01-abas-chancelar-e-salvar.jpg)
  - ![Chancelar no documento do Word, com Páginas](evidencias/proposta-02-chancelar-no-word.jpg)
  - ![Numa cópia em PDF, sem salvar](evidencias/proposta-04-pdf-sem-salvar.jpg)
  - ![Numa cópia em PDF, com Salvar em um item](evidencias/proposta-05-pdf-e-salvar-no-item.jpg)
  - ![Pessoa sem chancela cadastrada, com "Usar uma chancela do workspace"](evidencias/proposta-06-sem-chancela-cadastrada.jpg)
  - ![Salvar em um item com a chancela como opção do PDF](evidencias/proposta-07-salvar-no-item-com-chancela.jpg)
  - ![Carimbo personalizado desligado: só a Chancela do workspace](evidencias/proposta-09-carimbo-personalizado-desligado.jpg)
  - ![Chancela do workspace só na última página, no Word](evidencias/proposta-10-chancela-do-workspace-na-ultima-pagina.jpg)
  - ![Chancela inserida depois do último parágrafo](evidencias/proposta-11-inserida-depois-do-ultimo-paragrafo.jpg)
  - ![Numa cópia em PDF, só na última página](evidencias/proposta-12-pdf-so-na-ultima-pagina.jpg)
  - os prints 03 e 08 são da rodada 3 e continuam valendo.
- **Em aberto:**
  - **P3 continua em aberto, junto com a P102 do `no-de-documentos`:** o arquivo salvo no campo de anexos se soma aos
    que estão lá ou substitui? O plugin segue a mesma resposta do nó;
  - **P4 continua em aberto:** o plugin lista só os itens que a pessoa pode editar? A rodada 9 não trata de permissão;
  - **P5 continua em aberto:** a chancela inserida no Word pode ser movida ou apagada pela pessoa. Isso serve, ou o
    Word só deve oferecer a cópia em PDF?
  - **Nova, P6:** a lista de chancelas do workspace aparece para todo membro que usa o plugin, ou só para quem a
    configuração libera?

## Rodada 4 · 2026-12-07
- **Pedido (literal):** "salvar NO item deve ser salvar EM UM item. nao é objeto direto." e, sobre a P2, "p2: sim".
- **Mudou:**
  - a ação passa a se chamar **Salvar em um item** (EN "Save to an item", ES "Guardar en un ítem"): o botão da barra
    do documento, o título da camada, a chave em "Depois de chancelar", os botões "Chancelar e salvar em um item" e
    "Inserir chancela e salvar em um item" e as descrições que dizem que salvar é opcional;
  - continuam com o artigo definido ("no item") só as frases sobre o item já escolhido: o progresso ("Salvando no
    item..."), o aviso de sucesso, a ajuda do nome do arquivo e a falha ("O PDF não foi salvo no item");
  - **P2 respondida:** com "Habilitar carimbo personalizado em documentos" desligado em Sistema, o painel não oferece
    a Chancela do usuário. O Tipo de chancela fica em Chancela única, travado, com a frase "A chancela do usuário está
    desligada nas configurações do workspace, em Sistema." Vale nas 2 camadas, Chancelar e Salvar em um item;
  - o andaime ganha a chave "Carimbo personalizado ligado em Sistema", ligada no começo;
  - a ajuda do Tipo de chancela dizia "A imagem aplicada no PDF"; com a chancela também no Word, passa a "A imagem da
    chancela".
- **Fronteira:** muda só texto e o campo Tipo de chancela; não muda a casca nem o fluxo das 2 camadas.
- **Prints da rodada** (trocados de novo na rodada 5; os desta rodada estão no commit `dd42b26` e `102a793`):
  - ![As 3 abas e a barra do documento com Chancelar e Salvar em um item](evidencias/proposta-01-abas-chancelar-e-salvar.jpg)
  - ![Chancelar no documento do Word](evidencias/proposta-02-chancelar-no-word.jpg)
  - ![Numa cópia em PDF, sem salvar: o PDF é baixado](evidencias/proposta-04-pdf-sem-salvar.jpg)
  - ![Numa cópia em PDF, com Salvar em um item ligado](evidencias/proposta-05-pdf-e-salvar-no-item.jpg)
  - ![Pessoa sem chancela cadastrada](evidencias/proposta-06-sem-chancela-cadastrada.jpg)
  - ![Salvar em um item com a chancela como opção do PDF](evidencias/proposta-07-salvar-no-item-com-chancela.jpg)
  - ![Carimbo personalizado desligado em Sistema: só a Chancela única](evidencias/proposta-09-carimbo-personalizado-desligado.jpg)
- **Em aberto:** P1, P3, P4 e P5 esperavam a rodada 9 do protótipo `no-de-documentos`; ver a rodada 5.

## Rodada 3 · 2026-12-07
- **Pedido (literal):** "alem disso o user nao deve ter simplesmente a opçao de chancelar e salvar no item. ele pode
  querer simplesmente chancelar o documento e nao salvar em item nenhum, nem gerar pdf imediatamente. pode querer
  simplesmente inserir a chancela no word dele (nao sei se isso é possivel pela tecnologia que temos hoje. veja no
  codigo). se for obrigatório gerar pdf pra chancelar, ok. ele apenas deve ter a opçao de salvar no item OU NAO. hoje
  só ta chancelando se salvar no item."
- **O que o código e a API dizem:**
  - o back só chancela PDF, com `pdf-lib` (`config/functions/c-actions/put_seal_on_pdf.js:28`), e só dentro de quem
    produz o arquivo: tarefa Gerar documento, envelope de assinatura e upload no campo. Nenhuma rota recebe um
    documento e devolve o PDF chancelado sem salvar: buscadas as rotas de `plugins/*/routes/*` e
    `api/*/config/routes.json` por `convert` e por `seal` (`enlighten-api@develop fcf3b733a`);
  - a chancela do membro sai na API de membros: `custom_seal` voltou ao schema external
    (`plugins/en-workspaces/CHANGELOG.md:290`, `schemas/members.ts:38`). O plugin consegue ler a imagem;
  - o código do plugin não está nos repositórios que a máquina lê, então a capacidade do suplemento veio da
    documentação do Word JavaScript API: cabeçalho e rodapé (WordApi 1.1) e imagem no corpo deles (WordApi 1.2) valem
    no Word para a web, Windows e Mac. Imagem flutuante com posição livre só no Windows e no Mac. Detalhe em
    PESQUISA.md, rodada 3.
- **Mudou:**
  - a barra do documento tem 2 botões: **Chancelar** e **Salvar no item**. Cada um abre a sua camada;
  - **Chancelar** começa pela chancela: "Onde aplicar" (**No documento do Word** ou **Numa cópia em PDF**), tipo,
    posição e, na chancela única, tamanho e imagem. Depois, **"Depois de chancelar"** tem a chave **Salvar no item**,
    desligada no começo;
  - os 4 caminhos do Chancelar:
    - Word, sem salvar: "Inserir chancela no documento". A chancela fica no cabeçalho ou no rodapé e o resultado
      lembra o Desfazer (Ctrl+Z). Ao voltar, as páginas mostram a chancela já sem o contorno da prévia;
    - Word e salvar: "Inserir chancela e salvar no item". O item recebe uma cópia em DOCX já chancelada;
    - PDF, sem salvar: "Gerar PDF chancelado". O PDF é baixado no computador;
    - PDF e salvar: "Chancelar e salvar no item";
  - **Salvar no item** continua como na rodada 2: destino, formato e a chancela como opção do PDF;
  - no Word, a ajuda da posição diz que os cantos de cima vão no cabeçalho e os de baixo no rodapé.
- **Fronteira:** muda a barra do documento e as 2 camadas; não muda a janela do Word, a barra do painel, a linha do
  workspace nem as 3 abas.
- **Decidido:**
  - **"No documento do Word" vem marcado.** É o caminho que não precisa de nada novo no back e que não tira a pessoa
    do Word.
  - **Chancelar e Salvar no item são 2 portas.** Quem quer chancelar vê a chancela primeiro e o salvar como opção;
    quem quer salvar vê o destino primeiro e a chancela como opção, como o `has_seal` do back.
  - **Sem salvar, o PDF vai para o computador.** Sem isso, o PDF gerado não teria destino.
- **Novo no back:** gerar o PDF chancelado sem salvar num item pede uma rota que receba o documento, converta, chancele
  e devolva o arquivo. Hoje a conversão e a chancela existem, mas só dentro da tarefa, do envelope e do upload.
- **Descartado:**
  - Imagem flutuante no canto exato da página, a 10 pt da borda. Motivo: só funciona no Word para Windows e Mac; no
    Word para a web, não.
  - Chancela como marca d'água do Word. Motivo: fica no centro, atrás do texto.
- **Prints da rodada** (01, 02, 04, 05, 06 e 07 trocados na rodada 4; os da rodada 3 estão no commit `f4ade3a`):
  - ![As 3 abas e a barra do documento com Chancelar e Salvar no item](evidencias/proposta-01-abas-chancelar-e-salvar.jpg)
  - ![Chancelar no documento do Word, com a prévia](evidencias/proposta-02-chancelar-no-word.jpg)
  - ![Chancela inserida no documento, sem salvar no item](evidencias/proposta-03-chancela-inserida-no-word.jpg)
  - ![Numa cópia em PDF, sem salvar: o PDF é baixado](evidencias/proposta-04-pdf-sem-salvar.jpg)
  - ![Numa cópia em PDF, com Salvar no item ligado](evidencias/proposta-05-pdf-e-salvar-no-item.jpg)
  - ![Pessoa sem chancela cadastrada](evidencias/proposta-06-sem-chancela-cadastrada.jpg)
  - ![Salvar no item com a chancela como opção do PDF](evidencias/proposta-07-salvar-no-item-com-chancela.jpg)
  - ![A chancela não foi aplicada no Word](evidencias/proposta-08-chancela-nao-aplicada.jpg)
- **Em aberto:**
  - **P5:** a chancela inserida no Word pode ser movida ou apagada pela pessoa. Isso serve, ou o Word só deve
    oferecer a cópia em PDF?
  - P1 a P4 continuam.

## Rodada 2 · 2026-12-07
- **Pedido (literal):** "saiba que já tem uma terceira aba no plugin do word, que é de tarefas. se a chancela for mais
  uma aba ali pode ficar demais, nao? ou voce realmente deixaria 4 abas ali e possibilidade de scroll? chancela nao
  encaixa em outro aninhamento? veja a topografia da arquitetura de onde ta localizada a chancela no codigo do enspace
  com /investigar-codigo pra decidir melhor. o front tem que comunicar o aninhamento logico do back tambem"
- **O que o código diz** (`enlighten-api@develop fcf3b733a`, só leitura):
  - a chancela nunca é uma ação solta. Ela é opção de quem produz ou envia um arquivo, sempre com o mesmo liga e
    desliga (`has_seal`) e, dentro dele, tipo, posição, tamanho e imagem:
    - tarefa Gerar documento do fluxo antigo (`config/functions/c-actions/c_generate_document_pdf.js:28`) e Mesclar
      documento (`c_merge_document_pdf.js:72`, só a chancela única), com os campos em
      `api/c-stage-tasks/models/c-stage-tasks.settings.json:206-237`;
    - envelope de assinatura, avulso ou do nó Assinatura eletrônica: "Chancela aplicada no PDF antes do envio"
      (`plugins/en-signature/schemas/envelopes.ts:128`; `plugins/en-workflows/schemas/models/nodes/integrations/signature.ts:101-105`);
    - upload em campo de arquivo com chancela configurada no campo (`api/c-uploads/controllers/c-uploads.js:109`);
  - a chancela do usuário é dado do membro no workspace: `custom_seal` e `seal_configuration` em
    `api/group-members/models/group-members.settings.json:54-64`, lidos na hora de aplicar
    (`config/functions/c-actions/put_seal_on_pdf.js:19-23`);
  - a chancela única é uma imagem guardada em quem produz o arquivo (a tarefa, o envelope, o nó), não no workspace
    (`plugins/en-signature/docs/pt-BR/arquitetura.md:214`). Isso responde parte da P1: hoje não existe "chancela
    geral" do workspace;
  - o código do Word Plugin não está nos repositórios que a máquina lê (front, back, SDK, admin e os outros 6 da
    organização). A aba Tarefas veio da redatora; a doc do plugin ainda diz que tarefas estão fora do escopo.
- **Mudou:**
  - **sai a aba Chancela.** O painel fica com as 3 abas de hoje: Assistentes (IA), Templates e Tarefas. 4 abas com o "?"
    não cabem nos 340 px do painel sem rolagem lateral;
  - **entra a barra do documento no pé do painel**, em todas as abas: o nome do documento, as páginas e "Salvar no
    item". Ela é do documento, não de uma aba, por isso fica fora das abas;
  - "Salvar no item" abre uma **camada por cima das abas**, com "Voltar": Onde salvar (item e campo) › Arquivo
    (formato e nome) › Chancela;
  - na seção Chancela, **"Aplicar chancela" liga e desliga** a chancela, como o `has_seal` do back. Ligada, as opções
    aparecem recuadas, com a barra lateral na cor primária, para mostrar que pertencem à chave: tipo, chancela do
    usuário ou imagem, posição e tamanho;
  - com DOCX, a seção mostra só o aviso de que a chancela é do PDF;
  - desligada, o botão vira "Salvar no item", a prévia some e o resultado diz "Documento salvo";
  - a prévia nas páginas aparece só com a camada aberta, o PDF e a chancela ligada.
- **Fronteira:** muda a barra do documento, a camada "Salvar no item" e a prévia; não muda a janela do Word, a barra
  do painel, a linha do workspace nem as 3 abas.
- **Decidido:**
  - **A chancela mora dentro de "Salvar no item"**, porque no back ela é opção do arquivo que sai, nunca recurso
    próprio. O caminho na tela repete o caminho no back: documento › arquivo PDF › chancela ligada › configuração.
  - **"Salvar no item" fica no pé, não na linha do workspace.** A linha do workspace não tem espaço para um botão com
    texto sem cortar o nome do workspace, e botão só com ícone esconde a ação.
  - **Onde salvar vem primeiro.** É o que a pessoa decide antes: para onde vai o arquivo. Formato e chancela vêm
    depois.
- **Descartado:**
  - 4ª aba Chancela. Motivo: rolagem nas abas e uma aba para algo que no back é opção de outra ação.
  - Chancela dentro da aba Tarefas. Motivo: a chancela vale para o documento aberto, com ou sem tarefa, e não se
    sabe o que a aba Tarefas mostra.
  - Chancela dentro de Templates. Motivo: Templates põe conteúdo no documento; a chancela vai no arquivo que sai.
  - Chancela no menu "⋮". Motivo: esconde a ação principal da demanda.
- **Não deu:**
  - Copiar a aba Tarefas. Por quê: sem print, sem doc e sem o código do plugin. No protótipo ela só ocupa o lugar,
    com o aviso de que o conteúdo fica como é hoje.
- **Andaime:** o protótipo abre com a camada aberta e a chancela ligada, para mostrar a proposta. No produto, a chave
  começa desligada, como o `has_seal` do back.
- **Prints da rodada:** trocados na rodada 3; estão no commit `123b260`.
- **Em aberto:** P1 a P4 da rodada 1 continuam. A P1 ganhou o dado do código: hoje a chancela única é guardada em
  cada tarefa, envelope ou nó, nunca no workspace.

## Rodada 1 · 2026-12-05
- **Pedido (literal):** "fazer com que, no plugin do word, seja possível ter conexao com a funcionalidade de chancelas de usuario e geral pra poder chancelar documentos."
- **Mudou:**
  - o painel do plugin ganha a 3ª aba, **Chancela**, depois de Assistentes (IA) e Templates, com o "?" como as outras;
  - a aba pede o formato (PDF ou DOCX), a chancela (tipo, posição e, na chancela única, tamanho e imagem) e onde
    salvar (item, campo de anexos e nome do arquivo);
  - enquanto a aba está aberta, cada página do documento mostra a **prévia da chancela** no canto e no tamanho do PDF,
    com contorno tracejado; a prévia não entra no documento. Ao mudar canto, tamanho ou imagem, o documento rola até
    a prévia da 1ª página, para a mudança não passar despercebida no canto de baixo;
  - "Chancelar e salvar no item" mostra o carregamento ("Convertendo para PDF e aplicando a chancela..."), depois o
    resultado: o arquivo, o item, o campo, as páginas chanceladas e "Ver o item no ENSPACE";
  - os estados: pessoa sem chancela cadastrada (aviso com "Usar a chancela única" e o botão desligado), chancela
    única sem imagem (a prévia mostra a caixa vazia e o salvar pede a imagem), formato DOCX (aviso de que a chancela
    só se aplica em PDF e o botão vira "Salvar no item") e a chancela que some entre a escolha e a aplicação (RN934:
    o PDF não é salvo).
- **Fronteira:** muda a aba Chancela e a camada de prévia sobre as páginas; não muda a janela do Word, a barra do
  painel, a linha do workspace nem as abas Assistentes (IA) e Templates.
- **Decidido:**
  - **"Chancela geral" é a chancela única.** Mesmos rótulos, opções e ajudas do nó Gerar documento: Chancela do
    usuário e Chancela única, os 4 cantos com Inferior direito marcado, Automático (até 80×80) ou Personalizado (1 a
    80), PNG ou JPEG até 5 MB.
  - **O documento do Word não muda.** O ENSPACE converte uma cópia em PDF no servidor e aplica a chancela, como o
    módulo de assinaturas já faz. No Word para a web o suplemento só recebe DOCX (pesquisa), então o PDF não pode
    nascer no plugin.
  - **A chancela do usuário usa o tamanho de Gestão de Membros**, como o back faz hoje no módulo de assinaturas; o
    campo Tamanho só aparece na chancela única. O nó do Spaceflow deixou isso em aberto (P652).
  - **Formato antes da chancela**, como no nó Gerar documento: DOCX esconde a chancela e mostra o aviso RN931.
  - **O item já vem marcado** quando o documento conhece o item de onde veio (o protótipo supõe o CTR-0201). A busca é
    por referência ou nome, porque o workspace tem centenas de itens (regra 34).
  - **"A chancela é uma imagem no PDF. Ela não substitui a assinatura eletrônica."** no pé da aba, como o Docusign
    separa carimbo de selo com certificado.
- **Descartado:**
  - Pôr a chancela na aba "Documento" proposta no `editor-de-documentos`. Motivo: aquela aba não chegou ao produto, e
    a chancela teria de esperar a entrega dela.
  - Marca d'água do Word no próprio documento. Motivo: fica no cabeçalho, só no centro, e a pessoa apaga.
  - Posição livre por arrasto, o padrão de mercado. Motivo: o produto usa os 4 cantos com margem fixa no fluxo antigo,
    no módulo de assinaturas e no Spaceflow.
- **Não deu:**
  - Abrir o plugin de verdade. Por quê: o manifesto aponta para produção e o código do plugin não está nos
    repositórios que a máquina lê. A casca saiu dos prints do Tango da doc.
  - Ver os textos do plugin em inglês e espanhol. Por quê: os prints são em português; os rótulos EN e ES da casca são
    tradução do protótipo.
  - Explorar por dentro o Docusign para Word e o Acrobat. Por quê: falta conta ou o sim para criar uma.
- **Maquete:**
  - a janela do Word inteira (guias, régua, barra de status);
  - a busca de agentes e de templates, "Gerenciar Agentes", o menu "⋮", o "..." e voltar ao workspace;
  - aplicar espera 1,8 s; nada sai do navegador; o arquivo do resultado não abre;
  - "Usar a imagem de exemplo" põe a chancela desenhada do protótipo;
  - a bandeira troca o idioma de tudo, não só do painel.
- **Em aberto:**
  - **P1:** a chancela única precisa ficar guardada no workspace (uma "chancela geral" que quem administra cadastra 1
    vez), ou cada pessoa envia a imagem no painel? Hoje cada lugar recebe a própria imagem.
  - **P2:** com "Habilitar carimbo personalizado em documentos" desligado em Sistema, o plugin esconde a Chancela do
    usuário?
  - **P3:** o PDF salvo no item substitui o arquivo do campo ou entra ao lado dos que já estão lá?
  - **P4:** o plugin vê só os itens que a pessoa pode editar?
- **CSS próprio:** nenhum `<style>`, `:deep()` nem `!important`. Valores fixos em utilitário: a largura do painel
  (340 px, a do painel do Office) e a página A4 (560 por 792 px, 0,94 px por pt), para a prévia ter a escala do PDF.
  O carimbo desenhado (`_Chancela.vue`, cópia do `no-de-documentos`) usa 1 cor fixa: é a imagem, não a interface.
- **Crítica e acessibilidade (2026-12-05):**
  - percorridos no navegador: chancela do usuário, chancela única sem imagem (o salvar mostra "Envie a imagem da
    chancela." e a caixa vazia na página), imagem de exemplo, os 4 cantos, Personalizado 50 × 50, DOCX, pessoa sem
    chancela, a chancela que some (RN934), o resultado, "Como é hoje", EN e ES (os rótulos cabem no painel de 340 px);
  - contraste medido no painel, claro e escuro: nenhum texto abaixo de 4,5:1, salvo o branco sobre a primária
    (3,39:1 no claro) no botão principal e na aba ativa. É a primária do tema dos protótipos, igual em todos; no
    produto vale o azul;
  - corrigido na rodada: "3 páginas", ".pdf", a hora do resultado e a nota jurídica subiram de cor; o "?" de cada
    opção dos 2 seletores ganhou o rótulo "Ajuda da opção" para leitor de tela; a nota jurídica some no DOCX;
  - a prévia sobre a página é `aria-hidden`: quem usa leitor de tela tem o canto e o tamanho escritos nos campos.
- **Andaime:** trocar de pessoa abre a aba em Chancela do usuário; trocar "Como é hoje" e "Proposta" volta ao
  formulário.
- **Prints da rodada:** os da rodada 1 mostravam a aba Chancela e foram trocados na rodada 2; estão no commit
  `c240025`.
- **Ver:** https://pernalombr4.github.io/prototipos/chancela-no-word/

## Centro superior e centro inferior · 2026-12-09

- **Pedido:** a chancela ganha o centro superior e o centro inferior em todo lugar onde é configurada, incluindo o plugin do Word.
- **Mudou no protótipo:** "Posição da chancela" com 6 posições (Superior esquerdo, Superior central, Superior direito, Inferior esquerdo, Inferior central, Inferior direito) nos 3 idiomas; com "Somente a última página" no Word, a opção nova "Centralizada, depois do texto"; a prévia nas páginas centraliza a chancela; os textos de ajuda e de resultado trocam "canto" por "posição" ou "lugar".
- **No Word:** o centro é o alinhamento ao centro do parágrafo no cabeçalho ou no rodapé, o mesmo mecanismo dos cantos; não depende do back. A cópia em PDF depende do card novo [Chancela no centro superior e no centro inferior da página](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEBCE9AE2B032C42408C05FA66AEDAB).
- **Requisitos:** RN001, RN002, RF006, RF008, RF009, RF010, RF011, RF018 e RF019 do épico 1; RF513, RN602, RF604, RF605 e RF609 do épico 2.
- **Risco para a redatora:** o centro do rodapé é onde o Word costuma pôr o número da página; a chancela divide o parágrafo com o que já estiver ali.
