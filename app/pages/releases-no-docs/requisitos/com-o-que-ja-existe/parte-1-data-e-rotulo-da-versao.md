# 1. Data e rótulo da versão

**Objetivo:** quem lê a aba Releases vê a data certa de cada versão, no formato do idioma, e o tamanho dela.

**Onde vale:** a aba Releases (`/<idioma>/releases/docs`), em cada versão da linha do tempo e no quadro escuro da
versão.

**Protótipo:** https://pernalombr4.github.io/prototipos/releases-no-docs/.

## Data e rótulo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | A data de cada versão deve ser o dia do `release.deployDate`, sem voltar 1 dia pelo fuso de quem lê. | Exemplo: `deployDate: 2026-12-08`, lido em São Paulo, mostra 8 de dezembro, e não 7. | Essencial | Obrigatório |
| RF002 | A data de cada versão deve sair em números, no formato do idioma da página. | Exemplo: em português "08/12/2026"; em inglês "12/08/2026"; em espanhol "08/12/2026". | Importante | Obrigatório |
| RF003 | Cada versão deve mostrar o rótulo do `badge.label` dela ("minor", "patch") ao lado do título. | A versão 3.4.0, com `badge.label: minor`, mostra o rótulo "minor". | Desejável | Desejável |
