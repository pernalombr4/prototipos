# Assinatura do ENSPACE: briefing

## 1. A demanda como veio

> temos no enspace o módulo de assinaturas. voce pode usar /investigar-codigo e ir em tela em develop pra explora-lo.
>
> O módulo de assinaturas foi pensado para comportar tanto as integrações com assinaturas digitais, quanto uma
> assinatura própria do enspace.
>
> Temos um problema com essa assinatura do namespace. Ela é um campo que é colocado dentro de um item. Isso deixa a
> usabilidade um pouco estranha e parece não se adequar 100% aos termos jurídicos necessários. Estamos desconfortáveis
> com ela e por isso ela nunca foi finalizada. Precisamos pensar em como a gente pode reformular toda essa
> funcionalidade e pode ser mantendo ela como um campo ou criando uma nova forma de aplicar essa assinatura que seja,
> enfim, só vinculada a fluxo, só vinculada a documento. Você precisa pensar.
>
> Um trabalho muito longo e muito cuidadoso. Você vai precisar olhar diversos concorrentes dentro do ramo de SaaS B2B
> que apresentam funcionalidade de um assinador próprio, uma assinatura digital própria. E você precisa considerar que
> a assinatura do enspace precisa ter validade legal, tanto no Brasil quanto nos Estados Unidos. E parece que no Brasil
> os termos são muito mais apertados.
>
> Basicamente, a sua pesquisa precisa fazer com que você tenha um resultado tão bem informativo que você consiga trazer
> uma sugestão que
>
> 1. tenha boa UX e boa UI.
> 2. Se adeque perfeitamente aos termos legais do Brasil e dos Estados Unidos.
> 3. Tenha lógica com o que fazemos hoje no Enspace, no módulo de assinaturas, em estrutura de back-end e topografia da
>    nossa arquitetura.
>
> use /prototipo e /anthropic-skills:deep-research pra isso.
>
> um exemplo de produto que possui assinatura digital propria é o quickbooks. e dá até pra usar num app separado deles
> pra voce ver sem precisar criar uma conta. No QuickBooks, a lógica é de ser um widget dentro dos formulários.
> Poderíamos também fazer algo parecido. Nesse caso, a nossa assinatura digital deixaria de ser um campo só para a nossa
> assinatura própria e passaria a ser algo que dá para você configurar para cada uma das assinaturas, talvez colocar
> mesmo na lógica de widget. Mas tem várias outras lógicas que podemos pensar, mais atreladas aos fluxos de assinatura
> que temos hoje, coisas do tipo.
>
> entao nao se restrinja a este exemplo. se encontrar outros bons produtos com fluxos de assinatura propria, pesquise
> tambem e pode criar conta com email temporario pra explorar o fluxo de usabilidade.

Correções dela durante o trabalho:

> eu te falei errado. nao é quickbooks, vou tentar lembrar o produto

> o produto que eu queria dizer é o jotform!!! que tem signature field aberto pra teste.

Decisão de caminho: na síntese, levei 4 modelos (campo reformulado, bloco no formulário, provedor no módulo, e os 2
últimos juntos) com a recomendação do último. Ela respondeu com o Jotform, que já estava explorado e é o mesmo desenho
do modelo recomendado. Segui com ele.

## 2. Tela e jornada em jogo

- Módulos › Assinaturas: a lista de envelopes e o modal Novo envelope.
- Integrações › Apps: a seção Assinatura eletrônica, onde ficam os provedores (base do protótipo
  `modulo-de-assinaturas`, aprovado em 19/11/2026).
- O formulário da categoria e o formulário de acesso externo, onde a assinatura entra como campo.
- A tela do item, onde o resultado da assinatura aparece.
- A página pública de quem assina, sem login.

## 3. O que seria sucesso

Quem envia escolhe "Assinatura ENSPACE" como faria com qualquer provedor, quem assina conclui pelo link sem criar conta,
e o documento assinado sai com prova que se sustenta no Brasil e nos EUA.

## 4. O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` (índice dos temas e `UX_REPORT.md`) por "assinatura", "assinat" e "signature". Não
havia nada sobre o assunto.

## 5. O que o develop faz hoje

Explorado em 10/12/2026 no workspace de exploração, pela tela.

### 5.1 O campo de assinatura própria

- O tipo de campo de assinatura **não aparece** entre os 28 tipos de campo da categoria em develop. A lista foi lida
  inteira na tela de Campos da categoria de teste; nenhum tipo leva "assinatura" no nome. Sem evidência visual: a lista
  é virtual e a captura do painel não abriu nesta rodada.
- O componente existe no front e só entraria pelo editor JSON do modelo da categoria. O editor já abre marcado como
  "Inválido" e não tem botão de salvar; nada foi gravado.
- Pelo que o componente faz hoje (leitura do código, guardada no repositório de pesquisa):
  - quem assina é sempre o membro logado; não há caminho para pessoa de fora do workspace;
  - a hora vem do relógio do computador de quem assina, e o IP vem de um serviço externo chamado pelo navegador;
  - o "hash do documento" é calculado sobre a imagem da assinatura, não sobre um documento;
  - o certificado mostrado é fictício, de desenvolvimento;
  - quem pode editar o item pode remover a assinatura;
  - no PDF do item sai só o texto, sem a imagem;
  - o servidor não guarda nem confere nada da assinatura.

### 5.2 O módulo Assinaturas

URL: `/workspaces/teste-ux/signatures`.

1. A lista de envelopes abre vazia, com busca, filtros Status, Provedor e Origem e o botão **Novo envelope**.
2. **Novo envelope** abre um modal de 3 abas:
   - **Envelope:** Título, Descrição, Provedor, Credencial e Expira em. Provedor lista DocuSign, D4Sign, Adobe Acrobat
     Sign, ClickSign e CertiSign. Credencial é obrigatória.
     ![Provedores no Novo envelope](evidencias/develop-novo-envelope-provedores.jpg)
   - **Documento:** 1 ou mais PDF ou DOCX unidos, com o interruptor "Inserir chancela".
   - **Participantes:** Ordem, Nome, E-mail e Papel, com "Mesma ordem = assinam ao mesmo tempo".
     ![Participantes no Novo envelope](evidencias/develop-novo-envelope-participantes.jpg)
3. Não há opção de assinatura própria em nenhuma das 3 abas.

### 5.3 O que já existe e funciona

O módulo já tem o que uma assinatura própria precisa por baixo: envelope com status, participantes com papel e ordem,
trilha de eventos com IP, origem (avulso, Spaceflow, fluxo da categoria), o nó Assinatura eletrônica do Spaceflow e a
tarefa Integração do fluxo da categoria. Os provedores entram por um registro único.

### 5.4 Onde trava

- Para a assinatura própria: o campo assina dado editável, só serve a membro, e a prova é montada no navegador.
- Para pôr um provedor próprio no módulo, 4 pontos hoje pressupõem um serviço de fora: a credencial obrigatória, o
  endereço de retorno (webhook), o download do arquivo assinado pelo provedor e a lista fixa de 5 provedores na tarefa
  Integração. O dev decide como contornar; a proposta pede só que "Assinatura ENSPACE" não exija credencial.

## 6. A casca da tela, item por item

A casca é a do protótipo `modulo-de-assinaturas` (menu lateral, barra do topo e trilha), copiada da prévia do módulo em
18/11/2026 e importada daqui sem mudança. Diferenças com o develop de 10/12/2026, que ficam como achado da casca:

- o develop tem o item **Knowledge** em Membro; a casca de 18/11 não tem;
- o nome do workspace e as iniciais da conta são os do mock.

A página pública de quem assina usa a casca de **Acesso Externo** do develop, copiada no protótipo `formulario-anonimo`
(fundo, logotipo, tema e idioma, rodapé). Nada nas 2 cascas é proposta.

## 7. Preparo por API

Nenhum. A única coisa criada em develop foi a categoria vazia "Teste assinatura propria", pela tela.
