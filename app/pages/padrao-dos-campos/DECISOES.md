# Decisões — Padrão dos campos

## A fronteira, em uma linha

**Muda:** o conteúdo de cada célula da tabela, o miolo do modal de criação, e a coluna 1 da
sidebar passar a carregar os campos da categoria em leitura.
**Não muda:** menu lateral, barra do topo, trilha, abas, barra de ferramentas, rodapé de
paginação, a divisão em duas colunas da sidebar e as três abas dela.

---

## Rodada 1 — 22/09/2026

### O que ela pediu

Está no `BRIEFING.md`, literal. Em resumo: padronizar os três formatos (cell, form, naked) de
todos os tipos de campo, na tela nova de itens, com o contrato de back-end visível ao
interagir, mais um relatório .xlsx de saída.

### A decisão de fundo: um desenho por tipo, dois invólucros

O ENSPACE hoje tem, na prática, um desenho de campo por tela. A proposta é a do Twenty CRM:

- **`_ValorDoCampo.vue`** é o único componente que LÊ um valor. Ele recebe
  `formato="celula"` ou `formato="cru"`. A regra do tipo é a mesma nos dois; o que muda é a
  densidade (uma linha e corte, ou várias linhas e ações de apoio);
- **`_EntradaDoCampo.vue`** é o único componente que ESCREVE um valor. Serve o modal de
  criação e a coluna 2 da sidebar;
- **`formatacao.ts`** é a única função que transforma valor em texto. A tabela, o resumo, o
  tooltip e o .xlsx chamam a mesma função. Se o número tem duas casas na tabela, tem duas
  casas no relatório, porque é o mesmo cálculo.

É isso que faz "padronizar" ser verificável em vez de ser combinado.

### A família, e não o tipo, é que decide o desenho

O catálogo (`campos.ts`) dá a cada tipo uma **família**: texto, número, escolha, booleano,
data e hora, relação, pessoa, arquivo, composto. O alinhamento, o transbordo e a forma da
célula são da família. **Tipo novo que nasça numa família existente já nasce padronizado**, e
essa é a única maneira de o padrão sobreviver ao próximo campo que o produto criar.

### O que é proposta, item por item

| Onde | O que muda | Por quê |
|---|---|---|
| Tabela | Uma coluna por tipo, largura mínima vinda do catálogo | A largura é decisão do tipo, não do olho do dev. Está escrita e sai no relatório |
| Tabela | Lista longa vira "os primeiros + contador", com a lista inteira no tooltip do contador | Padrão dos oito referenciais. Limite por tipo, em `maximoNaCelula` |
| Tabela | Número e moeda à direita, em `tabular-nums` | Dígito alinhado entre linhas é o que faz coluna de número ser legível |
| Tabela | `inputSwitch` mostra "Sim/Não" com ponto de cor, **não** uma chave | Chave na célula promete edição que a célula não faz (regra 24: hover que promete clique tem que entregar clique) |
| Tabela | Relação com `display` vazio cai para a `reference`, em fonte mono | Hoje a célula fica em branco e a relação fica invisível. Achado 5.5 do briefing |
| Tabela | Célula vazia é um traço baixo cinza, e não espaço em branco | Distingue "vazio" de "não carregou" |
| Formulário | Grade de duas colunas; o tipo que precisa de linha inteira toma as duas | Hoje é uma coluna só. Com 31 campos vira rolagem de três telas |
| Formulário | Rótulo com ícone do tipo, clicável, e ajuda embaixo | É o padrão que o produto já tem no formulário de Campo (fricção N8 do `enspace-ux-research`) |
| Formulário | `radioButton` vira lista suspensa acima de cinco opções; lista ganha busca a partir de dez | Regra do Pipefy, escrita no catálogo em vez de combinada |
| Formulário | `EnCustomCode`, `EnChats` e `EnOnlyoffice` aparecem desabilitados, com a explicação de que o valor nasce depois de salvar | Classificação do Monday (gravável, só leitura, render-time). Controle vazio que não aceita nada engana |
| Formulário | Esc fecha o modal | Hoje não fecha. Achado 5.2 do briefing |
| Sidebar col. 1 | Passa a carregar os campos da categoria em leitura, no mesmo desenho das linhas de metadado que ela já tem | É o formato "naked" da demanda. A coluna já existe com o desenho certo e só carrega metadado de sistema |
| Sidebar col. 1 | Repetidor, chat, editor de documentos e anotações **não entram** no resumo | Não cabem em 270 px. Estão em `foraDaColunaDeResumo` no catálogo |
| Ficha | Clicar em qualquer campo, em qualquer formato, abre as três regras e o contrato de back-end, sobre o valor do item aberto | É o pedido "dar informações ao interagir sobre o back-end". Nenhum dos oito referenciais faz isso |
| Andaime | Relatório .xlsx com duas abas | Pedido dela, na mesma rodada |

### O relatório .xlsx

Duas abas, geradas no navegador:

1. **Padrão dos campos** — uma linha por tipo, 15 colunas: tipo, rótulo, família,
   disponibilidade, as três regras, os três formatos de back-end, as chaves de `cFormat` e de
   `config`, alinhamento, largura mínima e um valor de exemplo já formatado.
2. **Saída dos itens** — uma linha por item, uma coluna por tipo, com a **saída formatada** de
   cada valor. É a prova de que a regra da aba 1 produz o que está escrito.

**Escrito à mão, sem biblioteca.** A regra 3 do agente proíbe outra biblioteca no protótipo, e
um `.xlsx` é um ZIP com cinco XML dentro. O `relatorio.ts` monta o ZIP no método "stored"
(sem compressão) com CRC32 próprio, em ~100 linhas. O arquivo abre no Excel, no LibreOffice e
no Sheets. Nada sai do navegador.

O relatório troca de idioma junto com a tela: gerar em espanhol produz as regras em espanhol.

### O que é MAQUETE (não funciona, e está na tela)

| O que | O que faz de verdade |
|---|---|
| Seletor de arquivo, imagem e PDF | O botão injeta um anexo fictício no estado. Nenhum arquivo é lido ou enviado |
| Miniatura de imagem | Um bloco de cor com a extensão. O protótipo não carrega imagem de fora (regra 4) |
| ~~Editor de texto rico (`EnHtml`)~~ | **Deixou de ser maquete na rodada 18**: é o `UEditor` do Nuxt UI, de verdade. O que estava aqui era uma barra decorativa sobre um `UTextarea` com a marcação crua dentro |
| `EnESign`, `EnChats`, `EnOnlyoffice` no formulário | Moldura com a regra escrita. Assinar, conversar e editar documento não acontecem |
| Busca, "Criado em" e "Todo o período" na barra | Não filtram. São casca do develop |
| Os quatro ícones da barra (Exportar, Colunas, Densidade, Mais opções) | Só o tooltip. O relatório de verdade está no andaime, de propósito, para não se confundir com o Exportar que o produto já tem |
| Abas Comentários e Logs de Auditoria | Estado vazio |
| Paginação | Mostra 248 itens no rodapé e renderiza os 6 do mock. O número existe para o rodapé ser realista |
| "1/3" da sidebar | Navega de verdade entre os itens do mock |

### O que FUNCIONA de verdade

Digitar, escolher, marcar, somar, limpar, acrescentar e remover linha do repetidor mexem no
objeto em memória. Criar acrescenta o item na tabela. Salvar na sidebar atualiza a linha e o
`Atualizado em`. Trocar de idioma reformata datas, números e moedas na hora, nos três formatos
e no relatório. Trocar de tema troca os dois. Recarregar a página zera tudo.

### O que ficou de fora, de propósito

- **Filtrar e ordenar por tipo.** O Attio documenta quatro verbos (criar, ver, filtrar,
  ordenar) e este protótipo cobre três. Filtro por tipo de campo é demanda própria: cada
  família precisa de operadores diferentes, e enfiar isso aqui deixaria as duas piores
  (regra 19).
- **Edição na célula.** O ENSPACE não edita na célula hoje. Mudar isso é decisão de produto,
  não de padronização de renderização.
- **A tela antiga.** Não foi tocada, como ela pediu.
- **A configuração do campo** (`Estrutura › Categorias › Campos`). É onde o `cFormat` se
  escolhe, e o painel dele tem um defeito grave de renderização (achado 5.6 do briefing), mas
  é outra tela.

---

## Divergências que precisam de conversa

### 1. O que eu propus diferente do `Melhoria dos campos.docx`

O documento foi lido em 22/09/2026 (ver `BRIEFING.md`, 5.7). Ele especifica 13 campos com a
mesma estrutura desta demanda, e em **oito pontos** o protótipo está diferente. Ela pediu para
reportar cada um.

#### 1.1 Duração: a saída formatada está errada no doc

O doc diz, no campo Duração:

> Saída Formatada · Visualização: Exibição no formato resumido e padronizado HH/MM/SS.

Isso contradiz o próprio campo três linhas acima, que define a Entrada como **duas datas**
(inicial e final) e o Cell como `dd/mm/aa - dd/mm/aa`. `HH/MM/SS` é duração de tempo, não
intervalo de datas. E `HH/MM/SS` com barra não é formato de hora em nenhuma localidade: o
separador de hora é dois-pontos.

**O protótipo faz:** as duas datas na localidade, unidas por "a" no cru e por seta na célula,
com a contagem de dias ao lado no cru.

#### 1.2 Lista longa: reticências não dizem quantos faltam

O doc, em Seleção Múltipla:

> Caso a quantidade de tags ultrapasse o espaço útil disponível na tela, o sistema insere
> reticências (...) no final para indicar que existem mais itens.

Reticências dizem "tem mais", não dizem **quantos**. "Elétrica, Civil..." não distingue 1 item
escondido de 12. Os cinco referenciais usam contador: o Twenty tem `ExpandableList` com
`MAX_RELATION_CHIPS_DISPLAYED_INLINE = 10` e chip de contagem, e Notion, Monday e Airtable
fazem igual.

**O protótipo faz:** os primeiros N selos e um `+N` com a lista inteira no tooltip. O N é por
tipo, em `maximoNaCelula`.

#### 1.3 Número e moeda: truncar dígito é perigoso

O doc, em Número e repetido em Valor Monetário:

> Caso o número seja muito extenso e ultrapasse o tamanho da coluna, o sistema aplica três
> pontos (...) no final para indicar que o valor continua.

Cortar dígito muda a ordem de magnitude do que a pessoa lê: `128.940,75` virando `128.94...`
pode ser lido como cento e vinte e oito. Em coluna de dinheiro isso é erro de decisão, não de
estética.

**O protótipo faz:** a coluna nasce com largura mínima suficiente para o valor típico do tipo
(no catálogo), alinhada à direita e em `tabular-nums`. Se um dia precisar encurtar, o certo é
notação abreviada explícita ("128,9 mil"), nunca corte de dígito.

#### 1.4 ID Personalizado: clique que copia sem avisar

O doc, no Cell do ID:

> Ao clicar na célula, o sistema copia automaticamente o ID completo para facilitar buscas
> futuras na plataforma.

Clicar numa célula é gesto de selecionar linha. Sobrescrever a área de transferência da pessoa
nesse gesto é efeito colateral invisível: ela perde o que tinha copiado e não sabe por quê.

**O protótipo faz:** botão de copiar ao lado do selo, que aparece no hover, com troca de ícone
para confirmar. É o que o develop já faz hoje na coluna Referência.

#### 1.5 Alternativa Binária: o terceiro estado existe

O doc:

> Como existe uma regra de valor padrão obrigatória na configuração do campo, ele nunca fica
> sem informação.

No dado gravado em develop existe item cujo `data` **não tem a chave** do campo booleano. Não
é `false`: é ausente. Ou seja, o estado "nunca preenchido" existe e a tela precisa distinguir
dele o "preenchido como falso", pelo menos enquanto houver dado antigo.

E, no mesmo campo, o doc propõe:

> Edição Inline: Ação de um único clique. Ao clicar em qualquer ponto da célula, o sistema
> altera o valor diretamente.

Um clique em qualquer ponto da célula que grava é edição destrutiva por clique acidental, numa
tabela onde clicar é como se navega.

**O protótipo faz:** texto ("Sim" / "Não") com ponto de cor, sem controle acionável na célula.
A chave fica no formulário, que é onde se edita.

#### 1.6 Limites fixos de caractere tiram a configuração que já existe

O doc fixa **100 caracteres** no Texto Curto e **1.500** no Texto Longo, com contador.

O produto não tem esses números: o que ele tem é `cFormat.t_length`, `cFormat.t_suffix` e
`preserve_max_length`, **por campo**. Fixar o limite no tipo apaga uma configuração que já
está publicada no schema e que o cliente já pode ter usado.

**O protótipo faz:** o corte sai do `cFormat` do campo, e a ficha mostra quais chaves valem
para o tipo. O contador no formulário aparece quando existe limite configurado, não sempre.

#### 1.7 Endereço: texto livre quebraria o dado que existe

O doc:

> Trata-se de um campo único que aceita preenchimento de duas formas … Se o usuário optar por
> digitar o endereço manualmente, o sistema grava o texto exatamente como foi escrito.

O dado real em develop é **objeto estruturado** com oito chaves (`street`, `number`,
`complement`, `neighborhood`, `city`, `state`, `zip`, `country`), e o
`nestedConfig.displayString` é que monta a linha que a pessoa lê. Gravar texto livre:

- quebra filtro e ordenação por cidade, estado e CEP;
- quebra o `displayString` que os campos existentes já têm configurado;
- e o próprio doc pede, na Saída Formatada, "exibe o nome da rua e as informações do endereço"
  mais o CEP separado, que só dá para fazer com o dado separado.

**O protótipo faz:** mantém o objeto, com a grade de subcampos no formulário e o
`displayString` montando a linha única na célula. **Esta é a divergência mais séria das oito,
porque é de modelo de dados, não de tela.**

#### 1.8 Anotações e Comentários são dois campos, não um

O doc trata "Anotações e Comentários" como um campo com histórico, autor e data, e a última
mensagem aparecendo na célula.

No produto são dois tipos distintos: `EnNotes` (anotação, uma string simples no `data`) e
`EnChats` (conversa, um array de mensagens com autor e data). A regra do doc descreve o
`EnChats`; o `EnNotes` não tem autor nem histórico.

**O protótipo faz:** separa os dois. `EnNotes` é texto; `EnChats` é conversa, com a última
mensagem e o contador na célula. Nos dois, o formulário de criação não exibe o campo, que é o
que o doc diz e está certo.

### 1.9 Onde o doc está certo e eu estava errado: a exportação .xlsx

A seção "Padronização de Formatos de Exportação em Excel" do doc está **correta e eu não havia
seguido**. A primeira versão do relatório escrevia tudo como texto, que é exatamente o erro
que o doc previne:

> Nunca concatenar o símbolo da moeda como texto dentro do valor da célula, pois isso
> transforma o dado em String e impede a realização de cálculos nativos no Excel.

Corrigido nesta mesma rodada, célula por tipo:

| Tipo | Como sai agora | Por quê |
|---|---|---|
| Número | célula numérica com máscara `#,##0.00` | soma, média e filtro numérico funcionam |
| Valor monetário | célula numérica com `numFmt` de moeda por localidade | o símbolo é formatação, não dado |
| Data | serial de data do Excel com máscara da localidade | ordena cronologicamente e filtra por mês e ano |
| Seleção múltipla e listas | texto separado por vírgula e espaço | regra do doc (a tela usa barra no tooltip, o arquivo usa vírgula) |
| Arquivo, imagem, PDF, documento | hyperlink clicável com o nome do arquivo | planilha não incorpora arquivo |
| Duração | texto | o Excel amarra hora a uma data base de 1900 e a leitura confunde |
| Chat | não exportado | regra do doc |
| Booleano | texto traduzido (Sim/Não) | regra do doc, com a ressalva dele de preferir Sim/Não a Verdadeiro/Falso |

A máscara de moeda e de data troca com o idioma do andaime, então gerar em inglês produz
`mm/dd/yyyy` e `$`.

### 1.10 Os campos que o doc não cobre

O doc especifica 13 tipos e declara 3 faltando. O produto tem 31. Ficaram sem nenhuma
especificação, e estão definidos neste protótipo:

**Relacionamento Simples** e **Relacionamento Múltiplo** (os mais usados depois de texto e
lista), **Editor de texto HTML**, **E-mail**, **Texto com máscara**, **Seleção em árvore**,
**Intervalo de horas**, **PDF**, **Editor de Documentos**, **Assinatura eletrônica** e **Tag**.

A ausência do relacionamento é a mais grave: é o campo com o problema de `display` vazio
descrito no `BRIEFING.md` 5.5, e é o que mais aparece nas categorias reais.

### 1.11 Os dois campos que o doc planeja e o produto não tem

**Duração** e **Campo virtual de valor dinâmico** não existem no enum do schema nem na API.
Entraram no catálogo com `disponibilidade: 'proposto'`, com selo azul e aviso próprio na
ficha, para ficar claro que são plano e não realidade. O padrão dos três formatos deles já
está definido, então nascem padronizados.

### 2. Recomendação: a API devolver o valor formatado junto com o cru

Hoje o ENSPACE devolve `data[refId]` cru e o `cFormat` fica no `Field`, para o cliente aplicar.
Isso significa que **cada consumidor formata de um jeito**: a tela, a exportação, o e-mail de
notificação, o relatório, a integração. Já dá divergência hoje (o mesmo número com casas
diferentes em telas diferentes).

O Monday resolve com `value` (cru) e `text` (formatado) na mesma resposta. A recomendação é a
mesma: **`data` continua como está e nasce um `display` irmão**, calculado no servidor com o
`cFormat` do campo. Quem quiser o cru usa `data`; quem quiser mostrar usa `display`. É
retrocompatível e mata a divergência na origem.

Não está prototipado porque o protótipo é 100% front-end (regra 4). Está aqui como
recomendação de back-end.

### 3. O enum de tipos do SDK está desatualizado

O `Field.type` do `@be-enlighten/enspace-sdk-schemas` tem 24 tipos. A API de develop devolve
sete que **não estão no enum**: `group`, `checkbox`, `EnESign`, `EnNotes`, `EnCustomCode`,
`EnChats`, `EnCurrency`. Isso quer dizer que **validar uma resposta da API com o schema
publicado falha** em categorias que usam esses tipos.

E há a duplicidade `checkbox` (API e i18n) contra `EnlCheckbox` (schema), que parecem ser o
mesmo campo com duas chaves.

Isso é conserto no `enspace-sdk-schemas`, que **não é este repositório**. Fica registrado
aqui; a decisão é dela.

### 4. Sete tipos não têm rótulo em português

`EnlMask`, `EnlCheckbox`, `EnTreeSelect`, `EnlTimeRange`, `EnESign`, `EnCustomCode` e
`EnCurrency` existem em dado gravado mas não têm entrada no dicionário de i18n do produto,
porque saíram do seletor de tipo. **O protótipo propõe rótulo para os sete** (regra 29: o
protótipo propõe o nome certo e registra a divergência):

| Tipo | Rótulo proposto |
|---|---|
| `EnlMask` | Texto com máscara |
| `EnlCheckbox` | Caixas de Seleção (antigo) |
| `EnTreeSelect` | Seleção em árvore |
| `EnlTimeRange` | Intervalo de horas |
| `EnESign` | Assinatura eletrônica |
| `EnCustomCode` | Código gerado |
| `EnCurrency` | Moeda |

Sem rótulo, a tela mostra a chave técnica para quem usa, que é a fricção N7 do
`enspace-ux-research` acontecendo de novo.

### 5. `EnCurrency` ou `EnlNumber` com `cFormat.n_style: "currency"`?

Existem os dois caminhos no produto: um tipo próprio de moeda (`EnCurrency`, que a API
devolve) e o número com `n_style: "currency"`. São dois jeitos de fazer a mesma coisa, e a
renderização tem que ser idêntica nos dois. O protótipo trata os dois na mesma família e com o
mesmo desenho, mas **a duplicidade em si é decisão de modelo** e vale escolher um.

---

## Autocrítica

Rodei `design:design-critique` e `design:accessibility-review` sobre o próprio trabalho.

**Corrigido:**

- o valor na célula e no resumo é um `<button>` de verdade, com `aria-label` e foco visível,
  porque ele abre a ficha. Div clicável não recebe foco por teclado;
- o contador `+N` tem tooltip com a lista inteira, senão a informação escondida fica
  inalcançável;
- o rótulo do campo no formulário é botão separado do controle, para o clique na ficha não
  roubar o clique do controle;
- data vencida usa cor **e** não depende só dela: o valor continua legível e o relativo
  aparece no formato cru;
- o rótulo em caixa alta miúda do formato cru é o desenho do develop, mas com 10 px e
  `tracking-wide` ele fica no limite. Mantido por fidelidade à casca, e marcado aqui.

**Não corrigido, e por quê:**

- **31 colunas exigem rolagem horizontal longa.** É o preço da vitrine: a demanda pediu uma
  categoria com todos os tipos. Numa categoria real são 8 ou 12 campos. Não achatei a tabela
  para caber, porque isso esconderia justamente o problema de transbordo que o padrão resolve;
- **a coluna de referência não fica fixa na rolagem.** O `EnTable` não expõe coluna fixa hoje,
  e implementar por fora seria redesenhar a tabela do produto (regra 21). É achado para o
  `EnTable`, não conserto daqui;
- **o resumo da coluna 1 fica longo** com 27 campos. Numa categoria real não fica. Se ficar, a
  saída é a visibilidade por visão que o Notion tem, e isso é outra demanda.

---

## Rodada 4 — 22/09/2026 — a moeda

### O que ela pediu

> no camop de moeda na tabela, e se eu quiser mudar A MOEDA? ta travado em real,
> mas na pratica eu posso escolher na hora de preencher o campo, bem como posso
> configurar correçoes monetarias se estiverem ativadas. teste correçao monetaria
> ativa pra voce ver como é

Ela está certa e eu estava errado: eu formatava a moeda pelo IDIOMA da interface
(BRL em português, USD em inglês, EUR em espanhol). Isso não existe no produto.

### O que o develop faz, medido

1. **A moeda é parte do VALOR, escolhida no preenchimento.** O campo tem dois
   controles ligados: um seletor de moeda e o campo de valor. Trocar a moeda troca
   a máscara do valor na hora (`BRL` → `R$ 0`, `USD` → `US$ 0`).
2. **São 179 moedas**, em ordem de país, com caixa de busca no topo, mostrando
   **só o código ISO 4217**, sem o nome e sem o país. A lista termina em metais
   (`XAU`, `XPD`, `XPT`, `XAG`).
3. **O formato de entrada e de saída é um objeto de três chaves.** Interceptei o
   `PUT /ws/types/leve/items/<ref>` e ele manda:
   `{ "currency": "USD", "value": 3750.25, "originalValue": 3750.25 }`.
   O `originalValue` é a âncora da correção monetária: o `value` é o corrigido.
4. **O PUT manda só os campos que mudaram**, não o `data` inteiro.
5. **A localidade da formatação é do CAMPO, não de quem lê.** Ela fica na aba
   **"Interface e Formatação"**, com **Localidade** ("Português Brasil"),
   **Dígitos da Fração Mínima** (0 a 20, padrão 0) e **Dígitos Máximo da Fração**
   (0 a 20, padrão 2). **Essa aba só existe ao EDITAR o campo**: na criação ela
   não aparece, então a formatação só se configura depois de o campo existir.
6. **Ligar "Configurar Correção Monetária" acrescenta um botão de calculadora**
   ao lado do valor, no formulário e na tela do item. O modal dele tem:
   **Índice ou Alíquota** (obrigatório), **Data Inicial** (já preenchida com hoje),
   **Data Final**, um ícone de trocar as duas datas, o aviso *"Selecione um Índice
   antes de definir as datas."*, a chave **Múltiplos Períodos** e **Enviar**.
7. **Os índices são globais**, não do workspace: SELIC, CDI, IPCA, IPCA-15,
   IPCA-E, INPC e os TJ por estado (TJDF não expurgada, TJSC, TJAC, TJMA, TJSE,
   TJRS, TJCE, TJTO…), com busca.
8. **A tela de Correção Monetária da categoria abre em branco.** Em
   `Estrutura › Categorias › leve › Correção Monetária` o layout renderiza sem
   conteúdo e sem aviso. É o mesmo padrão de "dependência não comunicada" que o
   `enspace-ux-research` já catalogou.

### O que mudou no protótipo

| Onde | O que passou a valer |
|---|---|
| `mocks.ts` | o valor é `{ currency, value, originalValue }`, e os itens têm moedas diferentes (BRL, USD, EUR) de propósito. Um deles tem `value` diferente de `originalValue`, para o caso corrigido existir |
| `formatacao.ts` | a moeda sai de `value.currency` e a localidade de `campo.localeDoCampo`. **Trocar o idioma da tela não muda mais o formato do número nem o símbolo** |
| Célula | o símbolo é o da moeda gravada. Valor corrigido ganha a marca de correção, com tooltip dizendo que o original está em `originalValue` |
| Cru | além do valor, o **original riscado ao lado**, quando houve correção |
| Formulário e edição na célula | seletor de moeda com busca, campo de valor com a máscara da moeda escolhida, e o botão da calculadora quando o campo tem correção ligada |
| Edição na célula | passou a abrir em **camada flutuante**: três controles não cabem em 200 px. O documento propõe editar os dois na célula, o que funciona sem a calculadora e aperta com ela |
| Ficha | as configurações do tipo agora listam as três chaves de "Interface e Formatação" |
| Relatório .xlsx | a moeda ganhou **coluna própria com o código ISO** ao lado do valor. É a "dica de estrutura" do documento, e ela está certa: com moeda variando por linha não existe uma máscara só que sirva para todas |

**Maquete declarada:** a calculadora de correção monetária abre, aceita índice e
datas e fecha no Enviar. Ela **não calcula nada**, porque calcular exige a série
histórica do índice, que é back-end.

### Um bug de tradução que precisa subir agora

A chave `pro_rate` da correção monetária está assim no dicionário do produto:

| Idioma | String |
|---|---|
| pt-BR | `Correção Pró-Rata` ✅ |
| en | `Pro-Pussy Correction` ❌ |
| es | `Corrección pro-coño` ❌ |

É tradução automática de "Pró-Rata" que virou palavra vulgar em inglês e em
espanhol. Está no bundle de produção do develop, na interface de correção
monetária. Não é coisa deste protótipo: é conserto no dicionário do produto.

---

## Rodada 5: as seis observações sobre os campos

Ela mandou nove prints do Figma e uma lista numerada. Cada item abaixo diz o que
mudou e por quê, e onde eu estava errado eu digo que estava.

### 1. Alternativa binária não é "Sim e Não"

Era. Eu tinha posto o rótulo `Sim`/`Não` ao lado da chave e, na célula, o texto.

- **Formulário e cru:** só a chave, sem rótulo ao lado. O rótulo do campo, em
  cima, já diz do que se trata.
- **Célula:** **caixa vazia ou marcada**, e o clique **alterna na hora** — não
  abre controle nenhum. Vazio é caixa vazia, e essa é a única exceção à regra de
  "vazio fica vazio": um binário sem valor ainda precisa de caixa para clicar.
- **É o padrão de mercado?** Ela pediu para eu verificar, e é: Notion (checkbox),
  ClickUp (Checkbox), Monday (coluna Checkbox) e Twenty CRM (Boolean) todos
  desenham a célula como caixa e alternam com um clique. Quem usa chave na
  célula é o Airtable, e mesmo ele alterna com um clique.
- As opções do campo **Botões de Seleção única** deixaram de ser `Sim`/`Não`
  (viraram `Equipe interna`/`Terceirizado`): duas opções chamadas Sim e Não do
  lado do binário embaralhavam justamente a distinção que ela pediu.

### 2. "Intervalo de horas" não existe

O tipo `EnlTimeRange` saiu do catálogo, das células, dos controles e dos mocks.
O que existe é **Duração**, e ela é **inserção de duração**, não par de pontas:
campo de texto com `Ex.: "1 dia", "2 semanas", "3 meses", "1 ano" ou "30 min"`,
medido no develop. Já estava corrigido na rodada 3; agora o tipo fantasma também
saiu do código.

### 3. O "+" ao lado do relacionamento

Saiu. O atalho de criar registro agora fica **no pé da lista do próprio
seletor**, com busca no topo, que é onde o develop o põe. Um "+" solto fora do
controle não diz a que pertence e rouba um alvo de clique. Valendo para
Relacionamento Simples **e** Múltiplo.

### 4. O que faz salvar cada campo

Isto virou dado do catálogo, `comoSalva`, com cinco valores:

| Valor | O que a interface diz | Exemplos |
|---|---|---|
| `imediato` | "Escolher já salva. Não há o que confirmar." | listas, radio, caixas, binário, data, relação simples |
| `enterOuSair` | "Enter salva. Sair do campo salva. Esc desfaz." | texto, máscara, e-mail, número, tags, duração |
| `aoFechar` | "Fechar o seletor salva. Esc desfaz." | seleção múltipla, relação múltipla |
| `confirmar` | "Precisa do botão Confirmar. Esc descarta." | texto longo, HTML, moeda, endereço, grupo, repetidor, pessoa, assinatura |
| `naoSeAplica` | "O sistema preenche. Não há o que salvar." | código gerado, valor dinâmico, editor de documentos, chat |

Onde a frase aparece: **no formulário**, embaixo do controle; **na célula em
camada flutuante**, no rodapé, onde o botão **Confirmar** só existe para os
campos que precisam dele (nos outros o rodapé traz só **Fechar**); **na célula em
linha**, como etiqueta flutuante, que não empurra a altura da linha; e **na ficha
do campo**, junto da família e da largura.

### 5. Os campos de anexo: eu tinha deixado quase nada

Ela está certa, e a fonte é o documento do time de produtos, que lista as ações
de anexo. Eu tinha só o botão de subir arquivo. Agora:

- **anexo é lista**, não arquivo único, nos mocks e nos dois componentes;
- cada linha tem **renomear no lugar, subir, descer, baixar e remover**, e o pé
  do campo tem **adicionar arquivo**;
- a célula mostra o primeiro anexo e **`+N`** para o resto;
- o relatório .xlsx leva o hyperlink do primeiro com `(+N)` no texto, porque um
  hyperlink de célula aponta para um destino só.

**Maquete declarada:** o "adicionar" cria um anexo de exemplo em vez de abrir o
seletor de arquivos do sistema. Daí para frente tudo é real: renomear, reordenar
e remover mexem no valor. **Reordenar é por botão de subir e descer, e não por
arrastar** — arrastar dentro de uma camada flutuante sobre a célula é frágil, e o
que está em discussão é a lista de ações, não a mecânica do arrasto.

### 6. Chat sem interação na célula, e Anotações sem a conversa

- `EnChats` **deixou de ser somente leitura**. Ele não se *preenche* no
  formulário de criação (a conversa nasce com o item), mas a **célula abre a
  conversa e recebe mensagem**. Era erro meu.
- **Anotações deixou de ser caixa de texto e virou conversa também**: histórico
  com autor, hora e o texto, e o compositor embaixo com o
  `Comente ou digite "/" para acionar comandos e ações da IA` e a fila de ações
  (anexar, mencionar, pessoas, ações de IA, gravar vídeo) mais o enviar. É o
  desenho do exemplo do Figma.
- Mandar mensagem **funciona de verdade**: entra no histórico e o contador da
  célula sobe.
- A saída formatada dos dois é a **última mensagem com o autor**. No .xlsx,
  **chat não vai** (regra do documento, e ela está certa: é histórico) e
  **anotação vai inteira**, uma mensagem por linha na célula.

### E o resto da mensagem

| O que ela disse | O que ficou |
|---|---|
| "e-mail e url são o campo de texto simples com máscara" | o catálogo já dizia isso em `config.masks`; agora a célula de e-mail também **abre** (`mailto:`), que é o que a máscara acrescenta na leitura. Com máscara de URL, o mesmo ícone abre em outra aba |
| "seleção única deve ocupar bastante da largura da coluna, pra destacar" | a célula é um **selo colorido da largura da coluna**, com o chevron na ponta; no formulário o selo aparece **dentro** do controle e **dentro** de cada linha da lista |
| "seleção múltipla: as opções aparecendo, a busca, e vai concatenando num espacinho" | os escolhidos são selos com `x` **dentro** do campo, e a lista fica **aberta embaixo**, com busca e caixa marcada por opção |
| "tags: igual, mas só uma tag por digitação" | mesmo desenho, sem lista de opções, com o aviso `Digite e aperte Enter para cada tag` |
| "dado vazio não traz '-', fica vazio de verdade" | a célula vazia não tem texto nenhum, só o alvo de clique e o rótulo para leitor de tela |
| "não precisa mudar o FORMATO da tabela como no print" | a tabela continua a **nossa tabela nova**, a do Nuxt UI, com a casca do develop |

### O Figma, com nome aos bois

Abri o arquivo no navegador dela. A página **Mockup** é um **quadro de
referência com imagens colados**: as camadas se chamam `image 12`, `image 13`,
`Gemini_Generated_Image_…`, e cada moldura é a tabela real de Invoices com **uma
interação de célula sobreposta**. É exatamente o conjunto de prints que ela
mandou. Não há componente, variante nem token para herdar: é material de
referência visual, e foi assim que usei. O modo apresentação do Figma exige
conta, e conta eu não crio.

### O que segue aberto

- **Matriz de dados** e **ID Personalizado** continuam fora do protótipo: não
  consegui criar os dois no develop para medir o comportamento.
- Os quatro tipos **legados** que só existem em dado antigo (Data, Hora,
  Datetime, Editor de HTML v1) continuam fora da vitrine.
- A **barra de seleção em massa** ("1 Selecionado / Comparar / Excluir") e o
  estado de **alterações não salvas** do develop continuam não prototipados.

---

## Rodada 6: a edição salta para fora da tabela, e a criação vem pela linha

### O que ela pediu, e o que eu fiz

| Pedido | Estado |
|---|---|
| criar item PELA TABELA, na PRIMEIRA linha e não na última | **feito** |
| a área de edição "pular pra fora" da tabela quando clicada, como no Notion | **feito**, e virou o único jeito de editar na célula |
| os popups do ClickUp para campos complexos | **feito**: o mesmo quadro, com quadro largo, cabeçalho e o limpar |
| explorar o board dela no ClickUp e no Notion, criando os campos e comparando | **bloqueado no login**, ver no fim |

### O salto: por que ele substituiu a edição dentro da célula

Antes eu tinha dois jeitos de editar na célula: controle dentro da linha para o
que cabia, camada flutuante para o que não cabia. Agora é **um só**: clicar numa
célula abre um quadro ancorado nela que cresce para fora da tabela, por cima da
grade. Três razões:

1. **a linha tem altura fixa.** Dentro dela, tudo o que é maior que uma linha ou
   é cortado ou empurra a tabela. Foi exatamente o que aconteceu na rodada 5 com
   a dica de "o que salva": ela existia no DOM e a célula cortava;
2. **o quadro tem cabeçalho e rodapé**, então cabe o nome do campo, o limpar e a
   frase de o que salva no lugar onde a pessoa está olhando;
3. **é um caminho só.** Campo simples e campo complexo passam pelo mesmo quadro
   e pelo mesmo componente de entrada. O dev implementa uma vez.

O detalhe que faz parecer zoom, e não "abriu um popup": o canto superior esquerdo
do quadro fica 8 px acima e à esquerda do canto da célula, e o quadro tem 8 px de
respiro por dentro. **O valor continua desenhado no mesmo ponto da tela**, e o
que muda é a moldura aparecendo em volta, com 140 ms de escala saindo de 0,94.
Rolar a tabela reancora o quadro; Esc e clique fora fecham.

O sinalizador `edicaoEmPopover` do catálogo virou **`saltoLargo`**: ele não
decide mais "dentro ou fora", porque agora é sempre fora. Ele decide a largura
do quadro (420 px para conversa, anexo, repetidor, endereço, texto longo; a
largura da coluna, com mínimo de 260 px, para o resto).

### A linha de criação, no topo

- é uma linha de verdade da tabela, primeira, com as mesmas colunas e larguras;
- o convite "Criar registro aqui" abre o quadro do primeiro campo que se
  preenche, que é o gesto do ClickUp quando se clica na linha nova;
- qualquer célula da linha aceita valor, e o valor vai para um **rascunho**;
- **Enter cria**. O botão Criar também, e ele aparece na célula da referência e
  na coluna de ações assim que o rascunho tem algo. O x descarta;
- o item nasce **no topo da lista**, com referência gerada e o toast de salvo.

**Por que no topo e não embaixo, além de ela ter pedido:** numa tabela paginada
de 248 itens, a última linha da PÁGINA não é o fim de nada, e o item recém-criado
apareceria longe de onde a pessoa estava olhando. No topo ele nasce onde o olho
já está.

**Detalhe que o dev precisa saber:** a linha de criação é a primeira linha do
corpo da tabela, então todo índice de linha anda um. O duplo clique que abre a
visão rápida passou a ler `itens[i - 1]`. Se a tabela ganhar ordenação de
verdade, a linha de criação precisa ficar **fora da ordenação** (no produto, uma
linha fixada), ou ela vai para o meio da lista.

### O limpar, que é do ClickUp

O cabeçalho do quadro ganhou o **limpar o campo** quando há valor. Sem ele, tirar
o valor de um seletor obriga a desmarcar opção por opção, e nas famílias de lista
o resultado nunca é "vazio" de verdade. Campo de lista volta para lista vazia;
os outros, para nulo.

### O que ficou bloqueado, e por quê

Ela mandou dois links para eu explorar e comparar: o board do ClickUp e a página
do Notion. **Os dois pedem login no Chrome dela**, e login eu não faço: digitar
senha não é coisa que eu faça, e o "Continuar com o Google" abre uma janela
separada que a extensão não alcança, então ela fica girando sem eu poder tocar.

Então a rodada 6 entregou o que ela **garantiu** que quer (o salto, a criação
pela linha, o popup de campo complexo), desenhado a partir da descrição dela e do
comportamento conhecido dos dois produtos, e a comparação campo por campo dentro
dos boards dela fica para quando ela estiver logada. O que falta conferir lá, na
ordem:

1. seleção múltipla: ClickUp x Notion, qual concatena melhor conforme cresce;
2. anexo: qual dos dois dá o melhor gerenciador dentro da célula;
3. o quadro do Notion: medir o respiro e a duração reais, e ver o que ele faz
   quando a célula está na última coluna ou na última linha;
4. os popups do ClickUp: o que eles põem no cabeçalho além do nome do campo;
5. a linha de criação: se o ClickUp mantém o foco para criar vários em sequência.

---

## Rodada 7: o que os boards dela mudaram no protótipo

Entrei no ClickUp e no Notion, criei os campos e medi. As descobertas campo por
campo estão no `PESQUISA.md`; aqui fica só o que mudou no protótipo e por quê.

| Mudança | De onde veio |
|---|---|
| O recuo do quadro caiu de 8 px para **4 px** e a largura mínima subiu de 260 para **300 px** | medição no Notion: célula de 156x33, quadro de 300x104 a 2 px do canto |
| Campo preenchido abre com o **valor já selecionado** | Notion. Quem abre um campo cheio quase sempre quer trocar o valor, não emendar no fim |
| O anexo virou **alça de arrasto à esquerda e menu "⋯" à direita** | Notion. Os cinco botões em linha da rodada 5 viravam ruído a cada hover |
| Arrastar para reordenar anexo **passou a funcionar** | Notion, e voltei atrás na rodada 5: eu tinha declarado o arrasto frágil e resolvido com dois botões. O gesto principal é o arrasto; subir e descer ficaram no menu, que é o caminho do teclado |
| O pé do quadro ganhou o **atalho para a ficha do campo** | Notion, "Edit property" no pé do editor de célula |
| O campo de data ganhou **atalhos** (Hoje, Amanhã, Semana que vem, 2 semanas, 4 semanas) | ClickUp, cujo popup de data é o melhor dos dois |
| A lista de opções ganhou **criar a opção que falta** | Notion ("Select an option or create one") e ClickUp ("Pesquise ou adicione opções") |
| A linha de criação **continua aberta depois do Enter** | ClickUp: lá o compositor fica pronto para o próximo registro |

**Maquete nova declarada:** criar opção a partir da célula grava a opção no
VALOR do item, e não no catálogo de opções do campo, porque o catálogo é
back-end. Na implementação de verdade isso precisa criar a opção no campo, e é
uma decisão de produto: hoje só quem configura o campo cria opção.

### Onde eu estava errado, e o que ficou confirmado

- **errado:** eu tinha declarado o arrasto de anexo como frágil e substituído por
  botões. O Notion faz arrasto com alça e é o padrão dos dois;
- **errado:** eu achava que o quadro precisava de respiro de 8 px. O Notion usa
  2 px, e com o respiro grande o valor "salta" de lugar em vez de ficar parado;
- **confirmado:** o quadro ancorado que cresce para fora é o gesto do Notion, e
  o ClickUp NÃO faz isso (ele abre painel abaixo da célula);
- **confirmado:** vazio fica vazio no Notion, e o ClickUp é quem usa "–";
- **confirmado:** selo com × dentro do campo e lista aberta embaixo é o desenho
  dos dois para seleção múltipla;
- **confirmado:** as ações de anexo são baixar, renomear, remover e reordenar,
  exatamente a lista do documento do time de produtos.

### O que vi e NÃO trouxe, para discutirmos

1. **Primeiro clique seleciona, segundo edita** (ClickUp). É bom para navegar de
   célula em célula pelo teclado e ruim para editar rápido. A tela nova não é
   planilha, e ela pediu o gesto do Notion.
2. **"⋯" por opção dentro da célula**, para renomear, trocar a cor ou excluir a
   opção do campo (Notion). Mexe na configuração do campo a partir do
   preenchimento. Poderoso e perigoso: quem preenche pode renomear uma opção que
   está em uso em outros 200 itens.
3. **Comentário por célula** (Notion mostra o balão no hover de qualquer célula).
   Nós temos comentário no item, não na célula.
4. **Date format e Include time dentro da célula** (Notion). No nosso produto
   isso é `cFormat` do campo, configuração e não dado.
5. **A moeda como configuração do campo** (ClickUp e Notion). O nosso valor
   carrega a moeda, o que é melhor para contrato em dólar e pior para somar a
   coluna. Fica como está, e a soma precisa de conversão declarada.

---

## Rodada 8: criar no fim, porque criar no topo não existe no mercado

Ela desconfiou do que ela mesma tinha pedido na rodada 6 ("escolhemos acima mas
ninguém faz isso, pode ser estranho") e mandou pesquisar. Ela estava certa.

### Onde cada produto cria pela grade

| Produto | Onde | Como |
|---|---|---|
| **Notion** | fim | "+ New page" na última linha, mais um "+" no vão da linha, no hover, que insere logo abaixo dela |
| **Airtable** | fim | linha "+" no fim, mais "Insert record below" no menu da linha |
| **ClickUp** | fim do grupo | compositor de uma linha com "Salvar ↵", e ele **fica aberto** depois de criar |
| **Monday** | fim do grupo | "+ Add item" |
| **Twenty** | fim | `RecordTableNoRecordGroupAddNew` renderizado **depois** das linhas, e o registro nasce com `position: 'last'`. Li no repositório, em `packages/twenty-front/src/modules/object-record/record-table/components/` |

**Criar no fim é unânime. Criar no topo fixo não existe em nenhum dos cinco.**

### O que o protótipo passou a fazer

A linha fixa no topo saiu. Entraram os dois caminhos que o mercado tem:

1. **"+ Criar registro" na última linha da grade.** É uma linha de verdade da
   tabela (largura, borda, colspan), teleportada para dentro do `<tbody>` que o
   `EnTable` monta, porque o SDK não tem slot de rodapé do corpo. Se ganhar um,
   isto vira uma linha normal;
2. **"+" no vão da linha, no hover**, que insere o rascunho **logo abaixo** dela.
   É o gesto do Notion e o "Insert record below" do Airtable. O mesmo gesto
   também está no menu da linha, que é o caminho de quem usa teclado.

Nos dois casos o rascunho é uma linha de verdade, o quadro de edição é o mesmo
das outras células, **Enter cria** e o quadro **continua aberto na posição
seguinte**, como o compositor do ClickUp. Nem a linha de criação nem a de
rascunho entram na numeração, senão o número mentiria sobre quantos itens há.

### A numeração, a caixa no hover e a caixa do cabeçalho

Ela marcou no print do ClickUp, e é padrão de tabela que edita (Airtable,
ClickUp e Notion): **o número da linha no vão da esquerda, trocado pela caixa de
seleção no hover**, e a **caixa do cabeçalho fixa**, marcando todos. O `EnTable`
desenha a coluna de seleção sozinho, então o número entra por contador de CSS e
a troca é opacidade. É o único jeito sem reescrever a tabela do SDK.

### "Clicar na linha abre o item" é padrão de mercado? Não.

A pergunta dela. A resposta, medida nos cinco:

| Produto | O que abre o registro |
|---|---|
| **Notion** | botão **OPEN** que aparece no hover, ao lado do nome |
| **Airtable** | botão **⤢** no hover, dentro da célula primária. Ou a barra de espaço com a célula selecionada |
| **ClickUp** | botão **⤢** ("Tarefa aberta") no hover, ao lado do nome |
| **Twenty** | o **chip do nome** abre o registro; há também o painel lateral |
| **Monday** | o **nome do item** é link, mais o botão de expandir |

Ou seja: **em tabela que edita na célula, quem abre o registro é uma ação da
célula do identificador, e nunca o clique na linha.** O motivo é direto: a linha
inteira é área de edição de campo, e um clique que abre o item roubaria o clique
que edita a célula. Clicar na linha para abrir é padrão de lista que **não**
edita (Linear, caixa de e-mail), onde a linha está livre.

**O que fizemos:** a célula da Referência é a que abre, de três jeitos, e as
outras células são todas área de edição de campo.

- botão **Abrir** que aparece no hover da célula, como o OPEN do Notion;
- clique no **selo da referência**, que é gerado pelo sistema e não se edita,
  então o clique nele fica livre para abrir. É o chip do nome do Twenty;
- **duplo clique na linha**, que é o gesto que o develop já tem hoje, mantido
  para quem já aprendeu.

---

## Rodada 9: as cinco decisões, e o copiar flutuante

Ela aprovou as cinco propostas. O que cada uma virou:

### 1. As ações de opção dentro da célula, partidas por risco

O Notion tem um "⋯" por opção que renomeia, troca a cor e **exclui** a opção do
campo a partir do preenchimento. Adotamos em pedaços, porque "mexer na opção"
não é uma coisa só:

| Ação | O que ficou | Por quê |
|---|---|---|
| **Criar** | liberado, já estava | é aditivo, nada quebra, e é o que trava o preenchimento hoje |
| **Reordenar** | liberado | muda a ordem da lista, não o dado |
| **Renomear** | liberado **com o alcance à vista**: "Muda o rótulo em 2 registros." | o `value` gravado não muda, então o dado está seguro. O que muda é o que todo mundo lê |
| **Excluir** | **não existe na célula** | deixa item com valor órfão. Mora na configuração do campo, onde o estrago está na tela |

Tudo atrás de **permissão**: o "⋯" só aparece para quem pode configurar o campo,
e o andaime tem o interruptor **Configurar campos** para a diferença entre
preencher e configurar ficar visível. Com ele desligado, a lista continua
escolhendo e os menus somem.

**Pendência para o dev:** confirmar se o nosso modelo de permissão já separa
"preencher campo" de "configurar campo". Se não separar, essa é a decisão de
fundo e o resto depende dela.

**Maquete declarada:** renomear grava no objeto de opções em memória, que virou
`reactive` no `mocks.ts` de propósito, para o protótipo provar que o rótulo muda
na tabela inteira. Num back-end de verdade é um PATCH na configuração do campo.

### 2. Comentário: um lugar só, ancorado no campo

O Notion comenta **por célula**. Não fizemos, e a razão não é esforço: já temos
Chat e Anotações no item, e uma caixa de entrada por célula multiplicaria
notificação, "resolvido" e histórico por N campos. A pergunta "onde falaram
disso?" passaria a ter três respostas.

O que ficou: **comentar a partir do campo**, pelo rodapé do quadro de edição,
com o texto indo para a **conversa do item** citando o campo
(`sobre Texto Curto: ...`). Uma caixa de entrada só, e ainda assim ancorada onde
a dúvida nasceu. Se um dia medirmos que as pessoas comentam muito sobre valores
específicos, aí sim vale o modelo por célula.

### 3. Formato de data continua sendo configuração

O Notion deixa trocar o formato da data **dentro da célula**. Não trouxemos, por
dois motivos concretos: duas pessoas leriam a mesma coluna em formatos
diferentes, e **o .xlsx sairia com máscara diferente da tela**, porque a
exportação usa o formato do campo. O que trouxemos foi o ALCANCE, não a
semântica: o rodapé do quadro tem a engrenagem que abre a ficha, que é onde o
formato mora.

Ficou marcado para revisar: **"incluir hora" tem cara de formato mas é dado**
(compromisso às 14h não é a mesma coisa que uma data). Hoje é `Exibir Hora` na
configuração, e fica assim até aparecer categoria que precise dos dois no mesmo
campo.

### 4. A moeda continua no valor, e o custo foi resolvido

O ClickUp e o Notion põem a moeda na configuração do campo. Ficamos com a nossa,
que guarda `{ currency, value }`, porque é o que serve contrato em moeda
estrangeira. O custo tinha duas pontas, e as duas foram tratadas:

- **o seletor de 179 moedas**: o campo agora declara `moedaPadrao` e
  `moedasPermitidas`. Quem só trabalha em real vê uma moeda, e a busca só
  aparece a partir de dez opções;
- **somar a coluna**: a ficha do campo de moeda mostra o **total por moeda**
  (`R$ 1.234,56 · US$ 7.250,90 · € 9.820,00`) com a regra escrita:
  **moedas diferentes nunca somam juntas**. Somar misturado daria um número que
  não existe, e é justamente o que o ClickUp evita escolhendo a moeda no campo.

### 5. O teclado, que é a metade boa do modelo de planilha

Não adotamos "primeiro clique seleciona, segundo edita": isso cobra dois cliques
de todo mundo para servir quem navega pelo teclado. Adotamos só o que aquilo
compra:

| Tecla | O que faz |
|---|---|
| Esc | fecha o quadro |
| Tab | próximo campo da mesma linha |
| Shift+Tab | campo anterior |
| Enter | salva e **desce** para a mesma coluna da linha de baixo |

### E o copiar flutuante, que ela pediu

No hover de uma célula preenchida aparece uma **bandeja flutuante** encostada na
borda, por cima do conteúdo, com **copiar** e, nos campos com máscara de e-mail
ou URL, **abrir**. Copia a **saída formatada**, que é o que se cola num e-mail e
é a mesma string que a ficha mostra. Em coluna alinhada à direita a bandeja vai
para a esquerda, senão taparia o número.

Fica de fora o que não tem "o valor" para colar: binário, anexo, conversa,
assinatura e repetidor.

### A Referência não abre mais no clique

Decisão dela: **abrir fica no botão Abrir e no duplo clique**, e mais nada. O
selo da referência voltou a ser só identificação.

---

## Rodada 10: o ícone, o cartão da relação, e o Pessoa/Empresa em aberto

### O ícone das Anotações

Anotações e Chat estavam com o mesmo símbolo na célula, porque o ícone estava
escrito no código do componente em vez de vir do catálogo. Agora vem do
catálogo: **Anotações é bloco de notas, Chat é balão**. Os dois são conversa, mas
não são a mesma coisa, e com o mesmo símbolo a tabela mentia que eram.

### O cartão do registro relacionado

Ela trouxe do nosso admin: na lista de workspaces, passar o mouse na carteira
abre um cartão com saldo, referência, id, datas e o botão "Ver detalhes da
carteira". A ideia entra, e resolve um buraco real: numa relação, o `display`
sozinho ("Nortelux Elétrica") não responde **que registro é esse**, e hoje a
única forma de saber é abrir o item e perder o lugar.

**O que mantém isso coerente com o resto** (a preocupação dela de não ficar
frankenstein) é uma regra de três gestos, que passa a valer para a tabela
inteira e não só para a relação:

| Gesto | O que acontece | Onde já valia antes |
|---|---|---|
| **passar o mouse** | MOSTRA | a bandeja de copiar, e agora o cartão |
| **clicar** | EDITA | o quadro que salta para fora da tabela |
| **ação explícita** | ABRE | o botão Abrir da Referência, e o botão do cartão |

O cartão é **só leitura**. Se tivesse controle de edição dentro, brigaria com o
quadro, que é quem edita. É isso que separa "mais uma ideia" de uma ideia que
combina com as outras.

**A linha não alarga**, que era a condição dela: o cartão é camada flutuante,
como o quadro. Medido no protótipo: a linha continua com 42 px de altura com o
cartão aberto.

**Nos três formatos, mesmo cartão e mesmo conteúdo, gatilho diferente:**

| Formato | Gatilho | Por quê |
|---|---|---|
| **célula** | hover no selo, com 400 ms de atraso | na tabela o mouse cruza célula sem querer, e cartão que abre no roçar do mouse é poluição |
| **cru** (sidebar) | igual à célula | a coluna é estreita, o cartão flutua |
| **formulário** | **fixo embaixo do seletor** | no formulário existe espaço vertical, e quem escolheu o registro quer conferir a escolha sem fazer mira com o mouse |

**Proposta de contrato que vem junto:** hoje a relação devolve
`{ id, display, reference }`. O cartão precisa de **categoria, três linhas de
resumo e as datas**, e isso tem que vir no próprio valor da relação. Sem isso o
cartão vira uma chamada de rede por linha da tabela. Está no `mocks.ts`, no
comentário do `itensRelacionaveis`.

### Pessoa/Empresa: ela apontou que o meu não tem relação com o real

E tem razão para desconfiar: o que eu prototipei é um **seletor de membros do
workspace**, e o nome do tipo e o próprio catálogo dizem outra coisa. O
`Field` do schema tem **`personConfig`**, e o texto do meu próprio catálogo diz
"bloco com os subcampos de personConfig, na linha inteira". Ou seja: é um
**bloco de dados de pessoa ou empresa** (com subcampos configuráveis), e não uma
lista de gente do workspace.

**Não corrigi ainda, de propósito.** O `personConfig` no schema é um registro
solto (`Record<string, unknown>`), então ele não diz quais são os subcampos, e
eu não vou adivinhar duas vezes o mesmo campo. Preciso ver a interação na tela
do develop, e a janela do Chrome estava minimizada (largura 0) durante esta
rodada. Fica como o primeiro item da próxima.

---

## Rodada 11: o Pessoa/Empresa de verdade, e dois defeitos que ele revelou

### O campo, medido na tela

Ela disse que o meu não tinha relação com o real, e não tinha. Eu tinha feito um
**seletor de membros do workspace**. Fui ver no develop, em 23/09/2026:

| Passo | O que o campo faz |
|---|---|
| 1 | começa **só com Tipo**, em "Por favor, selecione" |
| 2a | **Pessoa Física** revela **Nome** (opcional) e **CPF** (obrigatório), máscara `999.999.999-99`, contador `0/14` |
| 2b | **Pessoa Jurídica** revela **CNPJ** (obrigatório), máscara `**.***.***​/****-##`, contador `0/18`, mais **Razão Social** e **Nome Fantasia**, os dois obrigatórios |
| 3 | o documento é **validado**, não só mascarado: dígito errado dá "CNPJ Inválido" |
| 4 | e o documento válido é **consultado**: razão social e nome fantasia vêm preenchidos da consulta. Testei com 11.222.333/0001-81 e voltou a razão social de uma caixa escolar estadual |

Os pontos 3 e 4 são os que **nenhum outro campo nosso faz**, e eram justamente
os que faltavam no protótipo.

### O que o protótipo passou a fazer

- **formulário e quadro:** o bloco começa no Tipo e revela os subcampos daquele
  tipo, com máscara, contador, marca de obrigatório, o estado "consultando", a
  mensagem de documento inválido e o aviso "preenchido pela consulta";
- **célula:** saiu o avatar com iniciais, que era herança do seletor de membros.
  Entrou o **selo PF ou PJ**, o nome de exibição e o documento mascarado;
- **cru:** nome, razão social quando difere do fantasia, e o documento;
- **saída formatada:** `nome · documento mascarado`, no lugar de `nome (e-mail)`;
- **mocks:** os cinco itens ganharam valores do formato novo, inclusive dois
  casos de canto: PJ sem nome fantasia e **PJ com tipo escolhido e documento
  ainda vazio**, que é o estado em que o bloco espera a consulta.

**A chave de cada subcampo é PROPOSTA, não medida.** O formulário do develop
envia o item como multipart, porque carrega arquivo junto, então não consegui
ler o corpo da requisição. Os rótulos da tela são Tipo, Nome, CPF, CNPJ, Razão
Social e Nome Fantasia, e as chaves que usei (`type`, `document`,
`razao_social`, `nome_fantasia`, `name`) saem da lista que a própria
configuração do campo mostra. **Confirmar com o dev antes de implementar.**

**Maquete declarada:** a consulta é o `cadastroPorDocumento` do `mocks.ts`, com
meio segundo de espera para o estado "consultando" existir na tela. E a
validação aceita o que está no mock: calcular dígito verificador é regra de
back-end, e o que está em discussão é o comportamento do campo.

### Dois defeitos que só apareceram porque fui testar

**1. Escolher opção fechava o quadro inteiro.** A lista de opção de um seletor é
teleportada para o `body`, fora do quadro. Ao escolher, a sequência é
`pointerdown` na opção, a lista se desmonta ali mesmo, e o `mousedown` e o
`click` que faltavam caem em quem ficou embaixo do cursor: a camada de fundo do
quadro. Conserto: o fechar exige que o gesto **comece e termine** no fundo, e
quem sabe onde ele começou é o `pointerdown`. Valia para todos os seletores
dentro do quadro, não só para este campo.

**2. O quadro lia o item de um retrato antigo.** O estado de edição guardava o
objeto do item de quando a célula foi clicada, e quem manda na lista troca o
objeto a cada gravação. Em campo de digitar não aparecia, porque o controle
guarda o próprio texto. Aparece em tudo que **recalcula a partir do valor**: a
consulta do documento, o original riscado da moeda corrigida, a lista de anexos,
a conversa. Agora o quadro lê o item sempre da lista, pelo id.

Os dois estavam no protótipo desde a rodada 6 e passaram por quatro rodadas sem
aparecer. Apareceram no primeiro campo que precisou reagir ao próprio valor.

---

## Rodada 12: os erros de z-index, e por que o culpado era um número meu

Ela mandou dois prints: a lista do **Relacionamento Múltiplo** abrindo por baixo
do quadro de edição, e o menu de três pontos do **anexo** também por baixo.

### A causa

Fui medir as camadas flutuantes do Nuxt UI, em 23/09/2026, e o achado é simples:
**nenhuma delas tem z-index**. A lista de um seletor, o menu de três pontos, o
balão de ajuda, o cartão da relação, o modal e a gaveta são todos
`position: fixed` com `z-index: auto`, filhos diretos do `body`, dentro de um
`div[data-reka-popper-content-wrapper]`. Quem decide quem fica na frente é a
**ordem no DOM**: quem abriu depois fica em cima.

O quadro de edição tinha `z-40` na camada de fundo. Um número explícito ganha de
qualquer `auto`, então o quadro passava na frente de **tudo** o que abrisse de
dentro dele. Não era um caso isolado de um campo: era todo seletor e todo menu
dentro do quadro, e valeria para qualquer camada nova que aparecesse depois.

### O conserto

Tirei o `z-40`. Sem número, o quadro entra na mesma regra da biblioteca:

- ele entra no `body` quando abre, portanto **depois** da aplicação (que é o
  primeiro filho do `body` e tem `isolation: isolate`), e fica acima da tabela
  inteira, incluindo as alças de redimensionar coluna e a bandeja de copiar;
- a lista ou o menu que abrir **de dentro** dele entra depois, e fica acima
  dele.

Conferido de três jeitos: criando uma camada idêntica à do Nuxt UI por cima do
quadro e testando quem ganha o ponto (ganha a camada), abrindo o menu de três
pontos do anexo dentro do quadro (o menu aparece inteiro, na frente), e
inventariando todo z-index da página.

### O inventário, para não voltar a acontecer

| Camada | z-index | Onde |
|---|---|---|
| alça de redimensionar coluna | 2 | dentro da aplicação, do `EnTable` |
| bandeja de copiar da célula | 10 | dentro da aplicação, minha |
| botão de recolher o resumo | 10 | dentro da aplicação, cópia do develop |
| botão do laboratório | 20 | dentro da aplicação, cópia do develop |
| **quadro de edição** | **nenhum** | filho do `body` |
| **camadas do Nuxt UI** | **nenhum** | filhos do `body`, criados ao abrir |
| aviso (toast) | 100 | acima de tudo, e é onde tem que ficar |

A regra que fica: **camada flutuante nossa não ganha z-index.** Quem precisa
ficar na frente entra depois no DOM, e é assim que a biblioteca resolve. Número
explícito só onde existe hierarquia de verdade, como o aviso.

## Rodada 13, 14 e 15: o que a tela do develop ensinou, e dois tipos novos

Três rodadas que são uma só investigação: ela pediu para eu **olhar de novo em
tela** o Pessoa/Empresa, conferir se a tabela usa o componente do Nuxt UI e
criar em tela a **Matriz de dados** e o **ID Personalizado** para entender o
formato. No meio, o conserto do quadro que abria atrás da tabela.

### A tabela é o componente do Nuxt UI, sim

Conferido no código do pacote: o `EnTable` do `@be-enlighten/enspace-sdk-ui`
importa `@nuxt/ui/components/Table.vue` por dentro, e junta a ele o Checkbox, o
Empty e o Pagination. A tabela do protótipo e a do produto são o mesmo
componente, e o que eu acrescento (numeração, caixa de seleção ao passar o
mouse, bandeja flutuante, quadro de edição) são camadas em volta, não um
componente concorrente.

### Pessoa/Empresa: as chaves saíram da tela

O comportamento já estava registrado na rodada 11. O que faltava eram as
**chaves**, e elas apareceram sem precisar de dev:

- o formulário do develop é FormKit, e o FormKit põe a chave do campo no `for`
  do rótulo. O rótulo "Tipo" vem com `for="person_type"`;
- a configuração do campo lista os subcampos disponíveis com o nome técnico, em
  ordem: **`cnpj`, `name`, `cpf`, `razao_social`, `nome_fantasia`**. O documento
  não é uma chave só: são `cpf` e `cnpj`, separadas. É por isso que a máscara
  troca junto com o tipo em vez de se adaptar ao tamanho;
- a expressão de visualização do aninhado mostra os 15 subcampos que o tipo
  conhece, e não só os 5 disponíveis: `name, cnpj, cpf, rg, marital_status,
  profession, razao_social, nome_fantasia, descricao_situacao_cadastral,
  data_inicio_atividade, cnae_fiscal, cnae_fiscal_descricao, contact_name,
  contact_phone, email`;
- cada subcampo tem editor próprio, com Obrigatoriedade, Bloquear Campo,
  Transformadores de Texto e Máscaras. No `cpf`, a máscara configurada é
  `999.999.999-99` e a obrigatoriedade está ligada.

### Matriz de dados, criada em tela

Criei o campo do zero no workspace de exploração, respondi num item e li nos
três formatos. A anatomia:

| Parte | O que é |
|---|---|
| Rótulo Complementar | vira o **título do bloco**, acima da grade |
| Linhas | lista ordenada, cada item com rótulo, referência técnica e obrigatoriedade |
| Colunas | lista ordenada, cada item com rótulo, obrigatoriedade e "valor único por coluna" |
| Exportar e Importar | nas duas listas |
| a resposta | **uma por linha**: marcar a segunda desmarca a primeira. As linhas são independentes |
| Limpar | aparece no pé do bloco quando há resposta |

E a leitura, que era o que mais importava: o develop mostra na célula **só um
botão de olho**, sem nenhum texto, e o olho abre um quadro chamado
**"Perguntas"** com a linha e, embaixo, a resposta com o índice da coluna entre
colchetes.

### O que decidi diferente do produto, e por quê

1. **A célula mostra o valor.** Campo com dado dentro e célula em branco é o
   defeito que este protótipo existe para consertar. A matriz na célula vira
   `Elétrica: Não conforme` mais o contador `+2`, que é exatamente o que o Grupo
   e o Repetidor já fazem: mesma família, mesmo desenho. O olho sai, porque a
   bandeja flutuante e o quadro de edição já dão os dois gestos, ver e editar.
2. **Sai o número da coluna debaixo do radio.** O develop imprime 1, 2, 3 sob
   cada bolinha. É o índice da configuração vazando para quem responde: o rótulo
   já está no cabeçalho da coluna, e o número só concorre com ele.
3. **Um "Limpar" só.** O produto põe o Limpar no pé do bloco, e ele fica no
   formulário e no cru. Dentro do quadro da tabela vale o Limpar do quadro, que
   é igual para todos os tipos: dois botões idênticos a dois centímetros um do
   outro é o frankenstein que ela mandou evitar.
4. **Salva com Confirmar.** São N linhas por responder, e fechar no meio
   gravaria matriz pela metade sem a pessoa saber. O quadro anuncia: "Precisa do
   botão Confirmar. Esc descarta."

### Considerado e recusado: a célula contar quantas faltam

Pensei em a célula dizer "2 de 3 respondidas", porque numa matriz o que
interessa de longe é a completude. Recusei: esconde **qual** foi a resposta, e
quebra a família (Grupo e Repetidor mostram o primeiro valor mais contador). A
completude continua legível pelo contador `+N` comparado com o número de linhas,
e o quadro mostra tudo em um clique.

### ID Personalizado, criado em tela

Também criado do zero. A configuração é uma lista ordenada de **Componentes**,
com Acima, Abaixo, Remover e Editar, e quatro tipos de componente:

| Componente | O que configura |
|---|---|
| Conteúdo | Conteúdo Fixo (texto) |
| Data | Formato de Data |
| Campo | Campo de Referência, Transformações de Texto, Limite de Caracteres |
| Contador | Dígitos do Contador, Início do Contador |

O achado que muda o desenho: no formulário o controle é um `input` com
**`readonly` E `disabled`**, e com o placeholder "Por favor digite". Quem
escreve o valor é o back-end, ao salvar, compondo os componentes em ordem. Criei
com Conteúdo `OS-` e Contador de 4 dígitos começando em 1, e o item novo veio
com `OS-004`.

No protótipo o campo é `somenteLeitura`: a célula não entra em edição, o valor
sai em fonte monoespaçada com o ícone de gerado pelo sistema, e no formulário o
placeholder diz a verdade, "O sistema gera este identificador ao salvar", com a
composição escrita embaixo em texto de ajuda. No mock a composição é
`Conteúdo (VIT-) + Data (YYYY) + Conteúdo (-) + Contador (4 dígitos)`, e os
valores vão de `VIT-2026-0001` a `VIT-2026-0006`. **Inclusive no item vazio**,
porque campo que o sistema escreve nunca está em branco.

### O duplo clique que abre o registro só funciona fora das células de campo

Achado testando esta rodada, e é consequência do gesto que ela pediu, não
defeito de implementação.

Numa célula de campo, o primeiro clique já abre o quadro, e o quadro nasce
**ancorado sobre a célula** (o salto do Notion, 4 px acima e à esquerda, de
propósito, para a edição acontecer onde os olhos já estavam). Quando o segundo
clique chega, quem está debaixo do ponteiro é o quadro. O navegador nem dispara
`dblclick` na tabela: o evento sai no ancestral comum dos dois alvos, que passa
a ser o `body`.

Tentei dois consertos e descartei os dois: atrasar o primeiro clique em 200 ms
para esperar o segundo põe atraso na ação **principal** da tela (editar) para
servir a secundária (abrir); e deixar o quadro atender o duplo clique rouba o
duplo clique de dentro dos campos de texto, onde ele seleciona palavra.

Então a fronteira fica assim, e é a mesma do mercado:

| Onde | Gesto que abre o registro |
|---|---|
| botão Abrir, na célula de referência | um clique |
| célula de referência | duplo clique |
| calha da linha (número e caixa de seleção) | duplo clique |
| célula de campo somente leitura | duplo clique |
| célula de campo editável | não abre: um clique já edita, e é o que ela faz |

O ClickUp e o Notion chegam no mesmo lugar por outro caminho: lá a célula não
edita com um clique, então eles podem pendurar o abrir na linha inteira. Aqui a
célula edita, e o abrir se concentra na coluna da identificação, que é
exatamente o botão que ela mandou copiar do print do ClickUp.

### Achados do develop nesta rodada

1. **Matriz de dados: célula em branco com dado dentro.** A coluna mostra só um
   botão de olho, sem texto nenhum.
2. **Número da coluna impresso debaixo de cada radio**, na configuração e no
   formulário.
3. **ID Personalizado com placeholder "Por favor digite"** num campo que é
   `readonly` e `disabled`. O campo mente que aceita digitação.
4. **Contador de 4 dígitos gerando 3.** Configurei Dígitos do Contador = 4 e
   Início do Contador = 1, reabri para confirmar que salvou 4, e o valor gerado
   foi `OS-004`. Ou o dígito não é o que o nome diz, ou falta um zero.
5. **"Formato de Data" sem opção nenhuma.** O componente Data do ID
   Personalizado tem um seletor com placeholder "Escolha uma opção" que não abre
   lista alguma e aceita texto livre.
6. **`choose_an_option` sem tradução** no seletor "Campo de Referência" do
   componente Campo.
7. **Campo virtual imprimindo `[object Object]`** na célula da tabela de itens.
8. O quadro de editar componente abre **sobre a tabela, à esquerda do painel**,
   e não centrado nem ancorado no item que se está editando.

## Rodada 16: redimensionar coluna, que era o teste que faltava

Ela pediu para dar para redimensionar coluna na tabela, "pra que seja possível
entendermos os comportamentos dos campos conforme vai liberando mais ou menos
espaço". É o teste certo, e é o que faltava: metade das decisões deste
protótipo só se julga apertando a coluna. O corte com reticências, o `+N` no
lugar do terceiro selo, o balão com o valor inteiro, a bandeja flutuante que
não empurra nada, o `Elétrica: Não conforme` da matriz: tudo isso é resposta a
"e quando não cabe".

### O que estava errado

A alça já existia. O `EnTable` recebia `resizable`, desenhava o puxador na
direita de cada cabeçalho, com o cursor `col-resize` certo, e arrastar não fazia
nada. Cinco colunas ou trinta e cinco, o mesmo nada.

O motivo é o `columnSizing` ser prop **controlada**: quem a passa assume o
estado. Eu passava um `computed` derivado do catálogo, que não tem setter.
Então o TanStack escrevia a largura nova no `v-model` do `EnTable`, o `EnTable`
emitia `update:columnSizing` para ninguém, e no desenho seguinte a prop
devolvia a largura do catálogo. O próprio código do SDK avisa disso num
comentário, e eu não tinha lido:

> Precisa ser um computed GRAVÁVEL: o resize handler do TanStack escreve direto
> no `v-model:column-sizing` da UTable a cada drag.

### O conserto

A largura passou a ter dono. O catálogo continua dizendo a largura **inicial**
de cada coluna (`campo.largura`, que é a mesma que a ficha do campo anuncia como
largura mínima recomendada), e o que a pessoa arrasta vive num mapa de
sobreposições que pertence à tela.

Mapa vazio quer dizer "está tudo no tamanho do catálogo". Foi assim de
propósito, e não com o mapa cheio de larguras iguais às originais, porque é o
que deixa o botão do andaime saber se há algo para desfazer.

### O botão de voltar ao original

No andaime, ao lado do relatório, e só depois de a primeira coluna ser
arrastada. Serve para comparar: aperta, vê o campo se comportar, volta ao
tamanho de referência e aperta de novo, sem recarregar a página e perder o
resto do estado.

### Onde isso já mostrou serviço

Apertando a coluna de Referência para 60 px, o selo trunca (`VITR8`) e o selo de
status do item (Rascunho, Inativo) fica do lado dele, disputando os mesmos 60
px. A bandeja flutuante de copiar e abrir continua encostada na direita, por
cima do fim do selo, que é exatamente o que ela deveria fazer: foi para isso que
ela saiu da linha na rodada 13.

## Rodada 17: os campos que quebravam quando a coluna apertava

Com a coluna redimensionável, ela pediu para ajustar o que quebrasse. Auditei as
35 colunas de dados apertando cada uma até o fim e medindo, para cada célula, o
quanto do conteúdo saía da caixa. Quatorze colunas vazavam. Nenhuma linha mudava
de altura, e nada invadia a coluna vizinha (a célula corta em
`overflow: hidden`), então o defeito não era visual: era **o que desaparecia
primeiro**.

| Coluna | Saía da célula | Por quê |
|---|---|---|
| Tags | 185 px | a fila de selos não encolhia nunca |
| Referência | 63 px | o selo de estado ao lado da referência não cedia espaço |
| Data (Calendário) | 58 px | a data era `shrink-0` |
| Seleção em árvore | 47 px | selo sem `truncate` |
| Lista de Seleção Múltipla | 43 px | mesma fila de selos |
| Anotações, Caixas de Seleção | 16 px | ícone e selos sem recuo para encolher |
| Lista única, Botões de seleção | 14 px | recuo do bloco maior que a célula |
| Relação simples, Número, Moeda, Binário | 4 a 6 px | arredondamento do recuo |

### O pior deles, e a regra que saiu disso

Na fila de selos, **o primeiro elemento a ser cortado era o contador `+N`**, que
é justamente o único que avisa que existe mais coisa. A pessoa apertava a
coluna, perdia a informação de que o campo tem cinco valores, e ficava com três
selos ilegíveis em vez de um selo legível mais o aviso.

A regra que fica, e que vale para toda família de lista: **o que cabe é
mostrado, o resto vira contador, e o contador nunca é o que se corta.** Primeiro
sai o terceiro selo, depois o segundo, e um selo cortado com reticências
sobrevive sempre, porque ele ainda diz de que valor se trata. É o que o Notion e
o ClickUp fazem, e é o que faz a coluna responder a abrir e fechar espaço, que
era o objetivo do redimensionamento.

Em números: a coluna de Tags em 240 px mostra `urgente  multa  concessionaria
+2`; em 96 px mostra `urgente  +4`. O teto do catálogo (`maximoNaCelula`)
continua valendo como decisão de densidade; o que entrou foi o piso da
realidade.

### Como a largura chega ao campo

Por prop, da tabela. A primeira versão media o próprio invólucro com um
`ResizeObserver` e não funcionou: o observador não recebia notificação quando a
coluna mudava, porque a `UTable` refaz a marcação das células a cada quadro do
arraste e o elemento vigiado saía de cena sem o componente ser remontado. O
estado ficava preso na largura da montagem.

E medir não era o caminho certo de todo jeito: desde a rodada 16 a tabela é a
dona da largura de cada coluna. Perguntar para quem sabe é mais simples e não
depende de o navegador notificar nada. O que ainda se mede no DOM é só a largura
NATURAL de cada selo, uma vez, na montagem, porque essa não muda quando a coluna
muda.

### As outras correções

- **A data encolhe.** Era `shrink-0`, agora corta com reticências como qualquer
  texto, e o valor inteiro continua no balão.
- **O selo da árvore encolhe**, com `min-w-0` e `truncate`.
- **O selo de estado do item não encolhe**, de propósito: "Rascu..." não é um
  estado, é um enigma. Quem cede espaço é a referência, que é hash e já vive
  cortada.

### O piso de 96 px

O piso do TanStack é 24 px, e em 24 px nenhuma célula diz nada: nem o contador
cabe. Como o estado da largura é nosso desde a rodada 16, o piso também passou a
ser: **96 px**, que sustenta um valor cortado com reticências mais o contador ao
lado. É a mesma ordem de grandeza do Notion.

Fica como pedido ao SDK: **`minSize` por coluna no `EnTableColumn`**. A largura
mínima é característica do CAMPO, e o catálogo deste protótipo já a declara em
`campo.largura`; hoje não há como informá-la ao `EnTable`, e o piso tem que ser
aplicado por fora, no estado da tela.

## Rodada 18: o editor de HTML mostrava HTML

Ela abriu o campo de texto rico e viu isto: uma barra com negrito, itálico,
lista e título, e embaixo `<p>Laudo com <strong>ressalva</strong>: ...</p>` na
cara de quem escreve. O recado foi curto e certo: **"abrindo o editor de html
não tem que aparecer html cru né... e sim formatado"**.

### Por que estava assim, e por que a justificativa não valia

Eu tinha declarado o campo como maquete, com o argumento de que o `UEditor` do
Nuxt UI "carrega o TipTap inteiro" e que o que estava em discussão era a moldura
do campo, não o editor. Os dois pedaços do argumento estavam errados:

- o TipTap **já está instalado**, como dependência do próprio Nuxt UI. Não havia
  peso novo nenhum a pagar;
- e a maquete era **pior do que não ter nada**. Uma barra de formatação é uma
  promessa: ela diz que ali se escreve com negrito. Entregar marcação crua
  debaixo dela é quebrar a promessa no lugar mais visível, e é justamente a
  regra 24 (o que promete edição tem que editar) que eu mesmo escrevi.

A escada da biblioteca também já respondia: o componente existe no Nuxt UI, e
existir no Nuxt UI é o segundo degrau. Não havia por que descer para marcação
própria.

### Como ficou

`UEditor` com `v-model` de string, que é o que faz o `contentType` resolver para
`html` sozinho: o campo lê HTML e devolve HTML, sem conversão nossa no meio. A
barra é o `UEditorToolbar`, ligada à instância que o slot do editor entrega, com
negrito, itálico, lista, lista numerada, título 2 e citação, na ordem do
develop. Os ícones são nossos, porque a biblioteca não põe ícone por tipo.

O ciclo inteiro conferido em tela: o valor abre formatado (`ressalva` em
negrito, não `<strong>`), selecionar "Laudo" e clicar no negrito grava
`<strong>Laudo</strong>`, o Confirmar fecha o quadro e a célula volta a mostrar
o texto sem marcação nenhuma. A leitura já estava certa desde o começo: célula
com as tags removidas, formulário e cru com o HTML renderizado.

### O botão de link ficou fora, e isso é achado

O handler de link do Nuxt UI chama um `prompt()` do navegador com o texto
"Enter the URL:" quando não recebe um `href`. Em inglês, fora do nosso
alternador de idioma e com a cara do sistema operacional em vez da do produto.
Não entra num protótipo que existe para julgar interface.

Para o dev: inserir link precisa de um popover nosso, com campo de URL, texto do
link e o botão de remover, como o Notion faz. É o único controle da barra que o
`UEditorToolbar` não entrega pronto em condições de uso.

## Rodada 19: o popover de link, e o alvo centralizado

Duas coisas pedidas juntas: fazer o popover de link que eu havia deixado como
achado na rodada 18, e centralizar o botão de Anotações e Chat na célula, que
estava encostado na esquerda.

### O popover de link

O `UEditorToolbar` tem o `kind: 'link'`, e o handler dele chama um `prompt()` do
navegador. Então o botão é nosso, o `_BotaoDeLink.vue`, e ele faz o que o Notion
faz, nesta ordem:

| Situação | O que o popover mostra |
|---|---|
| com texto selecionado | texto preenchido, endereço vazio |
| cursor dentro de um link | os dois preenchidos, mais Abrir e Remover |
| sem seleção | os dois vazios, e o endereço vira o rótulo se ninguém escrever um texto |

Enter aplica, Esc fecha sem mexer em nada, e o endereço é **normalizado**: quem
digita `enspace.io` recebe `https://enspace.io`, e quem digita algo com arroba e
sem barra recebe `mailto:`. Link sem esquema não navega, e é erro de digitação
que ninguém vê antes de clicar.

A barra do editor ficou em dois grupos com o link no meio (marcas, link,
blocos), porque o link pertence às marcas de texto, que é onde o develop o põe.

### Dois achados consertando este botão

1. **`isActive` do TipTap não é fonte reativa do Vue.** Eu tinha posto o "o
   cursor está dentro de um link?" num `computed`, e ele calculava uma vez e
   nunca mais: o popover abria sempre no modo "link novo". A biblioteca resolve
   chamando na renderização, e funciona porque o `UEditor` redesenha a cada
   transação e leva o slot com ele. Virou função, chamada no template.
2. **A seleção tem que ser esticada para a marca inteira ANTES de ler.** Quem
   clicava no meio de "Laudo" via o campo de texto com uma letra só ("u"), e
   aplicar trocava o link inteiro por essa letra, porque o `extendMarkRange` do
   aplicar age sobre a marca toda. Agora o popover estica a seleção ao abrir, o
   que de quebra realça o link enquanto ele está aberto.

### O alvo centralizado

Anotações e Chat não têm valor escrito na célula: têm um **alvo**, o ícone que
abre a conversa. Alvo encostado na esquerda de uma coluna de 240 px fica longe
do rótulo da coluna e perto do valor do campo vizinho, e a pessoa mira errado.

Entrou `centro` no alinhamento do catálogo, que é o eixo que já decidia
esquerda e direita, e ele leva junto o `align: 'center'` da coluna do `EnTable`
(o cabeçalho centraliza também, senão o rótulo aponta para um lugar onde não tem
nada), o `justify-center` da célula, e a linha da ficha do campo e do relatório
`.xlsx`, que agora dizem Centro.

Um detalhe que só apareceu medindo: o invólucro do valor avança 4 px para cada
lado (`-mx-1`), para o realce do hover não encostar no texto. Numa caixa de
largura fixa, avançar só para a esquerda joga o centro do invólucro 4 px à
esquerda do centro da célula. Na célula centralizada esse avanço sai, e o desvio
medido é zero.

**Mesma forma, mesmo caso:** a Alternativa Binária também é alvo e não valor (é
uma caixa que alterna no clique), e continua à esquerda. Não mexi porque não foi
pedido, mas a regra que acabou de ser escrita vale para ela.

## Rodada 20: rolar com o quadro aberto, e o que fechar significa

Duas coisas: aplicar o alinhamento ao centro na Alternativa Binária (ela é alvo
e não valor, como Anotações e Chat) e **definir o que acontece quando a pessoa
está editando uma célula e rola a tabela de lado**.

### O que o Notion faz

Medido em tela em 24/09/2026, no board dela, com o editor de seleção múltipla
aberto e a tabela rolada na horizontal: **o editor fecha**. Não acompanha, não
gruda na borda, não segura a rolagem.

### O que fica aqui

O meio termo, porque o quadro do Notion é pequeno e o nosso tem cabeçalho e
rodapé, e fechar à primeira rolagem custaria caro:

1. **enquanto a célula estiver visível, o quadro acompanha.** Rolar um pouco
   para conferir a coluna do lado não deve custar a edição em andamento;
2. **quando a célula sai da área visível da tabela, o quadro fecha**, com o
   mesmo significado de clicar fora.

O limite é 24 px de célula visível: com menos que isso, a âncora não ancora
nada.

Descartadas, e por quê:

| Alternativa | Por que não |
|---|---|
| grudar o quadro na borda | era o que acontecia antes desta rodada, por causa do limite que impede o quadro de sair da janela: um quadro flutuando apontando para célula nenhuma, e a pessoa editando às cegas |
| travar a rolagem enquanto edita | resolve tirando da pessoa a coisa que ela pediu, que é ver a coluna do lado |
| puxar a rolagem de volta | é o sistema discutindo com a mão de quem rola |

### Fechar passou a significar duas coisas, e o rodapé já prometia as duas

Definir a rolagem obrigou a definir **fechar**, e aí apareceu um defeito antigo:
o rodapé do quadro dizia "Esc descarta" e o Esc **não descartava nada**. O
protótipo grava a cada mudança (é o que faz a tabela reagir ao vivo), e o Esc só
fechava a janela com o valor já trocado. A promessa estava na tela desde a
rodada 8.

Agora o quadro guarda o valor de quando abriu, e fechar tem dois sentidos, que
quem decide é o `comoSalva` do campo:

| Campo | Salva quando | Descarta quando |
|---|---|---|
| `imediato`, `enterOuSair`, `aoFechar` | escolher, Enter, sair, clicar fora, rolar para fora | Esc |
| `confirmar` | **só** o botão Confirmar | Esc, clicar fora, rolar para fora |

A linha do `confirmar` é o que dá sentido ao botão: se clicar fora também
salvasse, o Confirmar seria enfeite. O texto do rodapé foi corrigido nos três
idiomas para dizer isso inteiro: "Só o botão Confirmar salva. Esc ou sair daqui
descarta."

Conferido em tela: escrever num Texto Curto e rolar a coluna para fora **mantém**
o que foi escrito; responder uma linha da Matriz de dados e rolar para fora
**devolve** a matriz ao que era (`+2` volta para `+1`).

### Dois achados de implementação, e os dois eram falsos comentários meus

1. **`scroll` de elemento interno não chega a ouvinte em captura na `window`.**
   O código dizia "Rolar ou redimensionar reancora o quadro" desde a rodada 8, e
   só o redimensionar funcionava. A rolagem que existe nesta tela é justamente a
   horizontal da tabela, com 35 colunas.
2. **quem rola não é o contêiner deste componente.** É um invólucro que a
   `UTable` monta por dentro, irmão da `<table>`. Pendurar o ouvinte no `raiz`
   daqui não acompanhava nada, e a área visível a comparar também é a dele.

### Nota de método

A janela do Chrome estava em segundo plano durante parte do teste, e aba oculta
não recebe quadro de animação, logo **não recebe evento de rolagem**. Isso me
fez medir "zero disparos" duas vezes e acusar o código errado. A verificação
final foi feita disparando o evento de rolagem no contêiner certo, o que exercita
o mesmo caminho. Vale repetir o gesto com a mão, com o Chrome na frente.

## Rodada 21: o "i" do valor monetário, e a referência sem selo de estado

### O "i", copiado do ENSPACE

Ela avisou que o produto tem um "i" com quadro informativo E interativo no valor
monetário, e que ele não pode faltar. Fui ler em tela no develop, na tela nova de
itens, em 24/09/2026:

| O que | Como o produto faz |
|---|---|
| gatilho | um `i` pequeno, encostado à direita do valor, dentro da célula |
| quando abre | **no passar do mouse**, não no clique |
| conteúdo | Valor inicial, Correções acumuladas e **Valor atual** em negrito |
| a parte interativa | "Mostrar Legenda", que **expande dentro do mesmo quadro** |
| quando aparece | em todo valor monetário, inclusive no `R$ 0` sem correção |

Essa última linha é a que quase me escapou: o "i" não é sinal de que houve
correção. Ele aparece sempre, porque o quadro também serve para dizer que **não
houve** correção nenhuma. No protótipo ele só falta na célula vazia.

A legenda tem dois grupos, e os sete textos foram copiados palavra por palavra:

- **Vigência do Período**: Ativo, Inativo, Não Vinculado;
- **Status da Correção**: Bem-sucedida, Erro fatal, Pendente, Falha temporária.

Eles estão no `textos.ts`, com o português como fonte (é copy do produto) e
inglês e espanhol como tradução nossa.

Como o quadro abre no hover mas recebe clique por dentro, ele é um
`UPopover mode="hover"`: o ponteiro entra no conteúdo sem que ele feche, e o
"Mostrar Legenda" é um `UCollapsible` de verdade. O gatilho é um `span` com
`role="button"`, e não um `UButton`, porque a célula inteira já é um `<button>`
e botão dentro de botão é marcação inválida, com o navegador engolindo o clique
de dentro.

**O que não pude ler: a lista de períodos.** No develop nenhum item tinha
correção aplicada (todos com correção zero), e não dá para forjar um sem mexer
em configuração. A forma de `periodos` no `mocks.ts` está marcada como proposta,
e os nomes saíram do vocabulário da própria legenda, que só existe para explicar
esses dois indicadores. No protótipo o item 4 tem dois períodos, um inativo e
bem-sucedido e um ativo e pendente, porque é com eles que a legenda deixa de ser
decoração.

Um detalhe que a tela pegou: `new Date('2026-01-01')` é meia-noite em UTC, e num
fuso a oeste isso volta para 31/12/2025. O período começava em 12/2025 na tela.
As datas dos períodos agora são lidas ao meio-dia.

### Rascunho e Inativo saíram da célula da referência

Decisão dela, e está certa: estado do REGISTRO não é assunto da coluna de
identificação. Numa coluna que já carrega o selo da referência, o botão de
copiar e o botão de abrir, o selo de estado era o quarto elemento disputando o
mesmo espaço, e foi ele que apareceu de novo no teste de coluna apertada da
rodada 17, empurrando a referência para uma letra só.

O estado continua onde pertence, no painel do item. A tabela perdeu um sinal e
ganhou uma coluna de identificação que só identifica.

## Rodada 22: o quadro parou de dar aula, e o comentário em campo saiu

Três correções dela sobre o rodapé do quadro de edição.

### A instrução saiu

O rodapé escrevia, em toda abertura de célula, o que salva aquele campo
("Escolher já salva. Não há o que confirmar."). Ela cortou: instrução escrita
toda vez é ruído para quem já sabe, e quem não sabe descobre fazendo. O texto
não se perdeu, está na **ficha do campo**, na linha "Como salva", que é o que a
pessoa abre quando quer o detalhe.

O que ficou no rodapé é só o que AGE: o botão da ficha e o botão que fecha (ou
o Confirmar, nos campos que pedem confirmação).

### O botão de configuração é do andaime, e agora diz isso

Ele abre o catálogo deste protótipo, com o contrato de back-end, as três regras
de renderização e as configurações do tipo. Não configura campo no ENSPACE, e
era razoável alguém achar que sim. Passou a ter a **cor do andaime** e o balão
diz inteiro: "Ficha do campo (Andaime do protótipo, não é produto)".

### Comentário em campo: não existe, então saiu

O quadro tinha um balão que abria uma caixa para comentar dali mesmo. Vinha do
comentário por célula do Notion, decidido na rodada 9. Ela cortou com um
argumento de realidade que encerra a discussão: **o ENSPACE não tem comentário
em campo nenhum.** Comentário aqui é do ITEM, e vive na aba de comentários do
registro, que eu mesmo vi na tela nova de itens do develop ao lado de Visão
Geral e Logs de Auditoria.

Inventar recurso num protótipo que existe para padronizar o que já existe é
trocar o problema. Saiu o botão, a caixa, o evento `comentarNoCampo`, o
tratamento no `index.vue` e os textos nos três idiomas.

### E um defeito que este corte fez aparecer

Testando o rodapé novo, o quadro passou a fechar no instante em que abria. A
causa não era o corte: é a guarda de área visível da rodada 20, que compara a
célula com o retângulo do contêiner da tabela. Com a **janela do navegador
oculta ou minimizada**, esse contêiner mede **zero** de largura (o contêiner de
flex perde a caixa e só as células, que têm largura explícita, continuam
medindo), e aí toda célula é julgada "fora da área".

Quem pagaria isso não é só o teste automatizado: é a pessoa com a janela num
segundo monitor desligado, ou o navegador restaurando uma aba. Agora **área sem
tamanho não é resposta**: quando ela vem zerada, ninguém fecha nada, e o quadro
segue ancorado onde estava.

## Rodada 23: a seleção de itens, com barra flutuante e coluna em dois modos

Ela relatou dois defeitos no mesmo gesto: marcar a caixa de um item não abria
menu nenhum, e a caixa marcada desaparecia atrás do número da linha quando o
mouse saía.

### A barra flutuante

É a Bulk Action Toolbar do ClickUp, no mesmo desenho já decidido no protótipo
`tarefas-rapidas`. Repetir o desenho é de propósito: se as duas telas do produto
tiverem seleção em massa, ela é a MESMA barra.

Três coisas explicam o formato: **flutua**, então não empurra a tabela nem tapa
a linha que se está marcando; **começa pela contagem**, que é a informação que
decide se dá para clicar em algo destrutivo; e **inverte o fundo**, e com isso
para de competir com a tabela.

As ações são as que a linha JÁ tem no menu de três pontos: **Copiar Link** e
**Lixeira** (que confirma antes, como no Jira). Ver detalhes e editar não entram
porque são de um registro por natureza. Ação em massa que não existe sozinha
seria invenção, e é a mesma regra do protótipo vizinho.

No develop a seleção existe (caixa no cabeçalho e caixa por linha) e eu nunca vi
barra nenhuma aparecer. Não consegui reconfirmar nesta rodada, porque a tabela
virtualizada do develop não desenha linha alguma com a janela em segundo plano.
Então a barra é **proposta**, não cópia.

### A coluna da esquerda tem dois modos, e um de cada vez

| Modo | O que a coluna mostra |
|---|---|
| parado | o número da linha, e a caixa só no hover (Airtable, ClickUp, Notion) |
| selecionando | a caixa em todas as linhas, marcada ou não, **sem hover**, e o número sai |

O segundo modo é o que ela pediu: com seleção em curso, quem está selecionando
precisa ver de uma vez o que já marcou, e o número não serve para nada nesse
instante. É o comportamento do ClickUp e do Gmail.

### Três tentativas até a regra ficar em pé, e o que cada uma ensinou

1. **`tr[data-selected='true']`**, que estava no código desde a rodada 8 e nunca
   valeu: o `EnTable` não escreve esse atributo, porque gerencia a seleção por
   referência de objeto em vez de usar o `rowSelection` do TanStack. Era a causa
   do defeito que ela viu;
2. **classe no contêiner com `:not()`**: `:not(.com-selecao) :deep(...)` casa com
   QUALQUER elemento do componente que tenha o atributo de escopo e não tenha a
   classe, e a raiz do `EnTable` é um deles. A regra do modo parado voltava a
   valer por dentro;
3. **duas variáveis CSS** no contêiner, herdadas até a célula. É o que ficou:
   não depende de quem casa com que seletor, e o hover continua sendo uma regra
   à parte, mais específica.

### O que eu NÃO consegui conferir, e por quê

A barra e o estado da caixa eu verifiquei pelo DOM, que não depende de desenho:
a barra aparece com "1 registro selecionado", com Copiar Link e Lixeira, e a
caixa fica `data-state="checked"`.

**A troca visual entre número e caixa ficou sem confirmação minha.** A janela do
Chrome estava minimizada, e nesse estado o navegador informa viewport 0x0 e
devolve estilo computado velho: a variável na célula lê `1`, a única regra que
casa com o elemento é `opacity: var(--caixa-da-linha, 0)`, e o computado insiste
em `0`. Pela construção está certo, mas quem tem que ver é você, com a janela na
frente. É a terceira vez hoje que a janela oculta me faz medir errado, e já
registrei isso na rodada 22.

## Rodada 24: o botão de configuração saiu do quadro de edição

Ela cortou o botão que abria a ficha do campo de dentro do quadro: "vai parecer
que ele tem que fazer aquele botão".

O argumento vale mais que a marcação que eu tinha posto. Na rodada 22 o botão
ganhou a cor do andaime e um balão dizendo "Ficha do campo (Andaime do
protótipo, não é produto)". Não basta: **botão desenhado dentro da peça vira
requisito**. O dev abre o protótipo, vê um botão no rodapé do editor de célula e
entende que precisa construir aquilo. A leitura acontece antes de ele passar o
mouse para ler o balão.

A regra que fica: **o andaime não desenha controle dentro da peça.** Ele vive na
barra do topo, que é declaradamente outra coisa, ou em gestos que não deixam
marca na interface.

### Como a ficha continua acessível

Por 3 gestos, nenhum deles com botão desenhado na peça:

| Onde | Gesto |
|---|---|
| tabela | clicar no nome da coluna |
| formulário | clicar no rótulo do campo |
| visão rápida | clicar no rótulo do campo |

A barra do andaime diz os dois primeiros, por faceta. Conferido em tela: o
quadro de edição ficou com Limpar o campo e Fechar, e o nome da coluna abre a
ficha com Família, Alinhamento, Largura mínima e Como salva.

## Rodada 25: o relatório vira a tabela, e o texto do dev para de parecer copy

### A exportação estava errada

Ela corrigiu: "na hora de clicar em baixar relatório, deve extrair exatamente o
dado da coluna, igual acontece no ENSPACE mesmo. A tabela deve ser extraída".

A primeira aba do arquivo era o catálogo de tipos, e a segunda uma montagem
minha com uma coluna extra de código ISO ao lado da moeda. Nenhuma das duas era
a tabela.

Agora a **primeira aba é a tabela**: as mesmas 35 colunas, na mesma ordem, com
os mesmos cabeçalhos da tela, e uma linha por item listado. Conferido pelo
arquivo gerado: o cabeçalho da planilha é idêntico, item por item, ao cabeçalho
do `<thead>` da tela.

O que muda da tela para a planilha é só o **tipo da célula**, e é esse o
ensinamento do arquivo para o dev:

| Tipo | Na planilha |
|---|---|
| Número | número, com `SOMA` e `MÉDIA` funcionando |
| Valor Monetário | número, com a máscara **da moeda daquela célula** |
| Data | serial de data, para ordenar e filtrar por mês e ano |
| Anexo | hyperlink clicável |
| Lista, tags, caixas | texto, separado por vírgula |
| Chat | fora da planilha |

A segunda aba continua sendo o catálogo de tipos, que é o documento do dev.

### A coluna extra de moeda saiu

O documento do time de produtos propõe o número numa coluna e o código ISO em
outra, por entender que a planilha tem uma máscara só. Ela não tem: o `.xlsx`
aceita **um formato por célula**. Então a planilha passou a montar um formato
por moeda que aparece (R$, US$, €, e o próprio código para as demais), e cada
célula aponta para o da sua moeda.

Com isso a coluna exportada é a mesma da tela, sem coluna inventada, e
`US$ 7.250,90` continua em dólar numa planilha em português. Conferido no
arquivo: 3 formatos gerados e as células de moeda com 3 estilos diferentes.

### Texto de ajuda do campo: saiu

Ela apontou a descrição do tipo ("Uma linha de texto. É o campo de uso geral da
categoria.") no alto da ficha e embaixo do campo no formulário. Era texto de
ajuda, que no ENSPACE **quem configura é quem monta o campo**. Escrever um aqui
inventa copy que não é nossa e sugere ao dev que ele precisa de uma frase
embaixo de cada campo.

Saíram, pela mesma razão: a descrição como placeholder do texto curto e do
editor de HTML, e o `nome@empresa.com.br` do e-mail. Ficaram as máscaras
(`999.999.999-99`, `99.999.999/9999-99`) e o placeholder de duração, que são
cópia do develop, não invenção.

### O que é informação para o dev agora tem cara de anotação

"Enter salva. Sair do campo salva. Esc desfaz." é descrição de comportamento
para implementar, não frase para o usuário ler. Virou o `_NotaParaODev.vue`:
borda tracejada, cor de andaime e o rótulo **PARA O DEV** na frente. Quem olha
sabe, antes de ler o conteúdo, que aquilo não entra no produto.

Recebeu o mesmo tratamento o ID personalizado, que anunciava "O sistema gera
este identificador ao salvar" no placeholder e a composição numa legenda.

É a regra da rodada 24 aplicada ao texto: o andaime não se disfarça de produto.
Lá foi um botão; aqui, uma frase.

### Não baixei a exportação do produto

Para copiar o formato do ENSPACE eu precisaria baixar o `.xlsx` que o develop
gera, e baixar arquivo pede o seu ok. Trabalhei com o que você descreveu (a
tabela, igual à tela) e com o que a tela do develop mostra. Se quiser a cópia
fiel do arquivo do produto, é só liberar o download.

## Rodada 26: o épico e os requisitos, só do formato do campo

Protótipo aprovado, então saiu o documento de requisitos (regra 40 da spec). A pasta é
`requisitos/`, com o `epico.md` e 1 arquivo por parte.

### O recorte, que foi o trabalho desta rodada

Ela cortou o escopo na própria mensagem: **requisito só do que é formato do campo**, em
tabela, formulário, cru e relatório, e **o dev faz isso no SDK**. "Outros botões criados e tal
não coloque."

Então ficou fora do documento tudo o que o protótipo ganhou nas rodadas 6 a 24 e que é gesto
de tela, não desenho de campo: o quadro de edição que salta da célula, a criação pela grade, a
seleção em massa com a barra flutuante, a bandeja de copiar, o botão Abrir, o cartão do
registro relacionado, a ficha do campo e o botão que devolve as colunas à largura original. O
`epico.md` lista isso em "Fora do escopo", para o dev não procurar requisito que não existe.

A largura mínima da coluna, essa sim, ficou dentro: ela é característica do campo, está no
catálogo de cada tipo e é o que faz o corte com reticências e o contador terem piso. O que
saiu foi o controle do andaime que desfaz o arraste.

### 1 épico, e não 2

Ela levantou a dúvida: "talvez sejam 2 épicos separados... mas veja se é a mesma coisa só que
numa tarefa diferente". É a mesma coisa numa tarefa diferente, e por um motivo que o protótipo
provou: **o relatório é a quarta aplicação da mesma regra de texto**. Se a planilha virar épico
próprio, a máscara da tela e a da planilha passam a ser 2 decisões, e divergir é só questão de
tempo. É exatamente o defeito que este protótipo existe para evitar.

O que é verdade, e está escrito na parte 4, é que a exportação é **back-end**, enquanto as
partes 1 a 3 são componentes do `@be-enlighten/enspace-sdk-ui`. Isso separa quem faz, não o
que se decide, e o card já separa por tarefa. A spec manda o mesmo: sem a confirmação dela,
fica 1 épico (regra 40).

### As 4 partes, e por que nesta ordem

| Parte | O que entrega | Onde o dev mexe |
|---|---|---|
| 1. A célula na tabela | o componente que LÊ, no formato célula, mais a função que vira texto | SDK |
| 2. O campo no formulário | o componente que ESCREVE, 1 controle por tipo | SDK |
| 3. O campo cru na coluna do item | o mesmo componente da parte 1, no formato cru | SDK |
| 4. A saída no relatório .xlsx | a exportação com o tipo de célula certo por tipo de campo | back-end |

O corte é por **formato**, que é o vocabulário da própria demanda ("são os formatos cell, form
e naked"). Cortar por família de campo daria 9 partes, cada uma mexendo nos 3 formatos: o dev
construiria o mesmo componente 9 vezes.

A parte 1 é a base porque é nela que nascem as 2 peças que as outras 3 usam.

### A lista de 34 tipos não entrou como requisito

A regra 9 da skill `requisitos` proíbe enumerar a lista que o dev completa: a regra se escreve
com "cada" e os exemplos ilustram. E os parâmetros por tipo (família, alinhamento, largura
mínima, teto da lista, entrada, saída e saída formatada) são 34 linhas de tabela.

Resolvido com a RN905, que manda o dev no lugar onde essa tabela existe de verdade: **a aba
"Padrão dos campos" da planilha que o protótipo gera no botão "Baixar relatório (.xlsx)"**, na
barra do topo. Ela pediu isso de forma explícita, e a RN905 é citada pelas 4 partes, então a
instrução chega em toda tarefa do card.

### Os achados do develop que viraram requisito

Os que são de formato, e só eles:

- **Texto Longo nasce com 1 linha** e não cresce (achado 6.3.4 do briefing). Virou o RF110:
  3 linhas, crescendo até 6;
- **ID Personalizado com "Por favor digite"** num campo `readonly` e `disabled`. Virou o RF107;
- **Matriz de dados com célula em branco** e dado dentro. Virou o RF027;
- **número da coluna impresso sob cada opção** da matriz. Virou o RF135;
- **relação com `display` vazio** deixando a célula em branco. Virou a RN904 e os RF024 e RF138;
- **link do editor abrindo o `prompt()` do navegador**, em inglês. Virou o RF113.

O resto dos achados (contador de 4 dígitos gerando 3, "Formato de Data" sem opção,
`choose_an_option` sem tradução, Campo virtual imprimindo `[object Object]`) é bug de produto,
não requisito de formato: continuam registrados nas rodadas 13 a 15 deste arquivo.

### O que ficou em aberto para o back

5 perguntas no `epico.md`, e a que mais pesa é a última: hoje a API devolve o valor cru e cada
tela aplica o `cFormat` por conta. Enquanto for assim, a regra de texto precisa existir 2
vezes, uma no SDK e uma na exportação, e é por isso que a parte 4 tem o RNF301 pedindo 1 fonte
só. Devolver a saída formatada junto do valor cru resolveria as duas pontas.

### O corte mais fino, no mesmo dia

Ela leu as 4 partes e pediu mais corte: "as partes 1 e 2 ainda estão grandes. e a do relatório
tá grande também. faz sentido dividir mais? ou vai ficar nonsense?"

Faz sentido em 3 lugares, e não faz em nenhum outro. Ficaram 12 partes, e o critério foi o do
item 1 do corte das partes da skill: cada parte é 1 funcionalidade que o dev constrói, o QA
confere e a pessoa usa sem a parte seguinte.

| Antes | Depois | Por que o corte existe |
|---|---|---|
| 1. A célula na tabela (28 linhas) | 1. A base · 2. O desenho de cada família · 3. A lista de valores e o contador · 4. O Valor Monetário | A base entrega texto cortado na medida em toda coluna. A forma de cada família se pendura nela depois. O corte da fila de selos é outro problema (medir largura natural), e o quadro de correção monetária depende do back |
| 2. O campo no formulário (31 linhas) | 5. A moldura · 6. Texto, número, data e escolha · 7. O Editor de texto HTML · 8. O Pessoa/Empresa · 9. Compostos e anexo | A moldura é a grade e as regras de todo campo. O editor e o Pessoa/Empresa são os 2 campos que se entregam sozinhos e carregam o risco (TipTap num, consulta de cadastro no outro) |
| 4. A saída no relatório (19 linhas) | 11. A tabela extraída · 12. O tipo de célula por tipo de campo | São 2 entregas de verdade: primeiro o arquivo espelha a tela (colunas, ordem, texto), depois cada célula troca de tipo (número, data, moeda, hyperlink). A primeira já serve para exportar; a segunda é o que faz `SOMA` funcionar |

**Onde eu não cortei, e por quê:**

- **por família de campo** (9 partes na célula, 9 no formulário): cada uma mexeria nos 3
  formatos, e o dev construiria o mesmo componente 9 vezes. É o corte que parece organizado e
  desorganiza a obra;
- **a parte 6, com 12 linhas**, e **a parte 12, com 11**: são 1 funcionalidade repetida por
  tipo (o controle de cada campo simples, o tipo de célula de cada campo). O item 4 do corte
  diz que o tamanho nunca corta sozinho uma funcionalidade;
- **a parte 10, o formato cru**: 10 linhas, e o corte possível seria "a coluna" e "o texto
  longo com Ver mais", que ninguém entrega em separado.

Os IDs ficaram como estavam: a skill manda não renumerar quando a parte se divide depois de
escrita, e a faixa por parte não aparece no documento. Por isso o RF110 está na parte 6 e o
RF201 na parte 10.

3 requisitos novos entraram no corte, todos de formato e todos do protótipo: os atalhos do
calendário (RF118), o controle de hora quando o campo tem Exibir Hora (RF119) e a própria
separação do símbolo da moeda (RF030) do quadro do "i" (RF031).

### 1 tarefa por campo: não, e o motivo está no próprio protótipo

Ela perguntou se não deveria ser 1 tarefa por campo. Não deveria, e o argumento é a decisão de
fundo da rodada 1: **existe 1 desenho por FAMÍLIA, não por tipo.** Os 34 tipos caem em 9
famílias, e o código é 1 componente que lê, 1 que escreve e 1 função que vira texto.

Cortar por tipo brigaria com isso de 3 maneiras:

1. **ninguém seria dono da base.** Grade do formulário, alinhamento, corte com reticências,
   contador e largura mínima valem para todo campo. Num corte por tipo, ou isso se repete 34
   vezes ou entra escondido na primeira tarefa;
2. **o dev construiria tipo a tipo**, que é exatamente a doença que este protótipo existe para
   curar (a fricção U5 da pesquisa de UX: 3 sistemas de tabela no mesmo produto). Padronizar é
   escrever a regra 1 vez e aplicá-la a todos;
3. **a tarefa se repetiria.** Os 10 tipos da família texto teriam a mesma frase de requisito,
   palavra por palavra, e cada uma com print próprio. A regra 9 da skill `requisitos` já
   proíbe isso: a regra se escreve com "cada", e a lista dos 34 fica na planilha.

**E o corte por tipo já aconteceu onde ele se paga:** os 3 tipos que não caem numa família
viraram tarefa própria, porque cada um tem obra e risco próprios.

| Tarefa | Por que ela é 1 tipo só |
|---|---|
| 4. O Valor Monetário na célula | depende da correção monetária do back e tem quadro próprio com legenda |
| 7. O Editor de texto HTML no formulário | é o TipTap, com barra e popover de link |
| 8. O Pessoa/Empresa no formulário | valida documento e consulta cadastro fora do ENSPACE |

O resto se confere tipo a tipo na aceitação, contra a aba "Padrão dos campos" da planilha, que
tem 1 linha por tipo. É conferência, não 34 obras.

Na mesma mensagem ela reprovou o nome da parte 3 ("'a lista que nao cabe' é um nome horroroso").
Virou **"A lista de valores e o contador na célula"**: diz o assunto e o mecanismo, em vez de
descrever o problema.

### O card no ENSPACE, com 12 tarefas

Ela confirmou a divisão, e o card foi criado em 09/11/2026 no `desenvolvimento-enlighten2`,
categoria `user_story` (regra 41 da spec):

**Padronização dos campos do ENSPACE: tabela, formulário, item e relatório**
https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE146A34627C084CF4835FEB723FBC4

- a descrição é o `epico.md` inteiro, com as partes, as 6 RN comuns, o padrão de qualidade, o
  glossário e as 5 perguntas para o back;
- 12 tarefas, 1 por parte, na ordem das partes. Cada requisito é uma caixa de marcar com a
  prioridade e a relevância no fim, e cada grupo de requisitos leva o print abaixo das caixas;
- a RN comum que a parte cita entra na tabela de RN da própria tarefa, então a tarefa se basta.

**Os prints:** 51 arquivos em `evidencias/requisitos/`, cobrindo 63 requisitos. Saíram do
`ferramentas/prints-de-requisito.mjs` contra o protótipo publicado, com o `prints.json` desta
pasta. Os outros 27 requisitos levam "Sem print: <motivo>", e o motivo mais comum é o dos 17
requisitos do relatório: **a saída é o arquivo .xlsx, e o caminho está escrito na tarefa**
(clicar em "Baixar relatório (.xlsx)" na barra do topo do protótipo).

### Um achado meu, consertado nesta rodada

O formulário do protótipo usava **chave** na Alternativa Binária, e o develop usa **caixa de
marcar** (medido em 22/09/2026, BRIEFING 6.3.2). Eu tinha seguido a recomendação do
`Melhoria dos campos.docx` sem declarar a troca, e isso contraria a regra do protótipo: o
padrão parte do que existe, e trocar por chave é proposta que ela ainda não decidiu. Agora o
formulário usa a caixa, igual à célula, e a troca por chave continua disponível como decisão de
produto.

## Rodada 27: o andaime no rodapé, e o atalho que resolve as 34 colunas

Ela perguntou se a interação com o protótipo está no melhor formato, olhando as
regras novas e os protótipos mais recentes. Não estava: `padrao-dos-campos` era 1
dos 2 protótipos, de 43, que ainda tinham a barra do andaime no topo e dentro do
fluxo. Os outros 41 usam a barra fixa no rodapé, que virou o padrão da casa
depois que esta tela foi feita.

### O que mudou

| # | Mudança | Por quê |
|---|---|---|
| 1 | A barra foi para o **rodapé fixo**, com desfoque e `data-andaime`, e a raiz ganhou `pb-20` | No topo ela ficava onde o produto põe a barra de ferramentas, e numa tela de 35 colunas roubava altura da tabela |
| 2 | O **Por trás entrou na barra** | Os 3 botões do `PainelDeContexto` ficavam soltos no fim da página e tapavam o item Logs do menu lateral (visível no print da rodada 26) |
| 3 | **"Abrir um campo..."**: o seletor com os 34 tipos acende o campo e traz a coluna dele para o meio da tela | Era a maior fricção: achar a coluna de Matriz de dados custava arrastar a barra horizontal por 35 colunas |
| 4 | **"Reiniciar"** | O protótipo grava em memória, e só o F5 desfazia. O F5 zera junto o idioma e o tema, que é o que se está comparando |
| 5 | **"Faceta" virou "Formato"** | "Faceta" é palavra nossa. "Formato" é a palavra do card e das 12 tarefas |
| 6 | A barra ganhou uma **segunda linha**: a dica da faceta aberta e o que não é proposta deste card | Quem clica numa célula vê o quadro de edição abrir, e nada na tela dizia que aquele gesto ficou em "Fora do escopo" |
| 7 | Formato e Estado viraram `UFieldGroup`, com separadores entre os grupos | É o desenho das 4 últimas rodadas (timesheet, feature flags, nó de documentos, nós de dados) |
| 8 | A raiz reserva a altura da barra, medida por `ResizeObserver` | A barra flutua e muda de altura com a largura e com o idioma: em espanhol o texto quebra mais. Com altura fixa, a paginação ficava embaixo dela |

### Como o atalho acha a coluna

Pelo texto do rótulo, com `scrollIntoView({ inline: 'center' })`. A tabela é o
`EnTable` do SDK: ele monta as células por conta e não aceita marcar a coluna com
atributo, então não há alvo melhor para procurar. O mesmo seletor serve nos 3
formatos, porque no formulário e no cru o rótulo do campo tem o mesmo texto do
cabeçalho da coluna.

O realce reaproveita o `campo-selecionado` que a ficha já usava, em vez de abrir a
ficha por cima da coluna que se acabou de procurar.

### O que não mudou

A proposta dos campos, os requisitos, os IDs e o texto das 12 tarefas do card. Os
prints foram refeitos porque a altura da tela mudou, e viraram 50: com a tela
mais alta, o quadro do "i" aberto passou a caber inteiro num print só, então
RF031 e RF032 saíram juntos em `RF031-RF032.jpg`. Essa foi a única tarefa a
mudar no card (a 4, o Valor Monetário na célula), e ela foi reescrita pela REST.
As outras 11 continuam como estavam.

## Rodada 28: 3 cards, cortados pelo esforço, e o que o código do SDK mostrou

Ela pediu os cards no modelo novo, com o trabalho do dev na SDK, e mandou ler o código antes:
"veja se existe backend lá. Se a demanda for 100% de front, nem precisa descrever os pontos de
backend."

### O que o SDK tem, e o que não tem

Lido no `en-sdk`, na develop, em 05/12/2026:

- **não há back-end nenhum no repositório.** São 7 pacotes de TypeScript: o cliente HTTP, os
  schemas (copiados do back), os componentes Vue e os presets. A exportação `.xlsx` não existe
  ali: quem monta o arquivo é o servidor;
- **não há componente de campo.** Os componentes base são a aplicação, o layout, a tabela, o
  kanban, os gráficos e o painel. Nenhum deles sabe desenhar um valor por tipo;
- **a tabela do SDK escreve qualquer valor como texto simples.** Objeto vira `[object Object]`
  e campo vazio vira um travessão. É o mesmo defeito que eu tinha achado em tela na rodada 15,
  no Campo virtual, e agora tem explicação: não é bug daquele campo, é a tabela não ter regra
  por tipo;
- **o enum de tipos do schema tem 37 tipos**, e ele responde 3 perguntas que estavam em aberto
  desde a rodada 1: Matriz de dados, Duração e Campo virtual existem como tipo; Caixas de
  Seleção tem 2 chaves que apontam para o mesmo campo; e 6 tipos legados continuam em dado
  gravado sem poderem ser criados. As 3 viraram regra de negócio no card, e saíram do "Em
  aberto".

### Por que 3 cards, e não 1

A regra nova separa por esforço: o que o dev entrega com o que o produto já tem fica num épico,
e o que é novo (back-end, componente, decisão em aberto) fica em outro.

| Card | O que é | Por que está separado |
|---|---|---|
| Padronização dos campos do ENSPACE: célula, formulário e cru (SDK) | 9 tarefas, o campo nos 3 formatos da tela | Não pede nada do back: o tipo, o `cFormat`, as opções e o valor já vêm na API. É desenho, no SDK |
| Padronização dos campos do ENSPACE: a correção monetária na célula | 1 card, sem tarefa | Depende de o back dizer quais são os períodos de correção, que não deu para ler em develop |
| Padronização dos campos do ENSPACE: a saída no relatório .xlsx | 2 tarefas | É back-end: a exportação é montada no servidor, e a regra de texto por tipo precisa existir lá |

O RF030, o símbolo da moeda na célula, saiu do card da correção e foi para o card do SDK: ele
se desenha com o valor que já existe. Ficou no card da correção só o que depende do back.

Os 3 cards foram criados como **Urgente**, no `desenvolvimento-enlighten2`.

### O que isso fez com os documentos

A pasta `requisitos/` passou a ter 1 subpasta por épico e 1 documento solto para o card pequeno.
Os IDs ficaram como estavam, porque a skill manda não renumerar; o que mudou foi o número das
partes dentro de cada épico. Nenhum requisito foi reescrito, e nenhum print foi refeito.
