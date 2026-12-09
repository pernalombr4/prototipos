# Decisões: Nó HTTP com arquivo e token com renovação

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

### 1. Receber arquivo: "Formato da resposta" na aba Resposta

- **Campo "Formato da resposta"**, em lista com "?" por opção: "Dados (JSON ou texto)", o de hoje e o padrão, e
  "Arquivo". Quem não troca não vê diferença.
- **Com "Arquivo":** "Nome do arquivo" (aceita variável; vazio, usa o nome que a API enviar), "Tipos aceitos" (PDF,
  Imagem, Word ou Qualquer arquivo) e a frase da saída. O Schema de Saída some: a resposta não é JSON.
- **A saída é o arquivo já guardado no workspace**, na variável "Arquivo da resposta", no formato
  `{id, name, url, mime}`, o mesmo do `signed_document` da Assinatura. Com o `id`, o CRUD grava o arquivo num campo do
  item e o E-mail o anexa. O nome da chave (`response_file` no JSON da execução) é sugestão; quem decide é o dev.
- **Gravar no campo do item fica no CRUD**, não no nó HTTP. Nenhum concorrente grava no passo HTTP (PESQUISA), e o
  CRUD já grava arquivo com `id`. Pergunta 4, abaixo.

### 2. Enviar arquivo: 2 modos novos no Corpo

- **"Formulário com arquivo"** (multipart/form-data): linhas com Nome do campo, Tipo (Texto ou Arquivo) e Valor.
  Na linha de arquivo, o valor é uma lista com os campos de arquivo do item e as saídas de arquivo de outros nós,
  agrupados e com busca. A pessoa escolhe, não digita o caminho (o ponto fraco do n8n, na PESQUISA).
- **"Arquivo"**: o arquivo é o corpo inteiro (binário); o Content-Type sai do tipo do arquivo.
- **Content-type automático:** com esses 2 modos, o ENSPACE define o content-type, e a linha de content-type some
  dos Cabeçalhos, com a frase que explica. Um content-type manual quebraria o multipart.
- JSON e Construtor de JSON ficam como hoje.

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

No painel do nó da execução, 3 seções novas: **ERRO** (título e texto), **AUTENTICAÇÃO** (o que a credencial fez:
reusou, venceu, obteve um novo, falhou) e **ARQUIVO DA RESPOSTA** (nome, tipo, tamanho e Abrir).

| Erro | O que a tela diz | Onde a pessoa corrige |
|---|---|---|
| A resposta não é um arquivo | o tipo que veio, o que o nó espera e o início da resposta | URL, parâmetros ou Formato da resposta |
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
  - execução: as seções ERRO, AUTENTICAÇÃO e ARQUIVO DA RESPOSTA no painel do nó.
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
