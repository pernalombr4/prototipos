# Requisitos: assinatura eletrônica do ENSPACE

2 épicos e 1 documento avulso. Cada um sobe sozinho e vira 1 card `user_story`; nos épicos, cada parte vira 1 tarefa. O documento 1 só mexe na tela, com o back de hoje; os épicos 2 e 3 pedem back novo (skill `requisitos`, "Épico pelo esforço"). Protótipo: https://pernalombr4.github.io/prototipos/assinatura-do-enspace/

| Ordem | Documento | O que entrega | Lado | Depende de |
|---|---|---|---|---|
| 1 | [Janela do nó Assinatura eletrônica com termos técnicos e seleção única](1-janela-do-no-de-assinatura/REQUISITOS.md) (documento avulso) | Origem do documento e Origem dos signatários em lista de seleção única com "?", e o bloco "Campo Repetidor" com as ajudas novas, para os 5 provedores | Só tela | |
| 2 | [EnspaceSign: assinatura eletrônica própria](2-enspacesign/epico.md) | O 6º provedor do módulo, sem credencial: padrão dos envelopes, Novo envelope com verificação e nível, página de quem assina, prova, validação pública, nó do Spaceflow e a retirada do campo de assinatura antigo | Novo: provedor, página pública e prova | 1 só para a janela do nó |
| 3 | [Assinatura ao enviar o formulário](3-assinatura-do-formulario/epico.md) | A assinatura como recurso do formulário: o cartão fixo no construtor, a assinatura na mesma tela do formulário de Acesso Externo e o quadro Assinatura no item | Novo: recurso do formulário e envelope ligado ao item | 2 para assinar na mesma tela |

## As partes de cada épico

| Épico | Partes |
|---|---|
| 2. EnspaceSign: assinatura eletrônica própria | [1. Provedor no workspace](2-enspacesign/parte-1-provedor-no-workspace.md) · [2. Novo envelope](2-enspacesign/parte-2-novo-envelope.md) · [3. Página de quem assina](2-enspacesign/parte-3-pagina-de-quem-assina.md) · [4. Prova e conclusão](2-enspacesign/parte-4-prova-e-conclusao.md) · [5. Validação pública](2-enspacesign/parte-5-validacao-publica.md) · [6. Nó do Spaceflow com a EnspaceSign](2-enspacesign/parte-6-no-do-spaceflow.md) · [7. Tirar o campo de assinatura antigo](2-enspacesign/parte-7-tirar-o-campo-antigo.md) |
| 3. Assinatura ao enviar o formulário | [1. Assinatura ao enviar no construtor](3-assinatura-do-formulario/parte-1-assinatura-no-construtor.md) · [2. Assinar ao enviar](3-assinatura-do-formulario/parte-2-assinar-ao-enviar.md) · [3. Quadro Assinatura no item](3-assinatura-do-formulario/parte-3-quadro-no-item.md) |

Os prints de cada requisito ficam em `evidencias/requisitos/<pasta do documento>/`, e o `prints.json` de cada pasta diz como cada um sai do protótipo.
