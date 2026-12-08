# 1. Exportar pela tela E-mails Enviados

**Objetivo:** a pessoa gera o arquivo de um e-mail enviado em PDF, PNG ou JPEG e baixa no computador, a partir da lista ou da janela Ver E-mail.

**Onde vale:** Configurações › E-mails › E-mails Enviados: o menu ▾ da linha, a janela Ver E-mail e a janela nova Exportar e-mail.

**Protótipo:** https://pernalombr4.github.io/prototipos/email-em-arquivo/. Na barra de baixo, "E-mails Enviados" e "Proposta"; no menu ▾ de uma linha, "Exportar".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | Quem tem a permissão de leitura de E-mails Enviados pode exportar cada e-mail que vê na lista. | Membro que abre a tela E-mails Enviados vê "Exportar" em cada linha. | Obrigatório |

## A geração do arquivo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | O sistema deve gerar o arquivo do e-mail no formato escolhido, conforme RN901, RN902, RN903, RN904, RN905, RN906, RN907, RN908, RN909, RN910 e RN911. | Exemplo: e-mail 4812 em PDF; o arquivo tem a faixa, o cabeçalho, o corpo com o layout, a lista de anexos e o rodapé. | Essencial | Obrigatório |
| RF002 | Para um envio e um formato, o arquivo gerado pela tela e pelo Spaceflow deve ter cabeçalho, corpo e anexos iguais; só a data e o autor do rodapé mudam. | O PDF do e-mail 4812 gerado pela tela e pelo nó E-mail tem o mesmo cabeçalho e o mesmo corpo. | Essencial | Obrigatório |

## Onde a pessoa exporta (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF003 | O menu ▾ de cada linha da tela E-mails Enviados deve ter o item "Exportar", abaixo de "Reenviar E-mail", que abre a janela Exportar e-mail daquele e-mail. | Exemplo: menu ▾ do e-mail 4812 › Exportar; a janela abre com o assunto do 4812 no nome do arquivo. | Essencial | Obrigatório |
| RF004 | A janela Ver E-mail deve ter o botão "Exportar" no topo, ao lado do título, que abre a janela Exportar e-mail do e-mail aberto. | Ver E-mail do 4812 › Exportar; a janela Exportar abre por cima, com o 4812. | Importante | Desejável |

## A janela Exportar e-mail (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF005 | A janela deve ter o campo obrigatório "Formato", com PDF, PNG e JPEG, e PDF escolhido ao abrir. | Cada abertura da janela começa em PDF. | Essencial | Obrigatório |
| RF006 | Cada opção de Formato deve ter o texto de ajuda do protótipo, mostrado abaixo do campo para a opção escolhida. | Com PNG escolhido, a ajuda diz que é a imagem do e-mail inteiro, sem perda de qualidade. | Desejável | Desejável |
| RF007 | A janela deve ter o campo obrigatório "Nome do arquivo", preenchido ao abrir com o nome padrão, conforme RN912. | Exemplo: e-mail "Contrato 2026-118: fatura de novembro", de 2026-12-05; o campo abre com "Contrato 2026-118 fatura de novembro_2026-12-05". | Essencial | Obrigatório |
| RF008 | O campo Nome do arquivo deve mostrar a extensão do formato escolhido ao lado do texto, fora da parte que se edita. | Trocar de PDF para JPEG troca ".pdf" por ".jpg" ao lado do campo, sem mudar o nome digitado. | Importante | Obrigatório |
| RF009 | Se a pessoa confirma com o Nome do arquivo vazio, o sistema deve manter a janela aberta e mostrar no campo "Informe o nome do arquivo.". | Apagar o nome e clicar em Baixar: nada é gerado, e o campo mostra o erro. | Essencial | Obrigatório |
| RF010 | A janela deve mostrar a prévia do arquivo no formato escolhido, com a contagem de páginas A4 no PDF ou "1 imagem com o e-mail inteiro" no PNG e no JPEG. | Trocar de PDF para PNG troca a prévia e a legenda. | Importante | Desejável |
| RF011 | Quando o status do e-mail não é Enviado, a janela deve mostrar o aviso do status, com o texto do protótipo para Na fila, Processando, Erro e Cancelado. | Exemplo: e-mail 4811, na fila; o aviso diz que o arquivo mostra o status Na fila. | Importante | Obrigatório |
| RF012 | Quando o e-mail usou um modelo do SendGrid, a janela deve mostrar o aviso de que o arquivo sai sem a aparência do modelo, conforme RN907. | Exemplo: e-mail 4790; o aviso aparece acima da prévia. | Importante | Obrigatório |

## Baixar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF013 | Quando a pessoa clica em "Baixar", o sistema deve gerar o arquivo, baixar no navegador com o nome e a extensão da janela, fechar a janela e mostrar o toast "<nome do arquivo> baixado.". | Exemplo: "fatura-novembro" em PDF; o navegador baixa fatura-novembro.pdf, e o toast diz "fatura-novembro.pdf baixado.". | Essencial | Obrigatório |
| RF014 | Enquanto o arquivo é gerado, o botão Baixar deve mostrar o carregamento. | Clique em Baixar: o botão mostra o carregamento até o arquivo sair. | Importante | Obrigatório |
| RF016 | Enquanto o arquivo é gerado, o botão Cancelar deve ficar desabilitado. | Clique em Baixar: Cancelar não responde até o arquivo sair. | Desejável | Desejável |
| RF015 | Se a geração falha, o sistema deve manter a janela aberta com os campos preenchidos e mostrar o aviso "Não foi possível gerar o arquivo. Tente de novo.". | Na barra do protótipo, "Simular falha ao gerar" ligado: Baixar mostra o aviso, e a janela continua aberta. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | O arquivo gerado pela tela fica guardado no ENSPACE ou só vai para o navegador? | Produtos | Novo requisito de onde o arquivo fica e por quanto tempo |
