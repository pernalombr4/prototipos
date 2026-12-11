# 3. Versões da entrada

**Objetivo:** quem abre a entrada vê cada gravação numa linha do tempo, compara com o texto de antes e volta a uma
versão anterior sem perder a atual.

**Onde vale:** a pasta Versões da entrada, na gaveta e na página inteira.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Base de ofícios", clique numa
entrada › pasta "Versões".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN201 | Cada gravação da entrada cria uma versão, numerada em ordem, com a data, quem gravou, o resumo (Criada, Editada, Publicada ou Importada) e o conteúdo. | Rafael publica a entrada: a versão 3 guarda "Publicada", Rafael e o texto daquele momento. | Obrigatório |
| RN202 | Restaurar uma versão cria uma versão nova com o conteúdo dela; as versões que existem ficam. | Versão 2 restaurada numa entrada com 4 versões: nasce a versão 5, com o texto da 2. | Obrigatório |

## A pasta Versões (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | A entrada deve ter a pasta "Versões", ao lado de Visão Geral. | A gaveta mostra as 2 pastas. | Essencial | Obrigatório |
| RF202 | A pasta deve mostrar as versões numa linha do tempo, da mais nova para a mais antiga, ocupando a largura da pasta (RN201). | A versão mais nova fica em cima, com o selo "Atual". | Essencial | Obrigatório |
| RF203 | Cada versão deve mostrar o número, o resumo, quem gravou e a data. | "Versão 3 · Publicada", "Rafael Monteiro, 10/12/2026". | Essencial | Obrigatório |
| RF204 | Cada versão deve ter o botão só de ícone "Ver versão", que mostra o conteúdo daquela versão abaixo dela, e, aberto, vira "Ocultar versão". | "Ver versão" na versão 2 mostra o texto da versão 2. | Essencial | Obrigatório |
| RF205 | Com Editar na base, cada versão anterior à atual deve ter o botão só de ícone "Restaurar esta versão" (RN202). | Joana, só com Ver, não vê o botão. | Essencial | Obrigatório |
| RF206 | "Restaurar esta versão" deve gravar a versão nova e mostrar o toast "Versão N restaurada como versão nova." | Versão 2 restaurada: o toast aparece, e a linha do tempo ganha a versão 5 em cima. | Essencial | Obrigatório |
| RF207 | Enquanto a pasta Versões está aberta, o rodapé da entrada não deve aparecer. | Na pasta Versões, "Salvar" e "Publicar" somem. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P201 | A versão guarda só o conteúdo, ou também o título, os campos e os anexos? Suposição S201: só o conteúdo, como no protótipo. | produto | Guardando tudo, "Restaurar" volta também os campos e os anexos |
| P202 | Há limite de versões por entrada? | dev do back | Com limite, as mais antigas saem, e a pasta diz isso |
| P203 | O item do produto já guarda versões. A entrada usa o mesmo mecanismo? | dev do back | Usando, a pasta repete a tela de versões do item |
