# Épico: Cadastro de chancelas

**Problema:** o workspace não tem onde guardar as chancelas dele. A chancela da empresa é enviada como arquivo em cada tarefa do fluxo antigo, e trocar a imagem pede editar fluxo por fluxo. O workspace com 1 chancela por filial, idioma ou área não consegue organizar as imagens.

**Proposta:** o workspace ganha a tela Chancelas, em Configurações, com as chancelas do workspace e as dos membros. Cada chancela tem nome, descrição e imagem. Os fluxos usam a chancela do cadastro: trocar a imagem no cadastro vale para os fluxos que a usam. O cadastro acompanha a opção "Habilitar carimbo personalizado em documentos", que o workspace já tem.

**Onde vale:** Configurações › Chancelas, item novo do menu, abaixo de Gestão de Membros; o botão Chancela do modal do membro, em Gestão de Membros.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 23/12/2026. Na barra da base da tela, o botão "Cadastro de chancelas" abre a tela e "Carimbo personalizado ativado" mostra os 2 estados da opção. Os textos em português, inglês e espanhol estão no alternador de idioma. A barra e as marcas "Tela nova" são guias do protótipo e não entram no produto.

**Regra de lançamento:** as partes 1 e 2 vão ao cliente no MVP, com o épico "Carimbar arquivos no Spaceflow". A parte 3 pode sair depois.

**Fora do escopo:** aplicar a chancela em um arquivo, que é do épico "Carimbar arquivos no Spaceflow"; a tela do modal do membro, que não muda; criar um módulo próprio para a chancela.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Chancelas do workspace](parte-1-chancelas-do-workspace.md) | O item no menu, a lista, criar, editar, trocar a imagem e excluir |  | É a base: a tela já serve com as chancelas do workspace |
| [2. Chancelas dos membros](parte-2-chancelas-dos-membros.md) | A quem a chancela pertence e o botão Chancela do modal do membro gravando no cadastro | 1 | Usa a lista e o modal da parte 1 |
| [3. Busca, filtros e ordem da lista](parte-3-busca-filtros-e-ordem.md) | A busca, o período, os filtros rápidos e o filtro e a ordem por coluna | 1 e 2 | Melhora a lista pronta |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O cadastro de chancelas só existe no workspace com a opção "Habilitar carimbo personalizado em documentos" ligada, em Configurações, na seção Sistema. | Com a opção desligada, o menu não mostra Chancelas. | Obrigatório |
| RN902 | A imagem aplicada em um arquivo é a que o cadastro tem na hora da execução. Os documentos já gerados não mudam. | Trocar a imagem de Filial Bogotá muda os PDFs das próximas execuções. | Obrigatório |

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
| P901 | Quem vê e edita o cadastro de chancelas? Proposta: quem administra o workspace, como em Gestão de Membros. | produto | Quem vê o item no menu. |
| P902 | Quando a opção é desligada, as chancelas cadastradas continuam guardadas e voltam ao ligar de novo? Proposta: continuam. | produto | A RN901. |
