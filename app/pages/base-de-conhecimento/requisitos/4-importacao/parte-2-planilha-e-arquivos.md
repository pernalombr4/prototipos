# 2. Planilha e arquivos

**Objetivo:** quem edita a base traz entradas de uma planilha, uma por linha, ou de um lote de arquivos, um por
entrada.

**Depende de:** 1. Importar de uma categoria.

**Onde vale:** o modal "Importar entradas"; "Como começar" na Nova base.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Base de ofícios", engrenagem ›
"Importar entradas" › "De uma planilha" ou "De arquivos".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN211 | A planilha aceita é XLSX ou CSV. A 1ª linha traz o nome das colunas, e cada linha seguinte vira 1 entrada. | modelos-de-resposta.xlsx, com 3 colunas e 24 linhas de dados, gera 24 entradas. | Obrigatório |
| RN212 | Cada arquivo da importação em lote é PDF, DOCX, TXT ou MD, com até 20 MB, e vira 1 entrada com o arquivo anexado. | 3 PDFs geram 3 entradas, cada uma com o seu PDF. | Obrigatório |

## Planilha (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF211 | O passo De onde deve ter "De uma planilha", com o texto "XLSX ou CSV. Cada linha vira uma entrada." | A opção aparece em 2º. | Essencial | Obrigatório |
| RF212 | Com "De uma planilha", o passo deve ter o campo do arquivo, que aceita só a planilha da RN211, e mostrar o nome, o número de colunas e o de linhas da planilha escolhida. | modelos-de-resposta.xlsx mostra "3 colunas · 24 linhas". | Essencial | Obrigatório |
| RF213 | O passo Campos deve listar cada coluna da planilha no mapa da importação, com as escolhas e a coleção de destino da importação de categoria. | As colunas Pergunta, Resposta e Área aparecem no mapa; Pergunta vem como Título da entrada. | Essencial | Obrigatório |
| RF214 | "Importar N entradas" deve criar uma entrada por linha de dados (RN211). | 24 linhas importadas: o toast "24 entradas importadas." aparece. | Essencial | Obrigatório |
| RF215 | "Como começar", na Nova base, deve ter "Importar de uma planilha", que cria a base e abre o modal "Importar entradas" na origem planilha. | Base criada com essa opção abre o modal com "De uma planilha" escolhido. | Importante | Obrigatório |

## Arquivos em lote (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF216 | O passo De onde deve ter "De arquivos", com o texto "PDF, DOCX, TXT ou MD em lote. Cada arquivo vira uma entrada com o arquivo anexado." | A opção aparece em 3º. | Essencial | Obrigatório |
| RF217 | Com "De arquivos", o passo deve ter a área de soltar arquivos, que aceita 1 ou mais arquivos da RN212. | 3 PDFs soltos aparecem na lista da área. | Essencial | Obrigatório |
| RF218 | Enquanto a área está sem arquivo, "Continuar" deve ficar desabilitado. | Sem arquivo, o botão não responde. | Importante | Obrigatório |
| RF219 | No passo Campos, a importação de arquivos deve listar os arquivos escolhidos e dizer que o nome do arquivo vira o título. | A lista mostra os 3 PDFs. | Importante | Obrigatório |
| RF220 | "Importar N entradas" deve criar uma entrada por arquivo, com o nome do arquivo sem a extensão como título e o arquivo como anexo (RN212). | "Ofício 1234.pdf" vira a entrada "Ofício 1234", com o PDF anexado. | Essencial | Obrigatório |
| RF221 | Cada arquivo importado deve passar pela leitura dos anexos da entrada, com o status da leitura. | O toast da importação diz que os arquivos aparecem como em preparo até a leitura terminar. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P211 | A planilha tem limite de linhas ou de tamanho? | dev do back | Com limite, o campo do arquivo ganha o aviso do limite |
| P212 | A linha com o título vazio entra sem título, ou fica de fora com um aviso no fim? Suposição S211: fica de fora, e o toast diz quantas ficaram. | produto | A entrada pede título; sem regra, a importação falha na linha |
| P213 | Quantos arquivos cabem num lote? | dev do back | Com limite, a área de soltar ganha o aviso do limite |
