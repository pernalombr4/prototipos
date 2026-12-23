/**
 * Os 6 nós da rodada 13 e o que cada um guarda. PROPOSTA inteira, salvo `Aprovacao`, que já existe no Spaceflow:
 * nela, só `files`, `allow_edit` e `on_final_due` são novos.
 *
 * - Gerar PDF e Gerar DOCX: um modelo de texto, da categoria ou montado no nó; a saída é só o arquivo;
 * - Gerar planilha: um relatório da categoria ou uma planilha montada no nó; a saída é só o arquivo;
 * - Carimbar documento: aplica uma imagem num PDF;
 * - Juntar documentos: vários arquivos num PDF só;
 * - Aprovação: ganha os arquivos que a pessoa confere.
 *
 * O mapa guarda o nome da variável do modelo e o que a preenche: a chave de uma variável do fluxo ou um texto fixo. O
 * nó entrega ao modelo os dados já com os nomes que ele usa, e o modelo da categoria não muda.
 */
import type { FiltroDeItem, Escopo, IdDeRelatorio, Posicao } from './mocks'
import { carimboPersonalizado } from './mocks'

export type TipoDeGerador = 'pdf' | 'docx'
export type FormatoDePlanilha = 'xlsx' | 'xls' | 'csv'
export type TipoConfiguravel = TipoDeGerador | 'planilha' | 'carimbar' | 'juntar' | 'aprovacao'
export type TipoDeNo = TipoConfiguravel | 'start' | 'formulario' | 'crud' | 'email' | 'end'

/** Chave da variável do modelo → variável do fluxo ou texto fixo. Vazio = sem ligação; ausente = ainda não conferida. */
export type Mapa = Record<string, string>

export interface TabelaDeItens { category: string, scope: Escopo, filters: FiltroDeItem[], columns: string[], sort: string }

export interface Gerador {
  tipo: TipoDeGerador
  label: string
  /** `category` = Template de Documentos da categoria; `node` = modelo montado no nó. */
  source: 'category' | 'node' | null
  template_category: string
  template_id: number | null
  map: Mapa
  /** Modelo de texto montado no nó (PDF e DOCX), em HTML. */
  body: string
  file_name: string
}

/** O que cada linha representa: a execução, um registro de uma lista do fluxo ou um item de uma categoria. */
export type LinhasDaPlanilha = 'single' | 'list' | 'items'
/** `value`: texto, variáveis do fluxo ou os dois; com `items`, também `{{item.campo}}`, um campo da categoria. */
export interface ColunaDaPlanilha { id: number, name: string, value: string }

export interface Planilha {
  tipo: 'planilha'
  label: string
  /** `report` = Relatório da categoria; `node` = colunas montadas no nó. */
  source: 'report' | 'node' | null
  report: IdDeRelatorio | null
  rows: LinhasDaPlanilha
  /** A variável de lista que gera as linhas. */
  list: string
  /** A categoria, os itens e a ordem: do relatório ou das linhas por item. */
  category: string
  scope: Escopo
  filters: FiltroDeItem[]
  sort: string
  columns: ColunaDaPlanilha[]
  sheet_format: FormatoDePlanilha
  file_name: string
}

/** `seal`: a chancela (carimbo personalizado do ENSPACE). `image`: uma imagem sem relação com a chancela. */
export type OrigemDaImagem = 'seal' | 'image'
/** Um arquivo enviado no próprio nó, com o tamanho em bytes. */
export interface ArquivoEnviado { nome: string, url: string, tamanho: number, imagem?: boolean }

export interface Carimbo {
  tipo: 'carimbar'
  label: string
  /** Os documentos carimbados, enviados no nó ou vindos de uma variável do fluxo. */
  documents: (ArquivoEnviado | string)[]
  image_source: OrigemDaImagem
  /** Uma chancela do cadastro, ou a variável com um membro ou o nome de uma chancela. */
  seal: number | string | null
  /** A imagem enviada no nó ou a variável com ela. */
  image: ArquivoEnviado | string | null
  pages: 'all' | 'last'
  position: Posicao
  size_type: 'automatic' | 'personalized'
  width: number
  height: number
  /** Vazio = o nome de cada documento recebido. */
  file_name: string
}

export interface Juncao {
  tipo: 'juntar'
  label: string
  /** Os arquivos enviados e as variáveis de arquivo, na ordem em que entram no PDF. */
  files: (ArquivoEnviado | string)[]
  file_name: string
}

export type Unidade = '' | 'minutes' | 'hours' | 'days' | 'weeks' | 'months' | 'years'
export interface Prazo { due_type: '' | 'static' | 'dynamic', origin: string, calculation: Unidade, value: number | string | null, business: boolean }

export interface Aprovacao {
  tipo: 'aprovacao'
  label: string
  task_name: string
  task_content: string
  /** NOVO: os arquivos que a pessoa confere na tarefa, enviados no nó ou vindos de uma variável do fluxo. */
  files: (ArquivoEnviado | string)[]
  /** NOVO: quem aprova pode editar o DOCX antes de decidir. */
  allow_edit: boolean
  due: Prazo
  final_due: Prazo
  /** NOVO: o que acontece quando o prazo final acaba sem decisão. */
  on_final_due: 'keep_open' | 'timeout_output' | 'reject'
  enable_notifications: boolean
  task_points: number | null
  task_priority: 'low' | 'normal' | 'high' | 'urgent'
  task_item: string | null
  /** Um membro ou a chave de uma variável. */
  creator: number | string | null
  collaborators: (number | string)[]
  assign_to: number | string | null
  alternative_responsible: number | null
  external_task: boolean
  base_layout: 'enspace' | 'empty'
  subject: string
  email_content: string
}

export type Configuracao = Gerador | Planilha | Carimbo | Juncao | Aprovacao

export const ehGerador = (c: Configuracao): c is Gerador => c.tipo === 'pdf' || c.tipo === 'docx'
export const extensaoDe = (c: Configuracao) => c.tipo === 'planilha' ? c.sheet_format : c.tipo === 'docx' ? 'docx' : 'pdf'

/** Os nós do grupo Arquivos da paleta: todos entregam um arquivo. O MVP leva só o que gera o PDF e o carimba; a Aprovação fica no grupo Ações. */
export const nosDeDocumento = ['pdf', 'docx', 'planilha', 'carimbar', 'juntar'] as const
export const nosDoMvp: readonly TipoConfiguravel[] = ['pdf', 'aprovacao', 'carimbar']

export const iconeDoNo: Record<TipoDeNo, string> = {
  start: 'i-lucide-arrow-right-to-line',
  formulario: 'i-lucide-clipboard-list',
  crud: 'i-lucide-database',
  pdf: 'i-lucide-file-text',
  docx: 'i-lucide-file-type',
  planilha: 'i-lucide-file-spreadsheet',
  carimbar: 'i-lucide-stamp',
  juntar: 'i-lucide-files',
  aprovacao: 'i-lucide-thumbs-up',
  email: 'i-lucide-mail',
  end: 'i-lucide-circle-dot',
}

/* ------------------------------------------------------------------ *
 * Nó recém-adicionado                                                 *
 * ------------------------------------------------------------------ */

const prazoVazio = (): Prazo => ({ due_type: '', origin: '', calculation: '', value: null, business: false })

export function geradorNovo(tipo: TipoDeGerador): Gerador {
  return {
    tipo,
    label: '',
    source: null,
    template_category: 'contratos',
    template_id: null,
    map: {},
    body: '',
    file_name: '',
  }
}

export function planilhaNova(): Planilha {
  return { tipo: 'planilha', label: '', source: null, report: null, rows: 'single', list: '', category: 'contratos', scope: 'all', filters: [], sort: 'numero_do_contrato', columns: [], sheet_format: 'xlsx', file_name: '' }
}

export function tabelaNova(): TabelaDeItens {
  return { category: 'contratos', scope: 'all', filters: [], columns: [], sort: 'numero_do_contrato' }
}

export function carimboNovo(): Carimbo {
  return { tipo: 'carimbar', label: '', documents: [], image_source: carimboPersonalizado.value ? 'seal' : 'image', seal: null, image: null, pages: 'all', position: 'bottom_right', size_type: 'automatic', width: 60, height: 60, file_name: '' }
}

export function juncaoNova(): Juncao {
  return { tipo: 'juntar', label: '', files: [], file_name: '' }
}

export function aprovacaoNova(): Aprovacao {
  return {
    tipo: 'aprovacao', label: '', task_name: '', task_content: '', files: [], allow_edit: false,
    due: prazoVazio(), final_due: prazoVazio(), on_final_due: 'keep_open',
    enable_notifications: false, task_points: null, task_priority: 'normal', task_item: '', creator: null,
    collaborators: [], assign_to: null, alternative_responsible: null, external_task: false,
    base_layout: 'enspace', subject: '', email_content: '',
  }
}

export function configuracaoNova(tipo: TipoConfiguravel): Configuracao {
  if (tipo === 'carimbar') return carimboNovo()
  if (tipo === 'planilha') return planilhaNova()
  if (tipo === 'juntar') return juncaoNova()
  if (tipo === 'aprovacao') return aprovacaoNova()
  return geradorNovo(tipo)
}

/* ------------------------------------------------------------------ *
 * Os fluxos de exemplo                                                *
 * ------------------------------------------------------------------ */

export interface NoDoFluxo {
  id: string
  tipo: TipoDeNo
  x: number
  y: number
  texto?: 'rejeicao' | 'prazo'
}
/** `saida`: na Aprovação, 0 = Aprovado, 1 = Rejeitado, 2 = Prazo esgotado. */
export interface Aresta { de: string, para: string, saida?: 0 | 1 | 2 }
export interface Fluxo { nos: NoDoFluxo[], arestas: Aresta[], configs: Record<string, Configuracao> }

const chave = (no: string, campo: string) => `{{nodes.${no}.${campo}}}`
const etiqueta = (c: string, nome: string) => `<span data-variavel="${c}" data-nome="${nome}"></span>`

function geradorDoContrato(): Gerador {
  return {
    ...geradorNovo('pdf'),
    source: 'category',
    template_id: 31,
    file_name: `Contrato ${chave('trig', 'numero_do_contrato')} ${chave('trig', 'cliente')}`,
  }
}

function aprovacaoDoContrato(): Aprovacao {
  return {
    ...aprovacaoNova(),
    task_name: `Aprovar o contrato ${chave('trig', 'numero_do_contrato')}`,
    task_content: '<p>Confira valor, vigência e CNPJ antes de aprovar.</p>',
    files: [chave('pdf', 'file')],
    due: { due_type: 'static', origin: '', calculation: 'days', value: 2, business: true },
    final_due: { due_type: 'static', origin: '', calculation: 'days', value: 5, business: true },
    on_final_due: 'timeout_output',
    task_item: chave('trig', 'item'),
    assign_to: 7,
  }
}

/** A altura das 2 linhas da proposta completa e a do MVP, que cabe em 1. */
const LINHAS = { gerar: 190, aprovar: 760, mvp: 370 }

/**
 * O único fluxo do protótipo, com todos os nós propostos. O MVP leva Gerar PDF, Aprovação e Carimbar documento. A
 * proposta completa leva os 6, com o Formulário e o Operações CRUD que dão dados à planilha.
 */
export function fluxoComTodosOsNos(mvp = false): Fluxo {
  const antes: TipoDeNo[] = mvp ? [] : ['formulario', 'crud']
  const gera = mvp ? ['pdf'] : ['pdf', 'docx', 'planilha']
  const aprovado = mvp ? ['carimbar'] : ['carimbar', 'juntar']
  const primeiros = ['trig', ...antes, ...gera]
  const y = mvp ? LINHAS.mvp : LINHAS.aprovar
  const xDaAprovacao = 40 + (mvp ? primeiros.length * 340 : 340)
  const xDepois = xDaAprovacao + 420
  const f: Fluxo = {
    nos: [
      ...primeiros.map((id, i) => ({ id, tipo: (id === 'trig' ? 'start' : id) as TipoDeNo, x: 40 + i * 340, y: mvp ? y : LINHAS.gerar })),
      { id: 'aprovacao', tipo: 'aprovacao', x: xDaAprovacao, y },
      ...aprovado.map((id, i) => ({ id, tipo: id as TipoDeNo, x: xDepois + i * 340, y: y - 170 })),
      { id: 'email', tipo: 'email', x: xDepois, y: y + 30, texto: 'rejeicao' },
      { id: 'emailPrazo', tipo: 'email', x: xDepois, y: y + 200, texto: 'prazo' },
      { id: 'end', tipo: 'end', x: xDepois + aprovado.length * 340, y },
    ],
    arestas: [],
    configs: {
      pdf: geradorDoContrato(),
      aprovacao: aprovacaoDoContrato(),
      carimbar: { ...carimboNovo(), documents: [mvp ? chave('aprovacao', 'files') : chave('pdf', 'file')], image_source: 'seal', seal: chave('aprovacao', 'completed_by') },
    },
  }
  const emSequencia = (ids: string[]): Aresta[] => ids.slice(1).map((para, i) => ({ de: ids[i]!, para }))
  f.arestas = [
    ...emSequencia([...primeiros, 'aprovacao']),
    { de: 'aprovacao', para: 'carimbar', saida: 0 }, { de: 'aprovacao', para: 'email', saida: 1 }, { de: 'aprovacao', para: 'emailPrazo', saida: 2 },
    ...emSequencia([...aprovado, 'end']),
    { de: 'email', para: 'end' }, { de: 'emailPrazo', para: 'end' },
  ]
  if (mvp) return f

  f.configs.docx = { ...geradorNovo('docx'), source: 'node', body: corpoDaProposta(), file_name: `Proposta ${chave('trig', 'cliente')}` }
  /** Dados de 2 categorias (Contratos, do Start, e Clientes, do Operações CRUD) e do Formulário. */
  f.configs.planilha = {
    ...planilhaNova(),
    source: 'node',
    rows: 'list',
    list: chave('formulario', 'form_result.servicos'),
    columns: colunas(['Contrato', 'trig', 'numero_do_contrato'], ['Cliente', 'crud', 'item.razao_social'], ['Mês de referência', 'formulario', 'form_result.competencia'], ['Serviço', 'formulario', 'form_result.servicos.servico'], ['Quantidade', 'formulario', 'form_result.servicos.quantidade'], ['Valor unitário', 'formulario', 'form_result.servicos.valor_unitario']),
    file_name: `Serviços do contrato ${chave('trig', 'numero_do_contrato')}`,
  }
  f.configs.aprovacao = { ...aprovacaoDoContrato(), files: gera.map(id => chave(id, 'file')) }
  f.configs.juntar = {
    ...juncaoNova(),
    files: [chave('carimbar', 'file'), chave('docx', 'file'), chave('trig', 'documentos_anexos')],
    file_name: `Contrato ${chave('trig', 'numero_do_contrato')} completo`,
  }
  return f
}

const variavel = (no: string, campo: string, nome: string) => etiqueta(chave(no, campo), nome)

/** Texto com 1 condição, que tem os 2 casos, e 1 repetição sobre o campo Repetidor do contrato. */
function corpoDaProposta(): string {
  const regras = JSON.stringify([{ campo: chave('trig', 'vigencia_meses'), op: 'gt', valor: '12' }])
  return [
    '<h1 style="text-align: center">Proposta comercial</h1>',
    `<p>Para: ${variavel('trig', 'cliente', 'Cliente')}, CNPJ ${variavel('trig', 'cnpj', 'CNPJ')}.</p>`,
    `<p>A mensalidade é de <strong>${variavel('trig', 'valor_mensal', 'Valor mensal')}</strong>, com início em ${variavel('trig', 'data_de_inicio', 'Data de início')} e vigência de ${variavel('trig', 'vigencia_meses', 'Vigência em meses')} meses.</p>`,
    `<div data-bloco="condicao" data-juncao="e" data-regras='${regras}'><div data-bloco="trecho"><p>O valor é reajustado a cada 12 meses pelo IPCA.</p></div><div data-bloco="senao"><p>O valor é fixo durante toda a vigência.</p></div></div>`,
    '<h2>Itens contratados</h2>',
    `<div data-bloco="repeticao" data-lista="${chave('trig', 'itens_contratados')}"><p>${variavel('trig', 'itens_contratados.descricao', 'Descrição')}, quantidade ${variavel('trig', 'itens_contratados.quantidade', 'Quantidade')}: ${variavel('trig', 'itens_contratados.valor', 'Valor')}.</p></div>`,
    '<p>Proposta válida por 15 dias.</p>',
  ].join('')
}

const colunas = (...c: [nome: string, no: string, campo: string][]): ColunaDaPlanilha[] => c.map(([name, no, campo], id) => ({ id, name, value: chave(no, campo) }))
