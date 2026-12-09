# Épico: Chancela no documento

**Problema:** o PDF que o fluxo do Spaceflow gera não recebe chancela. Hoje, a chancela só entra no documento pela tarefa de chancela do fluxo antigo da categoria, com 1 chancela única por workspace, enviada como arquivo dentro de cada tarefa. Trocar a imagem pede editar cada fluxo, e o workspace que tem 1 chancela por filial, idioma ou área não tem onde guardar as outras.

**Proposta:** o workspace ganha o cadastro de chancelas, em Configurações › Chancelas, com nome, descrição e imagem. O nó "Gerar documento" ganha a seção Chancela, que aplica uma chancela no PDF gerado: uma chancela do cadastro, escolhida no nó; a chancela do cadastro cujo nome vem de uma variável do item; ou a chancela do membro que disparou o fluxo. O cadastro reúne as chancelas do workspace e as dos membros, e o botão Chancela do modal do membro, em Gestão de Membros, grava no mesmo cadastro. A chancela entra na posição escolhida (um dos 4 cantos, o centro superior ou o centro inferior) de todas as páginas ou somente da última, como uma assinatura. O nó guarda a chancela do cadastro, e não o arquivo: trocar a imagem no cadastro vale para todos os fluxos que a usam.

**Onde vale:** Configurações › Chancelas, item novo no menu, abaixo de Gestão de Membros; o botão Chancela do modal do membro, em Gestão de Membros; seção Chancela do modal "Gerar documento" (Configurações › Estrutura › Spaceflow › um fluxo); a execução do fluxo.

**Depende de:** o épico "Gerar documento no Spaceflow": o nó, o formulário e o PDF gerado; o card [Chancela no centro superior e no centro inferior da página](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEBCE9AE2B032C42408C05FA66AEDAB), para as posições centrais.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 04/12/2026 e, com o cadastro de chancelas, a chancela por variável e as páginas, e com as chancelas dos membros no cadastro e os filtros da lista, em 07/12/2026. Na barra inferior: o botão "Cadastro de chancelas", os cenários "Automático, com chancela" e "Automático, modelo e chancela por variável", e a chave "Chancela por membro ligada no workspace". Os textos em português, inglês e espanhol estão no alternador de idioma do protótipo. A barra inferior do protótipo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** a chancela de quem revisa e a chancela escolhida por quem revisa, que são do épico "Revisão do documento"; a seção de chancela no modal do nó de Assinatura eletrônica; a tela do modal do membro em Gestão de Membros, que não muda; uma assinatura interna, com assinantes e prova de autoria.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Cadastro de chancelas](parte-1-cadastro-de-chancelas.md) | A tela Configurações › Chancelas, com as chancelas do workspace e as dos membros: a lista, criar, editar, trocar a imagem e excluir; e o botão Chancela do modal do membro gravando no cadastro | | É a base: o nó escolhe a chancela daqui |
| [2. Chancela do workspace no nó](parte-2-chancela-do-workspace.md) | A seção Chancela, com a chancela do cadastro, a posição, o tamanho e as páginas, aplicada no PDF | 1 | É a seção que as partes 3 e 4 completam |
| [3. Chancela do usuário](parte-3-chancela-do-usuario.md) | A chancela do membro que disparou o fluxo, e o erro quando ela não existe | 2 | Usa a seção e a aplicação da parte 2 |
| [4. Chancela por variável](parte-4-chancela-por-variavel.md) | A chancela do cadastro cujo nome vem de uma variável do item, com o exemplo dos itens e o erro quando o nome não existe | 1 e 2 | Usa o cadastro e a seção |
| [5. Busca, filtros e ordem da lista](parte-5-busca-filtros-e-ordem.md) | A busca, o período, os filtros rápidos e o filtro e a ordem de cada coluna da lista do cadastro, como nas tabelas novas do produto | 1 | Melhora a lista da parte 1 e pode sair depois dela |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN931 | A chancela só se aplica a arquivo em PDF. | Um DOCX gerado sai sem chancela. | Obrigatório |
| RN932 | Com Páginas "Todas as páginas", a chancela entra na posição escolhida de cada página do documento gerado. Com "Somente a última página", entra só na última página do documento gerado, e os PDFs juntados no fim ficam sem chancela. | Um PDF de 3 páginas com "Somente a última página" recebe a chancela só na página 3. | Obrigatório |
| RN933 | O tamanho da chancela é o da imagem, até 80 por 80 pontos, no tamanho Automático; no Personalizado, é a largura e a altura escolhidas, cada uma de 1 a 80. | Personalizado com largura 60 e altura 40 aplica a chancela em 60 por 40. | Obrigatório |
| RN934 | Uma chancela que não pode ser aplicada interrompe a execução do nó com o motivo, e o arquivo não sai sem a chancela. | Chancela excluída do cadastro: a execução para e diz que a chancela não existe. | Obrigatório |
| RN935 | O nó guarda a chancela do cadastro, e não a imagem. A imagem que entra no PDF é a que o cadastro tem na hora da execução; os documentos já gerados não mudam. | Trocar a imagem da chancela Filial Bogotá muda o PDF das próximas execuções dos fluxos que a usam. | Obrigatório |
| RN936 | O nome da chancela é único no workspace, sem diferenciar maiúscula de minúscula. | "filial bogotá" é recusado quando "Filial Bogotá" já existe. | Obrigatório |
| RN939 | O nó escolhe só entre as chancelas do workspace: na chancela do workspace, na chancela por variável e na escolhida por quem revisa. A chancela de um membro entra no documento só pela Chancela do usuário. | O campo "Chancela" do nó não oferece Rafaela Montes, e o valor "Rafaela Montes" na chancela por variável não acha chancela. | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. A miniatura da chancela tem fundo claro também no tema escuro. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P931 | Com "Todas as páginas" e "Unir documentos em um PDF" ligado, a chancela entra também nas páginas dos PDFs juntados? No fluxo antigo, a junção ignora a chancela do usuário. | produto e time técnico | A RN932. |
| S931 | Suposição: a configuração da chancela no nó usa os campos e valores do nó de Assinatura eletrônica para posição (`bottom_right`, `bottom_left`, `top_right` ou `top_left`, mais `top_center` e `bottom_center`, do card "Chancela no centro superior e no centro inferior da página") e tamanho (largura e altura de 1 a 80), e ganha o tipo (`workspace`, `variable` ou `user`), o identificador da chancela do cadastro, a variável e as páginas (`all` ou `last`). | time técnico | As partes 2 a 4 gravam a configuração nesse formato. |
