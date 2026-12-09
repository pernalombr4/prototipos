# Épico: Credencial Token com renovação

**O que é:** um tipo novo de credencial, "Token com renovação", para API que entrega um token que expira. A credencial guarda como fazer o login na API; o ENSPACE obtém o token, usa enquanto ele vale e pede outro quando vence ou quando a API responde 401. Quem cuida das credenciais vê na lista até quando o token vale ou quando falhou, e a execução do fluxo diz o que a credencial fez.

**Onde vale:** a janela Nova Credencial e a lista da tela Configurações › Integrações › Credenciais; o campo Credencial do nó Requisição HTTP do Spaceflow; o painel do nó na execução.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, aprovado em 09/12/2026. Na barra de baixo, "Proposta" e "Credenciais" abrem a tela de credenciais, e "Simular falha no login" troca o resultado de "Testar o login"; "Execução" e a lista de cenários mostram a renovação e os 2 erros do token. Os textos em português, inglês e espanhol estão no alternador de idioma do protótipo. A barra de baixo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** login com aprovação no celular ou outro login feito em tela, que a API não oferece; OAuth 2.0 com tela de autorização; os tipos de credencial que já existem, que ficam como estão.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Criar a credencial](parte-1-criar-a-credencial.md) | O tipo "Token com renovação" na janela Nova Credencial, com o login, a validade, o envio do token e "Testar o login" | | Sem a credencial salva, não há o que renovar |
| [2. Renovação na execução](parte-2-renovacao-na-execucao.md) | O nó HTTP usa o token, renova quando precisa, registra nos logs do nó e para com erro claro | 1 | É o que faz a credencial funcionar no fluxo |
| [3. Coluna Token na lista](parte-3-coluna-token.md) | A coluna Token na lista de credenciais, com até quando vale ou quando falhou | 1, 2 | Mostra o estado que as renovações deixam |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O corpo do login de uma credencial Token com renovação e o token obtido ficam cifrados, como o valor das outras credenciais. Ninguém vê o conteúdo depois de salvar. | Ao editar a credencial "API do tribunal", a senha do corpo do login aparece mascarada. | Obrigatório |
| RN902 | Um token novo é pedido 1 minuto antes de o token vencer e quando a API responde 401 Unauthorized. Se a API recusar também o token novo, o nó para com erro, sem 3ª tentativa. | Token vale até 14:59; a execução das 14:58:30 pede um token novo antes de chamar a API. | Obrigatório |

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
| P901 | A resposta 403 Forbidden também pede um token novo, ou só a 401? | produto | RN902 ganha o 403. |
| P902 | Credencial com URL `http:` manda o token em texto aberto. O ENSPACE bloqueia, avisa ou deixa? | produto e segurança | Novo RF na parte 1 e na parte 2. |
