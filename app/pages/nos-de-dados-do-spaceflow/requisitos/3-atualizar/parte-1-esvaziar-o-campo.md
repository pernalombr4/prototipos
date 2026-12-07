# 1. Esvaziar o campo

**Objetivo:** quem monta o fluxo apaga o valor de 1 ou mais campos do item sem excluir o item, depois de confirmar.

**Onde vale:** modal "Operações CRUD › Atualizar", seção Campos da Ação.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN501 | O campo marcado para esvaziar fica sem valor no item a cada execução do nó, e os outros campos ficam como estão (RN931). | "Último lembrete" marcado: depois da execução, PND-0142 fica sem data em "Último lembrete" e com o mesmo Prazo. | Obrigatório |

## Esvaziar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF501 | Cada campo da seção Campos da Ação deve ter a caixa "Esvaziar o campo", fora o campo de anexo, que esvazia pela escolha do arquivo. | Exemplo: os campos "Último lembrete" e "Responsável" têm a caixa, cada um. | Essencial | Obrigatório |
| RF502 | Marcar "Esvaziar o campo" deve abrir a confirmação "Esvaziar <campo>?", com o texto "Em toda execução, o fluxo apaga o valor deste campo no item. Os outros campos ficam como estão." e os botões "Cancelar" e "Esvaziar". | Exemplo: marcar no campo "Último lembrete" abre "Esvaziar Último lembrete?". | Essencial | Obrigatório |
| RF503 | "Cancelar" na confirmação deve deixar a caixa desmarcada. | O campo continua com o valor configurado. | Essencial | Obrigatório |
| RF504 | "Esvaziar" na confirmação deve marcar a caixa, desabilitar o valor do campo e mostrar o aviso "O fluxo apaga o valor deste campo. O item continua, com os outros campos como estão.". | O valor fica cinza e não aceita edição. | Essencial | Obrigatório |
| RF505 | Desmarcar a caixa deve habilitar o valor do campo de novo, sem confirmação. | O valor volta a aceitar texto e variável. | Importante | Obrigatório |
| RF506 | Quando o nó executa, a execução deve apagar o valor de cada campo marcado (RN501). | Exemplo: "Último lembrete" de PND-0142 fica vazio depois da execução. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P501 | O fluxo pode esvaziar um campo obrigatório da categoria? | produto | Uma recusa na RN501 para campo obrigatório. |
