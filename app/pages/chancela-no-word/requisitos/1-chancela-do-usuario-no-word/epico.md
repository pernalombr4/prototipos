# Épico: Chancela do usuário no Word

**Problema:** o plugin do ENSPACE no Word não tem conexão com a chancela do usuário. Para chancelar o documento, a pessoa precisa sair do Word e levar o arquivo ao ENSPACE, que aplica a chancela só nos fluxos, na assinatura e no envio a um campo com chancela configurada.

**Proposta:** o painel do ENSPACE no Word ganha a barra do documento, no pé do painel, com 2 botões: Chancelar e Salvar em um item. Chancelar insere a chancela do usuário no documento aberto, no cabeçalho, no rodapé ou depois do último parágrafo. Salvar em um item envia uma cópia do documento em DOCX para um campo de anexos de um item do workspace. O épico usa o que o produto já tem: a chancela do membro, a opção de chancela por membro do workspace e o envio de arquivo ao campo do item.

**Onde vale:** o painel do ENSPACE no Word para a web, no Windows e no Mac, em todas as abas (Assistentes (IA), Templates e Tarefas).

**Protótipo:** https://pernalombr4.github.io/prototipos/chancela-no-word/, aprovado em 07/12/2026. Na barra inferior: "Rafaela, com chancela cadastrada" e "Otávio, sem chancela cadastrada", e as chaves "A chancela some ao aplicar" e "Chancela por membro ligada no workspace". Os textos em português, inglês e espanhol estão no alternador de idioma do protótipo. O protótipo já mostra também o épico "Chancela do workspace e PDF no Word": o campo "Onde aplicar", o "Tipo de chancela", a chancela do workspace e o formato PDF são de lá. A barra inferior do protótipo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** a chancela do workspace, a cópia em PDF e o tamanho da chancela definido para o membro, que são do épico "Chancela do workspace e PDF no Word"; o conteúdo das abas Assistentes (IA), Templates e Tarefas, que não muda; uma assinatura eletrônica, com assinantes e prova de autoria.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Chancelar no documento do Word](parte-1-chancelar-no-documento.md) | A barra do documento com Chancelar e a camada que insere a chancela do usuário no documento aberto, com as páginas, a posição, a prévia, o resultado e os erros | | É a ação principal da demanda e a base da barra |
| [2. Salvar em um item](parte-2-salvar-em-um-item.md) | O botão Salvar em um item, que envia uma cópia em DOCX a um campo de anexos de um item, e a chave "Salvar em um item" depois de chancelar | 1 | Usa a barra e a camada da parte 1 |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | A chancela do usuário é a imagem cadastrada para o membro que está no plugin, no workspace aberto no painel. | Rafaela Montes, no workspace Jurídico Aurora, insere a chancela dela desse workspace. | Obrigatório |
| RN902 | A chancela do usuário só é oferecida no plugin com a opção de chancela por membro ligada nas configurações do workspace. | Com a opção desligada, o painel não oferece a Chancela do usuário. | Obrigatório |
| RN903 | A chancela inserida no documento do Word é uma imagem do documento: o Desfazer do Word retira a chancela, e a pessoa pode mover ou apagar a imagem. | Ctrl+Z logo depois de inserir retira a chancela das páginas. | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o painel de 340 px. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. A miniatura da chancela tem fundo claro também no tema escuro. |
| Chamada à API | Carregamento no controle clicado e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de camada seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e o "?" de cada opção com nome acessível, foco visível no teclado. A prévia da chancela nas páginas fica fora do leitor de tela: a posição e as páginas estão escritas nos campos. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte do Word Plugin cobre a funcionalidade antes do lançamento. |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P901 | A chancela inserida no Word pode ser movida ou apagada pela pessoa. Isso serve, ou o Word só deve oferecer a cópia em PDF, do épico "Chancela do workspace e PDF no Word"? | produto | A RN903 e a parte 1 inteira. |
| P902 | Quando o cadastro de chancelas do card [\[SPACEFLOW\] MVP: gerar, aprovar e carimbar um PDF](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE883A9CE772AF40C0B246FAAA302FF) entrar, a chancela do membro passa a morar nele. A API de membros continua devolvendo a imagem para o plugin? | time técnico | De onde o plugin lê a chancela do usuário. |
