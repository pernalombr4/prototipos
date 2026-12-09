# 2. Chancela do workspace no nó

**Objetivo:** quem monta o fluxo liga a chancela no nó, escolhe uma chancela do cadastro do workspace, a posição, o tamanho e as páginas; o PDF gerado sai com a chancela em todas as páginas ou só na última.

**Depende de:** o card [Chancela no centro superior e no centro inferior da página](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEBCE9AE2B032C42408C05FA66AEDAB), que leva as posições centrais à aplicação da chancela no PDF.

**Onde vale:** seção Chancela do modal "Gerar documento"; o card do nó no canvas; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, cenário "Automático, com chancela".

## A seção Chancela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF601 | Com o Formato PDF, o modal deve mostrar a seção Chancela por último, com a chave "Inserir chancela", desligada no nó novo, e a descrição "Aplica uma chancela no PDF. Documento DOCX, DOC, ODT ou RTF é convertido para PDF antes.". | O nó novo com o Formato PDF mostra a seção com a chave desligada. | Essencial | Obrigatório |
| RF602 | Enquanto o Formato não é PDF, o modal não deve deixar ligar a chancela (RN931). | Exemplo: com o Formato XLSX, a chancela não pode ser ligada. | Essencial | Obrigatório |
| RF603 | Com a chave ligada, o formulário deve mostrar os campos "Tipo de chancela", "Páginas", "Posição da chancela" e "Tamanho da chancela". | Os 4 campos aparecem abaixo da chave. | Essencial | Obrigatório |
| RF604 | O campo "Tipo de chancela" deve oferecer "Chancela do workspace", marcada no nó novo, com a ajuda "Uma chancela do cadastro do workspace, a mesma em toda execução.". | A opção aparece na lista, com o "?". | Essencial | Obrigatório |
| RF605 | O campo "Posição da chancela" deve oferecer 6 posições, nesta ordem: Superior esquerdo, Superior central, Superior direito, Inferior esquerdo, Inferior central e Inferior direito, com Inferior direito marcado no nó novo. | O nó novo mostra "Inferior direito", e a lista tem Superior central e Inferior central. | Essencial | Obrigatório |
| RF606 | Ao lado dos campos, o formulário deve mostrar a miniatura de 2 páginas, uma do meio e a última, com a chancela na posição escolhida e nas páginas escolhidas. | Exemplo: com "Somente a última página", só a página da frente mostra a chancela; trocar para Superior central move a chancela para o centro do alto da página. | Desejável | Desejável |
| RF607 | O campo "Tamanho da chancela" deve oferecer "Automático (tamanho da imagem, até 80×80)", marcado no nó novo, e "Personalizado", que mostra Largura e Altura com a instrução "De 1 a 80." (RN933). | Exemplo: Personalizado mostra os 2 campos de número. | Essencial | Obrigatório |

## A chancela do cadastro (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF614 | Com "Chancela do workspace", o formulário deve mostrar o campo "Chancela", com as chancelas do workspace do cadastro, sem as dos membros (RN939), o placeholder "Selecione uma chancela" e a instrução "As chancelas ficam em Configurações › Chancelas.". | Exemplo: a lista mostra Jurídico Aurora, Filial Buenos Aires, Filial Bogotá e Diretoria financeira. | Essencial | Obrigatório |
| RF615 | Cada opção do campo "Chancela" deve ter o "?" com a descrição da chancela. | Exemplo: o "?" de Filial Bogotá mostra "Advogado responsável: Andrés Galeano.". | Importante | Desejável |
| RF619 | A chancela escolhida deve aparecer em miniatura ao lado do campo "Chancela", com fundo claro também no tema escuro. | Exemplo: escolher Filial Bogotá mostra a miniatura dela ao lado do campo. | Importante | Desejável |
| RF616 | Ao lado do campo "Chancela", o botão "Gerenciar chancelas" deve abrir Configurações › Chancelas. | O botão abre a tela do cadastro. | Importante | Desejável |
| RF617 | Se a chancela do workspace está ligada sem chancela escolhida, "Salvar e fechar" deve mostrar "Selecione uma chancela." e não salvar. | O modal continua aberto com a mensagem no campo. | Essencial | Obrigatório |
| RF618 | O campo "Páginas" deve oferecer "Todas as páginas", marcada no nó novo, com a ajuda "A chancela entra no mesmo lugar de cada página.", e "Somente a última página", com a ajuda "A chancela entra somente na última página do documento gerado, como uma assinatura. Os PDFs juntados no fim ficam sem chancela." (RN932). | As 2 opções aparecem, cada uma com o "?". | Essencial | Obrigatório |

## A aplicação no PDF e o resumo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF611 | Quando o nó executa com a chancela do workspace, a execução deve aplicar a imagem que o cadastro tem naquela hora (RN935), na posição escolhida, nas páginas escolhidas (RN932) e no tamanho configurado (RN933). | Exemplo: PDF de 3 páginas com "Somente a última página" sai com a chancela Filial Bogotá no canto inferior direito da página 3. | Essencial | Obrigatório |
| RF612 | Se a chancela escolhida no nó não existe mais no cadastro ou a imagem não pode ser lida, a execução do nó deve parar e dizer o motivo (RN934). | Exemplo: chancela excluída; a execução mostra o erro e não entrega o PDF. | Essencial | Obrigatório |
| RF613 | Com a chancela do workspace ligada, o resumo do card no canvas deve terminar com "Com a chancela <nome>.", e com "Chancela somente na última página." quando as páginas são só a última. | Exemplo: "Contrato de prestação de serviços em PDF. Com a chancela Jurídico Aurora.". | Desejável | Desejável |
