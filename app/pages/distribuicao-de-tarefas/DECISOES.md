# Distribuição de tarefas por grupo: decisões

## Rodada 1 · 2026-12-07

- **Pedido (literal):** "use /prototipo e /investigar-codigo pra trazer uma sugestao. se eu validar voce aplica" e, depois
  da sugestão, "Sim, aplique".
- **Fronteira:** muda o "Atribuir a" do nó de tarefa do Spaceflow, o selo no nó, a barra e a seleção das Tarefas Rápidas e
  a janela nova Distribuir; não muda a casca, o resto do modal do nó, o quadro, a tabela nem o rodapé.

### A proposta em 1 parágrafo

Uma regra de distribuição, usada em 2 lugares. No nó de tarefa do Spaceflow, o "Atribuir a" passa a listar também os
grupos de membros; escolhido um grupo, cada tarefa que o fluxo cria vai para um membro ativo do grupo, pelo modo de
equilíbrio escolhido. Nas Tarefas Rápidas, o atalho "N sem responsável" filtra o acúmulo e o botão "Distribuir" (na barra
e na seleção da tabela) abre uma janela com a prévia por membro antes de gravar.

### Onde ver cada parte

| Parte | Caminho no protótipo |
|---|---|
| Caso 2, no fluxo | menu Spaceflows › duplo clique em "Analisar embargos" › seção "Permissões e Responsabilidade da Tarefa" |
| Execução do fluxo | andaime › "Execução do fluxo" › "1 tarefa" ou "20 tarefas": o painel do nó e as Tarefas Rápidas mostram o resultado |
| Caso 1, pelo botão | Tarefas › Rápidas › "28 sem responsável" › "Distribuir 28 tarefas" |
| Caso 1, pela seleção | Tarefas › Rápidas › aba Tabela › marcar linhas › "Distribuir" |

### Decisões

- **"Atribuir a" com grupos, em vez de um 2º campo "modo".** A pesquisa mostrou que a estratégia mora na ação de
  atribuir (ClickUp, Asana, Jira). O seletor ganha a seção "Grupos: distribuir entre os membros", com o ícone de
  embaralhar e o número de membros ativos; "Membros" continua igual.
- **2 modos de equilíbrio, num USelect com "?" por opção:**
  - **"Só estas tarefas" (padrão):** sorteia a ordem do grupo, dá 1 para cada, sorteia de novo quando todos receberam.
    Diferença máxima de 1 entre os membros, no ciclo. É o pedido literal.
  - **"Somando as tarefas pendentes":** vai para quem tem menos tarefas pendentes; empate se sorteia. Equilibra a carga
    real, mas quem já está cheio pode ficar sem receber.
- **Membro inativo fica fora do sorteio** e aparece numa nota "fora do sorteio".
- **Grupo sem membro ativo:** a tarefa vai para o "Responsável alternativo", que o nó já tem. A ajuda do campo muda
  conforme o modo.
- **Painel "Distribuição deste nó":** rodada atual, "X de Y já receberam", avatares de quem falta, barras de quanto cada
  um recebeu e as últimas tarefas criadas. Ninguém no mercado mostra isso, e é o que deixa a coordenadora conferir a
  promessa de diferença máxima de 1.
- **Trocar o grupo zera a rodada.**
- **Selo "Distribui entre <grupo>" no nó do canvas**, para ver no fluxo sem abrir o modal.
- **Janela Distribuir:** grupo, modo, o que fazer com as que já têm responsável (manter ou redistribuir), prévia com
  barra por membro e "Sortear de novo". Só grava no "Distribuir"; o aviso de sucesso tem "Desfazer".
- **Atalho "N sem responsável"** no lugar e no desenho do atalho que a barra já tem; com ele ligado, "Distribuir N
  tarefas" ao lado.
- **Na seleção da tabela, "Distribuir" antes de "Excluir selecionados"**, com o mesmo peso.

### Decisões em aberto para a redatora

1. **Equilíbrio contado sobre o quê:** só as tarefas do rodízio (padrão) ou somando as pendentes. O protótipo mostra os 2.
2. **Quem entra no grupo no meio do ciclo:** no protótipo, entra na rodada seguinte. A alternativa é entrar já e
   receber até igualar.
3. **Ausência:** o ENSPACE tem sinal de ausência do membro? Sem ele, só "inativo" fica fora.
4. **Tarefas que já têm responsável, no botão:** manter (padrão) ou redistribuir. O protótipo oferece os 2.
5. **Membro sem acesso à categoria do item:** entra no sorteio ou fica fora?
6. **e-flow legado:** o dev sugeriu avaliar. Fica fora do protótipo, como pergunta para o dev.
7. **Exploração por dentro de ClickUp e HubSpot:** precisa de conta; depende do sim da redatora.

### Para o dev

- O rodízio no fluxo guarda o estado por nó (rodada, quem já recebeu) e aguenta execuções simultâneas: 2 execuções ao
  mesmo tempo não podem escolher a mesma pessoa.
- O lote do botão sai numa operação só, com o resultado de todas as tarefas de uma vez.

### Maquete (não é proposta)

- Dado em memória (`useState`): o reload zera tudo.
- A barra de andaime ("Ir para", estados da lista, "Execução do fluxo", "Voltar ao começo") é ferramenta do protótipo.
- O sorteio usa um gerador com semente (`distribuicao.ts`) para que "Sortear de novo" mude a prévia.
- Casca: itens do menu, abas do editor, seções fechadas do modal, Exportar, Colunas, Arquivadas, Lixeira e "+ Nova
  tarefa" avisam "fora do protótipo".
- "Excluir selecionados" não exclui.

### CSS fora do Nuxt UI

| Onde | O quê | Por quê |
|---|---|---|
| `_ModalDoNo.vue` | `[writing-mode:vertical-rl]` nas faixas "Entrada" e "Saída" | cópia do modal do develop; o Nuxt UI não tem texto vertical |
| `_TelaSpaceflow.vue` | fundo em grade (`bg-[linear-gradient(...)]`, `[background-size:32px_32px]`) | cópia do canvas do develop |
| `_CascaDoEnspace.vue` | `[--sidebar-width:12.5rem]` | largura do menu do develop, herdada da casca de `regras-de-tarefas` |

Nenhum `<style>`, `:deep()` ou `!important`.

### Conferido na tela (2026-12-07, Chrome, PT, EN e ES, claro e escuro)

- Janela Distribuir: 28 tarefas entre 8 membros ativos saem 4 ou 3 para cada; "Sortear de novo" muda a prévia; o modo
  "Somando as tarefas pendentes" fecha com a soma de cada membro em 6 ou 7.
- Seleção na Tabela: com 3 linhas que já têm responsável, a prévia avisa e "Distribuir também" redistribui.
- "Desfazer" no aviso devolve os responsáveis de antes (as 28 voltam a "sem responsável").
- Nó: 20 execuções simuladas deixam os membros com 44 e 43 tarefas; o grupo vazio mostra o aviso e cai no responsável
  alternativo.
- Console sem erro; nenhum texto `undefined` nem travessão em EN.

### Crítica e acessibilidade

- **Corrigido:** depois de distribuir, o atalho "sem responsável" continuava ligado e a tela ficava vazia, sem mostrar
  quem recebeu. Agora o atalho desliga e o quadro mostra os cartões distribuídos em destaque.
- **Corrigido:** a prévia da janela Distribuir tinha rolagem própria dentro da janela que também rola. Saiu a rolagem
  interna.
- **Corrigido:** o texto do atalho "N sem responsável" tinha contraste de 1,91:1 no tema claro (amarelo sobre branco).
  O texto foi para a cor padrão (19,6:1); a borda e o ícone continuam amarelos.
- **Corrigido:** "Distribuir N tarefas" na barra virou contorno com ícone, para não competir com "+ Nova tarefa".
- **Sem correção, porque é do tema e do Nuxt UI que o produto usa:** botão magenta cheio ("Fechar", 3,39:1),
  placeholder "Por favor, selecione" (3,03:1) e iniciais do avatar (4,18:1).
- **Sem correção:** no painel "Distribuição deste nó", as barras de 41 e 40 tarefas ficam quase iguais; o número ao lado
  é o que diferencia. Os avatares de "Faltam nesta rodada" se sobrepõem, como o grupo de avatares do Nuxt UI.
- **A confirmar com o dev:** o aviso "Cada responsável recebe o aviso de tarefa atribuída" supõe que a notificação de
  tarefa atribuída também dispara na distribuição.
- **Sem checagem de tipos:** o repositório não tem `vue-tsc`; a conferência foi pela tela e pelo console.

### Ver

- https://pernalombr4.github.io/prototipos/distribuicao-de-tarefas
- `evidencias/proto-01-janela-distribuir.jpg`, `evidencias/proto-02-no-atribuir-a-grupo.jpg`,
  `evidencias/proto-03-quadro-distribuido-escuro.jpg`
