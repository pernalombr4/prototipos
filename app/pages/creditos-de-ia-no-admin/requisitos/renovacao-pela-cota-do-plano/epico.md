# Épico: Renovação dos créditos de IA pela cota do plano

**O que é:** o admin passa a mostrar e controlar o plano de cada workspace. A tela do workspace ganha a aba Plano, com a
assinatura, a troca de plano e as cotas do período, Créditos de IA na 1ª linha. A cada renovação da assinatura, as
cotas voltam ao valor incluído do plano: é assim que os créditos de IA renovam todo mês. Tudo usa o que o back de planos
já tem; a mudança é só de tela.

**Onde vale:** o en-admin: a tela do workspace (aba Plano e a lista Details), Plans › Assinaturas e os Detalhes da
Assinatura.

**Protótipo:** https://pernalombr4.github.io/prototipos/creditos-de-ia-no-admin/, aprovado em 09/12/2026. O protótipo
mostra os textos em português, inglês e espanhol, pelo seletor de idioma.

**Regra de lançamento:** as cotas só contam e só renovam com os planos ligados no ambiente. A tela pode subir antes;
o efeito para o cliente começa quando os planos forem ligados em produção.

**Fora do escopo:**
- creditar a carteira na renovação: a renovação volta a cota ao valor incluído e não credita a carteira;
- as telas de Planos e Produtos do admin, que continuam como estão;
- a aba Cobrança que o cliente vê no workspace;
- a carteira com uso ilimitado (épico Carteira com uso ilimitado);
- os erros que a casca do admin já tem hoje: chave de tradução crua no título de Assinaturas e o status da carteira
  "suspended" mostrado como texto em inglês.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Aba Plano do workspace](parte-1-aba-plano-do-workspace.md) | A aba Plano com a assinatura, as cotas do período e a carteira que paga o excedente, e o detalhe Plano na lista Details | | É a base: mostra a cota que renova, e as outras partes agem sobre ela |
| [2. Trocar e assinar plano](parte-2-trocar-e-assinar-plano.md) | O modal de trocar plano (subida na hora, descida agendada), cancelar a troca agendada e assinar plano | 1 | Os botões ficam na aba Plano |
| [3. Renovar assinaturas vencidas](parte-3-renovar-vencidas.md) | As cotas nos Detalhes da Assinatura, "Abrir workspace" e "Renovar vencidas agora" na lista de assinaturas | 1 | Usa o mesmo bloco de cotas da parte 1 |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN951 | Cada cota que não é recorrente volta ao valor incluído do plano no início de cada período da assinatura. | Créditos de IA em 1.000 de 1.000 no fim do período; renovada a assinatura, 0 de 1.000. | Obrigatório |
| RN952 | Uma cota recorrente (membros) guarda a contagem de agora e não volta a zero na renovação. | Membros em 12 de 10; renovada a assinatura, continuam 12 de 10. | Obrigatório |
| RN953 | O uso de IA dentro da cota não desconta da carteira. | Workspace usa 800 de 1.000 créditos de IA; o saldo da carteira não muda. | Obrigatório |
| RN954 | O uso que passa da cota de um produto que permite excedente é debitado da carteira do proprietário do workspace, pelo preço por unidade do produto. | Créditos de IA 340 acima da cota, a 1 crédito por unidade: 340 créditos debitados da carteira. | Obrigatório |
| RN955 | O uso que passa da cota de um produto que não permite excedente é bloqueado. | Produto sem excedente em 100 de 100: o 101º uso é recusado. | Obrigatório |
| RN956 | Uma assinatura sem Stripe, ativa ou em atraso, renova pelo sistema 1 vez por dia depois do fim do período: o período avança no intervalo do plano até passar a data atual, o plano pendente passa a valer e o status volta a Ativa. | Assinatura mensal vencida em 05/12, renovada em 09/12: novo período de 05/12/2026 a 04/01/2027. | Obrigatório |
| RN957 | Uma assinatura do Stripe renova pela cobrança do Stripe. | Operações Sul, com Stripe, renova em 27/12 quando o Stripe cobra o plano. | Obrigatório |
| RN958 | Com os planos desligados no ambiente, as cotas não contam e as assinaturas não renovam. | Ambiente com os planos desligados: o uso de IA desconta da carteira, como antes dos planos. | Obrigatório |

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
| Cota | Quanto de um produto o plano inclui por período | Cotas do período |
| Excedente | O uso que passa da cota | "acima da cota" |
| Assinatura sem Stripe | Assinatura criada pelo admin, que o sistema renova sem cobrar o plano | Renovação: "Pelo sistema, sem cobrança do plano" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P951 | Os planos estão ligados em produção? Sem isso, nenhuma cota conta e nada renova (RN958). | Raul | Quando o cliente vê o efeito do épico |
| P952 | O admin deve avisar na aba Plano quando os planos estão desligados no ambiente? O protótipo mostra o aviso, mas o back não informa esse estado ao admin hoje. | Raul | Pede uma rota ou campo novo no back; sem isso, o aviso sai |
| P953 | Os valores da cota de Créditos de IA (1.000, 2.000 e 4.000 por período) estão confirmados? O back marca os valores como a calibrar. | Comercial | Só o cadastro dos planos; a tela não muda |
| P954 | A demanda fala em "renovar créditos de IA por mês de acordo com o pacote contratado". Esse pacote é o plano (o que o protótipo mostra) ou existe também um pacote avulso de créditos que renova sozinho? | Redatora | Pacote avulso seria outro épico, com back novo |
