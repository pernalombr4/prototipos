# Requisitos: Valor da opção travado na tela

**Problema:** na janela de uma opção de um campo de opções, o Valor de uma opção já salva continua editável. Trocar o
Valor deixa os itens, as condicionais e os fluxos com o valor antigo, e o item deixa de casar com a opção.

**Proposta:** depois de salva, a opção tem o Valor travado na tela, como o Tipo do campo; o Rótulo continua
editável. Para trocar o valor, o admin cria outra opção.

**Onde vale:** Configurações › Estrutura › Categorias › uma categoria › Campos › gaveta de um campo de opções (Status,
por exemplo), aba Definição, lista de opções › engrenagem de uma opção › janela "Definição".

**Protótipo:** https://pernalombr4.github.io/prototipos/campo-obrigatorio-por-opcao, aprovado em 04/12/2026, menu
"Ir para" › "Ver as opções do campo Status" › engrenagem de uma opção. Os textos em português, inglês e espanhol estão
no alternador de idioma do protótipo. A barra inferior do protótipo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** a trava do Valor na API de campos e na importação da lista, que é do épico "Campo obrigatório por
opção".

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial,
Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev
faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande
para o ganho.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN801 | O Valor de uma opção salva não pode ser trocado. | A opção Cancelado, salva com o Valor `cancelado`, mantém esse Valor; o Rótulo pode virar "Descartado". | Obrigatório |

## A janela da opção (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF801 | Na janela "Definição" de uma opção já salva, o campo Valor deve aparecer travado, com o ícone de cadeado e a ajuda "O valor não muda depois de salvo: itens, regras e fluxos guardam este valor. Para trocar, crie outra opção." (RN801). | Exemplo: engrenagem da opção Cancelado; o Valor `cancelado` aparece travado, com a ajuda. | Essencial | Obrigatório |
| RF802 | Na janela "Definição" de uma opção já salva, o campo Rótulo deve continuar editável. | Exemplo: o Rótulo Cancelado vira Descartado e salva; o Valor continua `cancelado`. | Essencial | Obrigatório |
| RF803 | Enquanto a opção ainda não foi salva no campo, o Valor deve continuar editável. | Exemplo: opção nova adicionada agora aceita o Valor `pausado` antes de Salvar. | Essencial | Obrigatório |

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
