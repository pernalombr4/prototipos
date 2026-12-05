# Requisitos: a correção monetária na célula do Valor Monetário

**Problema:** na coluna de Valor Monetário, quem lê o valor não sabe se ele já foi corrigido, por quanto nem desde
quando. A correção monetária existe na configuração do campo e não aparece na tabela.

**Proposta:** o valor ganha um "i" que abre, ao passar o mouse, o quadro com Valor inicial, Correções acumuladas e
Valor atual, mais a legenda dos indicadores de vigência do período e de status da correção.

**Onde vale:** a coluna de Valor Monetário da tabela da tela nova de itens.

**Protótipo:** https://pernalombr4.github.io/prototipos/padrao-dos-campos/. Passe o mouse no "i" ao lado de um valor da coluna Valor Monetário. O item 4 da
lista tem 2 períodos de correção.

**Fora do escopo:** o desenho do valor monetário na célula (o número com o símbolo da moeda), que é do épico "O
campo nos 3 formatos da tela".

**Relevância** (no fim de cada requisito): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## O quadro da correção (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF031 | A célula de Valor Monetário deve ter o "i" ao lado do valor, em todo valor monetário, que ao passar o mouse abre o quadro com Valor inicial, Correções acumuladas e Valor atual. | Exemplo: o valor sem correção nenhuma também tem o "i", e o quadro mostra as correções acumuladas em zero. | Essencial | Obrigatório |
| RF032 | O quadro do "i" deve ter "Mostrar Legenda", que expande dentro do mesmo quadro com os grupos Vigência do Período (Ativo, Inativo, Não Vinculado) e Status da Correção (Bem-sucedida, Erro fatal, Pendente, Falha temporária). | Exemplo: o ponteiro entra no quadro sem fechá-lo, e o clique em "Mostrar Legenda" abre os 7 textos. | Importante | Obrigatório |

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
| P001 | A lista de períodos que o quadro do "i" mostra não pôde ser lida em develop: nenhum item tinha correção aplicada. O formato usado no protótipo é proposta. | Time de back | Define os campos de cada período que o quadro lê |
