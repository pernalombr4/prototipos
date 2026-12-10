# 5. Validação pública

**Objetivo:** qualquer pessoa, sem login, confere se a EnspaceSign selou um documento e se ele não mudou depois da assinatura, pelo código de validação ou pelo PDF.

**Depende de:** 4. Prova e conclusão.

**Onde vale:** a página pública "Validar documento assinado", sem login; o botão "Abrir a página de validação" da aba "Prova e validade" da página da EnspaceSign; "Validar documento" no detalhe do envelope concluído.

**Protótipo:** https://pernalombr4.github.io/prototipos/assinatura-do-enspace/ ("Ir para" › "Validação pública"). Os códigos que existem no protótipo são K7QM-28XD-41PL e R3TX-90KD-57MA.

## Página de validação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF401 | A página "Validar documento assinado" deve abrir sem login e ter o campo "Código de validação", em maiúsculas, com o exemplo "XXXX-XXXX-XXXX", e o botão "Validar", desabilitado com o campo vazio. | Abrir a página numa janela anônima mostra o campo. | Essencial | Obrigatório |
| RF402 | Quando o código é de um envelope concluído da EnspaceSign, a página deve mostrar "Documento íntegro", o título e a referência do envelope, a data de conclusão e, para cada participante que assina, o nome, o papel e a data da assinatura. | Exemplo: K7QM-28XD-41PL mostra "Documento íntegro" e os 2 signatários. | Essencial | Obrigatório |
| RF403 | Quando o código não pertence a um envelope concluído da EnspaceSign, a página deve mostrar "Nenhum documento com este código" e "Confira o código no rodapé do PDF. Ele tem 12 letras e números." | Exemplo: AAAA-BBBB-CCCC mostra o aviso. | Essencial | Obrigatório |
| RF404 | A página deve aceitar o PDF assinado arrastado para "Ou arraste o PDF assinado aqui" e comparar o SHA-256 do arquivo com o SHA-256 que o ENSPACE gravou na conclusão. | O PDF baixado do envelope mostra "Documento íntegro". | Essencial | Obrigatório |
| RF405 | Se o SHA-256 do PDF arrastado é diferente de cada PDF selado pelo ENSPACE, a página deve dizer que o arquivo não confere com um documento assinado. | Abrir o PDF assinado, mudar 1 palavra, salvar e arrastar não mostra "Documento íntegro". | Essencial | Obrigatório |

## Portas para a validação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF406 | A aba "Prova e validade" da página da EnspaceSign deve ter a seção "Página pública de validação", com o texto "Qualquer pessoa confere um documento assinado pelo código impresso no rodapé." e o botão "Abrir a página de validação". | O botão abre a página de validação numa aba nova. | Importante | Obrigatório |
| RF407 | O botão "Validar documento", no bloco "Prova da assinatura" e em "Mais ações" do envelope concluído, deve abrir a página de validação com o código do envelope preenchido. | O campo abre com o código do envelope. | Importante | Desejável |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI401 | Consulta pública de validação, sem login. Rota <a definir>. | Deve receber o código de validação ou o SHA-256 do arquivo e devolver só o título, a referência, a data de conclusão e o nome, o papel e a data de cada assinatura; o e-mail, o CPF e o IP ficam de fora. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P401 | Qual o texto exato do resultado de RF405 (PDF alterado)? O protótipo não mostra essa tela. | Produtos | O texto de RF405 |
| P402 | A consulta pública tem limite de tentativas por IP, contra quem tenta adivinhar códigos? | Segurança | Um limite na rota de RI401 |
