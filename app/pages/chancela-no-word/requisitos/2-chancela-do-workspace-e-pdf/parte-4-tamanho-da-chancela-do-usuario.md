# 4. Tamanho da chancela do usuário

**Objetivo:** a chancela do usuário entra no documento no tamanho definido para o membro, e o painel mostra esse tamanho.

**Onde vale:** a seção Chancela das camadas "Chancelar documento" e "Salvar em um item"; a API de membros.

**Protótipo:** https://pernalombr4.github.io/prototipos/chancela-no-word/, botão "Chancelar", Tipo de chancela "Chancela do usuário".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN801 | A chancela do usuário usa o tamanho definido para o membro: Automático, o tamanho da imagem até 80 por 80 pontos, ou Personalizado, com a largura e a altura de 1 a 80. O painel não oferece outro tamanho para a chancela do usuário. | Rafaela Montes, com o tamanho Personalizado 60 por 40, insere a chancela em 60 por 40. | Obrigatório |

## O tamanho no painel (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF801 | Com a chancela do usuário, a seção Chancela deve mostrar, abaixo de "Cadastrada em Configurações › Chancelas", "Tamanho: <tamanho>. Definido em Gestão de Membros.". | Exemplo: "Tamanho: Automático (tamanho da imagem, até 80×80). Definido em Gestão de Membros.". | Importante | Desejável |
| RF802 | A chancela do usuário deve entrar no documento do Word e na cópia em PDF no tamanho definido para o membro (RN801). | Exemplo: Personalizado 60 por 40 entra em 60 por 40 no rodapé do Word. | Essencial | Obrigatório |
| RF803 | Com a chancela do usuário, a seção não deve mostrar o campo "Tamanho da chancela". | O campo aparece só com a Chancela do workspace. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI801 | API de membros, a mesma que já devolve a chancela do membro | Deve devolver também o tamanho da chancela do membro: o tipo (`automatic` ou `personalized`), a largura e a altura. Hoje a API devolve só a imagem. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P801 | No nó "Carimbar arquivos" do Spaceflow, o tamanho é escolhido no nó, também para a chancela de um membro. O plugin mantém o tamanho definido para o membro? | produto | A RN801 e o RF803. |
