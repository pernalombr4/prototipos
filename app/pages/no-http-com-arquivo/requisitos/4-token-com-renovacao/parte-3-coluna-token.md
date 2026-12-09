# 3. Coluna Token na lista

**Objetivo:** quem cuida das credenciais vê na lista se o token de cada credencial Token com renovação vale ou falhou, antes de um fluxo falhar.

**Depende de:** 1. Criar a credencial; 2. Renovação na execução.

**Onde vale:** a tabela da tela Configurações › Integrações › Credenciais.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, "Proposta" e "Credenciais" na barra de baixo.

## Coluna Token (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF901 | A tabela de credenciais deve ter a coluna "Token", entre "Tipo" e "Criado em". | Exemplo: a tabela mostra Ações, Nome, Slug, Tipo, Token e Criado em. | Importante | Obrigatório |
| RF902 | Com o token válido, a coluna deve mostrar "Válido até <hora>", com o ícone de confirmação, em cor de sucesso. | Exemplo: "Válido até 14:59" na credencial "API do tribunal". | Importante | Obrigatório |
| RF903 | Quando a última renovação falhou, a coluna deve mostrar "Falhou às <hora>: <status>", com o ícone de erro, em cor de erro. | Exemplo: "Falhou às 14:02: 401 Unauthorized" na credencial "Sistema jurídico". | Importante | Obrigatório |
| RF904 | Antes do 1º login, a coluna deve mostrar "Ainda não obtido". | Exemplo: credencial criada sem "Testar o login" mostra "Ainda não obtido". | Importante | Obrigatório |
| RF905 | Nas credenciais dos outros tipos, a coluna deve ficar vazia. | Exemplo: "Gerador de PDF", do tipo Api Key, não mostra nada na coluna. | Importante | Obrigatório |
| RF906 | Quando a pessoa salva a credencial depois de "Testar o login", a coluna deve mostrar o resultado do teste. | Exemplo: a credencial "Sistema jurídico" falhou; o teste dá certo, a pessoa salva e a coluna passa a "Válido até 15:42". | Desejável | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P903 | A data entra na coluna quando o token vale ou falhou em outro dia? | produto | RF902 e RF903 mostram a data. |
