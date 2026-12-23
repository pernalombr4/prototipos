# Épico: Carimbar arquivos no Spaceflow

**Problema:** o Spaceflow não aplica chancela nem outra imagem em um documento. Hoje, só a tarefa do fluxo antigo da categoria faz isso, com 1 chancela por workspace.

**Proposta:** o Spaceflow ganha o nó Carimbar arquivos, no grupo Arquivos da lista de nós. O nó recebe 1 ou mais arquivos, enviados nele ou vindos do fluxo, e aplica uma imagem nas páginas. A imagem é uma chancela do cadastro, a chancela do membro que uma variável identifica (como quem aprovou) ou uma imagem sem relação com chancela. O nó entrega 1 PDF carimbado por arquivo.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo: a lista "Nós Disponíveis" e o modal do nó Carimbar arquivos; a execução do fluxo.

**Depende de:** o épico "Cadastro de chancelas"; o card [Chancela no centro superior e no centro inferior da página](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEBCE9AE2B032C42408C05FA66AEDAB), para as 2 posições centrais.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 23/12/2026. O protótipo abre no MVP, com o nó Carimbar arquivos depois da Aprovação. Na barra da base, "Carimbo personalizado ativado" mostra os 2 estados da opção. Os textos em português, inglês e espanhol estão no alternador de idioma. A barra, o aviso de abertura e as marcas "Nó novo" são guias do protótipo e não entram no produto.

**Regra de lançamento:** as partes 1 a 3 vão juntas ao cliente, no MVP. A parte 4 pode sair depois.

**Fora do escopo:** juntar os arquivos carimbados em 1 PDF, que é do épico "Juntar arquivos"; a chancela da tarefa do fluxo antigo; a assinatura com assinantes e prova de autoria.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. O nó e a chancela do workspace](parte-1-o-no-e-a-chancela-do-workspace.md) | O nó na lista, os arquivos a carimbar, a chancela escolhida no cadastro e os arquivos carimbados |  | É a base: já carimba no canto inferior direito de cada página |
| [2. Páginas, posição e tamanho](parte-2-paginas-posicao-e-tamanho.md) | Em que páginas, em que lugar e em que tamanho a imagem entra | 1 | Completa a aplicação da parte 1 |
| [3. Chancela de um membro por variável](parte-3-chancela-de-um-membro.md) | A chancela da pessoa que uma variável identifica, como quem aprovou | 1 | Usa o campo Chancela da parte 1 |
| [4. Imagem sem relação com chancela](parte-4-imagem.md) | Um logotipo ou selo, enviado no nó ou recebido do fluxo, e o nó sem a opção de carimbo personalizado | 1 | Não é necessária para o caso do MVP |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O nó guarda cada arquivo carimbado no workspace e o entrega na variável de saída. O arquivo recebido não muda. | O contrato gerado continua sem chancela, e o carimbado é outro arquivo. | Obrigatório |
| RN902 | Uma imagem que não pode ser aplicada interrompe a execução do nó com o motivo. O fluxo não segue com arquivo sem carimbo. | O membro da variável não tem chancela: a execução para e diz o nome dele. | Obrigatório |
| RN903 | O nó guarda a chancela do cadastro, e não a imagem. A imagem aplicada é a que o cadastro tem na hora da execução. | Trocar a imagem de Filial Bogotá muda as próximas execuções. | Obrigatório |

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
| P901 | Qual é o limite de arquivos e de tamanho por execução? A união de documentos da Assinatura, que é parecida, aceita 20 documentos e 150 MB. | time técnico | A recusa na execução. |
| P902 | Quando 1 dos arquivos falha, o nó para sem entregar os outros? Proposta: parar e dizer qual arquivo falhou. | produto | A RN902. |
| P903 | A imagem sem relação com chancela aparece no MVP do protótipo. A divisão a deixa para depois do MVP, porque o caso do cliente usa a chancela do cadastro. Confirma? | produto | A ordem de entrega da parte 4. |
