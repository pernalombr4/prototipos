# 1. Validade das entradas

**Objetivo:** quem cria a base escolhe por quanto tempo as entradas valem; cada entrada mostra quando vence, e quem
edita renova a validade de várias de uma vez.

**Onde vale:** a Nova base; a aba Geral do "Configurar"; a entrada; a tabela da tela da base.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Base de ofícios": a coluna Validade;
"Lista de bases" › "Nova base".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN241 | A validade padrão da base é Sem validade, 6, 12 ou 24 meses, e vale para cada entrada nova da base, criada na tela ou importada. | Base com 12 meses: a entrada criada em 11/12/2026 vence em 11/12/2027. | Obrigatório |
| RN242 | O aviso ao dono é Não avisar, 7, 15, 30 ou 60 dias antes de vencer, e só existe com validade padrão. | Base Sem validade: o aviso fica em Não avisar. | Obrigatório |
| RN243 | Renovar a validade leva a data para 12 meses depois de hoje. | Entrada vencida renovada em 11/12/2026: vence em 11/12/2027. | Obrigatório |

## Na base (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF241 | A Nova base deve ter o campo "Validade das entradas", com as opções da RN241, o "?" e a ajuda do protótipo, vindo com 12 meses. | O modal abre com "12 meses". | Essencial | Obrigatório |
| RF242 | A aba Geral do "Configurar" deve ter "Validade das entradas novas" e "Avisar o dono antes de vencer", lado a lado (RN241, RN242). | Respostas a ofícios judiciais mostra 12 meses e "30 dias antes". | Essencial | Obrigatório |
| RF243 | Enquanto a validade padrão é Sem validade, "Avisar o dono antes de vencer" deve ficar desabilitado. | Validade trocada para Sem validade: o aviso desabilita. | Importante | Obrigatório |
| RF244 | Mudar a validade padrão deve valer só para as entradas criadas depois. | Base mudada para 6 meses: as entradas que já existem mantêm a data. | Essencial | Obrigatório |

## Na entrada (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF245 | O formulário da entrada deve ter o botão liga e desliga "Tem validade", ligado na entrada nova quando a base tem validade padrão. | Entrada nova numa base de 12 meses: "Tem validade" vem ligado. | Essencial | Obrigatório |
| RF246 | Com "Tem validade" ligado, o formulário deve mostrar "Válida até", com a data da RN241 e a ajuda "O dono recebe o aviso N dias antes de vencer." | Na base de ofícios, a ajuda diz "30 dias antes". | Essencial | Obrigatório |
| RF247 | Desligar "Tem validade" deve gravar a entrada sem data de validade. | Desligado e salvo: a coluna Validade mostra "Sem validade". | Importante | Obrigatório |
| RF248 | Ligar "Tem validade" numa entrada sem data deve preencher "Válida até" com a validade padrão da base, ou 12 meses na base sem validade. | Ligado numa base Sem validade: "Válida até" vem com 12 meses à frente. | Importante | Obrigatório |
| RF249 | O painel "Visão rápida" deve mostrar a Validade em Informações, em vermelho na vencida e em amarelo na que vence em breve (RN901). | Entrada vencida mostra a data em vermelho. | Importante | Obrigatório |

## Na tabela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF250 | A tabela da tela da base deve ter a coluna Validade, depois de Status, com o "?" e a ajuda do protótipo. | A base de ofícios mostra Validade entre Status e Criada em. | Essencial | Obrigatório |
| RF251 | A coluna Validade deve mostrar a data com o ícone e a cor do estado (RN901): vermelho na vencida, amarelo na que vence em breve, neutro na válida, e "Sem validade" na entrada sem data. | Entrada vencida mostra a data em vermelho com o calendário riscado. | Essencial | Obrigatório |
| RF252 | Com o mouse na data, a dica deve dizer quantos dias faltam ou quantos se passaram. | "Vencida há 3 dias"; "Vence em 20 dias". | Importante | Obrigatório |
| RF253 | A coluna Validade deve ordenar e filtrar com o seletor de data do produto. | Ordenada, a entrada que vence antes fica em cima. | Importante | Obrigatório |
| RF254 | Os botões de status devem ganhar "Vencidas" e "Vencem em breve", cada um com a quantidade da coleção aberta (RN901). | "Vencidas (3)" deixa só as 3 vencidas. | Essencial | Obrigatório |
| RF255 | A seleção em lote deve ter "Renovar validade" em Mais ações, que aplica a RN243 às entradas marcadas. | 3 renovadas: o toast "3 renovadas por 12 meses." aparece, e a coluna mostra a data nova. | Essencial | Obrigatório |
| RF257 | Com o mouse em "Renovar validade", a dica deve dizer "A validade das entradas marcadas passa para 12 meses a partir de hoje." (RN243). | Mouse em Renovar validade com 1 entrada marcada: a dica aparece ao lado da opção. | Importante | Obrigatório |
| RF256 | O passo Revisar da importação deve dizer a validade que as entradas recebem, a da base (RN241). | "Validade: 12 meses, a da base." | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P241 | Renovar usa 12 meses fixos, ou a validade padrão da base? | produto | Com a da base, o toast diz o prazo da base, e a base Sem validade renova por quanto? |
| P242 | Publicar ou editar uma entrada renova a validade? Suposição S241: não renova. | produto | Renovando, "Renovar validade" serve só para quem confere sem mudar o texto |
