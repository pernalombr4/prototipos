# 1. Permissões no cargo

**Objetivo:** o owner marca no cargo quem vê o timesheet da equipe e quem registra tempo por outras pessoas, e o back
confere as 2 permissões em cada leitura e gravação.

**Onde vale:** a tela do cargo, em Gestão de Membros; as rotas de leitura e gravação de lançamento de tempo.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. O protótipo não tem a tela do cargo: o "Papel" da
barra de baixo simula o cargo com as 2 permissões ("Cargo com as permissões novas") e sem elas ("Membro sem as
permissões").

## Tela do cargo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF350 | A tela do cargo deve oferecer a permissão "Ver o timesheet da equipe", que dá o acesso da RN440. | Exemplo: cargo "Coordenação" com a permissão marcada e salvo; Eduardo, com esse cargo, abre a aba "Timesheet da equipe" e vê a tabela. | Essencial | Obrigatório |
| RF351 | A tela do cargo deve oferecer a permissão "Registrar tempo por outras pessoas", que dá o acesso da RN441. | Exemplo: cargo "Coordenação" com a permissão marcada e salvo; Eduardo vê o campo "Registrar para" no timer do topo. | Essencial | Obrigatório |
| RF352 | O sistema deve dar ao owner as 2 permissões, sem cargo (RN442). | Bruna, owner, sem cargo marcado, abre a equipe e vê "Registrar para". | Essencial | Obrigatório |

## Conferência no back (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF353 | Se quem pede o timesheet de outra pessoa não cumpre a RN440, o back deve recusar a leitura com 403. | Exemplo: Caio, sem a permissão, pede pela API o tempo de Débora na semana; a resposta é 403, sem dado. | Essencial | Obrigatório |
| RF354 | Se quem grava, edita ou exclui um lançamento de outra pessoa não cumpre a RN441, o back deve recusar com 403, sem alterar nada. | Exemplo: Caio, sem a permissão, envia pela API um lançamento de 1h para Eduardo; a resposta é 403, e o timesheet de Eduardo fica como estava. | Essencial | Obrigatório |
| RF355 | O back deve aceitar o lançamento de quem grava para si mesmo sem conferir as 2 permissões. | Caio, sem as permissões, grava 1h para si; a gravação passa. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI350 | Catálogo de permissões do cargo | Deve aceitar gravar no cargo as 2 referências novas, com a chave <a definir> no padrão das tarefas rápidas (`tasks::quick::<ação>`). | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S2 | As 2 permissões entram no grupo de Tarefas da tela do cargo, ao lado de Tarefas rápidas e Tarefas agendadas, cada uma com 1 caixa. A ajuda de cada uma fica <a definir>. | Produtos | Lugar e texto de ajuda na tela do cargo |
