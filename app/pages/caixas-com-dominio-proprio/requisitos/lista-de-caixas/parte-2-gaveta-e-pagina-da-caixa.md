# 2. Gaveta e página da caixa

**Objetivo:** quem administra o workspace abre a caixa pela linha, vê os dados dela e troca o nome sem botão de
salvar, na gaveta lateral ou na página da caixa, que mostram o mesmo conteúdo.

**Depende de:** 1. Lista padrão das caixas.

**Onde vale:** a lista de Caixas de E-mail, a gaveta da caixa e a página da caixa.

**Protótipo:** https://pernalombr4.github.io/prototipos/caixas-com-dominio-proprio/, tela "Caixas de E-mail", clique na
linha da caixa Contratos.

## Abrir a caixa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | O clique na linha da caixa deve abrir a gaveta da caixa pela direita, sem trocar de tela. As células da tabela não são link. | O clique no nome Contratos abre a gaveta, e a lista continua atrás dela. | Essencial | Obrigatório |
| RF102 | A gaveta deve mudar de largura ao arrastar a borda esquerda. | Arrastar a borda para a esquerda alarga a gaveta. | Desejável | Opcional |
| RF103 | O menu Ações da linha deve abrir a gaveta por "Ver" e a página da caixa, com o nome da caixa na trilha, por "Ir para a página". | "Ir para a página" na caixa Contratos abre a página, e a trilha termina em "Contratos". | Essencial | Obrigatório |
| RF104 | A gaveta e a página devem mostrar o resumo da caixa à esquerda e as abas à direita, com o conteúdo igual nas 2. | O resumo e as abas da gaveta são os mesmos da página. | Essencial | Obrigatório |
| RF105 | "Editar caixa", no menu Ações da linha, deve abrir a gaveta na aba Dados. | "Editar caixa" abre a gaveta com a aba Dados ativa. | Importante | Obrigatório |

## Painel da caixa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF106 | O resumo deve mostrar o nome da entidade "Caixa de e-mail", o ícone, o nome da caixa, o endereço e, em Detalhes, o Endereço, o Domínio, a data de criação e a data do último e-mail recebido. | O resumo da caixa Contratos mostra "Criada em 01/12/2026, 11:02" e "Último e-mail recebido 08/12/2026, 09:41". | Essencial | Obrigatório |
| RF107 | O resumo deve ter o menu de 3 pontos com "Ir para a página" (só na gaveta) e "Deletar", conforme RN902. | Na gaveta, o menu do resumo leva à página da caixa. | Importante | Obrigatório |
| RF108 | O resumo deve recolher e expandir pelo botão de recolher painel. | Recolhido, o resumo dá a largura às abas. | Desejável | Opcional |

## Aba Dados (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF109 | A aba Dados deve mostrar o Nome para editar e o Endereço e o Domínio travados, com o motivo (RN901). | O Endereço `contratos@escritorio-exemplo.com.br` aparece travado, com o texto de por que não se edita. | Essencial | Obrigatório |
| RF110 | Quando a pessoa sai do campo Nome ou aperta Enter com um nome diferente do salvo, o sistema deve salvar o nome e mostrar o toast "Caixa <nome> salva.". A aba não tem botão Salvar nem Descartar. | Trocar Contratos por "Contratos e acordos" e apertar Enter salva; a lista e o resumo mostram o nome novo. | Essencial | Obrigatório |
| RF111 | Se o campo Nome fica vazio ao sair dele, o sistema deve manter o nome salvo e não chamar a API. | Apagar o nome e sair do campo volta para "Contratos", sem toast. | Importante | Obrigatório |

## Aba Histórico (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF112 | A aba Histórico deve listar os eventos da caixa, do mais novo ao mais antigo, cada um com a data e a hora, o título e 1 frase: "Caixa criada", com o endereço, e "Último e-mail recebido", com a data da mensagem mais recente da caixa. | Na caixa Contratos, "Último e-mail recebido, 08/12/2026, 09:41" vem antes de "Caixa criada, 01/12/2026, 11:02". | Importante | Obrigatório |
| RF113 | Quando a caixa tem 0 e-mails recebidos, o Histórico deve mostrar só "Caixa criada". | A caixa Financeiro, sem e-mail recebido, mostra 1 evento. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S3 | A data do último e-mail recebido sai da mensagem mais recente da caixa, pela lista de mensagens que o produto já tem. | Dev do back | Sem essa leitura, o resumo e o Histórico ficam sem a data, até o back guardar o último recebimento |
| P1 | Hoje, deletar uma caixa no develop respondeu "Forbidden" para uma conta administradora. Deletar pela gaveta usa a mesma permissão da lista? | Dev do back | Se o erro for da permissão, o Deletar da gaveta herda o mesmo erro |
