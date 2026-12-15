# 10. Dono do fluxo e saída do membro

**Objetivo:** cada fluxo tem 1 dono, que recebe os avisos e pode ser trocado por quem edita o fluxo. Quando o dono sai do workspace, o fluxo segue rodando e ganha outro dono, sem perder as execuções retidas.

**Depende de:** 9. Avisos: quem recebe, quando e o que gera aviso.

**Onde vale:** o grupo Avisos da aba Proteções; a remoção de membro em Gestão de Membros; as configurações do workspace.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "Completa" na barra de baixo, aba Proteções, grupo Avisos. A remoção de membro e as configurações do workspace não têm protótipo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN015 | O admin do workspace define 1 responsável padrão dos fluxos, que herda o fluxo que fica sem dono. | Responsável padrão: Rafael. O dono de 3 fluxos sai sem indicar ninguém: Rafael vira dono dos 3. | Desejável |
| RN016 | A saída do dono do workspace não para o fluxo: o fluxo segue rodando, as Retidas ficam no fluxo e o membro sai de toda lista "Quem recebe". O dono passa para quem o admin escolher na remoção; sem escolha, para o responsável padrão (RN015); sem responsável padrão, para o admin que removeu o membro. | Marina sai sem indicação e sem responsável padrão: o admin que a removeu vira dono dos fluxos dela. | Desejável |

## Dono do fluxo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF095 | O grupo Avisos deve mostrar "Dono do fluxo", com o nome do dono atual (RN012), a ajuda do protótipo e o botão "Transferir". | O fluxo criado por Marina mostra "Marina Okada" e "Transferir". | Importante | Desejável |
| RF096 | "Transferir" deve abrir um modal com os membros que podem editar o fluxo (RN008). Confirmar troca o dono, põe o novo dono em "Quem recebe" no lugar do anterior e mostra o toast do protótipo. | Transferir para Rafael: o grupo mostra "Rafael Antunes", e "Quem recebe" marca Rafael "(dono do fluxo)". | Importante | Desejável |
| RF097 | Quem passa a ser dono deve receber aviso por e-mail e no sino, com o nome do fluxo e quantas execuções retidas o fluxo tem. | Rafael recebe "Você agora é dono do fluxo Responder ofício recebido. 2 execuções retidas esperam decisão." | Importante | Desejável |

## Saída do membro (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF098 | Ao remover um membro que é dono de fluxos, a Gestão de Membros deve listar esses fluxos, com as retidas de cada um, e pedir o novo dono. | Remover Marina mostra os 3 fluxos dela e o campo do novo dono. | Importante | Desejável |
| RF099 | Sem novo dono escolhido na remoção, o sistema deve passar os fluxos ao responsável padrão e, sem responsável padrão, ao admin que removeu o membro (RN016). | Sem responsável padrão, o admin que removeu Marina vira dono dos 3 fluxos e recebe o aviso de RF097. | Importante | Desejável |
| RF100 | As configurações do workspace devem ter "Responsável padrão dos fluxos", com os membros do workspace, que só o admin altera (RN015). | Um membro que não é admin vê o campo sem poder alterar. | Importante | Desejável |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI009 | Transferir o dono do fluxo | <a definir>: rota, método e resposta. | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P14 | Onde fica "Responsável padrão dos fluxos"? Suposição S14: Configurações › Sistema. | produto | O lugar do campo de RF100. |
| P15 | O fluxo roda com a identidade do dono? Se um nó usa integração autenticada pelo dono, a transferência pode quebrar o fluxo. | dev do back | Com a identidade do dono, "Transferir" pede conferir as integrações do fluxo. |
