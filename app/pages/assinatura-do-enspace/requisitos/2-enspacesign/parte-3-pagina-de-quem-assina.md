# 3. Página de quem assina

**Objetivo:** cada participante recebe um link único por e-mail e, sem criar conta, confirma a identidade pelo canal escolhido, lê o documento até o fim, adota a assinatura, aceita o meio eletrônico e assina, ou recusa com motivo.

**Depende de:** 2. Novo envelope.

**Onde vale:** o e-mail com o link; a página pública de assinatura, na casca de Acesso Externo, sem login; os passos "Confirmar identidade", "Ler o documento" e "Assinar", o comprovante, a recusa e o link expirado.

**Protótipo:** https://pernalombr4.github.io/prototipos/assinatura-do-enspace/ ("Ir para" › "E-mail com o link", "Confirmar identidade por código", "Ler o documento", "Adotar a assinatura", "Link expirado"). O código de teste do protótipo é 482915.

## E-mail com o link (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | Quando chega a vez de um participante que assina, o ENSPACE deve enviar ao participante o e-mail de "ENSPACE Assinaturas", com o assunto "<workspace> enviou um documento para você assinar", quem pediu, o título do envelope, a validade do link e o botão "Revisar e assinar". | Exemplo: Ana Ribeiro, da Vértice Engenharia, envia o aditivo; Rafael recebe "Vértice Engenharia enviou um documento para você assinar". | Essencial | Obrigatório |
| RF202 | O link do e-mail deve ser único por participante, valer até o fim do prazo do envelope e vir com o aviso "Este link é só seu. Não encaminhe este e-mail." | O link de Rafael abre a página com o nome de Rafael; o de Bruno abre a de Bruno. | Essencial | Obrigatório |
| RF203 | Os participantes da mesma ordem devem receber o e-mail ao mesmo tempo, e os da ordem seguinte, quando cada participante que assina da ordem anterior assina (RN907). | Com Rafael na ordem 1 e Bruno na ordem 2, Bruno recebe o e-mail quando Rafael assina. | Essencial | Obrigatório |
| RF204 | Com "Enviar lembretes a quem ainda não assinou" ligado no padrão da página da EnspaceSign, o ENSPACE deve reenviar o e-mail, no intervalo escolhido, a cada participante da vez que ainda não assinou, até o fim do prazo. | Com intervalo de 2 dias, quem recebeu o link na segunda-feira recebe o lembrete na quarta-feira. | Importante | Obrigatório |

## Confirmar a identidade (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF205 | Quando o participante tem "Código por e-mail", "Código por SMS" ou "Código por WhatsApp", a página deve enviar um código de 6 dígitos ao canal e pedir o código, com o destino mascarado. | Exemplo: código por e-mail para "r******@empreiteira.example". | Essencial | Obrigatório |
| RF206 | Quando o participante tem mais de 1 canal de código, a página deve pedir 1 código por canal, um depois do outro, e mostrar o próximo canal abaixo do campo. | Com e-mail e WhatsApp, depois do código do e-mail aparece "Próximo: código por WhatsApp". | Importante | Obrigatório |
| RF207 | Cada código deve aceitar até 5 tentativas erradas. | Errar 1 vez mostra "Código incorreto. 4 tentativas restantes." | Essencial | Obrigatório |
| RF225 | Cada código errado deve gravar o evento "Errou o código" na trilha do envelope. | 2 erros gravam 2 eventos "Errou o código". | Essencial | Obrigatório |
| RF208 | O botão "Enviar outro código" deve ficar desabilitado por 30 s depois de cada envio, com a contagem "Enviar outro código em <n> s". | Depois de 30 s, o botão se habilita e envia um código novo. | Importante | Obrigatório |
| RF209 | Quando o participante tem só "Somente o link do e-mail", a página deve abrir direto no passo "Ler o documento". | Participante com o link não vê o passo do código. | Essencial | Obrigatório |

## Ler o documento (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF210 | O passo deve mostrar o PDF do envelope com "Página <n> de <t>", o botão "Baixar PDF" e o lugar da assinatura do participante marcado com "Sua assinatura entra aqui". | O marcador aparece no lugar do participante que abriu o link. | Essencial | Obrigatório |
| RF211 | O botão "Continuar" deve ficar desabilitado até o participante rolar o documento até o fim, com a dica "Role até o fim do documento para continuar." | Rolar até a última página habilita "Continuar". | Essencial | Obrigatório |

## Adotar a assinatura (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF212 | O campo "Nome completo" deve vir com o nome do participante no envelope, sem edição. | O campo aparece preenchido e desabilitado. | Importante | Obrigatório |
| RF213 | Com "Pedir o CPF de quem assina" ligado no padrão da página da EnspaceSign, o passo deve ter o campo opcional "CPF", com a máscara 000.000.000-00 e a ajuda "Sai no certificado de conclusão. Fora do Brasil, deixe em branco." | Com a chave desligada, o campo não aparece. | Importante | Obrigatório |
| RF214 | O passo deve oferecer "Desenhar" e "Digitar"; em "Desenhar", a área de desenho com "Limpar"; em "Digitar", a assinatura com o nome completo. | Desenhar e clicar em "Limpar" apaga o desenho. | Essencial | Obrigatório |
| RF215 | O passo deve ter a caixa de aceite "Li o documento inteiro e concordo em assinar por meio eletrônico. A minha assinatura eletrônica vale como a manuscrita." com os links "Consentimento para documentos eletrônicos" e "Aviso de privacidade". | Os 2 links abrem a janela "Consentimento para documentos eletrônicos" com os 4 itens do protótipo e o botão "Entendi". | Essencial | Obrigatório |
| RF216 | O botão "Assinar documento" deve ficar desabilitado até haver assinatura desenhada ou digitada e o aceite marcado, com a dica "Desenhe ou digite a assinatura e marque o aceite." | Marcar o aceite sem desenhar mantém o botão desabilitado. | Essencial | Obrigatório |
| RF217 | Ao assinar, o ENSPACE deve gravar na trilha os eventos "Abriu o documento", "Confirmou a identidade" (1 por canal), "Aceitou assinar por meio eletrônico" e "Assinou", cada um com a hora e o IP do servidor (RN908) e o navegador. | A trilha do envelope mostra os 4 eventos com IP e hora com segundos. | Essencial | Obrigatório |

## Recusar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF218 | O botão "Recusar" do passo "Ler o documento" deve abrir a janela "Recusar o documento?", com o campo obrigatório "Motivo" e o botão "Recusar documento", desabilitado com o motivo vazio. | Digitar o motivo habilita "Recusar documento". | Essencial | Obrigatório |
| RF219 | Ao recusar, o ENSPACE deve gravar o evento "Recusou" com o motivo, levar o envelope ao status "Recusado", enviar o motivo por e-mail a quem enviou e mostrar "Recusa registrada". | O detalhe do envelope mostra "<nome> recusou" e "Motivo: <motivo>". | Essencial | Obrigatório |

## Fim (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF220 | Depois de assinar, a página deve mostrar "Documento assinado", a data e a hora da assinatura no horário de Brasília e "Você já pode fechar esta página." | A página mostra "Assinatura registrada em <data e hora>, horário de Brasília." | Essencial | Obrigatório |
| RF221 | Se ainda faltam assinaturas, o comprovante deve dizer "Quando todos assinarem, a cópia do documento assinado chega em <e-mail>." | O e-mail é o do participante que assinou. | Importante | Obrigatório |
| RF222 | Se a assinatura conclui o envelope, o comprovante deve mostrar o código de validação, o botão "Baixar o documento assinado" e "A cópia do documento assinado foi enviada para <e-mail>." | O código tem o formato XXXX-XXXX-XXXX. | Importante | Obrigatório |
| RF223 | Se o prazo do envelope venceu, o link deve abrir "Este link expirou" e "Peça um novo link a <workspace>." | Abrir o link depois do prazo mostra a página de link expirado. | Essencial | Obrigatório |
| RF224 | Os passos "Confirmar identidade", "Ler o documento" e "Assinar" devem aparecer no topo da página, com o passo atual marcado. | Participante só com o link vê "Ler o documento" marcado ao abrir. | Importante | Obrigatório |

## Restrições (RS)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RS201 | A página de quem assina deve abrir sem login e sem conta no ENSPACE. Imposta por: produtos, decisão do protótipo em 10/12/2026. | Abrir o link numa janela anônima chega ao passo do código. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P201 | O que acontece depois das 5 tentativas erradas: o código fica bloqueado, "Enviar outro código" devolve as 5 tentativas, ou o participante precisa de um link novo? | Produtos | RF207 e RF208 |
| P202 | O link de um envelope cancelado abre a mesma página de link expirado ou uma página própria de envelope cancelado? | Produtos | RF223 |
| P203 | O membro do workspace que assina também usa esta página pelo link, ou assina de dentro do ENSPACE com nova autenticação? | Produtos | Uma porta de assinatura dentro do ENSPACE para membros |
