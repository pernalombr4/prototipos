# 1. Ambiente dedicado nos conectores

**Objetivo:** o cliente de um ambiente dedicado do ENSPACE conecta o HubSpot, o QuickBooks e o Salesforce à conta dele, informando o endereço do ambiente na tela do conector.

**Onde vale:** a tela de conexão de cada conector: HubSpot em https://external.integrations.enspace.io, QuickBooks em https://quickbooks.connector.enspace.io e Salesforce em https://salesforce.connector.enspace.io; o envio, o retorno e o MCP de cada um.

**Hoje:** os 3 conectores fazem login e chamam a API só do ambiente compartilhado (be.enspace.io). A tela do Salesforce já pergunta "Onde fica o seu Salesforce", com Produção, Sandbox (teste) e Domínio próprio, que abre o campo do endereço; a pergunta do ambiente do ENSPACE segue o mesmo desenho, no print abaixo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN003 | O conector guarda o ambiente de cada conta conectada e usa esse ambiente em cada chamada da conta. | A conta conectada a suaempresa.enspace.io envia e recebe só por esse ambiente. | Obrigatório |

## Onde fica o seu ENSPACE (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | A tela de conexão do HubSpot, do QuickBooks e do Salesforce deve perguntar "Onde fica o seu ENSPACE", com as opções "Compartilhado (be.enspace.io)" e "Dedicado"; a opção Dedicado mostra o campo do endereço. | Na tela do Salesforce, escolher Dedicado mostra o campo do endereço; Compartilhado vem marcado. | Essencial | Obrigatório |
| RF002 | Com a opção Dedicado, o login do ENSPACE deve abrir no ambiente informado (RN002). | Com suaempresa.enspace.io, a tela de login é a desse ambiente, e a conta conectada é a dele. | Essencial | Obrigatório |
| RF003 | Se o endereço informado não é de um ambiente do ENSPACE, o conector deve mostrar "Informe um endereço do ENSPACE, como suaempresa.enspace.io." e manter o botão de conectar parado. | "suaempresa.com.br" mostra o aviso, e a conexão não começa. | Importante | Obrigatório |

## Envio e retorno (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF004 | O envio, o retorno e o MCP do conector devem usar a API do ambiente da conta conectada (RN003). | Num ambiente dedicado, um registro enviado do Salesforce cria o item no workspace desse ambiente, e o documento assinado volta ao registro no Salesforce. | Essencial | Obrigatório |
| RF005 | As contas já conectadas ao ambiente compartilhado devem continuar funcionando sem conectar de novo. | Depois da entrega, uma conta do HubSpot conectada antes envia um negócio, e o contrato aparece no workspace de be.enspace.io. | Essencial | Obrigatório |
