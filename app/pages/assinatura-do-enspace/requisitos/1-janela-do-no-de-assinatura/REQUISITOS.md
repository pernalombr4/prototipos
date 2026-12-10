# Requisitos: Janela do nó Assinatura eletrônica com termos técnicos e seleção única

**Objetivo:** quem configura o nó Assinatura eletrônica no Spaceflow lê os termos técnicos de cada campo e escolhe a origem do documento e dos signatários numa lista de seleção única, com a explicação de cada opção no "?". Vale para os 5 provedores de hoje.

**Onde vale:** Spaceflows › editor do fluxo › janela do nó Assinatura eletrônica, para ClickSign, Certisign, D4Sign, DocuSign e Adobe Acrobat Sign.

**Protótipo:** https://pernalombr4.github.io/prototipos/assinatura-do-enspace/, aprovado em 10/12/2026. Para abrir a janela do nó: "Ir para" › "Nó do Spaceflow com a EnspaceSign". O protótipo abre com a EnspaceSign escolhida; os campos deste documento são os mesmos com qualquer provedor. Os textos nos 3 idiomas estão no controle "Idioma" da barra de baixo. A barra de baixo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** a EnspaceSign e os campos que só ela tem (épico "EnspaceSign: assinatura eletrônica própria"); o mecanismo dos signatários, que continua o de hoje (os signatários cadastrados no nó e as linhas do repetidor somam, e o caminho do repetidor sai dos subcampos arrastados); os avisos de repetidores diferentes e de campo solto; "Se alguém recusar", que já é seleção única.

**Relevância:** Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## Origem do documento (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | O campo "Origem do documento" deve ser uma lista de seleção única com as opções "Documento do fluxo" e "Arquivo fixo", no lugar dos 2 cartões de hoje. | Exemplo: abrir a lista mostra as 2 opções; escolher "Arquivo fixo" mostra a área de envio do arquivo, como hoje. | Importante | Obrigatório |
| RF002 | Cada opção da lista de "Origem do documento" deve ter à direita o ícone "?", que mostra a descrição da opção ao passar o mouse. | Exemplo: o "?" de "Arquivo fixo" mostra "Anexe um único arquivo usado em toda execução." | Importante | Obrigatório |

## Origem dos signatários (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF003 | O campo "Quem vai participar" deve se chamar "Origem dos signatários". | A janela mostra "Origem dos signatários" na seção Signatários; o texto "Quem vai participar" não aparece. | Essencial | Obrigatório |
| RF004 | A ajuda abaixo de "Origem dos signatários" deve ser "Define de onde vêm os signatários do envelope: cadastrados neste nó, das linhas de um campo Repetidor ou das duas origens." | O texto aparece abaixo do campo. | Importante | Obrigatório |
| RF005 | "Origem dos signatários" deve ser uma lista de seleção única com as opções "Cadastrados no nó", "Campo Repetidor" e "Cadastrados no nó e campo Repetidor", no lugar dos 3 cartões. | As opções substituem, na ordem, "Signatários fixos", "Lista do fluxo" e "Fixos + lista". | Essencial | Obrigatório |
| RF006 | Cada opção da lista de "Origem dos signatários" deve ter à direita o ícone "?", que mostra a descrição da opção ao passar o mouse. | Exemplo: o "?" de "Campo Repetidor" mostra "Gera 1 signatário para cada linha de um campo Repetidor recebido como variável, como o do item da categoria ou o de um formulário anterior." | Importante | Obrigatório |
| RF007 | Cada opção de "Origem dos signatários" deve mostrar os mesmos blocos que a opção correspondente mostra hoje. | "Cadastrados no nó" mostra só Signatários; "Campo Repetidor" mostra só o bloco do repetidor; "Cadastrados no nó e campo Repetidor" mostra os 2. | Essencial | Obrigatório |
| RF008 | Ao abrir um nó salvo antes da mudança, "Origem dos signatários" deve mostrar a opção que corresponde ao que o nó já grava. | Exemplo: nó salvo com "Fixos + lista" abre com "Cadastrados no nó e campo Repetidor" e os 2 blocos preenchidos. | Essencial | Obrigatório |

## Campo Repetidor (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF009 | O bloco "Lista de signatários" deve se chamar "Campo Repetidor". | A janela mostra "Campo Repetidor" acima das chaves de nome, e-mail, papel e ordem. | Essencial | Obrigatório |
| RF010 | A ajuda do bloco "Campo Repetidor" deve ser "Arraste os subcampos de um mesmo campo Repetidor. Nome e e-mail são obrigatórios; papel e ordem são opcionais." | O texto aparece abaixo do bloco. | Importante | Obrigatório |
| RF011 | A ajuda de "Chave do nome", "Chave do e-mail" e "Chave da ordem" deve ser "Arraste o subcampo de dentro do repetidor." | Cada uma das 3 chaves mostra o texto; hoje a ajuda diz "campo". | Desejável | Desejável |

## Restrições (RS)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RS001 | Os rótulos, as ajudas e as opções deste documento devem ser os mesmos para cada provedor do nó. Imposta por: produtos, em 10/12/2026 ("manter o padrão entre a configuração dos outros assinadores"). | Trocar o provedor na janela não muda nenhum rótulo, ajuda ou opção destas seções. | Essencial | Obrigatório |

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
