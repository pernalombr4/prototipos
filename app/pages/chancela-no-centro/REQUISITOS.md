# Requisitos: Chancela no centro superior e no centro inferior da página

**Problema:** quem configura a chancela só escolhe um dos 4 cantos da página. Não dá para centralizar a chancela no
alto ou no pé da página.

**Proposta:** a posição da chancela ganha "Superior Central" e "Inferior Central" em todo lugar onde ela é escolhida
hoje. A chancela fica centralizada na largura da página, à mesma distância da borda de cima ou de baixo que os cantos
usam.

**Onde vale:**
- a tarefa de chancela do fluxo antigo da categoria, no campo "Posição da chancela";
- a configuração do campo PDF com chancela, no bloco de chancela, com a prévia da chancela;
- o nó Assinatura eletrônica do Spaceflow, na chancela do envelope;
- a aplicação da chancela no PDF, nesses 3 caminhos.

**Protótipo:** não há. A tela não muda de forma: a lista de posições ganha 2 opções.

**Fora do escopo:** a chancela no nó Gerar documento, no Word Plugin e no BENI, que ainda não existem; os cards deles
já pedem as 6 posições.

**Relevância:** Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes.
Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | A posição da chancela tem 6 opções: Superior Esquerdo, Superior Central, Superior Direito, Inferior Esquerdo, Inferior Central e Inferior Direito. O padrão continua Inferior Direito. | Uma tarefa nova de chancela vem com Inferior Direito. | Obrigatório |
| RN002 | Nas posições centrais, o centro da chancela fica no centro da largura da página. A chancela fica a 10 pt da borda de cima ou de baixo, como nos cantos. | Numa página A4, a chancela de 80 pt de largura em Inferior Central começa a 257,6 pt da borda esquerda e fica a 10 pt da borda de baixo. | Obrigatório |
| RN003 | A posição vale para a página como a tela a exibe: numa página girada, "Superior Central" fica no alto da página na tela. | Uma página em paisagem girada 90 graus recebe a chancela no centro do alto dela, em pé. | Obrigatório |
| RN004 | Nas posições de baixo, a distância mínima da borda de baixo de cada assinador continua valendo. | Num envelope da D4Sign, Inferior Central fica acima do rodapé que a D4Sign carimba. | Obrigatório |

## A escolha da posição (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | O campo "Posição da chancela" da tarefa de chancela do fluxo antigo deve oferecer as 6 posições, na ordem da RN001. | A lista mostra Superior Central e Inferior Central entre os cantos. | Essencial | Obrigatório |
| RF002 | A posição da chancela na configuração do campo PDF com chancela deve oferecer as 6 posições. | A lista mostra Superior Central e Inferior Central entre os cantos. | Essencial | Obrigatório |
| RF003 | A prévia da chancela do campo PDF com chancela deve mostrar a chancela na posição escolhida. | Com Superior Central, a prévia mostra a chancela no centro do alto da página. | Importante | Obrigatório |
| RF004 | A posição da chancela do nó Assinatura eletrônica deve oferecer as 6 posições. | Exemplo: o nó salvo com Inferior Central volta com Inferior Central ao ser aberto. | Essencial | Obrigatório |
| RF005 | Os nomes das posições novas devem existir em português, inglês e espanhol: "Superior Central" e "Inferior Central"; "Top Center" e "Bottom Center"; "Superior Central" e "Inferior Central". | Com a interface em inglês, a lista mostra "Top Center". | Essencial | Obrigatório |

## A chancela no PDF (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF006 | Quando a tarefa de chancela do fluxo antigo executa com uma posição central, a chancela deve entrar em cada página na posição da RN002. | Um PDF de 3 páginas com Inferior Central sai com a chancela no centro do pé das 3. | Essencial | Obrigatório |
| RF007 | Quando um arquivo entra no campo PDF com chancela configurado com uma posição central, a chancela deve entrar na posição da RN002, na chancela de imagem e na de texto. | Exemplo: o PDF enviado ao campo com Superior Central fica com a chancela no centro do alto de cada página. | Essencial | Obrigatório |
| RF008 | Quando o nó Assinatura eletrônica envia um envelope com uma posição central, o documento enviado ao assinador deve levar a chancela na posição da RN002, também em página girada (RN003) e com a margem do assinador (RN004). | Exemplo: um envelope da D4Sign com Inferior Central volta assinado com a chancela inteira, acima do rodapé da D4Sign. | Essencial | Obrigatório |
| RF009 | A API deve aceitar os valores novos da posição onde aceita os 4 cantos hoje. | Exemplo: criar pela API uma tarefa de chancela com a posição central de cima responde com sucesso. | Essencial | Obrigatório |
| RF010 | As configurações salvas com um canto devem continuar chancelando no mesmo canto. | Exemplo: uma tarefa antiga com Superior Esquerdo continua chancelando no canto superior esquerdo. | Essencial | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol. Nenhum texto estoura o espaço da lista. |
| Temas | A lista e a prévia funcionam em cada tema do produto, só com as cores do tema. |
