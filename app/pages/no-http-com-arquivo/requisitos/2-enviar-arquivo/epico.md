# Épico: Enviar arquivo pelo nó HTTP

**O que é:** o nó Requisição HTTP do Spaceflow passa a enviar arquivo para uma API externa. O Corpo ganha o "Formato do corpo", com JSON, "Formulário com arquivos (multipart/form-data)" e "Arquivo único", e o arquivo se escolhe numa lista com os campos de arquivo do item e os arquivos que outros nós do fluxo geraram. O formato define o content-type da requisição.

**Onde vale:** o acordeão Corpo da aba Requisição do modal do nó Requisição HTTP, no editor de cada fluxo (Configurações › Estrutura › Spaceflow › um fluxo); a execução do nó.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, aprovado em 09/12/2026. Na barra de baixo, "Proposta" e "Abrir: enviar arquivo" abrem o nó "Protocolar petição", que envia 1 texto e 2 arquivos. Os textos em português, inglês e espanhol estão no alternador de idioma do protótipo. A barra de baixo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** receber arquivo na resposta (épico "Receber arquivo"), o tipo de credencial "Token com renovação" (épico "Token com renovação") e o formulário simples (x-www-form-urlencoded).

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Formato do corpo e lista de arquivos](parte-1-formato-do-corpo.md) | A lista "Formato do corpo", a regra do content-type e a lista de arquivos do fluxo | | É a base: as partes 2 e 3 são opções desta lista e usam a lista de arquivos |
| [2. Formulário com arquivos](parte-2-formulario-com-arquivos.md) | As linhas de texto e de arquivo e o envio em multipart/form-data | 1 | É o formato de envio de arquivo da maioria das APIs |
| [3. Arquivo único](parte-3-arquivo-unico.md) | O arquivo como corpo inteiro, com o Tipo do conteúdo | 1 | Caso menos comum; independe da parte 2 |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O arquivo enviado pelo nó é um arquivo do workspace: o de um campo de arquivo do item ou o que um nó anterior do fluxo gerou. Um caminho digitado à mão não é aceito. | No nó "Protocolar petição", o arquivo é o campo "Petição inicial" do item. | Obrigatório |
| RN902 | Com "Formulário com arquivos" ou "Arquivo único", o formato do corpo define o content-type da requisição, e um content-type escrito nos Cabeçalhos não vale. | Cabeçalho `content-type: application/json` salvo antes; com "Formulário com arquivos", a requisição sai com `multipart/form-data` e o separador. | Obrigatório |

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
| P901 | Qual o limite de tamanho do arquivo enviado? O protótipo diz 50 MB, o valor da configuração do admin, que hoje não é aplicada no envio. | produto e time técnico | Novo RF de erro para arquivo acima do limite. |
| P902 | O que acontece na execução quando o campo de arquivo do item está vazio ou o nó que gera o arquivo não rodou? | produto | Novo RF de erro: o nó para com a mensagem, ou envia sem a parte. |
