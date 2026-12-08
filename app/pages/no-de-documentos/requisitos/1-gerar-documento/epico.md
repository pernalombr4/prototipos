# Épico: Gerar documento no Spaceflow

**Problema:** no Spaceflow, o nó do grupo Documentação está como "Em Breve": o fluxo não gera PDF, DOCX nem XLSX com os dados do item. Quem precisa gerar o contrato a partir do modelo da categoria continua no fluxo antigo da categoria.

**Proposta:** o nó do grupo Documentação deixa de ser "Em Breve", passa a se chamar "Gerar documento" e gera um arquivo
PDF, DOCX ou XLSX durante a execução do fluxo, sem intervenção de ninguém. O arquivo sai de um modelo de documento da
categoria, de uma tabela de itens ou de um arquivo que já existe, fica guardado no workspace e segue como variável para
os próximos nós, como o documento assinado do nó de Assinatura. Para gravar o arquivo num campo do item, o fluxo usa o
nó Operações CRUD. O modelo é fixo no nó ou vem do valor de um campo do item, para 1 modelo por idioma,
filial ou produto no mesmo fluxo.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo › Adicionar Nó › grupo Documentação; o modal de
configuração do nó; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 04/12/2026 e, com o modelo por variável, em
07/12/2026. Na barra inferior, o cenário "Automático, modelo e chancela por variável" mostra o modelo por variável. Os textos em
português, inglês e espanhol estão no alternador de idioma do protótipo. A barra inferior do protótipo é ferramenta de
revisão e não entra no produto.

**Fora do escopo:** a chancela, que é do épico "Chancela no documento"; o modo de execução Manual e a tarefa de revisão,
que são do épico "Revisão do documento", com a escolha do modelo por quem revisa; o modelo de planilha (XLSX a partir de um modelo); a prévia ou o teste do
documento dentro do formulário do nó.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial,
Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev
faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande
para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. O nó e o formulário](parte-1-o-no-e-o-formulario.md) | O nó na paleta, o estado inicial, o formato que filtra a origem, a validação ao salvar e o resumo no canvas | | É a base: as outras partes preenchem o formulário |
| [2. Arquivo gerado](parte-2-arquivo-gerado.md) | O nome do arquivo com variáveis, o arquivo guardado no workspace e as variáveis de saída que o nó Operações CRUD grava no item | 1 | Toda origem entrega o arquivo por aqui |
| [3. Modelo da categoria](parte-3-modelo-da-categoria.md) | PDF ou DOCX a partir de um Template de Documentos da categoria, com os dados de um item | 1 e 2 | É o caso mais pedido: o contrato |
| [4. Tabela de itens](parte-4-tabela-de-itens.md) | 1 linha por item da categoria, em PDF, DOCX ou XLSX, com as colunas e a ordem escolhidas | 1 e 2 | Não depende do modelo |
| [5. Alguns itens: os filtros](parte-5-alguns-itens.md) | Os filtros da tela de itens para a tabela levar só os itens que atendem a eles | 4 | "Todos os itens" já serve sem os filtros |
| [6. Arquivo que já existe](parte-6-arquivo-que-ja-existe.md) | Um arquivo de um campo ou variável, convertido em PDF | 1 e 2 | Prepara o arquivo de fora para a chancela do outro épico |
| [7. Unir documentos](parte-7-unir-documentos.md) | Os PDFs de um campo de anexos juntados depois do documento | 1 e 2 | Vale para as 3 origens em PDF |
| [8. Modelo por variável](parte-8-modelo-por-variavel.md) | O campo "Como escolher o modelo", com o modelo cujo nome vem de uma variável do item | 3 | Completa o modelo da categoria |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O PDF aceita as 3 origens: o modelo de documento da categoria, a tabela de itens da categoria e o arquivo de um campo ou variável. O DOCX aceita o modelo e a tabela de itens. O XLSX aceita só a tabela de itens. | Com o Formato XLSX, a Origem mostra só a tabela de itens. | Obrigatório |
| RN902 | A união de documentos só se aplica a arquivo em PDF. | Um DOCX não junta anexos. | Obrigatório |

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
| P901 | Se a geração do arquivo falha (modelo apagado, conversão com erro, campo sem arquivo), a execução do nó para com erro e mostra o motivo na aba Execuções do fluxo, ou segue sem arquivo? | produto | O tratamento de erro das partes 3 a 8. |
| S901 | Suposição: a geração usa o que o produto já tem: o preenchimento dos Templates de Documentos, a conversão para PDF do servidor de documentos, o gerador de arquivos do agente de IA e a união de PDFs da tarefa antiga. | time técnico | O esforço das partes 3 a 7. |
