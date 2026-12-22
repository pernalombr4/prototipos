/**
 * O dado do protótipo dos nós de documento. Fictício, tipado pelo SDK quando o SDK tem o tipo, sem API.
 *
 * O que vem do produto (develop, 2026-12-03):
 * - o membro guarda a chancela dele em `Member.custom_seal` (id do upload);
 * - a tarefa do fluxo antigo guarda a chancela em `FlowTask.actions.pdf`
 *   (`hasSeal`, `sealType`, `configSeal`, `sealPosition`);
 * - o arquivo que passa de um nó para outro é um upload (`id`, `name`, `url`, `mime`);
 * - os Templates de Documentos da categoria são DOCX com `{{data.<campo>}}`, IF e FOR.
 *
 * Os 5 nós de documento não existem no schema de nós (`WorkflowNode`): a configuração deles (`nos.ts`) é PROPOSTA.
 * Empresas, pessoas e números são inventados.
 *
 * Rodada 9 (2026-12-07): o cadastro de chancelas do workspace (`chancelasDoWorkspace`) também é PROPOSTA. No código de
 * hoje (develop, lido em 2026-12-07) o workspace não guarda chancela nenhuma: a "chancela única" é um upload dentro de
 * cada tarefa ou nó, e o membro tem 1 só (`custom_seal`).
 */
import { computed, reactive, ref } from 'vue'
import type { Member } from '@be-enlighten/enspace-sdk-schemas'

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


/** Uma variável que o modelo usa. `lista` = repetição (FOR no DOCX, linha repetida na planilha), com os campos dela. */
export interface VariavelDoModelo {
  chave: string
  nome: string
  lista?: VariavelDoModelo[]
}

export interface ModeloDeDocumento {
  id: number
  categoria: string
  /** PROPOSTA (rodada 13): o Template de Documentos hoje é só de texto; o de planilha é novo. */
  tipo: 'texto' | 'planilha'
  nome: string
  variaveis: VariavelDoModelo[]
  /** Idioma do texto do modelo. Sem valor = português. */
  idioma?: 'es'
}

const v = (slug: string, nome: string): VariavelDoModelo => ({ chave: `data.${slug}`, nome })
const doContrato = [
  v('numero_do_contrato', 'Número do contrato'),
  v('cliente', 'Cliente'),
  v('cnpj', 'CNPJ'),
  v('valor_mensal', 'Valor mensal'),
  v('data_de_inicio', 'Data de início'),
  v('vigencia_meses', 'Vigência em meses'),
]

/** As categorias com Templates de Documentos. Propostas não tem nenhum (estado vazio). */
export const categoriasDosModelos = [
  { slug: 'contratos', nome: 'Contratos' },
  { slug: 'clientes', nome: 'Clientes' },
  { slug: 'propostas', nome: 'Propostas' },
]

export const modelos: ModeloDeDocumento[] = [
  { id: 31, categoria: 'contratos', tipo: 'texto', nome: 'Contrato de prestação de serviços', variaveis: [...doContrato, v('clausula_de_reajuste', 'Cláusula de reajuste')] },
  { id: 33, categoria: 'contratos', tipo: 'texto', nome: 'Contrato de prestação de serviços em espanhol', idioma: 'es', variaveis: doContrato },
  { id: 32, categoria: 'contratos', tipo: 'texto', nome: 'Aditivo contratual', variaveis: [doContrato[0]!, doContrato[1]!, doContrato[3]!, v('motivo_do_aditivo', 'Motivo do aditivo')] },
  { id: 51, categoria: 'clientes', tipo: 'texto', nome: 'Carta de boas-vindas', variaveis: [v('razao_social', 'Razão social'), v('email_do_contato', 'E-mail do contato')] },
  {
    id: 41,
    categoria: 'contratos',
    tipo: 'planilha',
    nome: 'Demonstrativo mensal de contratos',
    variaveis: [
      v('competencia', 'Competência'),
      v('responsavel', 'Responsável'),
      {
        chave: 'data.contratos',
        nome: 'Contratos',
        lista: [
          { chave: 'numero_do_contrato', nome: 'Número do contrato' },
          { chave: 'cliente', nome: 'Cliente' },
          { chave: 'valor_mensal', nome: 'Valor mensal' },
          { chave: 'inicio', nome: 'Início' },
        ],
      },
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
   * membro, a que entra quando o Carimbar documento recebe o membro por variável. Segue a nota do back (`members.ts:27`): a chancela sai do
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

export function modeloPorNome(nome: string | null | undefined) {
  const n = String(nome ?? '').trim().toLowerCase()
  return modelos.find(m => m.nome.toLowerCase() === n) ?? null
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
  if (field === 'modelo_do_contrato') return modelos.filter(m => m.categoria === 'contratos' && m.tipo === 'texto').map(m => m.nome)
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

/* ------------------------------------------------------------------ *
 * Tipos comuns dos nós de documento (rodada 13)                       *
 * ------------------------------------------------------------------ */

export type Escopo = 'all' | 'some'
/** Os operadores da tela de itens, pelo tipo do campo. */
export type Operador = '_eq' | '_ne' | '_contains' | '_ncontains' | '_gt' | '_gte' | '_lt' | '_lte' | '_in' | '_nin'
export interface FiltroDeItem { field: string, op: Operador | null, value: string | string[] }
export type Posicao = 'top_left' | 'top_center' | 'top_right' | 'bottom_left' | 'bottom_center' | 'bottom_right'
/** As páginas que a prévia desenha. */
export type TipoDePagina = 'contrato-1' | 'contrato-2' | 'anexo' | 'tabela'

export function moeda(v: number, locale: string) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'BRL' }).format(v)
}

export function data(iso: string, locale: string) {
  const [a, m, d] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat(locale, { dateStyle: 'short' }).format(new Date(a!, m! - 1, d!))
}

/* ------------------------------------------------------------------ *
 * Os arquivos que a tarefa de aprovação mostra                        *
 * ------------------------------------------------------------------ */

/** Com `html`, é um DOCX: abre no editor quando o nó permite. Sem, é um PDF, com as páginas desenhadas. */
export interface ArquivoDaTarefa { nome: string, paginas: TipoDePagina[], html?: string }

const contratoEmTexto = '<h1 style="text-align: center">Contrato de prestação de serviços nº CT-0142</h1><p>Pelo presente instrumento, de um lado JURÍDICO AURORA LTDA., e de outro <strong>Aurora Logística</strong>, inscrita no CNPJ 12.345.678/0001-90, ajustam o que segue.</p><h2>Cláusula 1ª. Objeto</h2><p>Prestação de serviços de consultoria jurídica em contratos de transporte.</p><h2>Cláusula 2ª. Valor</h2><p>O valor mensal é de R$ 18.500,00, devido a partir de 02/01/2027.</p><h2>Cláusula 3ª. Vigência</h2><p>O contrato vigora por 24 meses.</p><h2>Cláusula 4ª. Reajuste</h2><p>O valor é reajustado conforme o IPCA acumulado em 12 meses.</p>'

export const arquivosDaTarefa: Record<'um' | 'varios' | 'nenhum', ArquivoDaTarefa[]> = {
  um: [{ nome: 'Contrato CT-0142 Aurora Logística.pdf', paginas: ['contrato-1', 'contrato-2'] }],
  varios: [
    { nome: 'Contrato CT-0142 Aurora Logística.docx', paginas: [], html: contratoEmTexto },
    { nome: 'Proposta comercial aprovada.pdf', paginas: ['anexo'] },
  ],
  nenhum: [],
}
