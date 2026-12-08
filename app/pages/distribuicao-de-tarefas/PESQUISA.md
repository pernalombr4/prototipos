# Distribuição de tarefas por grupo: pesquisa

Relatório completo no repositório de pesquisa:
`pesquisa-de-mercado/runs/2026-12-07-distribuicao-de-tarefas-por-grupo/RELATORIO.md`.

- **Pergunta:** como 12 produtos atribuem trabalho a um membro de um time de forma automática (rodízio, sorteio, menor
  carga), pelo botão em registros que já existem e pela automação que cria o registro.
- **Recorte:** Notion, Twenty, ClickUp, monday.com e Pipefy (obrigatórios), mais HubSpot, Zendesk, Freshdesk, Salesforce,
  Jira Service Management, Asana e Pipedrive. Documentação pública, fórum oficial e código aberto (Twenty), lidos em
  2026-12-07.
- **Sem uso por dentro:** nenhuma conta criada nem usada; a redatora não liberou conta nesta rodada. ClickUp e HubSpot,
  os mais próximos, ficam pendentes.

## Resumo

- 10 dos 12 têm atribuição automática entre membros de um time, quase sempre como ação de automação ou propriedade da
  fila. Notion não tem.
- Rodízio em ordem fixa é o mais comum. Sorteio aparece em 5 (ClickUp, Pipefy, HubSpot, Jira, Twenty). Menor carga em 6.
- O pedido do ENSPACE (sorteado e com diferença máxima de 1) é o "Balanced workload" do Jira: vai para quem tem menos, e
  o empate se sorteia.

## O padrão

1. A distribuição é uma escolha dentro da ação de atribuir, ao lado do campo responsável (ClickUp, Asana, Jira, Pipefy,
   HubSpot).
2. Vocabulário: "taking turns" ou "round robin", "random", "load balanced" ou "balanced workload".
3. O rodízio guarda a vez por regra, não por pessoa.
4. Ausência se resolve pelo status da pessoa (working status, Away, OOO, online).
5. Sem ninguém elegível, o registro fica sem dono; o HubSpot tem um reserva.
6. O gatilho é sempre "registro novo". Distribuir o que já existe é contorno.

## O que ninguém faz

1. Botão "distribuir as selecionadas entre o grupo" na lista.
2. Prévia antes de confirmar: quantas cada membro recebe e quem ficou de fora.
3. Garantia escrita de diferença máxima de 1.
4. Contador por membro na tela da regra.
5. Desfazer a distribuição de um lote.

## O que serve ao protótipo

| Da pesquisa | No protótipo |
|---|---|
| A estratégia mora na ação de atribuir | "Atribuir a" do nó escolhe entre "Um responsável definido" e "Um membro sorteado de um grupo"; com grupo, "Critério do sorteio" logo abaixo (rodada 2) |
| Rodízio, sorteio e menor carga | 2 critérios: "Revezamento" (ordem sorteada) e "Menos tarefas pendentes" (empate sorteado) (rodada 2) |
| Grupo vivo, não lista copiada | o nó guarda o grupo; quem é membro se lê na hora |
| Reserva quando ninguém é elegível | o "Responsável alternativo" que o nó já tem |
| Ninguém tem prévia, contador nem desfazer | janela Distribuir com prévia por membro e "Sortear de novo"; "Desfazer" no aviso. O painel por membro no nó saiu na rodada 2: configuração não mostra execução |
| Volume alto (HubSpot e Twenty processam 1 por vez) | anotado para o dev: o lote sai numa operação só |

## Complemento de 2026-12-08: pessoa ou grupo, como a tela pergunta

Fonte: `pesquisa-de-mercado\runs\2026-12-07-distribuicao-de-tarefas-por-grupo\COMPLEMENTO.md`, só ajuda pública.

| Produto | Desenho | A escolha | O método |
|---|---|---|---|
| Jira, "Assign work item" | escolha antes | "Specify user", "Smart value", "User in a group", "User in a role" e outras | "Round-robin", "Random", "Balanced workload" |
| HubSpot, "Rotate record to owner" | ação própria; dentro, escolha antes | "Rotate between": "Specific users" ou "Teams" | "Round Robin", "Random", "Load Balanced" |
| Pipedrive, "Automatic assignment" | escolha antes | tipo de responsável: usuário, time, dono | time já é rodízio |
| ClickUp, "Update assignees" | lista mista, com campo de método abaixo | pessoas, "Teams" e agentes juntos | "Assign to": "Everyone selected", "One person, taking turns", "One person, at random" |
| monday, Pipefy | ação própria de rodízio | a ação já é o rodízio | só rodízio (monday); "uniform" ou "random" (Pipefy) |

- Em todos, "quem recebe" e "como escolher" são campos separados.
- Onde distribuir é opção da ação de atribuir (Jira, HubSpot), o tipo vem primeiro e só o tipo grupo mostra o método.
- O ClickUp mistura pessoas e times porque a tarefa dele aceita vários responsáveis; a do ENSPACE tem 1.

## Limites

- Tudo vem da documentação, de fórum oficial e, no Twenty, do código; nenhum print de tela dos concorrentes.
- Salesforce e Asana ficaram com lacunas de leitura (detalhes no relatório).
