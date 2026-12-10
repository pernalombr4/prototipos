# 3. Quadro Assinatura no item

**Objetivo:** quem abre o item criado pelo formulário vê o estado da assinatura e o documento assinado, e sabe quando um dado do documento mudou depois da assinatura, com a opção de enviar a nova versão para assinar.

**Depende de:** 2. Assinar ao enviar.

**Onde vale:** a tela do item com envelope da assinatura do formulário: o quadro "Assinatura" e o aviso abaixo das abas.

**Protótipo:** https://pernalombr4.github.io/prototipos/assinatura-do-enspace/ ("Ir para" › "Item assinado e editado depois").

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN201 | O documento assinado não muda quando o item muda depois da assinatura. | Mudar o valor mensal de R$ 18.400,00 para R$ 19.950,00 mantém R$ 18.400,00 no PDF assinado. | Obrigatório |

## Quadro Assinatura (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | A tela do item com envelope da assinatura do formulário deve mostrar o quadro "Assinatura", com o status do envelope, "Assinado por <n> de <t>" e cada participante com o papel e o status. | Exemplo: envelope concluído mostra "Concluído" e "Assinado por 2 de 2". | Essencial | Obrigatório |
| RF202 | Com o envelope concluído, o quadro deve ter o botão "Ver documento assinado", que abre o PDF assinado. | Envelope aguardando não mostra o botão. | Essencial | Obrigatório |
| RF203 | O quadro deve ter o botão "Ver envelope", que abre o detalhe do envelope em Módulos › Assinaturas. | Clicar abre o detalhe do envelope do item. | Importante | Obrigatório |
| RF204 | Item sem envelope da assinatura do formulário não deve mostrar o quadro "Assinatura". | Item criado pela tabela da categoria não tem o quadro. | Essencial | Obrigatório |

## Dado alterado depois da assinatura (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF205 | Quando um campo usado no documento assinado muda depois da conclusão do envelope, a tela do item deve mostrar, logo abaixo das abas, o aviso "O item mudou depois da assinatura", com quem mudou, quando, o valor antigo e o valor novo (RN201). | Exemplo: o valor mensal muda de R$ 18.400,00 para R$ 19.950,00 em 08/12/2026; o aviso mostra quem mudou e os 2 valores. | Essencial | Obrigatório |
| RF206 | Abaixo do campo alterado, a tela do item deve mostrar "No documento assinado: <valor antigo>". | Exemplo: abaixo de "Valor mensal" aparece "No documento assinado: R$ 18.400,00". | Importante | Obrigatório |
| RF207 | O aviso deve ter o botão "Enviar nova versão para assinatura", que cria um envelope novo com o documento gerado com os valores atuais do item, o título com "(v2)" e os mesmos participantes, e mostra o toast "Nova versão enviada". | Exemplo: depois do clique, o quadro mostra o envelope "Contrato de prestação · Lima Transportes (v2)" aguardando. | Essencial | Obrigatório |
| RF208 | Mudança em campo que não entra no documento assinado não deve mostrar o aviso. | Mudar o status do item não mostra o aviso. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P201 | Como o ENSPACE sabe quais campos entram no documento: pelas variáveis do modelo do Gerar Arquivo, e, com "As respostas do formulário", por cada campo do formulário? | Produtos e devs | RF205 e RF208 |
| P202 | Com mais de 1 envelope no item (v1, v2), o quadro mostra só o mais recente ou a lista de versões? | Produtos | RF201 |
| P203 | O aviso some quando a nova versão é assinada, ou quando alguém o dispensa? | Produtos | RF205 |
