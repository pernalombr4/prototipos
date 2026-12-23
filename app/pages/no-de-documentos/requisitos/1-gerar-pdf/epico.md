# Épico: Gerar PDF no Spaceflow

**Problema:** o Spaceflow não gera documento. Para ter um contrato em PDF, a pessoa preenche o modelo fora do fluxo e anexa o arquivo, ou usa a tarefa do fluxo antigo da categoria.

**Proposta:** o Spaceflow ganha o nó Gerar PDF, no grupo Arquivos da lista de nós. O nó usa um Template de Documentos de uma categoria e o preenche com os dados do fluxo. O mapa de variáveis liga cada variável do modelo a um dado do fluxo, porque os nomes dos 2 lados podem ser diferentes. O PDF fica guardado no workspace e segue como variável para os próximos nós.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo: a lista "Nós Disponíveis", o nó no fluxo e o modal do nó; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 23/12/2026. O protótipo abre no MVP; o nó Gerar PDF é o 1º do fluxo depois do Start. Os textos em português, inglês e espanhol estão no alternador de idioma. A barra da base da tela, o aviso de abertura e as marcas "Nó novo" são guias do protótipo e não entram no produto.

**Regra de lançamento:** as 3 partes vão juntas ao cliente, no MVP.

**Fora do escopo:** o modelo montado no próprio nó, que é do épico "Modelo montado no nó"; o DOCX, que é do épico "Gerar DOCX"; escolher o modelo por variável; gravar o arquivo em um campo do item, que é do nó Operações CRUD; mudar o modelo da categoria.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. O nó, o modelo da categoria e o arquivo](parte-1-o-no-o-modelo-e-o-arquivo.md) | O nó na lista, a escolha do modelo, o nome do arquivo, a geração do PDF e a variável de saída |  | É a base: já gera o PDF quando os nomes do modelo e do fluxo são iguais |
| [2. Mapa de variáveis](parte-2-mapa-de-variaveis.md) | A ligação entre cada variável do modelo e um dado do fluxo | 1 | Precisa do modelo escolhido na parte 1 |
| [3. Listas no mapa](parte-3-listas-no-mapa.md) | A ligação entre o trecho que se repete no modelo e uma lista do fluxo | 2 | Usa as linhas e as caixas do mapa |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O nó guarda o arquivo gerado no workspace e o entrega na variável de saída. O arquivo só entra em um campo do item pelo nó Operações CRUD. | Para gravar o contrato no campo "Contrato gerado", o fluxo tem o Operações CRUD depois do Gerar PDF. | Obrigatório |
| RN902 | Uma variável do modelo sem dado do fluxo sai em branco no documento. | O modelo tem "Cláusula de reajuste" e o fluxo não: o local dela fica em branco. | Obrigatório |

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
| P901 | Se a geração falha (modelo apagado, erro na conversão), a execução para no nó e mostra o motivo, ou segue sem o arquivo? Proposta: parar e mostrar o motivo. | produto | O tratamento de erro das 3 partes. |
| P902 | O modelo montado no nó aparece no MVP do protótipo. A divisão o deixa para depois do MVP, porque o caso do cliente usa o modelo da categoria. Confirma? | produto | A ordem de entrega do épico "Modelo montado no nó". |
| S901 | Suposição: a geração usa o preenchimento dos Templates de Documentos e a conversão para PDF que o produto já tem. | time técnico | O esforço da parte 1. |
