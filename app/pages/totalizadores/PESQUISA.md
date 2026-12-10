# Totalizadores: pesquisa

17 produtos, em 2026-12-10. O relatório inteiro, com a fonte de cada afirmação, está em
[`pesquisa/relatorio.md`](pesquisa/relatorio.md), e as anotações por tema em [`pesquisa/anotacoes/`](pesquisa/anotacoes/).

**Explorados por dentro:**
- **ClickUp**, com a conta da redatora:
  - o cálculo de coluna da List pede o plano Business;
  - o Board não tem cálculo, só a contagem de tarefas.
- **Notion**, com a conta da redatora:
  - na tabela, o cálculo fica no rodapé de cada coluna;
  - no Board, 1 cálculo vale para todas as colunas e aparece no topo, no lugar da contagem.

| Print | O que mostra |
|---|---|
| [ref-clickup-01](evidencias/ref-clickup-01-calculo-pede-business.jpg) | "Calcular" da List pede o plano Business |
| [ref-clickup-02](evidencias/ref-clickup-02-menu-da-raia-sem-calculo.jpg) | o menu da coluna do Board sem cálculo |
| [ref-clickup-03](evidencias/ref-clickup-03-opcoes-do-quadro-sem-calculo.jpg) | as opções do Board sem cálculo |
| [ref-notion-01](evidencias/ref-notion-01-soma-no-rodape-da-tabela.jpg) | "SUM 24800" no rodapé da coluna Valor |
| [ref-notion-02](evidencias/ref-notion-02-soma-no-cabecalho-de-todas-as-raias.jpg) | a soma no topo de todas as colunas do Board |

**Lidos pela documentação e pelo código aberto:**
- Monday, Pipefy e Twenty (os outros 3 obrigatórios);
- Airtable, SmartSuite, Baserow, NocoDB, Attio, HubSpot, Smartsheet, Asana, Jira, Linear, Trello e GitHub Projects.

| Produto | Tabela | Kanban |
|---|---|---|
| ClickUp | rodapé por coluna (plano Business) | só contagem |
| Notion | rodapé por coluna | 1 cálculo para todas as colunas, no topo |
| Monday | rodapé por grupo | só contagem; o CRM soma por etapa |
| Pipefy | não tem; só relatório | só contagem; soma pedida desde 2021 |
| Twenty | rodapé fixo, 12 operações, subtotal por grupo | 1 campo e 1 operação para o quadro, no topo |
| Airtable | barra de resumo, subtotal por grupo | só contagem |
| NocoDB | rodapé por coluna | "Summarize": 1 por quadro, no pé de cada coluna |
| HubSpot | não tem; cartões de métrica | até 3 métricas por etapa |
| Jira | não tem | só contagem; soma de pontos pedida desde 2015 |
| Linear | soma no cabeçalho do grupo | soma de estimativa no topo |
| GitHub Projects | soma no cabeçalho do grupo | soma no topo da coluna |

## O padrão que todos seguem

1. **O total é da visualização,** não da pessoa nem do campo.
2. **O total segue o filtro e a busca, em todas as páginas.** Quem pagina calcula no banco, numa consulta à parte.
3. **O tipo do campo decide o menu:**
   - número: Soma, Média, Mínimo e Máximo;
   - todo campo: contagens;
   - "Nenhum" desliga.
4. **Na tabela, 1 cálculo por coluna,** escolhido no próprio rodapé.
5. **No kanban, a contagem de cartões é o mínimo.** Onde há soma, o mesmo campo e a mesma operação valem para todas as
   colunas.
6. **O valor herda o formato do campo** (moeda, casas, percentual).

## O que nenhum deles faz

| Ninguém faz | Como o protótipo usa |
|---|---|
| Cálculo diferente em cada coluna do kanban | o ENSPACE antigo fazia, e é a fonte da confusão; a proposta tira |
| Dizer sobre quantos itens o total foi calculado | o rodapé mostra quantas linhas passam no filtro, e a dica da média diz quantos valores entraram |
| Regra pública para total com permissão por campo | a proposta escreve a regra: campo que a pessoa não lê não entra no menu nem no total |
| Total igual no celular | fica para depois, como pergunta |
