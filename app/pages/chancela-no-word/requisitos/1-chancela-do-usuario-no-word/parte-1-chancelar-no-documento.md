# 1. Chancelar no documento do Word

**Objetivo:** a pessoa insere a própria chancela no documento aberto no Word, na posição escolhida de todas as páginas ou depois do último parágrafo, sem sair do Word e sem gerar outro arquivo.

**Onde vale:** o pé do painel do ENSPACE no Word, em todas as abas; a camada "Chancelar documento", que abre por cima das abas; as páginas do documento aberto.

**Protótipo:** https://pernalombr4.github.io/prototipos/chancela-no-word/, botão "Chancelar" no pé do painel.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | No documento do Word, a chancela de uma posição de cima entra no cabeçalho, e a de uma posição de baixo entra no rodapé, alinhada à esquerda, ao centro ou à direita. O cabeçalho e o rodapé repetem em cada página da seção. | Inferior direito põe a chancela no rodapé, à direita, em cada página; Superior central põe a chancela no cabeçalho, centralizada. | Obrigatório |
| RN002 | No documento do Word, a chancela de "Somente a última página" entra logo abaixo do último parágrafo do documento, à esquerda, centralizada ou à direita, como uma assinatura. | Num contrato de 3 páginas, a chancela entra na página 3, abaixo da última linha do texto. | Obrigatório |
| RN003 | Até o épico "Chancela do workspace e PDF no Word" trazer o tamanho definido para o membro, a chancela do usuário entra no tamanho da imagem, até 80 por 80 pontos. | Uma imagem de 200 por 100 pixels entra reduzida para caber em 80 por 80 pontos, sem distorcer. | Obrigatório |

## A barra do documento (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | O painel deve mostrar, no pé, fora das abas, a barra do documento com o nome do documento aberto, o número de páginas e o botão "Chancelar". | A barra aparece nas abas Assistentes (IA), Templates e Tarefas. | Essencial | Obrigatório |
| RF003 | O clique em "Chancelar" deve abrir a camada "Chancelar documento" por cima das abas, com o botão "Voltar" e o nome e as páginas do documento. | "Voltar" fecha a camada e mostra a aba que estava aberta. | Essencial | Obrigatório |

## A chancela do usuário (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF004 | Com a chancela do usuário cadastrada (RN901), a seção Chancela deve mostrar a miniatura da chancela, "Sua chancela · <nome do membro>" e "Cadastrada em Configurações › Chancelas". | Exemplo: Rafaela Montes vê a chancela dela e "Sua chancela · Rafaela Montes". | Essencial | Obrigatório |
| RF005 | Se o membro não tem chancela cadastrada, a seção deve mostrar o aviso "Você não tem chancela cadastrada." com "Peça a quem administra o workspace para cadastrar a sua chancela em Configurações › Chancelas.", e o botão de inserir fica desligado. | Exemplo: Otávio Prado vê o aviso, e "Inserir chancela no documento" não pode ser clicado. | Essencial | Obrigatório |
| RF006 | O campo "Páginas" deve oferecer "Todas as páginas", marcada ao abrir a camada, com a ajuda "A chancela entra no mesmo lugar de cada página.", e "Somente a última página", com a ajuda "A chancela entra só na última página do documento, como uma assinatura." (RN002). | As 2 opções aparecem, cada uma com o "?". | Essencial | Obrigatório |
| RF007 | Com "Somente a última página", o campo "Páginas" deve mostrar a instrução "No Word, a chancela da última página entra depois do último parágrafo, como uma assinatura.". | A instrução aparece só com essa opção. | Importante | Desejável |
| RF008 | Com "Todas as páginas", o campo "Posição da chancela" deve oferecer 6 posições, nesta ordem: Superior esquerdo, Superior central, Superior direito, Inferior esquerdo, Inferior central e Inferior direito, com Inferior direito marcado ao abrir a camada e a instrução "No Word, as posições de cima ficam no cabeçalho e as de baixo no rodapé, alinhadas à esquerda, ao centro ou à direita." (RN001). | A camada nova mostra "Inferior direito", e a lista tem Superior central e Inferior central. | Essencial | Obrigatório |
| RF009 | Com "Somente a última página", o campo "Posição da chancela" deve oferecer só "À esquerda, depois do texto", "Centralizada, depois do texto" e "À direita, depois do texto", com a instrução "O lado da chancela, logo abaixo do último parágrafo." (RN002). | As 3 opções aparecem no lugar das 6 posições. | Essencial | Obrigatório |
| RF010 | Ao trocar de "Todas as páginas" para "Somente a última página", a posição deve passar para o lado da posição escolhida: uma posição da direita vira "À direita, depois do texto", uma central vira "Centralizada, depois do texto", e uma da esquerda vira "À esquerda, depois do texto". | Exemplo: Superior esquerdo vira "À esquerda, depois do texto"; Superior central vira "Centralizada, depois do texto". | Importante | Desejável |

## A prévia nas páginas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF011 | Enquanto a camada está aberta, as páginas do documento devem mostrar a prévia da chancela, com contorno tracejado e o rótulo "Prévia da chancela", na posição e nas páginas escolhidas, sem alterar o documento. | Exemplo: com Inferior direito, cada página mostra a prévia no rodapé, à direita; fechar a camada tira a prévia. | Importante | Desejável |
| RF012 | Com "Somente a última página", a prévia deve aparecer só na última página, logo abaixo do último parágrafo, do lado escolhido. | Exemplo: num documento de 3 páginas, só a página 3 mostra a prévia. | Importante | Desejável |
| RF013 | Ao mudar as páginas ou a posição, o documento deve rolar até a prévia. | Exemplo: escolher Inferior esquerdo rola até o rodapé da 1ª página. | Desejável | Opcional |
| RF014 | A camada deve mostrar, abaixo dos campos, "Mostra a chancela nas páginas do documento. A prévia não altera o documento.". | O texto aparece abaixo da posição. | Desejável | Desejável |

## Inserir e o resultado (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF015 | O botão "Inserir chancela no documento" deve inserir a imagem da chancela do usuário no documento aberto, no lugar escolhido (RN001, RN002), no tamanho da RN003. | Exemplo: com Inferior direito, o rodapé de cada página passa a ter a chancela, à direita. | Essencial | Obrigatório |
| RF016 | Abaixo do botão, a camada deve mostrar "A chancela é uma imagem no documento. Ela não substitui a assinatura eletrônica.". | O texto aparece abaixo do botão. | Importante | Desejável |
| RF017 | Enquanto a chancela é inserida, o botão deve mostrar o carregamento com "Inserindo a chancela no documento...", e os campos ficam desligados. | Os campos não mudam durante a inserção. | Importante | Obrigatório |
| RF018 | Depois de inserir com "Todas as páginas", a camada deve mostrar o título "Chancela inserida no documento" e "<n> páginas com a sua chancela <na posição>, <no cabeçalho ou no rodapé> do Word.", com <na posição> "no canto <canto>", "no centro superior" ou "no centro inferior". | Exemplo: "3 páginas com a sua chancela no canto inferior direito, no rodapé do Word."; "3 páginas com a sua chancela no centro superior, no cabeçalho do Word.". | Essencial | Obrigatório |
| RF019 | Depois de inserir com "Somente a última página", a camada deve mostrar "A sua chancela entrou depois do último parágrafo, <à esquerda, ao centro ou à direita>.". | Exemplo: "A sua chancela entrou depois do último parágrafo, à direita.". | Essencial | Obrigatório |
| RF020 | O resultado deve mostrar "Para retirar a chancela, use Desfazer (Ctrl+Z) no Word." (RN903) e o botão "Voltar ao documento", que fecha a camada. | Ao voltar, as páginas mostram a chancela inserida, sem o contorno da prévia. | Importante | Obrigatório |

## Erros (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF021 | Se a chancela do usuário deixou de existir entre abrir a camada e inserir, ou a imagem não pode ser lida, a camada deve mostrar "A chancela não foi aplicada." com "A sua chancela não existe mais em Configurações › Chancelas. Nada foi inserido no documento." e o botão "Tentar de novo", e o documento não muda. | Exemplo: a chancela de Rafaela Montes é excluída com a camada aberta; inserir mostra o erro, e as páginas continuam sem chancela. | Essencial | Obrigatório |
| RF022 | Com a opção de chancela por membro desligada nas configurações do workspace (RN902), o painel não deve oferecer a chancela do usuário. | Exemplo: com a opção desligada, a camada não mostra "Sua chancela". | Essencial | Obrigatório |

## Não funcionais, restrições e transição (RNF, RS, RT)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RS001 | A inserção da chancela deve funcionar no Word para a web, no Windows e no Mac. Imposta por: produto, que descartou a imagem flutuante no canto exato da página porque o Word para a web não a aceita. | Inserir a chancela nos 3 Words dá o mesmo resultado. | Essencial | Obrigatório |
| RT001 | Até o cadastro de chancelas, do card [\[SPACEFLOW\] MVP: gerar, aprovar e carimbar um PDF](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE883A9CE772AF40C0B246FAAA302FF), entrar no produto, os textos que dizem onde a chancela do usuário está cadastrada devem dizer "Gestão de Membros" no lugar de "Configurações › Chancelas". Critério de fim: o cadastro de chancelas no ar. | Antes do cadastro, o RF004 mostra "Cadastrada em Gestão de Membros". | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P001 | Com a opção de chancela por membro desligada e antes do épico "Chancela do workspace e PDF no Word", não há chancela para oferecer. O botão "Chancelar" some, ou aparece desligado com o motivo? | produto | O RF022 e a barra do documento. |
| S001 | Suposição: o documento com seções diferentes no Word recebe a chancela no cabeçalho ou no rodapé de cada seção. | time técnico | O RF015 nos documentos com mais de 1 seção. |
