# Épico: Receber arquivo pelo nó HTTP

**O que é:** o nó Requisição HTTP do Spaceflow passa a receber arquivo na resposta. O "Formato da resposta" ganha "Automático (pelo tipo da resposta)", que decide pelo tipo que a API informa. O arquivo recebido fica guardado no workspace, e os nós seguintes o usam: o nó CRUD grava num campo de arquivo do item, e o nó E-mail anexa. A saída do nó traz sempre o código de status, os cabeçalhos e o tipo recebido.

**Onde vale:** a aba Resposta do modal do nó Requisição HTTP, no editor de cada fluxo (Configurações › Estrutura › Spaceflow › um fluxo); a execução do nó, no painel do nó.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, aprovado em 09/12/2026. Na barra de baixo, "Proposta" e "Abrir: receber arquivo" abrem o nó "Baixar certidão do processo"; "Execução" mostra a execução, e a lista de cenários troca entre o sucesso e os erros. Os textos em português, inglês e espanhol estão no alternador de idioma do protótipo. A barra de baixo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** enviar arquivo (épico "Enviar arquivo") e o tipo de credencial "Token com renovação" (épico "Token com renovação").

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Formato da resposta e saída](parte-1-formato-da-resposta.md) | A lista "Formato da resposta" com Automático, Dados e Arquivo, e a saída com status, cabeçalhos e tipo | | Define como o nó lê cada resposta; a parte 2 trata o caso do arquivo |
| [2. Arquivo guardado no workspace](parte-2-arquivo-guardado.md) | O arquivo recebido guardado no workspace, com nome, tipos aceitos e limite, o arquivo na execução e os 2 erros novos | 1 | Precisa do formato da resposta para saber quando a resposta é arquivo |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O tipo da resposta é o content-type que a API informa. A tabela a seguir define como o nó lê a resposta em cada formato. Política: Única. | Linha 4: com "Dados", a API responde `application/pdf`; o nó para com erro. | Obrigatório |

| Linha | Formato da resposta | Tipo da resposta | Como o nó lê |
|---|---|---|---|
| 1 | Automático | JSON | dados, pelo Schema de Saída |
| 2 | Automático | PDF, imagem, planilha ou outro documento | arquivo, guardado no workspace |
| 3 | Automático | outro tipo | texto |
| 4 | Dados | arquivo | erro: o nó para e nada é guardado |
| 5 | Dados | JSON ou outro tipo | dados ou texto, como hoje |
| 6 | Arquivo | um dos Tipos aceitos | arquivo, guardado no workspace |
| 7 | Arquivo | fora dos Tipos aceitos | erro "A resposta não é um arquivo" |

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
| P901 | Qual a lista fechada de tipos que contam como documento na linha 2 da RN901? | time técnico | A RN901 ganha a lista. |
| P902 | Uma resposta de texto com `content-disposition: attachment` (um CSV, por exemplo) conta como arquivo no Automático? | produto e time técnico | Nova linha na RN901. |
| P903 | Quando a API responde um JSON com o endereço do arquivo, e não o arquivo, o nó baixa o arquivo desse endereço e o guarda no workspace? | produto | Nova opção no Formato da resposta, com o campo onde está o endereço. |
