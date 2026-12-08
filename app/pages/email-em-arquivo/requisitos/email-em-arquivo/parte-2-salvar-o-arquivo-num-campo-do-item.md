# 2. Salvar o arquivo num campo do item

**Objetivo:** na pasta E-mails do item, a pessoa exporta o e-mail e grava o arquivo direto num campo de arquivo do item, sem baixar e subir de novo.

**Depende de:** 1. Exportar pela tela E-mails Enviados.

**Onde vale:** tela do item, pasta E-mails: o menu ▾ da linha, a janela Ver E-mail e a janela Exportar e-mail.

**Protótipo:** https://pernalombr4.github.io/prototipos/email-em-arquivo/. Na barra de baixo, "Pasta E-mails do item"; no menu ▾ de uma linha, "Exportar"; na janela, Destino "Salvar num campo do item".

## Exportar na pasta E-mails (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | O menu ▾ de cada linha da pasta E-mails do item e a janela Ver E-mail aberta dali devem ter o "Exportar" da tela E-mails Enviados, que abre a janela Exportar e-mail da tela E-mails Enviados. | Exemplo: item CTR-2026-118, pasta E-mails › menu ▾ › Exportar; a janela abre com o e-mail da linha. | Essencial | Obrigatório |

## Destino (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF102 | Quando a janela Exportar e-mail abre a partir da pasta E-mails do item, o sistema deve mostrar o campo "Destino", com "Baixar no computador" (escolhido ao abrir) e "Salvar num campo do item". | Pela tela E-mails Enviados, a janela não tem o campo Destino. | Essencial | Obrigatório |
| RF103 | Com "Salvar num campo do item", o sistema deve mostrar o campo obrigatório "Campo de arquivo", com os campos de arquivo da categoria do item. | Exemplo: categoria Contratos com 3 campos de arquivo; a lista mostra os 3. | Essencial | Obrigatório |
| RF104 | Com "Salvar num campo do item", o botão de confirmar deve dizer "Salvar no item". | Trocar o Destino troca "Baixar" por "Salvar no item". | Importante | Obrigatório |

## Salvar no item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF106 | Quando a pessoa clica em "Salvar no item", o sistema deve gerar o arquivo, gravar no campo de arquivo escolhido do item, fechar a janela e mostrar o toast "<nome do arquivo> salvo em <campo>.". | Exemplo: campo Comprovantes de envio; o toast diz "fatura-novembro.pdf salvo em Comprovantes de envio.", e o campo do item mostra o arquivo. | Essencial | Obrigatório |
| RF107 | Quando o campo escolhido já tem arquivo, o sistema deve acrescentar o arquivo novo e manter os que já estavam. | Campo com 1 PDF: depois de salvar, o campo tem 2 arquivos. | Essencial | Obrigatório |
| RF108 | O toast de "Salvar no item" deve ter a ação "Ver no item", que abre a aba Visão Geral do item com o campo de arquivo. | Clique em "Ver no item": a Visão Geral abre, e o arquivo novo aparece no campo. | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | O campo de arquivo que aceita 1 arquivo só e já tem um: o arquivo novo substitui o antigo, ou o campo sai da lista? | Produtos | RF107 ganha a regra do campo de 1 arquivo |
| P2 | A pessoa sem permissão de editar o item vê "Salvar num campo do item"? | Produtos | RF102 ganha a condição de permissão |
| P3 | A categoria do item sem campo de arquivo: o Destino esconde "Salvar num campo do item" ou mostra a opção desabilitada, com o motivo? | Produtos | Novo requisito no Destino |
| P4 | A gravação do arquivo no campo entra nos Logs de Auditoria do item com o nome da pessoa, como a gravação feita na tela? | Dev | Novo requisito de registro |
