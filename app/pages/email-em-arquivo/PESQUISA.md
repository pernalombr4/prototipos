# Pesquisa: como o mercado transforma e-mail em arquivo

Relatório completo, com fontes e datas: `pesquisa-de-mercado\runs\2026-12-08-email-enviado-em-arquivo\RELATORIO.md`
(repositório privado da redatora). Aqui fica o que decide o protótipo.

**Como foi feito:** 26 produtos, pela documentação pública e, no Twenty, pelo código aberto. Nenhum foi usado por
dentro: a rodada não abriu conta nova nem usou o navegador para pesquisa. Os 2 mais próximos para uma rodada por
dentro: Pipefy (PDF do e-mail do card) e Front (opções da impressão). Sem prints de referência por isso.

## Os 5 obrigatórios

| Produto | Como resolve | Serve | Não serve |
|---|---|---|---|
| **Notion** | Não tem: o Notion Mail foi encerrado em 2026-09-22. A automação "Send mail to" envia pelo Gmail e não guarda arquivo. PDF só da página | Nada | Não há e-mail guardado na plataforma |
| **Twenty** | O módulo de e-mails não tem imprimir nem exportar. O app de exemplo Document Generator gera PDF de modelo e grava no campo de arquivo do registro, pelo menu de comandos, por passo de workflow ou pelo chat | A mesma ação pela tela e pelo fluxo, com o arquivo gravado no registro | É para documento de modelo, não para e-mail |
| **ClickUp** | O e-mail vive na tarefa; só se imprime a tarefa inteira (⋮ › Print) | Nada | Imprime a tarefa, não o e-mail |
| **monday.com** | Nada nativo; só app de terceiros (DocCreate, PDF Maker) | Nada | Depende de app |
| **Pipefy** | Imprime ou salva em PDF a mensagem ou a conversa de e-mail do card, desde 2021 | Botão no próprio e-mail; mensagem ou conversa | O PDF sai da impressora do navegador e não vai para o card sozinho |

## As referências do problema

| Produto | Como resolve | Serve | Não serve |
|---|---|---|---|
| **Outlook** | Mais ações › Imprimir › "Microsoft Print to PDF"; "Salvar como" gera .eml ou .msg | O .eml como formato fiel (fase 2) | PDF depende do Windows |
| **Gmail** | "Imprimir" (1 mensagem) ou "Print all" (conversa); "Download message" gera .eml | Os 2 escopos | PDF pela impressora |
| **Front** | ⋮ da mensagem ou da conversa › Print; comentário interno fica fora; só anexo em PDF é impresso; até 100 e-mails | O ⋮ da mensagem como lugar da ação | Sem automação nem API |
| **Zendesk** | "Print ticket", 1 por vez; desde 2026 escolhe o que entra | Escolher o que entra | PDF de verdade só por app |
| **HubSpot** | Desde 2026-06, "Export email design" em PDF ou HTML, só para e-mail de marketing, 1 por vez, "para compliance" | O motivo é o mesmo: guardar prova | Não vale para o e-mail 1 a 1 do registro |
| **Power Automate** | "Export email (V2)" devolve o .eml; PDF pelo "Convert file" do OneDrive ou pelo conector pago Nutrient, que lista os anexos no cabeçalho | Lista de anexos no cabeçalho | 2 passos e serviço pago |
| **n8n, Make, Zapier** | Sempre 2 passos: pegar o e-mail e mandar para um conversor de terceiros (Gotenberg, PDF.co, PDF4me, HTML/CSS to Image) | Imagem existe só por conversor (png, jpeg) | Serviço externo; o arquivo vai para um drive |
| **RPost, Namirial** | E-mail certificado: recibo com carimbo do tempo, entrega e abertura; a Namirial dá PDF assinado ICP-Brasil | Status e identificação no arquivo | É um serviço de envio à parte |

## O padrão que todos seguem

- O botão é **"Imprimir"** no menu ⋮ da mensagem; o PDF depende da impressora do sistema.
- **1 por vez.** Lote só por app ou por fluxo.
- **Anexo fica fora ou só listado.** Conteúdo interno fica fora.
- Na automação, **2 passos com serviço de terceiros**, e o arquivo vai para um drive.

## O que nenhum deles faz

1. Ação nativa de e-mail em arquivo **dentro do construtor de fluxos**.
2. Arquivo **gravado direto no registro**.
3. **Cabeçalho com status do envio e quem gerou o arquivo** (só o e-mail certificado, que é outro serviço).
4. **Imagem pela tela.**
5. **O mesmo arquivo pela tela e pelo fluxo**, a partir do e-mail que a plataforma guardou. Os outros imprimem o que o
   navegador mostra, e o resultado muda com o navegador.

O protótipo propõe os itens 1 a 5. O lote fica para a fase 2.

## Limite jurídico

O PDF prova o conteúdo e o status do envio pela plataforma. Prova de recebimento, no REsp 2.087.485 do STJ, pede
e-mail de retorno, aviso de recebimento ou protocolo de entrega do provedor (Migalhas, 2024-06-12). A decisão não foi
lida na íntegra.
