# 1. A base no Início

**Objetivo:** quem monta um fluxo faz o fluxo começar quando uma entrada é criada, atualizada, excluída ou vence numa
base.

**Onde vale:** o modal do nó de Início, com "Iniciar por" em Eventos na Plataforma.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Base de ofícios" › "Onde é usada" ›
"Abrir no Spaceflow" em Revisar procedimentos vencidos › nó de Início.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | O evento Vencida começa o fluxo para a entrada publicada, no dia em que a validade termina ou 7, 15 ou 30 dias antes. | Com "15 dias antes", a entrada que vence em 30/12/2026 começa o fluxo em 15/12/2026. | Obrigatório |
| RN002 | Sem coleção escolhida, o fluxo considera cada coleção da base. | Coleções vazia: entrada de qualquer coleção começa o fluxo. | Obrigatório |

## O Início (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | Enquanto o módulo está ligado, "Entidade do Evento" deve listar cada base do workspace como "(Base de conhecimento) <base>", depois das categorias, com a ajuda do protótipo. | A lista mostra "(Base de conhecimento) Procedimentos do atendimento". | Essencial | Obrigatório |
| RF002 | Com uma base escolhida, o modal deve mostrar "Quando a entrada for", com Criada, Atualizada, Excluída e Vencida, cada uma com o "?" e a ajuda do protótipo. | Base escolhida: o campo aparece no lugar das ações do item. | Essencial | Obrigatório |
| RF003 | Com Vencida, o modal deve mostrar "Quando iniciar", com "No dia do vencimento" e 7, 15 e 30 dias antes (RN001). | Vencida escolhida: "Quando iniciar" vem com "No dia do vencimento". | Essencial | Obrigatório |
| RF004 | O modal deve ter "Coleções", com as coleções da base escolhida, para escolher 0 ou mais (RN002). | Procedimentos do atendimento mostra Acesso e senha e Cobrança. | Importante | Obrigatório |
| RF005 | Cada evento deve começar o fluxo uma vez por entrada que casa com a base, o evento e as coleções. | 2 entradas criadas na coleção Cobrança: o fluxo roda 2 vezes. | Essencial | Obrigatório |
| RF006 | Com Vencida, o fluxo deve começar uma vez por entrada em cada data de validade (RN001). | Entrada renovada e vencida de novo: o fluxo roda outra vez. | Importante | Obrigatório |

## Dados de Saída (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF007 | O painel "Dados de Saída" do Início deve mostrar o evento, a base (id e nome) e a entrada: id, título, conteúdo, coleção, campos da base, status, dono (nome e e-mail), validade, criada em, atualizada em e link. | Em Criada, a árvore mostra Entrada › Campos › Canal e Nível. | Essencial | Obrigatório |
| RF008 | Em Vencida, a entrada deve trazer também "Dias para vencer". | Com "15 dias antes", a variável vale 15. | Importante | Obrigatório |
| RF009 | Em Atualizada, a saída deve trazer "Valores anteriores": título, conteúdo, campos e status antes da mudança. | Título trocado: "Valores anteriores" traz o título antigo. | Importante | Obrigatório |
| RF010 | Em Excluída, a entrada deve vir sem o conteúdo e sem o link. | A árvore de Excluída não mostra Conteúdo nem Link. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P001 | Atualizada dispara também quando só o status muda (publicar, arquivar)? | produto | Disparando, um fluxo de "entrada publicada" usa Atualizada com o filtro de status |
| P002 | A entrada que o próprio fluxo atualiza dispara o fluxo de novo? | dev do back | Disparando, o fluxo pode rodar sem fim |
