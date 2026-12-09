# Épico: Caixas de E-mail na lista padrão de Configurações

**O que é:** a tela Caixas de E-mail passa a seguir a lista padrão das telas novas de Configurações, como Credenciais e
Logs: barra com busca, tabela com Ações em 1º, filtro e ordenação por coluna e ajuda em cada coluna. O clique na linha
abre a caixa numa gaveta lateral, com o mesmo conteúdo da página da caixa: o resumo, a aba Dados, onde o nome se edita
e salva sozinho, e a aba Histórico. É mudança só de tela: usa as rotas de caixa de e-mail que o produto já tem
(listar, criar, editar e excluir) e as mensagens que a caixa já recebe.

**Onde vale:** Configurações › E-mails › Caixas de E-mail, a gaveta da caixa e a página da caixa.

**Protótipo:** https://pernalombr4.github.io/prototipos/caixas-com-dominio-proprio/, aprovado em 09/12/2026, na tela
"Caixas de E-mail" da barra do protótipo. O protótipo mostra os textos em português, inglês e espanhol, pelo seletor
de idioma.

**Fora do escopo:**
- a coluna Envio, o selo e o menu do remetente padrão, a aba Recebimento e envio e os eventos de domínio no Histórico, que estão no épico "Caixas de e-mail com domínio próprio";
- a Caixa de Triagem, onde chegam os e-mails das caixas, continua como está;
- trocar o endereço de uma caixa.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Lista padrão das caixas](parte-1-lista-padrao-das-caixas.md) | A barra, a tabela com Ações em 1º, o filtro, a ordenação e a ajuda de cada coluna, a paginação e o Deletar | | É a base: a gaveta abre a partir da linha |
| [2. Gaveta e página da caixa](parte-2-gaveta-e-pagina-da-caixa.md) | A caixa aberta pela linha, na gaveta e na página, com o resumo, a aba Dados com o nome salvo sozinho e a aba Histórico | 1 | Abre a partir da lista da parte 1 |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O endereço de uma caixa não se edita: os e-mails e as respostas chegam nesse endereço. Para usar outro endereço, cria-se uma caixa nova. | Na caixa `contratos@`, o campo Endereço fica travado, com o motivo. | Obrigatório |
| RN902 | Só quem tem a permissão de editar caixas de e-mail do workspace edita o nome da caixa, e só quem tem a permissão de excluir deleta a caixa. | Sem a permissão de excluir, o menu Ações da linha não mostra Deletar. | Obrigatório |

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
