# 1. Provedor no workspace

**Objetivo:** quem administra encontra a EnspaceSign pronta em cada workspace, sem credencial, e define o padrão que cada envelope novo da EnspaceSign recebe.

**Onde vale:** Configurações › Integrações › Apps, seção "Assinatura eletrônica"; a página da EnspaceSign, com as abas "Padrão dos envelopes", "Prova e validade" e "Uso"; o registro de provedores do módulo de assinaturas.

**Protótipo:** https://pernalombr4.github.io/prototipos/assinatura-do-enspace/ ("Ir para" › "Integrações > Apps" e "Página da EnspaceSign").

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | O padrão dos envelopes vale para cada envelope novo da EnspaceSign; um envelope já enviado mantém o que tinha no envio. | Trocar o prazo de 7 para 15 dias não muda o prazo do envelope ENV-412, enviado antes. | Obrigatório |

## Card e página da EnspaceSign (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | A seção "Assinatura eletrônica" deve mostrar a EnspaceSign como 1º card, com o selo "Pronto para usar", em cada workspace, sem passo de configuração. | Workspace novo abre Apps com a EnspaceSign em 1º lugar e "Pronto para usar"; os 5 provedores externos vêm depois, como hoje. | Essencial | Obrigatório |
| RF002 | O card da EnspaceSign deve ter a descrição "Assinatura do próprio ENSPACE, sem conta em outro serviço." e o botão "Ver detalhes", que abre a página da EnspaceSign. | Clicar em "Ver detalhes" abre a página com a aba "Padrão dos envelopes". | Essencial | Obrigatório |
| RF003 | O cabeçalho da página deve mostrar o nome "EnspaceSign", o selo "Pronto para usar", a descrição e as marcas "Incluída no plano" e "Sem credencial", sem a etapa de credencial que os provedores externos têm. | A página não tem campo, botão nem etapa de credencial. | Essencial | Obrigatório |
| RF004 | A página deve ter as abas "Padrão dos envelopes", "Prova e validade" e "Uso", nesta ordem. | Clicar em cada aba troca o conteúdo sem sair da página. | Essencial | Obrigatório |

## Padrão dos envelopes (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF005 | A aba deve ter "Verificação de quem assina", uma lista de caixas de marcar com "Código por e-mail", "Código por SMS", "Código por WhatsApp" e "Somente o link do e-mail", que segue a RN905. | Marcar "Somente o link do e-mail" desmarca os 3 códigos; marcar um código desmarca o link. | Essencial | Obrigatório |
| RF006 | O padrão inicial de "Verificação de quem assina" deve ser "Código por e-mail". | Workspace novo abre a aba com só "Código por e-mail" marcado. | Essencial | Obrigatório |
| RF007 | A aba deve ter "Prazo para assinar", com as opções 3, 7, 15 e 30 dias e 7 dias como padrão inicial. | Workspace novo mostra "7 dias". | Essencial | Obrigatório |
| RF008 | A aba deve ter a chave "Enviar lembretes a quem ainda não assinou", ligada como padrão inicial, que, ligada, mostra o intervalo "A cada 1 dia", "A cada 2 dias" ou "A cada 3 dias", com 2 dias como padrão inicial. | Desligar a chave esconde o intervalo. | Importante | Obrigatório |
| RF009 | A aba deve ter a chave "Pausar o envelope quando alguém recusar", ligada como padrão inicial. | A chave aparece ligada num workspace novo. | Importante | Desejável |
| RF010 | A aba deve ter a chave "Pedir o CPF de quem assina", ligada como padrão inicial, com a ajuda "O CPF sai no certificado de conclusão. Quem assina fora do Brasil pode deixar em branco." | A chave aparece ligada, com a ajuda abaixo. | Importante | Obrigatório |
| RF011 | Ao lado do formulário, "Nível com este padrão" deve mostrar o nível da assinatura (RN901) que a verificação marcada dá, atualizado a cada mudança. | Marcar "Somente o link do e-mail" troca o nível de Avançada para Simples. | Importante | Obrigatório |
| RF012 | O botão "Salvar" deve ficar desabilitado até haver mudança na aba e, ao salvar, gravar o padrão conforme a RN001. | Abrir a aba sem mexer mostra "Salvar" desabilitado; mudar o prazo habilita o botão; salvar mostra "Alterações salvas". | Essencial | Obrigatório |

## Prova e validade (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF013 | A aba deve mostrar, logo abaixo das abas e na largura da página, o aviso "Documentos que pedem certificado ICP-Brasil", com o texto que manda enviar esses documentos pela Certisign. | O aviso fica acima das seções da aba. | Importante | Obrigatório |
| RF014 | A aba deve ter a seção "O que o ENSPACE guarda de cada envelope", com os 6 itens do protótipo: Documento congelado, Impressão digital do arquivo, Identidade confirmada, Hora e IP do servidor, Selo do ENSPACE e Somente leitura. | Os 6 itens aparecem, cada um com título e texto. | Importante | Obrigatório |
| RF015 | A aba deve ter a seção "Validade", com o texto das leis que a assinatura avançada atende no Brasil e nos EUA. | A seção cita a MP 2.200-2/2001, a Lei 14.063/2020, o ESIGN Act e a UETA. | Importante | Obrigatório |

## Uso (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF016 | A aba deve ter a seção "Onde usar a EnspaceSign", com o cartão "Envelope avulso", que abre o Novo envelope em Módulos › Assinaturas, e o cartão "Nó do Spaceflow", que abre Spaceflows. | Clicar em "Envelope avulso" abre o modal "Novo envelope" com a EnspaceSign escolhida. | Desejável | Desejável |
| RF017 | A aba deve ter a seção "Envelopes neste mês", com a contagem de envelopes da EnspaceSign do workspace no mês corrente em "Concluídos", "Aguardando" e "Recusados". | Workspace com 38 envelopes concluídos em dezembro mostra 38 em "Concluídos". | Desejável | Desejável |

## Provedor no módulo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF018 | O módulo de assinaturas deve aceitar envelope da EnspaceSign sem credencial; a exigência de credencial continua para os 5 provedores externos. | Criar envelope da EnspaceSign sem credencial dá certo; criar envelope da ClickSign sem credencial continua recusado. | Essencial | Obrigatório |
| RF019 | O filtro "Provedor" da lista de envelopes deve ter a opção "EnspaceSign". | Filtrar por EnspaceSign mostra só os envelopes dela. | Essencial | Obrigatório |
| RF020 | A tarefa Integração do fluxo da categoria deve continuar com os 5 provedores externos, sem a EnspaceSign. | A lista de provedores da tarefa Integração não mostra a EnspaceSign. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI001 | Registro de provedores do módulo de assinaturas | Deve ter a EnspaceSign como 6º provedor, com o slug <a definir>, sem credencial e sem webhook de provedor externo. | Obrigatório |
| RI002 | Padrão dos envelopes da EnspaceSign, por workspace | Deve guardar a verificação padrão (lista de canais), o prazo em dias, os lembretes (ligado e intervalo em dias), "pausar na recusa" e "pedir CPF". Rota <a definir>. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P001 | Com "Pausar o envelope quando alguém recusar" desligada, o que acontece na recusa: os outros participantes continuam podendo assinar? | Produtos | RF009 e a recusa da página de quem assina, que hoje para o envelope |
| S001 | Quem pode alterar o padrão é quem já pode alterar as integrações do workspace. | Produtos confirma | A permissão da aba "Padrão dos envelopes" |
