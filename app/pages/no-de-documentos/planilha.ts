/** As colunas da planilha montada no nó: o que cabe em cada escolha de linhas e os valores da prévia. */
import type { ColunaDaPlanilha, Planilha } from './nos'
import { usaItens, itensQueAtendem } from './documento'
import { colunasDoRelatorio, itens } from './mocks'
import type { ItemDeContrato } from './mocks'
import type { Variavel } from './variaveis'
import { valorDoCampo } from './variaveis'

const LINHAS_DA_PREVIA = 4
const DO_ITEM = /\{\{item\.([^}]+)\}\}/g
const DO_FLUXO = /\{\{\s*nodes\.[^}]+\}\}/g

export const chaveDoItem = (campo: string) => `{{item.${campo}}}`
/** O campo da categoria, quando o valor da coluna é só ele. */
export const campoDoItem = (valor: string) => valor.match(/^\{\{item\.([^}]+)\}\}$/)?.[1]

type Achar = (chave: string) => Variavel | undefined

/** O valor só tem dados que existem em cada linha: campo de item pede linhas por item; campo de lista, a lista dele. */
export function cabeNasLinhas(valor: string, c: Planilha, achar: Achar) {
  if (c.rows !== 'items' && valor.match(DO_ITEM)) return false
  return (valor.match(DO_FLUXO) ?? []).every((chave) => {
    const lista = achar(chave)?.lista
    return !lista || (c.rows === 'list' && lista === c.list.trim())
  })
}

export function comColuna(colunas: ColunaDaPlanilha[], name = '', value = ''): ColunaDaPlanilha[] {
  return [...colunas, { id: Math.max(-1, ...colunas.map(c => c.id)) + 1, name, value }]
}

export interface Previa { titulos: string[], linhas: string[][], total: number | null }

function itensDaPlanilha(c: Planilha): { lista: ItemDeContrato[], total: number | null } {
  const atendem = c.scope === 'some' ? itensQueAtendem(c.filters) : itens
  const valor = (i: ItemDeContrato) => (i as unknown as Record<string, string | number>)[c.sort] ?? ''
  const lista = [...(atendem ?? itens)].sort((a, b) => {
    const [x, y] = [valor(a), valor(b)]
    return typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))
  })
  return { lista: lista.slice(0, LINHAS_DA_PREVIA), total: atendem ? atendem.length : null }
}

export function previaDe(c: Planilha, achar: Achar, locale: string): Previa {
  const { lista, total } = usaItens(c) ? itensDaPlanilha(c) : { lista: [], total: null }
  if (c.source === 'report') {
    const colunas = colunasDoRelatorio(c.report)
    return { titulos: colunas.map(x => x.titulo), linhas: lista.map(i => colunas.map(x => valorDoCampo(i, x.campo, locale))), total }
  }
  const registros = c.rows === 'list' ? Math.max(0, ...(achar(c.list)?.campos ?? []).map(f => f.exemplos?.length ?? 0)) : 0
  const quantas = c.rows === 'items' ? lista.length : c.rows === 'list' ? Math.min(registros, LINHAS_DA_PREVIA) : 1
  const celula = (valor: string, n: number) => valor
    .replace(DO_ITEM, (_, campo) => lista[n] ? valorDoCampo(lista[n]!, campo, locale) : '')
    .replace(DO_FLUXO, (chave) => {
      const v = achar(chave)
      return v?.exemplos?.[n] ?? v?.exemplo ?? ''
    })
  return {
    titulos: c.columns.map(x => x.name),
    linhas: Array.from({ length: quantas }, (_, n) => c.columns.map(x => celula(x.value, n))),
    total: c.rows === 'list' ? registros : total,
  }
}
