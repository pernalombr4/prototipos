# 1. Assinatura ao enviar no construtor

**Objetivo:** quem monta o formulário liga a assinatura ao enviar num cartão fixo no fim do construtor, configura numa janela o provedor, o documento, quem assina e a verificação, e vê no Preview a etapa final de assinatura.

**Onde vale:** Configurações › Estrutura › Categorias › Formulários › construtor, abas Construtor e Preview, e a janela "Assinatura do formulário", aberta por "Configurações" no cartão.

**Protótipo:** https://pernalombr4.github.io/prototipos/assinatura-do-enspace/ ("Ir para" › "Construtor com a assinatura do formulário").

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | O nível da assinatura é "Simples" quando a verificação de quem assina é só o link do e-mail; é "Avançada" quando a verificação tem pelo menos 1 canal de código. | "Código por e-mail": "Avançada". | Obrigatório |
| RN002 | A tabela a seguir define o nível mínimo de cada tipo de documento. Política: Única. | Linha 5: escritura ou contrato de imóvel pede assinatura qualificada. | Obrigatório |
| RN003 | A EnspaceSign não pode ser usada com tipo de documento que pede assinatura qualificada. | Escritura ou contrato de imóvel vai pela Certisign. | Obrigatório |
| RN004 | "Somente o link do e-mail" é exclusivo: a verificação com o link não tem canal de código, e a verificação com canal de código não tem o link. Sem canal marcado, vale o link. | Marcar "Código por SMS" tira o link. | Obrigatório |

| Linha | Tipo de documento | Nível mínimo |
|---|---|---|
| 1 | Contrato comercial | Simples |
| 2 | Termo de ciência ou aceite | Simples |
| 3 | Documento de RH | Simples |
| 4 | Procuração | Avançada |
| 5 | Escritura ou contrato de imóvel | Qualificada (ICP-Brasil) |
| 6 | Documento de segurança do trabalho (NR) | Qualificada (ICP-Brasil) |

## Cartão no construtor (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | A aba Construtor deve mostrar, depois dos blocos e de "Adicionar Novo Bloco.", o cartão "Assinatura ao enviar", com o selo "Fixo no fim", a descrição, a chave "Pedir assinatura ao enviar" e o botão "Configurações" (RN901). | O cartão aparece em cada formulário da categoria, desligado num formulário novo. | Essencial | Obrigatório |
| RF002 | O cartão "Assinatura ao enviar" não deve ter arrastar, ordenação, menu do bloco nem "Remover Campo". | Arrastar o cartão não muda a posição; os blocos acima continuam com a ordenação de hoje. | Essencial | Obrigatório |
| RF003 | Com a chave ligada, o cartão deve mostrar o resumo com o logo do provedor, quem assina e o tipo de documento. | Exemplo: EnspaceSign · Quem preenche o formulário · Contrato comercial. | Importante | Obrigatório |
| RF004 | Com a chave desligada, o cartão deve mostrar "Desligada. O formulário termina no botão Enviar." e o botão "Configurações" desabilitado. | Desligar a chave desabilita "Configurações". | Essencial | Obrigatório |

## Janela "Assinatura do formulário" (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF005 | "Configurações" do cartão deve abrir a janela "Assinatura do formulário", no meio da tela, com as seções Provedor, Documento, Quem assina e Verificação, sem "Rótulo Visível (Label)" nem "Ajuda". | A janela abre centralizada, como a janela de configuração do bloco de hoje. | Essencial | Obrigatório |
| RF006 | A seção Provedor deve ter "Provedor de assinatura", com a EnspaceSign e cada provedor externo conectado no workspace; com um provedor externo, também "Credencial". | Escolher ClickSign mostra Credencial com as credenciais da ClickSign. | Essencial | Obrigatório |
| RF007 | Com a EnspaceSign, a seção Provedor deve mostrar "Quem preenche assina na mesma tela, logo depois de enviar." | Trocar para a EnspaceSign mostra o aviso azul. | Importante | Obrigatório |
| RF008 | Com um provedor externo, a seção Provedor deve mostrar "Quem preenche recebe o e-mail da <provedor> para assinar depois de enviar o formulário. A assinatura não acontece na mesma tela." | Exemplo: com ClickSign, o aviso cita a ClickSign. | Importante | Obrigatório |
| RF009 | A seção Documento deve ter "O que vai ser assinado", lista de seleção única com "Um modelo do Gerar Arquivo" e "As respostas do formulário", cada opção com o "?" que mostra a descrição dela. | O "?" de "As respostas do formulário" mostra "O PDF lista as perguntas e as respostas, na ordem do formulário." | Essencial | Obrigatório |
| RF010 | Com "Um modelo do Gerar Arquivo", a seção Documento deve ter o campo "Modelo", com os modelos do Gerar Arquivo da categoria. | Escolher "As respostas do formulário" esconde "Modelo". | Essencial | Obrigatório |
| RF011 | A seção Documento deve ter "Tipo de documento", com os 6 tipos da RN002 e a ajuda "Define o nível mínimo que a lei pede." | A lista mostra os 6 tipos na ordem da RN002. | Essencial | Obrigatório |
| RF012 | A seção Quem assina deve ter "Quem assina", com "Quem preenche o formulário", cada campo de e-mail do formulário e cada campo de membro do formulário. | Exemplo: 'O e-mail do campo "E-mail do cliente"' e 'O membro do campo "Responsável"'. | Essencial | Obrigatório |
| RF013 | A seção Quem assina deve ter a chave "Depois, o responsável pelo item assina como aprovador". | Ligada, o envelope leva o responsável pelo item como Aprovador na ordem 2. | Importante | Obrigatório |
| RF014 | Com a EnspaceSign, a janela deve ter a seção "Verificação de quem assina", com as caixas de marcar dos canais (RN004), e o nível da assinatura (RN001) com o mínimo do tipo de documento marcado (RN002). | A seção some com os provedores externos. | Essencial | Obrigatório |
| RF015 | Com a EnspaceSign e tipo de documento que pede assinatura qualificada (RN003), a janela deve mostrar o aviso da Certisign. | Exemplo: "Escritura ou contrato de imóvel" mostra o aviso. | Essencial | Obrigatório |
| RF019 | Com a EnspaceSign e tipo de documento que pede assinatura qualificada (RN003), o botão "Aplicar" deve ficar desabilitado. | Exemplo: "Escritura ou contrato de imóvel" desabilita "Aplicar"; "Contrato comercial" habilita. | Essencial | Obrigatório |
| RF016 | A janela deve ter a seção "Ao concluir", com o texto do que acontece depois da última assinatura. | O texto diz que o PDF assinado fica no envelope, ligado ao item, e que o Spaceflow recebe o evento "Envelope concluído". | Desejável | Desejável |
| RF017 | "Aplicar" deve gravar a configuração da assinatura do formulário e fechar a janela. | Trocar o provedor e clicar em "Aplicar" mostra o provedor novo no resumo do cartão. | Essencial | Obrigatório |
| RF020 | "Cancelar" deve fechar a janela sem gravar. | Trocar o provedor e clicar em "Cancelar" mantém o provedor anterior no resumo do cartão. | Essencial | Obrigatório |

## Preview (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF018 | Com a assinatura ligada, a aba Preview deve mostrar, depois dos campos, a etapa "Última etapa: assinatura", com os passos "Revisar o documento gerado com as respostas", "Confirmar a identidade" e "Assinar", e o botão "Enviar e assinar". | Desligar a assinatura tira a etapa, e o botão volta a "Enviar". | Importante | Obrigatório |

## Restrições (RS)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RS001 | A assinatura do formulário não deve criar tipo de campo novo nem campo na categoria. Imposta por: produtos, decisão do protótipo em 10/12/2026. | A lista "Tipo de Campo" e os Campos da categoria continuam iguais depois de ligar a assinatura. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P001 | Com a EnspaceSign, tipo que pede assinatura avançada e verificação só com o link também desabilita "Aplicar", como no Novo envelope? O protótipo só bloqueia a qualificada. | Produtos | Um aviso a mais em RF015 e RF019 |
| P002 | Quem é "o responsável pelo item" da contra-assinatura: um campo de membro escolhido na janela ou o criador do item? | Produtos | Um campo a mais em RF013 |
| S001 | A lista "Quem assina" é montada a partir dos campos de e-mail e de membro do formulário; o protótipo mostra 1 de cada. | Produtos confirma | RF012 |
