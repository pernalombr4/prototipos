# 2. Aba Conectores no catálogo de Apps

**Objetivo:** o membro encontra os 4 conectores na aba "Conectores" de Apps, abre a página de cada um e chega ao site do conector.

**Depende de:** 1. Ambiente dedicado nos conectores.

**Onde vale:** Configurações › Integrações › Apps, em todo workspace, e a página de cada conector que abre a partir do card.

**Protótipo:** https://pernalombr4.github.io/prototipos/conectores-no-catalogo-de-apps/. A aba "Conectores" fica ao lado de "Integrações"; "Ver conector" abre a página, e "Abrir conector" abre o site real do conector.

## Os conectores

| Conector | Descrição | Compatível com | Endereço |
|---|---|---|---|
| ENCOURT | Monitora processos, publicações e intimações dos tribunais e entrega cada captura no ENSPACE, como item de uma categoria ou como execução de um Spaceflow. | Tribunais brasileiros e Domicílio Judicial Eletrônico | https://www.encourt.io |
| HubSpot | Leva o negócio do HubSpot ao ENSPACE como contrato, com empresa, contatos, valores e o PDF do orçamento, e devolve ao negócio o documento assinado, a etapa e o status do contrato. | HubSpot (app do Marketplace) | https://external.integrations.enspace.io |
| QuickBooks | Leva orçamentos, faturas, ordens de compra, contas a pagar, clientes e fornecedores do QuickBooks Online ao ENSPACE e devolve ao registro o arquivo assinado, o status e a nota interna. | QuickBooks Online | https://quickbooks.connector.enspace.io |
| Salesforce | Leva qualquer objeto do Salesforce ao ENSPACE como contrato, com os registros ligados e os arquivos, e devolve ao registro os campos, o documento assinado e o status do contrato. | Salesforce Enterprise, Unlimited, Performance e Developer | https://salesforce.connector.enspace.io |

## As abas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF006 | A tela Apps deve ter as abas "Integrações", com os itens que o catálogo mostra hoje, e "Conectores", com os 4 conectores; cada aba mostra o número de itens dela. | Em develop, "Integrações" mostra 9 e "Conectores" mostra 4; a tela abre na aba Integrações. | Essencial | Obrigatório |
| RF007 | A aba Conectores deve abrir com a linha "Os conectores ligam o ENSPACE a sistemas de parceiros. A instalação e a configuração de cada um acontecem no site do conector." | A linha aparece acima dos 4 cards. | Importante | Desejável |

## Os cards (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF008 | A aba Conectores de cada workspace deve mostrar 1 card para cada conector da tabela Os conectores. | Um workspace criado antes da release mostra os 4 cards. | Essencial | Obrigatório |
| RF009 | Cada card deve mostrar o logo e a descrição do conector da tabela Os conectores. | No tema claro e no escuro, cada card mostra o logo do conector. | Essencial | Obrigatório |
| RF010 | Cada card deve trazer o botão "Ver conector" no lugar de "Instalar integração" (RN001). | Nenhum dos 4 cards mostra "Instalar integração" nem "Gerenciar". | Essencial | Obrigatório |
| RF011 | Cada card deve mostrar a linha "Compatível com", com o valor da coluna de mesmo nome da tabela Os conectores. | O card do QuickBooks mostra "Compatível com: QuickBooks Online". | Importante | Desejável |

## A página do conector (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF012 | Quando o membro clica em "Ver conector", o sistema deve abrir a página do conector, com o logo e a descrição completa. | O card do Salesforce abre a página do Salesforce com a descrição inteira da tabela. | Essencial | Obrigatório |
| RF013 | A página do conector deve trazer o botão "Abrir conector", que abre o endereço do conector numa aba nova do navegador. | Na página do HubSpot, "Abrir conector" abre https://external.integrations.enspace.io numa aba nova, e a aba do ENSPACE continua na página. | Essencial | Obrigatório |
| RF014 | A página do conector deve ter "Abrir conector" como única ação e mostrar o aviso "A instalação e a configuração deste conector acontecem no site dele, fora do ENSPACE." (RN001). | A página não mostra o formulário de instalação nem "Instalar integração". | Essencial | Obrigatório |
