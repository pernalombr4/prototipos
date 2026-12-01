# 3. Link da versão e post de lançamento

**Objetivo:** quem lê a aba Releases copia o link de uma versão para mandar a outra pessoa, e quem recebe o link cai
na versão.

**Onde vale:** a aba Releases (`/<idioma>/releases/docs`), no título e no rodapé de cada versão da linha do tempo.

**Protótipo:** https://pernalombr4.github.io/prototipos/releases-no-docs/.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN201 | A âncora de cada versão é "v" seguido do número da versão, com os pontos trocados por hífen. A âncora não muda depois de publicada. | 3.4.0 tem a âncora `v3-4-0`; 3.4.10 tem `v3-4-10`. | Obrigatório |

## Link da versão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | O título de cada versão deve ser um link para a âncora da versão, conforme RN201. | O título "3.4.0 está no ar" aponta para `#v3-4-0`. | Importante | Obrigatório |
| RF202 | Quando a pessoa clica no título da versão, o sistema deve copiar o endereço completo da aba Releases com a âncora, pôr a âncora na barra do navegador e mostrar o toast "Link copiado" com o endereço. O clique não abre o post. | Exemplo: clique em "3.4.0 está no ar" copia `https://docs.enspace.io/pt/releases/docs#v3-4-0`, fica na aba Releases, e a página não rola. | Essencial | Obrigatório |
| RF203 | Se o navegador não dá permissão para copiar, o toast deve mostrar o endereço, para a pessoa copiar à mão. | Com a área de transferência bloqueada, o toast mostra `https://docs.enspace.io/pt/releases/docs#v3-4-0`. | Desejável | Desejável |
| RF204 | Enquanto o mouse está sobre o título da versão, o sistema deve mostrar à esquerda dele o ícone `#` dos títulos de markdown da doc. | Em tela larga, passar o mouse em "3.4.0 está no ar" mostra o `#`; no celular, não aparece. | Desejável | Opcional |
| RF205 | Quando a página abre com a âncora de uma versão no endereço, o sistema deve rolar até a versão e contornar a versão por 2,6 s. | Abrir `.../releases/docs#v3-4-0` mostra a 3.4.0 no topo, com o contorno, que some sozinho. | Importante | Obrigatório |

## Post da versão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF206 | Cada versão que tem post no Blog deve mostrar no rodapé o link "Ler o post de lançamento", que abre o post. | A 3.4.0 mostra o link no rodapé, e o clique abre `.../blog/docs/release-3-4-0`. | Essencial | Obrigatório |
