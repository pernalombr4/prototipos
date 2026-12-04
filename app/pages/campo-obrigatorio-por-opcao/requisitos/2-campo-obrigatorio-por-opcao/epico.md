# Épico: Campo obrigatório por opção

**Problema:** o admin não consegue exigir um campo só quando o item vai para uma opção, como o motivo ao cancelar.
Hoje, o Obrigatório com visibilidade condicional só vale no formulário: o kanban, a API e os fluxos gravam a opção
com o campo vazio.

**Proposta:** com "Obrigatório" marcado nas Validações Básicas do campo, o bloco "Quando é obrigatório" oferece "Sempre"
(o Obrigatório de hoje) ou "Só em algumas opções", em que o admin escolhe o campo de opções e marca as opções que exigem
o campo. A regra vale em toda gravação: formulário do item, kanban, API, Spaceflow e Beni. No kanban, soltar o cartão
numa coluna que exige dado abre a janela "Mover para <opção>" só com os campos que faltam.

**Onde vale:** gaveta do campo, aba Regras e Condições (Configurações › Estrutura › Categorias › uma categoria ›
Campos); aba Definição do campo de opções; formulário do item; visualização Kanban da categoria; API de itens; nós de
item do Spaceflow; Beni.

**Protótipo:** https://pernalombr4.github.io/prototipos/campo-obrigatorio-por-opcao, aprovado em 04/12/2026, com o menu
"Ir para" da barra inferior. Os textos em português, inglês e espanhol estão no alternador de idioma do protótipo. A
barra inferior do protótipo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** tela própria para a ação em lote na tabela de itens; campo de opções carregadas de outra fonte (como
Cliente) na regra; mudança na visibilidade condicional, que continua como está.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial,
Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev
faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande
para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. A regra no campo](parte-1-a-regra-no-campo.md) | O bloco "Quando é obrigatório" e a regra gravada no campo, com o "Exige" nas opções do campo de opções | | É a base: as outras partes leem a regra |
| [2. Cobrança na API e no Spaceflow](parte-2-cobranca-na-api-e-no-spaceflow.md) | A recusa da gravação sem o campo exigido na API, no SDK, no MCP e nos nós de item do Spaceflow, com a lista do que falta | 1 | É a garantia da regra em todo caminho; as telas usam a mesma resposta |
| [3. Formulário do item](parte-3-formulario-do-item.md) | O formulário marca o campo exigido ao escolher a opção e não salva sem ele | 1, 2 | Usa a regra e a recusa da API |
| [4. Kanban](parte-4-kanban.md) | O sinal na coluna, a janela "Mover para <opção>" ao soltar o cartão ou pelo menu e a volta do cartão ao cancelar | 1, 2 | Usa a regra e a recusa da API |
| [5. Beni](parte-5-beni.md) | O Beni pede o campo que falta antes de gravar | 2 | Usa a lista do que falta da API |
| [6. Valor da opção travado na API](parte-6-valor-da-opcao-travado-na-api.md) | A API de campos e a importação da lista não trocam o Valor de uma opção salva | | Independe das outras; protege a regra, que guarda o Valor |
| [7. Migração](parte-7-migracao.md) | A conversão do Obrigatório de hoje e do Obrigatório com visibilidade condicional para a regra nova, com o relatório do que não converte | 1 | Converte para o formato que a parte 1 grava |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Um campo com Obrigatório e a escolha "Sempre" é obrigatório em todo formulário em que aparece, como o Obrigatório de hoje; escondido pela visibilidade condicional, não é cobrado. | O Título com "Sempre" é cobrado no formulário de Demandas. | Obrigatório |
| RN902 | Um campo com Obrigatório e a escolha "Só em algumas opções" é obrigatório enquanto o item está numa das opções marcadas do campo de opções escolhido, mesmo escondido pela visibilidade condicional. | Motivo do cancelamento com a opção Cancelado do Status: é obrigatório nas demandas em Cancelado. | Obrigatório |
| RN903 | A regra guarda o valor interno de cada opção marcada. Renomear o rótulo da opção não muda a regra. | Cancelado renomeado para Descartado continua exigindo o Motivo do cancelamento. | Obrigatório |
| RN904 | Uma opção marcada na regra e removida do campo de opções não cobra nada. | A opção Bloqueado sai do Status; o Motivo do bloqueio deixa de ser cobrado. | Obrigatório |
| RN905 | Uma gravação é recusada quando deixa o item numa opção marcada com o campo exigido vazio: criar o item nessa opção, mudar o campo de opções para essa opção ou apagar o campo exigido de um item que está nela. | Mudar a demanda DEM-4106 para Cancelado com o Motivo do cancelamento vazio é recusado. | Obrigatório |
| RN906 | Uma gravação que muda o campo de opções para uma opção marcada e preenche o campo exigido na mesma vez é aceita. | Mudar a DEM-4106 para Cancelado com o motivo "Cliente desistiu" na mesma gravação é aceito. | Obrigatório |
| RN907 | Uma gravação que não muda o campo de opções e não apaga o campo exigido é aceita, mesmo com o campo exigido vazio. | Uma demanda já estava em Cancelado sem motivo antes da regra; editar o Título dessa demanda é aceito. | Obrigatório |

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
| P901 | A RN907 deixa editar um item que já estava na opção sem o campo exigido. A outra saída é cobrar o campo em qualquer edição desse item. | produto | A RN907 e a parte 2. |
| P902 | A escolha "Sempre" passa a valer também na API e no Spaceflow, ou continua só no formulário, como hoje? | produto | A RN901 e a parte 2. |
| S901 | Suposição: as partes 1, 2 e 7 vão ao cliente na mesma entrega; a parte 1 sozinha mostraria uma regra que a API não cobra. | produto | A ordem de entrega. |
