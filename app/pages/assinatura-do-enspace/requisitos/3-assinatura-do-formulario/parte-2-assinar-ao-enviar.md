# 2. Assinar ao enviar

**Objetivo:** quem preenche o formulário de Acesso Externo com a assinatura ligada envia as respostas, recebe o documento gerado e assina na mesma tela, com a EnspaceSign, ou pelo e-mail do provedor externo; o envelope fica ligado ao item criado.

**Depende de:** 1. Assinatura ao enviar no construtor.

**Onde vale:** o formulário de Acesso Externo; a página de quem assina da EnspaceSign, aberta na mesma tela; Módulos › Assinaturas (filtro e coluna Origem da lista e a origem no detalhe do envelope).

**Protótipo:** https://pernalombr4.github.io/prototipos/assinatura-do-enspace/ ("Ir para" › "Formulário de acesso externo"). O código de teste é 482915.

## Fim do formulário (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | Com a assinatura ligada, o formulário de Acesso Externo deve mostrar no fim a etapa "Assinatura", com o texto do que acontece depois, e o botão "Continuar para a assinatura" no lugar de "Enviar" (RN901). | Formulário com a assinatura desligada termina em "Enviar", como hoje. | Essencial | Obrigatório |
| RF102 | Quando quem preenche clica em "Continuar para a assinatura" com os campos válidos, o ENSPACE deve criar o item, gerar o PDF do documento escolhido e criar o envelope ligado ao item (RN902), mostrando "Gerando o documento..." enquanto gera. | Exemplo: Juliana Prado envia; aparecem o item novo e o envelope "Proposta de adesão · Juliana Prado". | Essencial | Obrigatório |
| RF103 | Se um campo obrigatório está vazio ou o e-mail é inválido, o formulário deve mostrar o erro no campo e não criar item nem envelope. | E-mail "juliana@" mostra "Informe um e-mail válido." | Essencial | Obrigatório |

## Assinar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF104 | Com a EnspaceSign, depois de gerar o documento, a tela do formulário deve abrir a página de quem assina, no passo "Confirmar identidade", sem enviar o e-mail com o link a quem preenche. | Juliana recebe o código no e-mail que digitou e assina sem sair da página. | Essencial | Obrigatório |
| RF105 | Com a EnspaceSign e verificação só com o link, a tela do formulário deve abrir direto no passo "Ler o documento". | Nenhum código é pedido. | Importante | Obrigatório |
| RF106 | Com um provedor externo, o ENSPACE deve mandar o envelope ao provedor, que envia a quem preenche o e-mail para assinar. | Com ClickSign, quem preenche vê a confirmação do envio e recebe o e-mail da ClickSign. | Essencial | Obrigatório |
| RF107 | Com a contra-assinatura ligada, o responsável pelo item deve entrar no envelope como Aprovador na ordem 2 e receber o link quando quem preenche assinar. | Ana Ribeiro recebe o e-mail depois da assinatura de Juliana. | Importante | Obrigatório |

## Origem "Formulário" (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF108 | O filtro "Origem" da lista de envelopes deve ter a opção "Formulário". | Filtrar por Formulário mostra só os envelopes criados pela assinatura do formulário. | Essencial | Obrigatório |
| RF109 | A coluna "Origem" da lista deve mostrar o nome do formulário do envelope. | Exemplo: "Proposta de adesão". | Importante | Obrigatório |
| RF110 | O detalhe do envelope deve mostrar a origem 'Formulário "<formulário>" · item #<número>', com o link que abre o item. | Clicar na origem abre o item #3211. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI101 | Envelope criado pela assinatura do formulário | Deve guardar a origem "form", o formulário e o item criado. Nomes dos campos <a definir>. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | A assinatura ao enviar vale também para o formulário preenchido por membro dentro do ENSPACE, ou só para o de Acesso Externo? O protótipo mostra só o de Acesso Externo. | Produtos | RF101 a RF107 passam a valer no formulário interno |
| P102 | O botão do fim do formulário é "Continuar para a assinatura", como no formulário de Acesso Externo, ou "Enviar e assinar", como no Preview do construtor? O protótipo usa os 2. | Produtos | O rótulo de RF101 e o do botão do Preview do construtor |
| P103 | Se quem preenche fecha a página antes de assinar, como volta: pelo e-mail com o link, que o ENSPACE envia nesse caso? | Produtos | Um e-mail de retomada para quem preenche |
