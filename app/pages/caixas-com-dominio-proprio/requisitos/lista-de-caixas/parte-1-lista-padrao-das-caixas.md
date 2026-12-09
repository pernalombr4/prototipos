# 1. Lista padrão das caixas

**Objetivo:** quem administra o workspace encontra, filtra e deleta as caixas de e-mail na mesma lista das telas novas
de Configurações, como Credenciais e Logs.

**Onde vale:** Configurações › E-mails › Caixas de E-mail.

**Protótipo:** https://pernalombr4.github.io/prototipos/caixas-com-dominio-proprio/, tela "Caixas de E-mail".

## Topo e barra (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | O topo da tela deve mostrar só o título "Caixas de E-mail" e a descrição da tela. | O topo não tem aviso nem linha de texto além do título e da descrição. | Importante | Obrigatório |
| RF002 | A barra acima da tabela deve ter a busca à esquerda e, à direita, o botão de colunas visíveis, o botão "Novo E-mail" e o botão que recolhe os filtros, como a barra de Credenciais. | Digitar `contratos` na busca deixa na tabela só as caixas com o termo no e-mail ou no nome. | Essencial | Obrigatório |
| RF003 | A barra deve mostrar o botão de limpar a busca quando há texto nela, e o botão "Limpar filtros" quando há filtro de coluna aplicado. | Com o filtro de Nome aplicado, "Limpar filtros" tira o filtro e a tabela volta a mostrar todas as caixas. | Importante | Obrigatório |
| RF004 | O botão "Novo E-mail" deve abrir o modal "Criar Caixa de E-mail" que o produto já tem, só para quem tem a permissão de criar caixas. | O clique em "Novo E-mail" abre o modal com Nome, E-mail e Provedor. | Essencial | Obrigatório |

## Tabela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF005 | A tabela deve ter as colunas Ações, Email, Nome e Criado em, nesta ordem, com Ações em 1º. | A 1ª coluna é Ações, com o menu de cada linha. | Essencial | Obrigatório |
| RF006 | O menu Ações de cada linha deve ser o botão de 3 pontos na vertical e ter "Ir para a página", "Ver", "Editar caixa" e "Deletar", conforme RN902. | O menu da caixa Contratos mostra as 4 ações; Deletar fica separado, em vermelho. | Essencial | Obrigatório |
| RF007 | Quando a pessoa escolhe "Deletar", o sistema deve pedir confirmação antes de excluir a caixa. | "Deletar" na caixa Financeiro abre a confirmação; "Não" mantém a caixa na lista. | Essencial | Obrigatório |
| RF008 | Cada coluna com dado deve ter, no cabeçalho, o ícone de ordenar, o rótulo e o funil do filtro; a coluna Ações não tem ordenação nem filtro. | O clique no ícone de ordenar de Criado em ordena da mais nova para a mais antiga, e o 2º clique inverte. | Importante | Obrigatório |
| RF009 | O filtro deve ter, nas colunas de texto (Email e Nome), as condições "contém", "não contém" e "é igual a" e o valor, e, em Criado em, "A partir de" e "Até". | O filtro Email "contém" `@box.enspace.io` deixa só as caixas no domínio do ENSPACE. | Importante | Obrigatório |
| RF010 | Quando uma coluna tem filtro aplicado, o funil dela deve mostrar o ponto colorido. | Com o filtro de Nome aplicado, o funil de Nome tem o ponto, e o de Email não. | Desejável | Obrigatório |
| RF011 | O rodapé da tabela deve mostrar o total de resultados, a quantidade por página e a paginação, como a lista de Credenciais. | Com 5 caixas, o rodapé diz "5 resultados" e a página 1. | Importante | Obrigatório |
| RF012 | Quando a busca e os filtros deixam 0 caixas, a tabela deve mostrar "Nenhum resultado encontrado". | A busca `zzz` mostra "Nenhum resultado encontrado" e "0 resultados". | Importante | Obrigatório |

## Ajuda das colunas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF013 | Cada coluna com dado deve ter um ícone "i" ao lado do rótulo, que mostra a ajuda da coluna num balão, ao passar o mouse e com o foco do teclado. Os textos de ajuda estão no protótipo. | O mouse sobre o "i" de Email mostra "O endereço que recebe os e-mails da caixa...". | Desejável | Desejável |
| RF014 | O clique no ícone "i" não deve ordenar nem filtrar a coluna. | O clique no "i" de Criado em mostra a ajuda, e a ordem da tabela não muda. | Desejável | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | Enquanto as caixas só recebem, a descrição da tela diz "Endereços que recebem os e-mails do workspace."; "e enviam" entra com o épico "Caixas de e-mail com domínio próprio". | Produtos | Com a descrição do protótipo desde já, a tela promete envio que ainda não existe |
| S2 | A ajuda por coluna é peça nova: hoje o balão do cabeçalho só repete o nome cortado da coluna. Ela entra como componente da lista, para as outras telas usarem depois. | Dev do front | Sem o componente, a ajuda fica só nesta tela |
