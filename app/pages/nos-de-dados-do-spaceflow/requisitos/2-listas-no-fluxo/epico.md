# Épico: Listas no fluxo

**Problema:** o Spaceflow não percorre uma lista de itens, e o Iterador está "Em Breve" na paleta. Para tratar vários
itens, o fluxo busca 1 item por vez num nó HTTP, marca o item e volta ao começo, com um contador contra laço infinito.
O fluxo também não tem a data de hoje no fuso do cliente: o fluxo de lembretes semanais pergunta a data a um serviço de
fora. Com 2 disparos do mesmo item juntos, o fluxo de encerramento grava uma reserva no item e espera 10 segundos para
não rodar 2 vezes. O fluxo de lembretes tem 20 nós, 3 deles HTTP; com este épico, fica com 8 nós e nenhum HTTP.

**Proposta:**
- o Ler vários itens ganha condições em grupos (E e OU), data relativa a hoje, ordem, limite, campos que voltam, o que fazer com o valor vazio e as saídas Encontrou e Não encontrou;
- o Iterador sai do "Em Breve" e percorre a lista, um por vez ou vários ao mesmo tempo, com limite de voltas;
- o fluxo ganha o fuso, as variáveis Agora e Hoje e funções de data e de lista;
- o fluxo disparado por item pode rodar 1 execução por item de cada vez.

**Onde vale:** Configurações › Dados › Spaceflows › um fluxo: o painel do fluxo, à esquerda; a paleta "Nós
Disponíveis"; o modal "Operações CRUD › Ler vários itens"; o modal "Iterador"; a aba ENTRADA do modal de cada nó.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/, aprovado em 07/12/2026. No
andaime, "Abrir um nó..." abre cada nó; o painel do fluxo fica à esquerda do editor. Os textos em português, inglês e
espanhol estão no alternador de idioma. A barra inferior do protótipo é ferramenta de revisão e não entra no produto.

**Depende de:** o card "[SPACEFLOW] Ler vários itens no nó CRUD", que liga a ação Ler vários itens.

**Fora do escopo:** o Loop e o Agregador, que continuam "Em Breve"; atualizar num nó só todos os itens que atendem a um
filtro, sem Iterador; a execução disparada pela API com uma lista de itens; dias úteis no nó Atraso.

**Relevância:** Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes.
Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Condições em grupos e saídas da busca](parte-1-condicoes-em-grupos-e-saidas.md) | Grupos E e OU, data relativa a hoje, o que fazer com o valor vazio e as saídas Encontrou e Não encontrou do Ler vários itens | | É a lista que o Iterador percorre |
| [2. Ordem, limite e campos que voltam](parte-2-ordem-limite-e-campos.md) | A ordem da lista, o limite de 1 a 1.000 e os campos que cada item traz | | Entrega sozinha; o Iterador usa a ordem |
| [3. Iterador](parte-3-iterador.md) | O nó que percorre a lista, com ritmo, limite de voltas, erro em um item e as saídas Cada item e Terminou | 1 | Recebe a lista da busca |
| [4. Fuso do fluxo, Agora e Hoje](parte-4-fuso-agora-e-hoje.md) | O fuso do fluxo, as variáveis Agora e Hoje e as funções de data e de lista na aba ENTRADA | | A data relativa da busca usa o fuso; entrega sozinha |
| [5. Uma execução por item de cada vez](parte-5-uma-execucao-por-item.md) | A chave do painel do fluxo e o que fazer com o disparo novo do mesmo item | | Independe das outras partes |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Agora, Hoje, a data relativa das condições e as funções de data são calculados no fuso do fluxo. | Fuso São Paulo, execução às 22h de 07/12/2026 (01h de 08/12 em UTC): Hoje vale 07/12/2026. | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Volta | 1 passagem do Iterador por 1 item da lista, pelos nós ligados à saída Cada item | Voltas |
| Fuso do fluxo | O fuso horário em que o fluxo calcula Agora, Hoje e as datas | FUSO DO FLUXO |
