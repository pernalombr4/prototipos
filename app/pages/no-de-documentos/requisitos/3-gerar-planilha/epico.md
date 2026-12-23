# Épico: Gerar planilha no Spaceflow

**Problema:** o relatório da categoria só sai quando alguém abre a tela e pede a extração. Os dados que nascem no fluxo, como as respostas de um formulário, não viram planilha.

**Proposta:** o Spaceflow ganha o nó Gerar planilha, no grupo Arquivos da lista de nós. As colunas vêm de um relatório que a categoria já tem ou são montadas no nó, com dados de qualquer nó anterior. O arquivo sai em XLSX, XLS ou CSV e segue como variável para os próximos nós.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo: a lista "Nós Disponíveis" e o modal do nó Gerar planilha; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 23/12/2026. O protótipo abre no MVP: para ver o nó, clique em "Ver a proposta completa". Os textos em português, inglês e espanhol estão no alternador de idioma. A barra da base, o aviso de abertura e as marcas "Nó novo" são guias do protótipo e não entram no produto.

**Fora do escopo:** cruzar 2 listas de itens de categorias diferentes, que pede uma regra de ligação entre elas; o formato DBF; o relatório de tarefas; cores, fórmulas e mais de 1 aba; criar ou editar o relatório da categoria.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. O nó com o relatório da categoria](parte-1-relatorio-da-categoria.md) | O nó na lista, o relatório, o nome e a planilha em XLSX ou CSV |  | É a base: usa colunas que o workspace já montou |
| [2. Filtros dos itens](parte-2-filtros-dos-itens.md) | Só os itens que atendem aos filtros | 1 | Completa a escolha de itens da parte 1 |
| [3. Planilha montada no nó](parte-3-planilha-montada-no-no.md) | As colunas criadas no nó, com 1 linha por execução | 1 | É a base das partes 4 e 5 |
| [4. 1 linha por registro de uma lista](parte-4-linha-por-registro.md) | As linhas que vêm de um campo Repetidor ou de outra lista do fluxo | 3 | Usa as colunas da parte 3 |
| [5. 1 linha por item de uma categoria](parte-5-linha-por-item.md) | As linhas que vêm dos itens, com dados do fluxo nas colunas | 2 e 3 | Usa os filtros e as colunas |
| [6. Prévia da planilha](parte-6-previa.md) | As primeiras linhas da planilha no próprio nó | 1 | Pode entrar com a parte 1 ou no fim |
| [7. Formato XLS](parte-7-formato-xls.md) | O arquivo do Excel 97 a 2003 | 1 | Fica à parte: a extração de hoje não gera XLS |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O nó guarda a planilha no workspace e a entrega na variável de saída. O arquivo só entra em um campo do item pelo nó Operações CRUD. | O E-mail anexa a planilha sem que ela esteja em um item. | Obrigatório |
| RN902 | Uma planilha tem até 5.000 linhas de itens. | Uma categoria com 6.000 itens não cabe em 1 arquivo. | Obrigatório |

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
| P901 | Com mais de 5.000 itens, a planilha corta nas 5.000 primeiras linhas ou a execução para com o motivo? | produto | A RN902. |
| P902 | Se não há linha para gerar, o nó entrega a planilha só com o cabeçalho ou para com o motivo? | produto | A execução das partes 1 a 5. |
