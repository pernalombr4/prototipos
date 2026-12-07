/**
 * O dado do protótipo "Gerar documento". Fictício, tipado pelo SDK quando o SDK tem o tipo, sem API.
 *
 * O que vem do produto (develop, 2026-12-03):
 * - o membro guarda a chancela dele em `Member.custom_seal` (id do upload);
 * - a tarefa do fluxo antigo guarda a chancela em `FlowTask.actions.pdf`
 *   (`hasSeal`, `sealType`, `configSeal`, `sealPosition`);
 * - o arquivo que passa de um nó para outro é um upload (`id`, `name`, `url`, `mime`);
 * - os Templates de Documentos da categoria são DOCX com `{{data.<campo>}}`, IF e FOR.
 *
 * O nó `document` não existe no schema de nós (`WorkflowNode`): tudo em
 * `ConfiguracaoDoDocumento` é PROPOSTA. Empresas, pessoas e números são inventados.
 *
 * Rodada 9 (2026-12-07): o cadastro de chancelas do workspace (`chancelasDoWorkspace`) também é PROPOSTA. No código de
 * hoje (develop, lido em 2026-12-07) o workspace não guarda chancela nenhuma: a "chancela única" é um upload dentro de
 * cada tarefa ou nó, e o membro tem 1 só (`custom_seal`).
 */
import { computed, reactive, ref } from 'vue'
import type { Member, UploadFile } from '@be-enlighten/enspace-sdk-schemas'

export const workspace = { nome: 'Jurídico Aurora', slug: 'juridico-aurora' }
export const fluxo = { id: 612, nome: 'Contratos: geração e chancela' }
/** O "agora" do protótipo, fixo para a prévia dar sempre o mesmo resultado. */
export const AGORA = new Date(2026, 11, 3, 14, 32)

/* ------------------------------------------------------------------ *
 * Categoria Contratos: campos e modelos                               *
 * ------------------------------------------------------------------ */

export type TipoDeCampo = 'text' | 'number' | 'money' | 'date' | 'member' | 'attachment' | 'list'

export interface CampoDaCategoria {
  slug: string
  nome: string
  tipo: TipoDeCampo
  icone: string
}

export const camposDeContratos: CampoDaCategoria[] = [
  { slug: 'numero_do_contrato', nome: 'Número do contrato', tipo: 'text', icone: 'i-lucide-hash' },
  { slug: 'cliente', nome: 'Cliente', tipo: 'text', icone: 'i-lucide-building-2' },
  { slug: 'cnpj', nome: 'CNPJ', tipo: 'text', icone: 'i-lucide-id-card' },
  { slug: 'valor_mensal', nome: 'Valor mensal', tipo: 'money', icone: 'i-lucide-circle-dollar-sign' },
  { slug: 'data_de_inicio', nome: 'Data de início', tipo: 'date', icone: 'i-lucide-calendar' },
  { slug: 'vigencia_meses', nome: 'Vigência em meses', tipo: 'number', icone: 'i-lucide-calendar-range' },
  { slug: 'status', nome: 'Status', tipo: 'list', icone: 'i-lucide-list' },
  { slug: 'responsavel_juridico', nome: 'Responsável jurídico', tipo: 'member', icone: 'i-lucide-user' },
  // Rodada 9: 2 campos de lista do exemplo de escolha por variável. Qualquer campo serve; estes só mostram o uso.
  { slug: 'modelo_do_contrato', nome: 'Modelo do contrato', tipo: 'list', icone: 'i-lucide-file-text' },
  { slug: 'chancela_do_contrato', nome: 'Chancela do contrato', tipo: 'list', icone: 'i-lucide-stamp' },
  { slug: 'documentos_anexos', nome: 'Documentos anexos', tipo: 'attachment', icone: 'i-lucide-paperclip' },
  { slug: 'contrato_gerado', nome: 'Contrato gerado', tipo: 'attachment', icone: 'i-lucide-paperclip' },
  { slug: 'contrato_chancelado', nome: 'Contrato chancelado', tipo: 'attachment', icone: 'i-lucide-paperclip' },
]

export const camposDeAnexo = camposDeContratos.filter(c => c.tipo === 'attachment')

export interface ModeloDeDocumento {
  id: number
  nome: string
  /** Nome do arquivo no Template de Documentos, com variáveis. */
  arquivo: string
  /** As variáveis que o modelo usa. `resolve: false` = o campo não existe na categoria. */
  variaveis: { chave: string, resolve: boolean }[]
  /** Idioma do texto do modelo (rodada 9: o modelo em espanhol gera o contrato em espanhol). Sem valor = português. */
  idioma?: 'es'
}

export const modelosDeContratos: ModeloDeDocumento[] = [
  {
    id: 31,
    nome: 'Contrato de prestação de serviços',
    arquivo: 'contrato-prestacao-servicos.docx',
    variaveis: [
      { chave: 'data.numero_do_contrato', resolve: true },
      { chave: 'data.cliente', resolve: true },
      { chave: 'data.cnpj', resolve: true },
      { chave: 'data.valor_mensal', resolve: true },
      { chave: 'data.data_de_inicio', resolve: true },
      { chave: 'data.vigencia_meses', resolve: true },
      { chave: 'data.clausula_de_reajuste', resolve: false },
    ],
  },
  {
    id: 33,
    nome: 'Contrato de prestação de serviços em espanhol',
    arquivo: 'contrato-prestacao-servicos-es.docx',
    idioma: 'es',
    variaveis: [
      { chave: 'data.numero_do_contrato', resolve: true },
      { chave: 'data.cliente', resolve: true },
      { chave: 'data.cnpj', resolve: true },
      { chave: 'data.valor_mensal', resolve: true },
      { chave: 'data.data_de_inicio', resolve: true },
      { chave: 'data.vigencia_meses', resolve: true },
    ],
  },
  {
    id: 32,
    nome: 'Aditivo contratual',
    arquivo: 'aditivo-contratual.docx',
    variaveis: [
      { chave: 'data.numero_do_contrato', resolve: true },
      { chave: 'data.cliente', resolve: true },
      { chave: 'data.valor_mensal', resolve: true },
    ],
  },
]

/* ------------------------------------------------------------------ *
 * PROPOSTA (rodada 9): as chancelas do workspace                      *
 * ------------------------------------------------------------------ */

/**
 * Uma chancela do cadastro do workspace (Configurações › Chancelas). Os nós e as tarefas guardam o `id`; trocar a
 * imagem aqui muda todos os fluxos que usam a chancela.
 */
export interface ChancelaDoWorkspace {
  id: number
  nome: string
  descricao: string
  /** Nome do arquivo enviado (PNG ou JPEG, até 5 MB). */
  arquivo: string
  /** Imagem enviada no protótipo (URL local); nulo = o carimbo desenhado. */
  url: string | null
  /** Quantos fluxos usam a chancela. */
  fluxos: number
  atualizadaEm: string
  /**
   * Rodada 10: a quem a chancela pertence. `null` = do workspace (os nós escolhem); o id do membro = a chancela daquele
   * membro, a que entra quando o nó usa a Chancela do usuário. Segue a nota do back (`members.ts:27`): a chancela sai do
   * membro para uma tabela própria, e o membro aponta para 1 linha dela.
   */
  membro: number | null
}

/**
 * Em memória: todas as chancelas do workspace, as do workspace e as dos membros (rodada 10). O cadastro edita esta
 * lista; o nó lê só as do workspace. Recarregar volta ao começo.
 */
export const chancelas = ref<ChancelaDoWorkspace[]>([
  { id: 1, nome: 'Jurídico Aurora', descricao: 'Chancela da matriz.', arquivo: 'chancela-juridico-aurora.png', url: null, fluxos: 3, atualizadaEm: '2026-11-18', membro: null },
  { id: 2, nome: 'Filial Buenos Aires', descricao: 'Advogada responsável: Lucía Ferreyra.', arquivo: 'chancela-filial-buenos-aires.png', url: null, fluxos: 1, atualizadaEm: '2026-11-25', membro: null },
  { id: 3, nome: 'Filial Bogotá', descricao: 'Advogado responsável: Andrés Galeano.', arquivo: 'chancela-filial-bogota.png', url: null, fluxos: 1, atualizadaEm: '2026-11-25', membro: null },
  { id: 4, nome: 'Diretoria financeira', descricao: 'Para relatórios e demonstrativos.', arquivo: 'chancela-diretoria-financeira.png', url: null, fluxos: 0, atualizadaEm: '2026-10-02', membro: null },
  { id: 901, nome: 'Rafaela Montes', descricao: 'Gerente jurídica.', arquivo: 'chancela-rafaela-montes.png', url: null, fluxos: 0, atualizadaEm: '2026-08-12', membro: 7 },
  { id: 905, nome: 'Camila Duarte', descricao: '', arquivo: 'chancela-camila-duarte.png', url: null, fluxos: 0, atualizadaEm: '2026-09-30', membro: 12 },
])

/** As chancelas do workspace: as que o nó oferece em Chancela do workspace, por variável e escolhida por quem revisa. */
export const chancelasDoWorkspace = computed(() => chancelas.value.filter(c => c.membro === null))

/**
 * Rodada 10: espelha `enable_stamp_custom` das configurações do workspace (Configurações gerais), que hoje mostra o
 * botão Chancela no modal do membro. Ligada, o cadastro mostra também as chancelas dos membros. O item Chancelas do
 * menu aparece sempre, porque a chancela do workspace não depende dela.
 */
export const chancelaPorMembro = ref(true)

export function chancelaPorId(id: number | null | undefined) {
  return chancelasDoWorkspace.value.find(c => c.id === id) ?? null
}

export function chancelaPorNome(nome: string | null | undefined) {
  const n = String(nome ?? '').trim().toLowerCase()
  return chancelasDoWorkspace.value.find(c => c.nome.toLowerCase() === n) ?? null
}

export function modeloPorNome(nome: string | null | undefined) {
  const n = String(nome ?? '').trim().toLowerCase()
  return modelosDeContratos.find(m => m.nome.toLowerCase() === n) ?? null
}

/* ------------------------------------------------------------------ *
 * Itens e membros                                                     *
 * ------------------------------------------------------------------ */

export interface ItemDeContrato {
  reference: string
  numero_do_contrato: string
  cliente: string
  cnpj: string
  valor_mensal: number
  data_de_inicio: string
  vigencia_meses: number
  status: string
  responsavel_juridico: string
  modelo_do_contrato: string
  chancela_do_contrato: string
}

/** As opções do campo Status (lista) da categoria. */
export const opcoesDeStatus = ['Em elaboração', 'Ativo', 'Suspenso', 'Encerrado']

/** As opções de cada campo de lista. Os 2 da rodada 9 trazem os nomes dos modelos e das chancelas. */
export function opcoesDaLista(field: string): string[] {
  if (field === 'modelo_do_contrato') return modelosDeContratos.map(m => m.nome)
  if (field === 'chancela_do_contrato') return chancelasDoWorkspace.value.map(c => c.nome)
  return opcoesDeStatus
}

export const itens: ItemDeContrato[] = [
  { reference: 'CT-0142', numero_do_contrato: 'CT-0142', cliente: 'Aurora Logística', cnpj: '12.345.678/0001-90', valor_mensal: 18500, data_de_inicio: '2027-01-02', vigencia_meses: 24, status: 'Em elaboração', responsavel_juridico: 'Rafaela Montes', modelo_do_contrato: 'Contrato de prestação de serviços', chancela_do_contrato: 'Jurídico Aurora' },
  { reference: 'CT-0143', numero_do_contrato: 'CT-0143', cliente: 'Vale Verde Alimentos', cnpj: '98.765.432/0001-10', valor_mensal: 7200, data_de_inicio: '2027-01-15', vigencia_meses: 12, status: 'Ativo', responsavel_juridico: 'Otávio Prado', modelo_do_contrato: 'Contrato de prestação de serviços em espanhol', chancela_do_contrato: 'Filial Buenos Aires' },
  { reference: 'CT-0144', numero_do_contrato: 'CT-0144', cliente: 'Ponte Alta Engenharia', cnpj: '45.678.901/0001-23', valor_mensal: 31000, data_de_inicio: '2027-02-01', vigencia_meses: 36, status: 'Ativo', responsavel_juridico: 'Rafaela Montes', modelo_do_contrato: 'Contrato de prestação de serviços em espanhol', chancela_do_contrato: 'Filial Bogotá' },
  { reference: 'CT-0138', numero_do_contrato: 'CT-0138', cliente: 'Serra Azul Transportes', cnpj: '23.456.789/0001-01', valor_mensal: 12400, data_de_inicio: '2026-09-01', vigencia_meses: 24, status: 'Ativo', responsavel_juridico: 'Camila Duarte', modelo_do_contrato: 'Contrato de prestação de serviços', chancela_do_contrato: 'Jurídico Aurora' },
  { reference: 'CT-0139', numero_do_contrato: 'CT-0139', cliente: 'Lumen Clínicas', cnpj: '34.567.890/0001-12', valor_mensal: 9800, data_de_inicio: '2026-10-01', vigencia_meses: 12, status: 'Ativo', responsavel_juridico: 'Otávio Prado', modelo_do_contrato: 'Aditivo contratual', chancela_do_contrato: 'Jurídico Aurora' },
  { reference: 'CT-0140', numero_do_contrato: 'CT-0140', cliente: 'Cais Norte Portos', cnpj: '56.789.012/0001-34', valor_mensal: 44500, data_de_inicio: '2026-11-03', vigencia_meses: 48, status: 'Ativo', responsavel_juridico: 'Rafaela Montes', modelo_do_contrato: 'Contrato de prestação de serviços em espanhol', chancela_do_contrato: 'Filial Buenos Aires' },
]

/** O membro, com a chancela da Gestão de Membros. `custom_seal` nulo = sem chancela cadastrada. */
export type Pessoa = Pick<Member, 'id' | 'custom_seal'> & { nome: string, iniciais: string }

/** Reativo desde a rodada 10: cadastrar ou excluir a chancela de um membro no cadastro muda o `custom_seal` dele. */
export const pessoas = reactive<Pessoa[]>([
  { id: 7, nome: 'Rafaela Montes', iniciais: 'RM', custom_seal: 901 },
  { id: 9, nome: 'Otávio Prado', iniciais: 'OP', custom_seal: null },
  { id: 12, nome: 'Camila Duarte', iniciais: 'CD', custom_seal: 905 },
])

/** O arquivo que o nó entrega ao próximo: um upload, como no nó de Assinatura. */
export type ArquivoGerado = Pick<UploadFile, 'id' | 'name' | 'url' | 'mime' | 'size'>

/* ------------------------------------------------------------------ *
 * PROPOSTA: o que o nó `document` guarda                              *
 * ------------------------------------------------------------------ */

/** `execution_mode`, com os mesmos valores do nó Assinatura (automático por padrão). */
export type Modo = 'automatic' | 'manual'
export type Origem = 'template' | 'item_list' | 'file'
export type Escopo = 'all' | 'some'
/** Os operadores da tela de itens, pelo tipo do campo. */
export type Operador = '_eq' | '_ne' | '_contains' | '_ncontains' | '_gt' | '_gte' | '_lt' | '_lte' | '_in' | '_nin'
export interface FiltroDeItem { field: string, op: Operador | null, value: string | string[] }
export type Formato = 'pdf' | 'docx' | 'xlsx'
/**
 * Rodada 9: de onde vem a chancela. `workspace` (uma do cadastro, fixa no nó), `variable` (o valor de uma variável é o
 * nome de uma chancela do cadastro), `user` (a de quem disparou ou de quem revisa, como antes) e `reviewer_choice`
 * (quem revisa escolhe entre as liberadas no nó; só no modo Manual). Substitui a `single`, que era um upload no nó.
 */
export type TipoDeChancela = 'workspace' | 'variable' | 'user' | 'reviewer_choice'
/** Rodada 9: como o modelo é escolhido, com a mesma regra da chancela. */
export type EscolhaDoModelo = 'fixed' | 'variable' | 'reviewer_choice'
/** Rodada 9: em que páginas a chancela entra. */
export type PaginasDaChancela = 'all' | 'last'
export type Posicao = 'bottom_left' | 'bottom_right' | 'top_left' | 'top_right'
/** As páginas que a prévia desenha. */
export type TipoDePagina = 'contrato-1' | 'contrato-2' | 'anexo' | 'tabela'
export type QuandoVencer = 'keep_open' | 'timeout_output' | 'reject'

export interface Chancela {
  enabled: boolean
  type: TipoDeChancela
  position: Posicao
  size_type: 'automatic' | 'personalized'
  width: number
  height: number
  /** Rodada 9: todas as páginas ou só a última página do documento gerado. */
  pages: PaginasDaChancela
  /** `workspace`: a chancela do cadastro. */
  seal_id: number | null
  /** `variable`: a variável com o nome de uma chancela do cadastro. */
  variable: string
  /** `reviewer_choice`: as chancelas do cadastro que quem revisa pode escolher. */
  options: number[]
}

export interface ConfiguracaoDoDocumento {
  label: string
  mode: Modo
  /** Nulo no nó recém-adicionado. */
  source: Origem | null
  /** Origem "modelo": o Template de Documentos e o item que dá os dados. */
  template_id: number | null
  /** Rodada 9: modelo fixo, por variável (o valor é o nome do modelo) ou escolhido por quem revisa. */
  template_mode: EscolhaDoModelo
  template_variable: string
  template_options: number[]
  item_source: string
  /**
   * Origem "tabela de itens": a categoria, quais itens e as colunas. 1 linha por item.
   * Rodada 6: "Todos os itens" ou "Alguns itens"; em "Alguns", os filtros da tela de itens da categoria, todos
   * obrigatórios (E), no formato que o back-end já lê: `{ field, op, value }`, como o `field_filters` da
   * visualização e os parâmetros do nó CRUD. O valor aceita variável.
   */
  item_list: { category: string, scope: Escopo, filters: FiltroDeItem[], columns: string[], sort: string }
  /** Origem "arquivo": a variável ou o campo com o arquivo que já existe. */
  file_source: string
  /** Nulo até escolher a origem; depois, o 1º formato que a origem permite. */
  format: Formato | null
  /** Nome sem extensão; a extensão entra sozinha pelo formato. */
  file_name: string
  /** Campo de anexo do item; nulo = só a variável de saída. */
  save_to_field: string | null
  merge: { enabled: boolean, sources: string }
  seal: Chancela
  review: {
    assignee: number | null
    /**
     * Rodada 6: quem revisa também pode vir de uma variável (o e-mail de um membro), como o "Atribuir a" das tarefas
     * do Spaceflow. Preenchida, vale no lugar do `assignee`.
     */
    assignee_variable: string
    instructions: string
    deadline_amount: number
    deadline_unit: 'hour' | 'day'
    on_deadline: QuandoVencer
    allow_edit: boolean
  }
}

export const VARIAVEL_DO_ITEM = '{{nodes.trig.item}}'
export const VARIAVEL_DOS_ANEXOS = '{{nodes.trig.documentos_anexos}}'

export function chancelaNova(): Chancela {
  return { enabled: false, type: 'workspace', position: 'bottom_right', size_type: 'automatic', width: 60, height: 60, pages: 'all', seal_id: null, variable: '', options: [] }
}

/** O nó recém-adicionado pela paleta: nada preenchido, só os padrões do produto (modo Automático, chancela desligada). */
export function configuracaoNova(): ConfiguracaoDoDocumento {
  return {
    label: '',
    mode: 'automatic',
    source: null,
    template_id: null,
    template_mode: 'fixed',
    template_variable: '',
    template_options: [],
    item_source: VARIAVEL_DO_ITEM,
    item_list: { category: 'contratos', scope: 'all', filters: [], columns: [], sort: 'numero_do_contrato' },
    file_source: '',
    format: null,
    file_name: '',
    save_to_field: null,
    merge: { enabled: false, sources: '' },
    seal: chancelaNova(),
    review: { assignee: null, assignee_variable: '', instructions: '', deadline_amount: 2, deadline_unit: 'day', on_deadline: 'keep_open', allow_edit: false },
  }
}

/** O caso da demanda: o contrato nasce do modelo, o jurídico revisa e chancela. */
export function configuracaoDoContrato(): ConfiguracaoDoDocumento {
  return {
    ...configuracaoNova(),
    label: 'Gerar e chancelar o contrato',
    mode: 'manual',
    source: 'template',
    format: 'pdf',
    template_id: 31,
    file_name: 'Contrato {{nodes.trig.numero_do_contrato}} {{nodes.trig.cliente}}',
    save_to_field: 'contrato_chancelado',
    merge: { enabled: true, sources: VARIAVEL_DOS_ANEXOS },
    seal: { ...chancelaNova(), enabled: true, type: 'user' },
    review: {
      assignee: 7,
      assignee_variable: '',
      instructions: 'Confira valor, vigência e CNPJ antes de chancelar.',
      deadline_amount: 2,
      deadline_unit: 'day',
      on_deadline: 'timeout_output',
      allow_edit: true,
    },
  }
}

/** Automático com Chancela única: sai do modelo já carimbado, sem pessoa no meio. */
export function configuracaoAutomatica(): ConfiguracaoDoDocumento {
  return {
    ...configuracaoNova(),
    label: 'Gerar o contrato',
    source: 'template',
    format: 'pdf',
    template_id: 31,
    file_name: 'Contrato {{nodes.trig.numero_do_contrato}}',
    save_to_field: 'contrato_gerado',
    seal: { ...chancelaNova(), enabled: true, type: 'workspace', position: 'bottom_left', seal_id: 1 },
  }
}

/** Manual sem chancela: quem revisa aprova ou rejeita, e o PDF sai como foi gerado. Otávio não tem chancela e aprova. */
export function configuracaoSemChancela(): ConfiguracaoDoDocumento {
  const c = configuracaoDoContrato()
  return {
    ...c,
    label: 'Gerar e revisar o contrato',
    merge: { enabled: false, sources: '' },
    seal: chancelaNova(),
    review: { ...c.review, assignee: 9, instructions: 'Confira valor, vigência e CNPJ antes de aprovar.', on_deadline: 'keep_open' },
  }
}

/** Origem já escolhida (modelo da categoria), o resto em branco: base dos cenários de erro e de categoria sem modelo. */
export function configuracaoComModelo(): ConfiguracaoDoDocumento {
  return { ...configuracaoNova(), label: 'Gerar documento', source: 'template', format: 'pdf' }
}

/** Planilha sem modelo: 1 linha por contrato ativo. */
export function configuracaoDaPlanilha(): ConfiguracaoDoDocumento {
  return {
    ...configuracaoNova(),
    label: 'Planilha de contratos',
    source: 'item_list',
    format: 'xlsx',
    file_name: 'Contratos ativos {{nodes.trig.data_de_execucao}}',
    item_list: { category: 'contratos', scope: 'some', filters: [{ field: 'status', op: '_in', value: ['Ativo'] }], columns: ['numero_do_contrato', 'cliente', 'valor_mensal', 'data_de_inicio'], sort: 'numero_do_contrato' },
    save_to_field: null,
  }
}

/** A mesma tabela de itens em PDF, com a chancela única: a tabela sai em qualquer formato (rodada 4). */
export function configuracaoDoRelatorio(): ConfiguracaoDoDocumento {
  return {
    ...configuracaoDaPlanilha(),
    label: 'Relatório de contratos',
    format: 'pdf',
    file_name: 'Relatório de contratos ativos {{nodes.trig.data_de_execucao}}',
    seal: { ...chancelaNova(), enabled: true, type: 'workspace', seal_id: 4 },
  }
}

/**
 * Rodada 9: modelo e chancela escolhidos por variável. O valor do campo do item é o nome do modelo e o nome da chancela
 * do cadastro: o mesmo fluxo atende cada filial (ou idioma, produto, tipo de resposta) sem 1 ramo por valor. A chancela
 * entra só na última página, como assinatura.
 */
export function configuracaoPorVariavel(): ConfiguracaoDoDocumento {
  return {
    ...configuracaoNova(),
    label: 'Gerar o contrato da filial',
    source: 'template',
    format: 'pdf',
    template_mode: 'variable',
    template_variable: '{{nodes.trig.modelo_do_contrato}}',
    file_name: 'Contrato {{nodes.trig.numero_do_contrato}}',
    save_to_field: 'contrato_chancelado',
    seal: { ...chancelaNova(), enabled: true, type: 'variable', variable: '{{nodes.trig.chancela_do_contrato}}', pages: 'last' },
  }
}

/** Rodada 9: quem revisa escolhe o modelo e a chancela entre os que o nó liberou. */
export function configuracaoEscolhaNaRevisao(): ConfiguracaoDoDocumento {
  const c = configuracaoDoContrato()
  return {
    ...c,
    label: 'Gerar, revisar e chancelar o contrato',
    template_mode: 'reviewer_choice',
    template_id: null,
    template_options: [31, 33],
    merge: { enabled: false, sources: '' },
    seal: { ...chancelaNova(), enabled: true, type: 'reviewer_choice', options: [1, 2, 3], pages: 'last' },
    review: { ...c.review, instructions: 'Escolha o modelo e a chancela da filial do cliente antes de aprovar.' },
  }
}

/* ------------------------------------------------------------------ *
 * O painel Variáveis de Entrada: o gatilho "item criado em Contratos" *
 * ------------------------------------------------------------------ */

export interface Variavel { chave: string, nome: string, icone: string, tipo: string }

export const variaveisDoGatilho: Variavel[] = [
  { chave: VARIAVEL_DO_ITEM, nome: 'Item', icone: 'i-lucide-box', tipo: 'Item' },
  ...camposDeContratos.map(c => ({
    chave: `{{nodes.trig.${c.slug}}}`,
    nome: c.nome,
    icone: c.icone,
    tipo: c.tipo === 'attachment' ? 'File' : c.tipo === 'date' ? 'Date' : c.tipo === 'member' ? 'Member' : 'String',
  })),
  { chave: '{{nodes.trig.data_de_execucao}}', nome: 'Data da execução', icone: 'i-lucide-clock', tipo: 'Date' },
]

/** Uma variável do painel ou de um campo, para mostrar como etiqueta. */
export function nomeDaVariavel(chave: string): string | null {
  return variaveisDoGatilho.find(v => v.chave === chave.trim())?.nome ?? null
}

export function preencherNome(modelo: string, item: ItemDeContrato): string {
  return modelo.replace(/\{\{\s*nodes\.trig\.([a-z_]+)\s*\}\}/g, (_, slug: string) => {
    if (slug === 'data_de_execucao') return '2026-12-03'
    return String((item as unknown as Record<string, unknown>)[slug] ?? '')
  }).replace(/\s+/g, ' ').trim()
}

export function moeda(v: number, locale: string) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'BRL' }).format(v)
}

export function data(iso: string, locale: string) {
  const [a, m, d] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat(locale, { dateStyle: 'short' }).format(new Date(a!, m! - 1, d!))
}
