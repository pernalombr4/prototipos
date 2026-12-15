# 1. Dono, configuração e campos da base

**Objetivo:** quem cria a base escolhe o dono dela, e quem edita a base define os campos que toda entrada tem.

**Onde vale:** o modal "Nova base de conhecimento"; o modal "Configurar <base>", aberto por "Editar" no menu da base
e por "Configurar a base" na engrenagem da tela da base.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Lista de bases" › "Nova base"; menu ⋮
de Respostas a ofícios judiciais › "Editar".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN071 | Cada campo da base tem nome e um dos tipos Lista, Texto, Número ou Data. O campo Lista tem opções. | País, Lista com Argentina, Chile, Colômbia, México e Peru. | Obrigatório |

## Dono na Nova base (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF071 | O modal "Nova base de conhecimento" deve ter o campo obrigatório "Dono", depois de Descrição, com os membros do workspace, o "?" e a ajuda do protótipo (RN906). | Helena abre o modal: Dono vem com "Helena Prado"; a lista oferece os 6 membros. | Essencial | Obrigatório |
| RF072 | "Criar base" deve gravar o dono escolhido. | Base criada com Rafael Monteiro como dono: o "Configurar" mostra Rafael. | Essencial | Obrigatório |

## Configurar a base: Geral (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF073 | O modal "Configurar <base>" deve ter as abas Geral e Campos. | O modal de Respostas a ofícios judiciais abre na aba Geral. | Essencial | Obrigatório |
| RF074 | A aba Geral deve ter Nome, Descrição e Dono, com o "?" e a ajuda do Dono. | Geral mostra "Respostas a ofícios judiciais", a descrição e Rafael Monteiro. | Essencial | Obrigatório |
| RF075 | A aba Geral deve ter, no fim, "Excluir a base", com o texto "As entradas vão para a lixeira por 30 dias.", abrindo a confirmação "Excluir a base <nome>?" do "Enviar para Lixeira" da lista. | "Excluir a base" abre "Excluir a base Respostas a ofícios judiciais?". | Importante | Obrigatório |
| RF076 | Excluir a base deve mandar as entradas dela para a lixeira (RN904). | Base com 76 entradas excluída: as 76 ficam na lixeira por 30 dias. | Essencial | Obrigatório |
| RF077 | O "Salvar" do modal deve gravar as 2 abas de uma vez. | Dono trocado e campo novo criado, e Salvar: as 2 mudanças ficam. | Essencial | Obrigatório |
| RF078 | "Cancelar" deve fechar o modal sem gravar. | Dono trocado e Cancelar: o dono continua o mesmo de antes. | Essencial | Obrigatório |

## Configurar a base: Campos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF396 | A aba Campos deve mostrar, abaixo do texto de explicação, a linha fixa "Os campos são opcionais: a entrada salva só com o título.", com o ícone de informação. | A aba Campos de Respostas a ofícios judiciais mostra a linha acima da lista de campos, também com a base sem campo. | Importante | Desejável |
| RF079 | A aba Campos deve listar os campos da base, cada um com nome, tipo e, no tipo Lista, as opções. | Respostas a ofícios judiciais mostra País e Tipo de ofício (Lista), Órgão emissor (Texto) e Prazo de resposta (dias) (Número). | Essencial | Obrigatório |
| RF080 | "Novo campo" deve criar uma linha com o nome, o tipo e, no tipo Lista, as opções, escritas uma a uma com Enter (RN071). | Campo "Assunto", Lista, com "Benefícios" e "Jornada": a linha mostra as 2 opções. | Essencial | Obrigatório |
| RF081 | "Remover o campo <nome>" deve tirar o campo da base. | Órgão emissor removido e salvo: a entrada não mostra mais o campo. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P071 | O campo removido apaga o valor gravado nas entradas, ou só esconde o campo? | produto e dev do back | Com o valor guardado, o campo volta com os valores se for criado de novo |
| P072 | Trocar o tipo de um campo que já tem valor nas entradas é permitido? | produto | Com a troca permitida, falta a regra de conversão dos valores |
| P073 | O nome do campo pode ficar vazio ou repetir outro campo da mesma base? Suposição S071: não pode, e o "Salvar" aponta o campo. | produto | Com a suposição confirmada, entra a validação no "Salvar" |
