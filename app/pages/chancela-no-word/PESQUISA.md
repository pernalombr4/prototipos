# Referências: chancela em todas as páginas e PDF guardado no registro

Pesquisa completa, com as fontes: `pesquisa-de-mercado\runs\2026-12-05-chancela-no-plugin-do-word\RELATORIO.md`.
Todas as fontes foram lidas só na documentação, em 2026-12-05. [busca] marca dado tirado só do trecho do buscador.

**Sem print das referências:** a pesquisa foi só na documentação pública. **Não deu:** explorar por dentro os 2
produtos mais próximos (Docusign para Word e Acrobat), que a regra pede: falta a conta ou o sim da redatora para criar
uma com e-mail temporário.

**Resposta curta:**
- Nenhuma das 5 referências da casa aplica carimbo de imagem em PDF.
- Quem carimba são os editores de PDF (Acrobat, Foxit) e os assinadores (Docusign, Clicksign, D4Sign).
- Dentro do Word, nenhum produto carimba e guarda num registro: os suplementos mandam o documento para fora.

## As 5 obrigatórias

### Notion
- **Como resolve:** não tem carimbo nem marca. `•••` › Export › PDF; escolher conteúdo, papel e escala; o arquivo baixa
  no computador e não volta para a página.
- **Fonte:** https://www.notion.com/help/export-your-content
- **Serve:** a janela curta, com 3 escolhas e 1 botão.
- **Não serve:** o PDF não fica no registro e não há imagem sobreposta.

### Twenty
- **Como resolve:** não tem carimbo. O guia monta um workflow: gatilho manual no registro, chamada HTTP a um serviço de
  PDF e uma função em código que sobe o arquivo e cria o anexo no registro.
- **Fonte:** https://docs.twenty.com/user-guide/workflows/how-tos/connect-to-other-tools/generate-pdf-from-twenty.md
- **Serve:** o destino: o PDF vira anexo do registro, disparado do registro aberto.
- **Não serve:** exige código e serviço externo, e nenhuma imagem é aplicada.

### ClickUp
- **Como resolve:** não tem carimbo. Tem o campo personalizado Assinatura (digitada ou desenhada), 1 por campo.
- **Fonte:** https://help.clickup.com/hc/en-us/articles/24760553658519-Use-Signature-Custom-Fields [busca]
- **Serve:** a assinatura mora no registro.
- **Não serve:** a assinatura não entra em página nenhuma do documento.

### monday.com
- **Como resolve:** não tem carimbo nativo. O app The PDF Maker põe a imagem de uma coluna de arquivo no modelo e grava
  o PDF na coluna de arquivo do mesmo item; integrações do Make carimbam todas as páginas.
- **Fontes:** https://community.monday.com/t/no-native-esigning-feature-in-monday/64898 [busca] e
  https://make.com/en/integrations/pdf4me/monday
- **Serve:** o PDF cai na coluna de arquivo do próprio item, sem baixar e subir.
- **Não serve:** depende de app de terceiro; canto e prévia não estão documentados.

### Pipefy
- **Como resolve:** não tem carimbo. Tools › PDF Generator monta o modelo com texto, imagem fixa e campos; a automação
  gera o PDF e guarda como anexo do card.
- **Fonte:** https://help.pipefy.com/en/articles/2414717-create-pdf-templates (2026-08-12)
- **Serve:** o PDF gerado cai no card sem passo manual.
- **Não serve:** a imagem é fixa no modelo; não existe imagem por pessoa nem sobre documento pronto.

## As próximas do caso

### Microsoft Word (marca d'água e Office.js)
- **Como resolve:** Design › Marca d'água › Personalizada › imagem, escala e "desbotar". A imagem fica no cabeçalho,
  centralizada, em toda página. Pelo Office.js, `getFileAsync(Office.FileType.Pdf)` entrega PDF no Windows, no Mac e
  no iPad; no Word para a web, só DOCX.
- **Fontes:** https://support.microsoft.com/en-US/Word/use-a-custom-watermark e
  https://learn.microsoft.com/en-us/javascript/api/office/office.document
- **Serve:** a regra "a mesma imagem em toda página".
- **Não serve:** só no centro, a pessoa apaga no cabeçalho e, na web, o plugin não gera o PDF.

### Docusign (suplemento do Word e carimbos)
- **Como resolve:** no painel do Word, arrastar campos e enviar para assinatura. O carimbo pessoal é uma imagem do
  perfil (Perfil › Stamps); o admin cadastra o da empresa; o carimbo entra onde houver um campo Stamp.
- **Fonte:** https://www.docusign.com/integrations/esignature-for-microsoft-word
- **Serve:** carimbo pessoal e carimbo da empresa no mesmo seletor; separar imagem de selo com certificado.
- **Não serve:** o carimbo vai campo a campo, dentro de um envio para assinatura, e o arquivo não volta a um registro.

### Adobe Acrobat (Carimbo e Marca d'água)
- **Como resolve:** Carimbo: criar a partir de PNG ou JPEG, clicar para pôr, arrastar o canto para o tamanho. Marca
  d'água: imagem, escala, opacidade, posição, intervalo de páginas, prévia e configuração salva.
- **Fontes:** https://helpx.adobe.com/acrobat/current/adding-stamp-pdf.html e
  https://helpx.adobe.com/acrobat/current/add-watermarks-pdfs.html [busca]
- **Serve:** a tela de marca d'água cobre o caso: tamanho, posição, todas as páginas e prévia.
- **Não serve:** é ferramenta de desktop e não guarda em registro.

### Adobe Acrobat Sign (suplemento do Word)
- **Como resolve:** Início › Send for Signature abre o painel; o arquivo aberto vira anexo sozinho; o admin libera
  imagem de carimbo por signatário.
- **Fonte:** https://helpx.adobe.com/sign/web/integrations/microsoft-office/microsoft-word-powerpoint-addin.html
- **Serve:** "o documento aberto já é o anexo" tira um passo do painel.
- **Não serve:** o caminho termina no envio para assinatura.

### Foxit PDF Editor
- **Como resolve:** Comentar › Carimbo; o cursor mostra a prévia; botão direito › "Place on Multiple Pages".
- **Fontes:** https://resource-cms.foxit.com/foxit-pdf-editor-for-windows/stamp-a-pdf e
  https://www.foxitsoftware.com/blog/how-to-apply-an-image-to-all-pages-in-a-pdf/ (2020-02-04)
- **Serve:** a prévia antes de pôr.
- **Não serve:** replicar é um passo escondido no menu de contexto.

### Clicksign e D4Sign
- **Como resolve:** Clicksign: requisito de rubrica com `pages: "all"`. D4Sign: `addpinswithreplics` replica a marca em
  todas as páginas (tipo 2 é carimbo).
- **Fontes:** https://developers.clicksign.com/reference/criar-requisito-de-rubrica.md e
  https://docapi.d4sign.com.br/v2.0/reference/replicate-signature-position-across-all-pages-of-a-document-and-attachments.md
- **Serve:** "todas as páginas" como 1 valor; o ENSPACE já integra os 2.
- **Não serve:** a marca é do signatário, no fluxo de assinatura.

### ezMark (suplemento do Word)
- **Como resolve:** publica em PDF a partir do Word, com marca d'água de texto em todas as páginas.
- **Fonte:** https://appsource.microsoft.com/product/office/WA200003437 [busca]
- **Serve:** prova que "publicar em PDF com marca" cabe num suplemento do Word.
- **Não serve:** a marca é de texto e não guarda em sistema.

## O padrão que todos seguem

- A imagem é cadastrada 1 vez (no perfil, pelo admin ou no modelo) e escolhida na hora de aplicar.
- A posição é relativa à página, nunca em pixel absoluto.
- "Todas as páginas" é uma opção explícita.
- Há prévia no documento real antes de aplicar.
- O tamanho padrão vem da imagem.

## O que nenhum deles faz

- Escolher a imagem, aplicar em todas as páginas e gravar o PDF num registro na mesma tela.
- Fazer isso de dentro do Word: os suplementos levam o documento para fora (assinatura ou OneDrive).
- Posicionar por canto com margem fixa: todos usam coordenada ou arrasto.
- Dar a chancela pessoal e a da empresa no mesmo seletor, fora de um envio para assinatura.

**O que isso muda na proposta:** o plugin manda o documento e o servidor do ENSPACE converte, chancela e salva no item.
Isso cobre o Word para a web e evita a marca d'água do Word, que a pessoa apaga no cabeçalho. O canto fixo do ENSPACE
diverge do padrão de mercado (coordenada); fica, porque é a regra que o produto já usa no fluxo antigo, no módulo de
assinaturas e no Spaceflow.

## Rodada 3 (2026-12-07): inserir a chancela no próprio documento do Word

Pergunta da redatora: dá para chancelar o documento sem gerar PDF e sem salvar num item, inserindo a chancela no
Word? Lido na documentação do Word JavaScript API (Microsoft Learn, 2026-12-07):

| O que o plugin precisa | API | Conjunto | Onde funciona |
|---|---|---|---|
| O cabeçalho e o rodapé de cada seção | `Section.getHeader('Primary')` e `getFooter('Primary')`, que devolvem um `Body` | WordApi 1.1 | Web, Windows e Mac |
| Inserir a imagem | `Body.insertInlinePictureFromBase64` (no corpo do rodapé) | WordApi 1.2 | Web, Windows e Mac |
| Tamanho da imagem | `InlinePicture.width` e `height` | WordApi 1.1 | Web, Windows e Mac |
| Esquerda ou direita | `Paragraph.alignment` (`Left`, `Right`) | WordApi 1.1 | Web, Windows e Mac |
| Imagem flutuante com posição absoluta | `insertPictureFromBase64` com `InsertShapeOptions`, `Word.Shape` | WordApiDesktop 1.2 | Só Windows, Mac e iPad |

Fontes:
- https://learn.microsoft.com/en-us/javascript/api/word/word.section?view=word-js-preview
- https://learn.microsoft.com/en-us/javascript/api/word/word.body?view=word-js-preview
- https://learn.microsoft.com/en-us/javascript/api/word/word.inlinepicture?view=word-js-preview
- https://learn.microsoft.com/en-us/javascript/api/word/word.paragraph?view=word-js-preview
- https://learn.microsoft.com/en-us/javascript/api/word/word.shape?view=word-js-preview
- https://learn.microsoft.com/en-us/javascript/api/requirement-sets/word/word-api-desktop-1.2-requirement-set

O conjunto exato de `Body.insertInlinePictureFromBase64` (1.1 ou 1.2) não foi lido literalmente; os 2 valem nas 3
plataformas.

**O que isso muda na proposta:**
- inserir no Word é possível hoje, em todas as plataformas, pelo cabeçalho (cantos de cima) e pelo rodapé (cantos de
  baixo), alinhado à esquerda ou à direita. O cabeçalho e o rodapé se repetem em todas as páginas;
- o canto não fica a 10 pt da borda como no PDF: fica na margem do cabeçalho ou do rodapé do documento. Posição
  absoluta só no Word para Windows e Mac;
- a chancela inserida no Word é editável: a pessoa pode mover ou apagar. No PDF, não;
- o plugin lê a chancela do membro pela API de membros (`custom_seal` exposto no external, `en-workspaces`).
