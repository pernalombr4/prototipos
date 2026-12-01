# Releases no docs, inscrição por e-mail

**Problema:** quem quer acompanhar as releases do ENSPACE precisa voltar ao docs.enspace.io para saber o que mudou e
o que exige ação; nenhum aviso chega por e-mail.

**Proposta:** a pessoa se inscreve com o e-mail na janela "Acompanhar as releases" da aba Releases, escolhe o que
receber e confirma pelo link que chega no e-mail. O post do mês termina com o convite para a mesma inscrição.

**Onde vale:** a parte "Por e-mail" da janela "Acompanhar as releases", aberta pelo link "Assinar" da aba Releases
(`/<idioma>/releases/docs`), e o fim do post do mês no Blog.

**Protótipo:** https://pernalombr4.github.io/prototipos/releases-no-docs/ (link "Assinar" e o fim do post "Novidades
de dezembro"). Os textos nos 3 idiomas estão na pasta do protótipo:
https://github.com/pernalombr4/prototipos/tree/main/app/pages/releases-no-docs. A barra inferior do protótipo é
ferramenta de revisão e não entra no produto.

**Depende de:** o épico "Releases no docs, changelog por item": a janela "Acompanhar as releases" (parte 4, Feeds RSS)
e o post do mês (parte 5).

**Fora do escopo:** os feeds RSS e o post do mês, que estão no épico "Releases no docs, changelog por item".

**Prioridade e relevância** (entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou
Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar
melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## Por e-mail (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF901 | A janela "Acompanhar as releases" deve ter a parte "Por e-mail", acima de "Por feed RSS", com o campo E-mail e 3 opções de "O que receber": "O post do mês, no dia do lançamento", "O resumo semanal do changelog" e "Só as mudanças que exigem ação, no dia do aviso". | A janela abre com o post do mês e as mudanças que exigem ação marcados. | Essencial | Obrigatório |
| RF902 | Se o e-mail não tem o formato nome@domínio.extensão, o sistema deve mostrar "Informe um e-mail válido." no campo e não inscrever. | "ana@empresa" mostra o aviso. | Essencial | Obrigatório |
| RF903 | Se as 3 opções estão desmarcadas, o sistema deve mostrar "Escolha pelo menos 1 opção." e não inscrever. | Desmarcar as 3 e clicar em "Inscrever" mostra o aviso. | Essencial | Obrigatório |
| RF904 | Quando a pessoa clica em "Inscrever" com o e-mail e 1 opção válidos, o sistema deve enviar o link de confirmação ao e-mail e mostrar "Falta confirmar" e "Enviamos um link de confirmação para <e-mail>." | Com ana@empresa.com.br, a janela mostra "Falta confirmar". | Essencial | Obrigatório |
| RF905 | A inscrição só deve começar a enviar depois que a pessoa abre o link de confirmação. | Sem abrir o link, ana@empresa.com.br não recebe o post do mês. | Essencial | Obrigatório |

## Convite no post do mês (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF906 | O post do mês deve terminar com o convite "Receba o post do mês por e-mail", que abre a janela "Acompanhar as releases". | Clique no convite abre a janela "Acompanhar as releases". | Desejável | Desejável |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI901 | Serviço de envio de e-mail | Deve receber a inscrição (e-mail e opções), mandar o link de confirmação e, depois de confirmada, enviar o que a pessoa escolheu. Serviço: <a definir>. | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Chamada à API | Carregamento no botão "Inscrever" e aviso de erro com "Tentar de novo". |
| Avisos | Cada ação mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P901 | Qual serviço envia os e-mails e guarda as inscrições? | produtos e dev | RI901 e o prazo do card |
| P902 | Como a pessoa cancela a inscrição: link no rodapé de cada e-mail? | produtos | Ganha 1 requisito de cancelamento |
| P903 | O e-mail é dado pessoal: qual texto de consentimento a janela mostra, conforme a LGPD? | jurídico | Ganha 1 linha de consentimento na janela |
