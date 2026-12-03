# Campo obrigatório por opção: pesquisa

A Fase 3 usa 2 pesquisas já feitas em 2026-12-03, no repositório `pesquisa-de-mercado`. Não foram refeitas (pedido da
tarefa). Fonte de cada afirmação abaixo, com URL e data de acesso, nos relatórios:

- `pesquisa-de-mercado\runs\2026-12-03-campo-obrigatorio-ao-arrastar-no-kanban\RELATORIO.md`: a experiência de quem
  arrasta, 11 produtos;
- `pesquisa-de-mercado\runs\2026-12-03-configuracao-do-campo-exigido-por-etapa\RELATORIO.md`: onde 18 produtos
  configuram o campo exigido por status, com a seção "Decisão da redatora";
- `...\configuracao-do-campo-exigido-por-etapa\evidencias\notas\enspace-codigo.md`: o ENSPACE pelo código.

**Lacunas declaradas:**
- Nenhum produto foi explorado no uso; os 2 relatórios vêm da documentação pública e de comunidades. Sem prints de
  referência (`ref-*.png`).
- Das 5 obrigatórias, Twenty CRM não está nos relatórios. Notion e ClickUp estão só no relatório do arrasto.

## As 5 obrigatórias

### monday.com
- **Como resolve:** regra do quadro com "if" (1 condição de status) e "then" (colunas que não podem ficar vazias).
  Plano Pro ou Enterprise. A API recusa com erro 422 e a lista das colunas. A versão antiga marcava colunas por
  rótulo na coluna Status e guardava o rótulo pelo índice.
- **Serve:** o "se o status for X, estes campos não podem ficar vazios", que a redatora citou; a recusa na API com a
  lista dos campos.
- **Não serve:** a regra no quadro, longe do campo; guardar o rótulo pela posição, que quebra quando a lista muda.

### Pipefy
- **Como resolve:** o campo nasce no formulário da fase, com "Set it as required". API e automação não movem o card com
  obrigatório vazio.
- **Serve:** a cobrança também fora da tela, como alternativa "Barrar".
- **Não serve:** o dado preso à fase; mudar o processo mexe no cadastro de campos.

### ClickUp
- **Como resolve:** o arrasto passa; o que falta se trata depois, por automação.
- **Serve:** nada para a configuração. Confirma que o ENSPACE hoje está no grupo "deixa passar".

### Notion
- **Como resolve:** igual ao ClickUp. Sem campo obrigatório por status.
- **Serve:** nada para a configuração.

### Twenty CRM
- Não coberto pelas pesquisas. Fica para uma rodada, se a redatora pedir.

## As extras (as 3 que a redatora citou e as do mesmo modelo)

### Zendesk
- **Como resolve:** caixa "Required to solve a ticket" na configuração do próprio campo; vale para 1 status fixo.
  Gatilho, automação e mescla passam.
- **Serve:** a regra no campo, que a redatora escolheu.
- **Não serve:** só 1 status; para outro status, o Zendesk manda usar campos condicionais.

### Zoho CRM
- **Como resolve:** na layout rule, o admin escolhe o campo primário e o valor exato e aplica "Set Mandatory Fields";
  vale também no Kanban. No Blueprint, a regra fica na transição.
- **Serve:** pedir um status específico, que a redatora destacou.
- **Não serve:** 3 fontes que se somam (campo, layout rule, Blueprint) sem uma tela de resultado; a regra na transição.

### Pipedrive, Bitrix24, Kommo, RD Station
- **Como resolve:** o mesmo modelo do protótipo: na configuração do campo, "Required" e os pipelines ou etapas onde vale.
  O RD Station usa "a partir de qual etapa".
- **Serve:** é o modelo mais comum entre os CRMs que o cliente brasileiro conhece.
- **Não serve:** "a partir de", porque Cancelado e Bloqueado não seguem uma ordem.

### HubSpot
- **Como resolve:** na etapa do pipeline, a lista de propriedades exigidas. No arrasto, abre a janela com os campos.
- **Serve:** a janela do arrasto.
- **Não serve:** a regra na etapa (2ª fonte de regra); a exigência que não se soma ao pular etapa.

## O padrão que todos seguem

- A configuração mora numa tela de administração. Nenhum dos 18 configura no próprio quadro.
- Nenhum guarda a regra na coluna do quadro.
- Quem usa o modelo no campo marca status **específicos** (Pipedrive, Bitrix24, Kommo, Zendesk). Só o RD Station usa
  "a partir de".

## O que nenhum deles faz

- **Mostrar a outra fonte da regra na tela do campo.** No Zoho e no ServiceNow, o admin desliga a regra num lugar e o
  campo continua obrigatório por outro. O protótipo avisa o conflito com a visibilidade condicional na própria seção.
- **Frase de conferência.** Nenhum diz, em português corrido, o efeito da regra antes de salvar.
- **Resumo da regra na opção do status, sem 2ª fonte.** Quem tem a visão por status (HubSpot, Agendor) guarda a regra
  lá. O protótipo guarda no campo e só mostra o resumo na opção e na coluna.
