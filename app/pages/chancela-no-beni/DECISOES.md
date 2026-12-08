# Decisões

## Rodada 1 · 2026-12-05
- **Pedido (literal):** "fazer com que o beni/ a ia do enspace tenha a capacidade de usar a chancela do usuário que ta conversando no momento". "se julgar que o da ia com cahncela nao precisa ser prototipado, ok. basta criar o card"
- **Mudou:** requisitos em `REQUISITOS.md`, sem protótipo.
- **Sem protótipo:** a conversa usa só o que o chat já mostra (a mensagem do BENI, o link do arquivo e a chamada de ferramenta). Nenhum controle novo na tela.
- **Fronteira:** muda o que o BENI faz (ferramenta nova de chancela); não muda a tela do chat nem Gestão de Membros.
- **Descartado:** o cartão de confirmação com botões antes da ferramenta. Motivo: é proposta da Central de Agentes de IA (`central-de-agentes-de-ia`) e vale para toda ferramenta que grava; aqui, a confirmação é a pergunta do BENI na conversa.
- **Épico pelo esforço:** 1 documento só. Tudo pede back-end novo (a ferramenta); nada se entrega só com tela.
- **Reaproveitado do `no-de-documentos`:** só PDF, com Word convertido antes; canto em cada página; os 4 cantos; tamanho Automático até 80 por 80 ou Personalizado de 1 a 80; chancela que não pode ser aplicada para com o motivo e nenhum arquivo sai sem ela.

## Rodada 2 · 2026-12-05
- **Pedido (literal):** "Aprovo, crie o card"
- **Mudou:** card criado no `desenvolvimento-enlighten2`, na `user_story`, sem tarefas (1 documento só): "[BENI] Aplicar a chancela de quem conversa no PDF", id 607259, referência `USE1D16917034054B888751D90239095`. Responsável, tipo, prioridade, status e branch em branco.
- **No card:** a descrição é o `REQUISITOS.md`; o campo Critério de Aceite leva os 5 pontos que o dev confere para dar por pronto.
- **Ver:** https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE1D16917034054B888751D90239095

## Tarefas no card de eficiência · 2026-12-08
- **Pedido (literal):** "isso tambem vale pro card de beni aplicar a chancela de quem ta na conversa".
- O card PROBB388237943A4D4490B1C379F0818 (eficiência operacional, workspace `produtos`) já tinha o card do BENI na
  descrição e a tarefa 28278, que se conclui quando o card chega a Em Produção.
- Ganhou também, como os protótipos do Spaceflow e do Word:
  - "Requisitos da chancela no BENI" (28542), da redatora, concluída, com o link do card;
  - "Validar os requisitos da chancela no BENI com o caso do cliente" (28543), do Thiago Arruda, pendente, com o
    resumo dos requisitos e o pedido de comentar na tarefa o que não atende. Sem protótipo, a validação é pelos
    requisitos do card.
