# Épico: Nó HTTP mais claro, com o que já existe

**O que é:** no nó Requisição HTTP do Spaceflow, as abas "JSON" e "Construtor de JSON" do Corpo passam a ser "Como montar o JSON", com "Preencher campos" ou "Escrever o JSON". O campo Credencial mostra o tipo de cada credencial pelo nome e diz o que a credencial escolhida faz. Tudo usa o que o produto já tem: só a tela muda.

**Onde vale:** o modal do nó Requisição HTTP, no editor de cada fluxo (Configurações › Estrutura › Spaceflow › um fluxo); a coluna Tipo da tela Configurações › Integrações › Credenciais.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, aprovado em 09/12/2026. Na barra de baixo, "Proposta" mostra a mudança e "Como é hoje", o develop; "Abrir: enviar arquivo" abre o nó. Os textos em português, inglês e espanhol estão no alternador de idioma do protótipo. A barra de baixo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** o que pede back-end novo, que fica nos épicos "Enviar arquivo", "Receber arquivo" e "Token com renovação": o Formato do corpo, o Formato da resposta, o tipo de credencial "Token com renovação" e os erros novos. Também ficam de fora Método, URL, Timeout, Parâmetros de Consulta, Cabeçalhos e o Schema de Saída.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Como montar o JSON](parte-1-como-montar-o-json.md) | "Preencher campos" e "Escrever o JSON" no lugar das abas, com a frase de cada opção | | O corpo é a parte do nó que os épicos de arquivo vão mudar |
| [2. Credencial pelo nome do tipo](parte-2-credencial-pelo-nome-do-tipo.md) | O tipo pelo nome no campo Credencial e na tela de Credenciais, a frase do que a credencial faz e "Gerenciar credenciais" | | Independe da parte 1; o épico "Token com renovação" usa o mesmo campo |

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
