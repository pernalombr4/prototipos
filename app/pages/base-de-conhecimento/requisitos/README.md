# Requisitos: base de conhecimento universal

7 épicos, na ordem de execução. Cada épico se entrega sozinho e vira 1 card `user_story`, com as partes como tarefas.
O épico 1 só mexe na tela, com o back de hoje; os épicos 2 a 7 pedem back novo (skill `requisitos`, "Épico pelo
esforço"). Protótipo: https://pernalombr4.github.io/prototipos/base-de-conhecimento/, aprovado em 2026-12-11.

| Ordem | Épico | O que entrega | Lado | Depende de |
|---|---|---|---|---|
| 1 | [Ligar o módulo Base de conhecimento e criar as bases](1-modulo-e-bases/epico.md) | O interruptor no quadro Módulos de Configurações › Sistema, o item Bases de conhecimento no menu e a lista de bases com criar, editar e excluir | Só tela | |
| 2 | [Permissão das bases de conhecimento no cargo](2-permissao-no-cargo/epico.md) | "Bases de conhecimento" na tela de permissões do cargo, a permissão por base e as rotas da base conferindo a permissão | Novo: permissão | 1 |
| 3 | [Entradas, coleções e campos da base](3-entradas-colecoes-e-campos/epico.md) | O dono e os campos da base, as coleções, a tela da base com a lista de entradas, a entrada com texto, campos e arquivos, e a busca da base | Novo: entrada, coleção e campo | 1 e 2 |
| 4 | [Importar entradas e aposentar a tela antiga de perguntas](4-importacao/epico.md) | O assistente Importar entradas de uma categoria, de uma planilha e de arquivos, o "Como começar" da Nova base e a base Perguntas respondidas | Novo: importação | 3 |
| 5 | [Validade, versões e o que pede atenção](5-validade-versoes-e-atencao/epico.md) | A validade da entrada com o aviso ao dono, as versões com restaurar e o aviso "entradas pedem atenção" na lista de bases | Novo: validade e versão | 3 |
| 6 | [A base nos agentes de IA, no BENI e no MCP](6-ia-e-mcp/epico.md) | As bases escolhidas no agente valendo na conversa, a busca e a leitura da entrada inteira pela IA, o Perguntar ao BENI, Onde é usada com os agentes, as ferramentas no MCP e a IA propondo entradas | Novo: IA | 3 e 5 |
| 7 | [A base no Spaceflow](7-spaceflow/epico.md) | A base como entidade do nó Início, com 4 eventos, o nó Base de conhecimento com 6 operações e Onde é usada com os fluxos | Novo: nó e gatilho | 3 e 5 |

## As partes de cada épico

| Épico | Partes |
|---|---|
| 1. Ligar o módulo Base de conhecimento e criar as bases | [1. Módulo em Configurações › Sistema e item no menu](1-modulo-e-bases/parte-1-modulo-e-menu.md) · [2. Lista de bases](1-modulo-e-bases/parte-2-lista-de-bases.md) |
| 2. Permissão das bases de conhecimento no cargo | [1. Bases de conhecimento na tela do cargo](2-permissao-no-cargo/parte-1-permissao-no-cargo.md) · [2. A permissão nas rotas e na tela](2-permissao-no-cargo/parte-2-permissao-na-tela.md) |
| 3. Entradas, coleções e campos da base | [1. Dono, configuração e campos da base](3-entradas-colecoes-e-campos/parte-1-dono-e-campos.md) · [2. Tela da base e lista de entradas](3-entradas-colecoes-e-campos/parte-2-lista-de-entradas.md) · [3. Coleções](3-entradas-colecoes-e-campos/parte-3-colecoes.md) · [4. A entrada](3-entradas-colecoes-e-campos/parte-4-entrada.md) · [5. Lista de bases completa](3-entradas-colecoes-e-campos/parte-5-lista-de-bases-completa.md) · [6. Busca da base](3-entradas-colecoes-e-campos/parte-6-busca-da-base.md) |
| 4. Importar entradas e aposentar a tela antiga de perguntas | [1. Importar de uma categoria](4-importacao/parte-1-importar-de-categoria.md) · [2. Planilha e arquivos](4-importacao/parte-2-planilha-e-arquivos.md) · [3. A tela antiga vira base](4-importacao/parte-3-tela-antiga.md) |
| 5. Validade, versões e o que pede atenção | [1. Validade das entradas](5-validade-versoes-e-atencao/parte-1-validade.md) · [2. O que pede atenção](5-validade-versoes-e-atencao/parte-2-pede-atencao.md) · [3. Versões da entrada](5-validade-versoes-e-atencao/parte-3-versoes.md) |
| 6. A base nos agentes de IA, no BENI e no MCP | [1. As bases na tela do agente](6-ia-e-mcp/parte-1-bases-no-agente.md) · [2. Buscar e ler](6-ia-e-mcp/parte-2-buscar-e-ler.md) · [3. Perguntar ao BENI](6-ia-e-mcp/parte-3-perguntar-ao-beni.md) · [4. Onde é usada: agentes de IA](6-ia-e-mcp/parte-4-onde-e-usada-agentes.md) · [5. A base no MCP](6-ia-e-mcp/parte-5-mcp.md) · [6. A IA propõe entradas](6-ia-e-mcp/parte-6-ia-propoe-entradas.md) |
| 7. A base no Spaceflow | [1. A base no Início](7-spaceflow/parte-1-inicio.md) · [2. O nó Base de conhecimento](7-spaceflow/parte-2-no-base-de-conhecimento.md) · [3. Onde é usada: fluxos do Spaceflow](7-spaceflow/parte-3-onde-e-usada-fluxos.md) |

## Termos que valem em todos os épicos

| Termo | O que é | Nome na tela |
|---|---|---|
| Base | Conjunto de entradas de um assunto, com dono, campos e coleções. Um workspace tem várias | Base de conhecimento |
| Entrada | Cada conteúdo da base: título, texto, campos, arquivos, status e validade | Entrada |
| Coleção | Grupo de entradas dentro da base | Coleção |
| Campos da base | Os campos que toda entrada da base tem, definidos na configuração da base | Campos da base |
| Módulo | A chave do workspace que mostra ou esconde as bases | Base de conhecimento, no quadro Módulos |
