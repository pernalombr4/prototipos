# Assinatura do ENSPACE: pesquisa de referências

Pesquisa feita em 10/12/2026. O relatório completo, com a lei do Brasil e dos EUA e todas as fontes, fica no
repositório de pesquisa de mercado (`runs/2026-12-10-assinatura-eletronica-propria`). Aqui fica o que muda a tela.

**Como cada produto foi visto:**

| Produto | Como | Por quê |
|---|---|---|
| Jotform (formulário e Jotform Sign) | no uso, como visitante, sem conta | os 2 abrem sem login |
| Pipefy | só documentação | sem sessão no Chrome; conta temporária não autorizada nesta rodada |
| Notion, Twenty, ClickUp, monday | só documentação | não têm assinatura com envelope; não havia fluxo a percorrer |
| Clicksign, ZapSign, Pipedrive, Formstack, Zoho, Tally, Typeform, DocuSeal | só documentação | ajuda oficial e documentação de API |

A spec pede ao menos 2 produtos no uso. Só o Jotform foi no uso: o 2º seria o Pipefy ou a ZapSign, que pedem conta.

## Os 5 obrigatórios

### Notion

Não tem assinatura própria. O caminho documentado é integração de terceiro. Nada a aproveitar na tela.

### Twenty CRM

Não tem assinatura própria nem no código aberto. Nada a aproveitar.

### ClickUp: campo de assinatura no registro

1. O admin cria um campo do tipo Signature na lista; cada campo guarda 1 assinatura.
2. Quem pode editar a tarefa desenha a assinatura; o campo também entra no formulário da lista.
3. Depois de assinado, quem tem permissão atualiza o valor ou usa a ação Clear.
4. Guarda só a imagem, sem nome nem data de quem assinou.

Fonte: [ClickUp Help, Use Signature Custom Fields](https://help.clickup.com/hc/en-us/articles/24760553658519-Use-Signature-Custom-Fields).

- **Serve:** a prova de que o campo no registro é o que os clientes já conhecem, e o pedido aberto na ClickUp por
  papéis, ordem, código por e-mail e PDF à prova de alteração mostra o que falta nesse desenho.
- **Não serve:** é o mesmo problema do campo do ENSPACE hoje: imagem que se apaga, num registro que continua editável.

### monday: pergunta de assinatura no formulário

1. No WorkForms, o criador acrescenta a pergunta do tipo assinatura.
2. O respondente assina; a imagem vai para uma coluna de arquivo do item criado.
3. Só funciona em formulário que cria item novo.

Fonte: [monday Community](https://community.monday.com/t/monday-com-form-capturing-signature-and-putting-in-pdf/36710).

- **Serve:** a assinatura nasce no formulário, no momento em que a pessoa envia.
- **Não serve:** guarda só a imagem, sem documento nem prova.

### Pipefy: PipeSign, assinatura própria como app do processo

1. O admin liga o app em Ferramentas › Apps; ele vira uma visão própria no pipe.
2. O documento nasce na visão, dentro do card ou por automação, e pode vir do gerador de documentos.
3. Quem envia escolhe destinatários, canal (e-mail, SMS ou WhatsApp), idioma e ordem; posiciona os campos ou deixa uma
   página de assinaturas no fim.
4. Quem assina entra pelo link, desenha a assinatura e informa data de nascimento e, no Brasil, CPF.
5. O PDF assinado ganha uma página com as assinaturas, IP, QR code de validação e hash; volta anexado ao card.

Fontes: [Pipefy Help, PipeSign](https://help.pipefy.com/en/articles/9546521-pipesign) e
[Pipefy Help, Validity](https://help.pipefy.com/en/articles/11391695-validity-of-electronic-signatures).

- **Serve:** é o modelo do provedor próprio dentro do processo, num concorrente direto. O PDF volta ao registro, e a
  imagem da assinatura é tratada como estética, separada da prova.
- **Não serve:** a volta ao fluxo é por webhook, e a validade brasileira é afirmada sem citar a lei.

## Os mais próximos do caso

### Jotform: o campo do formulário vira documento (no uso)

Explorado como visitante em 10/12/2026.

1. O construtor de formulário abre sem conta e oferece o caminho "Collect signatures".
2. O campo Signature tem obrigatório, largura, altura e os métodos Desenhar e Digitar.
3. Quem preenche assina no quadro, dentro do formulário, e clica em Continuar.
4. O Continuar **gera um documento**: um PDF com as respostas e a assinatura, a frase de aceite e o link do
   consentimento para assinar por meio eletrônico, e o botão "Sign Document".
5. "Sign Document" conclui e mostra a página de agradecimento.

![Documento gerado pelo formulário, com o aceite](evidencias/ref-jotform-documento-e-consentimento.jpg)

O Jotform Sign, à parte, abre o documento com 3 abas (montar, configurar, enviar), campos posicionados sobre o texto,
elementos de assinatura e rubrica, avisos por evento e envio por e-mail, link, incorporação ou em lote.

![Construtor do Jotform Sign](evidencias/ref-jotform-sign-construtor.jpg)

- **Serve:** a assinatura no formulário não grava só uma imagem: vira um documento, mostra o aceite e pede um gesto
  final. São 2 portas (o campo e o documento avulso) para 1 motor de assinatura. É o desenho que a redatora apontou.
- **Não serve:** no caminho do formulário ninguém confirma a identidade de quem assina, e o consentimento é só o dos
  EUA, em inglês.

### Clicksign: papel separado da autenticação

1. Envelope em rascunho, documentos, signatários, requisitos por signatário, ativar.
2. Cada signatário precisa de ao menos 1 autenticação para o envelope ser ativado: token por e-mail, SMS ou WhatsApp,
   selfie, documento, biometria, Pix, ICP-Brasil.
3. Papel ("assinar como") é escolha separada da autenticação.
4. Recusa pausa o envelope por padrão.
5. O log vai anexado ao PDF final, carimbado com o certificado da plataforma, e há um validador público.

Fonte: [Clicksign Developers](https://developers.clicksign.com/docs/tipos-de-requisitos-de-autenticacao.md).

- **Serve:** a regra de ao menos 1 autenticação por signatário; papel e autenticação em colunas separadas; validador
  público.
- **Não serve:** 20 tipos combináveis é demais para a assinatura própria; quem precisa disso já tem a Clicksign no módulo.

### ZapSign: modelo com texto-âncora

1. O lugar da assinatura vem de um marcador no texto do modelo, sem arrastar.
2. Autenticação por tela, token por e-mail ou SMS, selfie e documento; nome, e-mail e telefone podem vir travados.
3. Hash em cada página e relatório anexado ao documento final.

Fonte: [ZapSign API](https://docs.zapsign.com.br/zapsign-api/english/signatarios/adicionar-signatario.md).

- **Serve:** o marcador no modelo casa com o Gerar Arquivo do ENSPACE; travar os dados do signatário que vêm do item.
- **Não serve:** cobrança em dólar por WhatsApp e biometria.

### Pipedrive: pedir assinatura cria uma versão

1. O pedido nasce no documento do negócio e cria uma nova versão; só 1 versão fica em assinatura por vez.
2. No último passo, quem assina digita o código do e-mail e marca "li o documento".

Fonte: [Pipedrive Support](https://support.pipedrive.com/en/article/sales-documents-esignatures-beta.md).

- **Serve:** a versão congelada resolve o registro editável; o código e o aceite no mesmo passo final.
- **Não serve:** só código por e-mail, fraco para o Brasil.

## O padrão que todos seguem

- **A prova vive num arquivo congelado, não no registro.** Quem assina, assina um PDF; o registro recebe o PDF e o
  status. Nenhum produto sério assina dados que continuam editáveis.
- **A imagem da assinatura é estética.** A prova é o conjunto: e-mail ou telefone verificado, IP, hora, trilha, hash do
  documento e PDF selado pela plataforma.
- **Quem assina não cria conta.** Entra por link, passa pela verificação, lê o documento, adota a assinatura (desenhar
  ou digitar), confirma a intenção num passo final, pode recusar, e recebe a cópia.
- **Quem envia monta 3 blocos:** documento, signatários com ordem, configuração (prazo, lembretes, idioma).
- **O formulário com assinatura** serve para aceite e ciência; quem leva a sério liga o formulário a um documento.

## O que nenhum deles faz

- **Mostrar o nível jurídico na hora de configurar.** Ninguém diz a quem envia que a combinação escolhida chega a
  "simples" ou "avançada" (Lei 14.063), nem avisa quando o tipo de documento pede ICP-Brasil.
- **Citar a lei brasileira.** Nenhum produto de plataforma cita a MP 2.200-2 nem a Lei 14.063.
- **Gatilho nativo no fluxo.** O retorno é por webhook ou integração; o ENSPACE já tem o nó do Spaceflow e a tarefa
  Integração esperando o desfecho do envelope.
- **Avisar a diferença entre o item e o documento assinado.** Ninguém mostra no registro que os dados mudaram depois
  da assinatura.
- **Consentimento com a LGPD.** O texto de aceite cobre só o ESIGN dos EUA.
