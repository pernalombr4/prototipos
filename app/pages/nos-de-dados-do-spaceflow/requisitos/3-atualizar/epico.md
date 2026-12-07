# Épico: Mais opções no Atualizar do CRUD

**Problema:** a ação Atualizar do nó Operações CRUD só grava valor. Para esvaziar um campo, acrescentar ou tirar um item
de um campo de relação sem perder os outros, mudar os grupos de membros do item ou apontar para um arquivo sem copiar,
o fluxo usa um nó HTTP na API. No fluxo de encerramento, isso dá 13 nós, 5 deles HTTP. E, quando uma referência do campo
de relação não existe, o nó termina como se tudo tivesse sido gravado.

**Proposta:** a ação Atualizar ganha:
- "Esvaziar o campo" em cada campo, com confirmação;
- no campo de anexo, a escolha entre o mesmo arquivo, uma cópia e esvaziar;
- no campo de relação, substituir, acrescentar ou remover da lista, com 1 referência ou uma lista;
- o alerta na execução quando uma referência não é gravada;
- a seção "Acesso ao item", para mudar os grupos de membros que veem o item.

**Onde vale:** Configurações › Dados › Spaceflows › um fluxo › modal "Operações CRUD › Atualizar"; a aba Execuções do
fluxo e a tela da execução; a rota de atualizar item da API.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/, aprovado em 07/12/2026. No
andaime, "Abrir um nó..." › "6. Atualizar com acesso e anexo" e "8. Execução com alerta (Encerramento)". Os textos em
português, inglês e espanhol estão no alternador de idioma. A barra inferior do protótipo é ferramenta de revisão e não
entra no produto.

**Fora do escopo:** limpar campos na ação Excluir (a ação Excluir continua tirando o item); atualizar num nó só todos os
itens que atendem a um filtro; os campos de relação nas outras ações do CRUD.

**Relevância:** Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes.
Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Esvaziar o campo](parte-1-esvaziar-o-campo.md) | "Esvaziar o campo" em cada campo do Atualizar, com a confirmação | | O pedido mais simples e o que as outras usam no anexo |
| [2. O arquivo no Atualizar](parte-2-o-arquivo.md) | O mesmo arquivo, uma cópia ou esvaziar, no campo de anexo | 1 | Usa o esvaziar da parte 1 |
| [3. A lista no campo de relação](parte-3-a-lista-no-campo-de-relacao.md) | Substituir, acrescentar ou remover da lista, com 1 referência ou uma lista, na tela e na API | | Independe das outras partes |
| [4. Alerta na execução](parte-4-alerta-na-execucao.md) | O alerta na lista de execuções, no nó, no painel do nó e no log quando uma referência não é gravada | 3 | Avisa o que a parte 3 deixou de gravar |
| [5. Acesso ao item](parte-5-acesso-ao-item.md) | Manter, adicionar, remover ou trocar os grupos de membros do item | | Independe das outras partes |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN931 | O Atualizar muda só os campos e o acesso que o nó configura; o resto do item fica como está. | O nó esvazia "Último lembrete"; Título, Status e Prazo não mudam. | Obrigatório |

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

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P931 | O Atualizar age com a permissão de quem disparou o fluxo ou como o sistema? Hoje ele grava sem cobrar os campos obrigatórios. | produto | Se o fluxo pode esvaziar campo obrigatório (parte 1) e mudar o acesso (parte 5). |
