# 2. Registros de DNS e verificação

**Objetivo:** quem administra o workspace abre o domínio, passa os registros de DNS para a TI, pede a verificação e
sabe, pelo aviso, qual registro falhou.

**Depende de:** 1. Domínios do workspace.

**Onde vale:** a gaveta e a página do domínio, abertas pela lista de Domínios.

**Protótipo:** https://pernalombr4.github.io/prototipos/caixas-com-dominio-proprio/, tela "Domínios", clique na linha
de um domínio.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN401 | Os registros de um domínio são gerados 1 vez, quando o domínio é adicionado, e não mudam enquanto o domínio existir. | Verificar de novo não troca o valor de nenhum registro. | Obrigatório |

## Abrir o domínio (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF401 | O clique na linha do domínio deve abrir a gaveta do domínio pela direita; "Ver" abre a gaveta, e "Ir para a página" abre a página do domínio. A gaveta e a página mostram o resumo e as abas iguais, como na caixa de e-mail. | O clique na linha de `escritorio-exemplo.com.br` abre a gaveta, e a lista continua atrás dela. | Essencial | Obrigatório |
| RF402 | O resumo do domínio deve mostrar o nome da entidade "Domínio", o domínio, o selo do estado e, em Detalhes, a última e a próxima conferência, quem adicionou e quando, os registros encontrados ("N de 4 encontrados") e o número de caixas. | O resumo de `avisos.escritorio-exemplo.com.br` mostra "3 de 4 encontrados". | Essencial | Obrigatório |
| RF403 | O menu de 3 pontos do resumo deve ter "Ir para a página" (só na gaveta), "Verificar registros", "Copiar registros de DNS", "Baixar registros (.csv)" e "Excluir domínio". | Na página, o menu não mostra "Ir para a página". | Importante | Obrigatório |
| RF404 | O domínio deve ter as abas "Registros de DNS" e "Caixas neste domínio", esta com o número de caixas ao lado do nome. | A aba de caixas de `escritorio-exemplo.com.br` mostra "3". | Essencial | Obrigatório |

## Registros de DNS (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF405 | A aba "Registros de DNS" deve ter, na linha do título, "Verificar registros" como ação principal, "Copiar todos" e "Baixar registros (.csv)". | Os 3 botões ficam à direita do título "Registros de DNS". | Essencial | Obrigatório |
| RF406 | Abaixo do título, a aba deve dizer de onde vêm os registros e, num bloco de citação, onde criar, quem cria e quanto tempo leva, com esses 3 trechos em negrito. | O bloco mostra "painel de DNS do domínio", "quem administra o DNS" e "de alguns minutos até 48 horas" em negrito. | Importante | Obrigatório |
| RF407 | Ao lado do bloco, "Dicas por painel de DNS" deve abrir, ao passar o mouse, as dicas por painel de DNS: Registro.br, Cloudflare e "Outros painéis". | O mouse sobre o botão mostra que o proxy da Cloudflare fica desligado nos CNAME. | Desejável | Opcional |
| RF408 | A tabela de registros deve ter as colunas Protocolo, Tipo, Nome, Valor e Estado, com 1 linha por registro do domínio (RN401). | `escritorio-exemplo.com.br` mostra 3 CNAME e 1 TXT `_dmarc`. | Essencial | Obrigatório |
| RF409 | A coluna Protocolo deve mostrar o nome do protocolo (Retorno (SPF), Assinatura (DKIM) ou Política (DMARC)) e, ao passar o mouse, a função do protocolo e se é obrigatório ou recomendado. | O mouse sobre "Política (DMARC)" diz que é recomendado. | Desejável | Desejável |
| RF410 | O Nome e o Valor de cada registro devem ter o botão de copiar ao lado. | O clique em copiar no Valor do `s1._domainkey` copia o valor e troca o ícone por um visto. | Essencial | Obrigatório |
| RF411 | A linha do registro com estado Falhou deve ficar destacada na tabela. | Em `avisos.escritorio-exemplo.com.br`, a linha do `s2._domainkey` fica destacada. | Importante | Obrigatório |
| RF412 | "Copiar todos" e "Copiar registros de DNS" devem copiar o tipo, o nome e o valor de cada registro e mostrar o toast "Registros copiados. Envie para quem administra o DNS do domínio.". | Colar num e-mail mostra os 4 registros, 1 por linha. | Importante | Obrigatório |
| RF413 | "Baixar registros (.csv)" deve baixar um arquivo .csv com o tipo, o nome e o valor de cada registro. | O arquivo baixado tem 4 linhas de registro. | Desejável | Opcional |

## Verificação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF414 | "Verificar registros" e "Verificar agora" devem conferir os registros (RN957), com o carregamento no botão clicado, e atualizar o estado do domínio e de cada registro. | Com os registros criados, o domínio Pendente passa a Verificado, e os 4 selos da tabela passam a Verificado. | Essencial | Obrigatório |
| RF415 | Quando a conferência deixa o domínio Verificado, o sistema deve mostrar o toast "Domínio <domínio> verificado. As caixas dele já enviam."; quando falha, "A verificação falhou. Confira os registros marcados.". | A verificação com 1 registro faltando mostra o toast de falha. | Importante | Obrigatório |
| RF416 | O sistema deve conferir sozinho cada domínio a cada 24 horas (RN957) e atualizar a última e a próxima conferência. | O domínio verificado que perde um registro no DNS passa a Falhou na conferência seguinte, sem ninguém clicar. | Essencial | Obrigatório |
| RF417 | Com o domínio em Falhou, o domínio deve mostrar, logo abaixo das abas, nas 2 abas, o aviso "O registro <nome> não foi encontrado no DNS.", com a data da última conferência que encontrou esse registro e que as caixas não enviam até a nova verificação. | Em `avisos.escritorio-exemplo.com.br`, o aviso cita o `s2._domainkey` nas 2 abas. | Essencial | Obrigatório |
| RF418 | A página do domínio deve ter "Como funciona", que abre o tour da página em 5 passos, com a legenda dos estados dos registros. Na gaveta, o botão não aparece. | O passo 2 de 5 mostra a legenda Verificado, Pendente e Falhou. | Desejável | Opcional |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI401 | Validação do domínio no provedor de envio | A conferência pede ao provedor de envio a validação do domínio autenticado e devolve o resultado de cada registro, encontrado ou não. O `_dmarc` o ENSPACE confere por consulta ao DNS. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P401 | As dicas por painel de DNS (Registro.br e Cloudflare) estão certas para os registros que o ENSPACE gera? | Dev do back ou suporte | Erradas, a dica atrasa a verificação; o texto sai ou muda |
| P402 | O .csv usa o formato que o painel de DNS importa (zona BIND, por exemplo) ou é só uma planilha para a TI? | Dev do back | No formato de zona, a TI importa sem digitar |
| P403 | O tour "Como funciona" abre sozinho na 1ª visita, como na integração de assinatura? | Produtos | Abrindo sozinho, o ENSPACE guarda, por pessoa, se ela viu o tour |
