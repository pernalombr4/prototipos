# Épico: Totalizadores nas tabelas e no kanban de itens

**Problema:** a tabela de itens, a tabela de Tarefas Rápidas e o kanban novo de itens não mostram total. Para saber a
soma do valor dos contratos ou quantos itens estão sem responsável, a pessoa exporta para planilha. O kanban antigo de
itens tem um totalizador, mas ele calcula só sobre os cartões carregados, guarda a configuração no navegador de cada
pessoa e pede a moeda à mão. A contagem do topo da coluna do kanban novo também conta só os cartões carregados.

**Proposta:** a tabela ganha uma linha de totais, com 1 cálculo por coluna; o kanban de itens ganha até 3 cálculos no pé
de cada coluna, próprios da coluna ou aplicados a todas. As operações são Soma, Média, Mínimo, Máximo, Preenchidos e
Vazios, conforme o tipo do campo. O total e a contagem do topo da coluna cobrem todos os itens ou tarefas que passam no
filtro e na pesquisa, em todas as páginas. Os cálculos ficam guardados na visualização, para todas as pessoas que a
usam, e quem edita a visualização liga ou desliga "Mostrar cálculos" na engrenagem "Mais opções".

**Onde vale:** Categorias › <categoria>, tela nova de itens: visualização em tabela e em kanban; Tarefas › Rápidas:
visualização em tabela.

**Protótipo:** https://pernalombr4.github.io/prototipos/totalizadores/, aprovado em 2026-12-10. A barra de baixo é a
barra do protótipo: "Ir para" leva a cada tela; "Papel" troca entre "Edita a visualização" e "Só usa"; "Cálculos" põe
as visualizações com cálculos, ligadas sem cálculo ou desligadas; o seletor de idioma mostra os textos em português,
inglês e espanhol.

**Fora do escopo:**
- os cálculos no pé do quadro de Tarefas Rápidas, que vêm do épico "Pontos nas Tarefas Rápidas e totalizador no quadro"
  (Pontos) e do épico "Paginação da tabela de itens e contagens no quadro de Tarefas Rápidas" (os outros campos);
- a paginação encostada na tabela de itens, do épico "Paginação da tabela de itens e contagens no quadro de Tarefas
  Rápidas";
- o kanban antigo de itens e o totalizador dele, que ficam como estão;
- o total das linhas selecionadas e as operações de data ("Mais antiga", "Mais recente").

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial,
Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev
faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande
para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Linha de totais na tabela de itens](parte-1-linha-de-totais-na-tabela-de-itens.md) | A linha de totais com 1 cálculo por coluna, o botão de calculadora, "Calcular" e "Mostrar cálculos" na engrenagem, guardados na visualização | | É a base: a chave `totais` na visualização, a agregação de itens e o rodapé do `EnTable` servem às outras partes |
| [2. Cálculos no pé da coluna do kanban de itens](parte-2-calculos-no-pe-da-coluna-do-kanban-de-itens.md) | Até 3 cálculos por coluna, com "Aplicar a todas as colunas", e a contagem do topo da coluna sobre todos os itens do filtro | 1 | Usa a chave `totais`, a agregação de itens e "Mostrar cálculos", agrupados pelo campo da coluna, e o pé novo do `EnKanbanBoard` |
| [3. Linha de totais na tabela de Tarefas Rápidas](parte-3-linha-de-totais-na-tabela-de-tarefas.md) | A mesma linha de totais na tabela de Tarefas Rápidas, com Mínimo e Máximo de Pontos e a engrenagem "Mais opções" na tabela | 1 | Usa o rodapé do `EnTable` e a chave `totais`; o dado vem da análise e da contagem de tarefas, com 2 medidas novas |

A ordem de execução: o back-end (a agregação de itens, Mínimo e Máximo na análise de tarefas e a chave `totais`), depois
o SDK (o rodapé do `EnTable` e o pé da coluna do `EnKanbanBoard`) e por fim a tela.

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Na tela de itens, só quem pode editar a visualização configura os cálculos e "Mostrar cálculos". | O membro que só usa a visualização Carteira vê os totais, sem "Calcular" e sem o botão de calculadora. | Obrigatório |
| RN902 | Nas Tarefas Rápidas, só quem pode configurar as Tarefas Rápidas configura os cálculos e "Mostrar cálculos". Enquanto o papel não tem a permissão Configurar das Tarefas Rápidas, quem configura é o Proprietário do workspace. | O membro sem a permissão vê os totais da Lista, sem a engrenagem "Mais opções". | Obrigatório |
| RN903 | Cada total cobre todos os itens ou tarefas que passam no filtro, no período e na pesquisa da tela, em todas as páginas, e não só a página aberta ou os cartões carregados. | 32 contratos em 4 páginas: a Soma do Valor do contrato soma os 32. | Obrigatório |
| RN904 | O total conta só os itens ou tarefas que a pessoa vê na lista. Um campo que a pessoa não pode ler não entra no menu de cálculos nem mostra total. | A pessoa sem leitura do campo Desconto não vê o cálculo da coluna Desconto. | Obrigatório |
| RN905 | O tipo do campo define as operações: o campo número em moeda ou decimal tem Soma, Média, Mínimo, Máximo, Preenchidos e Vazios; o campo número em percentual tem as mesmas, sem Soma; o campo de qualquer outro tipo tem Preenchidos e Vazios. | Desconto, em percentual, oferece Média, Mínimo, Máximo, Preenchidos e Vazios; Cliente, em texto, oferece Preenchidos e Vazios. | Obrigatório |
| RN906 | O valor de Soma, Média, Mínimo e Máximo herda o formato do campo: moeda com o símbolo do campo, percentual como percentual e as casas decimais do campo. A Média tem até 2 casas. Preenchidos e Vazios são números inteiros. | Média de Parcelas (campo sem casas) de 7 em 3 itens: "2,33". | Obrigatório |
| RN907 | A Soma de nenhum valor é 0. A Média, o Mínimo e o Máximo sem nenhum valor preenchido mostram "--". Preenchidos e Vazios contam itens ou tarefas. | Filtro sem resultado: "Soma R$ 0,00" e "Média --". | Obrigatório |
| RN908 | Os cálculos são da visualização: valem para todas as pessoas que usam a visualização. | A pessoa que edita salva a Soma na Carteira; quem só usa a Carteira vê a Soma. | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. Ao recalcular (pesquisa, filtro, cálculo novo), cada valor passa por um esqueleto curto. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. Cada total tem nome acessível ("Valor do contrato: Soma, R$ 1.699.950,00") e recebe foco pelo teclado; o pé da coluna do kanban anuncia a mudança do número. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Linha de totais | A linha abaixo da última linha da tabela, com 1 cálculo por coluna | (sem nome; o botão de calculadora tem a dica "Cálculos") |
| Pé da coluna | A área abaixo do último cartão de cada coluna do kanban, com os cálculos da coluna | (sem nome) |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P901 | O totalizador do kanban antigo fica guardado no navegador de cada pessoa e não passa para a visualização nova. Avisar quem usa? | redatora | Sim: um aviso na tela antiga ou na release |
| P902 | Campo calculado (fórmula, campo de outra categoria) entra no menu de número? | redatora e dev | Sim: a agregação de itens precisa ler o valor calculado |
| P903 | No celular, a linha de totais e o pé da coluna aparecem? | redatora | Não: as 3 partes escondem os cálculos no celular |
