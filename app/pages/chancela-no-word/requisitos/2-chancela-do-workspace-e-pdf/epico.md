# Épico: Chancela do workspace e PDF no Word

**Problema:** no plugin do Word, a pessoa só tem a própria chancela, e ela só entra no documento aberto. As chancelas do workspace (da matriz, de cada filial, de cada área) ficam no cadastro de chancelas e só chegam aos documentos pelos fluxos, e não há como gerar um PDF chancelado sem mudar o documento do Word.

**Proposta:** o painel do ENSPACE no Word passa a oferecer, além da chancela do usuário, as chancelas do workspace, escolhidas no cadastro de chancelas. A chancela pode entrar no documento aberto ou numa cópia em PDF, que o ENSPACE converte e chancela, e que vai para o computador ou para um campo de anexos de um item. A chancela do usuário passa a usar o tamanho definido para o membro.

**Onde vale:** a camada "Chancelar documento" e a camada "Salvar em um item" do painel do ENSPACE no Word para a web, no Windows e no Mac.

**Depende de:** o épico "Chancela do usuário no Word": a barra do documento, as 2 camadas e a inserção no Word; e o card [\[SPACEFLOW\] MVP: gerar, aprovar e carimbar um PDF](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE883A9CE772AF40C0B246FAAA302FF), nas partes 4 e 5: o cadastro de chancelas em Configurações › Chancelas; e o card [Chancela no centro superior e no centro inferior da página](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEBCE9AE2B032C42408C05FA66AEDAB), para as posições centrais na cópia em PDF.

**Protótipo:** https://pernalombr4.github.io/prototipos/chancela-no-word/, aprovado em 07/12/2026. Na barra inferior: "Rafaela, com chancela cadastrada" e "Otávio, sem chancela cadastrada", e as chaves "A chancela some ao aplicar" e "Chancela por membro ligada no workspace". Os textos em português, inglês e espanhol estão no alternador de idioma do protótipo. A barra inferior do protótipo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** a tela do cadastro de chancelas, que é do MVP do Spaceflow; a chancela por variável e a chancela escolhida por quem revisa, porque no plugin a própria pessoa escolhe a chancela na hora; uma assinatura eletrônica, com assinantes e prova de autoria.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Chancela do workspace](parte-1-chancela-do-workspace.md) | O campo "Tipo de chancela", com a Chancela do workspace escolhida no cadastro, o tamanho e o que muda sem a chancela do usuário | | Só depende do cadastro de chancelas e completa a camada que já existe |
| [2. Cópia em PDF](parte-2-copia-em-pdf.md) | O campo "Onde aplicar", com a cópia em PDF chancelada, baixada ou salva num item | | Pede a conversão e a chancela no servidor, que é o maior esforço |
| [3. PDF em Salvar em um item](parte-3-pdf-em-salvar-em-um-item.md) | O campo "Formato do arquivo" em "Salvar em um item", com PDF ou DOCX e a chancela como opção do PDF | 2 | Usa a conversão e a chancela da parte 2 |
| [4. Tamanho da chancela do usuário](parte-4-tamanho-da-chancela-do-usuario.md) | O tamanho definido para o membro, mostrado no painel e aplicado na chancela do usuário | | Pede que a API de membros devolva o tamanho, e se entrega sozinha |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN951 | O plugin oferece só as chancelas do workspace do cadastro de chancelas. A chancela de um membro entra no documento só como Chancela do usuário, de quem está no plugin. | A lista de chancelas mostra Jurídico Aurora e Filial Bogotá, e não mostra a chancela de Camila Duarte. | Obrigatório |
| RN952 | A imagem que entra no documento é a que o cadastro tem na hora de aplicar. | Trocar a imagem de Filial Bogotá no cadastro muda a próxima chancela aplicada pelo plugin, e não as já aplicadas. | Obrigatório |
| RN953 | A chancela só se aplica em PDF quando o arquivo sai do Word. No documento aberto, a chancela é uma imagem do Word. | Salvar em um item em DOCX não oferece a chancela. | Obrigatório |
| RN954 | A chancela que não pode ser aplicada interrompe a ação, e o arquivo não sai sem a chancela. | A chancela excluída do cadastro com a camada aberta: o PDF não é salvo no item. | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o painel de 340 px. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. A miniatura da chancela tem fundo claro também no tema escuro. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista de chancelas carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de camada seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e o "?" de cada opção com nome acessível, foco visível no teclado. A prévia da chancela nas páginas fica fora do leitor de tela: a posição e as páginas estão escritas nos campos. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte do Word Plugin cobre a funcionalidade antes do lançamento. |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P951 | A lista de chancelas do workspace aparece para todo membro que usa o plugin, ou só para quem a configuração libera? A mesma pergunta, sobre quem vê o cadastro, está aberta no MVP do Spaceflow, na parte 4. | produto | A parte 1 e quem vê o campo "Chancela". |
