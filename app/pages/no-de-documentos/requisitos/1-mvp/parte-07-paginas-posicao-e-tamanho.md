# 7. Carimbar arquivos: páginas, posição e tamanho

**Objetivo:** quem monta o fluxo escolhe em que páginas, em que lugar e em que tamanho a imagem entra.

**Depende de:** 6. Carimbar arquivos: o nó e a chancela do workspace.

**Onde vale:** seção "Posição" do modal do nó Carimbar arquivos; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, nó Carimbar arquivos, seção "Posição".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN241 | Com "Todas as páginas", a imagem entra no mesmo lugar de cada página do arquivo. Com "Somente a última página", entra só na última página de cada arquivo. | 2 arquivos de 3 páginas com "Somente a última página" recebem a imagem na página 3 de cada um. | Obrigatório |
| RN242 | No tamanho Automático, a imagem entra no tamanho dela, até 80 por 80 pontos. No Personalizado, entra na largura e na altura escolhidas, cada uma de 1 a 80. | Personalizado de 60 por 40 aplica a imagem em 60 por 40. | Obrigatório |

## Os campos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF241 | O modal deve ter a seção "Posição", entre "Carimbo" e "Arquivo gerado". | A seção aparece aberta no nó novo. | Importante | Obrigatório |
| RF242 | O campo "Páginas" deve oferecer "Todas as páginas", marcada no nó novo, e "Somente a última página". | A lista mostra as 2 opções, cada uma com a ajuda dela. | Essencial | Obrigatório |
| RF243 | O campo "Posição na página" deve oferecer os 4 cantos, o centro superior e o centro inferior, com o canto inferior direito marcado no nó novo. | A lista mostra as 6 posições. | Essencial | Obrigatório |
| RF244 | O campo "Tamanho da imagem" deve oferecer Automático, marcado no nó novo, e Personalizado, que mostra Largura e Altura de 1 a 80 (RN242). | Exemplo: escolher Personalizado mostra os 2 campos. | Importante | Obrigatório |
| RF245 | A seção deve mostrar a prévia de 2 páginas, com a imagem no lugar e nas páginas escolhidas. | Exemplo: "Somente a última página" tira a imagem da página de trás. | Desejável | Desejável |
| RF246 | O card do nó deve dizer "na última página" ou "em todas as páginas", conforme a escolha. | Exemplo: "Filial Bogotá, na última página.". | Desejável | Desejável |

## A execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF247 | A execução deve aplicar a imagem nas páginas, na posição e no tamanho escolhidos (RN241, RN242). | Exemplo: última página, centro inferior e 60 por 40. | Essencial | Obrigatório |
