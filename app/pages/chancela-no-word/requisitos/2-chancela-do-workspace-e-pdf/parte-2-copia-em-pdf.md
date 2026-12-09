# 2. Cópia em PDF

**Objetivo:** a pessoa chancela uma cópia do documento em PDF, sem mudar o documento aberto, e baixa o PDF chancelado ou salva num item.

**Depende de:** o card [Chancela no centro superior e no centro inferior da página](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEBCE9AE2B032C42408C05FA66AEDAB), que leva as posições centrais à aplicação da chancela no PDF.

**Onde vale:** a barra do documento; a camada "Chancelar documento"; o serviço do ENSPACE que converte e chancela o documento.

**Protótipo:** https://pernalombr4.github.io/prototipos/chancela-no-word/, "Chancelar" com Onde aplicar "Numa cópia em PDF".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN601 | A cópia em PDF é convertida e chancelada no ENSPACE, a partir do documento aberto naquela hora. O documento aberto não muda. | Depois de gerar o PDF, o documento do Word continua sem chancela. | Obrigatório |
| RN602 | Na cópia em PDF, a chancela de "Todas as páginas" entra na posição escolhida de cada página, e a de "Somente a última página" entra só na posição escolhida da última página. | Um PDF de 3 páginas com "Somente a última página" e Inferior direito recebe a chancela só no canto inferior direito da página 3. | Obrigatório |

## Onde aplicar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF601 | O botão "Chancelar" da barra do documento deve ter o "?" com "Insere a chancela no documento do Word ou numa cópia em PDF. Salvar em um item é opcional.". | O "?" mostra o texto. | Desejável | Desejável |
| RF602 | A camada "Chancelar documento" deve mostrar a descrição "A chancela entra no documento aberto ou numa cópia em PDF. Salvar em um item é opcional.". | A descrição aparece abaixo do título. | Importante | Desejável |
| RF603 | A seção Chancela deve começar pelo campo "Onde aplicar", com o "?" "No documento do Word, a chancela entra no cabeçalho, no rodapé ou depois do último parágrafo. Numa cópia em PDF, o documento aberto não muda.", e as opções "No documento do Word", marcada ao abrir a camada, com a ajuda "Insere a imagem no documento aberto. Desfazer (Ctrl+Z) retira a chancela.", e "Numa cópia em PDF", com a ajuda "Converte uma cópia para PDF e aplica a chancela nas páginas escolhidas. O documento aberto não muda." (RN601). | As 2 opções aparecem, cada uma com o "?". | Essencial | Obrigatório |
| RF604 | Com "Numa cópia em PDF", o campo "Posição da chancela" deve oferecer as 6 posições, Superior esquerdo, Superior central, Superior direito, Inferior esquerdo, Inferior central e Inferior direito, com a instrução "Lugar de cada página onde a chancela é aplicada.", ou "Lugar da última página onde a chancela é aplicada." com "Somente a última página" (RN602). | Exemplo: com "Somente a última página", as 6 posições continuam na lista. | Essencial | Obrigatório |
| RF605 | Com "Numa cópia em PDF" e "Somente a última página", a prévia deve aparecer só na posição escolhida da última página. | Exemplo: num documento de 3 páginas, só a página 3 mostra a prévia, no canto inferior direito. | Importante | Desejável |

## O PDF baixado (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF606 | Com "Numa cópia em PDF" e a chave "Salvar em um item" desligada, a seção "Depois de chancelar" deve mostrar "Sem salvar em um item, o PDF chancelado é baixado no computador." e o campo "Nome do arquivo", obrigatório, com a extensão ".pdf" e a ajuda "O nome do PDF baixado. A extensão entra sozinha.". | O aviso e o campo aparecem abaixo da chave. | Essencial | Obrigatório |
| RF607 | O botão "Gerar PDF chancelado" deve gerar a cópia em PDF com a chancela (RN601, RN602) e baixar o arquivo no computador, com o nome informado. | Exemplo: `Contrato de prestação de serviços.pdf` é baixado com a chancela em cada página. | Essencial | Obrigatório |
| RF608 | Enquanto o PDF é gerado, o botão deve mostrar o carregamento com "Convertendo para PDF e aplicando a chancela...", e os campos ficam desligados. | Os campos não mudam durante a geração. | Importante | Obrigatório |
| RF609 | Depois de gerar, a camada deve mostrar o título "PDF chancelado gerado", "<n> páginas com a <chancela> <na posição>." ou, com "Somente a última página", "Última página com a <chancela> <na posição>.", com <na posição> "no canto <canto>", "no centro superior" ou "no centro inferior", "<arquivo> foi baixado no computador.", o arquivo com as páginas e os botões "Abrir o PDF" e "Voltar ao documento". | Exemplo: "Última página com a chancela Jurídico Aurora no canto inferior direito.". | Essencial | Obrigatório |

## O PDF salvo num item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF610 | Com "Numa cópia em PDF" e a chave "Salvar em um item" ligada, o botão deve ser "Chancelar e salvar em um item", que gera a cópia em PDF com a chancela e a salva no campo escolhido do item escolhido. | Exemplo: `Contrato de prestação de serviços.pdf` aparece no campo "Contrato chancelado" do CTR-0201, com a chancela. | Essencial | Obrigatório |
| RF611 | Depois de chancelar e salvar, a camada deve mostrar o título "Documento chancelado", o texto das páginas chanceladas, "<arquivo> foi salvo em <referência>, no campo <campo>." e o botão "Ver o item no ENSPACE". | Exemplo: "3 páginas com a sua chancela no canto inferior direito." e "Contrato de prestação de serviços.pdf foi salvo em CTR-0201, no campo Contrato chancelado.". | Essencial | Obrigatório |

## Erros (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF612 | Se a chancela deixou de existir ou a imagem não pode ser lida, a camada deve mostrar "A chancela não foi aplicada." com o motivo e "O PDF não foi salvo no item." quando salvava, ou "O PDF não foi gerado." quando baixava, e o botão "Tentar de novo" (RN954). | Exemplo: "A sua chancela não existe mais em Configurações › Chancelas. O PDF não foi gerado.". | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI601 | Rota nova do ENSPACE, <a definir> | Deve receber o documento do Word em DOCX e a configuração da chancela (tipo, chancela do cadastro, páginas, posição e tamanho), converter para PDF, aplicar a chancela e devolver o PDF, ou salvar o PDF no campo de anexos do item informado. Também serve à parte 3. PDF em Salvar em um item, com a chancela desligada. Hoje a conversão e a chancela só existem dentro da tarefa "Gerar documento", do envelope de assinatura e do envio de arquivo ao campo. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S601 | Suposição: o plugin envia o documento aberto em DOCX, porque o Word para a web só entrega o documento nesse formato ao suplemento. | time técnico | A RI601. |
| P601 | O limite de tamanho do documento enviado para conversão: qual é? | time técnico | A RI601 e o erro de documento grande. |
