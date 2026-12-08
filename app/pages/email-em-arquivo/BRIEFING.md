# E-mail enviado em arquivo (PDF e imagem)

## A demanda, como veio

> temos o seguinte cenario:
>
> o cliente manualmente envia um email e em seguida tira print do email e coloca num docx pra virar pdf depois.
>
> precisamos corbir esse caso de uso dele com uma funcionalidade nova no enspace que permita transformar o email em
> arquivo. basicamente, tipo a funçao de impressao que tem no windows quando geramos email mesmo. um "extrair" ou algo
> do tipo, como imagem (png, jpeg, jpg...) ou pdf. mas especialmente pdf seria importante, mas tem que ter os 2 como
> possibilidade ja na primeira fase ok?
>
> isso precisa poder acontecer: no spaceflow (o arquivo como saída do nó pra fazermos o que quisermos com ele - enviar
> por email, incluir num item por crud...); manualmente na tela de emails enviados.
>
> e talvez tenha algum outro ponto de contato que nao estou pensado.
>
> use /prototipo e estude como concorrentes lidam com isso e olhe nosso codigo com /investigar-codigo pra fazer uma
> proposta alinhada com nossa logica de backend, ok?
>
> se eu validar sua proposta voce aplica

Validação da proposta, em 2026-12-08: "Valido, pode montar", com as 4 recomendações (opção dentro do nó de E-mail; lote
fora da fase 1; "Salvar no item" dentro; imagem inteira, numa peça só).

## Telas e jornadas em jogo

1. **Configurações › E-mails › E-mails Enviados** (`/workspaces/<ws>/settings/emails/sent`).
2. **Pasta E-mails do item**, dentro da tela do item (mesmo componente da tela 1, filtrado pelo item).
3. **Configurações › Estrutura › Spaceflow › fluxo › nó E-mail** (`/workspaces/<ws>/settings/data/workflows/<id>`).

## O que seria sucesso

Quem precisa provar que mandou um e-mail baixa ou grava o PDF dele em 1 clique, sem print, Word e conversão, e o fluxo
que manda o e-mail entrega o mesmo arquivo para o passo seguinte.

## O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` (índice de temas, auditorias e `UX_REPORT.md`) por e-mail, e-mail enviado, PDF e
imprimir. Nada sobre exportar e-mail. A única fricção de e-mail é a **S3-F4** (Configurações do sistema): o campo
obrigatório "Modelo de e-mail" abre sem opções e não diz que o cadastro fica em E-mails › Modelos de E-mail. Não muda
esta proposta.

## O que o develop faz hoje

Visitado em 2026-12-08, no workspace de exploração. **Preparo pela tela:** o fluxo 524 ("Aviso de vencimento de
contrato") ganhou um nó de E-mail para `cliente.teste@example.com`, e a execução manual gerou o e-mail que aparece nos
prints.

### Fluxo real, em passos

1. Configurações › E-mails › E-mails Enviados.
2. Na linha do e-mail, botão ▾ da coluna Ações › "Ver E-mail".
3. Abre a janela lateral com o assunto no título, as abas E-mail e Anexos, a chave "Limpar Cores do E-mail" e o
   "Corpo do E-mail".
4. Para ter o arquivo, hoje a pessoa tira print dessa janela (ou do e-mail na caixa de quem recebeu), cola num Word e
   salva em PDF. Não existe botão de baixar, imprimir ou exportar.

![Lista de E-mails Enviados](evidencias/dev-01-emails-enviados-lista.jpg)
![Menu da linha: Ver E-mail e Reenviar E-mail](evidencias/dev-02-menu-acoes-da-linha.jpg)
![Ver E-mail: só o corpo, sem De, Para e data](evidencias/dev-03-ver-email-so-o-corpo.jpg)

### Nó de E-mail no Spaceflow

Campos, nesta ordem: Nome do Nó, Provedor, Layout Base (Enspace, Sem Layout Predefinido), Templates de E-mail, Assunto,
Corpo, Para, CC, BCC, Responder para, Anexos padrão e Anexos. Rodapé: estado (Modificado), Cancelar e "Salvar e
fechar". Nada sobre arquivo do e-mail.

![Nó de E-mail, topo](evidencias/dev-04-no-email-topo.jpg)
![Nó de E-mail preenchido](evidencias/dev-05-no-email-preenchido.jpg)
![Nó de E-mail, fim: sem opção de arquivo](evidencias/dev-06-no-email-fim-sem-arquivo.jpg)

### Lido no código (develop, 2026-12-08)

- **O que o ENSPACE guarda de cada envio:** assunto, corpo em HTML, destinatário, lista de Para, Cc, Cco, Responder
  para, remetente, anexos, status (na fila, processando, enviado, erro, cancelado), data, a referência do item, o
  modelo usado e a execução do Spaceflow. O arquivo se monta com esses dados; não precisa de dado novo.
- **O e-mail final:** nos layouts "Sem Layout Predefinido" e "Enspace", o back monta o HTML final na hora de enviar
  (corpo, ou corpo dentro da moldura padrão do ENSPACE). Dá para refazer igual. No modelo do SendGrid, quem monta é o
  SendGrid: o ENSPACE guarda o modelo e os dados, não o HTML final.
- **Prova de entrega:** o ENSPACE não guarda o identificador da mensagem nem os eventos de entrega e abertura do
  provedor. O que existe é o status do envio.
- **Conversão:** o back já converte DOCX em PDF pelo OnlyOffice (Document Server). A documentação do OnlyOffice diz
  que ele aceita HTML e gera PDF, PNG e JPG; não conferido no ENSPACE.
- **Nó de E-mail:** conclui quando o e-mail entra na fila, antes de sair. O nó de Assinatura tem "aguardar conclusão"
  e entrega o PDF assinado como `{ id, name, url, mime }`, o formato que o anexo do nó de E-mail e o CRUD já leem.
- **Pasta E-mails do item:** a tela do item tem o tipo de pasta E-mails, que mostra a mesma lista e a mesma janela da
  tela 1, filtradas pela referência do item.
- **Permissão:** a tela E-mails Enviados pede a permissão de leitura de E-mails Enviados das configurações.

### O que já existe e funciona

- A lista, a janela "Ver E-mail" e "Reenviar E-mail".
- O nó de E-mail com anexos por variável: um arquivo de outro nó entra como anexo.
- O CRUD grava arquivo em campo de arquivo do item.
- O conversor de documentos do back.

### Onde trava

- Não há como tirar o e-mail da plataforma em arquivo: nem pela tela nem pelo fluxo.
- A janela "Ver E-mail" não mostra De, Para, Cc, data nem status. Um print dela não prova nada sozinho.
- O fluxo não tem como esperar o envio sair.

### Achados da casca (ficam como estão)

- **Colunas trocadas:** a coluna "Email" mostra "-" e a coluna "E-mail em Cópia" mostra o destinatário do Para
  (print dev-01). O título da tela diz "Emails Enviados", sem hífen, e o menu diz "E-mails Enviados".
- **Rótulo da janela:** "Configurações de leitura" e "Limpar Cores do E-mail" ficam acima do e-mail, antes do conteúdo.

### Não visto nesta rodada

- **Pasta E-mails dentro do item:** o workspace de exploração não tem categoria com essa pasta, e montar uma pede um
  envio ligado a um item. A lista é o mesmo componente da tela 1 (lido no código); a casca do item vem do protótipo
  `pastas-do-item`.

## A casca da tela, item por item

- **Menu lateral** (`teste ux 2`): Buscar (Ctrl K); Membro: Início, Spaceflows, Categorias, Tarefas, Agenda,
  Relatórios, Knowledge; Módulos: Assinaturas; Configurações: Visão Geral, Sistema, Estrutura (Categorias, Listas,
  Spaceflow), Gestão de Membros, Interface, E-mails (Caixas de E-mail, E-mails Enviados, Modelos de E-mail),
  Integrações, Agentes de IA, Logs; Ajuda: Releases, Documentação.
- **Barra do topo:** recolher menu, voltar, avançar, recarregar, início, trilha com Ctrl B e estrela, idioma, tema,
  Suporte, sino 99+ e avatar.
- **E-mails Enviados:** cartão com ícone e título "Emails Enviados", engrenagem à direita; barra com busca e filtro
  à esquerda, atualizar e ordenação "ID ↓" à direita; tabela com Ações (botão ▾), Criado em, Status (selo), Email,
  E-mail em Cópia, Assunto e Tarefa; paginação com página, 50 por página e "Mostrando 1 até 1 de 1 Emails Enviados".
- **Janela Ver E-mail:** lateral direita, 650 px, assunto no título e X; abas segmentadas E-mail e Anexos.
- **Editor do Spaceflow:** painel do fluxo à esquerda (nome, versão, Ativo, Controle, Identificação, Detalhes,
  Histórico); abas Editor, Execuções, Versões, Comentários, Logs; canvas com cards; modal do nó com Entrada e Saída nas
  laterais.
