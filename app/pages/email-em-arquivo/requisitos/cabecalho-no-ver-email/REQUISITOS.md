# Requisitos: Cabeçalho do e-mail na janela Ver E-mail

**Problema:** a janela Ver E-mail mostra só o corpo do e-mail. Sem remetente, destinatário, data e status, a pessoa não confere para quem e quando o e-mail saiu, e um print da janela não prova o envio.

**Proposta:** a janela Ver E-mail mostra, acima do corpo, o cabeçalho do envio: De, Para, Cc, Data do envio, Status e, com erro, o Motivo. Usa os dados que o ENSPACE já guarda de cada envio; só a tela muda.

**Onde vale:** Configurações › E-mails › E-mails Enviados e a pasta E-mails da tela do item, na janela Ver E-mail, aberta pelo menu da linha.

**Protótipo:** https://pernalombr4.github.io/prototipos/email-em-arquivo/. Na barra de baixo, "E-mails Enviados" e "Proposta"; no menu ▾ de uma linha, "Ver E-mail".

**Fora do escopo:** exportar o e-mail em arquivo, que é o épico "E-mail enviado em arquivo"; os eventos de entrega e abertura do provedor.

**Relevância:** Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN501 | O Cco de um envio não pode aparecer no cabeçalho da janela Ver E-mail. | Envio com 2 endereços em Cco: o cabeçalho mostra De, Para e Cc, sem os 2 endereços. | Obrigatório |

## Cabeçalho (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF501 | Quando o membro abre a janela Ver E-mail, o sistema deve mostrar acima do corpo as linhas De, Para e Data do envio do envio aberto. | Exemplo: e-mail 4812, de contratos@aurora.example.org para financeiro@lumenlog.example.com; as 3 linhas aparecem acima do corpo. | Essencial | Obrigatório |
| RF502 | Quando o envio tem endereço em Cc, o sistema deve mostrar a linha Cc com os endereços. | Envio sem Cc: a linha Cc não aparece. | Importante | Obrigatório |
| RF503 | A linha Data do envio deve mostrar a data, a hora e o fuso horário. | Exemplo: "08/12/2026 12:03 (Horário de Brasília)". | Importante | Obrigatório |
| RF504 | O sistema deve mostrar a linha Status com o rótulo e a cor que a coluna Status da lista usa para o status. | Envio com erro: a linha mostra "Erro" na cor da coluna. | Essencial | Obrigatório |
| RF505 | Quando o status do envio é Erro, o sistema deve mostrar a linha Motivo com a mensagem de erro guardada no envio. | Exemplo: e-mail 4807 com erro; a linha Motivo mostra a mensagem do provedor. Envio com status Enviado: sem a linha Motivo. | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | A mensagem de erro guardada no envio se lê sem tradução para a pessoa (texto do provedor) ou precisa de um texto do ENSPACE para cada erro? | Dev | RF505 ganha a lista de mensagens |
| P2 | A Data do envio é a hora em que o e-mail saiu ou a hora em que o envio foi criado? Os 2 valores existem no envio. | Dev | RF503 diz qual data |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |
