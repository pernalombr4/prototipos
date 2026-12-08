# Épico: E-mail enviado em arquivo

**Problema:** para guardar a prova de um e-mail enviado pelo ENSPACE, o cliente tira print do e-mail, cola num documento e converte em PDF, um e-mail por vez. O Spaceflow não tem como entregar o e-mail enviado em arquivo para o próximo nó.

**Proposta:** o e-mail enviado vira arquivo em PDF, PNG ou JPEG, com o cabeçalho, o corpo como foi enviado e a lista de anexos. A pessoa exporta pela tela E-mails Enviados e pela pasta E-mails do item, onde também salva o arquivo num campo de arquivo do item. No Spaceflow, o nó E-mail gera o arquivo depois que o e-mail sai e o entrega numa variável de saída, que o CRUD, outro nó de E-mail e a Assinatura usam.

**Onde vale:** Configurações › E-mails › E-mails Enviados; a pasta E-mails da tela do item; o modal do nó E-mail no editor do Spaceflow.

**Protótipo:** https://pernalombr4.github.io/prototipos/email-em-arquivo/. A barra de baixo da tela é a barra do protótipo: troca entre "E-mails Enviados", "Pasta E-mails do item" e "Nó E-mail no Spaceflow", e "Simular falha ao gerar" mostra o erro da janela Exportar.

**Fora do escopo:** exportar vários e-mails de uma vez; o arquivo .eml; os eventos de entrega e abertura do provedor; os e-mails recebidos; a chancela no arquivo; o cabeçalho na janela Ver E-mail, que é o card "Cabeçalho do e-mail na janela Ver E-mail".

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Exportar pela tela E-mails Enviados](parte-1-exportar-pela-tela-e-mails-enviados.md) | A geração do arquivo, o "Exportar" no menu da linha e na janela Ver E-mail e a janela Exportar e-mail com formato, nome, prévia e Baixar | | É a base: gera o arquivo que as partes 2 e 3 usam |
| [2. Salvar o arquivo num campo do item](parte-2-salvar-o-arquivo-num-campo-do-item.md) | O "Exportar" na pasta E-mails do item e o Destino "Salvar num campo do item" | 1 | Reaproveita a janela da parte 1 |
| [3. Arquivo do e-mail no nó E-mail do Spaceflow](parte-3-arquivo-do-e-mail-no-no-e-mail-do-spaceflow.md) | A seção Arquivo do e-mail no nó, a espera do envio e a variável de saída com o arquivo | 1 | Usa a geração da parte 1; muda a execução do fluxo |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Cada arquivo do e-mail deve começar com a faixa "E-mail enviado pelo ENSPACE" e o nome do workspace. | Workspace Jurídico Aurora: a faixa diz "E-mail enviado pelo ENSPACE" e "Jurídico Aurora". | Obrigatório |
| RN902 | Cada arquivo do e-mail deve trazer o cabeçalho do envio: De, Para, Data do envio com o fuso, Assunto e Status. | E-mail 4812: as 5 linhas, com "Enviado" em Status. | Obrigatório |
| RN903 | O cabeçalho do arquivo deve trazer Cc, Responder para e Item só quando o envio tem esses dados. | Envio sem Cc e sem item: o cabeçalho não tem as linhas Cc e Item. | Obrigatório |
| RN904 | O cabeçalho do arquivo deve trazer a linha Motivo, com a mensagem de erro do envio, só quando o status é Erro. | E-mail 4807 com erro: o arquivo mostra Status "Erro" e o Motivo. | Obrigatório |
| RN905 | O Cco de um envio não pode aparecer no arquivo do e-mail. | Envio com 1 endereço em Cco: o arquivo não mostra o endereço. | Obrigatório |
| RN906 | O corpo do arquivo deve ser o corpo como foi enviado: com o layout Enspace, também a faixa do topo e o rodapé do layout; sem layout predefinido, só o corpo. | Envio com o layout Enspace: o arquivo mostra a faixa ENSPACE acima do corpo. | Obrigatório |
| RN907 | Um e-mail enviado com modelo do SendGrid sai com o corpo e o cabeçalho guardados no ENSPACE, sem a aparência do modelo. | E-mail 4790, modelo do SendGrid: o arquivo traz o assunto e o conteúdo guardado. | Obrigatório |
| RN908 | Os anexos do envio entram no arquivo só pela lista com nome e tamanho; o conteúdo do anexo não entra. | Envio com contrato.pdf de 240 KB: o arquivo lista "contrato.pdf" e o tamanho. | Obrigatório |
| RN909 | Cada arquivo do e-mail deve terminar com o rodapé "Gerado pelo ENSPACE em <data> por <pessoa ou fluxo>. E-mail <id>.". | Gerado pelo fluxo Aviso de vencimento de contrato: "por fluxo Aviso de vencimento de contrato". | Obrigatório |
| RN910 | O arquivo em PDF tem páginas A4, texto selecionável e o número da página em cada página. | E-mail longo: o PDF tem 2 páginas, com "Página 1 de 2" e "Página 2 de 2". | Obrigatório |
| RN911 | O arquivo em PNG ou JPEG é 1 imagem com o e-mail inteiro, sem corte em páginas. | E-mail longo em PNG: 1 imagem com o e-mail do começo ao fim. | Obrigatório |
| RN912 | O nome padrão do arquivo é o assunto e a data do envio, "<assunto>_<AAAA-MM-DD>", sem os caracteres que o Windows recusa em nome de arquivo (barras, dois-pontos, asterisco, interrogação, aspas, menor, maior e barra vertical), com a extensão .pdf, .png ou .jpg. | Assunto "Contrato 2026-118: fatura", enviado em 2026-12-05: "Contrato 2026-118 fatura_2026-12-05.pdf". | Obrigatório |
| RN913 | Um e-mail pode virar arquivo em cada status (Na fila, Processando, Enviado, Erro, Cancelado), e o arquivo mostra o status do momento em que foi gerado. | E-mail na fila exportado: o arquivo mostra Status "Na fila". | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |
| Arquivo | O arquivo sai sempre no tema claro, com a mesma aparência da prévia do protótipo, nos 3 formatos. |

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Arquivo do e-mail | O PDF, PNG ou JPEG de um envio, com cabeçalho, corpo, anexos e rodapé | "Arquivo do e-mail" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | Dá para buscar no SendGrid o HTML do e-mail montado pelo modelo na hora de gerar o arquivo? | Dev | RN907 passa a trazer a aparência do modelo, e o aviso da janela sai |
| P2 | O conversor de documentos do back (OnlyOffice) gera PDF, PNG e JPEG a partir do HTML do e-mail? A documentação do OnlyOffice diz que sim; não conferido no ENSPACE. | Dev | Escolha do motor de conversão |
