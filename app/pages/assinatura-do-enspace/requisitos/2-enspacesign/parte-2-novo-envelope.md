# 2. Novo envelope

**Objetivo:** quem envia cria um envelope da EnspaceSign, escolhe como cada pessoa confirma a identidade, vê ao vivo se o nível atende o tipo de documento e envia na hora, sem rascunho intermediário.

**Depende de:** 1. Provedor no workspace.

**Onde vale:** Módulos › Assinaturas › "Novo envelope", nas abas Envelope e Participantes e no rodapé do modal.

**Protótipo:** https://pernalombr4.github.io/prototipos/assinatura-do-enspace/ ("Ir para" › "Novo envelope com a EnspaceSign").

## Aba Envelope (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | O campo "Provedor" deve ter a EnspaceSign como 1ª opção e já escolhida ao abrir o modal. | Abrir "Novo envelope" mostra "EnspaceSign" em Provedor. | Importante | Desejável |
| RF102 | Com a EnspaceSign, o campo "Credencial" deve ficar desabilitado, sem obrigatoriedade, com a ajuda "A EnspaceSign não pede credencial." | Trocar para ClickSign habilita Credencial e o torna obrigatório; voltar para EnspaceSign desabilita. | Essencial | Obrigatório |
| RF103 | Com a EnspaceSign, o subtítulo do modal deve ser "Com a EnspaceSign, o envelope sai assim que você clicar em Enviar." | Com ClickSign, o subtítulo volta ao texto de hoje sobre o rascunho. | Importante | Obrigatório |
| RF104 | Com a EnspaceSign, a aba deve ter "Tipo de documento", com os 6 tipos da RN902, "Contrato comercial" como padrão e a ajuda "Define o nível mínimo que a lei pede." | A lista mostra os 6 tipos na ordem da RN902. | Essencial | Obrigatório |
| RF105 | Com a EnspaceSign, a aba deve ter "Prazo para assinar", com 3, 7, 15 e 30 dias, no lugar de "Expira em", e vir com o prazo do padrão da página da EnspaceSign. | Com o padrão em 15 dias, o modal abre com "15 dias". | Essencial | Obrigatório |

## Aba Participantes (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF106 | Com a EnspaceSign, a tabela de participantes deve ter a coluna "Verificação", de escolha múltipla entre os canais da RN905. | A coluna não aparece com os provedores externos. | Essencial | Obrigatório |
| RF107 | Cada participante novo deve vir com a verificação do padrão da página da EnspaceSign. | Com o padrão "Código por e-mail", "Adicionar participante" cria a linha com "Código por e-mail". | Essencial | Obrigatório |
| RF108 | Ao marcar um canal na coluna "Verificação", a linha deve seguir a RN905. | Marcar "Somente o link do e-mail" deixa só o link; desmarcar o último código volta ao link. | Essencial | Obrigatório |
| RF109 | Na linha de participante com o papel Observador, a coluna "Verificação" deve ficar desabilitada (RN907). | Trocar o papel para Observador desabilita a escolha. | Importante | Obrigatório |
| RF110 | Na linha com "Código por SMS" ou "Código por WhatsApp", a tabela deve mostrar o campo "Celular" (RN906). | Marcar "Código por WhatsApp" mostra o campo Celular na linha. | Essencial | Obrigatório |
| RF111 | Se o campo "Celular" está vazio, a linha deve mostrar "Informe o celular para enviar o código." | O aviso some ao preencher o celular. | Importante | Obrigatório |

## Nível da assinatura (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF112 | Com a EnspaceSign, o rodapé do modal deve mostrar "Nível da assinatura" com os 3 degraus ("Simples", "Avançada" e "Qualificada (ICP-Brasil)"), o nível do envelope (RN901) aceso e o mínimo do tipo de documento (RN902) marcado, atualizado a cada mudança de tipo, papel ou verificação. | Procuração com 2 pessoas com código mostra "Avançada" acesa. | Essencial | Obrigatório |
| RF113 | Quando o tipo de documento pede assinatura qualificada (RN904), o rodapé deve mostrar o aviso vermelho "<tipo> pede assinatura qualificada, com certificado ICP-Brasil. A EnspaceSign não emite esse certificado." com o botão "Usar a Certisign". | Exemplo: tipo "Escritura ou contrato de imóvel" mostra o aviso. | Essencial | Obrigatório |
| RF114 | "Usar a Certisign" deve trocar o provedor para Certisign e abrir a aba Envelope. | Depois do clique, Provedor mostra Certisign, e o aviso some. | Importante | Obrigatório |
| RF115 | Quando o tipo pede assinatura avançada e o nível do envelope é "Simples", o rodapé deve mostrar o aviso amarelo "<tipo> pede assinatura avançada. Escolha pelo menos 1 verificação para cada pessoa." com o botão "Exigir código por e-mail de todos". | Exemplo: procuração com 1 pessoa só com o link mostra o aviso. | Essencial | Obrigatório |
| RF116 | "Exigir código por e-mail de todos" deve trocar o link por "Código por e-mail" em cada participante que assina e estava só com o link. | Depois do clique, o nível vai para "Avançada", e o aviso some. | Importante | Obrigatório |

## Enviar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF117 | O botão "Enviar para assinatura" deve ficar desabilitado enquanto faltar uma destas condições: título preenchido, pelo menos 1 arquivo, cada participante com nome e e-mail válido, o celular da RN906 e o nível da RN903. | Exemplo: procuração com alguém só com o link deixa o botão desabilitado. | Essencial | Obrigatório |
| RF118 | Com a EnspaceSign, "Enviar para assinatura" deve criar o envelope com o status "Aguardando assinaturas" e enviar o link aos participantes da 1ª ordem, sem passar pelo rascunho. | O envelope aparece na lista como "Aguardando assinaturas", e o toast diz "Envelope enviado" e "2 pessoas receberam o link por e-mail." | Essencial | Obrigatório |
| RF119 | O botão "Salvar rascunho" deve continuar como hoje, para cada provedor. | Com a EnspaceSign, "Salvar rascunho" continua no rodapé e faz o mesmo que faz hoje com os outros provedores. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI101 | Criação do envelope da EnspaceSign | Deve receber o tipo de documento, o prazo em dias e, por participante, a verificação (lista de canais) e o celular. Rota e nomes dos campos <a definir>. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | "Tipo de documento" aparece também com os provedores externos? No protótipo, o campo fica visível com cada provedor, mas só a EnspaceSign usa o mínimo do tipo. | Produtos | RF104 passa a valer para os 6 provedores |
