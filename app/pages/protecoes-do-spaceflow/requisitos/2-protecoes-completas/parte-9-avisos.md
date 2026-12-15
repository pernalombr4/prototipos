# 9. Avisos: quem recebe, quando e o que gera aviso

**Objetivo:** quem configura o fluxo escolhe as pessoas e os cargos que recebem os avisos das proteções, a frequência do aviso e os eventos que geram aviso.

**Onde vale:** o grupo Avisos da aba Proteções; o e-mail e o sino de notificações de quem recebe e dos admins do workspace.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "Completa" na barra de baixo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN013 | O limite definido no fluxo (limite por período, teto de en-credits por execução e por dia) avisa quem está em "Quem recebe". O limite do workspace ou do plano (cota de en-credits, filas por workspace do motor) avisa os admins do workspace. | O teto de IA do fluxo avisa a Coordenação Jurídica escolhida em "Quem recebe"; a cota de en-credits do plano avisa os admins. | Desejável |

## Quem recebe, quando e o quê (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF070 | Na versão completa, com o aviso ligado, o grupo deve ter "Quem recebe", com pessoas e cargos do workspace, o dono atual marcado "(dono do fluxo)" (RN012) e a ajuda do protótipo, que sugere incluir um cargo. | A lista separa Pessoas e Cargos; depois de transferir o fluxo, a marca passa para o novo dono. | Importante | Desejável |
| RF071 | O grupo deve ter "Quando avisar" com "Na hora", "Resumo a cada hora" e "Resumo diário". | "Resumo diário" manda 1 aviso por dia, às 8h, só quando algo aconteceu. | Importante | Desejável |
| RF072 | O grupo deve ter "O que gera aviso", com escolha múltipla entre: disparo segurado, retido ou ignorado; fluxo pausado; cadeia de disparos interrompida; teto de IA atingido. | Marcar só "Fluxo pausado" gera aviso só da pausa. | Importante | Desejável |
| RF073 | Se a regra de aviso está ligada com a lista de destinatários vazia, o sistema deve mostrar "Escolha ao menos uma pessoa ou um cargo." e desabilitar "Salvar". | Tirar o dono da lista bloqueia o salvar. | Importante | Desejável |
| RF092 | Enquanto o fluxo retém o excesso (destino Reter ou teto de IA com aprovação), "Disparo segurado, retido ou ignorado" deve vir marcado em "O que gera aviso". | Trocar o destino do excesso para Reter marca o evento, se estava desmarcado. | Importante | Desejável |
| RF093 | Se "Quem recebe" tem só destinatários sem permissão de editar o fluxo (RN008), o sistema deve mostrar "Ninguém nesta lista pode liberar execuções retidas. Inclua quem edita o fluxo." e desabilitar "Salvar". | Lista só com Beatriz, que só vê o fluxo: a mensagem aparece e "Salvar" fica desabilitado. | Importante | Desejável |
| RF094 | A 1ª execução retida de um fluxo deve gerar aviso na hora; as seguintes entram na frequência de "Quando avisar". O aviso diz o limite que reteve, quantas execuções estão retidas e quando a mais antiga expira, e leva ao filtro Retida da aba Execuções. | Com "Resumo diário", a 1ª Retida avisa na hora, e as outras 4 entram no resumo das 8h. | Importante | Desejável |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI008 | Aviso da Retida e lembrete de expiração | Deve usar o sino e o envio de e-mail do workspace; formato <a definir>. | Desejável |
