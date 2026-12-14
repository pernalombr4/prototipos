# 4. Feeds RSS

**Objetivo:** quem quer acompanhar as releases recebe cada versão nova, ou só o que exige ação, num leitor de feeds ou num
canal do Teams ou do Slack.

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
| RF703 | O feed "Changelog inteiro" deve trazer 1 entrada por versão publicada, com o número, a camada, o resumo da versão ("Esta release apresenta...") e o link da versão na aba Releases. | Um canal do Teams ligado ao feed recebe 1 mensagem por versão, com o link para a âncora dela. | Importante | Obrigatório |
| RF704 | O feed "Só o que exige ação" deve trazer 1 entrada por mudança que exige ação, com o título, o porquê, quem é afetado, o prazo ("Agir até <data>") e o link do guia de migração. | O feed tem a entrada dos webhooks com "Agir até 9 de fevereiro de 2027". | Importante | Obrigatório |
| RF705 | A versão com data futura ("em breve") não deve entrar nos feeds; ela entra no dia da data, no horário de Brasília. | Com a versão 3.7.0 marcada para amanhã, o feed não tem a 3.7.0; amanhã, tem. | Essencial | Obrigatório |
| RF706 | A versão publicada só como post, sem changelog, deve entrar no feed "Changelog inteiro", com o título e a descrição do post. | Com as releases de hoje (só posts), o feed traz as versões mais recentes. | Essencial | Obrigatório |
| RF707 | A data e o identificador de cada entrada devem ser fixos: a data da versão e o link da versão ou da mudança. Corrigir o texto depois não pode mudar nenhum dos 2. | Corrigir o resumo de uma versão já no feed não faz o Teams postar a versão de novo. | Essencial | Obrigatório |
| RF708 | Cada feed deve trazer só as 20 entradas mais recentes. | Com 25 versões, o feed tem as 20 últimas. | Desejável | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI701 | Feeds RSS 2.0 do `en-docs` | 2 endereços por idioma e por produto, cada um no próprio caminho, sem parâmetro: `/<idioma>/releases/<produto>/rss.xml` (changelog inteiro) e `/<idioma>/releases/<produto>/exige-acao/rss.xml` (só o que exige ação). Idioma ou produto que não existe devolve 404. | Obrigatório |
| RI702 | Página da aba Releases | Deve anunciar o feed "Changelog inteiro" no `<head>` (`link rel="alternate" type="application/rss+xml"`), para o leitor de feeds achar o endereço pela página. | Desejável |

## Uso no Teams

O canal do Teams lê o feed pelos Workflows do Teams (Power Automate), com o modelo "Post message on Teams when a RSS
feed is published". O Teams confere o feed no mínimo a cada 30 minutos e decide o que é novo pela data da entrada:
por isso a RF707. A configuração do canal é uma tarefa à parte no card.
