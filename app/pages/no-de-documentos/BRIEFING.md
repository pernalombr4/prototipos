# Nó de Documentos no Spaceflow

## A demanda, como veio

> no spaceflow tem um nó de documentos.
>
> ele ta como "em breve". pode ler en-docs e olhar o código com a descriçao dele em tela com /investigar-codigo
>
> veja como é o código que monta o front de cada nó e veja algumas coisas que temos no backend/frontend:
>
> * campo editor de documentos com onlyoffice
> * botao de impressão do item (tabela antiga), que gera um pdf com dados do item
> * gerador de relatorios personalizados (construtor de relatórios)
>
> esse nó deve ser capaz de gerar pdf, docx e planilhas em xlsx, a principio.
>
> talvez precisemos segregar essas funçoes em 3 nós.
>
> mas fato é: precisamos trabalhar com nossa funcionalidade de CHANCELA, que tambem deve ser lida no codigo, dentro dessa geraçao de documentos, como já fazemos no fluxo antigo, mas até mesmo de modo mais avançado no spaceflow, se der.
>
> mas a ideia é o que funciona no fluxo antigo poder funcionar no spaceflow. melhorar pra melhor, mas mantendo como MINIMO VIAVEL o que já existe nos c-flows/e-flows em relaçao a tarefa de chancelar documento.
>
> junto disso, faça uma pesquisa com /deep-research pra ver como produtos DE AUTOMAÇAO trabalham com nós que fazem esse tipo de funçao que precisamos:
>
> * gerar um pdf com dados dinamicos e fixos (template +dados)
> * gerar um docx com dados dinamicos e fixos (template + dados)
> * gerar uma planilha com dados dinamicos e fixos (template + dados)
>
> pra entender como devemos botar o front dos nós e a organizaçao: um nó só pra tudo isso? um pra cada tipo de arquivo? como a chancela entra?

- **Tela em jogo:** Configurações › Estrutura › Spaceflow › um fluxo › Adicionar nó › grupo **Documentação**.
- **Sucesso:** quem monta o fluxo gera o contrato em PDF, DOCX ou XLSX a partir de um modelo com os dados do
  item e aplica a chancela, como hoje faz na tarefa do fluxo antigo, sem sair do Spaceflow.
- **Combinado com a redatora (2026-12-03):** o ciclo para depois da comparação das organizações
  (`DECISOES.md`). Ela escolhe a organização e só então vem o protótipo.

## O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` em 2026-12-03:
- o índice de temas: não há tema de documento, Spaceflow ou fluxo;
- o `UX_REPORT.md`: "chancela", "gerar arquivo", "gerar documento", "relatório personalizado" e "construtor de
  relatório".

Não havia nada sobre o assunto. Os protótipos vizinhos são os que tocam o tema:
- `editor-de-documentos`: estudou o campo Editor de Documentos, o ONLYOFFICE e o plugin do Word;
- `spaceflow`: já cadastrou o nó como "Documento", "Gera PDF, DOCX ou planilha.", marcado em breve e sem seções.

## O nó hoje (develop, 2026-12-03)

![Paleta com o grupo Documentação](evidencias/dev-01-paleta-documentacao-em-breve.jpg)

URL: `<BASE_URL>/workspaces/teste-ux/settings/data/workflows/524`, botão de adicionar nó.

- A paleta tem o grupo **Documentação** com 1 nó, **Documentação**, com o selo **Em Breve**. O nó não arrasta.
- Descrição na tela: "Gera PDF/DOCX/Planilhas com dados do fluxo."
- **Lido no código (develop, 2026-12-03):** o nó é só a entrada da paleta, marcada inativa. Não existem:
  - configuração gravável;
  - execução no servidor;
  - modal;
  - documentação técnica do nó.

  Também não achei trabalho começado em outra branch.
- A doc de suporte diz só que o nó "está em desenvolvimento e estará disponível em breve".

## O que o produto já tem e serve

| Peça | O que faz hoje | Serve ao nó? |
|---|---|---|
| **Templates de Documentos** da categoria (prints 02 e 05) | DOCX base montado no ONLYOFFICE. Variáveis `{{data.<campo>}}`, blocos IF e FOR. Nome do arquivo com variáveis. O preenchimento roda num serviço à parte | **Sim, é o motor do DOCX.** Hoje só se usa pelo campo Editor de Documento, 1 item por vez e sem prévia com dado real |
| **Conversão para PDF** (servidor do ONLYOFFICE) | Converte DOCX, DOC, ODT e RTF em PDF. A tarefa antiga e o nó de Assinatura já a usam | **Sim, é o caminho do PDF:** modelo DOCX → PDF |
| **Chancela no PDF** | Imagem no canto de todas as páginas. Existe na tarefa antiga e, desde 2026-11-30, no módulo novo de assinatura | **Sim** (seção abaixo) |
| **Juntar PDFs** | Tarefa antiga: o documento + os PDFs de um campo de anexos. Módulo novo: de 2 a 20 arquivos, na ordem, com limite de tamanho | Sim, como opção do PDF |
| **Relatórios** (menu Relatórios) e **exportação da tabela** | Planilha XLSX, CSV ou DBF com 1 linha por registro e as colunas escolhidas. As colunas ficam salvas no relatório da categoria; os filtros, não | **Sim, é o que a categoria oferece para planilha** (correção da rodada 20): o relatório dá as colunas, e o nó escolhe os itens |
| **Impressão do item** (tela antiga e nova) | PDF montado no navegador, layout fixo: título, pastas e campos em sequência. A pessoa escolhe as pastas, o tamanho e a orientação da página | **Não:** roda no navegador e não tem modelo. Serve de referência para um "PDF do item sem modelo" |
| **Gerador de arquivos do agente de IA** | Cria PDF, DOCX, XLSX e CSV a partir de seções estruturadas, sem modelo, e grava no workspace | Serve de base para a planilha e o PDF simples |
| **Nó Assinatura eletrônica** | Recebe o arquivo por variável (chip que aceita arquivo) ou fixo. Junta documentos. **Lido no código:** o servidor já aplica a chancela no PDF antes do envio, mas o modal do Spaceflow ainda não mostra esses campos (não conferido na tela) | É quem consome o arquivo gerado. A chancela dele usa as mesmas regras |
| **Nó Aprovação** | Tarefa humana com as saídas Aprovado e Rejeitado | Ele não anexa arquivo para a pessoa revisar (lido no código) |

O arquivo que um nó entrega ao próximo é um objeto de upload (`id`, `name`, `url`, `mime`) do tipo **Arquivo**. Ele é
arrastado como variável para o nó seguinte: Assinatura, e-mail com anexo, Atualizar item.

## A chancela hoje: o mínimo viável

### Onde fica e o que a tela pede

Configurações › Estrutura › Categorias › categoria › Fluxos › Etapas › Tarefas › Criar › aba **Ação**.

![Tarefa antiga: Gerar PDF, Juntar PDF e Inserir Chancela](evidencias/dev-03-tarefa-antiga-gerar-pdf-juntar-chancela.jpg)

![Tarefa antiga: tipo, posição, tamanho e imagem da chancela](evidencias/dev-04-tarefa-antiga-configuracao-da-chancela.jpg)

1. **Ação:** 11 opções. Entre elas estão "Gerar Documento do Item" e as revisões de documento interna e externa.
2. **Gerar PDF** (chave).
3. **Gerar Documento a Partir de Campo** (chave) → **Campo Documento**: um campo Editor de Documento da categoria.
4. **Juntar PDF** (chave) → **Campo Anexos**.
5. **Inserir Chancela** (chave) e as opções dela:
   - **Tipo de Chancela:** Carimbo Único ou Carimbo do Usuário;
   - **Posição da Chancela:** um dos 4 cantos;
   - **Configuração da Chancela:** "Definição de tamanho da chancela", Automático ou Personalizado, com largura e
     altura até 80;
   - **Sinal:** o upload da imagem, no Carimbo Único.

### O que acontece quando a tarefa é concluída

1. O ENSPACE pega a última versão do documento do campo (ou o documento do item) e converte em PDF.
2. Com **Juntar PDF**, junta esse PDF aos PDFs do campo de anexos, nessa ordem.
3. Com **Inserir Chancela**, aplica a imagem no canto escolhido de **todas as páginas**:
   - **Carimbo Único:** a imagem enviada na tarefa;
   - **Carimbo do Usuário:** a chancela que a Gestão de Membros guarda para **quem concluiu a tarefa**, com o
     tamanho configurado para esse membro.
4. O PDF fica gravado no item: no campo Editor de Documento, ao lado do documento editável, ou como documento gerado
   do item.

A chancela é a ação humana. A pessoa revisa o documento na tarefa e, ao concluir, o PDF sai carimbado com a
chancela dela. Tarefa automática não tem quem conclua, então o Carimbo do Usuário não se aplica (doc de suporte).

### Lista do mínimo viável (paridade com o fluxo antigo)

| ID | O nó novo precisa |
|---|---|
| MV1 | Gerar o PDF a partir do documento de um campo Editor de Documento (última versão) |
| MV2 | Gerar o PDF a partir de um modelo da categoria preenchido com os dados do item (hoje são 2 passos: o campo gera, a tarefa converte) |
| MV3 | Chancela **Carimbo Único**: imagem PNG ou JPEG enviada no nó |
| MV4 | Chancela **Carimbo do Usuário**: a chancela do membro que concluiu a tarefa humana; no automático, de quem disparou o fluxo |
| MV5 | Posição em 1 dos 4 cantos, em todas as páginas |
| MV6 | Tamanho Automático ou Personalizado, até 80 |
| MV7 | Juntar o PDF gerado com os PDFs de outro campo ou variável, na ordem |
| MV8 | Gravar o resultado no item (campo) e entregá-lo como variável aos nós seguintes |
| MV9 | Permitir revisão humana antes da chancela (a pessoa abre o documento, revisa e conclui) |

### O que o fluxo antigo não faz e o Spaceflow pode fazer

- **Juntar PDF ignora o Carimbo do Usuário:** só aplica o Carimbo Único (lido no código).
- **Chancela que não resolve passa calada:** no fluxo antigo, a imagem apagada ou o membro sem chancela fazem o PDF
  sair sem carimbo. O módulo novo de assinatura recusa e diz o motivo.
- **Sem prévia:** não dá para ver onde a chancela cai nem como o documento sai com dado real.
- **1 item por vez:** o modelo não gera em lote. A planilha usa o relatório da categoria, que não é modelo de documento.

## Achados de passagem

![O upload da imagem da chancela com o rótulo "Sinal"](evidencias/dev-04-tarefa-antiga-configuracao-da-chancela.jpg)

Os 2 últimos achados: sem evidência visual: saem do código e da doc, não de uma tela.

- **"Sinal"** é o rótulo do upload da imagem da chancela na tarefa antiga. É tradução errada de *seal* (print 04).
- **O limite de tamanho tem 2 valores.** A tela e a doc dizem 80 x 80. Um texto de ajuda da tela antiga diz
  "120x120 pixels" (lido no código).
- **A doc de suporte do nó de Assinatura não cita a chancela,** que o servidor aceita desde 2026-11-30.

## Preparo

Nada criado por API. A tarefa aberta na etapa Triagem da categoria "leve" serviu para ver as opções; ela foi fechada
sem salvar.

## A casca da tela, item por item

Copiada do develop em 2026-12-03 (print `dev-01`), nos arquivos `_CascaDoEnspace.vue`, `_EditorDoSpaceflow.vue` e
`_TarefaDeAprovacao.vue`. Nada nela é proposta.

| Parte | O que foi copiado |
|---|---|
| Menu lateral, topo | nome e slug do workspace, botão de recolher, campo Buscar |
| Grupo Membro | Início, Spaceflows, Categorias (abre), Tarefas (abre: Agendadas, Rápidas), Agenda, Relatórios, Knowledge (abre) |
| Grupo Módulos | Assinaturas |
| Grupo Configurações | Visão Geral, Sistema, Estrutura (abre: Categorias, Listas, Spaceflow), Gestão de Membros, Interface, E-mails, Integrações, Agentes de IA, Logs |
| Grupo Ajuda | Releases, Documentação (link externo) |
| Item aceso | Spaceflow, no editor; Rápidas, na tarefa |
| Barra do topo | voltar, avançar, recarregar, a trilha (Configurações › Dados › Spaceflows › id do fluxo, ou Tarefas › Rápidas), suporte, notificações, idioma, tema e avatar |
| Editor do Spaceflow | abas Editor, Execuções, Versões, Comentários e Logs; Adicionar Nó e Salvar; trilho de zoom, ajustar e organizar; grade; card de nó com ícone, título, descrição, selo MODIFICADO ou OK, entrada e saídas |
| Paleta Nós Disponíveis | título, descrição, busca, grupos com barra de cor e contagem (Triggers, Ações, I.A., Lógica e Controle, Documentação, Integrações), dica no rodapé |
| Moldura do modal | cabeçalho com ícone e título, painel ENTRADA à esquerda, painel SAÍDA à direita, rodapé com o estado (Modificado) e Cancelar e Salvar e fechar |
| Tarefas Rápidas | cópia reduzida do quadro: colunas por status e cartão com título, origem, prazo e responsável. A cópia completa está no protótipo `origem-da-tarefa` |
| Modal do nó Aprovação | copiado em 2026-12-22 de `<BASE_URL>/workspaces/teste-ux/settings/data/workflows/524`: Nome do Nó e as seções Definição da Tarefa, Classificação da Tarefa e Permissões e Responsabilidade da Tarefa, com os campos, as ajudas e os textos de cada uma. Conferido de novo em 2026-12-23, campo a campo, com a ordem, a largura e os grupos (prints `dev-10` a `dev-14`) |
| Paleta, grupo Ações | os 6 nós do develop em 2026-12-22: Formulário, Aprovação, Tarefa, E-mail, Operações CRUD e Notificação de Comparação. O 6º veio dos textos do código, sem conferência na tela |

O que mudou dentro da casca está em `DECISOES.md`, "A fronteira" e "Rodada 13".
