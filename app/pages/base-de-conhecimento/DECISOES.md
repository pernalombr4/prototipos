# Decisões: Base de conhecimento universal

## Rodada 2 · 2026-12-11 · cabeçalho no padrão do produto, busca da base e Perguntar ao BENI

- **Pedido (literal):**
  - "o botao Perguntar à base deve ser, na verdade, perguntar ao beni."
  - "Na hora de fazer a busca dentro da base de conhecimento, também tem um botão ali em cima, perguntar à base. Que
    deve ter o título trocado, e a busca tem uma troca entre palavra e significado. Isso não deveria acontecer.
    Deveria simplesmente funcionar a busca global, que a gente tem no Nuxt.UI e no Nuxt, como ferramenta. A gente usa
    no repositório Endocs."
  - "Visualmente, o header está um pouco bagunçado, está um pouco apertado. Colocar que a IA lê algumas entradas não é
    uma informação interessante, então pode tirar. Dá para a gente tentar deixar um pouquinho mais objetivo e um pouco
    mais no padrão dos headers das telas do Enspace mesmo."
- **Base:** lido no código do front (en-space, develop, commit e0aa6c771) como Credenciais, Logs, Assinaturas,
  Webhooks e Agentes de IA montam o topo, e no en-docs como a busca funciona (`UContentSearch` com atalho).

### O que o produto faz no topo das telas

- Credenciais, Logs e Assinaturas não têm título nem descrição acima da tabela: o nome da tela fica na trilha.
- As 3 usam a mesma barra (`TablesPartsDataToolbar`):
  - à esquerda, a busca, o período e o funil riscado;
  - à direita, relatórios, colunas visíveis, a ação da tela e a de criar (`size="sm"`, ícone de mais);
  - numa 2ª linha, os filtros (Assinaturas usa 3 seletores; a tabela de itens usa os filtros rápidos em botões).
- Importar, na tabela de itens, fica no menu da engrenagem ("Ações em lote", ícone de upload), com Lixeira.
- A seleção aparece dentro da barra, à esquerda: a contagem em verde, um separador e as ações.
- Webhooks é a única com título e descrição (`UPageCard` sem fundo); Agentes de IA abre direto nas abas (`UTabs`
  em `variant="link"`).

### O que mudou

| Onde | Rodada 1 | Rodada 2 |
|---|---|---|
| Lista de bases | Título, descrição e coluna IA ("8 de 11") | Sem título nem descrição; sem a coluna IA; Importar entradas na engrenagem |
| Topo da base | Voltar, ícone, nome, descrição, a linha "A IA lê N de M entradas" e 4 botões; abas embaixo | Voltar (ícone) e as abas na mesma linha; o nome fica na trilha |
| Barra da base | Campo de busca com o alternador Palavra e Significado | Busca da base; à direita, colunas, engrenagem (Configurar a base, Importar entradas), Perguntar ao BENI e Nova entrada |
| Filtros rápidos | Linha própria, com contagem, abaixo da barra | 2ª linha da barra, sem contagem, com ícone; clicar de novo desliga |
| Seleção | Faixa própria acima da tabela, com 5 botões com texto | Dentro da barra: contagem, Publicar, Mais ações (Mover, Renovar, Arquivar), Excluir e limpar, só com ícone e dica |
| Busca | Filtrava a tabela; Significado reordenava por relevância | Paleta do Nuxt UI (`UDashboardSearch`, o mesmo comando do `UContentSearch` do en-docs): acha pelo título, pelos campos e pelo texto enquanto se digita, agrupa por coleção (na base) ou por base (na lista), abre a entrada; atalho `/` |
| Perguntar à base | Botão com ícone de brilho | "Perguntar ao BENI", com o BENI do produto (`@be-enlighten/beni-avatar`); a 1ª linha da busca leva o termo ao BENI, que já abre com a pergunta feita; na lista, pergunta em todas as bases que a pessoa vê |
| Coluna Relevância e ícone "A IA não lê" | Na tabela | Fora: a relevância fica só no Perguntar ao BENI |

### Decisões

- **Por que a busca é uma paleta e não o campo do produto:** foi o pedido ("a busca global ... do Nuxt UI").
  O botão tem o lugar e a largura do campo de busca do produto (`w-48`), então a barra continua igual às outras.
- **Atalho `/`, não `Ctrl K`:** o `Ctrl K` já é a busca do workspace, no menu lateral.
- **Busca por significado só no BENI:** a busca da base acha por palavra (aproximada); quando a pessoa quer achar
  pelo sentido, a 1ª linha da paleta passa o termo ao BENI.
- **Regras gravadas de outras rodadas, aplicadas aqui:**
  - sem selo NOVO no Spaceflow: o nó e o gatilho novos têm a aparência dos outros nós;
  - escolha dentro de modal em dropdown com "?" por opção: a Operação do nó e o status da importação deixaram de
    ser cartões.

### Fronteira

- A barra de cima (`_BarraDaLista.vue`) deixou de ser só cópia: a busca virou proposta, e o comentário diz isso.
  Engrenagem, 2ª linha de filtros e seleção na barra são cópia do que o produto já faz.
- O resto da casca continua igual.

### Não deu

- O BENI tem 20 px no botão e na paleta: o desenho dele ocupa só o meio do quadro, e fica pequeno. O componente não
  tem prop de tamanho; está registrado para a próxima rodada.
- O texto dos modelos de ofício no mock repete o fecho ("Quedamos a disposición..."); a busca mostra o primeiro
  trecho sem variável, que nos modelos é quase sempre esse.
- A troca de tela ainda deixa a área em branco por cerca de 1 s.

### Crítica e acessibilidade

- A barra cabe numa linha a 1.600 px com a seleção ativa; com rótulos nos botões da seleção, quebrava em 2.
- Os botões só de ícone da seleção e da engrenagem têm nome para leitor de tela e dica.
- Conferido em PT e ES; nenhum texto estoura.
- CSS próprio: nenhum.

### Ver

| Print | O que mostra |
|---|---|
| `evidencias/proposta-01-lista-de-bases.jpg` | A lista sem título, sem a coluna IA, com a busca e a engrenagem |
| `evidencias/proposta-02-tela-da-base.jpg` | Voltar e abas no topo, a barra no padrão e os filtros rápidos na 2ª linha |
| `evidencias/proposta-10-busca-da-base.jpg` | A busca da base aberta pelo `/`, com a linha do BENI e as entradas da coleção Peru |
| `evidencias/proposta-04-perguntar-ao-beni.jpg` | O BENI aberto com a pergunta que veio da busca |
| `evidencias/proposta-11-selecao-na-barra.jpg` | 2 entradas selecionadas, com as ações dentro da barra |
| `evidencias/proposta-07-onde-e-usada.jpg` | A aba Onde é usada com o topo novo |
| `evidencias/proposta-08-fluxo-com-o-no.jpg` | O fluxo 701 sem selo NOVO |
| `evidencias/proposta-09-no-base-de-conhecimento.jpg` | A Operação do nó em dropdown, com "?" por opção |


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
| `evidencias/proposta-02-busca-por-significado.jpg` | A base de ofícios com coleções por país e a busca por significado com relevância (trocado na rodada 2) |
| `evidencias/proposta-03-rascunho-da-ia.jpg` | Entrada proposta pelo agente de triagem, em rascunho, com o aviso para revisar |
| `evidencias/proposta-04-perguntar-a-base.jpg` | Perguntar à base: candidatas com trecho e relevância (trocado na rodada 2) |
| `evidencias/proposta-05-permissoes.jpg` | Permissões por cargo, membro e grupo, na base inteira ou numa coleção |
| `evidencias/proposta-06-importar-mapa-de-campos.jpg` | Importar de uma categoria: o mapa de campos |
| `evidencias/proposta-07-onde-e-usada.jpg` | Agentes e fluxos que usam a base |
| `evidencias/proposta-08-fluxo-com-o-no.jpg` | O fluxo 701 com o nó Base de conhecimento |
| `evidencias/proposta-09-no-base-de-conhecimento.jpg` | A configuração do nó, com as 6 operações |
