# 6. Quem revisa escolhe o modelo e a chancela

**Objetivo:** no modo Manual, quem monta o fluxo libera alguns modelos e algumas chancelas, e quem revisa escolhe na tarefa o modelo do documento e a chancela que entra ao aprovar.

**Onde vale:** seções "De onde vem o documento" e Chancela do modal "Gerar documento", com o modo Manual; a seção "Ação" da tarefa de revisão; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, cenário "Manual, quem revisa escolhe modelo e chancela" e, na tarefa, o botão "Tarefa de quem revisa" da barra inferior.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN961 | A escolha do modelo e a escolha da chancela por quem revisa só existem no modo Manual. Ao voltar para o Automático, o nó passa para "Modelo fixo" e "Chancela do workspace". | Um nó Manual com "Escolhido por quem revisa" que passa para Automático mostra "Modelo fixo". | Obrigatório |
| RN962 | Quem revisa só escolhe entre os modelos e as chancelas que o nó liberou. | O nó liberou Jurídico Aurora e Filial Bogotá: a tarefa não oferece Filial Buenos Aires. | Obrigatório |
| RN963 | Com a chancela escolhida por quem revisa, a tarefa só é concluída com Aprovado depois da escolha da chancela. A decisão Rejeitado não pede a chancela. | Aprovado sem chancela escolhida não conclui. | Obrigatório |

## No nó: o modelo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF961 | O campo "Como escolher o modelo" deve oferecer também "Escolhido por quem revisa", com a ajuda "Quem revisa escolhe entre os modelos liberados aqui. Disponível no modo Manual.". | A opção aparece na lista, com o "?". | Essencial | Obrigatório |
| RF962 | No modo Automático, a opção deve aparecer desligada, com "(Disponível no modo Manual.)" no rótulo (RN961). | Exemplo: no modo Automático, a opção não marca. | Importante | Obrigatório |
| RF963 | Com "Escolhido por quem revisa", o formulário deve mostrar o campo "Modelos que quem revisa pode escolher", de escolha múltipla, com os Templates de Documentos da categoria, o placeholder "Selecione os modelos" e a instrução "A tarefa abre com o 1º modelo da lista. Ao trocar, o documento é gerado de novo.". | Exemplo: escolher 2 modelos mostra os 2 no campo. | Essencial | Obrigatório |
| RF964 | Com o campo "Modelos que quem revisa pode escolher" vazio, "Salvar e fechar" deve mostrar "Selecione ao menos 1 modelo." e não salvar. | O modal continua aberto com a mensagem no campo. | Essencial | Obrigatório |
| RF965 | Com o modelo escolhido por quem revisa, o resumo do card no canvas deve começar com "<n> modelos para quem revisa escolher, em <formato>.". | Exemplo: "2 modelos para quem revisa escolher, em PDF.". | Desejável | Desejável |

## No nó: a chancela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF966 | O campo "Tipo de chancela" deve oferecer também "Escolhida por quem revisa", com a ajuda "Quem revisa escolhe entre as chancelas liberadas aqui. Disponível no modo Manual.", desligada no modo Automático com "(Disponível no modo Manual.)" no rótulo (RN961). | No modo Manual, a opção marca; no Automático, não. | Essencial | Obrigatório |
| RF967 | Com "Escolhida por quem revisa", o formulário deve mostrar o campo "Chancelas que quem revisa pode escolher", de escolha múltipla, com as chancelas do workspace do cadastro, sem as dos membros, o placeholder "Selecione as chancelas", a instrução "A tarefa pede a escolha da chancela antes de aprovar." e o botão "Gerenciar chancelas". | Exemplo: liberar Jurídico Aurora, Filial Buenos Aires e Filial Bogotá mostra as 3 no campo. | Essencial | Obrigatório |
| RF968 | Com o campo "Chancelas que quem revisa pode escolher" vazio, "Salvar e fechar" deve mostrar "Selecione ao menos 1 chancela." e não salvar. | O modal continua aberto com a mensagem no campo. | Essencial | Obrigatório |

## Na tarefa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF969 | Com o modelo escolhido por quem revisa, a seção Ação deve mostrar o campo "Modelo" acima do documento, com os modelos liberados no nó (RN962), o 1º marcado, e a instrução "Ao trocar o modelo, o documento é gerado de novo.". | Exemplo: a tarefa abre com Contrato de prestação de serviços marcado. | Essencial | Obrigatório |
| RF970 | Ao trocar o modelo, a tarefa deve gerar o documento de novo com o modelo escolhido, com o carregamento no campo, e mostrar o toast "Documento gerado com o modelo <nome>.". | Exemplo: escolher o modelo em espanhol mostra o documento em espanhol e o toast. | Essencial | Obrigatório |
| RF971 | Com a chancela escolhida por quem revisa, a seção Ação deve mostrar o campo "Chancela" abaixo do documento, com as chancelas liberadas no nó (RN962), o placeholder "Selecione a chancela" e o "?" com "A chancela que entra no documento ao aprovar.". | O campo aparece vazio quando a tarefa abre. | Essencial | Obrigatório |
| RF972 | Com a chancela escolhida, o campo deve mostrar a miniatura dela e a linha "A chancela <nome> entra <posição> de todas as páginas.", ou "da última página" quando o nó aplica só na última, com <posição> "no canto <canto>", "no centro superior" ou "no centro inferior". | Exemplo: "A chancela Filial Bogotá entra no canto inferior direito da última página."; "A chancela Filial Bogotá entra no centro superior de todas as páginas.". | Importante | Obrigatório |
| RF973 | Concluir com Aprovado sem chancela escolhida deve mostrar "Selecione a chancela para aprovar." no campo e não concluir (RN963). | A tarefa continua aberta com a mensagem. | Essencial | Obrigatório |
| RF974 | Quando quem revisa conclui com Aprovado, a execução deve entregar o documento gerado com o modelo escolhido e aplicar a chancela escolhida na posição, no tamanho e nas páginas do nó. | Exemplo: o PDF sai com o modelo em espanhol e a chancela Filial Bogotá na última página. | Essencial | Obrigatório |
