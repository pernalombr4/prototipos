# Épico: Chancela no documento

**Problema:** o PDF que o fluxo do Spaceflow gera não recebe chancela. Hoje, a chancela só entra no documento pela tarefa de chancela do fluxo antigo da categoria.

**Proposta:** o nó "Gerar documento" ganha a seção Chancela, que aplica uma imagem no canto de cada página do PDF gerado:
a chancela única, enviada no próprio nó, ou a chancela do usuário que disparou o fluxo, cadastrada em Gestão de Membros.
A chancela segue as regras do nó de Assinatura eletrônica: tipo, posição, tamanho e imagem.

**Onde vale:** seção Chancela do modal "Gerar documento" (Configurações › Estrutura › Spaceflow › um fluxo); a execução
do fluxo.

**Depende de:** o épico "Gerar documento no Spaceflow": o nó, o formulário e o PDF gerado.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 04/12/2026, cenário "Automático,
com chancela" da barra inferior. Os textos em português, inglês e espanhol estão no alternador de idioma do protótipo. A
barra inferior do protótipo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** a chancela de quem revisa, aplicada ao aprovar a tarefa, que é do épico "Revisão do documento"; a
seção de chancela no modal do nó de Assinatura eletrônica; o cadastro da chancela do membro em Gestão de Membros, que já
existe.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial,
Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev
faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande
para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Chancela única](parte-1-chancela-unica.md) | A seção Chancela, com a posição, o tamanho e a imagem enviada no nó, aplicada em cada página do PDF | | É a base: a seção e a aplicação no PDF |
| [2. Chancela do usuário](parte-2-chancela-do-usuario.md) | A chancela cadastrada em Gestão de Membros para quem disparou o fluxo, e o erro quando ela não existe | 1 | Usa a seção e a aplicação da parte 1 |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN931 | A chancela só se aplica a arquivo em PDF. | Um DOCX gerado sai sem chancela. | Obrigatório |
| RN932 | A chancela é aplicada no canto escolhido de cada página do arquivo gerado. | Um PDF de 3 páginas recebe a chancela nas 3. | Obrigatório |
| RN933 | O tamanho da chancela é o da imagem, até 80 por 80 pontos, no tamanho Automático; no Personalizado, é a largura e a altura escolhidas, cada uma de 1 a 80. | Personalizado com largura 60 e altura 40 aplica a chancela em 60 por 40. | Obrigatório |
| RN934 | Uma chancela que não pode ser aplicada interrompe a execução do nó com o motivo, e o arquivo não sai sem a chancela. | Imagem apagada: a execução para e diz que a imagem da chancela não existe. | Obrigatório |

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
| P931 | Com "Unir documentos em um PDF" ligado, a chancela entra também nas páginas dos PDFs juntados? No fluxo antigo, a junção ignora a chancela do usuário. | produto e time técnico | A RN932. |
| S931 | Suposição: a configuração da chancela usa os mesmos campos e valores do nó de Assinatura eletrônica: tipo `unique` ou `user`, posição `bottom_right`, `bottom_left`, `top_right` ou `top_left`, e largura e altura de 1 a 80. | time técnico | A parte 1 grava a configuração no mesmo formato. |
