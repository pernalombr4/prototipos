/**
 * O cálculo dos totalizadores, como a proposta pede ao back-end: sobre todas as linhas que passam no filtro
 * e na busca, em todas as páginas, e nunca só sobre o que está carregado na tela.
 *
 * No produto, o número sai do banco: itens por uma agregação nova no mesmo construtor de consulta da contagem;
 * tarefas pela análise que já existe (soma e contagem de pontos, por status).
 */
import type { Campo, Operacao } from './mocks'

export const OPERACOES_DE_CONTAGEM: Operacao[] = ['preenchidos', 'vazios']
export const OPERACOES_DE_NUMERO: Operacao[] = ['soma', 'media', 'minimo', 'maximo']

/** O tipo do campo decide o menu: número tem as 4 de número e as 2 de contagem; percentual não soma; o resto, só contagem. */
export function operacoesDo(campo: Campo): Operacao[] {
  if (campo.tipo !== 'numero') return OPERACOES_DE_CONTAGEM
  const numero = campo.formato === 'percentual' ? OPERACOES_DE_NUMERO.filter(o => o !== 'soma') : OPERACOES_DE_NUMERO
  return [...numero, ...OPERACOES_DE_CONTAGEM]
}

const vazio = (v: unknown) => v === null || v === undefined || v === ''

export interface Resultado {
  valor: number | null
  /** Sobre quantas linhas o número foi calculado (preenchidas, nas operações de número). */
  base: number
}

export function calcular(linhas: Record<string, unknown>[], campo: Campo, operacao: Operacao): Resultado {
  const valores = linhas.map(l => l[campo.path])
  if (operacao === 'preenchidos') return { valor: valores.filter(v => !vazio(v)).length, base: linhas.length }
  if (operacao === 'vazios') return { valor: valores.filter(vazio).length, base: linhas.length }
  const numeros = valores.filter(v => !vazio(v)).map(Number)
  if (operacao === 'soma') return { valor: numeros.reduce((a, b) => a + b, 0), base: numeros.length }
  if (!numeros.length) return { valor: null, base: 0 }
  if (operacao === 'media') return { valor: numeros.reduce((a, b) => a + b, 0) / numeros.length, base: numeros.length }
  if (operacao === 'minimo') return { valor: Math.min(...numeros), base: numeros.length }
  return { valor: Math.max(...numeros), base: numeros.length }
}

/** Contagem é número inteiro; o resto herda o formato do campo. A média ganha até 2 casas. */
export function formatar(r: Resultado, campo: Campo, operacao: Operacao, idioma: string): string {
  if (r.valor === null) return '--'
  if (OPERACOES_DE_CONTAGEM.includes(operacao)) return r.valor.toLocaleString(idioma)
  const casas = campo.casas ?? 0
  const maximo = operacao === 'media' ? Math.max(casas, 2) : casas
  if (campo.formato === 'moeda') return r.valor.toLocaleString(idioma, { style: 'currency', currency: 'BRL', minimumFractionDigits: casas, maximumFractionDigits: maximo })
  if (campo.formato === 'percentual') return r.valor.toLocaleString(idioma, { style: 'percent', minimumFractionDigits: casas, maximumFractionDigits: maximo })
  return r.valor.toLocaleString(idioma, { minimumFractionDigits: casas, maximumFractionDigits: maximo })
}
