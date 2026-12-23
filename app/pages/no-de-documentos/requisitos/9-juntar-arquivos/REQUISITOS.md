# Requisitos: Juntar arquivos no Spaceflow

**Problema:** o fluxo que gera um contrato e recebe anexos entrega arquivos soltos. Para enviar 1 PDF só, alguém junta os arquivos fora do ENSPACE.

**Proposta:** o Spaceflow ganha o nó Juntar arquivos, no grupo Arquivos da lista de nós. O nó recebe arquivos enviados nele ou vindos do fluxo, converte o que não é PDF e entrega 1 PDF, na ordem da lista.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo: a lista "Nós Disponíveis", o modal do nó Juntar arquivos e o card do nó; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 23/12/2026. O protótipo abre no MVP: para ver o nó, clique em "Ver a proposta completa". Os textos em português, inglês e espanhol estão no alternador de idioma. A barra da base, o aviso de abertura e as marcas "Nó novo" são guias do protótipo e não entram no produto.

**Fora do escopo:** a união de documentos do nó de Assinatura, que não muda; escolher páginas de cada arquivo; numeração de página e sumário; planilha e imagem.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN801 | O nó guarda o PDF no workspace e o entrega na variável de saída. Os arquivos recebidos não mudam. | O contrato e os anexos continuam separados no item. | Obrigatório |
| RN802 | Uma variável que chega sem arquivo não impede a união dos outros. | Contrato sem anexo: o PDF sai com os outros arquivos da lista. | Obrigatório |

## O nó e os arquivos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF801 | O grupo "Arquivos" da lista "Nós Disponíveis" deve ter o nó "Juntar arquivos", com a descrição "Une dois ou mais arquivos em um PDF, na ordem escolhida.". | O nó aparece no grupo e entra no fluxo por clique ou arraste. | Essencial | Obrigatório |
| RF802 | O campo "Arquivos a juntar" deve aceitar arquivos do computador em PDF, DOCX, DOC, ODT e RTF e variáveis de arquivo arrastadas do painel "Variáveis de Entrada". | Exemplo: "PDF gerado" e "Termos gerais.pdf" na mesma lista. | Essencial | Obrigatório |
| RF803 | O campo deve aceitar até 20 entradas, somados arquivos e variáveis, e esconder a área de envio na 20ª. | Com 20 entradas, a área some e a lista continua. | Importante | Obrigatório |
| RF804 | A lista deve mostrar 1 linha por entrada, na ordem em que entrou: o arquivo com visualizar, baixar e remover; a variável com o nome, o nó, o valor de exemplo e remover. | Exemplo: a entrada nova aparece no fim da lista. | Essencial | Obrigatório |
| RF805 | Se o formato do arquivo não é aceito ou a variável não é de arquivo, o campo deve recusar a entrada e dizer o motivo. | Exemplo: um XLSX mostra "Envie um arquivo PDF, DOCX, DOC, ODT ou RTF.". | Importante | Obrigatório |
| RF806 | O campo obrigatório "Nome do arquivo" deve aceitar texto, variáveis ou os 2 juntos. | Exemplo: "Contrato " com o número e " completo". | Essencial | Obrigatório |
| RF807 | Se a lista tem menos de 2 arquivos e nenhuma variável com mais de 1 arquivo, "Salvar e fechar" deve mostrar "Adicione ao menos 2 arquivos ou 1 variável com vários arquivos." e manter o modal aberto. | Exemplo: 1 arquivo enviado não salva; 1 campo de anexos salva. | Essencial | Obrigatório |
| RF808 | O card do nó deve mostrar quantos arquivos entram no PDF. | Exemplo: "3 arquivos em 1 PDF.". | Desejável | Desejável |

## A execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF809 | A execução deve converter em PDF cada arquivo que não é PDF e juntar as páginas na ordem da lista. | Exemplo: contrato, proposta em DOCX e anexos saem em 1 PDF, nessa ordem. | Essencial | Obrigatório |
| RF810 | A variável com mais de 1 arquivo deve entrar inteira, no lugar dela na lista. | Exemplo: 3 anexos entram seguidos. | Essencial | Obrigatório |
| RF811 | A execução deve ignorar a variável que chega sem arquivo (RN802). | Exemplo: item sem anexo gera o PDF com os outros 2 arquivos. | Essencial | Obrigatório |
| RF812 | Se um arquivo não pode ser aberto ou convertido, a execução deve parar no nó e dizer qual arquivo falhou. | Exemplo: um PDF com senha para a execução com o nome dele. | Essencial | Obrigatório |

## Dados de Saída (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF813 | O painel "Dados de Saída" deve listar "PDF com os arquivos" (arquivo) e "Nome do arquivo" (texto), que os nós E-mail, Operações CRUD e Aprovação recebem (RN801). | Exemplo: o E-mail anexa "Contrato CT-0142 completo.pdf". | Essencial | Obrigatório |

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
| P801 | O limite é o da união de documentos da Assinatura, de 20 documentos e 150 MB por execução? | time técnico | O RF803 e a recusa na execução. |
| P802 | Se só 1 arquivo chega na execução, o nó entrega o PDF com ele ou para com o motivo? | produto | A RN802. |
| S801 | Suposição: a falha em 1 arquivo para a execução, sem entregar o PDF incompleto. | produto | O RF812. |
| P803 | Reordenar a lista sem remover e adicionar de novo entra nesta entrega? O protótipo não reordena. | produto | O RF804. |
