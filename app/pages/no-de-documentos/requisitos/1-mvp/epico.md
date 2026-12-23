# Épico: MVP: gerar, aprovar e carimbar um PDF no Spaceflow

**Problema:** o Spaceflow não gera documento, não leva arquivo à aprovação e não aplica chancela. Quem precisa de um contrato aprovado e chancelado preenche o modelo fora do fluxo, anexa o arquivo e carimba à mão, ou usa o fluxo antigo da categoria, que tem 1 chancela por workspace.

**Proposta:** 1 fluxo faz o caminho inteiro. O nó novo Gerar PDF preenche um modelo com os dados do fluxo. O nó Aprovação, que já existe, passa a levar o arquivo na tarefa e a decidir o que acontece quando o prazo final acaba. O nó novo Carimbar arquivos aplica a chancela no arquivo aprovado: a do workspace, a de quem aprovou ou outra imagem. As chancelas ficam em um cadastro novo, em Configurações. Este épico é tudo o que o protótipo mostra com o botão "MVP" ligado.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo (a lista "Nós Disponíveis" e os nós Gerar PDF, Aprovação e Carimbar arquivos); Configurações › Chancelas, tela nova; Gestão de Membros, no botão Chancela do modal do membro; a tarefa de aprovação; a execução do fluxo.

**Depende de:** o card [Chancela no centro superior e no centro inferior da página](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEBCE9AE2B032C42408C05FA66AEDAB), para as 2 posições centrais da parte 7.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 23/12/2026. O protótipo abre no MVP, com o fluxo Start, Gerar PDF, Aprovação e Carimbar arquivos. Na barra da base da tela, "Tarefa de quem aprova" e "Cadastro de chancelas" abrem as outras 2 telas. Os textos em português, inglês e espanhol estão no alternador de idioma. A barra, o aviso de abertura e as marcas do que é novo são guias do protótipo e não entram no produto.

**Regra de lançamento:** as 17 partes formam o MVP e vão juntas ao cliente.

**Fora do escopo:** o nó Gerar DOCX e a edição do arquivo na tarefa, que são do épico "Gerar DOCX no Spaceflow"; o nó Gerar planilha, do épico "Gerar planilha no Spaceflow"; o nó Juntar arquivos, do épico "Juntar arquivos no Spaceflow"; escolher o modelo por variável; gravar o arquivo em um campo do item, que é do nó Operações CRUD; a chancela da tarefa do fluxo antigo; a assinatura com assinantes e prova de autoria.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Gerar PDF: o nó, o modelo e o arquivo](parte-01-gerar-pdf-o-no.md) | O nó na lista, a escolha do modelo da categoria, o nome do arquivo e o PDF como variável de saída |  | É a base: já gera o PDF quando os nomes do modelo e do fluxo são iguais |
| [2. Gerar PDF: mapa de variáveis](parte-02-mapa-de-variaveis.md) | A ligação entre cada variável do modelo e um dado do fluxo | 1 | Precisa do modelo escolhido |
| [3. Gerar PDF: listas no mapa](parte-03-listas-no-mapa.md) | A ligação entre o trecho que se repete no modelo e uma lista do fluxo | 2 | Usa as linhas do mapa |
| [4. Chancelas do workspace](parte-04-chancelas-do-workspace.md) | O item no menu, a lista, criar, editar, trocar a imagem e excluir |  | O nó Carimbar arquivos escolhe a chancela neste cadastro |
| [5. Chancelas dos membros](parte-05-chancelas-dos-membros.md) | A quem a chancela pertence e o botão Chancela do modal do membro gravando no cadastro | 4 | Usa a lista e o modal do cadastro |
| [6. Carimbar arquivos: o nó e a chancela do workspace](parte-06-carimbar-o-no.md) | O nó na lista, os arquivos a carimbar, a chancela do cadastro e os arquivos carimbados | 4 | Já carimba no canto inferior direito de cada página |
| [7. Carimbar arquivos: páginas, posição e tamanho](parte-07-paginas-posicao-e-tamanho.md) | Em que páginas, em que lugar e em que tamanho a imagem entra | 6 | Completa a aplicação da imagem |
| [8. Carimbar arquivos: chancela de um membro por variável](parte-08-chancela-por-variavel.md) | A chancela da pessoa que uma variável identifica, como quem aprovou | 5 e 6 | Usa o campo Chancela e as chancelas dos membros |
| [9. Aprovação: ajustes de tela](parte-09-ajustes-de-tela.md) | O aviso na seção Ação e o campo "Vincular um item a esta tarefa?" em Definição da Tarefa |  | Só tela, com o que o produto já tem: pode sair a qualquer momento |
| [10. Aprovação: arquivos no nó e na tarefa](parte-10-arquivos-na-aprovacao.md) | O campo Arquivos no nó, os arquivos na tarefa e a variável de saída | 9 | O aviso da seção Ação passa a citar os arquivos |
| [11. Aprovação: quando o prazo final acabar](parte-11-prazo-final.md) | A escolha do que acontece com a tarefa e com o fluxo, com a 3ª saída "Prazo esgotado" |  | Fecha as 3 saídas do fluxo do protótipo |
| [12. Carimbar arquivos: imagem sem relação com chancela](parte-12-imagem.md) | Um logotipo ou selo, enviado no nó ou recebido do fluxo, e o nó sem a opção de carimbo personalizado | 6 | Acrescenta a 2ª origem da imagem |
| [13. Chancelas: busca, filtros e ordem da lista](parte-13-busca-filtros-e-ordem.md) | A busca, o período, os filtros rápidos e o filtro e a ordem por coluna | 4 e 5 | Melhora a lista pronta |
| [14. Modelo no nó: o texto com variáveis](parte-14-texto-com-variaveis.md) | A escolha entre o modelo da categoria e o modelo montado no nó, e o editor com as variáveis | 1 | É a base das partes 15 a 17 |
| [15. Modelo no nó: mostrar apenas se](parte-15-mostrar-apenas-se.md) | O trecho que aparece só quando a condição é atendida, com texto alternativo | 14 | Entra no editor |
| [16. Modelo no nó: repetir um trecho](parte-16-repetir-um-trecho.md) | O trecho que se repete por registro de uma lista do fluxo | 14 | Entra no editor |
| [17. Modelo no nó: tabela de itens](parte-17-tabela-de-itens.md) | A tabela com os itens de uma categoria dentro do texto | 14 | Entra no editor |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O nó guarda o arquivo que gera ou carimba no workspace e o entrega na variável de saída. O arquivo recebido não muda, e o novo só entra em um campo do item pelo nó Operações CRUD. | O contrato gerado continua sem chancela, e o carimbado é outro arquivo. | Obrigatório |
| RN902 | Uma variável sem dado do fluxo sai em branco no documento. | O modelo tem "Cláusula de reajuste" e o fluxo não: o local dela fica em branco. | Obrigatório |
| RN903 | O cadastro de chancelas só existe no workspace com a opção "Habilitar carimbo personalizado em documentos" ligada, em Configurações, na seção Sistema. | Com a opção desligada, o menu não mostra Chancelas. | Obrigatório |
| RN904 | O nó guarda qual é a chancela, e não a imagem. A imagem aplicada é a que o cadastro tem na hora da execução, e os documentos já gerados não mudam. | Trocar a imagem de Filial Bogotá muda os PDFs das próximas execuções. | Obrigatório |
| RN905 | Uma imagem que não pode ser aplicada interrompe a execução do nó com o motivo. O fluxo não segue com arquivo sem carimbo. | O membro da variável não tem chancela: a execução para e diz o nome dele. | Obrigatório |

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
| P901 | Se a geração do PDF falha (modelo apagado, erro na conversão), a execução para no nó e mostra o motivo, ou segue sem o arquivo? Proposta: parar e mostrar o motivo. | produto | O tratamento de erro das partes 1 a 3 e 14 a 17. |
| P902 | O arquivo que nenhum nó grava em um item fica guardado no workspace sem prazo ou sai depois de um tempo? | time técnico | A RN901. |
| S901 | Suposição: a geração usa o preenchimento dos Templates de Documentos e a conversão para PDF que o produto já tem, e o texto montado no nó gera a mesma marcação deles. O texto alternativo da condição vira uma 2ª condição, oposta à 1ª, porque a marcação de hoje não tem "senão". | time técnico | O esforço das partes 1 e 14 a 16. |
