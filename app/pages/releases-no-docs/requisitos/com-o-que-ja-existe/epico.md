# Épico: Releases no docs, com o que já existe

**Problema:** quem lê a aba Releases do docs.enspace.io vê a data de cada versão 1 dia antes do deploy e no formato
inglês, não consegue mandar a outra pessoa o link de uma versão, e a mudança que exige ação do cliente não tem uma
página que diga o que fazer e até quando.

**Proposta:** a data sai no dia certo e no formato do idioma, com o rótulo minor ou patch; o título da versão copia o
link dela; e cada mudança que exige ação ganha um guia de migração na Referência da aba Docs, escrito em markdown só
com os componentes que o `en-docs` já tem.

**Onde vale:** a aba Releases (`/<idioma>/releases/docs`) e a Referência da aba Docs
(`/<idioma>/docs/reference/migration-guides/<id>`).

**Protótipo:** https://pernalombr4.github.io/prototipos/releases-no-docs/. Os textos nos 3 idiomas e o modelo do guia
(`MODELO-EXIGE-ACAO.md`) estão na pasta do protótipo: https://github.com/pernalombr4/prototipos/tree/main/app/pages/releases-no-docs. A barra inferior do protótipo (versão, estado, tema, idioma, "Por trás") é
ferramenta de revisão e não entra no produto.

**Fora do escopo:** o texto de cada versão na trilha, a versão em breve, o rótulo "Exige ação", o post do mês, o feed
RSS e a inscrição por e-mail. Esses pedem campos novos no conteúdo ou serviço novo e estão nos épicos "Releases no
docs, changelog por item" e "Releases no docs, inscrição por e-mail".

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial,
Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev
faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande
para o ganho.

## As partes

Da mais simples para a mais trabalhosa. As 3 não dependem uma da outra.

| Parte | O que entrega | Por que nesta ordem |
|---|---|---|
| [1. Data e rótulo da versão](parte-1-data-e-rotulo-da-versao.md) | A data no dia certo e no formato do idioma, e o rótulo minor ou patch | Corrige a data errada que está no ar; muda só a página da aba Releases |
| [2. Guias de migração na Referência](parte-2-guias-de-migracao.md) | A pasta "Guias de migração" na Referência e o modelo da página do guia, só com componentes de markdown que o `en-docs` já mostra | Só conteúdo: pasta, `.navigation.yml` e markdown nos 3 idiomas, sem código. O rótulo "Exige ação" do épico "changelog por item" aponta para estas páginas |
| [3. Link da versão e post de lançamento](parte-3-link-da-versao.md) | O título que copia o link da versão, a âncora que rola até a versão e "Ler o post de lançamento" no rodapé | Traz o que o `en-docs` ainda não usa: copiar para a área de transferência, toast e rolagem por âncora. É a base do link por item do épico "changelog por item" |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Avisos | Cada ação mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |
