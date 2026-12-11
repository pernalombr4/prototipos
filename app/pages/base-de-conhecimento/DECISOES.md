# Decisões: Base de conhecimento universal

## Rodada 1 · 2026-12-11 · a proposta inteira

- **Pedido (literal):** "nao precisa medir o custo, só protitpar / mas antes me traga sua proposta no corpo do chat
  aqui. como seria seu prototipo?", e, depois da proposta no chat: "Sim, prototipar".
- **Escopo aprovado no chat:** várias bases por workspace, com coleção; criar, ler, atualizar e excluir na tela, no
  agente de IA, no Spaceflow, na API e no MCP; o Spaceflow entra pela aba "Onde é usada"; a tela antiga de perguntas
  vira a base "Perguntas respondidas", por importação.

### O que mudou

| Onde | Hoje no develop | Na proposta | Por quê |
|---|---|---|---|
| Knowledge Base | 1 campo "Buscar Pergunta", que não devolve nada | Lista de bases com dono, entradas, o que pede atenção e quanto a IA lê | S2-F2 e S2-F3 da pesquisa de UX; o mercado tem várias bases por conta (Guru, HubSpot, Notion, Pipefy) |
| Tela da base | Não existe | Coleções na lateral, busca por Palavra ou por Significado, filtros rápidos (vencidas, rascunhos), seleção em lote | Os 76 modelos do caso real cabem numa base, com 5 coleções por país no lugar de 5 categorias |
| Entrada | Pergunta e resposta de categoria | Título, texto rico, campos da base, coleção, dono, validade, anexos com o status da leitura pela IA, versões com restaurar | Guru e Notion ligam validade a dono; o anexo só ajuda a IA quando a tela diz se foi lido |
| Configurar | Não existe | Geral, Campos, Permissões (cargo, grupo ou membro; Ver, Editar ou Administrar; base inteira ou coleção) e Uso pela IA | A IA segue a permissão de quem pergunta em todos os produtos lidos; "só publicadas e dentro da validade" vem do Guru |
| Perguntar à base | Não existe | Mostra as candidatas com trecho e relevância, e "Ler entrada inteira", como o agente faz | Deixa a pessoa ver o que o agente encontra antes de ligar a base a ele |
| Importar | Não existe | 3 passos: de onde (categoria, planilha, arquivos ou a tela antiga), mapa de campos e revisão (rascunho ou publicada) | Pipefy cria a base em 3 etapas; a migração dos 76 modelos e das perguntas antigas precisa de caminho |
| Onde é usada | Não existe | Agentes e fluxos que usam a base, "Ligar a um agente", "Desligar" e a tabela de canais por operação | Porta do Spaceflow aprovada no chat |
| Spaceflow | Só o nó Agente de IA alcança a base | Nó "Base de conhecimento" (buscar por campos ou por significado, ler, criar, atualizar, arquivar) e gatilho de entrada (criada, publicada, venceu, arquivada), com o selo NOVO | Nenhum produto lido liga o vencimento a um fluxo com responsável; o fluxo 701 separa escolher o modelo de escrever a minuta |

### Fronteira

- **Casca copiada, não é proposta:** menu, barra do topo, trilha ("KnowledgeBase", também em português, como no
  develop), editor do Spaceflow (abas, painel, grade, cards, zoom) e o modal de nó com as faixas ENTRADA e SAÍDA.
- **Peças de lista copiadas do `caixas-com-dominio-proprio`, com 3 mudanças:**
  - `_BarraDaLista.vue`: um slot depois da busca, para o alternador Palavra e Significado;
  - `_BarraDaLista.vue`: a busca passou de `w-48` para `w-64`, porque o texto de busca por significado é uma frase;
  - `_TabelaPadrao.vue`: a coluna de seleção com caixa de marcar (todas, indeterminado e por linha), para as ações em lote.
- **Andaime, não é proposta:** a barra de baixo com a tela, o estado da lista, o fluxo, o perfil e Reiniciar.

### Decisões

- **Coleção, não subcategoria:** coleção é pasta dentro da base, com permissão própria opcional (o cadeado). Uma base
  por assunto, não por país.
- **Entrada com campos:** os campos da base (País, Tipo de ofício, Órgão, Prazo) filtram a tela e a busca exata do nó.
  A busca por significado fica para o que o item não diz.
- **Validade:** a entrada vencida continua na base para as pessoas; a IA deixa de ler quando a base pede "só
  publicadas e dentro da validade". O dono recebe o aviso antes, e o fluxo 702 transforma o vencimento em tarefa.
- **Rascunho da IA:** o agente e o fluxo gravam rascunho por padrão; uma pessoa publica. Na tabela de canais, o agente
  atualiza e arquiva só com aprovação, e não exclui.
- **3 perfis no andaime** para ver a permissão funcionando: o Owner administra tudo; o Analista jurídico edita a base de
  ofícios; a Atendente não vê essa base e lê as outras. A coleção México tem regra própria, que dá ao grupo
  Atendimento N2 só a leitura dela.
- **A tela antiga vira base:** "Perguntas respondidas" chega pela importação, com a IA desligada até alguém ligar.
- **Excluir:** base e entrada vão para a lixeira por 30 dias, como Notion e monday.

### Não deu

- **Pesquisa de UX:** S2-F1 (a tela nasce fora do menu) fica para o épico; o protótipo entra pelo item que já existe.
- **Menu e trilha em inglês** em português: achado da casca, mantido como está.
- **A lista de bases rola para o lado abaixo de 1.400 px:** a coluna Atualizada em sai da tela. Fica para a próxima
  rodada, com a largura das colunas.
- **Contagem dos filtros rápidos** mostra o total da base, não o resultado da busca.

### Maquete

- A leitura dos anexos pela IA (Na fila, Preparando, Pronto) anda sozinha em segundos.
- A busca por significado e o Perguntar à base usam relevância simulada, com corte em 60%, como a busca do back.
- O fluxo não executa: o canvas é desenho, e só os 2 elementos novos abrem configuração.
- A importação cria entradas em memória; a planilha é um arquivo de exemplo.
- Tudo volta ao começo com Reiniciar ou ao recarregar a página.

### Crítica e acessibilidade

- **Crítica de design (skill `design:design-critique`):** o cabeçalho da base empurrava a tabela para baixo; as ações
  subiram para a linha do título e a descrição ficou em até 2 linhas. A tabela de permissões rolava para o lado; os
  seletores ficaram mais estreitos e a gaveta de configuração, mais larga.
- **Acessibilidade (skill `design:accessibility-review`):** o cadeado da coleção ganhou o nome para leitor de tela; as
  barras de relevância e de preparo saíram do leitor de tela, porque o número ao lado já diz o valor; o título da
  entrada e o nome da base só marcam erro quando há mensagem. Os botões só de ícone têm nome.
- **Texto (skill `design:ux-copy`):** a ajuda de "Só entradas publicadas e dentro da validade" foi reescrita na ordem
  direta.
- **CSS próprio:** nenhum.

### Ver

| Print | O que mostra |
|---|---|
| `evidencias/proposta-01-lista-de-bases.jpg` | As bases, o que pede atenção e quanto a IA lê |
| `evidencias/proposta-02-busca-por-significado.jpg` | A base de ofícios com coleções por país e a busca por significado com relevância |
| `evidencias/proposta-03-rascunho-da-ia.jpg` | Entrada proposta pelo agente de triagem, em rascunho, com o aviso para revisar |
| `evidencias/proposta-04-perguntar-a-base.jpg` | Perguntar à base: candidatas com trecho e relevância |
| `evidencias/proposta-05-permissoes.jpg` | Permissões por cargo, membro e grupo, na base inteira ou numa coleção |
| `evidencias/proposta-06-importar-mapa-de-campos.jpg` | Importar de uma categoria: o mapa de campos |
| `evidencias/proposta-07-onde-e-usada.jpg` | Agentes e fluxos que usam a base |
| `evidencias/proposta-08-fluxo-com-o-no.jpg` | O fluxo 701 com o nó Base de conhecimento |
| `evidencias/proposta-09-no-base-de-conhecimento.jpg` | A configuração do nó, com as 6 operações |
