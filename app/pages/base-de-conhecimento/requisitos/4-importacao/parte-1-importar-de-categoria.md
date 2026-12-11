# 1. Importar de uma categoria

**Objetivo:** quem edita a base traz os itens de uma categoria do workspace como entradas, dizendo o que cada campo do
item vira na base.

**Onde vale:** o modal "Importar entradas", aberto por "Importar entradas" na engrenagem da tela da base e no estado
vazio da base; "Como começar" na Nova base.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Base de ofícios", engrenagem ›
"Importar entradas".

## O assistente (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF191 | Com Editar na base (RN901), a engrenagem da tela da base e o estado vazio da base devem ter "Importar entradas", que abre o modal "Importar entradas". | Rafael abre o modal pela engrenagem de Respostas a ofícios judiciais. | Essencial | Obrigatório |
| RF192 | O modal deve mostrar os 3 passos De onde, Campos e Revisar, com o passo atual destacado. | O modal abre no passo De onde. | Essencial | Obrigatório |
| RF193 | O rodapé deve ter "Cancelar" no 1º passo, "Voltar" nos seguintes, "Continuar" nos 2 primeiros e "Importar N entradas" no último. | No passo Revisar com 15 itens, o botão diz "Importar 15 entradas". | Essencial | Obrigatório |
| RF194 | "Voltar" deve voltar ao passo anterior com as escolhas feitas. | Mapa mudado, "Continuar" e "Voltar": o mapa continua mudado. | Importante | Obrigatório |

## De onde: categoria (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF195 | O passo De onde deve ter "De uma categoria", com o texto "Cada item vira uma entrada. Os campos do item viram campos da base." | A opção aparece em 1º, escolhida ao abrir. | Essencial | Obrigatório |
| RF196 | Com "De uma categoria", o passo deve ter o campo Categoria, com as categorias do workspace e a quantidade de itens de cada uma. | A lista mostra "Modelos · Peru (15 itens)". | Essencial | Obrigatório |

## Campos: o mapa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF197 | O passo Campos deve listar cada campo da categoria escolhida, com a seta e a escolha do destino na base. | Modelos · Peru mostra 6 linhas, de "Nome do modelo" a "Arquivo do modelo". | Essencial | Obrigatório |
| RF198 | A escolha deve oferecer Título da entrada, Conteúdo da entrada, Anexo, cada campo da base, "Campo novo: <campo>" e "Não importar". | A escolha de "Órgão emissor" oferece o campo Órgão emissor da base e "Campo novo: Órgão emissor". | Essencial | Obrigatório |
| RF199 | O mapa deve vir sugerido: o campo com nome ou pergunta vira o título; o campo com texto ou resposta, o conteúdo; o campo de arquivo, o anexo; o campo com nome parecido com um campo da base, esse campo; o resto, campo novo. | "Nome do modelo" vem como Título da entrada. | Importante | Desejável |
| RF200 | "Campo novo: <campo>" deve criar o campo na base, com o nome e o tipo do campo da origem. | Da categoria Dúvidas internas, "Campo novo: Área" cria o campo Área na base. | Essencial | Obrigatório |
| RF201 | O campo em "Não importar" deve ficar de fora das entradas. | "Prazo (dias)" em Não importar: nenhuma entrada recebe o prazo. | Essencial | Obrigatório |
| RF202 | O passo Campos deve ter "Coleção de destino", com "Uma coleção chamada <categoria>", cada coleção da base e "Sem coleção". | A 1ª opção é "Uma coleção chamada Peru". | Importante | Obrigatório |
| RF203 | Com "Uma coleção chamada <categoria>", a importação deve usar a coleção desse nome, criando-a se a base não tem. | Base sem coleção Peru: a importação cria Peru e põe as entradas nela. | Importante | Obrigatório |

## Revisar e importar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF204 | O passo Revisar deve mostrar quantas entradas novas a base recebe e "Entram como", com Rascunho e Publicada, cada uma com o "?" e a ajuda do protótipo. | "15 entradas novas nesta base." e "Entram como: Rascunho". | Essencial | Obrigatório |
| RF205 | "Entram como" deve vir com Rascunho. | O passo abre com Rascunho escolhido. | Importante | Obrigatório |
| RF206 | "Importar N entradas" deve criar uma entrada por item, com o mapa, a coleção e o status escolhidos (RN902, RN903, RN904). | 15 itens importados como rascunho: a lista ganha 15 rascunhos, e o toast "15 entradas importadas." aparece. | Essencial | Obrigatório |
| RF207 | Enquanto importa, o modal deve ficar aberto, e fechar quando a importação termina. | O modal fecha só depois do toast. | Importante | Obrigatório |

## Na Nova base (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF208 | A Nova base deve ter o campo "Como começar", com "Em branco" e "Importar de uma categoria", cada opção com o "?" e a ajuda do protótipo. | O campo vem com "Em branco". | Importante | Obrigatório |
| RF209 | Com "Importar de uma categoria", "Criar base" deve criar a base e abrir o modal "Importar entradas" na origem categoria. | Base "Modelos de contrato" criada abre o modal com "De uma categoria" escolhido. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P191 | Que tipo de campo da categoria vira que tipo de campo da base? A base tem Lista, Texto, Número e Data; a categoria tem mais tipos. | produto e dev do back | Sem regra, o campo de tipo sem par (CPF, Valor Monetário) vira Texto ou não entra |
| P192 | O item com vários arquivos vira entrada com vários anexos? E o arquivo fora de PDF, DOCX, TXT e MD, ou com mais de 20 MB? | produto | O anexo da entrada aceita só esses tipos, até 20 MB; o item pode ter arquivo fora disso |
| P193 | O dono da entrada importada é o dono da base ou quem importa? Suposição S191: o dono da base, como no protótipo. | produto | Com quem importa, a RN903 muda |
