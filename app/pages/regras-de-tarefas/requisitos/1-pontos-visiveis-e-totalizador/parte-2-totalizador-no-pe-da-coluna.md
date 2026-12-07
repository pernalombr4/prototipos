# 2. Totalizador no pé da coluna

**Objetivo:** quem acompanha o quadro vê a carga de cada coluna em pontos, sem somar cartão por cartão.

**Onde vale:** Tarefas › Rápidas, quadro: o botão "Totalizador" da barra, o modal "Totalizador do quadro", o pé de cada coluna e o modal "Configurações do totalizador".

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas/. O botão "Totalizador" da barra liga o total, e a engrenagem no pé da coluna abre as configurações da coluna.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN101 | Só quem pode configurar as Tarefas Rápidas liga e configura o totalizador. Enquanto o papel não tem a permissão Configurar das Tarefas Rápidas, quem configura é o Proprietário do workspace. | O membro sem a permissão vê o total, sem o botão "Totalizador" e sem a engrenagem. | Obrigatório |

## Ligar o totalizador (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF105 | O totalizador deve vir desligado em cada visualização do quadro. | Abrir o quadro pela 1ª vez: o pé das colunas fica vazio. | Essencial | Obrigatório |
| RF106 | No quadro, a barra deve mostrar o botão "Totalizador" para quem configura as Tarefas Rápidas (RN101). | "Papel › Membro": a barra sem o botão. | Essencial | Obrigatório |
| RF107 | O botão "Totalizador" deve abrir o modal "Totalizador do quadro", com a chave "Mostrar o total de pontos no pé de cada coluna", "Cancelar" e "Salvar". | Clicar em "Totalizador": o modal com a chave desligada. | Essencial | Obrigatório |
| RF108 | Com a chave ligada e salva, o pé de cada coluna deve mostrar "Soma - Pontos" para cada pessoa que usa a visualização. | Ligar e salvar: as 4 colunas com a soma e o toast "Totalizador ligado no quadro.". | Essencial | Obrigatório |
| RF109 | Com a chave desligada e salva, o pé das colunas deve ficar vazio para cada pessoa que usa a visualização. | Desligar e salvar: nenhum total e o toast "Totalizador desligado no quadro.". | Importante | Obrigatório |
| RF110 | Quem não configura as Tarefas Rápidas (RN101) deve ver o total sem a engrenagem e, na coluna com o totalizador desligado, nada no pé. | "Papel › Membro" com o totalizador ligado: os 4 totais, sem engrenagem. | Essencial | Obrigatório |

## Total da coluna (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | Com o totalizador ligado, o pé de cada coluna do quadro deve mostrar o totalizador, com o rótulo e o valor, calculado sobre as tarefas carregadas na coluna, com os filtros da tela. | Coluna com tarefas de 10, 5 e 2 pontos: "Soma - Pontos 17". | Essencial | Obrigatório |
| RF102 | Quando os cartões da coluna mudam (criar, mover, filtrar, pesquisar ou alterar os pontos), o sistema deve atualizar o valor do totalizador. | Mover a tarefa de 10 pontos de Pendente para Em andamento: Pendente cai 10, e Em andamento sobe 10. | Essencial | Obrigatório |
| RF103 | O totalizador da coluna sem tarefas deve mostrar "--" na Soma, na Média, no Mínimo e no Máximo, e 0 na Contagem. | Coluna sem tarefas, com Soma: "--". | Importante | Obrigatório |
| RF104 | Com o totalizador desabilitado só numa coluna, o pé dela deve mostrar o botão "Configurar totalizador" para quem configura as Tarefas Rápidas (RN101). | Desabilitar na coluna Concluída: o pé mostra só o botão. | Importante | Obrigatório |

## Configurações do totalizador (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF111 | A engrenagem do totalizador deve abrir o modal "Configurações do totalizador" da coluna, com Habilitar totalizador, Campo, Operação, Casas decimais, Mostrar rótulo, Rótulo personalizado, a Prévia e Redefinir. | Engrenagem da coluna Pendente: modal com "Coluna Pendente" na descrição. | Essencial | Obrigatório |
| RF112 | A Operação deve oferecer Soma, Contagem, Média, Mínimo e Máximo, sobre o campo Pontos. | Média numa coluna com 4 tarefas e 10 pontos: "2,5" com 1 casa decimal. | Essencial | Obrigatório |
| RF113 | Sem rótulo personalizado, o rótulo deve ser "<Operação> - Pontos"; com rótulo personalizado, o texto dele. | Rótulo personalizado "Carga": o pé mostra "Carga" e o valor. | Importante | Desejável |
| RF114 | O totalizador deve ficar sem símbolo de moeda. | O modal não tem o campo de moeda do totalizador do kanban de itens. | Importante | Obrigatório |
| RF115 | "Redefinir" deve voltar a configuração da coluna ao padrão: habilitado, Pontos, Soma, 0 casas e com rótulo. | Coluna com Média e rótulo "Carga", Redefinir e Salvar: "Soma - Pontos". | Desejável | Desejável |
| RF116 | A configuração de cada coluna deve ficar guardada na visualização do quadro e valer ao abrir a tela de novo. | Mudar a coluna Pendente para Contagem e recarregar a página: Pendente continua com Contagem. | Essencial | Obrigatório |

