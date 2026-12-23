# Épico: Modelo montado no nó

**Problema:** o documento usado em só 1 fluxo pede um modelo na categoria, com variáveis e condições escritas em código. Quem monta o fluxo não sabe escrever esse código.

**Proposta:** os nós Gerar PDF e Gerar DOCX ganham o campo "Modelo a usar", com o modelo da categoria ou um modelo montado no próprio nó. O texto é escrito em um editor, com as variáveis arrastadas. Os blocos lógicos mostram um trecho só quando uma condição é atendida ou repetem um trecho por registro de uma lista, sem código. O texto também recebe uma tabela de itens da categoria.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo: os modais dos nós Gerar PDF e Gerar DOCX, seção "Modelo"; a execução do fluxo.

**Depende de:** o épico "Gerar PDF no Spaceflow"; o épico "Gerar DOCX no Spaceflow", para o nó Gerar DOCX.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 23/12/2026. Clique em "Ver a proposta completa": o nó Gerar DOCX do fluxo tem um modelo montado, com 1 condição e 1 repetição. Os textos em português, inglês e espanhol estão no alternador de idioma. A barra da base, o aviso de abertura e as marcas "Nó novo" são guias do protótipo e não entram no produto.

**Fora do escopo:** cabeçalho, rodapé e numeração de página; levar o modelo do nó para a categoria; o nome dos blocos no plugin do Word, que continua "Blocos inteligentes".

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. O texto com variáveis](parte-1-o-texto-com-variaveis.md) | A escolha do modelo a usar e o editor com as variáveis do fluxo |  | É a base: já gera o documento |
| [2. Mostrar apenas se](parte-2-mostrar-apenas-se.md) | O trecho que aparece só quando a condição é atendida, com texto alternativo | 1 | Entra no editor da parte 1 |
| [3. Repetir um trecho](parte-3-repetir-um-trecho.md) | O trecho que se repete por registro de uma lista do fluxo | 1 | Entra no editor da parte 1 |
| [4. Tabela de itens](parte-4-tabela-de-itens.md) | A tabela com os itens de uma categoria dentro do texto | 1 | Entra no editor da parte 1 |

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
| S901 | Suposição: o texto do nó gera a mesma marcação dos Templates de Documentos da categoria, e o texto alternativo da condição vira uma 2ª condição, oposta à 1ª, porque a marcação de hoje não tem "senão". | time técnico | O esforço das partes 2 e 3. |
