# 1. Bases de conhecimento na tela do cargo

**Objetivo:** quem administra os cargos marca, para cada cargo, o que ele pode fazer com as bases: em todas de uma
vez ou base a base, como faz hoje com as categorias.

**Onde vale:** Configurações › Gestão de Membros, a tela de permissões do cargo.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. A tela do cargo não está prototipada;
os textos das ações seguem os da tela de hoje.

## A tela do cargo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | Enquanto o módulo Base de conhecimento está ligado, a tela de permissões do cargo deve ter o grupo "Bases de conhecimento", no mesmo formato do grupo das categorias, com as ações Criar, Ver, Editar e Excluir (RN903). | Com o módulo ligado, o cargo Analista jurídico mostra o grupo com as 4 caixas. | Essencial | Obrigatório |
| RF002 | Dentro do grupo, cada base do workspace deve ter a sua linha com Ver, Editar e Excluir (RN904). | O Escritório Modelo mostra 4 linhas, de Respostas a ofícios judiciais a Perguntas respondidas. | Essencial | Obrigatório |
| RF005 | O "Salvar" da tela do cargo deve gravar as ações das bases junto das outras permissões do cargo. | Salvo e recarregado, o Analista jurídico mantém Editar em Respostas a ofícios judiciais. | Essencial | Obrigatório |
| RF006 | Quando uma base é criada, a linha dela deve aparecer na tela do cargo. | Base nova "Contratos padrão": a linha aparece no grupo, com Ver valendo para quem tem Ver no grupo (RN904). | Importante | Obrigatório |
| RF007 | Quando uma base é excluída, a linha dela deve sair da tela do cargo. | Políticas de RH excluída: a linha some. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI001 | Permissão do cargo | A permissão da base deve aceitar a referência das bases, com a ação, e a referência de cada base, com a ação, no formato que a categoria já usa (`types::<categoria>::<ação>`). Nome da referência: <a definir>. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P001 | O grupo "Bases de conhecimento" aparece na tela do cargo também com o módulo desligado? Suposição S001: não aparece. | produto | Com o grupo sempre visível, o RF001 perde a condição do módulo |
| P002 | Marcar Editar ou Excluir numa base marca também Ver nela? Suposição S002: marca, porque editar sem ver não serve. | produto | Sem a marcação automática, a tela aceita Editar sem Ver, e a rota confere as 2 |
