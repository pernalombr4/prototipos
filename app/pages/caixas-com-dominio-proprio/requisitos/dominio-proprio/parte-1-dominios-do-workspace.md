# 1. Domínios do workspace

**Objetivo:** quem administra o workspace cadastra o domínio próprio, recebe os registros de DNS gerados pelo ENSPACE
e acompanha, na lista, o estado de cada domínio.

**Onde vale:** Configurações › E-mails › Domínios, tela nova.

**Protótipo:** https://pernalombr4.github.io/prototipos/caixas-com-dominio-proprio/, tela "Domínios".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN301 | O nome de um domínio não se edita: os registros são gerados para o nome. Para usar outro domínio, adiciona-se um domínio novo e exclui-se o antigo. | A lista e a página do domínio não têm ação de editar. | Obrigatório |
| RN302 | Um domínio aparece 1 vez só por workspace. | `empresa.com.br` já cadastrado não se cadastra de novo no mesmo workspace. | Obrigatório |
| RN303 | Só quem administra o workspace adiciona, verifica e exclui domínio. | Um membro sem permissão de Configurações não vê a entrada Domínios. | Obrigatório |

## Menu e topo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | O menu lateral deve ter a entrada "Domínios" no fim do grupo E-mails, depois de Modelos de E-mail, conforme RN303. | O grupo E-mails mostra Caixas de E-mail, E-mails Enviados, Modelos de E-mail e Domínios, nesta ordem. | Essencial | Obrigatório |
| RF302 | O topo da tela deve mostrar o título "Domínios", a descrição da tela e, à direita, "Como funciona", que abre o tour da lista em 3 passos. | O clique em "Como funciona" abre o passo 1 de 3. | Desejável | Opcional |
| RF303 | A barra acima da tabela deve ter a busca "Buscar domínios...", o botão de colunas visíveis e o botão "Adicionar domínio", como a barra das Caixas de E-mail. | Digitar `avisos` na busca deixa só `avisos.escritorio-exemplo.com.br`. | Essencial | Obrigatório |
| RF304 | Com 0 domínios, a tela deve mostrar "Nenhum domínio cadastrado", o texto de que os e-mails saem pelo endereço do ENSPACE e o botão "Adicionar domínio". | O workspace sem domínio mostra o estado vazio com o botão. | Importante | Obrigatório |

## Lista de domínios (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF305 | A tabela deve ter as colunas Ações, Domínio, Estado, Registros no DNS, Caixas e Conferido em, nesta ordem, com o cabeçalho, o filtro, a ordenação e a ajuda de cada coluna da lista das Caixas de E-mail. | O filtro de Estado com "Falhou" deixa 1 domínio na lista. | Essencial | Obrigatório |
| RF306 | A coluna Estado deve mostrar o selo do estado do domínio (RN951): Pendente, Verificado ou Falhou, com cor e ícone. | `escritorio-exemplo.adv.br`, recém-adicionado, mostra "Pendente". | Essencial | Obrigatório |
| RF307 | A coluna "Registros no DNS" deve mostrar "Todos encontrados", "Faltam N" ou "N com falha", conforme os registros da última conferência. | O domínio com o `s2._domainkey` sumido mostra "1 com falha". | Importante | Obrigatório |
| RF308 | Ao passar o mouse ou focar a célula de "Registros no DNS", o sistema deve abrir um balão com 1 frase do que fazer e os registros do domínio, cada um com o protocolo, o tipo, o nome e o selo do estado, sem abrir o domínio. | O balão de "1 com falha" lista os 4 registros e mostra "Falhou" no `s2._domainkey`. | Desejável | Desejável |
| RF309 | A coluna Caixas deve mostrar quantas caixas usam o domínio: "Nenhuma", "1 caixa" ou "N caixas". | `escritorio-exemplo.com.br`, com 3 caixas, mostra "3 caixas". | Importante | Obrigatório |
| RF310 | A coluna "Conferido em" deve mostrar a data e a hora da última conferência do domínio (RN957). | O domínio conferido às 06:00 de 08/12/2026 mostra "08/12/2026, 06:00". | Importante | Obrigatório |
| RF311 | O menu Ações de cada linha deve ter "Ir para a página", "Ver", "Verificar agora", "Copiar registros de DNS" e "Excluir domínio", com Excluir separado. | O menu de `escritorio-exemplo.com.br` mostra as 5 ações, sem editar (RN301). | Essencial | Obrigatório |

## Adicionar domínio (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF312 | "Adicionar domínio" deve abrir o modal com o campo Domínio, a ajuda que sugere subdomínio, os 3 passos de "O que acontece depois" e o botão "Adicionar e abrir a configuração". | O modal mostra o campo com o exemplo `empresa.com.br`. | Essencial | Obrigatório |
| RF313 | O campo Domínio deve tirar o que a pessoa cola além do domínio: `https://`, `http://`, a barra no fim e as letras maiúsculas. | Colar `https://Empresa.com.br/` grava `empresa.com.br`. | Importante | Obrigatório |
| RF314 | Se o valor não é um domínio, o campo deve mostrar "Digite um domínio válido, como empresa.com.br." e não adicionar. | `empresa` mostra o erro, e o modal continua aberto. | Essencial | Obrigatório |
| RF315 | Se o domínio já está no workspace (RN302), o campo deve mostrar "Este domínio já está cadastrado." e não adicionar. | `escritorio-exemplo.com.br` mostra o erro. | Essencial | Obrigatório |
| RF316 | Ao adicionar, o sistema deve gerar os registros de DNS do domínio, fazer a 1ª conferência (RN957), mostrar o toast "Domínio <domínio> adicionado. Falta criar os registros no DNS." e abrir a página do domínio. | Adicionar `empresa.com.br` abre a página com os 4 registros em Pendente. | Essencial | Obrigatório |

## Excluir domínio (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF317 | "Excluir domínio" deve pedir confirmação no modal "Excluir o domínio <domínio>?", que diz que as caixas deixam de enviar e continuam recebendo e quantas caixas o domínio tem. | Excluir `escritorio-exemplo.com.br` avisa "Há 3 caixas neste domínio. Elas deixam de enviar." | Essencial | Obrigatório |
| RF318 | Ao excluir o domínio, o sistema deve manter as caixas dele, que passam a só receber (RN952), e mostrar o toast "Domínio <domínio> excluído.". | Depois de excluir, a caixa Contratos continua na lista de Caixas de E-mail. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI301 | Autenticação de domínio no provedor de envio | Ao adicionar o domínio, o ENSPACE pede ao provedor de envio a autenticação do domínio e guarda os 3 CNAME de autenticação do envio que o provedor devolve. O ENSPACE gera o TXT de DMARC (`_dmarc`). A conta do provedor é <a definir>. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P301 | O mesmo domínio pode estar em 2 workspaces diferentes, do mesmo cliente? | Dev do back, Produtos | Sem poder, o cadastro recusa o domínio já usado em outro workspace, com outra mensagem |
