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
| A estratégia mora na ação de atribuir | "Atribuir a" do nó ganha a seção "Grupos", e "Como equilibrar" aparece logo abaixo |
| Rodízio, sorteio e menor carga | 2 modos: "Só estas tarefas" (rodízio sorteado) e "Somando as tarefas pendentes" (menor carga, empate sorteado) |
| Grupo vivo, não lista copiada | o nó guarda o grupo; quem é membro se lê na hora |
| Reserva quando ninguém é elegível | o "Responsável alternativo" que o nó já tem |
| Ninguém tem prévia, contador nem desfazer | janela Distribuir com prévia por membro e "Sortear de novo"; painel "Distribuição deste nó" com a rodada e quanto cada um recebeu; "Desfazer" no aviso |
| Volume alto (HubSpot e Twenty processam 1 por vez) | anotado para o dev: o lote sai numa operação só |

## Limites

- Tudo vem da documentação, de fórum oficial e, no Twenty, do código; nenhum print de tela dos concorrentes.
- Salesforce e Asana ficaram com lacunas de leitura (detalhes no relatório).
