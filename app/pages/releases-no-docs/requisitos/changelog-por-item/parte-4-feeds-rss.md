# 4. Feeds RSS

**Objetivo:** quem quer acompanhar as releases lê o changelog, ou só o que exige ação, no leitor de feeds.

**Depende de:** 1. Texto da versão na trilha; 3. Mudança que exige ação.

**Onde vale:** o link "Assinar", acima da linha do tempo da aba Releases, a janela "Acompanhar as releases" e os
endereços dos feeds.

**Protótipo:** https://pernalombr4.github.io/prototipos/releases-no-docs/ (link "Assinar").

## Janela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF701 | O link "Assinar", acima da linha do tempo, deve abrir a janela "Acompanhar as releases", com a parte "Por feed RSS". | Clique em "Assinar" abre a janela com "Por feed RSS". | Essencial | Obrigatório |
| RF702 | "Por feed RSS" deve mostrar 2 feeds, "Changelog inteiro" e "Só o que exige ação", cada um com o endereço e o botão "Copiar endereço". | Clique em "Copiar endereço" do changelog inteiro copia o endereço e mostra "Endereço copiado". | Importante | Obrigatório |

## Conteúdo dos feeds (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF703 | O feed "Changelog inteiro" deve trazer 1 entrada por item publicado, com o título, o resumo e o link do item na aba Releases. | O feed tem a entrada do item dos webhooks, com o link para a âncora dele. | Importante | Obrigatório |
| RF704 | O feed "Só o que exige ação" deve trazer só as mudanças que exigem ação, com o título, o porquê, quem é afetado, o prazo ("Agir até <data>") e o link do guia de migração. | O feed tem a entrada dos webhooks com "Agir até 9 de fevereiro de 2027". | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI701 | Feeds RSS do `en-docs` | Devem existir 2 endereços por idioma, um para o changelog inteiro e outro só para o que exige ação. Proposta do protótipo: `/<idioma>/releases/docs/rss.xml` e `/<idioma>/releases/docs/exige-acao/rss.xml`. | Obrigatório |
