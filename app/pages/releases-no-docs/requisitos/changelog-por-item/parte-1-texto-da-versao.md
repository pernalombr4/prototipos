# 1. Texto da versão na trilha

**Objetivo:** quem lê a aba Releases lê o que mudou em cada versão ali mesmo, sem abrir um post, e copia o link de um
item para mandar a outra pessoa.

**Onde vale:** a aba Releases (`/<idioma>/releases/docs`), no corpo de cada versão da linha do tempo.

**Protótipo:** https://pernalombr4.github.io/prototipos/releases-no-docs/.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN401 | Cada item tem 1 tipo só: novidade, melhoria ou correção. | O nó de espera por data do Spaceflow é novidade. | Obrigatório |
| RN402 | Cada versão mostra no máximo 2 rótulos: o tamanho (minor, patch) e "Exige ação". Beta, acesso antecipado, o estado "liberando" e o público parcial vão no título do item. | "Spaceflow: nó de espera por data (beta)." | Obrigatório |

## Texto recolhido (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF401 | O texto de cada versão deve vir recolhido quando a página abre. | Abrir a aba mostra cada versão só com a data, os rótulos, o título e o resumo. | Essencial | Obrigatório |
| RF402 | O resumo da versão deve contar os itens por tipo, a partir dos itens da versão. | A 3.4.0 com 2 novidades e 2 melhorias mostra "Esta release apresenta 4 itens: 2 novidades e 2 melhorias." | Importante | Obrigatório |
| RF403 | O botão "Mostrar mais", logo abaixo do texto e acima da linha do rodapé, deve abrir o texto da versão e virar "Mostrar menos". | Clique em "Mostrar mais" na 3.4.0 abre Novidades e Melhorias, e o botão vira "Mostrar menos". | Essencial | Obrigatório |
| RF404 | O botão "Mostrar menos" deve recolher o texto da versão e voltar a "Mostrar mais". | Clique em "Mostrar menos" na 3.4.0 deixa só o título e o resumo. | Essencial | Obrigatório |
| RF405 | Só o botão "Mostrar mais" ou "Mostrar menos" deve abrir e recolher o texto. | Clique no título ou no resumo não abre o texto. | Importante | Obrigatório |

## Seções e itens (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF406 | O texto da versão deve ter as seções Novidades, Melhorias e Correções, nessa ordem, com título de nível 3. A seção sem item não aparece. | A 3.3.7, só com correção, mostra só "Correções". | Essencial | Obrigatório |
| RF407 | Cada novidade e cada melhoria deve ser 1 parágrafo: o título em negrito, terminado em ponto, o resumo e o link "Saiba mais" para a documentação do item. | "Spaceflow: nó de espera por data. O fluxo pausa até a data de um campo. Saiba mais" | Essencial | Obrigatório |
| RF408 | Cada correção deve ser 1 linha de uma lista, sem resumo nem link. | Em Correções da 3.3.7, cada correção é 1 linha. | Importante | Obrigatório |
| RF409 | O título do item deve trazer entre parênteses, conforme RN402, o acesso (beta, acesso antecipado), "liberando, para todos até <data>" e "liberado para alguns workspaces", quando o item tem. | "Tarefas: quadro com raias (acesso antecipado, liberado para alguns workspaces)." | Importante | Obrigatório |

## Links (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF410 | O título de cada seção deve ter a âncora `<âncora da versão>-<seção>` e, no clique, copiar o endereço completo com a âncora, pôr a âncora na barra do navegador e mostrar o toast "Link copiado" com o endereço. | Clique em "Novidades" da 3.4.0 copia `.../releases/docs#v3-4-0-novidades` e mostra "Link copiado". | Importante | Obrigatório |
| RF411 | O título em negrito de cada novidade e melhoria deve ter a âncora do item, conforme RN301, e, no clique, copiar o endereço completo com a âncora do item, pôr a âncora na barra do navegador e mostrar o toast "Link copiado". | Clique em "Integrações: webhooks com nova assinatura de segurança." copia o endereço com a âncora do item. | Importante | Obrigatório |
| RF412 | Quando a página abre com a âncora de uma seção ou de um item, o sistema deve abrir o texto da versão, rolar até o ponto e acender o fundo do item por 2,6 s. | Abrir o endereço com a âncora do item dos webhooks mostra a 3.4.0 aberta, com o item aceso no meio da tela. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI401 | Schema do conteúdo da release no `en-docs` | Deve aceitar, por versão, a lista de itens com: âncora, tipo, título, resumo, link da documentação, acesso (beta, acesso antecipado), o estado "liberando" com a data em que chega a cada workspace e o público parcial. Nome dos campos: <a definir>; o dado de exemplo do protótipo traz um, com os campos novos marcados `PROPOSTA:`. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P401 | Os itens de cada versão ficam no frontmatter do post da versão ou numa coleção própria de changelog, que existe também para a versão sem post (patch e versão em breve)? | dev do `en-docs` | Onde o redator escreve o item; com a coleção própria, a versão sem post entra sem post falso no Blog |
| P402 | Os itens ficam em campos do conteúdo (RI401) ou em markdown no corpo do post? Em markdown, o título de seção que copia o link e mostra o toast (RF410) muda o título de nível 3 de toda a documentação, e o título em negrito com âncora (RF411) pede um componente de texto novo no `en-docs`, que hoje só tem o do diagrama. | dev do `en-docs` | Em campos, a página desenha no código dela os títulos com link, as âncoras e o botão "Mostrar mais", e nenhum componente de texto muda |
