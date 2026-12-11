# 1. Módulo em Configurações › Sistema e item no menu

**Objetivo:** quem administra o workspace liga o módulo Base de conhecimento no quadro Módulos, e o item Bases de
conhecimento aparece no menu. Ao desligar, vê onde as bases são usadas antes de confirmar.

**Onde vale:** Configurações › Sistema, aba Informações Básicas, quadro Módulos; o menu lateral, seção Módulos; a
tela Bases de conhecimento com o módulo desligado.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. Na barra de baixo, "Sistema".

## O interruptor no quadro Módulos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | O quadro Módulos deve ter o interruptor "Base de conhecimento", depois de Juridico, com o "?" e o texto de ajuda do protótipo. | O quadro mostra Correção Monetária, Comparações, Juridico e Base de conhecimento; o "?" abre a ajuda. | Essencial | Obrigatório |
| RF002 | O "Salvar" do quadro Módulos deve gravar o estado do interruptor na chave de módulos do workspace, junto dos outros módulos. | Base de conhecimento ligada e salva; recarregada a página, o interruptor continua ligado e Juridico continua como estava. | Essencial | Obrigatório |
| RF003 | Enquanto quem abre a tela não pode alterar os módulos (RN901), o interruptor deve aparecer sem permitir a troca. | Joana Freitas abre Sistema: o interruptor Base de conhecimento está desabilitado. | Essencial | Obrigatório |
| RF004 | Quando o módulo é ligado e salvo, o toast "Dados alterados com sucesso!" deve trazer a ação "Abrir as bases", que abre a tela Bases de conhecimento. | Ligado e salvo, "Abrir as bases" no toast abre a lista de bases. | Importante | Desejável |

## Desligar o módulo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF005 | Quando o módulo é desligado e o workspace tem 1 ou mais bases, o "Salvar" deve abrir a confirmação "Desligar a Base de conhecimento?" antes de gravar, com o número de bases no texto (RN902). | Com 4 bases, o texto começa por "As 4 bases saem do menu". | Essencial | Obrigatório |
| RF006 | A confirmação deve listar, em "Onde as bases são usadas hoje", cada agente de IA que tem 1 ou mais bases do workspace entre as bases que consulta, com o nome do agente, "Agente de IA" e o nome da base. | O agente Respostas a ofícios aparece como "Agente de IA · Respostas a ofícios judiciais". | Importante | Obrigatório |
| RF007 | "Cancelar" deve fechar a confirmação, voltar o interruptor para ligado e não gravar nada. | Cancelado, o interruptor volta a ligado e o menu continua com o item. | Essencial | Obrigatório |
| RF008 | "Desligar" deve gravar o módulo desligado e tirar o item Bases de conhecimento do menu. | Confirmado, o menu perde o item, e o toast "Dados alterados com sucesso!" aparece. | Essencial | Obrigatório |
| RF009 | Quando o workspace não tem base, desligar e salvar deve gravar sem a confirmação. | Workspace sem base: desligado e salvo, o toast aparece direto. | Importante | Obrigatório |

## O item no menu (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF010 | Enquanto o módulo está ligado, o menu lateral deve mostrar o item "Bases de conhecimento" na seção Módulos, depois de Assinaturas, abrindo a tela Bases de conhecimento. | Módulo ligado: Módulos mostra Assinaturas e Bases de conhecimento; o clique abre a lista. | Essencial | Obrigatório |
| RF011 | Enquanto o módulo está desligado, o menu não deve mostrar o item. | Módulo desligado: Módulos mostra só Assinaturas. | Essencial | Obrigatório |
| RF012 | Se alguém abre a tela Bases de conhecimento pelo endereço com o módulo desligado, a tela deve mostrar "O módulo Base de conhecimento está desligado", sem a lista. | O endereço da lista, com o módulo desligado, mostra o estado de módulo desligado. | Essencial | Obrigatório |
| RF013 | No estado de módulo desligado, quem pode alterar os módulos deve ver o texto que aponta para Configurações › Sistema e o botão "Abrir Sistema", que abre Sistema. | Helena vê "Abrir Sistema"; o clique abre Sistema. | Importante | Obrigatório |
| RF015 | No estado de módulo desligado, quem não pode alterar os módulos deve ver "Peça a quem administra o workspace para ligar o módulo.", sem botão. | Joana vê só o pedido. | Importante | Obrigatório |
| RF014 | A trilha da tela deve mostrar "Bases de conhecimento", no idioma da pessoa. | Em espanhol, a trilha mostra "Bases de conocimiento". | Importante | Obrigatório |

## Não funcionais, restrições e transição (RNF, RS, RT)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RT001 | Até a entrega do épico "Permissão das bases de conhecimento no cargo", o item do menu aparece para todo membro do workspace com o módulo ligado. Critério de fim: o épico 2 entregue. | Com o módulo ligado, Joana Freitas vê o item. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P001 | O texto da confirmação diz que as bases deixam de ser consultadas pelo BENI, pelos agentes e pelo Spaceflow, e isso só passa a valer com os épicos 6 e 7. Até lá, a confirmação sai com o texto do protótipo ou com um texto que fala só do menu? | produto | Com o texto só do menu, os 3 idiomas ganham uma versão provisória |
| P002 | Qual nome de chave guarda o módulo na chave de módulos do workspace? | dev do back | Nenhuma no comportamento; o front e o back usam a mesma chave |
