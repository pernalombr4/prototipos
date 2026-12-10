# Épico: EnspaceSign, assinatura eletrônica própria

**O que é:** a EnspaceSign entra como 6º provedor do módulo de assinaturas: a assinatura eletrônica do próprio ENSPACE, sem credencial e sem conta em outro serviço. Quem envia escolhe como cada pessoa confirma a identidade e vê ao vivo o nível jurídico do envelope. Quem assina usa uma página pública, sem criar conta. O ENSPACE guarda a prova (PDF selado, SHA-256, certificado de conclusão e trilha com hora e IP do servidor), e qualquer pessoa valida o documento pelo código impresso no rodapé. O campo de assinatura que existe só no código sai do produto.

**Onde vale:** Configurações › Integrações › Apps e a página da EnspaceSign; Módulos › Assinaturas (lista, Novo envelope e detalhe do envelope); a janela do nó Assinatura eletrônica no Spaceflow; o e-mail com o link; a página pública de quem assina e a de validação.

**Protótipo:** https://pernalombr4.github.io/prototipos/assinatura-do-enspace/, aprovado em 10/12/2026. Na barra de baixo, o seletor "Jornada" mostra os passos de "Envelope avulso" e "Spaceflow", e "Ir para" abre cada tela. Os textos nos 3 idiomas estão no controle "Idioma" da barra de baixo. A barra de baixo é ferramenta de revisão e não entra no produto.

**Regra de lançamento:** a EnspaceSign só vai para o cliente depois de um advogado validar o nível avançado, os termos de uso da assinatura e o texto do aceite da página de quem assina.

**Fora do escopo:**
- a selfie com documento, que o protótipo mostra entre os canais e fica para depois, com o carimbo do tempo ICP-Brasil;
- a assinatura qualificada: a EnspaceSign não emite certificado ICP-Brasil, e o envelope que a pede vai pela Certisign;
- o fluxo da categoria: a tarefa Integração continua só com os 5 provedores externos;
- a assinatura do formulário e o quadro do envelope no item (épico "Assinatura ao enviar o formulário");
- a cobrança por envelope;
- os rótulos novos da janela do nó para todos os provedores (documento "Janela do nó Assinatura eletrônica com termos técnicos e seleção única").

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Provedor no workspace](parte-1-provedor-no-workspace.md) | O card "Pronto para usar" em Integrações › Apps, a página da EnspaceSign com o padrão dos envelopes, a prova e o uso, e o provedor sem credencial nem webhook no registro do módulo | | É a base: as outras partes leem o padrão e o registro do provedor |
| [2. Novo envelope](parte-2-novo-envelope.md) | Tipo de documento, prazo, verificação por participante, celular, nível ao vivo com os avisos e o envio sem rascunho | 1 | Cria o envelope que a página de quem assina abre |
| [3. Página de quem assina](parte-3-pagina-de-quem-assina.md) | O e-mail com o link único, a confirmação por código, a leitura até o fim, adotar a assinatura, o aceite, a recusa e o comprovante | 2 | Sem ela o envelope não recebe assinatura |
| [4. Prova e conclusão](parte-4-prova-e-conclusao.md) | O PDF selado com o certificado de conclusão, o código de validação, a trilha, o bloco "Prova da assinatura" e o pacote de prova | 3 | Usa os eventos que a página de quem assina grava |
| [5. Validação pública](parte-5-validacao-publica.md) | A página pública que confere o documento pelo código ou pelo PDF e os botões que levam a ela | 4 | Precisa do código e do SHA-256 do PDF selado |
| [6. Nó do Spaceflow com a EnspaceSign](parte-6-no-do-spaceflow.md) | A EnspaceSign como provedor do nó, com tipo de documento, verificação, nível, chave do celular e o código de validação na saída | 1 a 4 | Usa o mesmo envelope, a mesma página e a mesma prova das partes 1 a 4 |
| [7. Tirar o campo de assinatura antigo](parte-7-tirar-o-campo-antigo.md) | O levantamento em produção e a retirada do tipo de campo de assinatura, ou a leitura só, se houver dado | | Não depende das outras e pode correr em paralelo |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O nível da assinatura de um envelope é "Simples" quando pelo menos 1 participante que assina confirma a identidade só pelo link do e-mail; é "Avançada" quando cada participante que assina confirma a identidade por pelo menos 1 canal de código. | 2 pessoas com "Código por e-mail": "Avançada". 1 delas com "Somente o link do e-mail": "Simples". | Obrigatório |
| RN902 | A tabela a seguir define o nível mínimo de cada tipo de documento. Política: Única. | Linha 4: procuração pede assinatura avançada. | Obrigatório |
| RN903 | Um envelope da EnspaceSign só pode ser enviado se o nível da assinatura (RN901) atinge o mínimo do tipo de documento (RN902). | Procuração com alguém só com o link não pode ser enviada. | Obrigatório |
| RN904 | A EnspaceSign não pode enviar envelope de tipo que pede assinatura qualificada. | Escritura ou contrato de imóvel vai pela Certisign. | Obrigatório |
| RN905 | "Somente o link do e-mail" é exclusivo: o participante com o link não tem canal de código, e o participante com canal de código não tem o link. Participante sem canal marcado fica com o link. | Marcar "Código por SMS" em quem tinha o link tira o link. | Obrigatório |
| RN906 | Cada participante com "Código por SMS" ou "Código por WhatsApp" deve ter o celular informado. | Participante com WhatsApp e sem celular impede o envio. | Obrigatório |
| RN907 | Um participante com o papel Observador não assina, não confirma a identidade e não conta para o nível nem para a conclusão do envelope. | Envelope com 2 signatários e 1 observador conclui quando os 2 signatários assinam. | Obrigatório |
| RN908 | A hora e o IP de cada evento do envelope são os que o servidor do ENSPACE registra, e não os do navegador de quem assina. | A trilha mostra o IP que chegou ao servidor. | Obrigatório |

| Linha | Tipo de documento | Nível mínimo |
|---|---|---|
| 1 | Contrato comercial | Simples |
| 2 | Termo de ciência ou aceite | Simples |
| 3 | Documento de RH | Simples |
| 4 | Procuração | Avançada |
| 5 | Escritura ou contrato de imóvel | Qualificada (ICP-Brasil) |
| 6 | Documento de segurança do trabalho (NR) | Qualificada (ICP-Brasil) |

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
| Exceção deste épico | O documento do protótipo é desenhado em HTML, e o texto do contrato fica em português nos 3 idiomas: é dado do cliente. O certificado de conclusão segue o idioma da tela. |

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Verificação de quem assina | O canal pelo qual cada participante confirma a identidade antes de assinar: código por e-mail, por SMS, por WhatsApp, ou só o link do e-mail | "Verificação de quem assina", coluna "Verificação" |
| Nível da assinatura | Simples, Avançada ou Qualificada (ICP-Brasil), conforme a Lei 14.063/2020 | "Nível da assinatura" |
| Certificado de conclusão | A última página do PDF assinado, com quem assinou, quando, de onde e como confirmou a identidade | "Certificado de conclusão" |
| Código de validação | O código de 12 letras e números, no formato XXXX-XXXX-XXXX, impresso no rodapé de cada página do PDF assinado | "Código de validação" |
| Pacote de prova | O arquivo ZIP com o PDF assinado, o certificado de conclusão e a trilha completa | "Exportar pacote de prova" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P901 | O advogado valida o nível avançado, os termos de uso e o texto do aceite? | Jurídico | A data de lançamento e o texto do aceite da página de quem assina |
| P902 | Como a EnspaceSign é cobrada: por envelope, no modelo de créditos, com a prova em todo plano? | Produtos e comercial | O selo "Incluída no plano" da página do provedor e um possível limite de envelopes |
| P903 | Por quanto tempo o ENSPACE guarda o PDF assinado e a trilha, e o que acontece com eles quando o item ou o workspace é excluído? | Jurídico | O texto "pelo prazo que a lei exige" do consentimento e a exclusão de item e de workspace |
| P904 | Qual certificado digital sela o PDF (autoridade certificadora, tipo e renovação)? | Infraestrutura | O selo do PDF e a validação em leitores de PDF |
