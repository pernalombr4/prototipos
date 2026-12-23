/**
 * As variáveis que cada nó recebe dos anteriores, por nó de origem, e o que o painel, os campos e o mapa dividem:
 * a lista, o rótulo de uma chave e a variável que está sendo arrastada (para os campos que a aceitam se destacarem).
 *
 * O exemplo de cada variável é o do primeiro item dos mocks: quem configura vê o que vai sair no lugar dela.
 */
import type { ComputedRef, InjectionKey, Ref } from 'vue'
import type { Fluxo, NoDoFluxo } from './nos'
import { extensaoDe, iconeDoNo } from './nos'
import { camposDeContratos, data, itens, moeda, pessoas } from './mocks'
import type { ItemDeContrato } from './mocks'
import type { Textos } from './textos'

export type TipoDeVariavel = 'String' | 'Number' | 'Date' | 'Member' | 'File' | 'Item' | 'List'

/** O que cada campo aceita receber do painel Variáveis de Entrada. */
export type Aceita = 'arquivo' | 'lista' | 'texto' | 'numero' | 'data' | 'item' | 'membro'

export interface Variavel {
  chave: string
  /** A última parte da chave: é o que se compara com o nome no modelo. */
  slug: string
  nome: string
  icone: string
  tipo: TipoDeVariavel
  exemplo: string
  /** No campo de uma lista, o valor de cada registro do exemplo. */
  exemplos?: string[]
  /** Campo de anexos: pode trazer mais de 1 arquivo. */
  varios?: boolean
  /** Os campos de cada linha, quando a variável é uma lista. */
  campos?: Variavel[]
  /** A chave da lista a que o campo pertence. */
  lista?: string
}

/** O que dizer quando a lista, ou um campo dela, não cabe no campo em que foi solta. */
export type ListaRecusada = (lista: Variavel) => { description: string, actions?: { label: string, icon: string, color: 'neutral', variant: 'outline', onClick: () => void }[] }

export interface GrupoDeVariaveis { no: string, nome: string, icone: string, variaveis: Variavel[] }

const iconePorTipo: Record<TipoDeVariavel, string> = {
  String: 'i-lucide-type', Number: 'i-lucide-hash', Date: 'i-lucide-calendar', Member: 'i-lucide-user', File: 'i-lucide-paperclip', Item: 'i-lucide-box', List: 'i-lucide-list',
}

function criar(no: string, slug: string, nome: string, tipo: TipoDeVariavel, exemplo = '', extra: Partial<Variavel> = {}): Variavel {
  return { chave: `{{nodes.${no}.${slug}}}`, slug, nome, tipo, exemplo, icone: iconePorTipo[tipo], ...extra }
}

export function valorDoCampo(item: ItemDeContrato, slug: string, locale: string): string {
  const v = slug === 'valor_anual' ? item.valor_mensal : (item as unknown as Record<string, unknown>)[slug]
  if (v == null) return ''
  if (slug === 'valor_mensal') return moeda(v as number, locale)
  if (slug === 'valor_anual') return moeda(item.valor_mensal * 12, locale)
  if (slug === 'data_de_inicio') return data(v as string, locale)
  return String(v)
}

function camposDoContrato(no: string, item: ItemDeContrato, locale: string): Variavel[] {
  return camposDeContratos.map((c) => {
    const tipo: TipoDeVariavel = c.tipo === 'attachment' ? 'File' : c.tipo === 'date' ? 'Date' : c.tipo === 'member' ? 'Member' : c.tipo === 'number' || c.tipo === 'money' ? 'Number' : 'String'
    const exemplo = c.slug === 'documentos_anexos' ? 'Proposta comercial aprovada.pdf' : valorDoCampo(item, c.slug, locale)
    return criar(no, c.slug, c.nome, tipo, exemplo, { icone: c.icone, varios: c.tipo === 'attachment' })
  })
}

export function nomeDoNo(no: NoDoFluxo, fluxo: Fluxo, t: Textos): string {
  const c = fluxo.configs[no.id]
  if (c) return c.label || t.r13.nos[c.tipo].titulo
  if (no.tipo === 'formulario') return t.r13.canvas.paleta[0]!.titulo
  if (no.tipo === 'crud') return `${t.r13.canvas.crud} (${t.r20.canvas.categorias[no.categoria!]})`
  if (no.tipo === 'start') return `Start ${t.modal.gatilho}`
  return no.tipo === 'end' ? t.nos.end.titulo : t.nos.email.titulo
}

/** Um campo Repetidor: 1 registro por linha preenchida, com os campos dela. */
function repetidor(no: string, slug: string, nome: string, linhas: string, campos: [slug: string, nome: string, tipo: TipoDeVariavel, exemplos: string[]][]): Variavel {
  const lista = criar(no, slug, nome, 'List', linhas)
  return { ...lista, campos: campos.map(([s, n, tipo, exemplos]) => criar(no, `${slug}.${s}`, n, tipo, exemplos[0], { slug: s, lista: lista.chave, exemplos })) }
}

function itensContratados(no: string, t: Textos): Variavel {
  const L = t.locale
  return repetidor(no, 'itens_contratados', 'Itens contratados', t.r13.saidas.linhas(4), [
    ['descricao', 'Descrição', 'String', ['Armazenagem refrigerada', 'Transporte rodoviário', 'Seguro de carga', 'Gestão de estoque']],
    ['quantidade', 'Quantidade', 'Number', ['3', '12', '1', '1']],
    ['valor', 'Valor', 'Number', [4200, 950, 1800, 2700].map(v => moeda(v, L))],
  ])
}

function respostasDoFormulario(no: string, t: Textos): Variavel[] {
  const campo = (slug: string, nome: string, tipo: TipoDeVariavel, exemplo: string) => criar(no, `form_result.${slug}`, nome, tipo, exemplo, { slug })
  return [
    campo('competencia', 'Mês de referência', 'String', '11/2026'),
    campo('responsavel', 'Responsável pela medição', 'Member', 'Camila Duarte'),
    campo('data_da_medicao', 'Data da medição', 'Date', data('2026-11-30', t.locale)),
    repetidor(no, 'form_result.servicos', 'Serviços medidos', t.r13.saidas.linhas(3), [
      ['servico', 'Serviço', 'String', ['Armazenagem refrigerada', 'Transporte rodoviário', 'Seguro de carga']],
      ['quantidade', 'Quantidade', 'Number', ['3', '12', '1']],
      ['valor_unitario', 'Valor unitário', 'Number', [4200, 950, 1800].map(v => moeda(v, t.locale))],
    ]),
    criar(no, 'task', t.r13.saidas.tarefa, 'Item', '#16441', { icone: 'i-lucide-clipboard-check' }),
  ]
}

/** O Operações CRUD lê 1 item, e os campos dele saem em `item`. */
function itemLido(no: NoDoFluxo, t: Textos): Variavel[] {
  if (no.categoria === 'contratos') return camposDoContrato(`${no.id}.item`, itens[0]!, t.locale)
  const campo = (slug: string, nome: string, exemplo: string, tipo: TipoDeVariavel = 'String') => criar(no.id, `item.${slug}`, nome, tipo, exemplo, { slug })
  return [
    campo('razao_social', 'Razão social', 'Aurora Logística Ltda.'),
    campo('segmento', 'Segmento', 'Transporte e logística'),
    campo('cidade', 'Cidade', 'Santos'),
    campo('gerente_da_conta', 'Gerente da conta', 'Otávio Prado', 'Member'),
  ]
}

function saidasDoNo(no: NoDoFluxo, fluxo: Fluxo, t: Textos): Variavel[] {
  const s = t.r13.saidas
  const L = t.locale
  const item = itens[0]!
  if (no.tipo === 'start') {
    const execucao = criar(no.id, 'data_de_execucao', s.dataDaExecucao, 'Date', data('2026-12-03', L), { icone: 'i-lucide-clock' })
    if (no.gatilho === 'mensal') return [execucao, criar(no.id, 'competencia', s.competencia, 'String', '11/2026')]
    if (no.gatilho === 'manual') return [execucao]
    if (no.gatilho === 'pedidos') {
      return [
        criar(no.id, 'item', s.item, 'Item', 'PV-2031'),
        criar(no.id, 'numero_do_pedido', 'Número do pedido', 'String', 'PV-2031'),
        criar(no.id, 'razao_social', 'Razão social', 'String', 'Aurora Logística Ltda.'),
        criar(no.id, 'cnpj', 'CNPJ', 'String', item.cnpj),
        criar(no.id, 'mensalidade', 'Mensalidade', 'Number', moeda(item.valor_mensal, L)),
        criar(no.id, 'inicio_da_prestacao', 'Início da prestação', 'Date', data(item.data_de_inicio, L)),
        criar(no.id, 'prazo_em_meses', 'Prazo em meses', 'Number', '24'),
        criar(no.id, 'indice_de_reajuste', 'Índice de reajuste', 'String', 'IPCA acumulado em 12 meses'),
        criar(no.id, 'anexos_do_pedido', 'Anexos do pedido', 'File', 'Pedido assinado.pdf', { varios: true }),
        execucao,
      ]
    }
    return [criar(no.id, 'item', s.item, 'Item', item.reference), ...camposDoContrato(no.id, item, L), itensContratados(no.id, t), execucao]
  }
  if (no.tipo === 'formulario') return respostasDoFormulario(no.id, t)
  if (no.tipo === 'crud') return itemLido(no, t)
  const c = fluxo.configs[no.id]
  if (!c) return []
  if (c.tipo === 'aprovacao') {
    return [
      criar(no.id, 'approval', s.aprovacao, 'String', t.nos.saidas.aprovado),
      criar(no.id, 'content', s.conteudo, 'String', ''),
      criar(no.id, 'comment', s.comentar, 'String', ''),
      criar(no.id, 'task', s.tarefa, 'Item', '#16436', { icone: 'i-lucide-clipboard-check' }),
      criar(no.id, 'files', s.arquivosAprovados, 'File', 'Contrato CT-0142 Aurora Logística.pdf', { varios: c.files.length + c.default_files.length > 1 }),
      criar(no.id, 'decided_by', s.decididoPor, 'Member', pessoas.find(p => p.id === c.assign_to)?.nome ?? ''),
    ]
  }
  const ext = extensaoDe(c)
  const antes = variaveisAntesDe(fluxo, no.id, t).flatMap(g => g.variaveis)
  const recebido = c.tipo === 'carimbar' ? preencher(c.document, antes).replace(/\.\w+$/, '') : ''
  const nome = `${preencher(c.file_name, antes) || recebido || t.r13.nos[c.tipo].arquivo}.${ext}`
  return [
    criar(no.id, 'file', s.arquivoDo[c.tipo], 'File', nome),
    criar(no.id, 'file_name', s.nomeDoArquivo, 'String', nome),
  ]
}

/** Os nós que rodam antes, na ordem do fluxo. */
function anterioresA(fluxo: Fluxo, id: string): NoDoFluxo[] {
  const vistos = new Set<string>()
  const visitar = (alvo: string) => fluxo.arestas.filter(a => a.para === alvo).forEach((a) => {
    if (vistos.has(a.de)) return
    vistos.add(a.de)
    visitar(a.de)
  })
  visitar(id)
  return fluxo.nos.filter(n => vistos.has(n.id))
}

export function variaveisAntesDe(fluxo: Fluxo, id: string, t: Textos): GrupoDeVariaveis[] {
  return anterioresA(fluxo, id)
    .map(n => ({ no: n.id, nome: nomeDoNo(n, fluxo, t), icone: iconeDoNo[n.tipo], variaveis: saidasDoNo(n, fluxo, t) }))
    .filter(g => g.variaveis.length)
}

export function variaveisDeSaidaDe(fluxo: Fluxo, id: string, t: Textos): Variavel[] {
  const no = fluxo.nos.find(n => n.id === id)
  return no ? saidasDoNo(no, fluxo, t) : []
}

/** Troca cada variável pelo exemplo dela. */
export function preencher(texto: string, lista: Variavel[]): string {
  return texto.replace(/\{\{\s*nodes\.[^}]+\}\}/g, c => lista.find(v => v.chave === c)?.exemplo ?? '').replace(/\s+/g, ' ').trim()
}

/* ------------------------------------------------------------------ *
 * O que o modal oferece aos campos                                    *
 * ------------------------------------------------------------------ */

export interface ContextoDeVariaveis {
  grupos: ComputedRef<GrupoDeVariaveis[]>
  achar: (chave: string) => { variavel: Variavel, grupo: GrupoDeVariaveis } | null
  /** A variável que está sendo arrastada do painel. */
  arrastando: Ref<Variavel | null>
}

/** Sobe 1 a cada tentativa de salvar com erro: as seções com erro se abrem. */
export const TENTATIVAS: InjectionKey<Ref<number>> = Symbol('tentativas')

export const CONTEXTO: InjectionKey<ContextoDeVariaveis> = Symbol('variaveis')

export function criarContexto(grupos: ComputedRef<GrupoDeVariaveis[]>): ContextoDeVariaveis {
  return {
    grupos,
    arrastando: ref(null),
    achar(chave) {
      for (const grupo of grupos.value) {
        const variavel = grupo.variaveis.flatMap(v => [v, ...(v.campos ?? [])]).find(v => v.chave === chave.trim())
        if (variavel) return { variavel, grupo }
      }
      return null
    },
  }
}

export function useVariaveis() {
  return inject(CONTEXTO)!
}
