# 3. Modelo da categoria

**Objetivo:** quem monta o fluxo gera um PDF ou um DOCX a partir de um Template de Documentos da categoria, preenchido com
os campos de um item e dos itens ligados a ele.

**Depende de:** 1. O nó e o formulário; 2. Arquivo gerado.

**Onde vale:** seção "De onde vem o documento" do modal "Gerar documento", com a Origem "Modelo de documento da
categoria"; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN201 | Cada variável do modelo que não existe na categoria sai em branco no documento. | `{{data.clausula_de_reajuste}}` sem campo na categoria Contratos deixa o espaço vazio. | Obrigatório |
| RN202 | O modelo recebe os itens ligados ao item do campo "Item com os dados": o campo do tipo Relação Simples vira o item relacionado, com os campos dele; o campo do tipo Relação Múltipla vira a lista desses itens; os campos de relação do item relacionado seguem esta regra, até 4 níveis. É o que o campo Editor de Documentos já entrega ao modelo hoje. | O expediente liga 3 alvos, e cada alvo liga 1 modelo de resposta: `{{FOR alvo IN data.alvos}} {{= $alvo.data.modelo.data.texto}} {{END-FOR alvo}}` imprime o texto do modelo de cada alvo. | Obrigatório |

## O modelo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | Com a Origem "Modelo de documento da categoria", o formulário deve mostrar os campos Modelo e "Item com os dados". | Os 2 campos aparecem abaixo da Origem. | Essencial | Obrigatório |
| RF202 | O campo Modelo deve listar os Templates de Documentos da categoria do gatilho, com a instrução "Os modelos ficam em Categorias › <categoria> › Templates de Documentos.". | Exemplo: a categoria Contratos lista "Contrato de prestação de serviços". | Essencial | Obrigatório |
| RF203 | O botão "Abrir o modelo", ao lado do campo Modelo, deve abrir em outra aba o modelo escolhido, em Templates de Documentos da categoria. | Exemplo: com o modelo escolhido, o botão abre o modelo numa aba nova. | Desejável | Desejável |
| RF204 | Se a categoria do gatilho não tem Template de Documentos, o campo Modelo deve mostrar o aviso "A categoria <categoria> não tem modelo de documento." e o botão "Criar modelo na categoria", que abre Templates de Documentos da categoria. | Exemplo: categoria sem modelo; o aviso e o botão aparecem no lugar da lista. | Importante | Obrigatório |

## As variáveis do modelo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF205 | Quando um modelo é escolhido, o formulário deve listar as variáveis do modelo e a contagem "<n> de <total> encontradas na categoria". | Exemplo: "6 de 7 encontradas na categoria". | Importante | Desejável |
| RF206 | Cada variável do modelo que não existe na categoria deve aparecer marcada, com o aviso "<n> variável do modelo não existe na categoria. O documento sai com o espaço em branco no lugar dela." (RN201). | Exemplo: `data.clausula_de_reajuste` marcada, e o aviso no singular. | Importante | Desejável |

## O item com os dados (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF207 | O campo "Item com os dados" deve vir com a variável do item do gatilho e aceitar outra variável de item arrastada do painel Variáveis de Entrada. | Exemplo: o nó novo mostra `{{nodes.trig.item}}` com o selo "Item (gatilho)". | Essencial | Obrigatório |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF208 | Quando o nó executa com o Formato DOCX, a execução deve preencher o modelo com os campos do item do campo "Item com os dados" e gerar o DOCX. | Exemplo: o DOCX do item CT-0142 traz o cliente "Aurora Logística" e o valor "R$ 18.500,00". | Essencial | Obrigatório |
| RF209 | Quando o nó executa com o Formato PDF, a execução deve preencher o modelo e converter o resultado em PDF. | Exemplo: o mesmo modelo sai em PDF com o mesmo conteúdo do DOCX. | Essencial | Obrigatório |
| RF210 | Quando o nó executa, a execução deve entregar ao modelo os itens ligados ao item do campo "Item com os dados" (RN202), por cada campo de relação da categoria, esteja ou não num formulário. | Exemplo: o expediente liga os alvos A1, A2 e A3; o DOCX traz o texto do modelo de cada alvo, na ordem dos alvos, igual ao mesmo modelo gerado no campo Editor de Documentos do item. | Essencial | Obrigatório |
