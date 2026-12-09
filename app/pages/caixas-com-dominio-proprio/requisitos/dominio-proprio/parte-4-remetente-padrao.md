# 4. Remetente padrão do workspace

**Objetivo:** quem administra o workspace escolhe a caixa que envia quando o envio não escolhe outra, vê qual é na
lista e é avisado quando ela para de enviar.

**Depende de:** 3. Caixa no domínio próprio.

**Onde vale:** a lista de Caixas de E-mail, o modal "Criar Caixa de E-mail", a aba Dados e o Histórico da caixa, e o
envio das notificações do sistema.

**Protótipo:** https://pernalombr4.github.io/prototipos/caixas-com-dominio-proprio/, tela "Caixas de E-mail", menu Ações
da caixa.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN601 | O workspace tem no máximo 1 remetente padrão. Escolher outra caixa tira o padrão da anterior. | Escolher Subsídios como padrão tira o selo de Contratos. | Obrigatório |
| RN602 | Só uma caixa que envia (RN952) pode ser escolhida como remetente padrão. | A caixa Prazos, de domínio com falha, não pode ser escolhida. | Obrigatório |
| RN603 | O remetente padrão não pode ser deletado. Para deletar a caixa, escolhe-se antes outro padrão ou deixa-se o workspace sem padrão. | Deletar a caixa Contratos, padrão, é recusado com o motivo. | Obrigatório |
| RN604 | Só quem administra o workspace escolhe ou tira o remetente padrão. | Um membro sem permissão de editar caixas não vê "Usar como remetente padrão". | Obrigatório |

## Escolher o padrão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF601 | O menu Ações da caixa deve ter "Usar como remetente padrão", desabilitado na caixa que não envia (RN602), e, na caixa que é o padrão, "Deixar de usar como padrão". | No menu da caixa Prazos, "Usar como remetente padrão" fica desabilitado. | Essencial | Obrigatório |
| RF602 | O modal "Criar Caixa de E-mail" e a aba Dados da caixa devem ter a chave "Usar como padrão", ligável só na caixa que envia; desligada, a ajuda diz por quê. | A chave da caixa Prazos fica desligada, com "Disponível para a caixa que envia, num domínio próprio verificado." | Importante | Obrigatório |
| RF603 | A ajuda da chave deve dizer o efeito antes do clique: a caixa substituída como padrão, ou que os e-mails passam ao remetente do ENSPACE quando a chave desliga o padrão. | Na caixa Subsídios, a ajuda diz "Ao ligar, esta caixa substitui Contratos como remetente padrão." | Importante | Desejável |
| RF604 | Na aba Dados, ligar ou desligar a chave deve salvar na hora, sem botão Salvar, com o toast "Remetente padrão alterado para <nome>." ou "Sem caixa padrão. Os e-mails saem pelo remetente do ENSPACE.". | Ligar a chave na caixa Subsídios salva, e o selo passa para Subsídios na lista. | Essencial | Obrigatório |
| RF605 | Se a pessoa deleta o remetente padrão, o sistema deve recusar e dizer "Esta caixa é o remetente padrão do workspace. Escolha outro remetente padrão antes de deletá-la." (RN603). | Deletar a caixa Contratos mostra o aviso, e a caixa fica. | Essencial | Obrigatório |

## Mostrar o padrão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF606 | A caixa que é o padrão deve ter o selo "Remetente padrão" ao lado do nome, na lista e no resumo da caixa, e, ao passar o mouse no selo, quem a escolheu e quando. | O balão do selo da caixa Contratos diz "Definido por Renata Moura em 03/12/2026." | Importante | Obrigatório |
| RF607 | A ajuda da coluna Nome deve dizer o que é o remetente padrão e que, sem remetente padrão, os e-mails saem pelo remetente do ENSPACE. | O "i" de Nome cita o selo Remetente padrão. | Desejável | Desejável |
| RF608 | Quando o domínio do remetente padrão sai de Verificado, a lista de Caixas de E-mail deve mostrar, abaixo do topo, o aviso de que o padrão não envia até a verificação, com o botão "Ver domínio". | Com `escritorio-exemplo.com.br` em Falhou, o aviso cita Contratos e "Ver domínio" abre o domínio. | Essencial | Obrigatório |
| RF609 | O Histórico da caixa deve mostrar "Escolhida como remetente padrão", na data da escolha, com quem escolheu. | A caixa Contratos mostra o evento de 03/12/2026, "Por Renata Moura." | Importante | Desejável |

## Envio pelo padrão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF610 | O envio sem caixa escolhida deve sair pelo remetente padrão do workspace, conforme RN954. | A notificação de tarefa sai de `contratos@escritorio-exemplo.com.br`. | Essencial | Obrigatório |
| RF611 | Com o domínio do padrão fora de Verificado, a notificação do sistema deve sair pelo remetente do ENSPACE, e o nó E-mail que segue o padrão não envia (RN953). | Com o domínio em Falhou, a notificação de prazo sai pelo remetente do ENSPACE. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P601 | Quem pode escolher o remetente padrão: só quem administra o workspace ou também quem cria caixas? | Produtos | Sem permissão, a chave e o menu ficam só de leitura, com o nome de quem escolheu |
