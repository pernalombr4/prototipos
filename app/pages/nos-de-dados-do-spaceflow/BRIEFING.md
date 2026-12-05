# Nós de dados no Spaceflow: buscar, percorrer, datas e tarefas

## A demanda, como veio

> veja o papel que cada nó de http ta executando nesses fluxos. em geral sao gambiarras pra fazer calculos,
> concatenar algumas informaçoes etc. voce deve analisar a funçao de cada um e usar /anthropic-skills:deep-research
> pra ver como softwares de automaçao com nodes (nós) fariam isso de modo mais completo, nativo, sem precisar de uma
> chamada http. foque ESPECIALMENTE no n8n.

> com isso que voce vai pesquisar, voce deve fazer um prototipo dos nós novos com /prototipo
> mas antes de fazer isso, deve me sugerir a ideia aqui. se eu validar voce cria o prototipo

Escopo validado pela redatora em 2026-12-05 ("Sim, crie"), com 7 telas:
1. a área de montagem do fluxo, como é hoje e com a proposta, lado a lado;
2. o nó de leitura buscando vários itens: condições E/OU com data relativa, ordenação, limite, contagem, saídas
   Encontrou e Não encontrou, e o que fazer com valor vazio;
3. o nó que percorre a lista: um por vez ou em paralelo, limite de voltas, saídas Cada item e Terminou;
4. as variáveis com Agora e Hoje no fuso do fluxo, e funções de data e de lista;
5. o nó de tarefas do item: listar, concluir e cancelar, com filtro por status;
6. o CRUD Atualizar com a seção Acesso (grupos de membros) e o anexo com "manter o mesmo arquivo" e "esvaziar";
7. a configuração do fluxo "uma execução por item de cada vez".

- **Tela em jogo:** Configurações › Estrutura › Spaceflow › um fluxo › editor (área de montagem, paleta "Nós
  Disponíveis", painel do nó e painel do fluxo à esquerda).
- **Sucesso:** um fluxo de lembretes que hoje precisa de 20 nós, 3 deles HTTP, fica com 8 nós e nenhum HTTP, sem
  campo auxiliar no item e sem chamar serviço de fora para saber que dia é hoje.

## O cenário do protótipo

O cenário reproduz o desenho de um fluxo real de lembretes semanais: agendado todo dia às 9h, 20 nós, 3 HTTP
(buscar a próxima pendente, perguntar a data de hoje a um serviço de fora e reconferir se o item ainda está na fila).
**Os nomes, campos e itens do protótipo são inventados**: o repositório é público, e o fluxo de origem é de cliente.
A análise nó a nó dos 34 nós HTTP está na pesquisa (`PESQUISA.md`).

## O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` em 2026-12-05 por laço, iterador, busca de itens, data atual, fuso, HTTP e tarefas do
fluxo. Não há tema sobre nós de dados. O único registro perto do assunto é atrito de rótulo no menu do Spaceflow.

Os protótipos vizinhos:
- `spaceflow`: renomeia as ações do CRUD para "Buscar um item" e "Buscar vários itens (Em breve)";
- `protecoes-do-spaceflow`: propõe "Uma execução por item de cada vez" e "Disparar de novo pelo mesmo item". A tela 7
  usa o mesmo texto;
- `construtor-de-expressoes`: propõe as expressões novas. A tela 4 só acrescenta Agora, Hoje e as funções de data e
  de lista;
- `no-de-atraso`: o atraso com data de referência.

## O editor hoje (develop, 2026-12-05)

URL: `<BASE_URL>/workspaces/teste-ux/settings/data/workflows/524`. Fluxo de teste com Start e End. Nada foi salvo: o nó
arrastado para os prints saiu antes de fechar a aba.

### A paleta

![Paleta com Loop, Iterador e Agregador em breve](evidencias/dev-01-paleta-iterador-em-breve.jpg)

- O grupo **Lógica e Controle** tem 8 nós: Condicionais, Rotas, Mesclar, Atraso e Fim ativos; **Loop**, **Iterador** e
  **Agregador** com o selo **Em Breve**, sem arrastar.
  - Loop: "Repete ações até uma condição ser atendida."
  - Iterador: "Percorre itens e executa ações para cada um."
  - Agregador: "Agrega dados de itens para usar em decisões ou saídas."
- O grupo **Ações** tem 6 nós: Formulário, Aprovação, Tarefa, E-mail, Operações CRUD e Notificação de Comparação.
  Nenhum lista, conclui ou cancela tarefa.
- O editor tem, à esquerda, o painel do fluxo: nome, versão, selo Ativo, e as seções **CONTROLE** (chave Ativo),
  **IDENTIFICAÇÃO** (Referência), **DETALHES** (Gatilho) e **HISTÓRICO** (Criado em, Atualizado em). Não há opção de
  fuso nem de execução por item.

### O nó Operações CRUD

![Ações do CRUD, com Ler vários itens desativado](evidencias/dev-02-crud-acoes-ler-varios-desativado.jpg)

- Campos: Nome do Nó, Modo de Execução, Categoria de Referência e Ação.
- Ações: Criar, Ler um item, **Ler vários itens (desativado)**, Atualizar e Excluir.

![Ler um item com 1 filtro](evidencias/dev-04-crud-ler-um-item-filtro.jpg)

- **Ler um item** tem a tabela **Parâmetro** (Campo, Operação, Valor), começa vazia ("Nenhum dado", botão Adicionar).
  A lista de campos traz os de sistema (ID, Criado em, Editado em, Referência, E-mail do Requisitante, Display,
  Rascunho, Status do item) e a pasta Dados. A operação começa em "igual =".
- Não há: escolha entre todas as condições ou qualquer uma, ordenação, limite, contagem, saída para "não achou" nem
  regra para valor vazio.

![Atualizar](evidencias/dev-05-crud-atualizar.jpg)

- **Atualizar** pede Item de referência e Campos da Ação (botão +). Não há seção de acesso ao item.

### O que o código diz (Lido no código, develop, 2026-12-04)

Leitura feita na pesquisa, pela skill `investigar-codigo`; as citações estão no relatório.
- O servidor já tem a leitura de vários itens e devolve itens e contagem. A tela a deixa desativada.
- Ler um item busca com limite 1 e sem ordenação. Filtro cujo valor sai vazio some da busca, e a busca fica mais larga.
- Não existe nó de laço, `agora` ou `hoje` na expressão. A formatação de data só usa UTC. O nó Condicionais converte os
  2 lados de "maior" e "menor" em número, e a comparação de datas falha.
- O CRUD Atualizar grava só os campos de dados: grupos de membros do item ficam fora.
- Nenhum nó lista, conclui ou cancela tarefa.
- Não há trava por item. Há limite de 15 nós iniciados por 60 segundos e de 2.000 nós por execução.
- O gatilho agendado tem fuso; o resto do fluxo não.

## O fluxo real, em passos (como o fluxo de lembretes faz hoje)

1. O agendamento dispara às 9h.
2. Um nó HTTP pergunta a um serviço de fora a data de hoje em Brasília, e um CRUD grava essa data num item de controle.
3. Um nó HTTP busca a próxima pendência com prazo a partir de hoje e lembrete anterior a hoje.
4. Um Condicionais testa se achou. Não achou: fim.
5. Um CRUD lê a pendência, outro Condicionais testa se o prazo está perto, o E-mail manda o lembrete.
6. Um CRUD grava "último lembrete = hoje" e outro desconta 1 dia num contador do item.
7. Um nó HTTP refaz a busca para conferir se o item saiu da fila. Se saiu, o fluxo volta ao passo 3; se não, para,
   para não repetir o mesmo item para sempre.

**Onde trava:** os passos 2, 3 e 7 dependem de HTTP para a própria API do ENSPACE e para um serviço de data de fora; o
laço é montado à mão, 1 item por volta, com reconferência para não entrar em repetição.

## A casca da tela, item por item

| Peça | Como está no develop | No protótipo |
|---|---|---|
| Menu lateral | grupos Membro, Módulos, Configurações e Ajuda | cópia (`_CascaDoEnspace.vue`) |
| Barra do topo | voltar, avançar, recarregar, início, trilha, Suporte, sino, avatar | cópia |
| Trilha | workspace › Configurações › Dados › Spaceflows › id | cópia |
| Painel do fluxo à esquerda | nome, versão, Ativo, CONTROLE, IDENTIFICAÇÃO, DETALHES, HISTÓRICO | cópia; a proposta acrescenta a seção EXECUÇÃO |
| Abas | Editor, Execuções, Versões, Comentários, Logs | cópia, só Editor responde |
| Área de montagem | grade, cards com ícone, título, descrição e rodapé de estado, zoom à esquerda, botão da paleta à direita | cópia, desenho estático |
| Paleta | 6 grupos com contagem, busca, dica no rodapé | cópia; a proposta ativa o Iterador e acrescenta Tarefas do item |
| Painel do nó | título com ícone, abas ENTRADA e SAÍDA nas laterais, rodapé Modificado, Cancelar, Salvar e fechar | cópia; o conteúdo de cada nó é a proposta |
