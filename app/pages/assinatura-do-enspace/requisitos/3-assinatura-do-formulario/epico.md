# Épico: Assinatura ao enviar o formulário

**O que é:** o formulário da categoria ganha a assinatura como recurso, não como campo. Quem monta o formulário liga "Assinatura ao enviar" num cartão fixo no fim do construtor e escolhe o provedor, o documento, quem assina e a verificação. Ao enviar, o ENSPACE cria o item, gera o documento e o envelope ligado ao item; com a EnspaceSign, quem preenche assina na mesma tela; com um provedor externo, recebe o e-mail dele. A tela do item mostra o resultado do envelope e avisa quando um dado do documento muda depois da assinatura.

**Onde vale:** Configurações › Estrutura › Categorias › Formulários › construtor (abas Construtor e Preview); o formulário de Acesso Externo; Módulos › Assinaturas (lista e detalhe do envelope); a tela do item.

**Protótipo:** https://pernalombr4.github.io/prototipos/assinatura-do-enspace/, aprovado em 10/12/2026. Na barra de baixo, o seletor "Jornada" em "Formulário" mostra os passos, e "Ir para" abre "Construtor com a assinatura do formulário", "Formulário de acesso externo" e "Item assinado e editado depois". Os textos nos 3 idiomas estão no controle "Idioma" da barra de baixo. A barra de baixo é ferramenta de revisão e não entra no produto.

**Regra de lançamento:** a assinatura na mesma tela usa a EnspaceSign (épico "EnspaceSign: assinatura eletrônica própria") e só vai para o cliente depois dela; com provedor externo, a assinatura do formulário pode ir antes.

**Fora do escopo:**
- um tipo de campo de assinatura: nenhum tipo novo entra na lista de Campos da categoria;
- o marcador de assinatura no modelo do Gerar Arquivo;
- o filtro de itens por "assinado ou não" na tabela e no kanban;
- o fluxo da categoria, que continua só com as integrações externas.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Assinatura ao enviar no construtor](parte-1-assinatura-no-construtor.md) | O cartão fixo com a chave e Configurações, a janela de configuração da assinatura e a etapa no Preview | | É a configuração que as outras partes leem |
| [2. Assinar ao enviar](parte-2-assinar-ao-enviar.md) | No formulário de Acesso Externo: gerar o documento e o envelope ligado ao item; assinar na mesma tela com a EnspaceSign ou pelo e-mail do provedor externo; a origem "Formulário" na lista de envelopes | 1 | Cria o envelope que o item mostra |
| [3. Quadro Assinatura no item](parte-3-quadro-no-item.md) | O quadro com o status do envelope, o aviso de dado alterado depois da assinatura e "Enviar nova versão para assinatura" | 2 | Precisa do envelope ligado ao item |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Cada formulário tem no máximo 1 assinatura ao enviar, que é recurso do formulário: fica no fim, depois dos campos, e não é campo da categoria. | O formulário "Contrato de prestação" tem 1 cartão "Assinatura ao enviar"; a lista de Campos da categoria não ganha campo de assinatura. | Obrigatório |
| RN902 | O envelope criado pela assinatura do formulário fica ligado ao item que o envio criou. | O envelope ENV-412 aparece no item #3187 e diz 'Formulário "Contrato de prestação" · item #3187'. | Obrigatório |
| RN903 | O documento assinado não muda quando o item muda depois da assinatura. | Mudar o valor mensal de R$ 18.400,00 para R$ 19.950,00 mantém R$ 18.400,00 no PDF assinado. | Obrigatório |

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

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Assinatura ao enviar | O recurso do formulário que gera o documento e pede a assinatura depois do envio | "Assinatura ao enviar", "Assinatura do formulário" |
| Contra-assinatura | A assinatura do responsável pelo item como aprovador, depois de quem preenche | "Depois, o responsável pelo item assina como aprovador" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P901 | A categoria precisa filtrar itens por "assinado ou não" na tabela e no kanban? Se sim, o status do envelope entra como coluna do sistema, só de leitura. | Produtos | Uma parte nova com a coluna do sistema |
