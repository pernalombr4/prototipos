# 2. Totalizador no pé da coluna

**Objetivo:** quem acompanha o quadro vê a carga de cada coluna em pontos, sem somar cartão por cartão.

**Onde vale:** Tarefas › Rápidas, quadro: o pé de cada coluna e o modal "Configurações do totalizador".

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas/. A engrenagem no pé da coluna abre as configurações.

## Total da coluna (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | O pé de cada coluna do quadro deve mostrar o totalizador, com o rótulo e o valor, calculado sobre as tarefas carregadas na coluna, com os filtros da tela. | Coluna com tarefas de 10, 5 e 2 pontos: "Soma - Pontos 17". | Essencial | Obrigatório |
| RF102 | Quando os cartões da coluna mudam (criar, mover, filtrar, pesquisar ou alterar os pontos), o sistema deve atualizar o valor do totalizador. | Mover a tarefa de 10 pontos de Pendente para Em andamento: Pendente cai 10, e Em andamento sobe 10. | Essencial | Obrigatório |
| RF103 | O totalizador da coluna sem tarefas deve mostrar "--" na Soma, na Média, no Mínimo e no Máximo, e 0 na Contagem. | Coluna sem tarefas, com Soma: "--". | Importante | Obrigatório |
| RF104 | Com o totalizador desabilitado, o pé da coluna deve mostrar o botão "Configurar totalizador". | Desabilitar na coluna Concluída: o pé mostra só o botão. | Importante | Obrigatório |

## Configurações do totalizador (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF111 | A engrenagem do totalizador deve abrir o modal "Configurações do totalizador" da coluna, com Habilitar totalizador, Campo, Operação, Casas decimais, Mostrar rótulo, Rótulo personalizado, a Prévia e Redefinir. | Engrenagem da coluna Pendente: modal com "Coluna Pendente" na descrição. | Essencial | Obrigatório |
| RF112 | A Operação deve oferecer Soma, Contagem, Média, Mínimo e Máximo, sobre o campo Pontos. | Média numa coluna com 4 tarefas e 10 pontos: "2,5" com 1 casa decimal. | Essencial | Obrigatório |
| RF113 | Sem rótulo personalizado, o rótulo deve ser "<Operação> - Pontos"; com rótulo personalizado, o texto dele. | Rótulo personalizado "Carga": o pé mostra "Carga" e o valor. | Importante | Desejável |
| RF114 | O totalizador deve ficar sem símbolo de moeda. | O modal não tem o campo de moeda do totalizador do kanban de itens. | Importante | Obrigatório |
| RF115 | "Redefinir" deve voltar a configuração da coluna ao padrão: habilitado, Pontos, Soma, 0 casas e com rótulo. | Coluna com Média e rótulo "Carga", Redefinir e Salvar: "Soma - Pontos". | Desejável | Desejável |
| RF116 | A configuração de cada coluna deve ficar guardada na visualização do quadro e valer ao abrir a tela de novo. | Mudar a coluna Pendente para Contagem e recarregar a página: Pendente continua com Contagem. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | O totalizador vem habilitado, com Soma, na visualização que já existe? No kanban de itens, ele vem desabilitado. O protótipo propõe habilitado. | Produtos | Desabilitado: o pé de cada coluna começa com "Configurar totalizador". |
| P102 | Quem altera o totalizador: quem pode editar a visualização do quadro, como no kanban de itens? | Produtos | Quem não edita a visualização vê o total sem a engrenagem. |
