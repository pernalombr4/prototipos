# Épico: O campo nos 3 formatos da tela (célula, formulário e cru)

**O que é:** cada tipo de campo do ENSPACE passa a ter um desenho só, declarado num lugar só, que serve os 3 lugares
da tela onde o valor aparece: a célula da tabela de itens, o controle no formulário e a linha crua na coluna de resumo
do item. O desenho vem da **família** do tipo, e não do tipo, então um tipo novo numa família que já existe nasce
padronizado. O trabalho é no `@be-enlighten/enspace-sdk-ui`: 1 componente que LÊ o valor (nos formatos célula e cru), 1 que o ESCREVE
(formulário) e 1 função que transforma valor em texto, que os 2 chamam.

**Com o que já existe:** nada aqui pede mudança no back. Os tipos de campo, o `cFormat`, as opções e o `config` já
vêm no schema do `@be-enlighten/enspace-sdk-schemas`, e o valor de cada campo já vem no `data` do item. O que falta é o
desenho: hoje a tabela do SDK escreve qualquer valor com `String(valor)`, então objeto vira `[object Object]` e campo
vazio vira um travessão.

**Onde vale:** a tela nova de itens de cada categoria (`/workspaces/<ws>/types/<categoria>`), o modal "Novo
registro" dela, a visão rápida do item e a tela dedicada do item
(`/workspaces/<ws>/types/<categoria>/<REFERENCE>`). A tabela antiga não é tocada.

**Protótipo:** https://pernalombr4.github.io/prototipos/padrao-dos-campos/. A tabela tem 1 coluna por tipo de campo, e o rótulo da coluna é o nome do tipo.
O botão "Abrir um campo..." na barra do topo traz a coluna de qualquer tipo para o meio da tela. **Os parâmetros de
cada tipo saem do botão "Baixar relatório (.xlsx)", na mesma barra**, na aba "Padrão dos campos". O protótipo
troca entre português, inglês e espanhol na mesma barra, e é de lá que sai o texto de cada tela.

**Fora do escopo:** a saída de cada campo no relatório, que é do épico "A saída de cada campo no relatório .xlsx";
o quadro de correção monetária do Valor Monetário, que é o card "A correção monetária na célula do Valor Monetário"; a
edição na célula, a criação de registro pela grade, a seleção em massa, a bandeja de copiar, o botão Abrir e o cartão
do registro relacionado, que são gestos da tela e andaime do protótipo, não o formato do campo; e a configuração do
campo (`Estrutura › Categorias › Campos`), onde o `cFormat` e a lista de opções se escolhem.

**Relevância** (no fim de cada requisito): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. A célula de campo: a base](parte-1-a-celula-de-campo-a-base.md) | O componente que lê o valor no formato célula e a função que o transforma em texto: alinhamento, corte com reticências, vazio e largura mínima | | É a base do épico: as partes da célula e do cru usam estas 2 peças |
| [2. O desenho de cada família na célula](parte-2-o-desenho-de-cada-familia-na-celula.md) | A forma de cada família na célula: selo de opção com cor, caixa do booleano, data, relação com queda para a referência, pessoa, anexo, composto, ícone de conversa, campo gerado pelo sistema e valor monetário | 1 | Precisa do componente da parte 1 para pendurar a forma de cada família |
| [3. A lista de valores e o contador na célula](parte-3-a-lista-de-valores-e-o-contador-na-celula.md) | O corte da fila de valores: mostra o que cabe, conta o resto e nunca corta o contador | 1 e 2 | Mede a largura natural dos selos da parte 2, então vem depois dela |
| [4. A moldura do formulário](parte-4-a-moldura-do-formulario.md) | O componente que escreve o valor, a grade de 2 colunas, o rótulo com ícone, a ajuda da configuração e o campo que o sistema preenche | | É a base do formulário: as partes 5 a 8 entram nesta moldura |
| [5. Texto, número, data e escolha no formulário](parte-5-texto-numero-data-e-escolha-no-formulario.md) | O controle de cada campo de digitar e de escolher: texto longo que cresce, número com limite, moeda com as moedas do campo, calendário com atalhos, lista que vira suspensa e busca | 4 | É o grosso dos campos de uma categoria, e o que destrava o formulário para uso |
| [6. O Editor de texto HTML no formulário](parte-6-o-editor-de-texto-html-no-formulario.md) | O editor mostrando texto formatado, a barra do develop e o link num quadro do produto | 4 | Sai sozinha, e é a parte mais pesada de implementar |
| [7. O Pessoa/Empresa no formulário](parte-7-o-pessoa-empresa-no-formulario.md) | O bloco que começa no Tipo, revela os subcampos daquele tipo, valida o documento e preenche pela consulta | 4 | Sai sozinha, e é a única parte do formulário que depende de uma consulta externa |
| [8. Os campos compostos e o anexo no formulário](parte-8-compostos-e-anexo-no-formulario.md) | Endereço, Matriz de dados, Grupo, Repetidor, anexo com arrasto e relação | 4 | Usa a linha inteira da grade da parte 4, e cada bloco repete os controles da parte 5 por dentro |
| [9. O campo cru na coluna do item](parte-9-o-campo-cru-na-coluna-do-item.md) | A coluna de resumo da visão rápida e da tela do item carregando os campos da categoria em leitura, no formato cru | 1 e 2 | É o segundo formato do componente da parte 1: muda a densidade, não a regra |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Cada tipo de campo tem 1 regra de texto só, e os 4 formatos seguem essa regra. | Um número com 2 casas decimais aparece com 2 casas na célula, no formulário, na coluna do item e na planilha. | Obrigatório |
| RN902 | A família do tipo decide o desenho do valor, e o tipo não. | Matriz de dados é da família composto, como Grupo e Repetidor, então mostra o primeiro par "rótulo: valor" e um contador. | Obrigatório |
| RN903 | Um campo sem valor fica vazio em cada formato. A exceção é a Alternativa Binária, que desenha a caixa vazia. | A célula de Texto Curto sem valor fica em branco, sem hífen e sem "null". | Obrigatório |
| RN904 | Um registro relacionado se identifica pelo `display` e, quando o `display` está vazio, pela referência. | `{ id, display: "", reference: "CLIC-0042" }` aparece como `CLIC-0042`. | Obrigatório |
| RN905 | Os parâmetros de cada tipo de campo (família, alinhamento, largura mínima da coluna, quantos valores a célula mostra, entrada, saída e saída formatada) são os da aba "Padrão dos campos" da planilha que o protótipo gera no botão "Baixar relatório (.xlsx)", na barra do topo da tela. Política: Única. | A linha do Valor Monetário diz família número, alinhamento Fim, largura mínima 160 px e saída formatada `R$ 1.234,56`. | Obrigatório |
| RN906 | O Valor Monetário guarda a moeda junto do número, no próprio valor. Valores em moedas diferentes não são somados entre si. | `{ currency: "USD", value: 7250.9 }` continua em dólar numa tela em português, e a soma da coluna sai por moeda. | Obrigatório |
| RN907 | Os tipos de campo são os do enum `Field.type` do `@be-enlighten/enspace-sdk-schemas`, e as chaves `checkbox` e `EnlCheckbox` apontam para 1 campo só, Caixas de Seleção. | `checkbox` e `EnlCheckbox` desenham a mesma caixa, e um tipo fora do enum não se desenha. | Obrigatório |
| RN908 | Um tipo legado (`email`, `EnlMask`, `date`, `time`, `datetime-local` e `editor`) não se cria mais, e continua existindo em dado gravado. | O campo de e-mail de um item antigo aparece na célula e no cru, e o formulário de criação não oferece o tipo. | Obrigatório |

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

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Célula | O valor do campo na tabela de itens, em 1 linha de altura fixa | (sem nome na tela) |
| Formulário | O controle que escreve o valor, no modal "Novo registro" e na aba Visão Geral do item | "Novo registro", "Visão Geral" |
| Cru | O valor em leitura na coluna de resumo do item: ícone, rótulo em caixa alta e valor embaixo | (sem nome na tela) |
| Família | O grupo de tipos que herda a mesma regra de desenho: texto, número, escolha, booleano, data e hora, relação, pessoa, arquivo e composto | (sem nome na tela) |
| Saída formatada | O texto final de um valor, depois do `cFormat` do campo | (sem nome na tela) |
| Contador | A marca "+N" que fecha uma lista que não cabe inteira na célula | "+2" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P904 | As chaves dos subcampos de Pessoa/Empresa (`type`, `cpf`, `cnpj`, `razao_social`, `nome_fantasia`, `name`) saíram da configuração do campo, e não do corpo da requisição, que vai como multipart. | Time de back | Confirma o nome de cada subcampo que o controle escreve e que a coluna lê |
