# 5. Chancela de quem revisa

**Objetivo:** com a chancela ligada no modo Manual, quem revisa aprova e o PDF sai com a chancela; quem não tem chancela
cadastrada é avisado antes de aprovar.

**Onde vale:** seções Execução e Chancela do modal "Gerar documento", com o modo Manual; a seção "Ação" da tarefa; a
execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, cenário "Manual, com chancela" e, na tarefa,
os botões "Revisora com chancela cadastrada" e "Revisor sem chancela cadastrada" da barra inferior.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN881 | No modo Manual, a chancela do usuário é a do membro que conclui a tarefa com Aprovado, do cadastro de chancelas. | Rafaela Montes aprova; o PDF sai com a chancela dela. | Obrigatório |
| RN882 | No modo Manual com a chancela do usuário, uma tarefa de revisão só pode ser aprovada por quem tem chancela cadastrada. | Otávio Prado, sem chancela, pode rejeitar e não pode aprovar. | Obrigatório |
| RN883 | No modo Manual, a chancela só é aplicada quando a decisão é Aprovado. | Rejeitado entrega o documento sem chancela. | Obrigatório |

## No nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF881 | Com o modo Manual, a ajuda de "Chancela do usuário" deve ser "A chancela de quem aprovar o documento na revisão, cadastrada em Configurações › Chancelas." (RN881). | O "?" da opção mostra esse texto no modo Manual. | Importante | Obrigatório |
| RF882 | Com a chancela do usuário ligada, a lista de "Quem revisa" deve mostrar "(sem chancela)" ao lado de cada membro sem chancela cadastrada. | Exemplo: "Otávio Prado (sem chancela)". | Importante | Desejável |
| RF883 | Quando o membro escolhido em "Quem revisa" não tem chancela cadastrada, o formulário deve mostrar o aviso "<nome> não tem chancela cadastrada. A tarefa avisa e só deixa aprovar depois do cadastro em Configurações › Chancelas.". | Exemplo: escolher Otávio Prado mostra o aviso com o nome dele. | Importante | Obrigatório |
| RF884 | Quando "Quem revisa" é uma variável e a chancela do usuário está ligada, o formulário deve mostrar o aviso "Com quem revisa vindo de uma variável, a chancela é conferida na execução. Se a pessoa não tiver chancela cadastrada, a tarefa avisa e só deixa aprovar depois do cadastro.". | O aviso aparece com a variável no campo. | Importante | Desejável |
| RF885 | Com a chancela ligada no modo Manual, o resumo do card deve terminar com "<quem revisa> revisa e chancela.". | Exemplo: "Rafaela Montes revisa e chancela.". | Desejável | Desejável |
| RF895 | Com a chancela ligada no modo Manual, o painel Variáveis de Saída deve listar também "Chancelado em" (Data). | A variável aparece só com a chancela ligada. | Importante | Obrigatório |

## Na tarefa, antes de decidir (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF886 | Com a chancela ligada, o aviso "Revise o documento" deve dizer "Confira o documento gerado. Ao concluir com Aprovado, a chancela entra <onde> e o fluxo segue pela saída Aprovado.", com <onde> "<posição> de todas as páginas" ou "<posição> da última página", conforme as páginas do nó, e <posição> "no canto <canto>", "no centro superior" ou "no centro inferior". | Exemplo: "no canto inferior direito da última página"; "no centro inferior de todas as páginas". | Importante | Obrigatório |
| RF887 | Abaixo do documento, a seção deve mostrar a chancela que entra e onde: "A sua chancela entra <onde>." na chancela do usuário, e "A chancela <nome> entra <onde>." na chancela do workspace e na chancela por variável. | A linha mostra a imagem da chancela e o texto. | Importante | Obrigatório |
| RF888 | No modal do Visualizar, cada página que recebe a chancela deve mostrar o lugar onde a chancela vai entrar, com "A chancela entra aqui". | Exemplo: com "Somente a última página", só a última página do documento gerado mostra a marca. | Desejável | Desejável |
| RF889 | Se quem revisa não tem chancela cadastrada e o nó usa a chancela do usuário, a seção deve mostrar o aviso "Você não tem chancela cadastrada." com "Peça a quem administra o workspace para cadastrar a sua chancela em Configurações › Chancelas. Até lá, a opção Aprovado fica desligada." e desligar a opção Aprovado (RN882). | Exemplo: Otávio Prado vê o aviso, e Aprovado não marca. | Essencial | Obrigatório |

## Na tarefa, ao concluir (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF890 | Quando quem revisa conclui com Aprovado, a execução deve converter o documento DOCX em PDF e aplicar a chancela na posição, no tamanho e nas páginas do nó, antes de o fluxo seguir (RN881). | Exemplo: com "Somente a última página", o arquivo que segue no fluxo tem a chancela só na última página do documento gerado. | Essencial | Obrigatório |
| RF891 | Enquanto a chancela é aplicada, o botão "Concluir tarefa" deve mostrar o carregamento e o texto "Convertendo para PDF e aplicando a chancela...". | O texto aparece até a conclusão. | Desejável | Desejável |
| RF892 | Depois da aprovação com chancela, a seção deve mostrar "Chancelado em <data e hora> · <n> páginas" na linha do documento, "Chancela aplicada em todas as páginas." ou "Chancela aplicada na última página." na linha da chancela e "Chancelado por <nome> em <data e hora>. O fluxo seguiu pela saída Aprovado." no aviso do resultado. | Exemplo: "Chancelado por Rafaela Montes em 03/12/2026, 14:32.". | Importante | Obrigatório |
| RF893 | Depois da conclusão com Rejeitado, a seção não deve mostrar a linha da chancela (RN883). | A tarefa rejeitada mostra o documento, a decisão e o motivo, sem a chancela. | Importante | Obrigatório |
| RF894 | Se a chancela não pode ser aplicada ao concluir com Aprovado, a tarefa deve mostrar o motivo e continuar aberta. | Exemplo: a chancela do workspace foi excluída do cadastro; a tarefa mostra o erro e não conclui. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P881 | Quando a variável de "Quem revisa" traz alguém sem chancela, a tarefa é criada com o aviso, como com o membro escolhido? | produto | O RF884 e o RF889. |
