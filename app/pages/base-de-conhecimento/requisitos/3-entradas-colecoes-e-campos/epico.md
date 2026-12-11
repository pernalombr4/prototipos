# Épico: Entradas, coleções e campos da base

**O que é:** a base passa a guardar entradas: cada entrada tem título, texto, campos da base, coleção, dono, status e
arquivos. A base ganha dono, campos próprios e coleções, e a tela da base lista as entradas no padrão das tabelas do
produto, com a entrada aberta na mesma tela do item. Hoje a base só guarda arquivos indexados para a IA; a entrada,
a coleção e o campo da base são dados novos.

**Onde vale:** a tela Bases de conhecimento; a tela de cada base (aba Entradas); a gaveta e a página inteira da
entrada; o modal "Configurar <base>"; a busca aberta pelo atalho `/`.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/, aprovado em 2026-12-11. Na barra de
baixo, "Base de ofícios" abre a base Respostas a ofícios judiciais, com 5 coleções e 76 entradas; o clique numa linha
abre a entrada na gaveta, e "Editar" no menu da linha abre a página inteira. Os textos nos 3 idiomas estão no
protótipo: "Idioma" troca entre PT, EN e ES.

**Fora do escopo:** validade, versões e o aviso "entradas pedem atenção" (épico "Validade, versões e o que pede
atenção"); importação (épico "Importar entradas e aposentar a tela antiga de perguntas"); Perguntar ao BENI, a aba
Onde é usada e a leitura das entradas pela IA (épicos 6 e 7); permissão por coleção, que não existe em épico algum.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Dono, configuração e campos da base](parte-1-dono-e-campos.md) | O dono da base na Nova base e no "Configurar", as abas Geral e Campos e a exclusão da base com as entradas | | Os campos e o dono que as entradas usam |
| [2. Tela da base e lista de entradas](parte-2-lista-de-entradas.md) | A tela da base com o topo, a barra, os filtros rápidos, a tabela, o menu da linha, a seleção em lote e os estados | 1 | A tela onde a entrada, as coleções e a busca entram |
| [3. Coleções](parte-3-colecoes.md) | A lateral de coleções, Nova coleção, o filtro por coleção e Mover para coleção | 2 | Mora na tela da parte 2 |
| [4. A entrada](parte-4-entrada.md) | A entrada na gaveta e na página inteira: título, conteúdo, coleção, campos, dono, arquivos, status e o rodapé do produto | 2 | Abre a partir da lista da parte 2 |
| [5. Lista de bases completa](parte-5-lista-de-bases-completa.md) | As colunas Coleções, Entradas e Dono, o cartão da base e a linha abrindo a tela da base | 2 | Mostra o que as partes 2 a 4 criam |
| [6. Busca da base](parte-6-busca-da-base.md) | A busca aberta pelo `/`, por título, campos e texto, na base e na lista de bases | 4 | Acha as entradas que a parte 4 cria |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Cada entrada pertence a 1 base e a 0 ou 1 coleção dessa base. | "Embargo de conta (Peru)" está em Respostas a ofícios judiciais, na coleção Peru. | Obrigatório |
| RN902 | A tabela a seguir define quem vê cada status de entrada. Política: Única. | Linha 1: Joana, só com Ver, não vê os rascunhos de Respostas a ofícios judiciais. | Obrigatório |

| Linha | Status | Quem vê |
|---|---|---|
| 1 | Rascunho | Quem tem Editar na base |
| 2 | Publicada | Quem tem Ver na base |
| 3 | Arquivada | Quem tem Editar na base |

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN903 | Criar, editar, publicar, arquivar e excluir entradas pede Editar na base. | Rafael, com Editar em Respostas a ofícios judiciais, publica uma entrada; Joana, só com Ver, não. | Obrigatório |
| RN904 | A entrada excluída vai para a lixeira por 30 dias. | Entrada excluída em 01/12/2026 sai da lixeira em 31/12/2026. | Obrigatório |
| RN905 | Cada entrada tem um dono, membro do workspace. A entrada nova nasce com quem a cria como dono. | Rafael cria a entrada: o dono é Rafael Monteiro. | Obrigatório |
| RN906 | Cada base tem um dono, membro do workspace. A base nova nasce com quem a cria como dono, e o dono pode ser trocado na criação e no "Configurar". | Helena cria a base e escolhe Rafael Monteiro como dono. | Obrigatório |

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
| Status da entrada | Rascunho, Publicada ou Arquivada | Status |
| Gaveta | O painel lateral que abre a entrada sem sair da lista, como a gaveta do item | (sem nome na tela) |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P901 | A entrada mora no plugin da base de conhecimento, ao lado do documento indexado, ou como item de uma categoria escondida? | dev do back | O desenho das rotas e da busca; o comportamento da tela fica igual |
| P902 | O membro dono de uma base ou de uma entrada sai do workspace: o dono passa para quem? | produto | Sem regra, a base fica sem dono e os avisos do épico 5 não chegam a ninguém |
