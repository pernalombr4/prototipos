# 3. Caixa no domínio próprio

**Objetivo:** quem administra o workspace cria a caixa no domínio do cliente, sabe para onde encaminhar o que chega
nela e vê, na lista e na caixa, se ela recebe e se envia.

**Depende de:** 1. Domínios do workspace; 2. Registros de DNS e verificação; o épico "Caixas de E-mail na lista padrão
de Configurações" (a lista, a gaveta e a página da caixa).

**Onde vale:** o modal "Criar Caixa de E-mail", a lista de Caixas de E-mail, a gaveta e a página da caixa, a aba "Caixas
neste domínio" do domínio e o recebimento de e-mail.

**Protótipo:** https://pernalombr4.github.io/prototipos/caixas-com-dominio-proprio/, tela "Caixas de E-mail", "Novo
E-mail".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN501 | Uma caixa pode ser criada num domínio Verificado ou Pendente, e não num domínio em Falhou. No Pendente, a caixa recebe desde a criação e envia depois da verificação. | O Provedor deixa escolher `escritorio-exemplo.adv.br`, pendente, e não `avisos.escritorio-exemplo.com.br`, com falha. | Obrigatório |
| RN502 | A caixa no domínio próprio recebe pelo encaminhamento do que chega nela para o endereço de encaminhamento, sem depender do estado do domínio. | O e-mail para `contratos@escritorio-exemplo.com.br` chega encaminhado a `contratos-escritorio-exemplo-com-br@box.enspace.io`. | Obrigatório |
| RN503 | O endereço de encaminhamento fica no domínio do ENSPACE e não pode ter o formato do endereço do item (`<referência do item>.<referência do workspace>@`). | `contratos-escritorio-exemplo-com-br@box.enspace.io` usa hífen, sem ponto. | Obrigatório |

## Criar a caixa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF501 | O Provedor do modal "Criar Caixa de E-mail" deve listar as opções em 2 grupos, "Domínio do ENSPACE" e "Domínios do workspace", cada domínio com o selo do estado quando não está Verificado (RN501). | O grupo "Domínios do workspace" mostra `escritorio-exemplo.adv.br` com "Pendente de verificação". | Essencial | Obrigatório |
| RF502 | O domínio em Falhou deve aparecer desabilitado no Provedor, com o selo "Falhou na verificação". | O clique em `avisos.escritorio-exemplo.com.br` não escolhe o domínio. | Importante | Obrigatório |
| RF503 | O rodapé da lista do Provedor deve ter o botão "+ Novo", como o campo de relacionamento com criação do produto: o botão abre o modal "Adicionar domínio" por cima, com o botão "Salvar", e, salvo, o domínio fica escolhido no Provedor, sem perder o que a pessoa digitou no formulário da caixa. | Com o Nome "Jurídico" digitado, "+ Novo" e `empresa.com.br` salvo deixam o Provedor em `empresa.com.br` e o Nome em "Jurídico". | Importante | Obrigatório |
| RF504 | Abaixo dos campos, o modal deve mostrar "Endereço da caixa: <e-mail>@<domínio>", montado enquanto a pessoa digita. | Digitar `contratos` com o domínio `escritorio-exemplo.com.br` mostra `contratos@escritorio-exemplo.com.br`. | Importante | Obrigatório |
| RF505 | Com um domínio Pendente escolhido, o modal deve mostrar a linha "O domínio ainda não foi verificado. A caixa recebe a partir de agora e envia depois da verificação.". | Escolher `escritorio-exemplo.adv.br` mostra a linha. | Importante | Obrigatório |
| RF506 | Se o endereço já existe, o campo E-mail deve mostrar "Já existe uma caixa com este endereço." e não criar a caixa. | `contratos` em `escritorio-exemplo.com.br` mostra o erro. | Essencial | Obrigatório |
| RF507 | Depois de Salvar uma caixa num domínio próprio, o modal deve passar ao passo "Caixa criada. Falta o encaminhamento.", com o endereço de encaminhamento (RN503), o botão "Copiar o endereço" e "Concluir". | Criar `juridico@escritorio-exemplo.com.br` mostra `juridico-escritorio-exemplo-com-br@box.enspace.io`. | Essencial | Obrigatório |

## Lista de caixas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF508 | A lista de Caixas de E-mail deve ter a coluna Envio, depois de Nome, com o selo "Recebe e envia", "Domínio pendente", "Domínio com falha" ou "Só recebe", conforme o domínio da caixa (RN952), e o filtro por opções. | A caixa Prazos, de domínio com falha, mostra "Domínio com falha". | Essencial | Obrigatório |
| RF509 | Ao passar o mouse no selo da coluna Envio, o sistema deve mostrar o domínio que decide o envio e o efeito dele na caixa. | O balão de "Domínio com falha" diz que `avisos.escritorio-exemplo.com.br` falhou e a caixa recebe, mas não envia. | Desejável | Desejável |
| RF510 | O menu Ações da caixa num domínio próprio deve ter "Ver domínio", que abre a gaveta do domínio. | "Ver domínio" na caixa Contratos abre `escritorio-exemplo.com.br`. | Importante | Obrigatório |

## Recebimento e envio na caixa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF511 | A caixa deve ter a aba "Recebimento e envio", entre Dados e Histórico, só para leitura, com 2 cartões: Recebimento e Envio. | A aba da caixa Contratos mostra os 2 cartões, sem campo para editar. | Essencial | Obrigatório |
| RF512 | O cartão Recebimento deve mostrar o selo "Recebendo", "Aguardando o 1º e-mail" ou "Direto no ENSPACE" e, na caixa de domínio próprio, "Encaminhar para", com o "i" de ajuda, o endereço de encaminhamento e "Copiar o endereço". | A caixa Financeiro, sem e-mail recebido, mostra "Aguardando o 1º e-mail" e o endereço de encaminhamento. | Essencial | Obrigatório |
| RF513 | O cartão Envio deve mostrar o selo da coluna Envio, 1 frase com o domínio e o estado dele e, na caixa de domínio próprio, o botão "Abrir domínio". | A caixa Contratos mostra "Pelo domínio escritorio-exemplo.com.br, verificado." | Essencial | Obrigatório |
| RF514 | O Histórico da caixa de domínio próprio deve mostrar também "Domínio <domínio> verificado" e "Domínio <domínio> com falha", na data da conferência que mudou o estado, e, enquanto a caixa tem 0 e-mails recebidos, "Nenhum e-mail recebido ainda" no topo, com o próximo passo. | A caixa Financeiro mostra "Nenhum e-mail recebido ainda" acima de "Caixa criada". | Importante | Desejável |

## Caixas neste domínio (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF515 | A aba "Caixas neste domínio" deve listar as caixas criadas com o domínio no Provedor, cada uma com o nome, que abre a caixa, o endereço e o selo "Remetente padrão" quando é o padrão, e 1 frase com o efeito do estado do domínio nas caixas. | `escritorio-exemplo.com.br` lista 3 caixas e diz que elas enviam com o próprio endereço. | Importante | Obrigatório |
| RF516 | "Criar caixa neste domínio" deve abrir o modal "Criar Caixa de E-mail" por cima do domínio, com o domínio escolhido no Provedor; salva, a caixa entra na aba, e a pessoa continua no domínio. | Criar `juridico` pela página de `escritorio-exemplo.com.br` deixa a página aberta, com 4 caixas na aba. | Importante | Obrigatório |
| RF517 | Com o domínio em Falhou, "Criar caixa neste domínio" deve ficar desabilitado, com o balão "A caixa só pode ser criada depois que o domínio voltar a ser verificado." (RN501). | O botão de `avisos.escritorio-exemplo.com.br` não abre o modal. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI501 | Recebimento de e-mail (endereço de entrada do provedor de envio) | Quando o 1º destinatário do envelope é um endereço de encaminhamento, o recebimento deve achar a caixa dele e criar a entrada na Caixa de Triagem como e-mail dessa caixa, como faz hoje com a caixa no domínio do ENSPACE. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P501 | Hoje a checagem de endereço repetido vale entre todos os workspaces. Com o domínio próprio, ela passa a valer por domínio? | Dev do back | `contato@` em 2 domínios diferentes deixa de colidir |
| P502 | O formato do endereço de encaminhamento fica com o dev, desde que siga a RN503? | Dev do back | O protótipo usa `<parte local>-<domínio com hífens>@box.enspace.io` |
