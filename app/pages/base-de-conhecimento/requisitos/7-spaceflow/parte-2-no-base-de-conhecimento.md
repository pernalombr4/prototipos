# 2. O nó Base de conhecimento

**Objetivo:** quem monta um fluxo busca, lê, cria, atualiza ou arquiva entradas de uma base num passo do fluxo, e usa
o resultado no passo seguinte.

**Onde vale:** "Adicionar Nó" no editor do Spaceflow; o modal do nó Base de conhecimento.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Base de ofícios" › "Onde é usada" ›
"Abrir no Spaceflow" em Responder ofício recebido › nó Base de conhecimento.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN101 | A tabela a seguir define os campos de cada operação do nó. Política: Única. | Linha 2: Buscar por significado pede Pergunta. | Obrigatório |

| Linha | Operação | Campos |
|---|---|---|
| 1 | Buscar por campos | Filtros (campo da base e valor), Quantas entradas no máximo, Só publicadas e dentro da validade |
| 2 | Buscar por significado | Pergunta, Quantas entradas no máximo, Só publicadas e dentro da validade |
| 3 | Ler entrada inteira | Entrada, Incluir o texto dos anexos |
| 4 | Criar entrada | Título, Conteúdo, Coleção, campos da base, Grava como |
| 5 | Atualizar entrada | Entrada, Título, Conteúdo, campos da base |
| 6 | Arquivar entrada | Entrada |

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN102 | "Quantas entradas no máximo" vai de 1 a 20. | 25 não é aceito. | Obrigatório |
| RN103 | A entrada atualizada pelo nó volta para rascunho e guarda a versão anterior. | O fluxo atualiza uma publicada: ela fica em Rascunho, com a versão nova. | Obrigatório |

## O nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | Enquanto o módulo está ligado, "Adicionar Nó" deve ter o nó "Base de conhecimento", com o subtítulo "Busca, lê, cria, atualiza ou arquiva entradas de uma base." | O nó aparece na lista de nós. | Essencial | Obrigatório |
| RF102 | O modal do nó deve ter Nome do Nó, Base (as bases do workspace) e Operação (as 6 da RN101), cada campo com o "?" e a ajuda do protótipo. | O modal abre com os 3 campos e a ajuda de cada um. | Essencial | Obrigatório |
| RF103 | Cada operação no seletor deve ter o "?" com a ajuda dela. | "Buscar por campos" mostra "Filtra pelos campos da base. Barato e exato...". | Importante | Obrigatório |
| RF104 | Trocar a operação deve mostrar só os campos dela (RN101). | Ler entrada inteira mostra Entrada e "Incluir o texto dos anexos". | Essencial | Obrigatório |
| RF105 | Os campos de texto do nó devem aceitar variáveis digitando `{{`, como os outros nós. | Pergunta com `{{item.assunto}}` usa o assunto do item. | Essencial | Obrigatório |
| RF106 | "Filtros" deve ter "Adicionar filtro", com o campo da base e o valor, e "Remover filtro" em cada linha; os filtros valem juntos. | País = Peru e Tipo de ofício = Embargo devolvem só as entradas com os 2. | Essencial | Obrigatório |
| RF107 | "Só publicadas e dentro da validade", ligado, deve deixar de fora rascunho, arquivada e vencida. | Ligado, a busca não devolve a entrada vencida. | Essencial | Obrigatório |
| RF108 | "Grava como" deve ter Rascunho e Publicada, vindo com Rascunho. | Criar entrada abre com "Grava como: Rascunho". | Importante | Obrigatório |
| RF109 | "Arquivar entrada" deve arquivar a entrada informada. | O nó arquiva a entrada; a tela mostra o status Arquivada. | Importante | Obrigatório |
| RF110 | "Atualizar entrada" deve gravar conforme a RN103. | Depois do nó, a entrada está em Rascunho, com uma versão a mais. | Importante | Obrigatório |
| RF111 | O nó no editor deve mostrar a descrição da operação configurada, como "Busca em <base> pelo sentido da pergunta.", e "Configure o nó para começar." sem configuração. | O nó do fluxo 701 mostra a descrição da busca. | Importante | Obrigatório |

## Dados de Saída (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF112 | Nas buscas, o painel "Dados de Saída" deve mostrar o total encontrado e a lista Entradas, cada uma com id, título, coleção, campos da base, trecho encontrado e relevância. | A árvore mostra Entradas › Campos › País. | Essencial | Obrigatório |
| RF113 | Em Ler entrada inteira, a saída deve trazer a entrada: id, título, conteúdo, campos, versão e, com "Incluir o texto dos anexos", os anexos com nome e texto lido. | Com o texto dos anexos, a árvore mostra Anexos › Texto lido. | Essencial | Obrigatório |
| RF114 | Em Criar, Atualizar e Arquivar, a saída deve trazer a entrada com id, status e versão. | Depois de Criar, a saída traz o status Rascunho. | Importante | Obrigatório |
| RF115 | O painel "Dados de Saída" deve ter o campo "Filtrar por nome ou chave…", como nos outros nós. | "relev" deixa só Relevância na árvore. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | A busca por significado no nó custa crédito de IA por execução? | produto e dev do back | Custando, a ajuda da operação avisa o custo |
| P102 | Entrada informada que não existe, ou que está na lixeira: o nó falha ou devolve vazio? | dev do back | Falhando, a execução mostra o erro no nó |
