# Decisões: Nó HTTP com arquivo e token com renovação

## Requisitos · 2026-12-09 · protótipo aprovado

Aprovado pela redatora em 2026-12-09 ("aprovado, pode escrever os requisitos"). Os requisitos estão em `requisitos/`,
em 4 épicos, cada um 1 card:

| Épico | Partes | Por quê |
|---|---|---|
| 1. Com o que já existe | Como montar o JSON; Credencial pelo nome do tipo | Só tela: as 2 abas do corpo e a lista de credenciais já existem no front da develop de 2026-12-09 |
| 2. Enviar arquivo | Formato do corpo e lista de arquivos; Formulário com arquivos; Arquivo único | Novidade de back: multipart e corpo binário |
| 3. Receber arquivo | Formato da resposta e saída; Arquivo guardado no workspace | Novidade de back: leitura pelo content-type e arquivo guardado |
| 4. Token com renovação | Criar a credencial; Renovação na execução; Coluna Token | Novidade de back: tipo de credencial e renovação |

A divisão das novidades em 3 épicos é da redatora (2026-12-09). Os IDs não se repetem entre os épicos, para os
prints: cada parte tem a sua centena, de 0 (épico 1, parte 1) a 9 (épico 4, parte 3); a RN comum de cada épico fica
na faixa 901. A Relevância é proposta do agente; Desejável: RF006, RF103, RF308, RF605, RF710 e RF906.

Cards no `desenvolvimento-enlighten2`, 1 `user_story` por épico (prioridade Média, To Do, aprovação do PO), com as partes como tarefas:

| Épico | Card | Tipo | Tarefas |
|---|---|---|---|
| 1. Com o que já existe | [USEFC6EE4FEA65B4FF38B5DDA85034EB](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEFC6EE4FEA65B4FF38B5DDA85034EB) | Melhoria | 2 |
| 2. Enviar arquivo | [USEC4F46F6CC42642AEAC3F132EADF19](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEC4F46F6CC42642AEAC3F132EADF19) | Inovação | 3 |
| 3. Receber arquivo | [USE181C9B2215354BD2A36B558FD00BE](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE181C9B2215354BD2A36B558FD00BE) | Inovação | 2 |
| 4. Token com renovação | [USE40D92565DF5C46129DEC5597B6DFB](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE40D92565DF5C46129DEC5597B6DFB) | Inovação | 3 |

O card antigo [USE049916C860A34020A21BCB2BFC670](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE049916C860A34020A21BCB2BFC670) (retorno de arquivo no schema de saída) não cabe inteiro nos novos: ele também pede a resposta que traz só o endereço do arquivo. Por isso ficou como está, citado em Estórias Relacionadas do card 3, e o caso virou a pergunta P903 do épico 3.

## Rodada 3 · 2026-12-09 · corpo e resposta no modelo do n8n

**Pedido (literal):** "esses botoes pra selecionar o tipo de corpo nao estao muito estranhos? tem uma sugestao de
alteraçao? e a resposta ter essas 2 opçoes nao ta errado tambem? pergunto tecnicamente, pela logica de chamadas http
em apis. é dados OU arquivo?? [...] olhe como o n8n faz. o formato deles é 100% funcional. veja o que ta errado no
nosso e basicamente copie de la (só deixando em linguagem e usabilidade mais palatavel aqui no enspace pq la o publico
é tecnico e o nosso nao)"

**Base:** pesquisa `runs/2026-12-09-n8n-corpo-e-resposta-do-http/` do repositório pesquisa-de-mercado, com o código e
a doc do n8n, RFC 9110, RFC 6266 e 8 ferramentas. Sem conta no n8n: rótulos lidos no código, não na tela.

### O que estava errado

- **Corpo:** os 4 botões misturavam 2 perguntas. "JSON" e "Construtor de JSON" mandam o mesmo JSON e mudam só o jeito
  de montar; "Formulário com arquivo" e "Arquivo" são formatos de envio. O n8n e o Make perguntam primeiro o formato
  e, só dentro de JSON, o jeito de montar. Os guias da Apple, do GitLab e do NN/g desaconselham 4 botões lado a lado
  com rótulos longos.
- **Resposta:** escolher antes entre dados e arquivo contraria o HTTP. Quem decide o tipo é a API, pelo Content-Type,
  e o mesmo pedido volta PDF (200) ou JSON de erro (401). O n8n passou a detectar sozinho desde a versão 3 do nó.

### O que mudou

| Onde | Antes | Agora |
|---|---|---|
| Corpo, 1º nível | 4 botões | "Formato do corpo", lista com "?": JSON (padrão), "Formulário com arquivos (multipart/form-data)", "Arquivo único" |
| Corpo, dentro de JSON | (os botões JSON e Construtor de JSON) | "Como montar o JSON": "Preencher campos" (padrão) ou "Escrever o JSON". São os 2 botões de hoje, com nome de tarefa |
| Preencher campos | maquete de 1 linha | linhas Nome e Valor, com Adicionar campo; ao trocar para Escrever o JSON, o editor abre com o JSON montado pelas linhas (o n8n não converte) |
| Arquivo único | só o arquivo | mais "Tipo do conteúdo", preenchido com o tipo do arquivo e editável |
| Resposta | Dados ou Arquivo, padrão Dados | "Automático (pelo tipo da resposta)" é o padrão; "Dados" e "Arquivo" viram expectativa: chegou outro tipo, o nó para com erro |
| Automático | (não existia) | "Quando a resposta for um arquivo": Nome do arquivo; o Schema de Saída continua para quando forem dados |
| Saída | status, URL, método e `response_data` | mais `content_type` e `response_headers`, sempre; no n8n, status e cabeçalhos ficam atrás de uma opção |

**Fronteira:** os 2 botões JSON e Construtor de JSON são do produto e mudam de nome e de lugar só na versão
Proposta. "Como é hoje" continua igual ao develop.

**O que não se copiou do n8n:** o nome do campo de arquivo digitado à mão (o protótipo usa lista), o rótulo "n8n
Binary File" em 2 lugares, o status escondido atrás de opção e o "File" que grava o JSON de erro como arquivo.

**Fica para depois, com teste:**
- o seletor de variáveis com "Automático" mostra 2 grupos, dados e arquivo, e um vem vazio em cada execução;
- "Preencher campos" guardar o tipo do valor (número, sim ou não), para não mandar `"10"` no lugar de `10`, como o
  fórum do n8n relata;
- "Nome do arquivo" opcional na linha de arquivo do formulário.

### Prints

`proposta-01`, `03` e `04` refeitos; novos `proposta-11` a `14`. Detector de seta ok em todos.

| Tela | Print |
|---|---|
| Formato do corpo, a lista | ![](evidencias/proposta-11-formato-do-corpo.jpg) |
| JSON: Preencher campos | ![](evidencias/proposta-12-json-preencher-campos.jpg) |
| Arquivo único com Tipo do conteúdo | ![](evidencias/proposta-13-arquivo-unico.jpg) |
| Formato da resposta: Automático, Dados ou Arquivo | ![](evidencias/proposta-14-formato-da-resposta.jpg) |

## Rodada 2 · 2026-12-08 · o protótipo conferido no código

**Pedido:** conferir pelo código se o protótipo segue a lógica do back e do front, com o relatório do piloto de
elaboração de subsídio (gravação de 28 minutos de um processo jurídico, no repositório de pesquisa) como contexto.

### O que o código mostrou e o que mudou

Código lido na develop de 2026-12-08: o nó HTTP, o catálogo de erros dos nós, as credenciais, o CRUD com arquivo, a
Assinatura e a tela de execução do front.

| Ponto | Como o produto faz hoje | O protótipo na rodada 1 | Agora |
|---|---|---|---|
| Status da execução com falha | `error` | `failed` | `error` |
| Saída de sucesso | `status_code`, `status_text`, `response_time`, `url`, `method`, `response_data` e `response_data_raw` | o arquivo em `response_file`, sem `response_data` | o arquivo em `response_data`, que os nós seguintes já leem; `response_data_raw` vem `null` |
| Campos do arquivo | o CRUD grava só arquivo com `id` do mesmo workspace e o copia para o campo; a Assinatura lê `id`, `name`, `url`, `mime`, `ext` e `size` | `{id, name, url, mime}` | mais `ext` e `size` |
| Saída de erro | `{message, originalMessage, code}`, com o código do catálogo de erros dos nós; no erro HTTP, só mais o `status_code`. Corpo, URL e método ficam fora de propósito, para não vazar dado | `{status_code, url, method, error: {message}}` e o "Início da resposta" | o formato do produto; ERNEX49 a ERNEX52 marcam lugar para os 4 códigos novos (o número é do dev); sem o início da resposta: a mensagem diz o content-type que veio |
| Painel do nó na execução | status, Iniciado em, Atualizado em, Duração e Executado 1x; Conexões; a mensagem de erro num alerta com "Retentar nó" ao lado; entrada e saída; LOGS DO NÓ | seções ERRO (com título) e AUTENTICAÇÃO, sem "Retentar nó", "Finalizado em" | alerta só com a mensagem e "Retentar nó"; os eventos da credencial viram linhas de LOGS DO NÓ; "Atualizado em" e "Executado 1x" |
| Variáveis | o nó interpola com `input`, `workflow_input` e `nodes` (as saídas dos nós anteriores); `item` não existe | `{{item.numero_do_processo}}` | `{{nodes.trig.numero_do_processo}}`, o formato dos protótipos aprovados |
| Credencial | 3 tipos; o valor fica cifrado num campo só, e o resto (usuário, cabeçalho) em `data`, sem cifra; só membros Owner e Full gerenciam | o corpo do login "cifrado, como o valor das outras credenciais" | igual. Regra para o dev: o corpo do login vai no campo cifrado; URL, caminho, validade, cabeçalho e prefixo em `data`; o token obtido e a validade, que a coluna Token mostra, pedem lugar novo, também cifrado |
| Content-Type | o nó põe `application/json` só quando os Cabeçalhos não trazem Content-Type | o ENSPACE define o content-type nos modos de arquivo | igual, e agora escrito: nesses 2 modos o Content-Type dos Cabeçalhos deixa de valer, porque o multipart precisa do separador que o próprio envio gera |
| Redirecionamento | a requisição que redireciona vira erro (proteção contra rede interna) | nada | pergunta 8 |
| URL de login | toda URL do nó passa pela proteção contra rede interna | nada | regra para o dev: a URL de login da credencial passa pela mesma proteção |
| Timeout | 1 a 120 s, padrão 30 s | 60 s e 30 s | dentro da faixa |
| Limite de arquivo | 30 MB num ponto do servidor e 200 MB em outro; os 50 MB do admin não valem | 50 MB | pergunta 2 segue aberta |

**Não conferido:** a seção Configuração do painel do nó na execução existe no front, mas quais campos ela mostra no nó
HTTP não foi lido; a cópia do develop de 2026-12-05 não a mostra, e o protótipo segue a cópia. Onde o back grava os
logs do nó também ficou sem leitura.

### O piloto de subsídio: o que o protótipo cobre

| Passo do piloto | No protótipo |
|---|---|
| Baixar o PDF do contrato de cada empréstimo no sistema interno e renomear como "CCB" + ID | Formato da resposta "Arquivo", com variável no Nome do arquivo |
| Anexar o pacote e 2 contratos num envio só, com "Tipo de Documento" | Formulário com arquivo: 1 linha de texto para o tipo e linhas de arquivo. Nesta rodada, a ajuda diz que um campo com vários arquivos envia todos, com o mesmo nome |
| Pacote em .pptx | Tipos aceitos "Qualquer arquivo" |
| Senha anotada à mão e sessão que expira no meio da tarefa | Token com renovação, com o login cifrado |
| Arquivos do dia misturados na pasta Downloads | o arquivo fica no workspace, gravado no item pelo CRUD |
| Sistema de processos lento, com 6 telas de carregamento no fim | Timeout de até 120 s; pergunta 9 |
| Login com aprovação no celular (painel de BI) | fora do alcance: o nó fala com API, não com tela de login |
| Escolher quais contratos anexar | regra do fluxo, fora do nó; segue como pergunta no relatório do piloto |
| Sistema interno sem HTTPS | o nó aceita `http:`; pergunta 10 |

### Perguntas novas para a redatora

8. **Seguir redirecionamento no download?** API de arquivo costuma responder com redirecionamento para o
   armazenamento. Hoje isso vira erro, por proteção. Seguir pede a mesma proteção em cada salto.
9. **Timeout maior que 120 s para arquivo grande?** O sistema de processos do piloto é lento.
10. **Credencial em URL `http:`:** o token iria em texto aberto. Bloquear, avisar ou deixar?

### Prints refeitos

`proposta-03` a `proposta-06` e o novo `proposta-10` (token recusado depois de renovar), com o detector de seta ok.

## Rodada 1 · 2026-12-08 · o protótipo dos 4 pontos

- **Pedido (literal, da sessão principal, com a aprovação da redatora):** "Prototipar a evolução do nó **Requisição
  HTTP** do Spaceflow do ENSPACE." Os 4 pontos: receber arquivo na resposta, enviar arquivo, autenticação JWT com
  renovação e os estados de erro (texto inteiro no `BRIEFING.md`).
- **Base:** `BRIEFING.md` (develop e código em 2026-12-08) e `PESQUISA.md` (11 produtos).

### A jornada

```mermaid
flowchart LR
  C[Credenciais<br>Token com renovação] -->|escolhida no campo Credencial| P
  P[Protocolar petição<br>POST, Formulário com arquivo] --> B[Baixar certidão do processo<br>GET, Formato Arquivo]
  B -->|Arquivo da resposta<br>id, name, url, mime| R[CRUD: campo Certidão do item]
  R --> E[E-mail: anexo ao cliente]
  B -.->|execução| X[Execução: AUTENTICAÇÃO,<br>ARQUIVO DA RESPOSTA, ERRO]
```

O fluxo de exemplo, "Certidão do processo", usa os 2 nós HTTP: um envia arquivo e o outro recebe.

| Tela | Print |
|---|---|
| Enviar arquivo: Formulário com arquivo | ![](evidencias/proposta-01-enviar-arquivo-formulario.jpg) |
| A lista de arquivos do item e de outros nós | ![](evidencias/proposta-02-seletor-de-arquivo.jpg) |
| Receber arquivo: Formato da resposta | ![](evidencias/proposta-03-receber-arquivo.jpg) |
| Execução: token renovado no 401 e PDF guardado | ![](evidencias/proposta-04-execucao-sucesso.jpg) |
| Erro: a resposta não é um arquivo | ![](evidencias/proposta-05-erro-nao-e-arquivo.jpg) |
| Erro: não foi possível obter o token | ![](evidencias/proposta-06-erro-falha-no-token.jpg) |
| Credenciais com a coluna Token | ![](evidencias/proposta-07-credenciais.jpg) |
| Nova Credencial: Token com renovação | ![](evidencias/proposta-08-nova-credencial.jpg) |
| Testar o login | ![](evidencias/proposta-09-testar-o-login.jpg) |
| Erro: a API recusou o token também depois de renovar | ![](evidencias/proposta-10-erro-token-recusado.jpg) |

### 1. Receber arquivo: "Formato da resposta" na aba Resposta

- **Campo "Formato da resposta"**, em lista com "?" por opção: "Dados (JSON ou texto)", o de hoje e o padrão, e
  "Arquivo". Quem não troca não vê diferença. Na rodada 3, "Automático" virou o padrão.
- **Com "Arquivo":** "Nome do arquivo" (aceita variável; vazio, usa o nome que a API enviar), "Tipos aceitos" (PDF,
  Imagem, Word ou Qualquer arquivo) e a frase da saída. O Schema de Saída some: a resposta não é JSON.
- **A saída é o arquivo já guardado no workspace**, na variável "Arquivo da resposta", no formato
  `{id, name, url, mime}`, o mesmo do `signed_document` da Assinatura. Com o `id`, o CRUD grava o arquivo num campo do
  item e o E-mail o anexa. Desde a rodada 2, o arquivo entra em `response_data`, a chave que os nós seguintes já leem.
- **Gravar no campo do item fica no CRUD**, não no nó HTTP. Nenhum concorrente grava no passo HTTP (PESQUISA), e o
  CRUD já grava arquivo com `id`. Pergunta 4, abaixo.

### 2. Enviar arquivo: 2 modos novos no Corpo

- **"Formulário com arquivo"** (multipart/form-data): linhas com Nome do campo, Tipo (Texto ou Arquivo) e Valor.
  Na linha de arquivo, o valor é uma lista com os campos de arquivo do item e as saídas de arquivo de outros nós,
  agrupados e com busca. A pessoa escolhe, não digita o caminho (o ponto fraco do n8n, na PESQUISA).
- **"Arquivo"**: o arquivo é o corpo inteiro (binário); o Content-Type sai do tipo do arquivo.
- **Content-type automático:** com esses 2 modos, o ENSPACE define o content-type, e a linha de content-type some
  dos Cabeçalhos, com a frase que explica. Um content-type manual quebraria o multipart.
- JSON e Construtor de JSON ficam como hoje. Na rodada 3, o corpo passou a 2 níveis: formato numa lista e, dentro de
  JSON, "Preencher campos" ou "Escrever o JSON".

### 3. Token com renovação: um tipo de credencial, não um nó

- **Tipo novo "Token com renovação"** na janela Nova Credencial, em Configurações › Integrações › Credenciais. É o
  padrão do mercado (credencial fora do passo) e reusa o campo Credencial que o nó já tem: nada de 2º nó.
- **"Como obter o token":** Método, URL de login, Corpo do login (cifrado, como o valor das outras credenciais),
  "Onde está o token na resposta" e "Validade do token" em lista com "?": ler do próprio token (exp), ler da resposta
  do login (expires_in) ou tempo fixo em minutos.
- **"Como enviar o token":** cabeçalho (Authorization) e prefixo (Bearer), com a linha que mostra o resultado.
- **A regra da renovação, escrita na janela:** token novo 1 minuto antes de vencer e quando a API responde 401; se a
  API recusar também o token novo, o nó para com erro. 1 nova tentativa, como n8n, Zapier e Retool.
- **"Testar o login"** faz o login na hora e diz até quando o token vale, ou o erro.
- **Coluna "Token" na lista de credenciais:** "Válido até 14:59", "Falhou às 14:02: 401 Unauthorized" ou "Ainda não
  obtido". Mostra o problema antes de o fluxo falhar.
- **No nó:** a lista de credenciais mostra o tipo pelo nome ("Token com renovação", "Bearer Token") em vez do valor
  técnico ("jwt"), e a frase abaixo do campo diz o que a credencial escolhida faz. "Gerenciar credenciais" leva à tela.
- **Regra para o dev, sem tela:** 1 renovação por vez por credencial. Execuções simultâneas esperam o mesmo login em
  vez de fazer vários (o erro de concorrência do Pipefy, na PESQUISA).

### 4. Erros: na execução, com a causa

No painel do nó da execução: a mensagem de cada erro no alerta que o produto já tem, ao lado de "Retentar nó"; o que
a credencial fez (reusou, venceu, obteve um novo, falhou) em LOGS DO NÓ; e **ARQUIVO DA RESPOSTA** (nome, tipo,
tamanho e Abrir). A rodada 2 trocou as seções ERRO e AUTENTICAÇÃO da rodada 1 pelo que a tela já tem.

| Erro | O que a tela diz | Onde a pessoa corrige |
|---|---|---|
| A resposta não é um arquivo | o tipo que veio e o que o nó espera | URL, parâmetros ou Formato da resposta |
| Arquivo acima do limite | o tamanho e o limite | na API externa |
| Não foi possível obter o token | o status do login da credencial | "Abrir a credencial" |
| A API recusou o token | 401 com o token e de novo com um novo | "Abrir a credencial" (permissão do usuário) |

Nos 4 casos, nada é guardado no workspace e o fluxo para no nó.

### A fronteira

- **Muda:**
  - modal do nó HTTP: a frase da credencial e "Gerenciar credenciais", os modos de corpo "Formulário com arquivo" e
    "Arquivo", o content-type automático, "Formato da resposta" com os campos do arquivo;
  - Credenciais: o tipo "Token com renovação" com o "?" de cada tipo, as seções de login e envio, "Testar o login" e a
    coluna Token;
  - execução: ARQUIVO DA RESPOSTA, "Abrir a credencial", os logs da credencial e as mensagens dos erros novos.
- **Não muda:** a casca, o editor e o canvas, as abas do modal, Método, URL, Timeout, Parâmetros, Cabeçalhos, o
  Schema de Saída, os 3 tipos de credencial de hoje, a tela de execução e os nós CRUD e E-mail.

### Descartado

- **Nó "Obter token" separado**: a demanda pede que a pessoa não monte 2 nós, e o token renovado precisa servir a
  todas as execuções.
- **Login dentro do nó HTTP**: repetiria a configuração em cada nó que chama a mesma API.
- **Cartões grandes para o formato e o tipo de credencial**: lista com "?" por opção, como o produto já faz.
- **"Automático" no Formato da resposta**: fica como pergunta (1, abaixo); a proposta parte de 2 opções explícitas.

### Achados da casca (ficam como estão)

- A trilha da tela de credenciais diz "credentials", em inglês.
- O campo Credencial do nó, hoje, mostra "jwt" como descrição. Na proposta vira o nome do tipo (está na fronteira).

### Perguntas para a redatora

1. **"Automático" no Formato da resposta?** O n8n decide pelo Content-Type. A proposta pede a escolha explícita,
   porque o nó seguinte depende do formato.
2. **Limite do arquivo:** o protótipo diz 50 MB, o valor da configuração do admin, que hoje não é aplicada. Qual vale?
3. **403 também renova o token?** A proposta renova só no 401.
4. **Gravar no campo do item dentro do nó HTTP**, sem o CRUD? A proposta deixa no CRUD.
5. **Corpo do login só em JSON**, ou também formulário (x-www-form-urlencoded)?
6. **Prévia do arquivo** (PDF e imagem) na execução, em vez de só "Abrir"?
7. **Card antigo** `USE049916C860A34020A21BCB2BFC670`: vai para a lixeira ou é reescrito com o novo texto?

### Maquete

- "Testar o login" espera 1 segundo e responde sucesso, ou erro com "Simular falha no login" no andaime.
- A execução é estática; o cenário (sucesso e os 4 erros) se escolhe no andaime.
- "Abrir" o arquivo mostra um aviso; nenhum arquivo existe.
- A lista de arquivos do Seletor é fixa (3 campos do item e 2 saídas de nós).
- O canvas é desenho estático; as credenciais e os nós ficam em memória, e recarregar zera.
- "Como é hoje" mostra o modal com corpo JSON, resposta em dados e a credencial fixa, e a lista de credenciais sem o
  tipo novo. A execução só existe na proposta.

### Conferência

Conferido no Chrome em 2026-12-08, no `pnpm dev`, nas 3 telas e nos 5 cenários da execução, em claro e escuro, em
PT, EN e ES; sem erro no console.

- **Corrigido nesta rodada:**
  - os 4 modos do Corpo cortavam o rótulo em 1 linha; passaram a 2 colunas;
  - a lista de arquivos cortava o nome da saída do nó; ganhou largura mínima;
  - a célula vazia da coluna Token mostrava o travessão que a tabela do SDK põe em célula vazia; agora fica em
    branco (regra 33);
  - a janela de edição repetia "Crie uma nova credencial"; a descrição só aparece em Nova Credencial;
  - o resultado de "Testar o login" ficava abaixo da dobra; a janela rola até ele.
- **CSS próprio:** nenhum (`<style>`, `:deep()` e `!important` não aparecem na pasta).
- **Prints:** sem ponteiro (detector de seta: ok nos 15) e sem o ícone do Nuxt DevTools, escondido só na captura.
