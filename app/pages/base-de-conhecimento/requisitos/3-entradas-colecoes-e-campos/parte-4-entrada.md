# 4. A entrada

**Objetivo:** a pessoa abre a entrada na mesma tela do item do produto, escreve o conteúdo, preenche os campos da
base, anexa arquivos e salva como rascunho ou publica.

**Depende de:** 2. Tela da base e lista de entradas.

**Onde vale:** a gaveta da entrada, aberta pelo clique na linha; a página inteira, aberta por "Editar" no menu da
linha.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Base de ofícios", clique numa linha;
"Nova entrada" abre a entrada vazia.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN131 | Cada entrada tem um título. | Entrada sem título não é gravada. | Obrigatório |
| RN132 | Cada arquivo anexado é de um dos tipos PDF, DOCX, TXT ou MD, com até 20 MB. | Um PNG ou um PDF de 25 MB não entram. | Obrigatório |
| RN133 | Cada entrada guarda de onde veio: a tela, com o nome de quem criou; um agente de IA; um fluxo do Spaceflow; uma importação; ou a API. | Entrada criada na tela por Rafael guarda "tela" e Rafael Monteiro. | Obrigatório |

## A tela da entrada (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF131 | A gaveta deve repetir a gaveta do item do produto: à esquerda, o painel "Visão rápida", recolhido ao abrir; à direita, a pasta Visão Geral com o formulário. | Clique numa entrada abre a gaveta com o painel recolhido e a pasta Visão Geral. | Essencial | Obrigatório |
| RF132 | O painel "Visão rápida" deve mostrar o título, o status, o menu ⋮ com "Imprimir PDF" e as seções Informações (Coleção, Dono, Atualizada em) e Campos da base, com o valor de cada campo. | O painel de "Embargo de conta (Peru)" mostra Peru, o dono, a data e os 4 campos da base. | Importante | Obrigatório |
| RF133 | A página inteira, aberta por "Editar", deve ter o painel, as pastas e o formulário da gaveta, com o endereço próprio da entrada. | O endereço da página, colado em outra aba, abre "Embargo de conta (Peru)". | Essencial | Obrigatório |

## O formulário (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF134 | O formulário deve ter Título, obrigatório, como campo comum do formulário (RN131). | O título da entrada aparece no 1º campo do formulário, e não no cabeçalho. | Essencial | Obrigatório |
| RF135 | O formulário deve ter Conteúdo, no Editor de texto HTML do produto, com o texto de ajuda sobre `{{variavel}}`. | O conteúdo aceita negrito, lista e link, e grava em HTML. | Essencial | Obrigatório |
| RF136 | O formulário deve ter Coleção, com as coleções da base e "Sem coleção", e Dono, com os membros do workspace (RN905). | Coleção trocada de Peru para Chile e salva: a lateral conta 1 a menos no Peru. | Essencial | Obrigatório |
| RF137 | O formulário deve ter cada campo da base, com o controle do tipo: Lista com as opções, Texto, Número e Data. | A entrada de ofícios mostra País e Tipo de ofício em lista, Órgão emissor em texto e Prazo de resposta (dias) em número. | Essencial | Obrigatório |
| RF138 | O formulário deve ter Anexos, com o campo de arquivo do produto: a área "Clique ou arraste um arquivo...", a lista com ícone, nome, tamanho e data, e os botões ver, baixar e remover (RN132). | 2 PDFs arrastados aparecem na lista; "Ver arquivo" abre a prévia no modal. | Essencial | Obrigatório |
| RF139 | O campo Anexos deve aceitar só os arquivos da RN132. | Na janela de escolha, só PDF, DOCX, TXT e MD aparecem para escolher. | Importante | Obrigatório |
| RF140 | Cada arquivo anexado deve passar pela leitura que a base já faz nos documentos. | PDF anexado é lido e cortado em trechos, como os documentos da base hoje. | Essencial | Obrigatório |
| RF141 | A entrada deve guardar o status da leitura de cada anexo: na fila, lendo, pronto ou falhou. | O quadro da coluna Arquivos mostra "Na fila", depois "Lendo" e "Pronto para a IA". | Essencial | Obrigatório |

## O rodapé (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF142 | Na entrada em rascunho, o rodapé deve ter "Sair sem salvar", "Salvar como rascunho" e "Publicar". | Rascunho aberto mostra os 3 botões. | Essencial | Obrigatório |
| RF143 | Na entrada publicada, o rodapé deve ter "Sair sem salvar" e "Salvar", desabilitado até haver mudança. | Publicada aberta: "Salvar" desabilitado; título mudado, "Salvar" habilita. | Essencial | Obrigatório |
| RF144 | Com mudança não salva, o rodapé deve mostrar "Alterações não salvas" à esquerda. | Abrir a entrada sem mexer não mostra o aviso; mudar o título mostra. | Importante | Obrigatório |
| RF145 | "Salvar como rascunho" deve gravar a entrada como rascunho. | Rascunho com o título mudado e "Salvar como rascunho": o toast "Entrada salva." aparece, e o status continua Rascunho. | Essencial | Obrigatório |
| RF146 | "Publicar" deve gravar a entrada como publicada. | "Publicar" num rascunho: o toast "Entrada publicada." aparece, e a coluna Status mostra Publicada. | Essencial | Obrigatório |
| RF147 | Se o título está vazio, gravar deve mostrar "Escreva um título." no campo e não gravar (RN131). | Título apagado e "Publicar": o aviso aparece, e nada é gravado. | Essencial | Obrigatório |
| RF148 | "Sair sem salvar" deve descartar as mudanças e fechar a entrada. | Título mudado e "Sair sem salvar": a lista mostra o título antigo. | Essencial | Obrigatório |
| RF149 | A entrada nova deve gravar a origem (RN133). | Entrada criada por Rafael na tela guarda a origem "tela" e Rafael Monteiro. | Importante | Obrigatório |

## Permissão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF150 | Enquanto a pessoa só tem Ver na base (RN903), a entrada deve abrir só para leitura, com o aviso "Seu cargo pode ver esta entrada. Editar pede a permissão Editar na base." e sem o rodapé. | Joana abre uma publicada de Respostas a ofícios judiciais: os campos ficam desabilitados, e o rodapé some. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI131 | Leitura dos anexos | Cada anexo deve entrar como documento da base, ligado à entrada, para usar a leitura e o corte em trechos que a base já faz. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P131 | O texto do Conteúdo também passa pela leitura para a IA nesta parte, ou só no épico "A base nos agentes de IA, no BENI e no MCP"? Suposição S131: no épico da IA. | dev do back | Na leitura já aqui, o épico da IA só liga a busca |
| P132 | Anexo com "Falhou": a entrada mostra "Tentar de novo", como o texto do protótipo prevê? | produto | Com o botão, a parte ganha a releitura, que a base já tem como reindexar |
