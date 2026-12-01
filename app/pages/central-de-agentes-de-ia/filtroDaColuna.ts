/**
 * Filtro na própria coluna, como nas tabelas de itens e de tarefas do ENSPACE
 * (pedido da redatora em 2026-12-01). Cada tabela declara, por coluna, o tipo
 * do filtro e de onde sai o valor da linha; `aplicarFiltros` corta a lista.
 *
 * Tipos, como no produto: lista de opções (com busca, Todos e Limpar), texto
 * (contém, não contém, é igual a), número (é igual a, maior que, menor que) e
 * data (de, até).
 */

export type TipoDeFiltro = 'opcoes' | 'texto' | 'numero' | 'data'
export type OperadorDeTexto = 'contem' | 'naoContem' | 'igual'
export type OperadorDeNumero = 'igual' | 'maior' | 'menor'

export interface OpcaoDeFiltro { valor: string, rotulo: string, icone?: string }

export interface DefDeFiltro<T = unknown> {
  /** A chave da coluna na EnTable. */
  key: string
  /** O rótulo da coluna, como aparece no cabeçalho: é por ele que o filtro acha o lugar. */
  label: string
  tipo: TipoDeFiltro
  opcoes?: OpcaoDeFiltro[]
  /** O valor da linha que o filtro compara. Lista vale para coluna com mais de 1 valor. */
  valor: (linha: T) => string | number | string[] | null | undefined
}

export interface ValorDoFiltro {
  opcoes?: string[]
  operador?: OperadorDeTexto | OperadorDeNumero
  texto?: string
  numero?: number | null
  de?: string
  ate?: string
}

export type ValoresDosFiltros = Record<string, ValorDoFiltro>

const normal = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function filtroAtivo(v?: ValorDoFiltro): boolean {
  if (!v) return false
  return !!v.opcoes?.length || !!v.texto?.trim() || (v.numero !== null && v.numero !== undefined) || !!v.de || !!v.ate
}

export const algumFiltroAtivo = (valores: ValoresDosFiltros) => Object.values(valores).some(filtroAtivo)

function passa<T>(def: DefDeFiltro<T>, v: ValorDoFiltro, linha: T): boolean {
  const bruto = def.valor(linha)
  if (def.tipo === 'opcoes') {
    const lista = Array.isArray(bruto) ? bruto : [String(bruto ?? '')]
    return lista.some(x => v.opcoes!.includes(x))
  }
  if (def.tipo === 'texto') {
    const q = normal(v.texto!.trim())
    const alvo = normal(String(bruto ?? ''))
    if (v.operador === 'igual') return alvo === q
    if (v.operador === 'naoContem') return !alvo.includes(q)
    return alvo.includes(q)
  }
  if (def.tipo === 'numero') {
    const n = Number(bruto ?? 0)
    if (v.operador === 'maior') return n > v.numero!
    if (v.operador === 'menor') return n < v.numero!
    return n === v.numero
  }
  const dia = String(bruto ?? '').slice(0, 10)
  return (!v.de || dia >= v.de) && (!v.ate || dia <= v.ate)
}

export function aplicarFiltros<T>(linhas: T[], defs: DefDeFiltro<T>[], valores: ValoresDosFiltros): T[] {
  const ativos = defs.filter(d => filtroAtivo(valores[d.key]))
  if (!ativos.length) return linhas
  return linhas.filter(l => ativos.every(d => passa(d, valores[d.key]!, l)))
}
