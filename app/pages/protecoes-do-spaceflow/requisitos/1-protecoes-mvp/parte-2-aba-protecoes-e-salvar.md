# 2. Aba Proteções e salvar

**Objetivo:** quem pode editar o fluxo abre a aba Proteções no editor, vê as regras em grupos, uma por linha, e salva as alterações, que valem a partir da próxima execução e não criam versão nova. Cada proteção começa com o valor inicial da tabela abaixo.

**Onde vale:** o editor do fluxo (Configurações › Estrutura › Spaceflow › um fluxo, `/workspaces/<ws>/settings/data/workflows/<id>`), na aba Proteções.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "MVP" na barra de baixo. O cenário "Sem permissão" mostra a aba em somente leitura, e "Erro ao salvar", a gravação recusada.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Valor inicial de cada proteção (RN006)**

| Linha | Proteção | Fluxo criado depois da funcionalidade | Fluxo que já existia |
|---|---|---|---|
| 1 | Limitar execuções | ligada, 60 por minuto | desligada |
| 3 | Limitar execuções em andamento | ligada, 10 | desligada |
| 4 | Ignorar mudanças feitas por fluxos (Ações de Itens) e Ignorar e-mails enviados por fluxos (E-mail recebido) | ligada | ligada |
| 5 | Parar a cadeia de disparos | ligada, 10 níveis | ligada, 10 níveis |
| 6 | Pausar depois de erros seguidos | ligada, 3 erros | desligada |
| 7 | Avisar o dono do fluxo | ligada | ligada |

## Aba e grupos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | O editor do fluxo deve mostrar a aba "Proteções" logo depois da aba "Execuções". | A ordem das abas é Editor, Execuções, Proteções, Versões, Comentários, Logs. | Essencial | Obrigatório |
| RF002 | A aba deve abrir com o título "Proteções" e a frase "Regras que limitam quanto este fluxo roda. Valem a partir da próxima execução e não criam versão nova." | Os 2 textos aparecem no topo da aba. | Essencial | Obrigatório |
| RF006 | A aba deve agrupar as proteções em grupos, com título e frase de explicação acima e as regras numa lista, uma por linha. | O MVP mostra 5 grupos: Volume de disparos, Execuções ao mesmo tempo, Repetição sem fim, Tempo e erros, Avisos. | Essencial | Obrigatório |
| RF007 | Cada regra deve ocupar uma linha do grupo, com o rótulo e 1 frase de ajuda à esquerda e o controle à direita. | "Limitar execuções" mostra à direita o número, o período e a chave, na mesma linha. | Essencial | Obrigatório |
| RF008 | Os campos de uma regra com chave devem aparecer à esquerda da chave só com a chave ligada. | Desligar "Limitar execuções em andamento" esconde o número e deixa só a chave. | Essencial | Obrigatório |

## Topo e salvar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF009 | O topo da aba deve ficar fixo ao rolar, com "Restaurar recomendadas" e o botão "Salvar" à vista do começo ao fim da aba. | Rolar até Avisos mantém "Salvar" no topo; sem alteração, o botão fica desabilitado. | Essencial | Obrigatório |
| RF086 | O topo deve mostrar ao lado de "Salvar" o estado das alterações: "Tudo salvo", "<N> alterações não salvas" ou "Corrija <N> campos para salvar". | Mudar 60 para 30 troca "Tudo salvo" por "1 alteração não salva". | Essencial | Obrigatório |
| RF087 | O botão "Descartar" deve aparecer no topo só enquanto houver alteração não salva. | Sem alteração, o topo mostra só "Restaurar recomendadas" e "Salvar". | Essencial | Obrigatório |
| RF010 | Quando o membro clica em "Salvar", o sistema deve gravar as proteções e mostrar o aviso "Proteções salvas" com "Valem a partir da próxima execução.", conforme RN001. | Depois de salvar, a barra some e a versão do fluxo continua a mesma. | Essencial | Obrigatório |
| RF011 | Quando o membro clica em "Descartar", o sistema deve voltar cada campo da aba ao último valor salvo. | Mudar 60 para 30 e descartar mostra 60 de novo. | Essencial | Obrigatório |
| RF012 | Se um número de regra ligada está vazio ou fora da faixa da regra, o sistema deve mostrar sob o campo "Informe um número inteiro de <mínimo> a <máximo>." e desabilitar "Salvar". | Exemplo: limite por minuto vazio mostra a mensagem, e a barra diz "Corrija 1 campo para salvar". | Essencial | Obrigatório |
| RF013 | Se a gravação falha, o sistema deve manter os campos como estão e mostrar o aviso "Não foi possível salvar as proteções" com "Suas alterações continuam na tela. Tente de novo." | Com a gravação recusada, os valores digitados continuam na tela. | Essencial | Obrigatório |
| RF085 | Enquanto houver alteração não salva na aba Proteções, trocar para outra aba do editor e voltar deve manter a alteração e o estado do topo. | Mudar 60 para 30, abrir Execuções e voltar: o campo mostra 30 e o topo "1 alteração não salva". | Essencial | Obrigatório |

## Permissão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF014 | Enquanto o membro não tiver permissão de editar o fluxo (RN008), a aba deve mostrar "Somente leitura" com "Somente quem pode editar este fluxo altera as proteções." e cada campo desabilitado. | Membro com acesso de leitura não consegue mudar nenhuma chave nem número. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI001 | `Workflow.settings` (hoje objeto livre no schema) | Deve guardar as proteções em `settings.protections`, no formato <a definir>; o protótipo traz um modelo do formato, com um campo por regra da aba. | Obrigatório |

## Restrição e transição (RS, RT)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RS002 | Cada texto da aba deve existir em português, inglês e espanhol. Imposta por: spec dos protótipos, regra 35. | Trocar o idioma troca todos os textos da aba. | Essencial | Obrigatório |
| RT001 | Até a primeira gravação das proteções de um fluxo que já existia, o fluxo deve seguir a coluna "Fluxo que já existia" da RN006. Critério de fim: o fluxo é salvo com as proteções. | Fluxo antigo, sem salvar a aba, continua sem limite de execuções ao mesmo tempo. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P2 | Quais as faixas de cada número (mínimo e máximo)? O protótipo usa: limite de execuções 1 a 10.000; ao mesmo tempo 1 a 500; tempo 1 a 999 na unidade escolhida; cadeia 2 a 50; erros 1 a 100; en-credits 1 a 100.000. | produto e time técnico | O texto de RF012 e a validação. |
| P12 | Sair do editor com alteração não salva na aba Proteções mostra o mesmo aviso que o editor já mostra para o canvas? | produto | Novo RF de aviso ao sair da página. |
| S1 | As proteções são guardadas em `Workflow.settings`, que já existe como objeto livre no schema do SDK. | time técnico confirma o lugar | RI001. |
| S2 | A mudança das proteções é registrada nos Logs do workspace, como as outras mudanças de configuração. | time técnico confirma | Novo RF de auditoria. |
