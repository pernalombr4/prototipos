# Épico: A saída de cada campo no relatório .xlsx

**O que é:** a exportação da tela de itens passa a trazer a tabela como ela está na tela, e cada coluna chega na
planilha com o tipo de célula que o Excel entende: número soma, data ordena, moeda tem a máscara da própria moeda e
anexo abre. É trabalho de back-end: quem monta o arquivo é o servidor, e o SDK não tem exportação.

**O que é novo:** a regra de texto de cada tipo de campo vive hoje no front, no `cFormat` que cada tela aplica.
Para a planilha dizer o mesmo que a tela, essa regra precisa existir também no back, ou vir pronta na resposta da API.
É a única novidade desta demanda que não se resolve na tela.

**Onde vale:** o Exportar da barra de ferramentas da tela nova de itens, e o arquivo `.xlsx` que ele gera.

**Protótipo:** https://pernalombr4.github.io/prototipos/padrao-dos-campos/. **Clique em "Baixar relatório (.xlsx)" na barra do topo da tela** para ver a
saída: a primeira aba do arquivo é a tabela extraída, com os mesmos cabeçalhos da tela, e a segunda traz os parâmetros
de cada tipo de campo.

**Fora do escopo:** o desenho do campo na tela, que é do épico "O campo nos 3 formatos da tela".

**Relevância** (no fim de cada requisito): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. A tabela extraída](parte-1-a-tabela-extraida.md) | A exportação trazendo as colunas da tela, na mesma ordem, com o mesmo texto de cada célula | | Já serve para exportar: o arquivo passa a espelhar a tela |
| [2. O tipo de célula por tipo de campo](parte-2-o-tipo-de-celula-por-tipo-de-campo.md) | Cada coluna no tipo que o Excel entende: número que soma, data que ordena, moeda com a máscara da sua moeda e anexo clicável | 1 | Precisa do arquivo da parte 1 montado para trocar o tipo de cada célula |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Cada tipo de campo tem 1 regra de texto só, e os 4 formatos seguem essa regra. | Um número com 2 casas decimais aparece com 2 casas na célula, no formulário, na coluna do item e na planilha. | Obrigatório |
| RN903 | Um campo sem valor fica vazio em cada formato. A exceção é a Alternativa Binária, que desenha a caixa vazia. | A célula de Texto Curto sem valor fica em branco, sem hífen e sem "null". | Obrigatório |
| RN905 | Os parâmetros de cada tipo de campo (família, alinhamento, largura mínima da coluna, quantos valores a célula mostra, entrada, saída e saída formatada) são os da aba "Padrão dos campos" da planilha que o protótipo gera no botão "Baixar relatório (.xlsx)", na barra do topo da tela. Política: Única. | A linha do Valor Monetário diz família número, alinhamento Fim, largura mínima 160 px e saída formatada `R$ 1.234,56`. | Obrigatório |
| RN906 | O Valor Monetário guarda a moeda junto do número, no próprio valor. Valores em moedas diferentes não são somados entre si. | `{ currency: "USD", value: 7250.9 }` continua em dólar numa tela em português, e a soma da coluna sai por moeda. | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | As máscaras de data e de número seguem a localidade de quem exporta, e o nome de cada aba sai no idioma dela. |
| Chamada à API | O Exportar mostra carregamento enquanto o arquivo é montado e um aviso quando falha. |
| Documentação | A documentação de suporte cobre o formato de saída de cada tipo de campo antes do lançamento. |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P301 | A exportação de hoje já entrega alguma coluna como número, data ou hyperlink, ou todas saem como texto? | Time de back | Define se a mudança é de tipo de célula ou de montagem do arquivo inteiro |
| P302 | A exportação de hoje leva as colunas visíveis da tela ou todos os campos da categoria? | Time de back | Com todos os campos, a planilha deixa de espelhar a tela e o RF301 muda |
| P303 | A regra de texto por tipo vive hoje no front, no `cFormat` que cada tela aplica. Para a planilha dizer o mesmo que a tela, essa regra precisa existir também no back. | Time de back | Com a API devolvendo a saída formatada junto do valor cru, a exportação lê o valor já formatado |
