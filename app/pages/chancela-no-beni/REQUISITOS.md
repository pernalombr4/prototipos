# Requisitos: Chancela de quem conversa pelo BENI

**Problema:** quem conversa com o BENI não consegue chancelar um documento. O BENI gera o PDF, mas não lê a chancela
do membro nem aplica imagem em PDF. Hoje a chancela só entra pela tarefa de chancela do fluxo antigo da categoria, pelo
campo PDF com chancela e pelo nó de Assinatura eletrônica do Spaceflow.

**Proposta:** o BENI ganha uma ferramenta que aplica, na posição escolhida de cada página de um PDF, a chancela que Gestão de
Membros guarda para o membro que está conversando. A pessoa pede na conversa, o BENI confirma o arquivo, a posição e o
tamanho, aplica e devolve o link do PDF chancelado. O BENI só usa a chancela de quem conversa.

**Depende de:** o card [Chancela no centro superior e no centro inferior da página](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEBCE9AE2B032C42408C05FA66AEDAB), que leva as posições centrais à aplicação da chancela no PDF.

**Onde vale:** o chat do BENI, flutuante e em tela cheia (Assistente de IA › Chat); o Filtro de ferramentas do cadastro
dos agentes de IA (Configurações › Agentes de IA).

**Protótipo:** não há. A conversa usa o que o chat já mostra: a mensagem do BENI, o link do arquivo e a chamada de
ferramenta.

**Fora do escopo:** gravar o PDF chancelado num campo do item; o cartão de confirmação com botões antes de ferramenta
que grava, que é de outra demanda e vale para toda ferramenta; o cadastro da chancela em Gestão de Membros, que já
existe.

**Relevância:** Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes.
Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | A chancela aplicada pelo BENI só pode ser a que Gestão de Membros guarda para o membro que está conversando. | Rafaela Montes pede a chancela do Otávio Prado: o BENI recusa. | Obrigatório |
| RN002 | A chancela só se aplica a arquivo em PDF. Um documento Word (DOCX, DOC, ODT ou RTF) é convertido em PDF antes, e o arquivo chancelado sai em PDF. | Um contrato em DOCX sai como PDF chancelado. | Obrigatório |
| RN003 | A chancela é aplicada na posição escolhida de cada página do arquivo. | Um PDF de 3 páginas recebe a chancela nas 3. | Obrigatório |
| RN004 | A posição é o canto inferior direito, a não ser que a pessoa peça outra: canto superior esquerdo, centro superior, canto superior direito, canto inferior esquerdo ou centro inferior. | "Ponha no canto superior esquerdo" aplica a chancela nesse canto; "centralize no pé da página" aplica no centro inferior. | Obrigatório |
| RN005 | O tamanho da chancela é o que Gestão de Membros guarda para o membro: no Automático, o da imagem, até 80 por 80 pontos; no Personalizado, a largura e a altura cadastradas. A pessoa pode pedir outra largura e outra altura, cada uma de 1 a 80. | Membro com Personalizado 60 por 40 recebe a chancela em 60 por 40. | Obrigatório |
| RN006 | O BENI só aplica a chancela depois de a pessoa confirmar, na conversa, o arquivo, a posição e o tamanho. | A pessoa responde "pode aplicar"; só então o PDF é gerado. | Obrigatório |
| RN007 | Uma chancela que não pode ser aplicada interrompe a ação com o motivo, e o arquivo só sai com a chancela. | Membro sem chancela cadastrada: o BENI diz o motivo e não devolve arquivo. | Obrigatório |
| RN008 | O arquivo de origem não muda: a chancela gera um arquivo novo. | O anexo `contrato.pdf` continua sem chancela na conversa. | Obrigatório |
| RN009 | A chancela só se aplica numa conversa com um membro. Um agente executado por fluxo do Spaceflow ou sem membro não aplica a chancela. | Um nó de agente de IA num fluxo pede a chancela: a ação para com o motivo. | Obrigatório |
| RN010 | A imagem da chancela não sai para a conversa: só o PDF chancelado sai. | A resposta do BENI e a chamada de ferramenta não mostram a imagem nem o endereço dela. | Obrigatório |

## Pedir a chancela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | Quando a pessoa pede na conversa a chancela num arquivo, o BENI deve aceitar o arquivo anexado na conversa, o arquivo de um campo de um item que a pessoa pode ver e o arquivo que o BENI gerou na mesma conversa. | Exemplo: "Gere a declaração em PDF e aplique a minha chancela" gera o PDF e segue para a confirmação. | Essencial | Obrigatório |
| RF002 | Antes de aplicar, o BENI deve dizer o nome do arquivo, o número de páginas, a posição e o tamanho, e pedir a confirmação (RN006). | Exemplo: "Vou aplicar a sua chancela em contrato.pdf (3 páginas), no canto inferior direito, no tamanho cadastrado em Gestão de Membros. Posso aplicar?". | Essencial | Obrigatório |
| RF003 | Quando a pessoa pede outra posição ou outro tamanho, o BENI deve repetir a confirmação com o valor pedido (RN004, RN005). | Exemplo: "Use 50 por 50" muda a confirmação para "no tamanho 50 por 50"; "No centro de cima" muda para "no centro superior". | Importante | Desejável |
| RF004 | Se a pessoa pede largura ou altura fora de 1 a 80, o BENI deve dizer o limite e pedir outro valor (RN005). | Exemplo: "Use 120 de largura" recebe a resposta com o limite de 80. | Desejável | Desejável |
| RF005 | Se a pessoa pede a chancela de outro membro, o BENI deve recusar e dizer que só aplica a chancela de quem está conversando (RN001). | Exemplo: "Aplique a chancela do Otávio" não gera arquivo. | Essencial | Obrigatório |
| RF006 | No modo Planejamento, o BENI deve responder que a chancela pede o modo Padrão, sem aplicar a chancela. | Exemplo: com Planejamento ligado, o pedido não gera arquivo. | Importante | Obrigatório |

## Aplicar e devolver (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF007 | Quando a pessoa confirma, a ferramenta deve aplicar a chancela do membro que conversa em cada página, na posição e no tamanho confirmados (RN001, RN003). | Exemplo: Rafaela Montes confirma; o PDF de 3 páginas sai com a chancela dela nas 3, no canto inferior direito. | Essencial | Obrigatório |
| RF008 | Quando o arquivo é um documento Word, a ferramenta deve converter o arquivo em PDF antes de aplicar a chancela (RN002). | Exemplo: uma proposta em DOCX sai como PDF chancelado, com o mesmo número de páginas da conversão. | Essencial | Obrigatório |
| RF009 | Depois de aplicar, o BENI deve devolver na conversa o link do PDF chancelado, com o nome do arquivo de origem seguido de "-chancelado", e a data até quando o link vale, como no documento que o BENI gera (RN008). | Exemplo: "contrato-chancelado.pdf", com "Link válido até 12/12/2026". | Importante | Obrigatório |

## Quando não dá (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF010 | Se quem conversa não tem chancela cadastrada no workspace, o BENI deve responder "Você não tem chancela cadastrada neste workspace. Peça a quem administra o workspace para cadastrar a sua chancela em Gestão de Membros." e não devolver arquivo (RN007). | Exemplo: Otávio Prado, sem chancela, pede a chancela; recebe a mensagem e nenhum link. | Essencial | Obrigatório |
| RF011 | Se a imagem da chancela não pode ser lida, o BENI deve dizer que a imagem da chancela não foi encontrada e pedir o novo cadastro da imagem em Gestão de Membros (RN007). | Exemplo: imagem apagada; a resposta diz o motivo e não traz link. | Importante | Obrigatório |
| RF012 | Se o arquivo não é PDF nem documento Word, o BENI deve recusar e dizer os formatos aceitos (RN002). | Exemplo: `planilha.xlsx` recebe a resposta com PDF, DOCX, DOC, ODT e RTF. | Importante | Obrigatório |
| RF013 | Se o arquivo está num item que a pessoa não pode ver, o BENI deve recusar com a mensagem de permissão do chat. | Exemplo: arquivo de um item de categoria sem acesso; nenhum arquivo sai. | Essencial | Obrigatório |
| RF014 | Se a ferramenta é chamada sem membro na conversa, a ação deve parar e dizer que a chancela precisa de um membro (RN009). | Exemplo: agente de IA num fluxo do Spaceflow; a execução mostra o motivo. | Importante | Obrigatório |

## Agentes de IA (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF015 | O Filtro de ferramentas do cadastro do agente de IA deve listar a ferramenta de chancela entre as que gravam. | A ferramenta aparece na lista e, marcada, fica disponível no chat com o agente. | Desejável | Desejável |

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

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P001 | O PDF chancelado também deve poder ser gravado num campo de arquivo do item, ao lado do original, como faz a tarefa de chancela do fluxo antigo? | produto | Entra um grupo de RF para gravar no campo. |
| P002 | A pessoa pode chancelar vários arquivos com um pedido só? | produto | O RF002 confirma a lista de arquivos de uma vez. |
| P003 | Quando existir o cartão de confirmação antes de ferramenta que grava, a confirmação da chancela passa para ele? | produto | O RF002 e o RF003 deixam de ser texto da conversa. |
| S001 | Suposição: o tamanho que Gestão de Membros guarda para cada membro está disponível para a ferramenta, como o tamanho que o modal do membro grava hoje. | time técnico | A RN005 passa a usar o tamanho Automático quando o membro não tem tamanho guardado. |
