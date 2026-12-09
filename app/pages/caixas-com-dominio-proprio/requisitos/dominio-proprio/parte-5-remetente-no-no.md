# 5. Remetente no nó E-mail

**Objetivo:** quem monta o fluxo escolhe de qual caixa o nó E-mail envia, sabe antes de executar se o domínio dela está
verificado e recebe a resposta do destinatário no item.

**Depende de:** 3. Caixa no domínio próprio; 4. Remetente padrão do workspace.

**Onde vale:** o modal do nó E-mail e o card do nó no editor do Spaceflow; a execução do nó.

**Protótipo:** https://pernalombr4.github.io/prototipos/caixas-com-dominio-proprio/, tela "Nó E-mail no Spaceflow",
nó "E-mail ao cessionário".

## Campo Remetente (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF701 | O modal do nó E-mail deve ter o campo "Remetente", depois de Provedor, com a ajuda de que a caixa escolhida vale só para o nó e, sem escolha, o nó usa o remetente padrão. | O campo aparece entre Provedor e Layout Base. | Essencial | Obrigatório |
| RF702 | O Remetente deve ter 2 grupos: "Padrão", com "Remetente padrão do workspace (<endereço atual>)", e "Caixas do workspace", com as caixas de domínio próprio, cada uma com o selo do domínio quando o domínio não está Verificado. | O grupo "Caixas do workspace" mostra a caixa Prazos com "Domínio com falha". | Essencial | Obrigatório |
| RF703 | O nó que segue o padrão deve enviar pelo remetente padrão da hora da execução (RN954). O nó novo vem com "Remetente padrão do workspace" escolhido. | Trocar o padrão de Contratos para Subsídios muda o remetente dos nós que seguem o padrão, sem editar o fluxo. | Essencial | Obrigatório |
| RF704 | O card do nó no canvas deve mostrar "Envia de <endereço>.". | O card de "E-mail ao cessionário" mostra "Envia de subsidios@escritorio-exemplo.com.br." | Importante | Desejável |

## Domínio não verificado no nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF705 | A caixa de domínio Pendente ou em Falhou pode ser escolhida no nó; escolhida, o campo deve mostrar o aviso "O domínio <domínio> não está verificado", o texto de que a execução para com erro e o e-mail não sai com outro remetente, e o botão "Ver domínio". | Escolher a caixa Prazos mostra o aviso com "Ver domínio". | Essencial | Obrigatório |
| RF706 | Com o remetente padrão num domínio fora de Verificado, o nó que segue o padrão deve mostrar o aviso de que o nó não envia até a verificação. | Com `escritorio-exemplo.com.br` em Falhou, o nó com o padrão mostra o aviso. | Essencial | Obrigatório |
| RF707 | O card do nó com remetente em domínio fora de Verificado deve mostrar "DOMÍNIO NÃO VERIFICADO" e a borda de aviso. | O card com a caixa Prazos fica com a borda de aviso. | Importante | Obrigatório |
| RF708 | Se, na execução, o domínio do remetente do nó não está Verificado, o nó deve parar a execução com erro, sem enviar o e-mail (RN953), com o domínio não verificado na mensagem de erro. | A execução com a caixa Prazos para no nó, e o log da execução cita `avisos.escritorio-exemplo.com.br`. | Essencial | Obrigatório |

## Respostas no item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF709 | O modal do nó deve ter a chave "Respostas voltam para o item", acima de "Responder para", ligada no nó novo. Ligada, "Responder para" mostra "Endereço do item de cada execução" travado; desligada, volta o campo livre. | Desligar a chave libera "Responder para" para digitar. | Importante | Obrigatório |
| RF710 | Com a chave ligada, o e-mail do nó deve sair com o endereço do item da execução como endereço de resposta. | A resposta do cessionário ao e-mail do nó entra na pasta E-mails do processo. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI701 | Configuração do nó E-mail no fluxo | O nó deve guardar a caixa escolhida no Remetente ou a escolha "Remetente padrão do workspace", e a chave "Respostas voltam para o item". O envio já aceita um remetente; o nó passa a mandar o da RN954. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P701 | O e-mail enviado pelo nó passa a ficar no item, na pasta E-mails, como o do fluxo antigo? | Dev do back, Produtos | Sem isso, o registro do envio fica fora do item, e a pessoa registra à mão |
| P702 | "Respostas voltam para o item" vem ligada em todo nó novo, ou só quando o fluxo tem item? | Produtos | Fluxo sem item não tem endereço de item; a chave ficaria desligada e escondida |
| P703 | O remetente do Modelo de E-mail ("Usar Remetente por Domínio") vence o Remetente do nó quando os 2 existem? | Dev do back, Produtos | O nó precisa dizer qual vence |
