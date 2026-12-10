# 4. Prova e conclusão

**Objetivo:** quando o último participante assina, o ENSPACE sela o PDF, anexa o certificado de conclusão e guarda a prova; quem envia vê no detalhe do envelope a verificação de cada pessoa, a trilha completa e a prova, e exporta o pacote para perícia.

**Depende de:** 3. Página de quem assina.

**Onde vale:** o PDF assinado; Módulos › Assinaturas › detalhe do envelope da EnspaceSign (topo, faixa de estado, Participantes, Documento, Trilha de auditoria, Detalhes e "Prova da assinatura").

**Protótipo:** https://pernalombr4.github.io/prototipos/assinatura-do-enspace/ ("Ir para" › "Envelope concluído, com a prova", "Envelope aguardando, na fila" e "Envelope recusado, com o motivo").

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN301 | O PDF assinado e a trilha de auditoria de um envelope da EnspaceSign são somente leitura para cada pessoa, inclusive quem administra o workspace. | Nem quem administra apaga um evento da trilha. | Obrigatório |
| RN302 | Cada envelope concluído da EnspaceSign tem 1 código de validação único, com 12 letras e números no formato XXXX-XXXX-XXXX. | K7QM-28XD-41PL. | Obrigatório |

## Conclusão do envelope (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | Quando o último participante que assina assina (RN907), o envelope deve ir ao status "Concluído" e gravar na trilha "Envelope concluído" e "PDF selado pelo ENSPACE". | Com 2 signatários e 1 observador, a 2ª assinatura conclui o envelope. | Essencial | Obrigatório |
| RF302 | Na conclusão, o ENSPACE deve selar o PDF com o certificado digital do ENSPACE e anexar o certificado de conclusão como última página. | O PDF assinado tem 1 página a mais que o original. | Essencial | Obrigatório |
| RF303 | O certificado de conclusão deve trazer a referência do envelope, o SHA-256 do original, a data e a hora da conclusão (UTC-3) e, para cada participante que assina, o nome, o e-mail, o CPF quando informado, a verificação, o IP e a hora da assinatura. | O certificado do ENV-412 mostra os 2 signatários com IP e hora com segundos. | Essencial | Obrigatório |
| RF304 | Cada página do PDF assinado deve ter no rodapé o código de validação (RN302) e o número da página sobre o total. | Rodapé "Código de validação: K7QM-28XD-41PL · 2/3". | Essencial | Obrigatório |
| RF305 | O ENSPACE deve calcular o SHA-256 do PDF original no envio e o do PDF assinado na conclusão. | O detalhe mostra os 2 códigos, diferentes entre si. | Essencial | Obrigatório |
| RF306 | Na conclusão, o ENSPACE deve enviar a cópia do PDF assinado ao e-mail de cada participante. | Cada signatário recebe o e-mail com o PDF assinado. | Importante | Obrigatório |

## Detalhe do envelope (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF307 | Em Participantes, cada pessoa deve mostrar a verificação escolhida, com o ícone de cada canal. | Rafael mostra "Código por e-mail"; um participante com o link mostra "Link". | Importante | Obrigatório |
| RF308 | Para cada participante da vez (status Enviado ou Visualizado) num envelope "Aguardando assinaturas", Participantes deve ter o botão "Copiar link de assinatura", que copia o link e mostra "Link copiado. Ele vale só para esta pessoa e pede a verificação dela." | Participante que já assinou não tem o botão. | Importante | Desejável |
| RF309 | A seção Documento deve ter "Original" e "Assinado"; o assinado aparece depois da conclusão, com o certificado de conclusão na última página. | Envelope aguardando mostra só "Original". | Essencial | Obrigatório |
| RF310 | A "Trilha de auditoria" deve mostrar cada evento com data e hora com segundos, o IP do servidor, o navegador, o canal usado na verificação, cada tentativa errada de código e o motivo da recusa, com a nota "Horário de Brasília (UTC-3), registrado pelo servidor." | Exemplo: "Confirmou a identidade por SMS · 10/12/2026 14:02:31 · IP 177.92.64.118". | Essencial | Obrigatório |
| RF311 | A trilha deve ter o filtro "Tudo" e 1 opção por participante, com o primeiro nome. | Clicar em "Marcos" mostra só os eventos de Marcos Lima. | Desejável | Desejável |
| RF312 | Os Detalhes devem mostrar o "Tipo de documento" e o "Nível da assinatura" do envelope (RN901). | Envelope com 1 pessoa só com o link mostra Simples. | Importante | Obrigatório |
| RF313 | O bloco "Prova da assinatura" deve mostrar o SHA-256 do original, o SHA-256 do assinado, o código de validação, o certificado de conclusão, "Selado com o certificado digital do ENSPACE" e "O documento assinado e a trilha não podem ser alterados." (RN301). | Envelope concluído mostra os 5 dados. | Essencial | Obrigatório |
| RF314 | Antes da conclusão, o bloco "Prova da assinatura" deve dizer "O PDF é selado e o certificado de conclusão é gerado quando todos assinarem." | Envelope aguardando mostra o texto no lugar dos códigos. | Importante | Obrigatório |
| RF315 | O topo do detalhe deve mostrar as ações conforme a tabela a seguir. Política: Única. | Linha 2: envelope aguardando mostra "Enviar lembrete" e, em "Mais ações", "Cancelar envelope". | Essencial | Obrigatório |
| RF316 | "Exportar pacote de prova" deve gerar 1 arquivo ZIP com o PDF assinado, o certificado de conclusão e a trilha completa e mostrar "Pacote de prova gerado". | O ZIP tem os 3 arquivos. | Essencial | Obrigatório |
| RF317 | "Cancelar envelope" deve pedir confirmação em "Cancelar o envelope?" e, confirmado, parar os links na hora e manter na trilha as assinaturas já feitas. | Depois de cancelar, a faixa diz "Envelope cancelado" e "Os links não funcionam mais." | Essencial | Obrigatório |
| RF318 | No detalhe de um envelope de provedor externo, a trilha deve dizer "A prova deste envelope fica com a <provedor>. O documento assinado e o log vêm de lá." | Envelope da ClickSign mostra o texto no lugar da trilha da EnspaceSign. | Importante | Desejável |

| Linha | Status do envelope | Ações visíveis | Em "Mais ações" |
|---|---|---|---|
| 1 | Concluído | "Baixar documento assinado" e "Exportar pacote de prova" | "Validar documento" |
| 2 | Aguardando assinaturas | "Enviar lembrete" | "Cancelar envelope" |
| 3 | Recusado, Cancelado ou Expirado | nenhuma | "Exportar pacote de prova" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P301 | O pacote de prova de um envelope recusado, cancelado ou expirado leva o PDF original no lugar do assinado? | Produtos | RF316, linha 3 da tabela de ações |
