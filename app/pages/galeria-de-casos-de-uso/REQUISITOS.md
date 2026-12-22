# Requisitos: galeria de casos de uso

**Objetivo:** a tela de Casos de Uso passa a ser uma galeria na página inteira. Quem configura o workspace acha o
caso de uso que serve ao processo, vê o que ele traz antes de usar e usa sem abrir caso por caso. Exportar e Importar
continuam no topo, num grupo compacto ao lado do título. Quem configura também cria um caso de uso com a estrutura do workspace e escolhe se ele
fica só no workspace ou na galeria do ENSPACE. Quem configura vê, num diagrama, as categorias, os campos e as relações do workspace e do caso de uso.

**Onde vale:** Configurações › Interface › Casos de Uso (`/workspaces/{ws}/settings/interface/usecases`), a página
inteira: o cabeçalho com o logo EN, o cartão "Migração de Workspace", o aviso "Atenção" e o bloco "General" com os
cartões e o "Saiba Mais".

**Referência visual:** protótipo navegável em https://pernalombr4.github.io/prototipos/galeria-de-casos-de-uso,
na versão que abre por padrão. O botão "Alternativa: topo como hoje", na barra inferior, mostra a versão anterior,
que não vale. Código, textos nos 3 idiomas, prints e decisões em
https://github.com/pernalombr4/prototipos/tree/main/app/pages/galeria-de-casos-de-uso. A barra inferior do protótipo
(cenário, tema, idioma, "Por trás") é ferramenta de revisão e não entra no produto.

**Convenção:** "deve" é obrigatório. Cada requisito tem um critério de aceite que se confere na tela. Os textos
entre aspas são os da interface em português; os de inglês e espanhol aparecem no protótipo, no seletor de idioma da barra inferior.
{chaves} são valores variáveis.

**Fora do escopo:** o menu lateral e a barra do topo. A lógica de Exportar e Importar não muda: o mesmo arquivo, a
mesma rota e a importação pela tabela de Backup/Migração (RS004); muda só onde os botões e os textos aparecem. O que
acontece depois de escolher o arquivo é o protótipo `migracao-de-workspace`.

## Resumo

| Grupo | O que muda em relação ao develop de 20/10/2026 | Requisitos |
|---|---|---|
| Cabeçalho e Migração de Workspace | O logo EN, o cartão grande "Migração de Workspace" e o aviso "Atenção" no meio da página saem. O título fica à esquerda, e Exportar e Importar ficam num grupo compacto à direita; o aviso "Atenção" passa para o Importar | RF071 a RF078 |
| Galeria | O bloco "General" vira uma vitrine na página inteira, sem moldura, com lateral de filtros, busca, Áreas, destaques e cartões com miniatura, descrição e localidade, agrupados por área | RF001 a RF021, RF069, RF070 e RF079 |
| Estados da galeria | Hoje não há carregando nem erro na galeria | RF022 e RF023 |
| Detalhe do caso | A janela do "Saiba Mais" (imagem e descrição) vira o detalhe na própria página, com galeria de imagens, o que vem junto e quem fez | RF024 a RF032 |
| Usar caso de uso | "Migrar Caso de Uso" vira "Usar caso de uso"; a confirmação passa a mostrar o que entra e os 2 avisos que o produto já dá | RF033 a RF040 |
| Deste workspace | Hoje não existe. A vista com os casos criados no workspace, entre "Destaques" e "Todos do ENSPACE", com a porta para criar | RF041 a RF044 |
| Diagrama da estrutura | Hoje o diagrama existe só em Configurações › Estrutura › Categorias, aba "Modelo", com o nome interno das categorias, o tipo técnico dos campos e todas as categorias abertas com todos os campos. Passa a abrir também pelo "Ver estrutura" do topo e pelo "Diagrama" do detalhe do caso, com nome de tela, tipo legível, campos no clique, busca, bloco das categorias sem relação e o resumo do que pertence a cada categoria e o aviso do que fica fora | RF080 a RF094 |
| Criar caso de uso | Hoje não existe. Cria um caso com as entidades da estrutura do workspace, de cada tipo que a exportação leva (categorias, formulários, fluxos, Spaceflows, menus, modelos e os outros), e pergunta onde ele fica: só no workspace ou na galeria do ENSPACE (pública). Se o produto só puder publicar na galeria, vale o plano B de RF060 | RF045 a RF068 |

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Caso de uso | Pacote de estrutura do ENSPACE (categorias com campos, menus com telas, status) que se soma a um workspace | "caso de uso" |
| Área | O grupo de negócio do caso de uso (Jurídico, Comercial). Hoje o produto chama de "categoria" ("General"), o mesmo nome do tipo de item | "Áreas" (proposta, P5) |
| Localidade | O país e o idioma para os quais o caso foi feito: Brasil (pt-br), Estados Unidos (en-us) ou Global | "Localidade" |
| Galeria do ENSPACE | O catálogo de casos de uso que cada empresa que usa o ENSPACE vê: os do ENSPACE e os publicados pelos workspaces | "Galeria do ENSPACE", vista "Todos do ENSPACE" |
| Entidade da estrutura | Cada parte da estrutura do workspace que a exportação de estrutura ("Exportar Workspace") leva. Exemplos: categoria (com campos e status), formulário, pasta, lista, fluxo da categoria, Spaceflow, menu (com telas), modelo de e-mail, modelo de documento, relatório | o nome de cada tipo na tela ("Formulários", "Spaceflows") |
| Visibilidade | Onde um caso criado no workspace fica: só no workspace ou na galeria do ENSPACE | "Visibilidade", "Onde o caso de uso fica" |

## Regras de negócio (RN)

| ID | Regra | Exemplo |
|---|---|---|
| RN001 | Usar um caso de uso soma ao workspace as categorias, os menus e os status do caso; nada que já existe no workspace é alterado nem removido. | Usar "Gestão de contratos" num workspace com "Fornecedores" mantém "Fornecedores" igual. |
| RN002 | Uma categoria do caso de uso com nome igual ao de uma categoria do workspace é criada de novo, em duplicidade. | O workspace tem "Contratos"; depois de usar o caso, há 2 categorias "Contratos". |
| RN003 | Usar um caso de uso pode gerar cobrança adicional quando o workspace passa do limite de produtos do plano. | Workspace no limite do plano usa um caso com 2 categorias e passa do limite. |
| RN004 | O idioma de quem abre define a localidade inicial da galeria: português (pt-BR) é Brasil (pt-br), inglês é Estados Unidos (en-us) e outro idioma é Global. | Quem usa o ENSPACE em espanhol abre a galeria com Global marcado. |
| RN005 | Um caso de uso entra no resultado da localidade quando a lista de localidades do caso contém ao menos 1 das localidades marcadas; sem localidade marcada, cada caso entra. | "Funil de vendas" (pt-br, en-us, global) aparece com Brasil marcado e com Global marcado. |
| RN006 | Um caso de uso criado num workspace leva só as entidades da estrutura escolhidas, de cada tipo que a exportação de estrutura do workspace leva (por exemplo categorias com campos e status, formulários, fluxos da categoria, Spaceflows, menus com telas, modelos de e-mail e de documento); itens, arquivos anexados e dados de pessoas ficam de fora. | O caso criado com "Pedidos de compra" e o Spaceflow "Pedido aprovado vai para o fornecedor" leva a categoria com os 5 campos e os 4 status e o Spaceflow, sem nenhum pedido. |
| RN007 | Um caso de uso salvo só no workspace é visto e usado só por quem acessa aquele workspace. | Outro workspace da mesma empresa não vê o caso em nenhuma vista. |
| RN008 | Um caso de uso publicado na galeria do ENSPACE é visto e usado por cada empresa que usa o ENSPACE. | O caso publicado pelo Grupo Aurora aparece em "Todos do ENSPACE" de outra empresa. |
| RN009 | Um caso de uso só pode ser publicado na galeria do ENSPACE depois que quem cria confirma que o caso fica público. | Sem a confirmação marcada, o caso não é publicado. |
| RN010 | O diagrama da estrutura mostra categorias, campos e as relações entre categorias. Formulários, pastas, status, fluxos da categoria, relatórios e modelos de documento, que têm vínculo com 1 categoria no arquivo de exportação, aparecem só como contagem na caixa da categoria. Menus, telas, Spaceflows e modelos de e-mail não têm esse vínculo e ficam fora do diagrama, com o aviso de RF094; continuam em "O que vem junto" (RF030). | "Pedidos de compra" mostra "2 formulários, 5 pastas, 4 status"; o menu "Compras" não aparece no diagrama. |
| RN011 | Uma categoria tem relação quando ela tem um campo de relacionamento (Relacionamento Simples, `EnRel`, ou Relacionamento Múltiplo, `EnRelMulti`) para outra categoria, ou quando o campo de outra categoria aponta para ela (o destino está em `config.rel.collection`). | "Equipes" não tem campo de relacionamento, mas "Colaboradores" aponta para ela: "Equipes" tem relação. |

## Cabeçalho e Migração de Workspace (RF)

| ID | Requisito | Critério de aceite | Prioridade |
|---|---|---|---|
| RF071 | O topo da tela deve ter, à esquerda, o título "Casos de Uso" e, embaixo, a descrição "Estruturas prontas do ENSPACE e as criadas neste workspace, para começar um processo sem montar tudo do zero.", sem o logo EN. | O topo não mostra o logo; o título e a descrição começam na mesma linha vertical da lateral da galeria. | Essencial |
| RF072 | À direita do título, o grupo "Migração de Workspace" deve ficar centrado na altura do título com a descrição, numa moldura com: o rótulo "Migração de Workspace" em cinza, o ícone "?", uma divisória, o botão "Exportar" sem cor e sem contorno e o botão "Importar" com contorno na cor principal. | A borda direita do grupo fica na mesma linha vertical da borda direita da busca e dos cartões. | Essencial |
| RF073 | O ícone "?" do grupo deve mostrar "Exporte ou importe a estrutura deste workspace." no passar do mouse e no foco do teclado. | Tab até o "?" mostra o texto. | Importante |
| RF074 | "Exportar" deve fazer, num clique, a mesma exportação de "Exportar Workspace" de hoje, com o botão em carregando enquanto o arquivo é preparado, e mostrar no passar do mouse o texto de hoje: "O sistema fará o download de um arquivo com todas as categorias e suas respectivas informações. Esse arquivo pode ser utilizado para a importação em outro workspace." | Clicar em "Exportar" baixa o mesmo arquivo de hoje, sem abrir janela. | Essencial |
| RF075 | "Importar" deve abrir uma camada logo abaixo do botão com o título "Importar Workspace", o texto de hoje ("A importação deve ser realizada utilizando o arquivo gerado na exportação. O sistema importará todas as categorias e seus respectivos componentes."), o aviso "Atenção" de hoje ("O sistema não identifica categorias pré-existentes no workspace. Se o arquivo contiver categorias já cadastradas, elas serão duplicadas.") e os botões "Cancelar" e "Escolher arquivo". | O aviso "Atenção" não aparece no meio da página, só nesta camada. | Essencial |
| RF076 | "Escolher arquivo" deve abrir o seletor de arquivos do sistema; com o arquivo escolhido, a camada fecha, a importação começa como hoje e aparece o aviso "Importação iniciada" com "{arquivo}: os registros estão sendo carregados na tabela de Backup/Migração." | Escolher o arquivo exportado cria a importação na tabela de Backup/Migração, como hoje. | Essencial |
| RF077 | "Cancelar", Esc e o clique fora da camada devem fechar a camada sem importar. | Esc fecha a camada; a tabela de Backup/Migração não ganha linha. | Importante |
| RF078 | Em tela com menos de 640 px de largura, o grupo deve ocupar a largura inteira, abaixo do título, sem o rótulo "Migração de Workspace": ficam o ícone de pasta, o "?", "Exportar" e "Importar". | Em 390 px, o grupo cabe numa linha, com os 2 botões. | Importante |

## Galeria (RF)

| ID | Requisito | Critério de aceite | Prioridade |
|---|---|---|---|
| RF001 | A galeria deve vir logo abaixo do topo (RF071 e RF072), no lugar do cartão "Migração de Workspace", do aviso "Atenção" e do bloco "General". | A tela mostra, de cima para baixo: o topo e a galeria. | Essencial |
| RF069 | O topo e a galeria devem ocupar uma coluna só, centralizada, com largura máxima de <proposta: 1.280 px>: o título, a lateral da galeria e o detalhe do caso começam na mesma linha vertical à esquerda, e o grupo "Migração de Workspace", a busca, o total de casos e os cartões terminam na mesma linha vertical à direita. | Numa tela de 2.133 px, o título e "Destaques" começam no mesmo x, e o grupo e o último cartão da linha terminam no mesmo x. | Importante |
| RF070 | A galeria não deve ter moldura nem cabeçalho próprio: o título da página faz esse papel, e uma linha separa o topo da galeria. | A galeria não mostra o título "Galeria de casos de uso" nem a borda arredondada em volta. | Importante |
| RF002 | A lateral da galeria deve ter 2 vistas, "Destaques" e "Todos do ENSPACE", cada uma com o número de casos ao lado, e a vista ativa em destaque. | Exemplo: 18 casos, 6 destaques: "Destaques 6" e "Todos do ENSPACE 18". | Importante |
| RF003 | A lateral deve ter o filtro "Localidade", com caixas de marcar para Brasil (pt-br), Estados Unidos (en-us) e Global, e mais de 1 marcada ao mesmo tempo (RN005). | Marcar Brasil e Global mostra os casos de uma ou de outra. | Essencial |
| RF004 | Quando a galeria abre, o filtro "Localidade" deve vir marcado conforme a RN004. | Exemplo: idioma inglês; a galeria abre com Estados Unidos (en-us) marcado. | Essencial |
| RF005 | A lateral deve ter o filtro "Complexidade", com caixas de marcar para Iniciante, Intermediário e Avançado, e mais de 1 marcada ao mesmo tempo. | Marcar Avançado deixa só os casos avançados. | Importante |
| RF006 | Enquanto a página rola, a lateral da galeria deve continuar visível no topo do bloco da galeria. | Rolar até a área Operações mantém os filtros na tela. | Desejável |
| RF007 | A barra da galeria deve ter a busca "Buscar casos de uso", que procura o termo no nome, na descrição e na área do caso, sem diferença de acento e de maiúscula. | Exemplo: "contratos" acha "Gestão de contratos"; "juridico" acha os casos da área Jurídico. | Essencial |
| RF008 | O botão "Áreas" deve abrir uma lista de seleção múltipla com a busca "Buscar área" e a marca de seleção na linha de cada área marcada. | Exemplo: marcar Jurídico e Pessoas mostra os casos das 2 áreas. | Importante |
| RF009 | O pé da lista de Áreas deve ter os links "Selecionar tudo" e "Limpar" e a contagem "{n} de {total}". | Exemplo: 2 marcadas de 8 mostra "2 de 8". | Importante |
| RF010 | Com as 8 áreas marcadas, "Selecionar tudo" deve ficar desligado. | Com 8 de 8, "Selecionar tudo" está desligado. | Desejável |
| RF011 | Sem área marcada, "Limpar" deve ficar desligado. | Com 0 de 8, "Limpar" está desligado. | Desejável |
| RF012 | A lista de Áreas deve continuar aberta depois de "Selecionar tudo", de "Limpar" e de marcar uma área. | Marcar 3 áreas seguidas sem reabrir a lista. | Importante |
| RF013 | Com área marcada, o botão "Áreas" deve mostrar o número de áreas marcadas. | Exemplo: 2 marcadas; o botão mostra "Áreas 2". | Desejável |
| RF014 | A barra da galeria deve mostrar o total de casos que passam pelos filtros, em "{n} casos de uso" ("1 caso de uso" no singular), e anunciar a mudança ao leitor de tela. | Exemplo: busca "contrato" mostra "1 caso de uso". | Importante |
| RF015 | Na vista "Destaques", sem busca, sem complexidade e sem área marcadas, a galeria deve abrir com a seção "Em destaque", com os casos marcados como destaque e uma estrela em cada cartão. | Com qualquer filtro além da localidade, "Em destaque" some. | Importante |
| RF016 | A galeria deve agrupar os cartões por área, com o nome da área, o número de casos dela, os 3 primeiros cartões e o botão "Ver mais {n}" quando a área tem mais de 3; aberto, o botão vira "Ver menos". | Exemplo: Jurídico com 4 casos mostra 3 cartões e "Ver mais 1". | Importante |
| RF017 | Cada cartão deve mostrar a miniatura do caso (a 1ª imagem do caso), o ícone, o nome e a complexidade em selo (Iniciante verde, Intermediário amarelo, Avançado vermelho). | Exemplo: "Contencioso" mostra o selo vermelho "Avançado". | Essencial |
| RF079 | Abaixo do nome, cada cartão deve mostrar a descrição do caso em até 2 linhas, cortada com reticências, e as localidades do caso separadas por vírgula, com o ícone de globo; os cartões da mesma linha têm a mesma altura. | Exemplo: "Gestão de contratos" mostra 2 linhas da descrição e "Brasil (pt-br), Global". | Importante |
| RF018 | Se o nome não cabe no cartão, o cartão deve cortar o nome com reticências e mostrar o nome inteiro ao passar o mouse. | "Procurações, poderes e representação societária" aparece cortado no cartão e inteiro no título do detalhe. | Importante |
| RF019 | O cartão inteiro deve abrir o detalhe do caso (RF024), pelo clique e pelo Enter, com o nome "Ver o caso de uso {nome}" para o leitor de tela, sem o botão "Saiba Mais". | Tab até o cartão e Enter abre o detalhe. | Essencial |
| RF020 | Se a busca e os filtros deixam 0 casos, a galeria deve mostrar "Nenhum caso de uso encontrado", "Tente outra palavra ou remova um filtro." e o botão "Limpar filtros", que limpa a busca, a localidade, a complexidade e as áreas. | Exemplo: busca "xyz" mostra a mensagem; "Limpar filtros" volta os 18 casos. | Essencial |
| RF021 | Em tela com menos de 768 px de largura, a lateral da galeria deve dar lugar ao botão "Filtros" na barra da galeria, que abre as vistas, a Localidade e a Complexidade. | Em 390 px, "Filtros" abre os 3 grupos. | Importante |

## Estados da galeria (RF)

| ID | Requisito | Critério de aceite | Prioridade |
|---|---|---|---|
| RF022 | Enquanto a lista de casos carrega, a galeria deve mostrar o esqueleto da lateral e de 6 cartões no lugar dos cartões. | A rede lenta mostra o esqueleto, sem tela em branco. | Importante |
| RF023 | Se a lista de casos não carrega, a galeria deve mostrar "Não foi possível carregar os casos de uso", "Verifique a sua conexão e tente novamente." e o botão "Tentar novamente", que carrega a lista de novo. | Com a rota de casos fora do ar, a mensagem aparece; "Tentar novamente" refaz a chamada (RI001). | Essencial |

## Detalhe do caso (RF)

| ID | Requisito | Critério de aceite | Prioridade |
|---|---|---|---|
| RF024 | O detalhe do caso deve abrir no lugar da lista, dentro do bloco da galeria, com a página rolada até o topo do bloco e o botão "Galeria de casos de uso", que volta para a lista. | Voltar mostra a lista com os mesmos filtros de antes. | Essencial |
| RF025 | O cabeçalho do detalhe deve mostrar o ícone, o nome inteiro, "Complexidade:" com o selo, a área e o botão "Usar caso de uso". | Exemplo: "Gestão de contratos", Intermediário, Jurídico. | Essencial |
| RF026 | O detalhe deve ter a galeria de imagens do caso, com setas "Imagem anterior" e "Próxima imagem", 1 ponto por imagem com o nome "Imagem {i} de {n}" e a volta da última para a primeira. | Exemplo: 4 imagens; a seta depois da 4ª mostra a 1ª. | Importante |
| RF027 | Clicar na imagem deve ampliá-la em tela cheia, com as setas na tela e no teclado, "Imagem {i} de {n}" e o botão "Fechar". | A seta para a direita do teclado passa a imagem ampliada. | Importante |
| RF028 | Com a imagem ampliada, Esc deve fechar a imagem e voltar ao detalhe. | Esc fecha a imagem ampliada. | Importante |
| RF029 | Ao lado da galeria de imagens, o detalhe deve mostrar "Descrição" e o texto da descrição do caso. | A descrição do cartão de hoje aparece aqui. | Essencial |
| RF030 | O detalhe deve ter "O que vem junto", com 1 bloco por tipo de entidade que o caso traz (por exemplo "Categorias e campos", "Menus e telas", "Status", "Formulários", "Spaceflows", "Modelos de documento"), cada um com o resumo em números e aberto item a item pelo clique. | Exemplo: "Spaceflows, 2 Spaceflows"; aberto, mostra os 2 nomes. | Essencial |
| RF031 | Um tipo que o caso não traz não deve ter bloco em "O que vem junto". | Caso sem status não mostra o bloco "Status". | Importante |
| RF032 | A coluna da direita do detalhe deve mostrar "Pelo ENSPACE" com o selo "Verificado", "Criado em" com a data, "Usado" com "{n} vezes" e "Localidade" com as localidades do caso. | Exemplo: "12 de março de 2025", "4.120 vezes", Brasil (pt-br) e Global. | Desejável |

## Usar caso de uso (RF)

| ID | Requisito | Critério de aceite | Prioridade |
|---|---|---|---|
| RF033 | "Usar caso de uso" deve abrir a janela "Usar o caso de uso {nome}?", com a descrição "O que está abaixo é criado neste workspace, somado ao que já existe." (RN001). | O título traz o nome do caso aberto. | Essencial |
| RF034 | A janela deve listar "O que entra no workspace" em 1 grupo por tipo de entidade que o caso traz (por exemplo "Categorias e campos" com "{n} campos" por categoria, "Menus e telas" com "{n} telas" por menu, "Status", "Formulários", "Spaceflows"); grupo vazio sai. | Exemplo: "Contratos" aparece 2 vezes, 1 em "Categorias e campos" e 1 em "Menus e telas", e se distingue pelo grupo. | Essencial |
| RF035 | A janela deve mostrar o aviso "Atenção" com 2 linhas: "Se uma categoria com o mesmo nome já existir, o sistema cria outra, em duplicidade." (RN002) e "Se o workspace ultrapassar o limite de produtos do plano, pode haver cobrança adicional." (RN003). | Os 2 avisos aparecem em todo caso. | Essencial |
| RF036 | "Cancelar" deve fechar a janela sem mudar o workspace. | Cancelar não cria categoria. | Essencial |
| RF037 | Enquanto o envio do caso está em andamento, a janela deve manter o botão "Usar caso de uso" em carregando, "Cancelar" desligado e o fechamento pelo clique fora e pelo Esc bloqueado. | Clicar fora durante o envio não fecha a janela. | Importante |
| RF038 | Quando o envio é aceito, o sistema deve fechar a janela e mostrar o aviso "Caso de uso {nome} enviado", com o texto "Os registros estão sendo carregados na tabela de Backup/Migração." | Depois do aviso, a migração aparece na tabela de Backup/Migração. | Essencial |
| RF039 | Se o envio é recusado, a janela deve continuar aberta e mostrar o erro de hoje do produto (texto da chave `migration_request_error`), com o botão "Usar caso de uso" de volta ao normal. | Com a rota de migração fora do ar, o erro aparece e nada é criado. | Essencial |
| RF040 | Sem a permissão que libera o uso (P4), "Usar caso de uso" deve aparecer desligado, com o motivo visível abaixo do nome do caso: "Para usar um caso de uso, você precisa da permissão Criar Casos de Uso. Solicite a quem administra o workspace." e ligado ao botão para o leitor de tela. | Membro sem a permissão vê o motivo sem passar o mouse; o leitor de tela lê o motivo no botão. | Essencial |

## Deste workspace (RF)

| ID | Requisito | Critério de aceite | Prioridade |
|---|---|---|---|
| RF041 | A lateral da galeria deve ter a vista "Deste workspace", entre "Destaques" e "Todos do ENSPACE", com os casos criados no workspace (salvos e publicados) e o número deles ao lado. | Exemplo: 1 caso salvo e 1 publicado mostram "Deste workspace 2". | Essencial |
| RF042 | Na vista "Deste workspace" com ao menos 1 caso, a galeria deve mostrar, acima dos cartões, a faixa "Transforme este workspace em um caso de uso", o texto "Escolha o que entra: categorias, formulários, fluxos, Spaceflows, menus, telas, modelos e o resto da estrutura. Você decide se o caso fica só aqui ou na galeria do ENSPACE." e o botão "Criar caso de uso". | A faixa aparece só nesta vista. | Essencial |
| RF043 | Na vista "Deste workspace" sem caso, a galeria deve mostrar "Nenhum caso de uso criado neste workspace", "Crie um caso de uso com a estrutura que este workspace já tem: categorias, fluxos, menus, modelos e o resto." e o botão "Criar caso de uso". | Workspace sem caso criado mostra o estado vazio com o botão. | Essencial |
| RF044 | Cada cartão de caso criado no workspace deve mostrar o ícone da visibilidade, globo para "Publicado na galeria" e prédio para "Só neste workspace", com o nome da visibilidade no passar do mouse e para o leitor de tela. | O cartão do caso publicado mostra o globo. | Importante |

## Criar caso de uso (RF)

| ID | Requisito | Critério de aceite | Prioridade |
|---|---|---|---|
| RF045 | "Criar caso de uso" deve abrir a janela "Criar caso de uso", com a descrição "Monte um caso de uso com a estrutura que este workspace tem agora: categorias, campos, formulários, pastas, listas, fluxos, Spaceflows, menus, telas, modelos de e-mail e de documento, relatórios. Só a estrutura entra: nenhum item, arquivo anexado ou dado de pessoa." (RN006). | A janela abre a partir da faixa e do estado vazio. | Essencial |
| RF046 | A janela deve pedir "Nome" (obrigatório), "Área", "Complexidade", "Localidade" (mais de 1 ao mesmo tempo, começando pela RN004), "Descrição" e "Imagens da galeria". | Os 6 campos aparecem, e só "Nome" tem a marca de obrigatório entre eles. | Essencial |
| RF047 | "Imagens da galeria" deve receber 1 ou mais imagens PNG ou JPG, arrastadas ou escolhidas pelo clique. | Exemplo: 3 imagens enviadas; o detalhe passa as 3. | Importante |
| RF062 | A 1ª imagem enviada em "Imagens da galeria" deve ser a miniatura do cartão do caso. | Exemplo: 3 imagens enviadas; o cartão mostra a 1ª. | Importante |
| RF048 | "O que entra" deve listar cada entidade da estrutura do workspace num grupo por tipo (RN006), com o resumo da entidade quando o tipo tem partes (categoria: "{n} campos, {n} status"; menu: "{n} telas") e uma caixa de marcar por entidade, cada uma marcada ao abrir a janela. | Exemplo: o grupo "Spaceflows" lista os 3 Spaceflows do workspace, marcados. | Essencial |
| RF063 | O seletor de "O que entra" deve oferecer cada tipo de entidade que a exportação de estrutura do workspace leva, inclusive os que não estão no protótipo; os 10 tipos do protótipo são exemplo. | Cada tipo que "Exportar Workspace" leva aparece como grupo no seletor de um workspace que tem entidades desse tipo. | Essencial |
| RF064 | Cada grupo de "O que entra" deve ter a caixa do grupo, que marca cada entidade do grupo quando ao menos 1 está desmarcada e desmarca cada uma quando o grupo está inteiro marcado, e que fica parcial quando só parte está marcada; para o leitor de tela, o nome é "Marcar tudo em {grupo}". | Exemplo: desmarcar 1 de 3 formulários deixa a caixa de "Formulários" parcial. | Essencial |
| RF065 | Cada grupo deve mostrar "{marcadas}/{total}" ao lado do nome. | Exemplo: tirar 1 das 2 pastas mostra "Pastas 1/2". | Importante |
| RF068 | O topo do seletor deve mostrar "{n} de {total} selecionados", anunciado ao leitor de tela a cada mudança. | Exemplo: tirar as 2 pastas leva o topo de "25 de 25" para "23 de 25 selecionados". | Importante |
| RF066 | O seletor deve ter a busca "Buscar no workspace", que procura o termo no nome de cada entidade de cada tipo, sem diferença de acento e de maiúscula, e mostra abertos só os grupos com resultado. | Exemplo: "aviso" mostra só "Spaceflows 1/1" com "Aviso de reajuste 60 dias antes". | Importante |
| RF067 | Se a busca do seletor não acha nada, o seletor deve mostrar "Nada deste workspace tem esse nome." | Exemplo: "xyz" mostra a mensagem. | Desejável |
| RF049 | Se a pessoa salva sem nome, a janela deve mostrar no campo "Informe o nome do caso de uso." e não salvar. | Nome vazio e "Salvar no workspace" mostram o erro; nada é criado. | Essencial |
| RF050 | Se a pessoa salva com 0 entidades marcadas, a janela deve mostrar "Escolha ao menos 1 parte da estrutura." e não salvar. | Desmarcar cada grupo mostra o erro em "O que entra". | Essencial |
| RF051 | "Onde o caso de uso fica" deve ser uma lista de seleção com 2 opções, cada uma com a descrição: "Só neste workspace" ("Aparece em Deste workspace.") e "Galeria do ENSPACE" ("Aparece para todas as empresas que usam o ENSPACE."), com "Só neste workspace" escolhida ao abrir. | A janela abre com "Só neste workspace". | Essencial |
| RF052 | O rótulo "Onde o caso de uso fica" deve ter o ícone "?", que mostra a diferença entre as 2 opções no passar do mouse e no foco do teclado. | Tab até o "?" mostra a explicação. | Desejável |
| RF053 | Com "Galeria do ENSPACE" escolhida, a janela deve mostrar o aviso "Este caso de uso fica público" com o texto "Todas as empresas que usam o ENSPACE passam a ver e usar tudo o que você escolheu: nomes de categorias, campos, status, formulários, fluxos, Spaceflows, menus e telas, e o texto dos modelos de e-mail e de documento. Confira se nenhum nome ou texto identifica um cliente, uma pessoa ou um projeto interno." (RN008). | Trocar para a galeria mostra o aviso; voltar para o workspace tira o aviso. | Essencial |
| RF054 | Com "Galeria do ENSPACE" escolhida, a janela deve mostrar a caixa "Entendo que este caso de uso fica visível para todas as empresas que usam o ENSPACE.", desmarcada. | A caixa aparece junto do aviso, desmarcada. | Essencial |
| RF055 | Se a pessoa publica sem marcar a caixa de RF054, a janela deve mostrar "Marque a confirmação para publicar." e não publicar (RN009). | "Publicar na galeria" com a caixa vazia mostra o erro; nada é publicado. | Essencial |
| RF056 | Quando a pessoa troca a opção de "Onde o caso de uso fica", a janela deve desmarcar a caixa de RF054. | Galeria, marcar, workspace, galeria: a caixa volta desmarcada. | Importante |
| RF057 | O botão principal da janela deve dizer "Salvar no workspace" com "Só neste workspace" e "Publicar na galeria" com "Galeria do ENSPACE". | Trocar a opção troca o texto e o ícone do botão. | Importante |
| RF058 | Quando o caso é salvo ou publicado, o sistema deve fechar a janela, abrir a galeria na vista "Deste workspace" com o cartão novo e mostrar o aviso "Caso de uso {nome} salvo" e "Ele está em Deste workspace.", ou "Caso de uso {nome} publicado" e "Ele está na galeria do ENSPACE e em Deste workspace." | Exemplo: publicar "Compras e imóveis da Aurora" mostra o cartão em "Deste workspace" e em "Todos do ENSPACE". | Essencial |
| RF059 | No detalhe de um caso criado no workspace, a coluna da direita deve mostrar "Por {workspace}" e "Caso de uso criado neste workspace.", sem o selo "Verificado", e "Visibilidade" com "Só neste workspace" ou "Publicado na galeria". | O detalhe do caso publicado mostra "Por Grupo Aurora" e "Publicado na galeria". | Importante |
| RF060 | Se o produto só puder publicar o caso na galeria do ENSPACE, sem a opção "Só neste workspace", a janela deve mostrar em cada criação o aviso de RF053 e a caixa de RF054, com o botão "Publicar na galeria" sujeito a RF055. | Sem a lista "Onde o caso de uso fica", a janela abre com o aviso e a caixa, e não publica sem a caixa marcada. | Essencial |
| RF061 | Sem a permissão "Criar Casos de Uso" (P4), cada botão "Criar caso de uso" deve aparecer desligado, com "Para criar um caso de uso, você precisa da permissão Criar Casos de Uso." escrito ao lado. | Cenário "Sem permissão": a faixa e o estado vazio mostram o botão desligado e o motivo. | Essencial |

## Diagrama da estrutura (RF)

| ID | Requisito | Critério de aceite | Prioridade |
|---|---|---|---|
| RF080 | No detalhe do caso, à direita do título "O que vem junto", deve haver o alternador "Lista" e "Diagrama", com "Lista" escolhida sempre que o detalhe abre. "Diagrama" troca os blocos de RF030 pelo aviso de RF094, pelo texto "Clique numa categoria para ver os campos." e pelo diagrama das categorias do caso (RN010). | Exemplo: "Gestão de contratos" em "Diagrama" mostra "Contratos" e "Aditivos" ligados pela linha "Contrato de origem". | Essencial |
| RF081 | O grupo "Migração de Workspace" (RF072) deve ter o botão "Ver estrutura", sem cor e sem contorno, entre a divisória e "Exportar"; em tela com menos de 640 px, só o ícone, com o nome para o leitor de tela. O botão deve mostrar, no passar do mouse e no foco do teclado, "Mostra o diagrama das categorias deste workspace, com os campos e as relações entre elas." e, no clique, abrir em tela cheia a janela "Estrutura deste workspace", com a descrição "Categorias, campos e relações. Clique numa categoria para ver os campos." e o diagrama de todas as categorias do workspace. | Esc e o "X" fecham a janela e voltam à tela de Casos de Uso. | Essencial |
| RF082 | Cada categoria deve ser uma caixa com o ícone e o nome de tela da categoria e, embaixo, "{n} campos" seguido do que pertence a ela, só o que existe, nesta ordem: formulários, pastas, status, fluxos, relatórios, modelos de documento (RN010). | Exemplo: "7 campos · 2 formulários, 5 pastas, 4 status, 1 fluxo, 1 relatório, 1 modelo de documento". Nenhuma caixa mostra o nome interno ("tarefa_de_desenvolvimento"). | Essencial |
| RF083 | O diagrama deve abrir com as caixas fechadas: as categorias e as linhas de relação, sem os campos. | O diagrama do workspace abre sem nenhuma lista de campos aberta. | Essencial |
| RF084 | O clique na caixa (ou Enter com o foco nela) deve abrir dentro dela a lista dos campos, cada um com o nome de tela e o tipo com o nome do construtor de campos ("Texto Curto", "Texto Longo", "Número", "Valor Monetário", "Data (Calendário)", "Lista de Seleção Única", "Alternativa Binária", "Arquivo"). O campo de relacionamento mostra o ícone de link e o nome da categoria de destino, e a linha de relação sai da altura dele. O 2º clique fecha. | Exemplo: "Pedidos de compra" aberta mostra "Fornecedor" com "Fornecedores" e "Aprovador" com "Lista de Seleção Única"; nenhum tipo aparece com o nome técnico ("EnlDropdown"). | Essencial |
| RF085 | Cada campo de relacionamento deve ser uma linha entre as 2 caixas, com o nome do campo no meio da linha: Relacionamento Simples com o pé de galinha do lado da categoria que tem o campo e um traço do lado do destino (muitos para 1); Relacionamento Múltiplo com o pé de galinha dos 2 lados (muitos para muitos). A barra do diagrama tem a legenda das 2 linhas. | Exemplo: "Equipe envolvida", de "Projetos" para "Colaboradores", tem o pé de galinha dos 2 lados. | Importante |
| RF086 | O nome do campo na linha deve aparecer com o zoom em 70% ou mais, e sempre na linha em destaque (RF087). | Com o diagrama do workspace ajustado à tela, as linhas não mostram nome; aproximar até 70% mostra. | Desejável |
| RF087 | As linhas de uma categoria aberta, de uma categoria achada pela busca ou da categoria sob o mouse devem ficar na cor principal; com o mouse sobre uma caixa, as caixas que não se ligam a ela ficam esmaecidas. | Passar o mouse em "Imóveis" deixa em destaque as linhas para "Contratos de locação", "Vistorias" e "Manutenções". | Desejável |
| RF088 | Com mais de <proposta: 6> categorias, a barra do diagrama deve ter a busca "Buscar categoria", que procura o termo no nome da categoria, sem diferença de acento e de maiúscula, e mostra só as categorias achadas e as que se ligam a elas, nos 2 sentidos, com as achadas contornadas na cor principal e o zoom ajustado para caber. Sem busca, a barra mostra "{n} categorias · {n} com relação · {n} sem relação"; com busca, "{n} encontradas e {n} ligadas a elas" (no singular, "1 encontrada e 1 ligada a ela"). | Exemplo: no workspace do protótipo, "Fornecedores" mostra 7 caixas e "1 encontrada e 6 ligadas a ela". | Essencial |
| RF089 | Se a busca não acha nenhuma categoria, o diagrama deve mostrar "Nenhuma categoria com esse nome." e o botão "Limpar a busca". | Exemplo: "xyz" mostra a mensagem; "Limpar a busca" volta o diagrama inteiro. | Importante |
| RF090 | Com mais de <proposta: 6> categorias e sem busca, as categorias sem relação (RN011) devem ficar num bloco só, de borda tracejada, com o título "{n} categorias sem relação", o "?" com "Nenhum campo de relacionamento liga estas categorias a outra." e 1 linha por categoria, em ordem alfabética, com o nome e "{n} campos"; o clique na linha abre os campos com o tipo, como em RF084. Até <proposta: 6> categorias, a categoria sem relação é uma caixa como as outras. | No workspace do protótipo: 45 categorias, 29 caixas e 1 bloco "16 categorias sem relação". | Essencial |
| RF091 | O diagrama deve abrir ajustado à área, com todas as caixas visíveis, e desenhar da esquerda para a direita: a categoria de destino de uma relação à esquerda da que aponta para ela. Num diagrama de até <proposta: 6> categorias, abrir ou fechar uma caixa reajusta o zoom. | O diagrama do workspace abre sem caixa cortada na borda. | Importante |
| RF092 | O canto inferior direito do diagrama deve ter os botões "Afastar", "Aproximar", "Ajustar à tela" e "Baixar o diagrama" (o arquivo SVG, como o diagrama de hoje) e, no detalhe do caso, "Tela cheia", que abre o diagrama do caso na janela "Estrutura do caso de uso {nome}", com a descrição "Categorias e campos que o caso cria, e as relações entre elas.". Arrastar o fundo move o diagrama; Ctrl e a roda do mouse mudam o zoom e, em tela cheia, a roda sozinha muda o zoom, com a dica "Arraste o fundo para mover. Ctrl e a roda do mouse mudam o zoom." no canto. | Rolar a página do detalhe com a roda, com o mouse sobre o diagrama, rola a página e não muda o zoom. | Importante |
| RF093 | O diagrama deve mostrar, enquanto a estrutura carrega, o esqueleto de 3 caixas; se a estrutura não carrega, "Não foi possível montar o diagrama.", "Verifique a sua conexão e tente novamente." e o botão "Tentar novamente"; e, sem categorias, "Este workspace ainda não tem categorias.". | Com a rota de categorias fora do ar, a janela "Estrutura deste workspace" mostra o erro e "Tentar novamente" refaz a chamada. | Importante |
| RF094 | No detalhe do caso, acima do diagrama, e na janela "Estrutura deste workspace", abaixo do título, deve haver o aviso amarelo com o ícone de alerta, o título "Menus, telas, Spaceflows e modelos de e-mail não aparecem no diagrama" e o texto "O diagrama mostra as categorias, os campos e as relações entre categorias. Em cada categoria, mostra o número de formulários, pastas, status, fluxos, relatórios e modelos de documento." (RN010). | "Gestão de contratos" em "Diagrama" mostra o aviso acima de "Contratos" e "Aditivos"; "Ver estrutura" mostra o aviso acima da busca. | Essencial |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver |
|---|---|---|
| RI001 | Listar casos de uso (rota `use-cases`, a que a tela lê hoje) | Deve devolver, por caso: nome, ícone, área, complexidade, localidades, descrição, se é destaque, data de criação, número de usos, o que vem junto (as entidades de cada tipo da estrutura, como categorias com campos, menus com telas, status, formulários e Spaceflows), a lista ordenada de imagens e, no caso criado num workspace, o workspace que criou e a visibilidade. Os campos que a rota não tem hoje estão em P2. |
| RI002 | Usar caso de uso (a mesma ação de "Migrar Caso de Uso" de hoje) | Deve receber o caso e criar a solicitação de migração na tabela de Backup/Migração, como hoje. Rota e corpo <a definir> (S1). |
| RI004 | Ler a estrutura para o diagrama (as rotas que a aba "Modelo" de Categorias lê hoje, `c-models`, e o arquivo de exportação) | Deve devolver, por categoria: o nome de tela, o ícone e as contagens de formulários, pastas, status, fluxos da categoria, relatórios e modelos de documento; por campo: o nome de tela, o tipo e, no campo de relacionamento, a categoria de destino (`config.rel.collection`). No caso de uso, a mesma estrutura, das categorias que o caso cria. |
| RI003 | Criar caso de uso | Deve receber nome, área, complexidade, localidades, descrição, imagens, as entidades escolhidas de cada tipo da estrutura do workspace (RN006) e a visibilidade (só no workspace ou galeria do ENSPACE), e devolver o caso criado. Rota <a definir>. |

## Não funcionais, restrições e transição (RNF, RS, RT)

| ID | Requisito | Como medir ou conferir | Prioridade |
|---|---|---|---|
| RNF001 | Os textos da galeria, do detalhe e da janela devem atender à WCAG 2.2 AA, critério 1.4.3 (contraste mínimo de 4,5:1), nos temas claro e escuro. | Conferência de contraste no selo de complexidade, no total de resultados e no motivo sem permissão, nos 2 temas. | Importante |
| RNF002 | Cada controle sem texto visível (setas, pontos da galeria de imagens, fechar) deve ter nome para o leitor de tela. | O leitor de tela lê "Imagem 2 de 4" no 2º ponto. | Importante |
| RS001 | Cada texto da galeria deve existir em português, inglês e espanhol. Imposta por: spec dos protótipos, regra 35. | Trocar o idioma troca todos os textos da galeria. | Essencial |
| RS002 | O menu de Áreas deve ser o `USelectMenu` do Nuxt UI em modo múltiplo, com "Selecionar tudo" e "Limpar" no slot `content-bottom`. Imposta por: produtos, em 20/10/2026. | A lista de Áreas é o componente do Nuxt UI, sem botão solto entre a busca e as opções. | Importante |
| RS003 | O detalhe e os cartões devem usar as imagens cadastradas com cada caso, e não as miniaturas desenhadas do protótipo. Imposta por: protótipo `tela-de-workspaces`, requisito RF710 (antes R107a). | Nenhum cartão mostra o desenho do protótipo. | Essencial |
| RS004 | Exportar e Importar devem manter a lógica de hoje: o mesmo arquivo, a mesma rota e a importação pela tabela de Backup/Migração. Muda só onde os botões e os textos aparecem. Imposta por: produtos, em 21/10/2026. | Um arquivo exportado antes da mudança é importado depois dela, e o contrário. | Essencial |
| RS005 | O diagrama deve ser o que o produto já usa na aba "Modelo" de Configurações › Estrutura › Categorias: o `erDiagram` do Mermaid, desenhado pelo componente de diagrama de hoje, com o texto do Mermaid montado como pedem RF082 a RF091. O protótipo desenha a mesma notação com HTML e SVG porque a spec dos protótipos não deixa instalar o Mermaid. Imposta por: produtos, em 22/12/2026. | O diagrama do detalhe, o de "Ver estrutura" e o da aba "Modelo" usam o mesmo componente. | Essencial |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | Quantos casos de uso o catálogo tem hoje, e quantos deve ter? O desenho cabe para dezenas. | produto | Com centenas, a busca vira a navegação principal e a lista ganha paginação ou rolagem virtual. |
| P2 | A rota `use-cases` guarda área, complexidade, destaque, número de usos, o que vem junto e a lista de imagens? Na tela de hoje só aparecem nome, descrição, 1 imagem, o grupo e a localidade. | back-end | Sem esses campos, RF005, RF015, RF016, RF026, RF030 e RF032 dependem de mudança no cadastro do caso. |
| P3 | Quem cadastra e publica os casos do ENSPACE e as imagens de cada um? | produto | Um fluxo de publicação dos casos; RS003 depende dele. |
| P4 | Qual permissão libera o uso: "Criar Casos de Uso" (`usecases::create`) ou outra? O texto de RF040 supõe "Criar Casos de Uso". | produto e back-end | Muda o texto do motivo em RF040. |
| P5 | O grupo hoje chamado "categoria" ("General") pode passar a se chamar "área"? Categoria, no ENSPACE, é o tipo de item que o caso cria. | Mikaela | Os textos "Áreas", "Buscar área" e o glossário. |
| P6 | "Migrar Caso de Uso" pode virar "Usar caso de uso"? | Mikaela | Os textos de RF025, RF033, RF037 e RF038. |
| P7 | O que a pessoa vê quando a migração aceita falha depois, já na tabela de Backup/Migração? O protótipo cobre só a recusa do envio (RF039). | produto | Um RF de aviso de falha da migração. |
| P8 | O número de usos conta cada migração feita ou cada workspace que usou o caso? | produto | O texto e o cálculo de "{n} vezes" em RF032. |
| S1 | Usar um caso de uso cria uma solicitação de migração, como a importação: a tela de hoje tem os textos "Os registros estão sendo carregados na tabela de Backup/Migração" e "Erro ao criar solicitações de migração", e a importação chama `POST /migration-requests`. | o dev confere no código da tela de hoje | RI002 ganha a rota e o corpo. |
| P9 | Um caso publicado na galeria passa pela revisão do ENSPACE antes de aparecer para as outras empresas? O protótipo publica na hora. | produto | Um estado "Em análise" no cartão e na Visibilidade, e o aviso de RF058 muda. |
| P10 | O nome do workspace que criou ("Por Grupo Aurora") aparece para as outras empresas? Ele identifica o cliente. | produto e jurídico | RF059 mostra o nome só no próprio workspace, e as outras empresas veem outro texto. |
| P11 | Quem criou pode editar, tirar da galeria ou excluir o caso? E o que acontece com quem já usou um caso que saiu da galeria? | produto | Um grupo de RF para editar, despublicar e excluir. |
| P12 | O que a janela faz se o salvar ou o publicar falha? O protótipo não trata o caso. | produto e back-end | Um RF de erro em "Criar caso de uso". |
| P13 | O caso criado guarda a estrutura do momento ou acompanha as mudanças do workspace depois? O protótipo guarda o momento. | produto | RN006 ganha a regra de atualização. |
| P14 | Quando a pessoa desmarca uma entidade que outra usa (a categoria de um fluxo, de um formulário ou de uma tela), o seletor marca junto, avisa ou impede? O protótipo deixa desmarcar sem aviso. | produto e back-end | Um RF de dependência no seletor de "O que entra". |
| P15 | A exportação de estrutura de hoje leva os Spaceflows? As chaves vistas no arquivo de exportação não têm Spaceflow. | back-end | RF063 inclui ou não o grupo "Spaceflows". |
| P16 | Os modelos de e-mail e de documento entram com o texto inteiro, que pode ter nome de cliente? | produto e jurídico | O aviso de RF053 ganha a conferência do texto, ou os modelos entram sem o corpo. |
| P17 | Quem não tem permissão de exportar ou de importar vê o grupo "Migração de Workspace"? O protótipo mostra o grupo sempre. | produto e back-end | Um RF para o grupo sem permissão: botões desligados com o motivo, ou o grupo some. |
| P18 | No `erDiagram` do Mermaid, a caixa só tem o título e as linhas de atributo. Onde vai o resumo de RF082: numa 2ª linha do título, numa linha de atributo sem tipo ou fora da caixa? E o clique na caixa (RF084): a documentação do Mermaid descreve o `click` para fluxograma e diagrama de classes; no `erDiagram`, o dev liga o clique no SVG desenhado ou monta o texto de novo a cada clique? | front | Se o Mermaid não der, o resumo e o clique saem da caixa para um painel ao lado do diagrama, e RF082 e RF084 mudam. |
| P19 | Um campo de relacionamento do caso que aponta para uma categoria que o caso não cria: o diagrama mostra o destino como caixa apagada, só o nome no campo ou nada? O protótipo não tem esse caso. | produto | Um RF para o destino fora do caso. |
| P20 | O limite de <proposta: 6> categorias para a busca e para o bloco das sem relação (RF088 e RF090) serve? Com 148 categorias, o bloco das 92 sem relação fica alto. | Mikaela | O número em RF088 e RF090; com centenas, o bloco ganha busca própria ou fica recolhido. |
