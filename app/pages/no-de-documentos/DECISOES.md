# Decisões: Nó de Documentos no Spaceflow

## Rodada 0 · 2026-12-03 · comparação das organizações (parada combinada)

- **Pedido (literal):** a demanda inteira está no `BRIEFING.md`, primeira seção. Combinado: parar aqui para a
  redatora escolher a organização antes do protótipo.
- **Base:**
  - `BRIEFING.md`: o que o produto já tem e o mínimo viável MV1 a MV9;
  - `PESQUISA.md`: 22 produtos.

### Os 3 fatos que decidem

1. **O mercado não separa por formato.** Nenhum dos 22 produtos tem 1 nó por tipo de arquivo. Eles têm 1 ação
   "Gerar documento" com o formato como campo, e o modelo limita o formato:
   - modelo de texto sai em DOCX ou PDF;
   - modelo de planilha sai em XLSX ou PDF.
2. **No ENSPACE, a chancela é um carimbo aplicado no PDF.** Ela não é um passo de aprovação. O Carimbo do Usuário
   precisa de uma pessoa que conclua uma tarefa, e por isso o fluxo antigo a liga à tarefa de revisão:
   - a pessoa revisa o documento;
   - ao concluir a tarefa, o PDF sai com a chancela dela.

   Um nó automático só aplica o Carimbo Único ou a chancela de quem disparou o fluxo.
3. **O produto já tem quase tudo, separado:**
   - o modelo DOCX da categoria;
   - a conversão para PDF;
   - a chancela, nas regras do módulo novo de assinatura;
   - juntar PDFs;
   - o nó Aprovação;
   - o nó Assinatura, cujo servidor já aplica a chancela.

   O que falta é juntar as peças num nó e ter o passo humano que mostra o arquivo e carimba ao concluir.

### As organizações

| | A. 1 nó para tudo | B. 3 nós, 1 por formato | **C. 1 nó Gerar + 1 nó Chancelar** |
|---|---|---|---|
| **Nós na paleta (grupo Documentos)** | Gerar documento | Gerar PDF, Gerar DOCX, Gerar planilha | **Gerar documento** e **Chancelar documento** |
| **Formato** | campo do nó, filtrado pelo modelo | o nó já é o formato | campo do Gerar, filtrado pelo modelo |
| **Chancela** | seção do nó, só Carimbo Único ou de quem disparou (o nó é automático) | seção repetida no Gerar PDF | **automática no Gerar** (Carimbo Único ou de quem disparou) **e humana no Chancelar** (o carimbo de quem chancela, ao concluir) |
| **Revisão humana antes do carimbo (MV9)** | não cobre, ou o nó ganha um modo manual como o da Assinatura, com 2 saídas | não cobre | **cobre:** o Chancelar abre o documento para a pessoa revisar, com as saídas Chancelado e Recusado |
| **Paridade com o fluxo antigo (MV1 a MV9)** | 7 de 9 sem modo manual; 9 com ele, mas o nó vira 2 coisas | 7 de 9 | **9 de 9** |
| **Quem faz assim** | Carbone, Plumsail, Templafy, Formstack | ninguém | a geração como os geradores; a revisão como o passo de aprovação de todos os construtores, com 2 coisas que nenhum deles faz: mostrar o arquivo e carimbar |
| **O que pesa contra** | o carimbo do revisor fica de fora, ou o nó fica pesado | painel repetido 3 vezes; muda o nó quando muda o modelo; DOCX e PDF saem do mesmo modelo | 1 nó a mais na paleta; quem só quer carimbo automático pode procurar no lugar errado (resolvido com a seção de chancela no Gerar) |

**Recomendação: C.** Ela cobre os 9 itens do mínimo viável sem pôr tarefa humana dentro do nó automático e segue o
padrão do mercado: gerar num passo, aprovar em outro. O ENSPACE ganha o que nenhum produto pesquisado tem:
- o arquivo na tela de quem decide;
- o carimbo de quem chancela, aplicado ao chancelar.

### Como C fica, em 1 frase por nó

- **Gerar documento.** Seções:
  1. Modelo: os Templates de Documentos da categoria;
  2. Item: de onde vêm os dados;
  3. Variáveis: as do modelo, com aviso das que não resolvem, e as extras do fluxo;
  4. Saída: formato e nome do arquivo;
  5. Onde guardar: o campo do item;
  6. Chancela, opcional, só em PDF;
  7. Juntar PDFs, opcional;
  8. Testar com um item.

  Saída do nó: o arquivo, como variável.
- **Chancelar documento.** Tarefa humana:
  - recebe o arquivo do nó anterior ou de um campo;
  - a pessoa abre, revisa e escolhe Chancelar ou Recusar, com motivo;
  - ao chancelar, o DOCX vira PDF, junta os anexos se configurado e recebe o carimbo de quem chancelou ou o
    Carimbo Único;
  - grava no campo.

  Saídas: Chancelado (com o PDF como variável) e Recusado.
- **Assinatura eletrônica, sem mudança de lugar.** O modal ganha a mesma seção de chancela, que o servidor já aceita
  e a tela ainda não mostra.

A seção de chancela é a mesma peça nos 3 nós: tipo, posição, tamanho e imagem, nas regras do módulo novo. Chancela
que não resolve recusa e diz o motivo, em vez de passar calada.

```mermaid
flowchart LR
    G([Gatilho: contrato criado]) --> D[Gerar documento<br/>modelo Contrato · DOCX]
    D --> C{Chancelar documento<br/>jurídico revisa}
    C -- Chancelado --> A[Assinatura eletrônica<br/>PDF chancelado]
    C -- Recusado --> E[E-mail ao solicitante]
    A --> F([Fim])
    E --> F
```

### O que fica para a redatora decidir junto

1. **Organização:** A, B ou C.
2. **Planilha:** entra já, e de qual jeito?
   - **a.** Modelo XLSX preenchido, que o editor ONLYOFFICE da categoria precisa aceitar (pergunta para o dev).
   - **b.** Tabela montada de uma lista de itens, sem modelo, como o n8n e o relatório que o produto já tem.
   - **c.** As 2.
3. **Saída "Prazo esgotado"** no Chancelar: nenhum produto tem as 3 saídas.

### Pendente antes do protótipo

- Explorar por dentro o Pipefy e o monday (`PESQUISA.md`). A conta temporária do Pipefy pede o sim da redatora.

## Rodada 1 · 2026-12-03 · o protótipo de "Gerar documento"

- **Pedido (literal):**
  > sobre o ponto 2: o nome do nosso nó também pode ser gerar documento. o nó de assintura com chancela ainda nao foi
  > mergeado, entao pode buscar o pr sobre ele no github com o gh se quiser ver melhor, e usar /investigar-codigo pra
  > ver como foi aplicado. pode ir com a opçao C pra prototipar. sobre minhas decisoes: Planilha: as 2 coisas; Prazo
  > esgotado: se o nó Chancelar ganha uma 3ª saída para quando o prazo da tarefa vence. CHANCELAR vai ser um nó
  > separado??? estranho isso. deve estar no próprio nó de documento, acredito. a não ser que voce defenda muito bem
  > que tem que ser separado.

### A chancela fica dentro do "Gerar documento"

A C da rodada 0 muda num ponto: o Chancelar deixa de ser um nó e vira um **modo** do Gerar documento. Não há defesa
boa para separar:
- **O nó de Assinatura já faz assim.** Ele tem o modo automático e o modo manual, que cria uma tarefa para uma pessoa
  dentro do próprio nó. O dev já conhece o padrão e o usuário já o viu.
- **A chancela é do documento.** Separada, ela pede que a pessoa ligue 2 nós e arraste o arquivo de um para o outro.
  Junto, o arquivo nasce, é revisado e é carimbado no mesmo lugar.
- **O fluxo antigo é igual:** a tarefa que gera o PDF é a mesma que chancela.

O que se perde: chancelar um arquivo que não nasceu no fluxo (um anexo que o cliente subiu). Resolvido com a
**Origem** "Arquivo de um campo ou variável": o nó não gera, só revisa, converte e carimba.

### Como o nó fica

| Seção | O que pede |
|---|---|
| **Modo** | Automático (1 saída) ou Com revisão e chancela (tarefa para uma pessoa; 2 ou 3 saídas) |
| **Origem** | Modelo da categoria, Tabela de itens (planilha sem modelo) ou Arquivo de um campo ou variável |
| **Modelo e item** | o Template de Documentos da categoria e o item que dá os dados; as variáveis do modelo com aviso das que não resolvem |
| **Saída** | o formato, filtrado pela origem: modelo de texto → DOCX ou PDF; modelo de planilha → XLSX ou PDF; tabela de itens → XLSX; e o nome do arquivo com variáveis |
| **Onde guardar** | o campo do item; o arquivo também segue como variável |
| **Chancela** | a seção do PR do nó de Assinatura, igual: tipo, posição com a prévia da página, tamanho e imagem. Só com saída em PDF |
| **Juntar PDFs** | os PDFs de um campo ou variável, depois do documento |
| **Revisão** (só no modo com revisão) | quem revisa, o prazo, o que fazer quando o prazo vence |
| **Testar com um item** | a prévia do arquivo com o dado de um item, com a marca TESTE |

### Planilha: as 2 coisas

- **Modelo de planilha:** um Template de Documentos em XLSX, preenchido como o DOCX. Pergunta para o dev: o editor do
  ONLYOFFICE da categoria aceita modelo XLSX hoje? **Retirado na rodada 4:** o modelo da categoria é de texto.
- **Tabela de itens:** sem modelo. A pessoa escolhe a categoria, o filtro e as colunas; sai 1 linha por item.

### Prazo esgotado: opcional, desligado por padrão

No modo com revisão, o campo **Quando o prazo vencer** tem 3 opções: Manter a tarefa aberta (padrão), Seguir pela
saída Prazo esgotado, Seguir como Recusado. A 3ª saída só aparece no nó quando a 2ª opção está escolhida. Nenhum
produto pesquisado tem as 3 saídas; o ENSPACE tem prazo em toda tarefa, então a saída dá destino ao que vence.
**Confirmado pela redatora em 2026-12-03** ("Confirmo"): opção desligada por padrão, "Manter a tarefa aberta" como
padrão e a 3ª saída só quando escolhida.

### A fronteira

- **Muda:** o nó do grupo Documentação deixa de ser "Em Breve", passa a se chamar Gerar documento e ganha o modal
  inteiro; a tarefa de revisão mostra o documento e os botões Chancelar e Recusar.
- **Não muda:** a casca das Configurações, o editor do Spaceflow, os outros nós, o nó de Assinatura, os Templates de
  Documentos da categoria e a Gestão de Membros (de onde vem a chancela do usuário).

### Tipo de chancela em lista, não em cartões

O PR da chancela no nó de Assinatura usa 2 cartões de rádio (Chancela única e Chancela do usuário). Aqui o campo é
uma lista de seleção com "?" em cada opção: é a regra da casa para escolha em modal de configuração. Os rótulos e as
ajudas são os do PR.

### O quadro de Tarefas Rápidas é reduzido

A tarefa de revisão aparece num quadro com só as colunas e os cartões necessários para abri-la. A tela inteira de
Tarefas Rápidas já está copiada no protótipo `origem-da-tarefa`; repetir aqui não muda nada na proposta.

### Perguntas em aberto

| # | Pergunta | Para quem |
|---|---|---|
| 1 | ~~O editor do ONLYOFFICE da categoria aceita modelo XLSX?~~ Retirada na rodada 4, com o modelo de planilha | dev |
| 2 | No fluxo antigo, a tarefa Juntar PDF ignora a chancela do usuário. Aqui a chancela entra em todas as páginas, anexos juntados inclusive. Confirmar que é o comportamento desejado | redatora e dev |
| 3 | Execução sem quem disparou (webhook, agendamento) com Chancela do usuário no modo automático: o nó para com erro, como no PR. Manter ou cair para a chancela única? | redatora |


## Rodada 2 · 2026-12-03 · modo e chancela em 2 chaves, e o estado inicial

O pedido da redatora:

> "o modo pode ser automatico ou manual, nao? [...] parece ser 2 chaves: automatico ou manual (com revisao)
> aplicar chancela (sim ou nao), e aí uma coisa cruza com a outra."
>
> "aproveite a rodada 2 pra prototipar o nó em estado inicial ok? sem nenhuma informaçao preecnhida"

### Modo de execução e chancela são independentes

No fluxo antigo, "Inserir Chancela" é uma chave da ação da tarefa, e a tarefa pode ser de uma pessoa ou automática.
A rodada 1 juntou as 2 coisas no modo "Com revisão e chancela"; a rodada 2 separa.

| | Sem chancela | Com chancela |
|---|---|---|
| **Automático** | Gera e segue. 1 saída | Gera, carimba e segue. Chancela do usuário: de quem disparou |
| **Manual** | Tarefa com Aprovar e Recusar | Tarefa com Chancelar e Recusar. Chancela do usuário: de quem revisa |

- **O campo:** "Modo de execução", com Automático (padrão) e "Manual (tarefa de revisão)". O nome do campo, os
  valores (`automatic`, `manual`) e o padrão são os do nó de Assinatura em develop, para os 2 nós falarem igual.
- **As saídas:** Aprovado, Recusado e, quando escolhido, Prazo esgotado, com ou sem chancela. Ligar a chancela não
  renomeia as ligações do fluxo.
- **O botão da tarefa:** Chancelar com a chancela ligada, Aprovar sem ela. O título da tarefa segue: "Revisar e
  chancelar o contrato" ou "Revisar o contrato".
- **Variáveis de saída:** "Decidido em" sempre no modo manual; "Chancelado em" só com a chancela ligada.
- **Quem revisa:** o "(sem chancela)" ao lado do nome só aparece quando o nó pede a chancela do usuário.

### O estado inicial

O nó recém-adicionado pela paleta abre com só os padrões do produto: modo Automático e chancela desligada. Nome do
nó, origem, formato e nome do arquivo ficam em branco. O formato fica desligado até a origem ser escolhida ("Escolha
a origem primeiro."), e escolher a origem marca o 1º formato que ela permite. Juntar e Chancela ficam desligados até
o formato ser PDF. O card no canvas mostra quantos erros faltam corrigir.

### A fronteira

- **Muda:** o campo Modo vira Modo de execução; a chancela vale nos 2 modos; as saídas passam a Aprovado e Recusado;
  a tarefa ganha Aprovar; o nó novo abre em branco.
- **Não muda:** o resto do modal, a casca, o quadro de Tarefas Rápidas e as decisões da rodada 1 (chancela dentro do
  nó, planilha nas 2 formas, Prazo esgotado desligado por padrão).

## Rodada 3 · 2026-12-03 · os campos na ordem da configuração

O pedido da redatora:

> "pra mim faz sentido selecionar o tipo de arquivo que quero gerar antes de selecioar a origem, já que a origem é
> filtrada prlo tipo de arquivo [...] a ordem de disposiçao dos campos deve ser justamente a ordem logica da
> configuraçao pra leitura do usuario"

### O formato vem primeiro

Quem configura sabe o arquivo que quer: um PDF para chancelar, um DOCX para editar, um XLSX para trabalhar os números.
O formato filtra o resto:

| Formato | Origens | Modelos |
|---|---|---|
| PDF | Modelo da categoria, Arquivo de um campo ou variável | texto e planilha |
| DOCX | Modelo da categoria (entra sozinho) | só texto |
| XLSX | Modelo da categoria, Tabela de itens | só planilha |

Sem formato, a origem fica desligada ("Escolha o formato primeiro."). Trocar o formato tira a origem e o modelo que
não servem mais. Juntar e Chancela só aparecem com PDF, e a ajuda do formato avisa: "Chancela e união de documentos
só existem em PDF."

### A ordem do modal

| # | Seção | Campos | Por que aqui |
|---|---|---|---|
| 1 | Geral | Nome do nó | identifica o nó |
| 2 | Documento | Formato, Origem, Modelo (ou colunas, ou arquivo), Item com os dados | o formato filtra a origem, a origem abre os campos dela |
| 3 | Arquivo gerado | Nome do arquivo, Guardar no campo | o nome usa a extensão do formato e as variáveis da origem |
| 4 | Juntar documentos | Unir documentos em um PDF (só PDF) | o arquivo junta os anexos antes de qualquer revisão |
| 5 | Execução | Modo de execução e, no Manual, a revisão logo abaixo | quem decide e quando; define as saídas do nó |
| 6 | Chancela | Inserir chancela e as opções (só PDF) | no Manual, a chancela entra na aprovação; a chancela do usuário depende de quem revisa |
| 7 | Testar com um item | prévia | confere tudo o que veio antes |

A ordem segue a execução do nó: gera, junta, espera a revisão (no Manual) e chancela.

**Diferença do nó de Assinatura:** lá o Modo de execução é o 1º campo, porque no Manual os outros campos viram
opcionais e só preenchem a tarefa. No "Gerar documento", o modo não muda o que se configura no documento, então ele
vem depois do documento.

## Rodada 4 · 2026-12-03 · a origem limita menos o formato

O pedido da redatora:

> "voce nao ta limitando demais o tipo de doc pelo lugar de onde estao vindo os dados? da categoria eu posso fazer o
> tipo de doc que eu quiser. de um arquivo tambem, teoricamente. unica limitaçao é por modelo de documento de
> categoria. aí eu só posso gerar pdf ou docx mesmo."

### O mapa novo

| Origem | Rodada 3 | Rodada 4 | Por quê |
|---|---|---|---|
| Tabela de itens da categoria | só XLSX | PDF, DOCX e XLSX | o back-end já gera os 4 formatos (PDF, DOCX, XLSX e CSV) a partir de dados, sem modelo: é o gerador de arquivos do agente de IA |
| Modelo de documento da categoria | PDF, DOCX e XLSX (modelo de planilha) | PDF e DOCX | o modelo da categoria é de texto; o modelo de planilha era proposta da rodada 1 e sai, com a pergunta 1 |
| Arquivo de um campo ou variável | só PDF | só PDF | a conversão do PR da Assinatura aceita DOCX, DOC, ODT e RTF e entrega PDF; manter o formato do arquivo não gera nada, e PDF para DOCX perde a formatação |

Com o formato primeiro (rodada 3), o filtro fica:

| Formato | Origens |
|---|---|
| PDF | as 3 |
| DOCX | modelo ou tabela de itens |
| XLSX | só tabela de itens, escolhida sozinha e travada |

Trocar para XLSX com o modelo escolhido troca a origem para a tabela de itens. A lista de modelos não mostra mais a
família (Texto ou Planilha), porque todo modelo é de texto.

**Tabela em PDF ou DOCX:** o nome da categoria vira o título e a contagem de itens fica embaixo; em PDF, a chancela e
o "Unir documentos" valem como em qualquer PDF. Cenário novo: "Automático, relatório de itens em PDF", com chancela
única.

![PDF: as 3 origens](evidencias/proposta-26-pdf-tres-origens.jpg)

![DOCX: modelo ou tabela de itens](evidencias/proposta-27-docx-modelo-ou-tabela.jpg)

![XLSX: a tabela de itens entra sozinha no lugar do modelo](evidencias/proposta-28-xlsx-so-tabela.jpg)

![Prévia do relatório de itens em PDF, com a chancela única](evidencias/proposta-29-relatorio-pdf-chancelado.jpg)

### A fronteira

Muda: as origens de cada formato, o texto da origem e da tabela de itens nos 3 idiomas, a prévia da tabela em PDF e
DOCX, e o cenário novo. Não muda: a ordem dos campos (rodada 3), o modo, a chancela, a revisão e a casca.

## Rodada 5 · 2026-12-03 · o formulário sem o teste

O pedido da redatora:

> "exclua do nó a parte de "testar com um item". isso nao pode fazer parte do formulário."

- Sai a seção 7, "Testar com um item": o item de teste, o botão "Gerar prévia" e a janela da prévia com a marca TESTE.
  A prévia do relatório em PDF da rodada 4 (print 29) era essa janela e também sai.
- O formulário termina na Chancela. A ordem das 6 seções que ficam é a da rodada 3.
- Fica a miniatura da página na Chancela, que mostra o canto onde o carimbo cai: ela é da seção do PR do nó de
  Assinatura e não gera documento.
- A tarefa de revisão continua mostrando o documento: é o que quem revisa aprova, fora do formulário do nó.

![O formulário termina na Chancela, sem a seção de teste](evidencias/proposta-30-formulario-termina-na-chancela.jpg)

### A fronteira

Muda: o fim do formulário do nó. Não muda: as seções, o mapa de formato e origem (rodada 4), a tarefa de revisão e a
casca.

## Rodada 6 · 2026-12-03 · Todos ou Alguns itens, ajudas e quem revisa por variável

O pedido da redatora:

> "pra selecionar se é todos os itens ou com filtro, deve ser só 2 opçoes: todos os itens, alguns itens. e se a pessoa
> quiser so alguns, ela deve montar os filtros como seria na propria tela do item da categoria. [...] e na hora de
> selecionar coluna a pessoa deve poder seleiconar tudo de uma vez ou limpar a seleçao. [...] "guardar no campo". o nome
> ta completamente estranho. [...] botar help em TODOS os campos em que um help for necessario aí no form. [...] o campo
> de quem revisa deve aceitar variavel tambem"

### O que o código do develop diz (lido em 2026-12-03, pela skill investigar-codigo)

- **Filtros da tela de itens:** o painel "Filtros por campo" monta uma lista de filtros, cada um com campo, operador e
  valor, e o item precisa atender a todos. Não há grupo nem "Ou". A visualização salva guarda essa mesma lista.
- **Operadores por tipo de campo:** texto tem Igual, Diferente, Contém e Não contém; número e moeda têm Igual, Maior,
  Maior ou igual, Menor e Menor ou igual; data tem A partir de e Até; lista e membro têm Inclui um dos e Não inclui
  nenhum dos.
- **O back aceita esse filtro** na consulta de itens da categoria, no mesmo formato. O nó CRUD já guarda parâmetros de
  filtro com campo, operador e valor, e troca a variável pelo valor na execução. Logo, o nó pode guardar os filtros da
  tela de itens sem formato novo.
- **Selecionar todos e Limpar** já existem no rodapé das listas de seleção múltipla do produto (o seletor de membros e o
  filtro de opções da tela de itens), com esses rótulos.
- **Quem revisa por variável:** a tarefa do fluxo da categoria já aceita, em "Atribuir a", uma variável com o e-mail de
  um membro, conferido na execução. O nó segue o mesmo padrão.

### O que mudou

- **Itens:** 2 opções, "Todos os itens" e "Alguns itens".
  - "Alguns itens" abre os filtros: campo, operador e valor por linha, ligados por "E", com "Adicionar filtro" e a
    lixeira por linha.
  - Os operadores e os rótulos são os da tela de itens, por tipo de campo.
  - O valor aceita variável arrastada do painel Variáveis de Entrada. Com variável, a contagem diz que o total sai na
    execução; sem variável, diz quantos itens atendem hoje ("Hoje, 3 de 6 itens atendem aos filtros.").
  - Sem filtro completo, o campo acusa erro ao salvar.
  - A tabela do documento e da tarefa de revisão mostra só os itens que atendem.
- **Colunas:** o rodapé da lista tem a contagem ("4 de 8 selecionadas"), "Limpar" e "Selecionar todos".
- **"Guardar no campo" virou "Salvar o arquivo no item"**, e a opção vazia virou "Não salvar no item". A instrução
  embaixo explica que, em qualquer caso, o arquivo segue como variável para os próximos nós.
- **Ajuda em todo campo que precisa:** o "?" ao lado do rótulo, com o que o campo é, em Formato, Origem, Modelo, Item
  com os dados, Categoria, Itens, Colunas, Ordenar por, Arquivo, Nome do arquivo, Salvar o arquivo no item, Documentos
  a juntar, Modo de execução, Quem revisa, Instruções para quem revisa, Prazo, Quando o prazo vencer, Tipo de chancela,
  Tamanho da chancela e Imagem da chancela. A instrução embaixo do campo diz como preencher, onde isso ajuda. O "?" é
  o mesmo desenho do "Nome do Nó" do develop.
- **Quem revisa aceita variável:** escolhe-se um membro ou arrasta-se uma variável com o e-mail de um membro (um campo
  de membro do item, por exemplo). A variável aparece como chip, com o nome do campo e o X para tirar.
  - Com chancela do usuário e quem revisa por variável, um aviso diz que a chancela é conferida na execução: sem
    chancela cadastrada, a tarefa avisa e só deixa aprovar depois do cadastro.

![Alguns itens com 2 filtros, Status e Valor mensal: 3 de 6 itens atendem](evidencias/proposta-31-alguns-itens-com-filtros.jpg)

![Colunas com a contagem, Limpar e Selecionar todos](evidencias/proposta-32-colunas-selecionar-todos.jpg)

![Salvar o arquivo no item, com a ajuda aberta](evidencias/proposta-33-salvar-o-arquivo-no-item-com-ajuda.jpg)

![Quem revisa com a variável Responsável jurídico](evidencias/proposta-34-quem-revisa-por-variavel.jpg)

![Chancela do usuário com quem revisa por variável: o aviso](evidencias/proposta-35-chancela-do-usuario-com-revisor-variavel.jpg)

Conferido em PT e ES, sem erro no console.

### A fronteira

Muda: o campo Itens e os filtros, o rodapé das Colunas, o nome de "Salvar o arquivo no item", as ajudas e instruções
dos campos e Quem revisa. Não muda: as seções e a ordem (rodada 3), o mapa de formato e origem (rodada 4), o fim do
formulário na Chancela (rodada 5), a tarefa de revisão e a casca.

## Rodada 7 · 2026-12-03 · a tarefa de revisão na gaveta de tarefa do develop

> "na simulaçao de como a pessoa preencheria a tarefa, voce tem que simular corretamente o que seria o front da tarefa
> no spaceflow. olhe como é nossa sidebar. [...] pra simular de modo realista e saber o que caberia e o qe nao, no
> formato de sidebar que temos hoje."

### O que o código e a tela do develop mostram (2026-12-03, pela skill investigar-codigo e na tela)

- **A tarefa abre numa gaveta à direita, por cima do quadro de tarefas.** Ela nasce com 700 px e se redimensiona pela
  borda esquerda, de 400 a 1400 px.
- **A gaveta tem 2 colunas:** a sidebar de detalhes, recolhida por padrão num trilho de ícones, e as abas Tarefa, Item,
  Comentários e Logs de Auditoria. A aba Tarefa leva o "!" enquanto a tarefa pede ação.
- **Quanto cabe:** numa janela de 1920 px, com a sidebar recolhida, o conteúdo tem 624 px; com a sidebar aberta, 360 px.
- **A ordem da aba Tarefa:** o cabeçalho (só com a sidebar recolhida), "Detalhes da tarefa" (nome, descrição,
  responsável, colaboradores, prioridade e datas) e a seção "Ação", com "Complete a ação necessária para avançar nesta
  tarefa".
- **A tarefa de aprovação de hoje** é um campo de escolha "Aprovação", com Aprovado e Rejeitado, e Rejeitado pede
  "Motivo". Quem decide clica em "Concluir tarefa", no rodapé fixo, ao lado de "Salvar alterações" e "Guardar
  progresso". Não há botão de aprovar nem de recusar.
- **O campo de PDF do produto** mostra o arquivo numa linha, com olho e download, e abre o documento num modal largo.
- **Achado do produto:** com a sidebar aberta, o rodapé corta "Salvar alterações" (dev-09). Fica como está na casca.

![Develop: a tarefa de aprovação na gaveta, sidebar recolhida](evidencias/dev-06-tarefa-de-aprovacao-na-gaveta.jpg)

![Develop: a seção Ação com o campo Aprovação](evidencias/dev-07-tarefa-de-aprovacao-secao-acao.jpg)

![Develop: Rejeitado abre o Motivo](evidencias/dev-08-tarefa-de-aprovacao-rejeitado-e-motivo.jpg)

![Develop: a sidebar aberta deixa 360 px e corta o rodapé](evidencias/dev-09-tarefa-de-aprovacao-sidebar-aberta.jpg)

Para ver isso no develop, ficaram no workspace de exploração o fluxo de teste 2015 e a tarefa #16435, pendente.

### O que mudou

- **A tela de quem revisa virou a gaveta do develop**, por cima do quadro de Tarefas Rápidas: 700 px, redimensionável
  de 400 a 1400 px, sidebar recolhida, as 4 abas, o rodapé fixo. Tudo isso é casca, copiada sem melhoria.
- **A decisão mora na seção "Ação"** (PROPOSTA), na ordem:
  1. o aviso "Revise o documento", que diz onde a chancela entra e por qual saída o fluxo segue;
  2. o documento gerado numa linha de arquivo, como o campo de PDF: olho, download e editar;
  3. a linha da chancela, ou o aviso de quem não tem chancela cadastrada, com Aprovado desligado;
  4. o campo "Aprovação", com Aprovado e Recusado, e Motivo obrigatório no Recusado;
  5. depois de concluir, o aviso com o resultado, e o rodapé some.
- **Sai o painel largo da rodada 1**, com o documento ao lado e os botões Recusar e Chancelar. Em 624 px não cabe uma
  página A4 legível; em 360 px, menos ainda. O documento inteiro abre no modal (768 px), por cima da gaveta.
- **Recusado, não Rejeitado:** o produto diz "Rejeitado" na tarefa de aprovação; o protótipo mantém "Recusado" porque é
  o nome da saída do nó aprovado na rodada 2. O dev escolhe um dos 2 e usa o mesmo na saída e na tarefa.
- **A aba Item** mostra os campos do item; Comentários e Logs de Auditoria seguem o develop, com "Concluiu" no log
  depois da decisão.

![A tarefa de revisão na gaveta, sidebar recolhida](evidencias/proposta-36-tarefa-na-gaveta-do-develop.jpg)

![A seção Ação: aviso, documento, chancela e Aprovação](evidencias/proposta-37-tarefa-secao-acao.jpg)

![Recusado sem Motivo: o erro ao concluir](evidencias/proposta-38-tarefa-recusado-pede-motivo.jpg)

![O documento inteiro no modal, por cima da gaveta](evidencias/proposta-39-tarefa-visualizador-do-documento.jpg)

![Concluída com Aprovado: chancela aplicada, resultado e rodapé fora](evidencias/proposta-40-tarefa-concluida-com-chancela.jpg)

![Sidebar aberta: o nome do arquivo trunca e o rodapé corta, como no develop](evidencias/proposta-41-tarefa-com-a-sidebar-aberta.jpg)

![Quem revisa sem chancela cadastrada: o aviso e Aprovado desligado](evidencias/proposta-42-tarefa-revisor-sem-chancela.jpg)

Conferido em PT e ES, sem erro no console.

### A fronteira

Muda: o conteúdo da seção "Ação" da aba Tarefa (os 5 itens PROPOSTA). Não muda: a gaveta, a sidebar, as abas,
"Detalhes da tarefa", o rodapé e o quadro ao fundo, copiados do develop; e o formulário do nó (rodadas 1 a 6).

## Rodada 8 · 2026-12-03 · Rejeitado na saída e na tarefa

> "use Rejeitado na saída e na tarefa"

### O que mudou

- **"Recusado" virou "Rejeitado"** em PT, o rótulo da tarefa de aprovação do develop: a saída do nó no canvas, a
  opção da tarefa, o resultado depois de concluir, "Seguir como Rejeitado" em "Quando o prazo vencer", a contagem das
  saídas e as ajudas de Modo de execução e Quem revisa. "Motivo da recusa" virou "Motivo da rejeição", e o e-mail do
  exemplo avisa "sobre a rejeição". EN ("Rejected") e ES ("Rechazado") já usavam a palavra do produto.
- **Depois de concluir com Rejeitado, a linha da chancela sai da tarefa:** ela dizia que a chancela ia entrar, e não
  entra.

![A saída Rejeitado no canvas](evidencias/proposta-44-saida-rejeitado-no-canvas.jpg)

![A tarefa concluída com Rejeitado e o motivo](evidencias/proposta-43-tarefa-rejeitado-concluida.jpg)

Conferido em PT, sem erro no console.

### A fronteira

Muda: o rótulo Rejeitado e a linha da chancela depois da rejeição. Não muda: o resto do nó e da tarefa (rodadas 1 a 7).

## Requisitos e card · 2026-12-04

- **Pedido (literal):** "pode criar os epicos separados em cards e tarefas do card no enspace pra esse item, e me
  devolva a tabela de tudo o que foi criado pra eu rastrear. mas antes de criar no enspace, me diga aqui a separaçao
  entre epicos que pretende fazer pra eu validar"
- **Corte em 3 épicos**, validado pela redatora: Gerar documento (7 partes), Chancela no documento (2 partes) e Revisão
  do documento (5 partes). Requisitos em `requisitos/`, 1 pasta por épico, com IDs que não se repetem entre eles.
- **Ajustes no texto antes do card:**
  - a RN901 (formato × origem) e a RN952 (saídas por modo) viraram frase, porque a tarefa não leva tabela de decisão;
  - cada `epico.md` ganhou o Problema, e "O que é" passou a se chamar Proposta, como pede o card de user story.
- **Cards no ENSPACE** (desenvolvimento-enlighten2), com o link do protótipo e o critério de aceite no campo próprio:
  - `USE883A9CE772AF40C0B246FAAA302FF` (606118), "[SPACEFLOW] Gerar documento: o nó, o modelo, a tabela de itens, o
    arquivo e a união de PDFs", tarefas 27721 a 27727;
  - `USE60F71EFB04184E9787A3994773739` (606121), "[SPACEFLOW] Gerar documento: chancela única e chancela do usuário no
    PDF", tarefas 27728 e 27729;
  - `USEB91E69CA89C44A7392C90CD807510` (606122), "[SPACEFLOW] Gerar documento: modo Manual com a tarefa de revisão, o
    prazo e a chancela de quem revisa", tarefas 27730 a 27734;
  - responsável, tipo, prioridade, status e branch ficaram em branco, como a redatora pediu.
- **Conferido na tela** em 2026-12-04: a aba Tarefas mostra 7, 2 e 5 tarefas; a tarefa "5. Chancela de quem revisa"
  mostra as 15 caixas e os 12 prints carregados.

## Rodada 9 · 2026-12-07 · cadastro de chancelas, chancela na última página e escolha por variável

> "aplique primeiro no prototipo e se eu validar voce altera os cards e requisitos"

Origem: a demanda de um cliente com operação em 4 países (um modelo de contrato e uma chancela por filial) e os 3
pontos da redatora: várias chancelas do workspace num cadastro, a chancela como assinatura só na última página, e a
escolha do modelo e da chancela por um critério genérico, nunca por "país" como funcionalidade.

### O que o código do develop diz hoje (lido em 2026-12-07)

- **Chancela do workspace:** existe só 1, a Chancela única, enviada como arquivo dentro de cada nó ou tarefa. Não há
  cadastro: trocar a imagem pede editar cada fluxo.
- **Chancela do membro:** 1 por membro, na Gestão de Membros. O back tem um espaço para configuração da chancela do
  membro marcado como pendente.
- **Páginas:** a chancela entra em todas as páginas do PDF, sempre. A posição aceita só os 4 cantos.
- **Assinatura interna:** não existe. Os assinadores são provedores externos ligados por integração.
- **Modelo de documento:** não tem versão nem variante. A tarefa antiga Gerar Arquivo já deixa quem conclui escolher
  entre os modelos que a configuração liberou; o nó novo não tinha escolha.
- **Variável escolhendo o recurso:** o nó Assinatura já resolve o documento por variável. Nenhum nó resolve o modelo
  ou a chancela por variável.

### O que mudou

1. **Cadastro de chancelas do workspace** (Configurações › Chancelas, item novo no menu, abaixo de Gestão de
   Membros):
   - tabela com Ações (⋮ Editar, Excluir), Chancela (miniatura e arquivo), Descrição, Usada em (quantos fluxos) e
     Atualizada em;
   - Nova chancela e Editar: nome (obrigatório e único, sem diferenciar maiúscula), descrição opcional e imagem PNG ou
     JPEG até 5 MB;
   - trocar a imagem ou o nome de uma chancela em uso avisa quantos fluxos passam a usar a mudança;
   - a chancela em uso não se exclui: a janela diz em quantos fluxos ela está.
2. **O nó guarda a chancela pelo cadastro, e não pelo arquivo:** trocar a imagem no cadastro muda todos os fluxos.
   O Tipo de chancela passa a ter 4 opções:
   - Chancela do workspace: 1 chancela do cadastro, fixa no nó;
   - Chancela por variável: o valor da variável é o nome de uma chancela do cadastro;
   - Chancela do usuário: a de quem conclui a tarefa (como era);
   - Escolhida por quem revisa: só no modo Manual, entre as chancelas que a configuração libera.
   O botão "Gerenciar chancelas" leva ao cadastro.
3. **Páginas: Todas as páginas ou Somente a última página.** Somente a última é a chancela como assinatura: entra na
   última página do documento gerado. A prévia do nó mostra a página do meio sem chancela e a última com ela.
4. **Como escolher o modelo: Modelo fixo, Modelo por variável ou Escolhido por quem revisa.**
   - Por variável: o valor é o nome de um modelo da categoria. É o mesmo mecanismo da chancela por variável.
   - Escolhido por quem revisa: só no Manual. A tarefa abre com o 1º modelo da lista; trocar gera o documento de novo.
5. **Exemplo com os itens da categoria:** ao arrastar a variável, o nó mostra o que ela resolve nos 3 primeiros itens,
   com aviso quando o valor não é o nome de um modelo ou de uma chancela. Na execução, valor sem correspondência para
   o fluxo e diz o motivo.
6. **Tarefa de revisão:** com "Escolhido por quem revisa", a tarefa ganha o seletor de Modelo antes do documento e o
   de Chancela antes da aprovação. Aprovar sem chancela mostra "Selecione a chancela para aprovar". Com "Somente a
   última página", o lugar da chancela e a chancela aplicada aparecem só na última página.
7. **Dados de exemplo:** a categoria Contratos ganhou os campos de lista Modelo do contrato e Chancela do contrato, o
   modelo "Contrato de prestação de serviços em espanhol" (o documento sai em espanhol) e 4 chancelas no cadastro
   (Jurídico Aurora, Filial Buenos Aires, Filial Bogotá, Diretoria financeira).
8. **2 cenários novos no andaime:** "Automático, modelo e chancela por variável" e "Manual, quem revisa escolhe
   modelo e chancela", e o botão "Cadastro de chancelas".

### Por que assim

- **Nenhum "país" no produto:** o critério é qualquer campo do item. O cliente de 4 países cria o campo Filial; outro
  cria Idioma, Produto ou Tipo de resposta. O nó não sabe o que o campo significa: ele só lê o nome.
- **Variável no lugar de ramo:** sem ela, 4 filiais pedem 4 ramos do nó Rota com 4 nós Gerar documento. Com ela, 1 nó
  serve todas, e filial nova é só uma opção na lista e uma chancela no cadastro.
- **Cadastro em vez de upload no nó:** a imagem muda num lugar só, e o nó por variável tem onde procurar o nome.
- **Somente a última página em vez de uma assinatura interna:** o código não tem assinatura interna, e criar uma é
  funcionalidade nova (fluxo de assinantes, prova de autoria, trilha). Chancela na última página resolve o caso do
  cliente com o que a chancela já faz.

![O cadastro de chancelas do workspace](evidencias/proposta-45-cadastro-de-chancelas.jpg)

![O modelo por variável, com o exemplo dos itens](evidencias/proposta-46-modelo-por-variavel.jpg)

![A chancela por variável, só na última página](evidencias/proposta-47-chancela-por-variavel-ultima-pagina.jpg)

![Quem revisa escolhe o modelo e a chancela, na configuração do nó](evidencias/proposta-48-escolhido-por-quem-revisa.jpg)

![A tarefa com o modelo e a chancela para escolher](evidencias/proposta-49-tarefa-escolhe-modelo-e-chancela.jpg)

![O contrato em espanhol chancelado só na última página](evidencias/proposta-50-documento-chancelado-na-ultima-pagina.jpg)

![O cadastro em espanhol e no tema escuro](evidencias/proposta-51-cadastro-escuro-es.jpg)

Conferido em PT, EN e ES, no claro e no escuro, sem erro no console.

### A fronteira

Muda: o item Chancelas no menu de Configurações e a tela dele; no nó, Como escolher o modelo, Tipo de chancela e
Páginas; na tarefa, os seletores de Modelo e de Chancela e a chancela só na última página. Não muda: o resto da casca,
do nó e da tarefa (rodadas 1 a 8).

### Em aberto

- **Nome exato ou tabela de correspondência:** a variável casa pelo nome do modelo ou da chancela. Uma tabela
  "valor do campo → modelo" aceitaria rótulos diferentes dos nomes, com mais configuração.
- **Quem administra o cadastro:** a proposta supõe quem administra o workspace, como Gestão de Membros.
- **PDF juntado com "Somente a última página":** a proposta chancela a última página do documento gerado, e os PDFs
  juntados ficam sem chancela. Se a última página do arquivo final for a do anexo, a chancela não fica no fim.
- **Chancela do usuário com várias imagens:** o cadastro é do workspace; o membro continua com 1 chancela.

## Requisitos e card da rodada 9 · 2026-12-07

> "Valido, pode subir"

- **Requisitos:**
  - épico 1 ganhou a parte 8, Modelo por variável (RN231 e RN232, RF231 a RF241);
  - épico 2 refeito em 4 partes: 1. Cadastro de chancelas (RN937, RF621 a RF638), 2. Chancela do workspace no nó
    (RF601 a RF607, RF611 a RF619; a Chancela única e o envio da imagem no nó, RF608 a RF610, saíram), 3. Chancela do
    usuário e 4. Chancela por variável (RN938, RF671 a RF679); RN932 passou a tratar as páginas, e RN935 e RN936 são
    novas;
  - épico 3 ganhou a parte 6, Quem revisa escolhe o modelo e a chancela (RN961 a RN963, RF961 a RF974), e a parte 5
    passou a dizer onde a chancela entra (todas as páginas ou a última).
- **Prints:** 47 refeitos ou novos em `evidencias/requisitos/`, sem seta do mouse; cenas novas no `prints.json`
  (cadastro, variável, escolha na revisão e a tarefa com a escolha).
- **ENSPACE** (desenvolvimento-enlighten2):
  - os 3 cards com descrição, título e critério de aceite novos (606118, 606121, 606122);
  - tarefas reescritas: 27728 (1. Cadastro de chancelas), 27729 (2. Chancela do workspace no nó), 27734 (5. Chancela
    de quem revisa);
  - tarefas novas: 28355 (3. Chancela do usuário) e 28356 (4. Chancela por variável) no épico 2, 28357 (6. Quem revisa
    escolhe o modelo e a chancela) no épico 3, 28358 (8. Modelo por variável) no épico 1.
- **Conferido na tela** em 2026-12-07: a aba Tarefas do épico 2 mostra as 4 partes, e a tarefa 4 mostra as regras, as
  caixas e os prints carregados.

## Rodada 10 · 2026-12-07 · o cadastro reúne as chancelas do workspace e as dos membros

> "Sim, levar a A"

Origem: a pergunta da redatora sobre o lugar do cadastro (item próprio, aba de Gestão de Membros ou só com a chancela
por membro ligada) e a leitura do código. A opção A ficou: item próprio em Configurações, com as chancelas dos membros
na mesma lista.

### O que o código do develop diz (lido em 2026-12-07)

- A chancela do membro é um campo do próprio membro, com a nota do back de trocá-la por uma tabela própria, sem vínculo
  direto com o membro.
- A opção "chancela por membro" (`enable_stamp_custom`) fica nas configurações do workspace e só mostra o botão
  Chancela no modal do membro. A chancela única do nó não depende dela.
- As abas de Gestão de Membros são Membros, Perfis e Grupos: todas de acesso, cada uma com a própria permissão.

### O que mudou

1. **O cadastro lista todas as chancelas:** as do workspace e as dos membros, com a coluna "Pertence a" (Workspace ou o
   membro) e o filtro Todas, Do workspace e Dos membros, com a contagem.
2. **"Usada em" da chancela de membro** mostra "Chancela do usuário": ela entra nos fluxos que usam esse tipo, e não
   num fluxo escolhido.
3. **Nova chancela pede "Pertence a"**: Workspace ou um membro. Ao escolher o membro, o nome dele preenche o Nome.
   - Cada membro tem 1 chancela: o 2º cadastro mostra "<nome> já tem uma chancela. Edite a chancela existente.";
   - na edição, "Pertence a" fica travado.
4. **Trocar a imagem da chancela de um membro** avisa que vale para as próximas tarefas que ele aprovar.
5. **Excluir a chancela de um membro** é livre e avisa que, nas tarefas com a Chancela do usuário, ele só aprova depois
   de cadastrar outra.
6. **A opção "chancela por membro" desligada** esconde as chancelas dos membros, a coluna, o filtro e o campo "Pertence
   a". O item Chancelas do menu aparece sempre. O andaime tem a chave para ver os 2 estados.
7. **O nó continua oferecendo só as chancelas do workspace** (fixa, por variável e escolhida por quem revisa).
8. **Os textos que mandavam cadastrar a chancela em Gestão de Membros** passam a dizer Configurações › Chancelas.

![O cadastro com as chancelas do workspace e as dos membros](evidencias/proposta-49-cadastro-com-membros.jpg)

### O que não muda

- O botão Chancela do modal do membro continua, e o modal não muda na tela: o que muda é onde a imagem fica gravada, no
  mesmo cadastro. Por isso o protótipo não copia a tela de Gestão de Membros.
- Em aberto para o dev: em que plugin a tabela de chancelas mora (o de membros ou o de assinatura).
- Os requisitos e os cards ficam como estão até a validação desta rodada.

## Rodada 11 · 2026-12-07 · a lista do cadastro segue o padrão de filtros do ENSPACE

> "perceba que o modo como voce botou os filtros nao é o modo padrao de filtro do enspace. pode ver o codigo e a tela
> de tarefas agendadas, por eexemplo. ela traz o exemplo corerto da nossa tabela nova + formato de filtros rapidos .
> e todas as colunas precisam ter filtro tambem na tabela"

### O que a tela de Tarefas Programadas tem (develop, código e tela lidos em 2026-12-07)

- **1ª linha da barra** (`TablesPartsDataToolbar`): Busca, o campo de data com o período e o botão Limpar filtros, que
  só aparece com filtro ativo. À direita: Colunas e a seta que recolhe a 2ª linha, com a contagem dos filtros rápidos
  ligados.
- **2ª linha, os filtros rápidos** (`useQuickFilters`): botões que ligam e desligam. Desligado é `soft` neutro; ligado é
  `subtle`, na cor do filtro.
- **Cabeçalho da coluna** (`useTableHeaders`): ordenar, rótulo e o funil (`EntitySharedFilters*`). O funil de texto tem
  os operadores; o de seleção tem busca, Todos, Limpar e as caixas de marcar. No develop, algumas colunas ficam sem
  funil.
- **A tabela** é a `EntityRendererManyTable`, com o paginador embaixo.

### O que mudou

1. **Saem as abas Todas, Do workspace e Dos membros.** No lugar, a barra e os filtros rápidos das Tarefas Programadas.
2. **Filtros rápidos:** Do workspace, Dos membros e Sem uso em fluxos. Do workspace e Dos membros ligados juntos
   somam; Sem uso em fluxos se combina com eles. Com a chancela por membro desligada, só aparece Sem uso em fluxos.
3. **Toda coluna tem filtro** (PROPOSTA, porque no develop nem toda coluna tem):
   - Chancela e Descrição: texto, com os operadores;
   - Pertence a: seleção, com Workspace e os membros que têm chancela;
   - Usada em: seleção, com os valores da coluna;
   - Atualizada em: o período, o mesmo da barra.
4. **Toda coluna ordena**, pelo ícone antes do rótulo.
5. **Colunas** esconde e mostra as colunas, menos Chancela.
6. **Sem resultado:** a tabela diz "Nenhuma chancela atende aos filtros." e oferece Limpar filtros.
7. **A tabela e o paginador** são as cópias da tabela nova do develop, as mesmas do protótipo comunicacao-no-workspace
   (`_TabelaDoEnspace.vue`, `_FiltroDeColuna.vue`, `_Paginador.vue`).

![A lista com a barra, os filtros rápidos e o funil da coluna Usada em aberto](evidencias/proposta-50-filtros-no-padrao-do-enspace.jpg)

Conferido no Chrome: os 3 filtros rápidos, o funil de seleção (Pertence a), o funil de texto (Chancela contém
"filial"), a ordem por data nos 2 sentidos, a seta que recolhe a 2ª linha com a contagem, a opção de chancela por
membro desligada e o estado vazio. Em espanhol, no tema escuro: título "Sellos" e o funil "Pertenece a" com as
opções (sem evidência visual: o servidor local recarregou a página antes do print).

### O que não muda

- O botão "Filtros de campo" das Tarefas Programadas fica de fora: ele abre os filtros dos campos da categoria do item,
  e a chancela não tem campos além das colunas.
- A barra do protótipo fica por cima da tela; a lista ganhou espaço embaixo para o paginador aparecer.
- Os requisitos e os cards ficam como estão até a validação das rodadas 10 e 11.

## Requisitos e card das rodadas 10 e 11 · 2026-12-07

> "com isso feito, pode entender como validado e atualizar os cards no enspace."

- **Requisitos:**
  - épico 2, parte 1 (Cadastro de chancelas): as chancelas dos membros no cadastro (RN940 a RN942), "Pertence a" na
    lista e no modal (RF650, RF657 a RF659), o aviso de troca de imagem e de exclusão da chancela do membro (RF660,
    RF661), o botão Chancela do modal do membro gravando no cadastro (RF662) e o clique na linha (RF663);
  - épico 2, parte 5 nova (Busca, filtros e ordem da lista): RN944, RN945, RF625 e RF639 a RF649, separada da parte 1
    porque o dev entrega e o QA confere à parte;
  - épico 2: RN939 nova (o nó escolhe só entre as chancelas do workspace), com o ajuste no RF614 e na RN938; a parte 3
    diz que a chancela do usuário vem do cadastro;
  - épico 3: as partes 5 e 6 apontam para Configurações › Chancelas (RN881, RF881, RF883, RF889) e listam só as
    chancelas do workspace (RF967).
- **Prints:** 38 prints novos ou refeitos em `evidencias/requisitos/`, contra o protótipo publicado. "Atualizada em"
  fica fora da tela a 1280 px: RF645 e RF646 saem num print só, com a tabela reduzida, e RF649 rola até a coluna antes
  de abrir o funil. Os grupos RF627-RF628 e RF634-RF637 deram lugar a prints por requisito e saíram da pasta.
- **ENSPACE:**
  - card 606121 (épico 2): descrição e critério de aceite reescritos; tarefas 1 a 4 (27728, 27729, 28355, 28356)
    reescritas; tarefa 5, "Busca, filtros e ordem da lista", criada (28414);
  - card 606122 (épico 3): tarefas 5 e 6 (27734, 28357) reescritas; a descrição não muda.
- **Conferido:** a aba Tarefas do 606121 mostra as 5 partes; a tarefa 5 aberta mostra 12 caixas de marcar e 11
  prints carregados.
- **Acompanhamento no workspace produtos:** o card PROBB388237943A4D4490B1C379F0818 ("Garantir que os desenvolvimentos
  do projeto de eficiência operacional cheguem a produção") ganhou o grupo "Nó Gerar documento do Spaceflow", com os
  títulos atuais dos 3 épicos, o que cada um entrega, a ordem de entrega e o link do protótipo; o card do BENI ficou num
  grupo próprio. As tarefas 28255, 28256 e 28257 do card passaram aos títulos atuais, a pedido da redatora.
- **Tarefas do protótipo no card de eficiência · 2026-12-08:** a pedido da redatora, o card PROBB388237943A4D4490B1C379F0818
  ganhou 2 tarefas por protótipo aprovado:
  - "Protótipo do nó Gerar documento do Spaceflow" (28538) e "Protótipo da chancela no Word Plugin" (28539), da redatora,
    já concluídas, com o link do protótipo e os cards que saíram dele;
  - "Validar o protótipo do nó Gerar documento do Spaceflow com o caso do cliente" (28540) e "Validar o protótipo da
    chancela no Word Plugin com o caso do cliente" (28541), do Thiago Arruda (Product owner), pendentes, com o link, o
    que o protótipo cobre e o pedido de comentar na tarefa o que não atende.
  - O BENI não tem protótipo, só requisitos. A pedido da redatora, ganhou as mesmas 2 tarefas sobre os requisitos:
    "Requisitos da chancela no BENI" (28542), concluída, e "Validar os requisitos da chancela no BENI com o caso do
    cliente" (28543), do Thiago (registro no `DECISOES.md` do `chancela-no-beni`).
  - Ajuste da redatora: "thiago precisa validar os prototipos E os requisitos". As 3 tarefas do Thiago (28540, 28541 e
    28543) passaram a "Validar o protótipo e os requisitos ..." (a do BENI, só os requisitos) e trazem o link do
    protótipo e os cards do `desenvolvimento-enlighten2`, com o pedido de ler a descrição e as tarefas de cada card.
    O card do BENI não tem tarefas: a tarefa aponta a descrição e o campo Critério de Aceite.
- **Datas nas tarefas · 2026-12-08:** a tarefa rápida não tem data de início (só Vencimento e Prazo final; a data de
  conclusão o sistema grava ao concluir). Decisão da redatora: Vencimento e Prazo final na data de fim, e o início na
  descrição. Aplicado:
  - nas tarefas de protótipo (28538 e 28539) e de requisitos do BENI (28542): reabertas, com as datas e o início, fim e
    número de rodadas na descrição, e concluídas de novo;
  - nas tarefas de produção (28255, 28256, 28257, 28278, 28436 e 28437): o início na descrição, que é a criação do card.
    O Vencimento e o Prazo final esperam data prevista: nenhum card tem Início da Estória, Fim da Estória nem Release;
  - nas tarefas do Thiago (28540, 28541, 28543 e 28551, esta da `distribuicao-de-tarefas`): Vencimento e Prazo final em
    2026-12-09, a pedido da redatora;
  - card de melhoria `USED75EA62179114F2F91F11B39CC974`, "[TAREFAS RÁPIDAS] Data de início na tarefa", no
    `desenvolvimento-enlighten2`, a pedido da redatora.
- **Tarefas de protótipo nos 3 itens de acompanhamento · 2026-12-08:** a pedido da redatora, cada protótipo dela ganhou
  1 tarefa concluída, com Vencimento e Prazo final no fim e o início, o fim e as rodadas na descrição:
  - eficiência operacional (PROBB388…): nó de documentos (28538), chancela no Word (28539) e requisitos do BENI (28542);
  - pedidos do Felipe (PRO8A24…): conectores (28555), galeria (28556), timesheet (28557), comunicação (28558), tela de
    workspaces (28559) e Builder com IA, o `ia-no-spaceflow` (28560);
  - time de Produtos (PRO48601…): origem da tarefa (28561), campo obrigatório por opção (28562), nós de dados do
    Spaceflow (28563), regras de tarefas (28564) e releases no docs (28565). Os cards de dashboard por relação
    múltipla, menu da documentação e tag de relação no kanban não têm protótipo neste repositório.
  - As 19 tarefas de produção do time de Produtos e as 11 dos outros 2 itens têm o início (criação do card) na descrição.
- **Datas:** início e fim de cada protótipo pelo git (1º e último commit da pasta) e pelo histórico do Claude Code; as
  rodadas pela mensagem dos commits.
  - Criar a tarefa já com o status Concluída deixou a data de conclusão vazia. As 2 tarefas da redatora voltaram a
    Pendente e foram concluídas de novo pela ação de concluir, que gravou a data.

## Rodada 12 · 2026-12-08 · o arquivo fica no workspace, e o CRUD grava no item

> "é pra sair do nó. nao deve ter esse atalho aí. [...] A saída do nó precisa ser esse arquivo guardado, como já é a
> saída do nó de Assinatura."

### O que o develop mostra (código lido e fluxo executado em 2026-12-08)

- Desde 22/10/2026, o nó Operações CRUD grava arquivo em campo de anexos, de imagem e de PDF quando a variável aponta
  para um arquivo do workspace, com ID. Sem ID, o campo fica vazio, e na atualização apaga o que havia.
- Execução de teste no develop: o CRUD gravou 2 PDFs e 1 PNG nos 3 campos de arquivo de um item.
- O nó de Assinatura entrega o "Documento assinado" como arquivo do workspace: ID, nome, URL e tipo.

### O que mudou

1. **Sai "Salvar o arquivo no item"**, com a opção "Não salvar no item". O nó não grava em campo do item.
2. **No lugar, o aviso** "O arquivo fica guardado no workspace", com "Ele segue na variável Arquivo gerado. Para gravar
   num campo do item, use o nó Operações CRUD depois deste."
3. **Variáveis de Saída:** "Arquivo gerado" mostra as propriedades ID, Nome, URL e Tipo do arquivo, no formato do
   "Documento assinado". O painel termina com o texto de uso no Operações CRUD e no E-mail.
4. **O dado do protótipo** perde o campo do item onde guardar.

### O que não muda

- **A saída "Modelo não encontrado" não entra** (decisão da redatora em 2026-12-08): modelo por variável com valor sem
  modelo continua parando a execução com o motivo, como na rodada 9.
- O canvas do cenário continua com Assinatura e E-mail depois do nó; o CRUD aparece no aviso e no painel de saída.

### Requisitos

- Épico 1, parte 2 (Arquivo gerado): saem RF104 a RF106, P102 e P103; a RN101 diz que o nó guarda o arquivo no
  workspace e que quem grava no item é o Operações CRUD; entram RN102 (o formato do "Documento assinado"), RF109 (o
  aviso), RF110 (guardar no workspace na execução), RF111 (o CRUD grava o arquivo gerado) e P104 (prazo do arquivo
  que nenhum item usa); RF107 e RF108 ajustados.
- Épico 1: a proposta e a linha da parte 2 na tabela das partes.
- `prints.json`: saem RF104 a RF106; entram RF109, com o aviso, e RF110 e RF111, sem tela.

## Caso Argentina · 2026-12-09 · o Template de Documentos dá conta de 30 modelos num documento só

> "imagina que estamos montando para argentina: 1. Temos 30 modelos diferentes 2. Temos 4 Alvos 3. Cada alvo foi
> efetuado um tipo de modelo 4. Eu preciso enviar tudo em um doc só."

A dúvida: o Template de Documentos de hoje monta esse documento, ou é preciso outra funcionalidade? O receio era 5 IFs na
introdução, 30 IFs dentro de um FOR para as respostas e nenhum jeito de escolher a finalização.

### O cenário montado no develop (workspace de exploração, pela tela)

| Categoria | Campos | Itens |
|---|---|---|
| AR Modelo | Texto, Finalizacao, Peso, Rico (texto rico) | INTRO A, INTRO B, MODELO 1 a 3 |
| AR Alvo | Valor, Modelo (relação simples com AR Modelo) | 3 alvos: valor 100 com o modelo 1, 50 com o 2, 900 com o 3 |
| AR Expediente | Introducao (relação simples com AR Modelo), Alvos (relação múltipla com AR Alvo), Documento (Editor de Documentos) | 1 expediente com a INTRO A e os 3 alvos |

O documento saiu pelo campo Documento, em "Usar Template ENSPACE", com 4 modelos de teste.

### O que o teste provou

| Teste | Modelo | Resultado |
|---|---|---|
| C, diagnóstico | `{{= typeof data.alvos}}`, as chaves do item e o 1º alvo em JSON | A relação múltipla chega como lista de itens completos, e o modelo de cada alvo chega dentro dele, com o texto |
| A, introdução e alvos | `{{= data.introducao.data.texto}}` e `{{FOR alvo IN data.alvos}} … {{= $alvo.data.modelo.data.texto}} {{END-FOR alvo}}` | A introdução escolhida e a resposta de cada alvo saem do próprio dado, sem nenhum IF; a quebra de linha do texto fica |
| B, finalização | 3 regras: o modelo de maior peso, o alvo de maior valor e "existe finalização" | B1 trouxe a finalização do modelo 2 (peso 5), B2 a do modelo 3 (alvo de valor 900) e B3 apareceu; nenhuma precisou de IA |
| D, texto rico | `{{HTML $alvo.data.modelo.data.rico}}` | Negrito e lista do campo de texto rico chegam ao DOCX; o texto inserido assim sai na fonte padrão, não na do modelo |

Prints: `evidencias/caso-argentina/`.

### Por que os 30 IFs somem

O texto de cada modelo mora num item da categoria de modelos, e cada alvo aponta para o seu. O Template de Documentos
fica com 1 FOR e 1 linha: imprime o texto do modelo de cada alvo. Modelo novo é item novo, sem mexer no documento. A
introdução é uma relação no expediente, e a finalização é 1 regra no modelo (maior peso, alvo de maior valor ou "existe
alguma").

### O caminho da IA roteadora com 1 nó de documento por caminho

O adendo da redatora pede a IA roteadora antes, com 1 nó configurado com um modelo diferente em cada caminho. Pelo
código do develop, ele custa mais que o template:
- a IA roteadora escolhe 1 caminho por execução; 4 alvos pedem 4 execuções, e o Iterador está inativo no Spaceflow;
- 30 modelos viram 30 caminhos, cada um com o seu nó de documento: o mesmo trabalho dos 30 IFs, agora no fluxo;
- juntar os pedaços num documento só usa a união de PDFs da tarefa antiga, que começa cada parte numa página nova.

**Onde a IA entra bem:** escolher o modelo de cada alvo, e não gerar o documento. Um fluxo disparado no alvo usa a IA
para escolher o modelo e o Operações CRUD grava a relação "Modelo" no alvo; o template monta tudo no fim. Se a
finalização precisar ser escrita pela IA, o nó de IA gera o texto, o CRUD grava num campo do expediente e o template o
imprime. Esses 2 encadeamentos não foram executados neste teste.

### Recomendação

**Manter o Template de Documentos e incrementar o card**, sem funcionalidade nova:
1. **Épico 1, parte 3:** o nó deve preencher o modelo com os itens relacionados, como o campo Editor de Documentos já faz
   (relação simples como item, relação múltipla como lista, até 4 níveis). Sem esse requisito, o card não garante no fluxo o que o
   campo já faz hoje.
2. **Documentação de suporte:** a página de Templates de Documentos diz que só o Repetidor funciona como lista, e a
   relação múltipla também funciona; faltam as receitas de texto vindo da relação, de regra de maior valor e de texto
   rico. Fica como aviso à redatora, porque o en-docs é só leitura aqui.
3. **A parte 8 (modelo por variável) continua:** ela escolhe o documento inteiro (1 por idioma, por exemplo), e não o
   texto de cada alvo.

O ponto fraco é quem configura: a regra da finalização é uma expressão escrita no Word. Uma receita pronta na
documentação resolve o caso; um construtor de regra seria funcionalidade nova, e o teste não mostrou que é preciso.

### Requisito e card · 2026-12-09

- Com o ok da redatora, o épico 1, parte 3, ganhou a RN202 (o modelo recebe os itens ligados, relação simples como item
  e múltipla como lista, até 4 níveis) e o RF210 (a execução entrega esses itens por cada campo de relação da
  categoria, esteja ou não num formulário). O objetivo da parte cita os itens ligados.
- `prints.json`: RF210 sem print, como os outros comportamentos da execução.
- No ENSPACE, a tarefa "3. Modelo da categoria" do card foi reescrita com os 2 requisitos. A descrição do card não mudou.

## Centro superior e centro inferior · 2026-12-09

- **Pedido:** a chancela ganha o centro superior e o centro inferior em todo lugar onde é configurada.
- **Mudou no protótipo:** "Posição da chancela" do nó com 6 posições nos 3 idiomas; a miniatura das páginas centraliza a chancela; a ajuda e as frases da tarefa de revisão ("a chancela entra ...") dizem "no centro superior" ou "no centro inferior" para as posições novas.
- **Requisitos:** RF605, RF606, RF611, RF618 da parte 2; RF654 da parte 3; RF678 da parte 4; RF886 e RF890 da parte 5; RF972 e RF974 da parte 6; a proposta e a dependência do épico 2. A parte 2 e o épico 2 dependem do card novo [Chancela no centro superior e no centro inferior da página](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEBCE9AE2B032C42408C05FA66AEDAB), que leva o centro à aplicação da chancela no PDF.

## Rodada 13 · 2026-12-22 · 1 nó por função, o mapa de variáveis e a Aprovação com arquivos

> "Um nó para gerar PDF, um nó para gerar docx, um nó para gerar planilha, um nó para carimbar documento, um nó para
> juntar documentos e o nó de aprovação vai ser alterado. [...] E cuidado em usar o mapa do Node CRUD. Na interface ele é
> muito confuso, muito feio, totalmente torto, os usuários detestam. Então pode absorver a lógica dele, mas o front tem que
> ser feito de um jeito diferente, melhor."

Esta decisão da redatora substitui a organização da rodada 0 (1 nó "Gerar documento" com o formato como campo). O nó único
deixa de existir.

### O que mudou

| Nó | O que faz | Saída |
|---|---|---|
| Gerar PDF, Gerar DOCX | usam um modelo da categoria (sempre o mesmo ou por variável) ou um modelo montado no nó, num editor de texto com variáveis e tabela de itens | 1 arquivo |
| Gerar planilha | usa um modelo da categoria ou uma planilha montada no nó, com categoria, filtros, colunas e ordem | 1 arquivo XLSX, XLS ou CSV |
| Carimbar documento | aplica uma imagem num documento: chancela do cadastro, imagem enviada no nó ou imagem por variável; 6 posições, tamanho e páginas | 1 PDF |
| Juntar documentos | une arquivos de quaisquer nós anteriores, na ordem escolhida | 1 PDF |
| Aprovação (já existe) | ganha o campo Arquivos, a opção de editar o DOCX antes de aprovar e "Quando o prazo final acabar" | Aprovado, Rejeitado e Prazo esgotado |

1. **Mapa de variáveis:** aparece nos 3 nós que geram, com modelo da categoria.
   - 2 colunas: "No modelo" e "No fluxo", 1 linha por variável do modelo;
   - as variáveis com o mesmo nome no fluxo já vêm ligadas;
   - as outras se ligam arrastando do painel Variáveis de Entrada ou escolhendo na lista com busca; o campo aceita texto fixo;
   - cada linha mostra o nome por extenso, o nó de origem e um valor de exemplo;
   - contador e barra de progresso, o filtro "Sem ligação" e o aviso do que sai em branco;
   - lista do modelo (o bloco que se repete) se liga a uma lista do fluxo, e os campos dela aparecem recuados;
   - com modelo por variável, há 1 mapa só, com as variáveis de todos os modelos possíveis e em quantos cada uma aparece.
2. **O que ficou do mapa do nó Operações CRUD:** só a lógica (1 linha por campo, variável arrastada, lista com campos). Saíram
   a chave `{{nodes...}}` crua no campo, a ajuda só ao passar o mouse e a falta de exemplo e de contagem.
3. **A decisão da pessoa fica na Aprovação.** Saem do nó de documento o modo manual, a revisão, a chancela, a união e a saída
   por prazo.
4. **Converter um arquivo em PDF** sai dos nós que geram. Carimbar e Juntar convertem o DOCX, DOC, ODT ou RTF que receberem.
5. **Quem aprova não escolhe mais o modelo nem a chancela.** Para usar a chancela de quem aprovou, o Carimbar documento
   recebe a variável "Decidido por", da Aprovação.
6. **Cadastro de chancelas:** os textos citam o Carimbar documento. A coluna "Usada em" diz "Por variável" na chancela de membro.
7. **Nomes originais nos fluxos de exemplo** (pedido da redatora em 2026-12-22): cada nó aparece com o nome do seu tipo (Gerar PDF,
   Aprovação, Operações CRUD), sem nome inventado para o fluxo. O campo Nome do Nó continua editável.

### O que não muda

- A casca do Spaceflow, da gaveta de tarefa e do modal (cabeçalho, ENTRADA, SAÍDA e rodapé).
- Na Aprovação, os campos que já existem ficam na ordem e com os textos do develop. Só entram os 3 itens da tabela acima.
- O modelo da categoria: o mapa liga os nomes dentro do nó, sem alterar o modelo.
- O arquivo continua guardado no workspace, e quem grava em campo do item é o Operações CRUD (rodada 12).

### CSS próprio e componentes

- `_EditorDoTexto.vue` tem CSS próprio para a variável dentro do texto (`.variavel-no-texto`), a tabela de itens dentro do
  texto (`.tabela-no-texto`) e os títulos (`.texto-do-no`). Motivo: são nós do TipTap, desenhados fora do Vue, e o Nuxt UI não
  tem componente para eles.
- O campo do mapa é o `USelectMenu` do Nuxt UI, com a caixa de soltar em volta.

### O que é novo no back-end

- Ler as variáveis de um modelo da categoria: nenhuma leitura dessas foi achada no código do develop em 2026-12-22. O serviço que
  gera o documento já recebe os dados à parte do modelo; o mapa entrega os dados nesse formato.
- Planilha a partir de modelo da categoria.
- Carimbar com imagem que não é chancela, e juntar arquivos fora da tarefa antiga.

### Em aberto, para os requisitos

- Item relacionado no modelo (a RN202 do épico 1, do caso Argentina): no mapa, a relação múltipla é uma lista e a simples é um
  item. O protótipo mostra a lista; falta decidir como o item relacionado aparece.
- Prazo final que acaba: manter a tarefa aberta, seguir por Prazo esgotado ou recusar. O padrão do protótipo é manter como hoje.

### Conferido na tela

Em 2026-12-22, no servidor local: arrastar e escolher no mapa, salvar, os 10 cenários, adicionar nó pela paleta, editar o DOCX,
recusar sem motivo (barrado), aprovar e concluir, tarefa sem arquivo, reordenar em Juntar, enviar imagem certa e errada em
Carimbar; os nós em português, inglês e espanhol; claro e escuro. Prints: `evidencias/proposta-52` a `proposta-60`.

Requisitos e cards ainda descrevem o nó único. Eles mudam depois da validação da redatora.

## Rodada 14 · 2026-12-22 · o MVP e os formatos da planilha

> "na barra de açoes do prototipo Coloque um botão de MVP e, por padrão, ele já vem ativado. [...] é basicamente a geração do
> PDF, chancelar e aprovar. nao precisam juntar e nao precisam gerar planilha. no no de planilha coloque xlsx, xls e csv"

O MVP atende o cliente da rodada 9 (1 modelo de contrato e 1 chancela por filial).

| | MVP ligado (padrão) | MVP desligado |
|---|---|---|
| Paleta, grupo Documentação | Gerar PDF e Carimbar documento | os 5 nós |
| Fluxo que abre a tela | Gerar PDF, Aprovação e Carimbar documento | os 6 nós, no mesmo fluxo |
| Aprovação | Arquivos e Prazo esgotado | também "Permitir editar os arquivos antes de aprovar", que só vale para DOCX |
| Cenários | 7 | 10, com os de DOCX e planilha |

- O botão fica na barra do protótipo, fora da proposta, e some em "Como é hoje" e no cadastro de chancelas, onde nada muda.
- **Gerar planilha:** o campo "Formato do arquivo" oferece XLSX (padrão), XLS e CSV, com a ajuda de cada um. A extensão do nome
  acompanha a escolha.
- **Em aberto:** dentro dos 3 nós do MVP, o modelo montado no nó, a imagem enviada no nó e a saída Prazo esgotado continuam. O
  caso da rodada 9 usa modelo da categoria e chancela do cadastro.
- Prints: `evidencias/proposta-61` e `proposta-62`.

## Rodada 15 · 2026-12-22 · todos os nós em 1 fluxo, com a marca de onde olhar

> "o fluxo de exemplo em tela tem que mostrar todos os nós que voce ta propondo criar, em um fluxo só, e sinalizar com
> pontilhado, seta ou sei la o que onde o dev tem que focar"

- **1 fluxo só:** a tela abre em "Todos os nós em 1 fluxo". Com o MVP desligado, ele leva os 6 nós: Gerar PDF, Gerar DOCX, Gerar
  planilha, Aprovação (com os 3 arquivos), Carimbar documento e Juntar documentos. Com o MVP ligado, os 3 do MVP.
- Saíram do exemplo o Operações CRUD e a Assinatura eletrônica, que já existem e tiravam o foco. Do que já existe, ficam Start,
  E-mail e End.
- **A tela abre enquadrada:** o zoom se ajusta para o fluxo inteiro caber.
- **A marca:** contorno pontilhado azul, seta e etiqueta com "Nó novo" ou "Nó alterado" e o nome do nó. A etiqueta mantém o
  tamanho em qualquer zoom.
- **A marca é guia do protótipo, não requisito.** O botão "Marcar os nós propostos", na barra, a desliga. O dev não reproduz o
  contorno, a seta nem a etiqueta.
- Prints: `evidencias/proposta-52` (os 6 nós) e `proposta-61` (MVP).

## Rodada 16 · 2026-12-23 · aviso de que o protótipo abre no MVP

> "quando a pessoa abrir o prototipo tem que aparecer um popup indicando que ela ta vendo o mvp e tem um botao na base pra
> ela ver tudo o que ta proposto ali"

- **O aviso abre sempre que a página carrega.** Mostra os 3 nós do MVP, os 3 que a proposta completa acrescenta e onde fica o botão
  MVP. O botão Reiniciar não o abre de novo.
- **2 saídas:** "Ver a proposta completa" desliga o MVP na hora; "Continuar no MVP" só fecha.
- Ao fechar, o botão MVP da barra ganha um anel por 5 segundos, para a pessoa achar onde ele fica.
- **É guia do protótipo, não requisito:** o dev não reproduz o aviso (`_AvisoDoMvp.vue`).
- Os prints de requisito precisam fechar o aviso como primeiro passo.
- Print: `evidencias/proposta-63`.

## Rodada 17 · 2026-12-23 · retorno do Gerar PDF: blocos lógicos, campos do Spaceflow e fim do modelo por variável

> "na hora de montar o modelo no nó, a gente não tem as mesmas possibilidades dos templates de documento dentro da categoria.
> (…) Isso deve ser possível aqui também, e claro, de modo facilitado para o usuário, porque o usuário não sabe escrever esses
> ifs e else."

> "Você não tem que inventar um campo. Pode fazer exatamente o campo como está lá"

> "Se a gente fizer modelo por variável, a gente não consegue fazer o mapa de variáveis. (…) Pode tirar isso."

### Como é hoje no produto

- **Templates de Documentos da categoria:** o menu Comandos copia 3 estruturas prontas (condição de texto, condição de valor e
  repetição). A pessoa cola no documento e troca os nomes à mão. Não existe "senão": o jeito atual é escrever 2 condições opostas.
- **Plugin do Word:** a aba Blocos inteligentes tem 2 formulários, "Mostrar apenas se" e "Repetir um trecho", e insere a
  marcação pronta.
- **Campo dos nós do Spaceflow:** caixa de texto comum. A variável arrastada entra como `{{nodes...}}` no ponto do cursor. O fundo
  muda de cor enquanto a variável passa por cima, e o tipo errado é recusado com um aviso. Não há lista para escolher variável.

### O que mudou

1. **Blocos inteligentes no texto montado no nó** (Gerar PDF e Gerar DOCX), com os nomes do plugin do Word:
   - **Mostrar apenas se:** campo, condição e valor esperado, com 1 ou mais condições (todas ou ao menos 1). O texto se escreve
     dentro do bloco. Um botão acrescenta o texto para quando a condição não é atendida, que é o "senão";
   - **Repetir um trecho:** a lista a percorrer e os dados de cada registro em botões, que entram no texto como variável;
   - texto selecionado antes de inserir o bloco fica dentro dele, e um bloco aceita outro dentro;
   - o campo de uma lista só entra na repetição ligada a essa lista;
   - bloco com campo vazio impede de salvar, e o campo fica em vermelho.
2. **Nome do arquivo:** campo de texto que recebe variável arrastada. Saíram o botão Inserir variável e o exemplo de saída.
   A ajuda passou a ser "Nome do arquivo gerado." Vale para os 5 nós novos.
3. **Campo de variável:** igual ao dos nós do Spaceflow. Saiu a lista com busca. No mapa, nos blocos e nos campos de 1 variável só,
   uma linha embaixo mostra o nome, o nó de origem e o valor de exemplo. A chave `{{nodes...}}`, tirada na rodada 13, voltou.
4. **Modelo por variável saiu**, com o campo "Como escolher o modelo", o campo "Variável com o nome do modelo" e o mapa de vários
   modelos. O nó usa 1 modelo, e o mapa é dele. Substitui a rodada 9 (item 4) e a rodada 13 (tabela e item 1).
5. **Mapa de variáveis:**
   - a explicação diz que os nomes podem ser diferentes, que as correspondências já estão preenchidas e que a pessoa deve conferir;
   - a linha sem correspondência leva "Não encontrada"; a que a pessoa esvaziou leva "Sem ligação";
   - o aviso do fim diz que a variável sem ligação não é preenchida e que o local dela fica em branco.
6. **Modelo:** o caminho para achar o modelo foi para a ajuda "?", sem citar uma categoria específica. A mesma troca foi feita na
   Chancela do Carimbar documento.
7. **Painel Variáveis de Entrada:** a variável de lista mostra os campos dela embaixo, para arrastar.
8. **Lista de arquivos** (Juntar documentos e Aprovação): saiu o seletor "Adicionar arquivo"; a variável é arrastada para a área.

### CSS próprio e componentes

- `_BlocoNoTexto.vue` e `blocos.ts`: os 2 blocos são nós do TipTap, com os controles em Nuxt UI (`UInput`, `USelect`, `UButton`).
- CSS próprio só na moldura do bloco (borda, fundo do topo e área tracejada do texto): o Nuxt UI não tem bloco para dentro do
  editor.
- Saíram `_InserirVariavel.vue`, `_TextoComVariaveis.vue` e `_ExemploDaVariavel.vue`.

### Para os requisitos

- O texto do nó gera a mesma marcação dos Templates de Documentos. O "senão" vira 2 condições opostas.
- As condições "está preenchido" e "está vazio" não estão na documentação atual dos templates: o dev confirma no servidor.
- A lista do exemplo é um campo Repetidor do contrato (Itens contratados), com dados inventados.

### Conferido na tela

- Inserir, editar, aninhar, desfazer e remover blocos; salvar e reabrir o nó; recusa de tipo errado; validação dos campos vazios.
- Os 6 nós em português, inglês e espanhol, tema claro e escuro, e a largura de celular. Sem erro no console.
- Prints: `evidencias/proposta-64` (condição), `proposta-65` (repetição e menu), `proposta-66` (modelo da categoria) e `proposta-67`
  (mapa com variáveis não encontradas).

## Rodada 18 (2026-12-23): os formulários iguais aos do produto

Pedido da redatora:

> "No caso do nó de aprovação, ele já existe, então você vai pegar ele como base, não vai ficar trocando as coisas de lugar, não é
> para mexer no que já está lá. E nos outros nós, você tem que usar exatamente a lógica de como são nossos formulários aqui dentro"

> "Usa o nosso campo de arquivo, não fica inventando campo novo."

### Como é hoje no produto

Conferido no develop em 2026-12-23.

| Ponto | No produto | Print |
|---|---|---|
| Nome do campo de texto | Conteúdo da Tarefa | `dev-10` |
| Tempo de conclusão da tarefa | grupo com moldura dentro de Definição da Tarefa, com todos os campos em metade da largura | `dev-11` |
| Prazo final da tarefa | outro grupo com moldura, logo abaixo, também em metade da largura | `dev-12` |
| Vincular um item a esta tarefa? | 2º campo de Permissões e Responsabilidade da Tarefa, depois de Limitar acesso | `dev-13` |
| Campo de arquivo | 2 campos, como no nó E-mail: Anexos padrão (envio) e Anexos (só variável arrastada) | |

### O que mudou

1. **Aprovação:** o formulário foi refeito sobre o do produto, com a mesma ordem, os mesmos nomes e as mesmas larguras. Voltaram a
   Prioridade em opções coloridas, a caixa de Limitar acesso e os campos da Tarefa Externa (Layout Base, Assunto e Conteúdo).
   A proposta acrescenta só 4 itens:
   - Arquivos padrão, abaixo de Conteúdo da Tarefa;
   - Arquivos, em seguida;
   - Permitir editar os arquivos antes de aprovar, quando há arquivo (fora do MVP);
   - Quando o prazo final acabar, no fim do grupo Prazo final da tarefa.
2. **Campo de arquivo:** a lista com os botões Adicionar arquivo e Enviar arquivo saiu. Entraram os 2 campos do produto:
   - envio: área de clicar ou arrastar, com 1 linha por arquivo (ver, baixar e remover); a área some no máximo de arquivos;
   - variáveis: cada variável arrastada vira uma etiqueta, com o total à direita.
3. **Onde cada um entra:** Aprovação usa os 2; Juntar documentos e Carimbar documento usam o de variáveis (Carimbar aceita 1); a
   imagem enviada do Carimbar usa o de envio.
4. **Seções colapsáveis em todos os nós**, com ícone, título e seta, como nos nós de tarefa:
   - Gerar PDF, DOCX e planilha: Modelo, Mapa de variáveis (quando o modelo tem variáveis) e Arquivo gerado;
   - Carimbar documento: Documento, Imagem, Posição e Arquivo gerado;
   - Juntar documentos: Documentos e Arquivo gerado;
   - ao salvar com erro, a seção que tem o erro se abre.
5. **Obrigatório, ajuda e largura:** o "!" vermelho e o "?" à direita valem em todos os campos dos nós. Pares ficam em metade da
   largura: Categoria do modelo e Modelo, Categoria e Itens, Páginas e Posição na página, Largura e Altura.
6. **Variável:** nenhum campo tem mais seletor de variável. Os campos recebem a variável arrastada, e o tipo errado é recusado.

### Consequência

- **Ordem no Juntar documentos:** a ordem do PDF é a das etiquetas. Para trocar, a pessoa remove a variável e arrasta de novo. O
  campo do produto não reordena.

### CSS próprio e componentes

- Tudo em Nuxt UI (`UAccordion`, `UCard`, `UFileUpload`, `UInputTags`, `USelectMenu`, `URadioGroup`), sem CSS próprio.
- Entraram `_SecoesDoNo.vue`, `_GrupoDoNo.vue`, `_CampoDoNo.vue`, `_EnvioDeArquivo.vue`, `_VariaveisDeArquivo.vue`,
  `_SelecaoDoNo.vue` e `_AreaDeSoltar.vue`. Saíram `_ListaDeArquivos.vue` e `_CampoDaTarefa.vue`.

### Conferido na tela

- Arrastar e recusar variável, enviar e recusar arquivo, erro em seção fechada e Tarefa Externa ligada.
- Os 6 nós em inglês e espanhol, e em espanhol no escuro e na largura de celular. Sem erro no console.
- Prints: `evidencias/proposta-68` a `proposta-70` (Aprovação), `proposta-71` (Gerar PDF), `proposta-72` (Carimbar documento) e
  `proposta-73` (Juntar documentos).

## Rodada 19 (2026-12-23): Carimbar documento com 2 origens de imagem e chancela ligada ao carimbo personalizado

Pedido da redatora:

> "imagem enviada neste nó e imagem por variável podem ser uma mesma opção de uma imagem que não tem nenhuma relação com chancela"

> "a opção de chancela cadastrada deve ficar bloqueada quando a pessoa não estiver com o módulo ativado"

### Como é hoje no produto

Lido no produto em 2026-12-23.

| Ponto | No produto |
|---|---|
| Anexos do nó E-mail | 2 campos: Anexos padrão (arquivo enviado no nó) e Anexos (variável arrastada). Na execução, os 2 se somam. O campo de envio não recebe variável arrastada |
| Módulo de chancela | não existe. Os módulos do workspace são Comparações, Correções Monetárias e o jurídico |
| Carimbo personalizado | opção "Habilitar carimbo personalizado em documentos", em Configurações, Sistema. Vem desligada e só mostra o botão Chancela no modal do membro |

### O que mudou

1. **Origem da imagem** passa de 3 para 2 opções:
   - Chancela: 1 campo, com a lista das chancelas do workspace. O mesmo campo recebe a variável com um membro ou com o nome de uma
     chancela;
   - Imagem: os 2 campos do nó E-mail, na mesma ordem. Imagem padrão recebe o arquivo enviado no nó, e Imagem recebe a variável.
2. **Regra da Imagem:** o carimbo aplica 1 imagem, então os 2 campos não se somam como no E-mail. A imagem da variável vale quando
   existe na execução; quando não existe, vale a Imagem padrão. Pelo menos 1 dos 2 é obrigatório.
3. **Carimbo personalizado desligado:**
   - a opção Chancela continua na lista, com cadeado, e a dica aparece ao passar o mouse em qualquer ponto da linha;
   - o nó novo começa em Imagem;
   - o nó que já usa Chancela mostra o motivo no campo e fica incompleto até a opção ser ligada ou a origem ser trocada;
   - o item Chancelas sai do menu.
4. **Ajuda da Chancela:** diz que é a funcionalidade de carimbos personalizados do ENSPACE, onde a imagem é cadastrada e o que
   acontece ao trocar a imagem.
5. **Campo de arquivo:** a frase que mandava arrastar a variável saiu do Carimbar documento, do Juntar documentos e da Aprovação.
6. **Barra do protótipo:** botão "Carimbo personalizado ativado", para ver os 2 estados. Ele substitui o botão "Chancela por membro"
   da tela de cadastro, porque a opção do produto é a mesma.

### Consequência

- A opção que já existe no produto ganha 2 efeitos: libera o cadastro de chancelas e libera a Chancela no nó. Se a decisão for criar um
  módulo próprio, muda só o texto da dica e o lugar onde se liga.

### CSS próprio e componentes

- Tudo em Nuxt UI, sem CSS próprio. `_SelecaoComAjuda.vue` ganhou a opção bloqueada, e `_SelecaoDoNo.vue` serve a Aprovação e a
  Carimbar documento.

### Conferido na tela

- Imagem enviada, variável de arquivo, membro e texto, recusa do tipo errado e erro ao salvar sem imagem e sem chancela.
- Carimbo personalizado ligado e desligado, em português, inglês e espanhol, no claro e no escuro, e na largura de celular.
- Prints: `evidencias/proposta-74` (Imagem), `proposta-75` e `proposta-76` (bloqueio) e `proposta-77` (ajuda da Chancela).

## Rodada 20 (2026-12-23): Gerar planilha com o relatório da categoria ou com dados do fluxo

Pedido da redatora:

> "Não existe um modelo de documento da planilha. O que seria um modelo de documento para planilha seriam os nossos relatórios dentro das categorias."

> "deve ser possível também, além dos dados de categoria, adicionar esses dados de dentro do Spaceflow, ou até mesmo cruzar dados entre categorias"

### Como é hoje no produto

Lido no código em 2026-12-23. Não conferido na tela.

| Ponto | No produto |
|---|---|
| Relatório da categoria | criado em Relatórios, dentro da categoria. Guarda o nome, as colunas, a ordem delas e as colunas de expressão. Toda categoria tem também o Relatório Padrão |
| Filtros do relatório | o relatório não guarda filtro. Os itens são os da tela em que o membro pede a extração |
| Formatos da extração | Excel, CSV e DBF |
| Nó Formulário | cada resposta sai como variável. O campo Repetidor sai como lista, com os campos de cada registro |
| Nó Operações CRUD | lê 1 item por nó, e os campos dele saem como variáveis. "Ler vários itens" aparece desativado |
| Lista em outro nó | o nó de Assinatura já recebe uma lista do fluxo e usa os campos de cada registro |

### O que mudou

1. **Sai o modelo de planilha.** Ele não existe no produto. Saem também o mapa de variáveis e o estado "sem modelo" deste nó.
2. **Origem da planilha**, com 2 opções:
   - Relatório da categoria: Categoria, Relatório, Itens, Ordenar por e filtros. O relatório dá as colunas, e o nó escolhe os itens;
   - Planilha montada neste nó: as colunas são criadas no nó, com dados de qualquer nó anterior.
3. **Linhas da planilha:** a pergunta que evita a confusão entre dado do fluxo, lista e item de categoria.

   | Opção | Quando usar | Exemplo no protótipo |
   |---|---|---|
   | 1 linha por execução | dados soltos do fluxo e itens de categorias diferentes, lado a lado | Planilha: 2 categorias cruzadas |
   | 1 linha por registro de uma lista | campo Repetidor de um formulário ou de um item | Planilha: dados de um formulário |
   | 1 linha por item de uma categoria | itens buscados pelo próprio nó, com filtros | Planilha: itens e dados do fluxo |

4. **Colunas:** cada coluna tem nome e valor. O valor recebe texto, variável arrastada ou os 2. Soltar a variável na área tracejada cria
   a coluna, como no Construtor de Relatórios. As variáveis de fora da lista ou da categoria se repetem em todas as linhas.
5. **Lista:** ao soltar a lista, os campos dela entram como colunas.
6. **Campo de lista no lugar errado:** o nó recusa, explica o motivo e oferece o botão "Usar esta lista".
7. **Trocar as linhas:** as colunas que perdem o dado saem, e o aviso traz o botão Desfazer.
8. **Prévia:** a planilha aparece no próprio nó, com valores de exemplo, nas 2 origens.
9. **Exemplos:** 4 fluxos de planilha no lugar de 2. "Mapa: modelo com lista" passa para o Gerar PDF, porque o mapa é só de
   documento.

### Limites

- **Cruzar categorias:** cada categoria entra pelo item que um Operações CRUD leu. Cruzar 2 listas de itens pede uma regra de ligação
  entre elas, que o Spaceflow não tem. Fora desta proposta.
- **"Ler vários itens":** quando for ativado no Operações CRUD, a lista dele serve à opção "1 linha por registro de uma lista", sem mudar
  este nó.
- **DBF:** o relatório extrai DBF, e o nó não oferece. Os formatos do nó são os que a redatora pediu: XLSX, XLS e CSV.
- **XLS:** a extração de hoje não gera XLS. É desenvolvimento novo.
- **Relatório de tarefas:** o relatório também pode ser de tarefas. O protótipo mostra só relatório de itens.

### CSS próprio e componentes

- A prévia é uma tabela simples com classes do tema, porque precisa das letras e dos números da planilha. O resto é Nuxt UI.
- Novos: `_FormPlanilha.vue`, `_ColunasDaPlanilha.vue`, `_PreviaDaPlanilha.vue`, `planilha.ts` e `textos-r20.ts`. `_FormGerar.vue` fica só com
  PDF e DOCX.

### Conferido na tela

- As 2 origens, as 3 opções de linha, arrastar para criar coluna, recusa de campo de lista e de arquivo, Usar esta lista, Desfazer, mover e
  remover coluna, erros ao salvar, filtro com variável e fluxo sem lista.
- Português, inglês e espanhol. Tema escuro e largura de celular no exemplo do formulário.
- Prints: `evidencias/proposta-78` (relatório), `proposta-79` (formulário), `proposta-80` (2 categorias) e `proposta-81` (campo de lista
  recusado).

## Rodada 21 (2026-12-23): grupo Arquivos, 1 fluxo só e o mapa de volta às caixas

Decisões da redatora: o grupo da paleta não se chama mais Documentação; o protótipo tem 1 fluxo com todos os nós e o recorte dele para o
MVP, sem outros exemplos nem fluxo vazio; e o mapa de variáveis é o único campo que pode ter um desenho novo.

### O que mudou

1. **O grupo da paleta passa a se chamar Arquivos** (Files, Archivos). Carimbar documento fica nele:
   - os 5 nós recebem ou entregam um arquivo, e Carimbar entrega um arquivo novo, como Gerar e Juntar;
   - uma seção à parte teria 1 nó só.
2. **1 fluxo:** a proposta completa mostra os 6 nós em 2 linhas. O botão MVP deixa Gerar PDF, Aprovação e Carimbar documento. Saem a lista
   de exemplos, os fluxos vazios, o fluxo com erros e o alternador "Como é hoje". A tela de hoje está nos prints do briefing.
3. **A paleta Nós Disponíveis já abre com o protótipo**, no grupo Arquivos, e o fluxo se ajusta ao espaço que sobra. No celular ela começa
   fechada, porque cobriria o fluxo.
4. **Gerar planilha no fluxo completo** usa dados de 3 nós: contrato (Start), cliente (Operações CRUD) e serviços do mês (Formulário). Por
   isso o fluxo completo tem esses 2 nós a mais, que já existem no produto. Relatório da categoria e as outras opções de linha se escolhem
   no próprio nó.
5. **Mapa de variáveis com as caixas:** ligada, a caixa mostra ícone, nome da variável, nó e valor de exemplo, com o X para limpar. Vazia,
   tem borda tracejada e "Arraste ou selecione uma variável". A lista tem busca, separa por nó e aceita um texto fixo. Nas linhas de uma lista,
   ela mostra só os campos dessa lista. Os outros campos dos nós continuam iguais aos do Spaceflow.
6. **Corrigido:** no Gerar PDF e no Gerar DOCX, trocar para um modelo com lista não funcionava.

### CSS próprio e componentes

- `_CampoDoMapa.vue`: `USelectMenu` com borda cheia ou tracejada por classes do tema, porque o Nuxt UI não tem um campo com 2 linhas de
  conteúdo que também recebe arraste.
- No celular, cada linha do mapa empilha o nome e a caixa.

### Conferido na tela

- MVP ligado e desligado, abrir os nós, adicionar nó pela paleta e Reiniciar.
- Mapa: arrastar, selecionar com busca, texto fixo, limpar, recusa de arquivo e de campo de lista, modelo com lista e troca da lista.
- Português, inglês e espanhol, tema escuro e largura de celular.
- Prints: `evidencias/proposta-82` (MVP), `proposta-83` (fluxo completo), `proposta-84` (mapa) e `proposta-85` (mapa com lista).

## Rodada 22 (2026-12-23): bloco "Repetir um trecho" igual ao "Mostrar apenas se"

Pedido da redatora: a área do texto do bloco de repetição deve ter o mesmo acabamento da do bloco de condição.

1. **Texto do bloco:** "Texto repetido para cada registro" sai do cabeçalho cinza, ganha ícone e fica sobre a caixa tracejada em que se
   escreve. A borda, o espaço interno e a largura são os mesmos nos 2 blocos.
2. **Corrigido, nos 2 blocos:** ao inserir, o cursor vai para o 1º campo a preencher. Antes, ficava no botão Blocos inteligentes.
3. **Corrigido no celular:** o botão Inserir tabela de itens passava da borda do editor. Agora ele quebra de linha.

Conferido na tela: bloco novo, bloco preenchido, condição dentro da repetição, tema escuro, espanhol e largura de celular. Print:
`evidencias/proposta-86`.

## Rodada 23 (2026-12-23): 1 campo de arquivos na Aprovação

Pedido da redatora: "Arquivos padrão" e "Arquivos" não fazem sentido separados, e o vínculo com o item é da definição da tarefa.

1. **Arquivos:** 1 campo só, com o desenho da área de upload que o produto já tem. A mesma área recebe um arquivo do computador ou uma
   variável de arquivo do painel Variáveis de Entrada, e a instrução do campo diz isso. Variável de outro tipo é recusada com o aviso do
   produto.
2. **Lista:** arquivo e variável ficam na mesma lista, 1 por linha, na ordem em que entraram. A linha da variável mostra a chave e, embaixo,
   o nome, o nó e o exemplo. Ela só tem o botão de remover, porque o arquivo só existe na execução. O limite de 10 conta os 2 tipos.
3. **Ajuda do campo:** "Adicione os arquivos que a pessoa confere antes de decidir. Eles aparecem na tarefa, com opção de visualizar e baixar."
4. **Vincular um item a esta tarefa?** sai de Permissões e vai para Definição da Tarefa, depois dos arquivos. É mudança em campo que já
   existe no produto; nome, ajuda e comportamento continuam iguais.
5. **Configuração do nó:** `default_files` deixa de existir. `files` guarda os arquivos enviados e as variáveis.

O que não muda: a tarefa, os outros campos da Aprovação e o nó Carimbar documento, que usa a mesma área de upload só para imagem.
Print: `evidencias/proposta-87`.

## Rodada 24 (2026-12-23): Carimbar documento com vários documentos e 1 campo de imagem

Pedido da redatora: o documento a carimbar pode ser fixo ou vir de variável, e pode ser mais de 1, se houver caso de uso e o sistema
permitir. "Imagem padrão" e "Imagem" viram 1 campo, como na Aprovação.

**O caso de uso existe:**
- documento fixo que muda só no carimbo: a carta de boas-vindas ou as condições gerais, com a chancela de quem aprovou naquela execução;
- documento fixo junto do que o fluxo gerou: o contrato e as condições gerais, com o mesmo carimbo;
- campo de anexos com vários arquivos: o Spaceflow não tem nó de repetição, então 1 documento por vez obrigaria a escolher só 1 anexo.

Documento fixo com imagem fixa sai igual em toda execução. O nó aceita, mas nesse caso basta carimbar o arquivo 1 vez.

**O sistema permite, lido no código da develop em 2026-12-23:** a função atual aplica a imagem em 1 PDF por vez, e o nó pode chamá-la para
cada documento. Os nós E-mail e Assinatura já leem variável com vários arquivos, e a Assinatura já aceita documento fixo.

1. **Documentos a carimbar:** a área de upload recebe arquivo do computador ou variável de arquivo, até 10 entradas. A variável com vários
   arquivos entra inteira. Todos recebem a mesma imagem, na mesma posição.
2. **Saída:** 1 arquivo carimbado por documento, na mesma ordem. Com mais de 1, a variável se chama "Documentos carimbados". Para sair 1 PDF
   só, o caminho é o nó Juntar documentos.
3. **Nome do arquivo:** em branco, cada arquivo mantém o nome do documento recebido. Com nome digitado e mais de 1 documento, entra um número
   no fim.
4. **Imagem:** 1 campo, 1 imagem, enviada ou por variável. Deixa de existir a imagem de reserva, usada quando a variável vinha vazia.
5. **Configuração do nó:** `documents` guarda os documentos; `image`, a imagem. `document` e `default_image` deixam de existir.

**Para o dev confirmar:**
- o limite por execução. A união de documentos da Assinatura, que é parecida, aceita 20 documentos e 150 MB;
- o que acontece quando 1 dos documentos falha. Proposta: o nó para e informa qual, sem entregar só uma parte;
- o nó Assinatura, sem a opção de unir documentos, usa só o 1º arquivo de uma variável com vários.

Prints: `evidencias/proposta-88` e `evidencias/proposta-89`.

## Rodada 25 (2026-12-23): Chancela fixa ou pela variável de um membro

Pedido da redatora: o campo Chancela aceita uma chancela fixa ou uma variável com o e-mail do membro, e a instrução explica isso. A seção
"Imagem" do nó passa a se chamar "Carimbo".

1. **Chancela:** a pessoa seleciona uma chancela do workspace ou arrasta uma variável. Com a variável, o nó usa a chancela cadastrada para o
   membro. Se o membro não existir ou não tiver chancela, a execução para e informa o motivo.
2. **A variável não procura mais a chancela pelo nome** (regra da rodada 9). O campo de exemplo "Chancela do contrato" deu lugar a "E-mail do
   aprovador", e o cadastro de chancelas perdeu o aviso sobre trocar o nome.
3. **Variável de tipo errado** (número, data, arquivo, lista) é recusada ao soltar. O campo aceita qualquer variável de texto, como o
   Responsável da tarefa faz hoje: se o texto é o e-mail de um membro, só a execução sabe.

**Variáveis que identificam uma pessoa no Spaceflow, lidas no código da develop em 2026-12-23:**

| Variável | Onde aparece | O que traz | Hoje |
|---|---|---|---|
| E-mail do Requisitante | item do gatilho e do Operações CRUD | e-mail de quem criou o item | existe no painel |
| Concluído por | Tarefa dos nós Aprovação, Formulário, Tarefa e Operações CRUD | número interno do usuário que concluiu a tarefa | existe no painel |
| Campo da categoria ou do formulário | item ou formulário | o que o campo guardar; para esta finalidade, o e-mail do membro | existe no painel |
| E-mail de quem iniciou o fluxo | Start | e-mail de quem disparou a execução | gravado na execução, fora do painel |

**Para o dev:**
- aceitar o e-mail e o número interno, como o campo Responsável da tarefa já faz. "Concluído por" traz o número;
- incluir "E-mail de quem iniciou o fluxo" no painel de variáveis. Fluxo iniciado por webhook ou agendamento não tem essa pessoa;
- "Concluído por" da Aprovação aparece no protótipo direto no nó, e no produto fica dentro do grupo Tarefa.

Print: `evidencias/proposta-90`.

## Rodada 26 (2026-12-23): Juntar documentos com arquivo fixo, e "Blocos lógicos"

Pedido da redatora: Juntar documentos usa o mesmo campo de arquivo dos outros nós, porque um documento fixo pode entrar em toda execução.
"Blocos inteligentes" passa a se chamar "Blocos lógicos".

1. **Documentos a juntar:** a área de upload recebe arquivo do computador ou variável de arquivo, até 20 entradas. Exemplo: o contrato gerado
   no fluxo e os termos gerais de contratação, sempre iguais.
2. **Instrução:** diz que a pessoa pode arrastar uma variável, que a variável com vários arquivos entra inteira e que o PDF segue a ordem da
   lista. Os formatos aceitos ficam dentro da área de upload.
3. **Mínimo:** 2 documentos, ou 1 variável com vários arquivos. Um único arquivo enviado é recusado ao salvar.
4. **Variável sem arquivo na execução** é ignorada, como antes. O aviso fica na ajuda do campo.
5. **Configuração do nó:** `files` guarda os arquivos enviados e as variáveis, na ordem do PDF.
6. **Blocos lógicos:** nome trocado no botão e na mensagem de erro, em português, inglês ("Logic blocks") e espanhol ("Bloques lógicos").
   O plugin do Word continua com o nome "Blocos inteligentes".

**Ordem:** o documento novo entra no fim da lista. Para mudar a ordem, a pessoa remove e adiciona de novo.

**Para o dev confirmar:** o limite de 20 documentos por execução, que é o da união de documentos da Assinatura.

`_VariaveisDeArquivo.vue` saiu: nenhum nó usa mais o campo só de variáveis.

Print: `evidencias/proposta-91`.

## Rodada 27 (2026-12-23): o botão "Marcar o que é novo"

Pedido da redatora: a marca não fica só nos nós. Ela também aponta Chancelas no menu lateral, para o dev saber que a tela é nova.

1. **Botão:** "Marcar os nós propostos" passa a se chamar "Marcar o que é novo", e aparece nas 3 telas do protótipo.
2. **O que ele marca:**
   - os nós do fluxo, como antes ("Nó novo" e "Nó alterado");
   - Chancelas, no menu lateral ("Tela nova");
   - o grupo Arquivos, na lista de nós disponíveis ("Grupo novo");
   - o aviso e a lista de arquivos, na tarefa de quem aprova ("Seção nova").
3. **Tela baixa:** o menu rola até Chancelas quando ela fica fora da vista.
4. **A marca é guia do protótipo.** O contorno, a seta e a etiqueta não vão para o produto. Com o botão desligado, a tela aparece como o
   dev deve construir.

Print: `evidencias/proposta-92`.

## Rodada 28 (2026-12-23): Carimbar arquivos e Juntar arquivos

Pedido da redatora: "Carimbar documento" passa a se chamar "Carimbar arquivos", e "Juntar documentos", "Juntar arquivos". As rodadas
anteriores deste documento usam os nomes antigos.

| Português | Inglês | Espanhol |
|---|---|---|
| Carimbar arquivos | Stamp files | Estampar archivos |
| Juntar arquivos | Merge files | Unir archivos |

Os rótulos de dentro dos 2 nós seguem o nome: seção Arquivos, campos "Arquivos a carimbar" e "Arquivos a juntar", instruções, ajudas,
erros e as variáveis de saída ("Arquivo carimbado" e "PDF com os arquivos"). Os nomes da configuração do nó (`documents`, `files`) não mudam.

Print: `evidencias/proposta-93`.

## Rodada 29 (2026-12-23): os arquivos abaixo da descrição da tarefa

Pedido da redatora: na tarefa de quem aprova, os arquivos saem da seção Ação e ficam no formulário da tarefa, logo abaixo da descrição. A
Ação fica com o aviso que introduz o que a pessoa precisa fazer.

1. **Arquivos:** campo de "Detalhes da tarefa", entre Descrição e Responsável. Cada linha tem visualizar, baixar e, no DOCX que permite
   edição, Editar. Sem arquivo no nó, o campo não aparece.
2. **Aviso da Ação**, acima da escolha entre Aprovado e Rejeitado:

   | A tarefa tem | Título do aviso |
   |---|---|
   | nenhum arquivo | Confira a descrição da tarefa |
   | 1 arquivo | Confira a descrição da tarefa e o arquivo |
   | 2 ou mais | Confira a descrição da tarefa e os arquivos |

   Texto, igual nos 3 casos: "Em seguida, informe se você aprova ou rejeita. Ao concluir a tarefa, o fluxo segue pela saída da opção
   escolhida."
3. **O aviso aparece também sem arquivo.** Antes, só aparecia com arquivo. Com a tarefa concluída, ele some.
4. **Edição do DOCX:** a explicação saiu do aviso e fica abaixo da lista de arquivos, só quando há arquivo que a pessoa pode editar.
5. **Nó Aprovação:** a ajuda do campo Arquivos diz que eles aparecem na tarefa, abaixo da descrição.
6. **Marca do que é novo:** 2 na tarefa, "Campo novo" e "Aviso novo", no lugar de "Seção nova" (rodada 27).

Prints: `evidencias/proposta-94` e `evidencias/proposta-95`.

## Requisitos · nova divisão em épicos (2026-12-23)

Pedidos da redatora: "a divisão antiga não vai mais valer, já que agora são diferentes nós que a gente está fazendo" e, sobre a 1ª proposta, de
9 épicos: "a gente precisa de um épico que seja o MVP, descrevendo exatamente o MVP que está ali dentro do protótipo. [...] O MVP ele vai conter
tudo aquilo que está ali, é o mínimo que o cliente precisa para o caso dele funcionar".

Os 3 épicos antigos (gerar documento, chancela no documento, revisão do documento) saem. Entram 4, em `requisitos/README.md`:

| Épico | O que leva |
|---|---|
| 1. MVP | tudo o que a tela mostra com o botão "MVP" ligado, em 17 partes |
| 2. Gerar DOCX | o nó e a edição do DOCX antes de aprovar |
| 3. Gerar planilha | o nó inteiro |
| 4. Juntar arquivos | o nó inteiro |

- O modelo montado no nó, a imagem sem relação com chancela e a saída Prazo esgotado ficam no MVP, porque o protótipo os mostra nele.
- Os ajustes de tela da Aprovação também ficam no MVP. Pela regra do esforço, o que é só tela teria um épico próprio; o pedido da redatora vale
  sobre ela, e os ajustes são a parte 9, sem dependência.

Divisão aprovada pela redatora em 2026-12-23: "concordo" e "pode aplicar assim". A Relevância Desejável ou Opcional de cada linha continua
proposta do agente.

**Cards no ENSPACE** (1 por épico, 1 tarefa por parte):

| Épico | Card | Tarefas |
|---|---|---|
| 1. MVP | [[SPACEFLOW] MVP: gerar, aprovar e carimbar um PDF](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE883A9CE772AF40C0B246FAAA302FF), o antigo card de gerar documento | 17 |
| 2. Gerar DOCX | [[SPACEFLOW] Gerar DOCX e editar antes de aprovar](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE11DADF935B99472E88465B008A31C) | 2 |
| 3. Gerar planilha | [[SPACEFLOW] Gerar planilha](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEE9670CC5B3D2422E85FB58E97BD77) | 7 |
| 4. Juntar arquivos | [[SPACEFLOW] Juntar arquivos em 1 PDF](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEC9261DF78BD34A1B8749444DFB245) | requisitos na descrição |

Os cards antigos [da chancela](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE60F71EFB04184E9787A3994773739) e [da revisão](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEB91E69CA89C44A7392C90CD807510) ficam sem uso,
porque o conteúdo deles entrou no MVP. Cancelados em 2026-12-23, com o ok da redatora: "[CANCELADO...]" no título e status Block, porque a
categoria não tem o status Cancelado.

**Prints por requisito:** 213 requisitos têm print, em 177 imagens; 47 não têm, porque a tela do protótipo não os mostra. A subpasta
`evidencias/requisitos/planilha-e-juntar/` guarda 12 imagens cujo nome repetia o de uma imagem dos 2 cards sem uso. As imagens desses 2 cards
continuam na pasta enquanto os cards existirem.
