# Épico: Revisão do documento

**Problema:** no Spaceflow, o documento gerado segue no fluxo sem que ninguém o confira. Não há tarefa para uma pessoa aprovar ou rejeitar o documento e chancelar ao aprovar, como faz a tarefa de chancela do fluxo antigo.

**Proposta:** o nó "Gerar documento" ganha o Modo de execução Manual: o nó gera o documento e cria uma tarefa para uma
pessoa revisar. A pessoa abre a tarefa na gaveta de tarefas que o produto já tem, confere o documento, escolhe Aprovado
ou Rejeitado e conclui; o fluxo segue pela saída da decisão. Com a chancela ligada, aprovar aplica a chancela de quem
revisa, como na tarefa de chancela do fluxo antigo, ou a chancela do cadastro. Quem monta o fluxo pode liberar alguns
modelos e algumas chancelas, e quem revisa escolhe na tarefa o modelo do documento e a chancela que entra ao aprovar.

**Onde vale:** seção Execução do modal "Gerar documento" (Configurações › Estrutura › Spaceflow › um fluxo); a tarefa
de revisão, aberta em Tarefas › Rápidas e em cada lugar que abre a gaveta de tarefa; a execução do fluxo.

**Depende de:** o épico "Gerar documento no Spaceflow": o nó, o formulário e o arquivo gerado. As partes 5 e 6
dependem também do épico "Chancela no documento".

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 04/12/2026 e, com a escolha de
modelo e chancela por quem revisa, em 07/12/2026: o nó nos cenários "Manual, com chancela", "Manual, sem chancela" e
"Manual, quem revisa escolhe modelo e chancela", e a tarefa no botão "Tarefa de quem revisa" da barra inferior. Os
textos em português, inglês e espanhol estão no alternador de idioma do protótipo. A barra inferior do protótipo é
ferramenta de revisão e não entra no produto.

**Fora do escopo:** a gaveta de tarefa em si (largura, sidebar, abas, "Detalhes da tarefa" e rodapé), que fica como
está; o corte do botão "Salvar alterações" no rodapé com a sidebar aberta, que já acontece hoje; a revisão por mais de
1 pessoa.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial,
Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev
faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande
para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Modo Manual e quem revisa](parte-1-modo-manual-e-quem-revisa.md) | O Modo de execução, quem revisa, as instruções, as saídas Aprovado e Rejeitado e a tarefa criada na execução | | É a base: cria a tarefa que as outras partes usam |
| [2. Prazo da revisão](parte-2-prazo-da-revisao.md) | O prazo da tarefa e o que acontece quando ele vence, com a saída Prazo esgotado | 1 | A revisão já funciona sem prazo |
| [3. A tarefa de revisão](parte-3-a-tarefa-de-revisao.md) | A seção Ação da tarefa: o documento, a decisão, o motivo e o resultado | 1 | É onde a pessoa decide |
| [4. Editar antes de aprovar](parte-4-editar-antes-de-aprovar.md) | A opção do nó e o botão da tarefa que abrem o documento no editor | 3 | A decisão já funciona sem a edição |
| [5. Chancela de quem revisa](parte-5-chancela-de-quem-revisa.md) | A chancela aplicada ao aprovar, e o aviso de quem não tem chancela | 3 e o épico "Chancela no documento" | Depende da seção Chancela do outro épico |
| [6. Quem revisa escolhe o modelo e a chancela](parte-6-quem-revisa-escolhe.md) | Os modelos e as chancelas liberados no nó, e a escolha deles na tarefa | 3, 5 e o épico "Chancela no documento" | Usa a tarefa, a chancela na aprovação e o cadastro de chancelas |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN951 | A decisão da tarefa define a saída do nó: Aprovado segue pela saída Aprovado, e Rejeitado segue pela saída Rejeitado. | Rejeitado leva ao nó E-mail ligado na saída Rejeitado. | Obrigatório |
| RN952 | O nó tem 1 saída no modo Automático. No modo Manual, o nó tem as saídas Aprovado e Rejeitado e, com "Seguir pela saída Prazo esgotado", a 3ª saída, Prazo esgotado. | Manual com "Manter a tarefa aberta" tem 2 saídas. | Obrigatório |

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
| Exceção deste épico | A gaveta de tarefa, a sidebar, as abas e o rodapé da tarefa seguem o develop, não o protótipo. A tarefa no protótipo copia o develop de 03/12/2026. |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P951 | De onde vem o nome da tarefa? No protótipo, "Revisar o contrato CT-0142" e, com chancela, "Revisar e chancelar o contrato CT-0142". O nó ganha um campo de nome da tarefa, ou o nome sai do nome do nó e do item? | produto | As partes 1 e 5. |
| P952 | Além de quem revisa, quem administra o workspace pode concluir a tarefa? | produto | A parte 3. |
| S951 | Suposição: a tarefa de revisão usa o que o nó Aprovação do Spaceflow já usa para criar a tarefa e esperar a decisão. | time técnico | O esforço das partes 1 e 3. |
