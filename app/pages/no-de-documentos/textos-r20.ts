/** Os textos da rodada 20 (2026-12-23), nos 3 idiomas: o Gerar planilha com o relatório da categoria ou montado no nó. */
import type { LinhasDaPlanilha } from './nos'

type Opcao = { label: string, ajuda: string }

const pt = {
  canvas: {
    manual: 'Iniciado manualmente por um membro.',
    formulario: 'Coleta a medição do mês.',
    crud: (categoria: string) => `Lê 1 item da categoria ${categoria}.`,
    categorias: { clientes: 'Clientes', contratos: 'Contratos' },
  },
  resumo: {
    relatorio: (nome: string) => `Relatório ${nome}.`,
    execucao: (n: number) => `${n} colunas, 1 linha por execução.`,
    lista: (n: number, lista: string) => `${n} colunas, 1 linha por registro de ${lista}.`,
    itens: (n: number, categoria: string) => `${n} colunas, 1 linha por item de ${categoria}.`,
  },
  secoes: { dados: 'Dados da planilha', previa: 'Prévia', arquivo: 'Arquivo gerado' },
  origem: {
    label: 'Origem da planilha', ajuda: 'De onde vêm as colunas e as linhas do arquivo.', placeholder: 'Selecione a origem da planilha',
    opcoes: {
      report: { label: 'Relatório da categoria', ajuda: 'Usa as colunas de um relatório já criado em uma categoria. Traz somente dados dos itens dela.' },
      node: { label: 'Planilha montada neste nó', ajuda: 'As colunas são montadas aqui, com os dados de qualquer nó anterior: respostas de formulário, itens lidos pelo Operações CRUD e outros. Também aceita campos de uma categoria.' },
    } as Record<'report' | 'node', Opcao>,
  },
  relatorio: {
    label: 'Relatório', placeholder: 'Selecione um relatório', padrao: 'Relatório Padrão', abrir: 'Abrir o relatório',
    ajuda: 'Para localizar os relatórios disponíveis, acesse Categorias, selecione a categoria desejada e abra a seção Relatórios.',
  },
  categoria: {
    report: 'A categoria em que o relatório foi criado.',
    items: 'A categoria cujos itens viram as linhas da planilha.',
  },
  itens: {
    report: 'O relatório guarda somente as colunas. Escolha aqui quais itens entram na planilha.',
    items: 'Quais itens da categoria entram na planilha: todos ou somente os que atendem aos filtros.',
  },
  ordenar: 'O campo que define a ordem das linhas.',
  linhas: {
    label: 'Linhas da planilha', ajuda: 'O que cada linha da planilha representa.',
    semLista: 'Nenhum nó anterior traz uma lista.',
    opcoes: {
      single: { label: '1 linha por execução', ajuda: 'Cada execução do fluxo gera 1 linha, com os dados dos nós anteriores lado a lado. Serve também para reunir itens de categorias diferentes.' },
      list: { label: '1 linha por registro de uma lista', ajuda: 'Cada registro de uma lista do fluxo vira 1 linha. Exemplo: os registros de um campo Repetidor de um formulário.' },
      items: { label: '1 linha por item de uma categoria', ajuda: 'O nó busca os itens da categoria durante a execução, e cada item vira 1 linha.' },
    } as Record<LinhasDaPlanilha, Opcao>,
  },
  lista: { label: 'Lista', ajuda: 'A lista do fluxo que gera as linhas. Os campos dela entram como colunas e podem ser removidos.' },
  campos: { label: 'Campos da categoria', ajuda: 'Cada campo selecionado entra como uma coluna.', placeholder: 'Selecione os campos', buscar: 'Buscar campo' },
  colunas: {
    label: 'Colunas', ajuda: 'O nome é o título da coluna no arquivo. O valor aceita texto, variáveis de qualquer nó anterior ou os dois.',
    instrucao: {
      single: 'Combine dados de nós diferentes: cada coluna pode vir de um formulário, de um item ou de outro nó.',
      list: 'As variáveis de fora da lista se repetem em todas as linhas.',
      items: 'As variáveis do fluxo se repetem em todas as linhas.',
    } as Record<LinhasDaPlanilha, string>,
    nome: 'Nome da coluna', valor: 'Valor', acoes: 'Ações da coluna', campoDe: (categoria: string) => `Campo da categoria ${categoria}`,
    adicionar: 'Adicionar coluna', arraste: 'Arraste uma variável para criar uma coluna',
    subir: 'Mover para cima', descer: 'Mover para baixo', remover: 'Remover coluna',
    recusa: (lista: string) => `A lista "${lista}" gera 1 linha por registro. Para usar os campos dela, escolha essa lista em Linhas da planilha.`,
    usarLista: 'Usar esta lista',
    removidas: (n: number) => n === 1 ? '1 coluna removida' : `${n} colunas removidas`,
    removidasMotivo: 'Os dados delas não existem com a nova escolha de linhas.',
    desfazer: 'Desfazer',
  },
  previa: {
    vazia: 'A prévia aparece quando a planilha tem colunas.',
    execucao: 'Cada execução gera 1 linha. Valores de exemplo.',
    lista: (n: number) => `1 linha por registro da lista. Exemplo com ${n} registros.`,
    itens: (n: number, total: number) => total > n ? `${n} de ${total} linhas, com os itens atuais da categoria.` : total === 1 ? '1 linha, com o item atual da categoria.' : `${total} linhas, com os itens atuais da categoria.`,
    variavel: 'Um filtro usa variável: a quantidade de linhas depende da execução. Valores de exemplo.',
  },
  erros: {
    origem: 'Selecione a origem da planilha.', relatorio: 'Selecione um relatório.', lista: 'Informe a lista que gera as linhas.',
    colunas: 'Adicione ao menos 1 coluna.', valores: 'Informe o nome e o valor de todas as colunas.',
  },
}

export type TextosDaRodada20 = typeof pt

const en: TextosDaRodada20 = {
  canvas: {
    manual: 'Started manually by a member.',
    formulario: 'Collects the monthly measurement.',
    crud: categoria => `Reads 1 item from the ${categoria} category.`,
    categorias: { clientes: 'Clients', contratos: 'Contracts' },
  },
  resumo: {
    relatorio: nome => `Report ${nome}.`,
    execucao: n => `${n} columns, 1 row per run.`,
    lista: (n, lista) => `${n} columns, 1 row per entry of ${lista}.`,
    itens: (n, categoria) => `${n} columns, 1 row per item of ${categoria}.`,
  },
  secoes: { dados: 'Spreadsheet data', previa: 'Preview', arquivo: 'Generated file' },
  origem: {
    label: 'Spreadsheet source', ajuda: 'Where the columns and rows of the file come from.', placeholder: 'Select the spreadsheet source',
    opcoes: {
      report: { label: 'Category report', ajuda: 'Uses the columns of a report already created in a category. Brings only data from its items.' },
      node: { label: 'Spreadsheet built in this node', ajuda: 'The columns are built here, with data from any previous node: form answers, items read by CRUD Operations and others. It also accepts fields of a category.' },
    },
  },
  relatorio: {
    label: 'Report', placeholder: 'Select a report', padrao: 'Default Report', abrir: 'Open the report',
    ajuda: 'To find the available reports, go to Categories, select the desired category and open the Reports section.',
  },
  categoria: {
    report: 'The category where the report was created.',
    items: 'The category whose items become the spreadsheet rows.',
  },
  itens: {
    report: 'The report stores only the columns. Choose here which items go into the spreadsheet.',
    items: 'Which items of the category go into the spreadsheet: all of them or only those that meet the filters.',
  },
  ordenar: 'The field that defines the order of the rows.',
  linhas: {
    label: 'Spreadsheet rows', ajuda: 'What each spreadsheet row represents.',
    semLista: 'No previous node brings a list.',
    opcoes: {
      single: { label: '1 row per run', ajuda: 'Each run of the flow generates 1 row, with the data of the previous nodes side by side. It also serves to bring together items of different categories.' },
      list: { label: '1 row per entry of a list', ajuda: 'Each entry of a flow list becomes 1 row. Example: the entries of a Repeater field in a form.' },
      items: { label: '1 row per category item', ajuda: 'The node searches the category items during the run, and each item becomes 1 row.' },
    },
  },
  lista: { label: 'List', ajuda: 'The flow list that generates the rows. Its fields are added as columns and can be removed.' },
  campos: { label: 'Category fields', ajuda: 'Each selected field is added as a column.', placeholder: 'Select the fields', buscar: 'Search field' },
  colunas: {
    label: 'Columns', ajuda: 'The name is the column title in the file. The value accepts text, variables from any previous node or both.',
    instrucao: {
      single: 'Combine data from different nodes: each column can come from a form, an item or another node.',
      list: 'Variables from outside the list repeat in every row.',
      items: 'Flow variables repeat in every row.',
    },
    nome: 'Column name', valor: 'Value', acoes: 'Column actions', campoDe: categoria => `Field of the ${categoria} category`,
    adicionar: 'Add column', arraste: 'Drag a variable to create a column',
    subir: 'Move up', descer: 'Move down', remover: 'Remove column',
    recusa: lista => `The list "${lista}" generates 1 row per entry. To use its fields, choose this list in Spreadsheet rows.`,
    usarLista: 'Use this list',
    removidas: n => n === 1 ? '1 column removed' : `${n} columns removed`,
    removidasMotivo: 'Their data does not exist with the new choice of rows.',
    desfazer: 'Undo',
  },
  previa: {
    vazia: 'The preview appears when the spreadsheet has columns.',
    execucao: 'Each run generates 1 row. Sample values.',
    lista: n => `1 row per list entry. Sample with ${n} entries.`,
    itens: (n, total) => total > n ? `${n} of ${total} rows, with the current category items.` : total === 1 ? '1 row, with the current category item.' : `${total} rows, with the current category items.`,
    variavel: 'A filter uses a variable: the number of rows depends on the run. Sample values.',
  },
  erros: {
    origem: 'Select the spreadsheet source.', relatorio: 'Select a report.', lista: 'Provide the list that generates the rows.',
    colunas: 'Add at least 1 column.', valores: 'Provide the name and the value of every column.',
  },
}

const es: TextosDaRodada20 = {
  canvas: {
    manual: 'Iniciado manualmente por un miembro.',
    formulario: 'Recopila la medición del mes.',
    crud: categoria => `Lee 1 ítem de la categoría ${categoria}.`,
    categorias: { clientes: 'Clientes', contratos: 'Contratos' },
  },
  resumo: {
    relatorio: nome => `Informe ${nome}.`,
    execucao: n => `${n} columnas, 1 fila por ejecución.`,
    lista: (n, lista) => `${n} columnas, 1 fila por registro de ${lista}.`,
    itens: (n, categoria) => `${n} columnas, 1 fila por ítem de ${categoria}.`,
  },
  secoes: { dados: 'Datos de la hoja de cálculo', previa: 'Vista previa', arquivo: 'Archivo generado' },
  origem: {
    label: 'Origen de la hoja de cálculo', ajuda: 'De dónde vienen las columnas y las filas del archivo.', placeholder: 'Seleccione el origen de la hoja de cálculo',
    opcoes: {
      report: { label: 'Informe de la categoría', ajuda: 'Usa las columnas de un informe ya creado en una categoría. Trae solo datos de sus ítems.' },
      node: { label: 'Hoja de cálculo creada en este nodo', ajuda: 'Las columnas se crean aquí, con los datos de cualquier nodo anterior: respuestas de formulario, ítems leídos por Operaciones CRUD y otros. También acepta campos de una categoría.' },
    },
  },
  relatorio: {
    label: 'Informe', placeholder: 'Seleccione un informe', padrao: 'Informe Predeterminado', abrir: 'Abrir el informe',
    ajuda: 'Para encontrar los informes disponibles, acceda a Categorías, seleccione la categoría deseada y abra la sección Informes.',
  },
  categoria: {
    report: 'La categoría en la que se creó el informe.',
    items: 'La categoría cuyos ítems se convierten en las filas de la hoja de cálculo.',
  },
  itens: {
    report: 'El informe guarda solo las columnas. Elija aquí qué ítems entran en la hoja de cálculo.',
    items: 'Qué ítems de la categoría entran en la hoja de cálculo: todos o solo los que cumplen los filtros.',
  },
  ordenar: 'El campo que define el orden de las filas.',
  linhas: {
    label: 'Filas de la hoja de cálculo', ajuda: 'Qué representa cada fila de la hoja de cálculo.',
    semLista: 'Ningún nodo anterior trae una lista.',
    opcoes: {
      single: { label: '1 fila por ejecución', ajuda: 'Cada ejecución del flujo genera 1 fila, con los datos de los nodos anteriores lado a lado. Sirve también para reunir ítems de categorías diferentes.' },
      list: { label: '1 fila por registro de una lista', ajuda: 'Cada registro de una lista del flujo se convierte en 1 fila. Ejemplo: los registros de un campo Repetidor de un formulario.' },
      items: { label: '1 fila por ítem de una categoría', ajuda: 'El nodo busca los ítems de la categoría durante la ejecución, y cada ítem se convierte en 1 fila.' },
    },
  },
  lista: { label: 'Lista', ajuda: 'La lista del flujo que genera las filas. Sus campos entran como columnas y se pueden quitar.' },
  campos: { label: 'Campos de la categoría', ajuda: 'Cada campo seleccionado entra como una columna.', placeholder: 'Seleccione los campos', buscar: 'Buscar campo' },
  colunas: {
    label: 'Columnas', ajuda: 'El nombre es el título de la columna en el archivo. El valor acepta texto, variables de cualquier nodo anterior o ambos.',
    instrucao: {
      single: 'Combine datos de nodos diferentes: cada columna puede venir de un formulario, de un ítem o de otro nodo.',
      list: 'Las variables de fuera de la lista se repiten en todas las filas.',
      items: 'Las variables del flujo se repiten en todas las filas.',
    },
    nome: 'Nombre de la columna', valor: 'Valor', acoes: 'Acciones de la columna', campoDe: categoria => `Campo de la categoría ${categoria}`,
    adicionar: 'Agregar columna', arraste: 'Arrastre una variable para crear una columna',
    subir: 'Mover hacia arriba', descer: 'Mover hacia abajo', remover: 'Quitar columna',
    recusa: lista => `La lista "${lista}" genera 1 fila por registro. Para usar sus campos, elija esta lista en Filas de la hoja de cálculo.`,
    usarLista: 'Usar esta lista',
    removidas: n => n === 1 ? '1 columna quitada' : `${n} columnas quitadas`,
    removidasMotivo: 'Sus datos no existen con la nueva elección de filas.',
    desfazer: 'Deshacer',
  },
  previa: {
    vazia: 'La vista previa aparece cuando la hoja de cálculo tiene columnas.',
    execucao: 'Cada ejecución genera 1 fila. Valores de ejemplo.',
    lista: n => `1 fila por registro de la lista. Ejemplo con ${n} registros.`,
    itens: (n, total) => total > n ? `${n} de ${total} filas, con los ítems actuales de la categoría.` : total === 1 ? '1 fila, con el ítem actual de la categoría.' : `${total} filas, con los ítems actuales de la categoría.`,
    variavel: 'Un filtro usa una variable: la cantidad de filas depende de la ejecución. Valores de ejemplo.',
  },
  erros: {
    origem: 'Seleccione el origen de la hoja de cálculo.', relatorio: 'Seleccione un informe.', lista: 'Informe la lista que genera las filas.',
    colunas: 'Agregue al menos 1 columna.', valores: 'Informe el nombre y el valor de todas las columnas.',
  },
}

export const textosDaRodada20 = { pt, en, es }
