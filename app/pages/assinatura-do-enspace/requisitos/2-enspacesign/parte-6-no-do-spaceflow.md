# 6. Nó do Spaceflow com a EnspaceSign

**Objetivo:** quem monta um fluxo escolhe a EnspaceSign no nó Assinatura eletrônica, como qualquer provedor, define o tipo de documento e a verificação de quem assina e usa o código de validação no próximo nó.

**Depende de:** 1. Provedor no workspace; 2. Novo envelope; 3. Página de quem assina; 4. Prova e conclusão.

**Onde vale:** Spaceflows › editor do fluxo › janela do nó Assinatura eletrônica (seções Provedor, Envelope, Signatários, Verificação de quem assina e Configurações, e a aba SAÍDA, "Dados de Saída").

**Protótipo:** https://pernalombr4.github.io/prototipos/assinatura-do-enspace/ ("Ir para" › "Nó do Spaceflow com a EnspaceSign").

## Provedor (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF501 | O campo "Provedor" do nó deve ter a EnspaceSign como 1ª opção. | A lista mostra EnspaceSign antes dos 5 provedores externos. | Essencial | Obrigatório |
| RF502 | Com a EnspaceSign, o campo "Credencial" deve mostrar "Não precisa de credencial", desabilitado e sem obrigatoriedade. | Trocar para ClickSign volta Credencial à lista de credenciais, obrigatória. | Essencial | Obrigatório |
| RF503 | Com a EnspaceSign, a seção Provedor deve mostrar o aviso "A EnspaceSign já vem pronta no workspace. O envelope sai assim que o nó executa." | O aviso some com os provedores externos. | Importante | Obrigatório |
| RF504 | Com a EnspaceSign, a janela não deve mostrar o AutoPlace nem os avisos de webhook do provedor. | Com DocuSign, o AutoPlace continua como hoje. | Importante | Obrigatório |

## Envelope (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF505 | Com a EnspaceSign, a seção Envelope deve ter "Tipo de documento", com os 6 tipos da RN902 e a ajuda "Define o nível mínimo que a lei pede." | O campo some com os provedores externos. | Essencial | Obrigatório |

## Verificação de quem assina (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF506 | Com a EnspaceSign, a janela deve ter a seção "Verificação de quem assina", com as caixas de marcar dos canais (RN905) e a ajuda "Vale para todos os signatários deste nó. O padrão vem da página da EnspaceSign." | Nó novo com a EnspaceSign vem com a verificação do padrão da página da EnspaceSign. | Essencial | Obrigatório |
| RF507 | A seção deve mostrar o nível da assinatura (RN901) dos signatários do nó, com o mínimo do tipo de documento marcado (RN902), atualizado a cada mudança. | Marcar "Somente o link do e-mail" mostra Simples. | Essencial | Obrigatório |
| RF508 | Quando o tipo pede assinatura qualificada (RN904) ou o nível não atinge o mínimo (RN903), a seção deve mostrar o aviso do Novo envelope com a ação "Usar a Certisign", na qualificada, ou "Exigir código por e-mail de todos", na avançada. | Procuração com "Somente o link do e-mail" mostra o aviso amarelo. | Essencial | Obrigatório |
| RF509 | Se o nó tem mudança e o nível não atende o tipo de documento, "Salvar e fechar" deve ficar desabilitado, com "Corrija o nível para salvar." | Corrigir a verificação habilita o botão. | Essencial | Obrigatório |

## Campo Repetidor (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF510 | Com a EnspaceSign e a verificação com "Código por SMS" ou "Código por WhatsApp", o bloco "Campo Repetidor" deve ter a "Chave do celular", obrigatória (RN906), com a ajuda "Obrigatória para o código por SMS ou WhatsApp." | Desmarcar SMS e WhatsApp esconde a chave. | Essencial | Obrigatório |

## Configurações e saída (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF511 | Com a EnspaceSign, "Expira em (dias)" vazio deve usar o prazo do padrão da página da EnspaceSign. | Com o padrão em 7 dias e o campo vazio, o envelope criado pelo nó expira em 7 dias. | Importante | Obrigatório |
| RF512 | Com a EnspaceSign, "Dados de Saída" deve ter também "validation_code" (Código de validação), com o código do envelope concluído. | O nó seguinte recebe K7QM-28XD-41PL na variável do código. | Importante | Obrigatório |
| RF513 | Os outros campos da janela (Modo de execução, Título, Mensagem, Origem do documento, Unir documentos em um PDF, Signatários, Campo Repetidor, Chancela, Aguardar assinatura e Se alguém recusar) devem funcionar com a EnspaceSign como funcionam com os provedores externos. | Nó com a EnspaceSign, "Aguardar assinatura" ligado e "Interromper o fluxo" encerra a execução quando alguém recusa. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI501 | Configuração do nó Assinatura eletrônica | Deve guardar o tipo de documento, a verificação (lista de canais) e a chave do celular do repetidor. Nomes dos campos <a definir>. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P501 | Os signatários cadastrados no nó, com verificação por SMS ou WhatsApp, recebem o celular de onde? A lista Signatários tem só Nome, E-mail, Papel e Ordem. | Produtos | Uma coluna Celular na lista Signatários, só com a EnspaceSign |
| P502 | A verificação do nó vale para todos os signatários; o nó precisa de verificação por signatário, como no Novo envelope? | Produtos | A seção Verificação vira coluna da lista e chave do repetidor |
