# 4. Chancelas do workspace

**Objetivo:** quem administra o workspace cadastra em um lugar só as chancelas que os fluxos aplicam nos arquivos.

**Onde vale:** Configurações › Chancelas, item novo do menu lateral.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, botão "Cadastro de chancelas" da barra da base.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN101 | Uma chancela usada em fluxo não pode ser excluída. | Jurídico Aurora, usada em 3 fluxos, não sai do cadastro. | Obrigatório |
| RN102 | O nome da chancela é único no workspace, sem diferenciar maiúscula de minúscula. | "filial bogotá" é recusado quando "Filial Bogotá" existe. | Obrigatório |

## O menu e a lista (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | O menu lateral deve mostrar o item "Chancelas" em Configurações, abaixo de "Gestão de Membros", enquanto a opção de carimbo personalizado está ligada (RN903). | O item abre a tela, com a trilha "<workspace> › Configurações › Chancelas". | Essencial | Obrigatório |
| RF102 | A tela deve mostrar o título, a descrição e o botão "Nova chancela". | O cabeçalho aparece como no protótipo. | Importante | Obrigatório |
| RF103 | A lista deve mostrar as colunas Ações, Chancela (miniatura, nome e nome do arquivo), Descrição, "Usada em" e "Atualizada em", com Ações em primeiro. Descrição vazia mostra "-". | Exemplo: "Filial Bogotá", com a miniatura e a data da última troca. | Essencial | Obrigatório |
| RF104 | "Usada em" deve mostrar em quantos fluxos a chancela foi escolhida: "Nenhum fluxo", "1 fluxo" ou "<n> fluxos". | Exemplo: Jurídico Aurora mostra "3 fluxos". | Importante | Obrigatório |
| RF105 | O menu ⋮ da coluna Ações deve oferecer Editar e Excluir. | O menu abre com as 2 ações. | Essencial | Obrigatório |
| RF106 | O clique na linha deve abrir a edição da chancela. | Exemplo: o clique em Filial Bogotá abre "Editar chancela". | Importante | Desejável |
| RF107 | O rodapé da lista deve ter a paginação das tabelas novas do produto, com 10, 25, 50 ou 100 por página. | Exemplo: "Mostrando 1 a 6 de 6 resultados". | Desejável | Desejável |

## Criar e editar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF108 | "Nova chancela" deve abrir o modal com Nome (obrigatório), Descrição e Imagem (obrigatória, por clique ou arraste). | O modal abre com os 3 campos vazios. | Essencial | Obrigatório |
| RF109 | Se falta o nome ou a imagem, Salvar deve manter o modal aberto e mostrar "Informe o nome." e "Envie a imagem da chancela.". | Com o modal vazio, os 2 erros aparecem juntos. | Essencial | Obrigatório |
| RF110 | Se o nome já existe, Salvar deve mostrar "Já existe uma chancela com esse nome." (RN102). | Exemplo: "filial bogotá". | Essencial | Obrigatório |
| RF111 | Se o arquivo não é PNG nem JPEG ou passa de 5 MB, o campo Imagem deve recusar o arquivo e dizer o motivo. | Exemplo: um GIF é recusado. | Importante | Obrigatório |
| RF112 | Editar deve abrir o modal com o nome, a descrição e a imagem atual, com o botão "Trocar a imagem". | Exemplo: Filial Bogotá abre com a imagem dela. | Essencial | Obrigatório |
| RF113 | Ao trocar a imagem de uma chancela usada em fluxo, o modal deve avisar que a imagem nova vale a partir da próxima execução e em quantos fluxos (RN904). | Exemplo: "A imagem nova vale para os 3 fluxos que usam a chancela a partir da próxima execução. Os documentos já gerados não mudam.". | Importante | Obrigatório |

## Excluir (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF114 | Excluir deve pedir confirmação com "A chancela sai do cadastro e não pode ser recuperada.". | Exemplo: Diretoria financeira, sem fluxo, sai da lista ao confirmar. | Essencial | Obrigatório |
| RF115 | Se a chancela é usada em fluxo, a confirmação deve mostrar "Usada em <n> fluxos. Troque a chancela nesses fluxos antes de excluir." e o botão Excluir desligado (RN101). | Exemplo: Jurídico Aurora mostra "Usada em 3 fluxos". | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | Quem vê e edita o cadastro de chancelas? Proposta: quem administra o workspace, como em Gestão de Membros. | produto | Quem vê o item no menu. |
| P102 | Quando a opção é desligada, as chancelas cadastradas continuam guardadas e voltam ao ligar de novo? Proposta: continuam. | produto | O RF101. |
