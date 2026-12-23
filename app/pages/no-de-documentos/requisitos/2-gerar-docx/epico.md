# Épico: Gerar DOCX no Spaceflow

**Problema:** o documento que precisa de ajuste antes de seguir não pode sair em PDF, e o Spaceflow não gera arquivo do Word. Quem aprova e acha um erro tem de rejeitar e reiniciar o fluxo.

**Proposta:** o Spaceflow ganha o nó Gerar DOCX, com o mesmo formulário do nó Gerar PDF. O nó Aprovação ganha a opção de editar o DOCX na tarefa, antes da decisão, e a versão editada é a que segue no fluxo.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo: a lista "Nós Disponíveis" e os modais dos nós Gerar DOCX e Aprovação; a tarefa de aprovação; a execução do fluxo.

**Depende de:** o épico "MVP: gerar, aprovar e carimbar um PDF no Spaceflow", pelo formulário do nó Gerar PDF e pelos arquivos na tarefa de aprovação.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 23/12/2026. O protótipo abre no MVP: para ver o nó Gerar DOCX, clique em "Ver a proposta completa". Na barra da base, "Tarefa de quem aprova" mostra a edição. Os textos em português, inglês e espanhol estão no alternador de idioma. A barra, o aviso de abertura e as marcas "Nó novo" são guias do protótipo e não entram no produto.

**Fora do escopo:** editar PDF, planilha ou imagem na tarefa; editar por 2 pessoas ao mesmo tempo; cabeçalho, rodapé e numeração de página no texto montado no nó.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. O nó Gerar DOCX](parte-1-o-no-gerar-docx.md) | O nó na lista, com o modelo da categoria ou montado no nó e o DOCX como saída |  | É a base: gera o arquivo que a parte 2 edita |
| [2. Editar o DOCX antes de aprovar](parte-2-editar-antes-de-aprovar.md) | A opção no nó Aprovação e a edição na tarefa |  | Vale também para o DOCX que já está no item, sem a parte 1 |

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
