/**
 * O cálculo da pontuação, como o protótipo propõe.
 *
 * pontos = base + soma dos pesos das regras atendidas, com piso e teto
 * opcionais, nunca abaixo de 0 e sempre inteiro (o campo `points` da tarefa
 * é inteiro e não aceita negativo). Regras são independentes: a ordem não
 * muda o resultado. Campo vazio, relação sem item ou campo removido não
 * interrompem o cálculo: a regra só não é atendida.
 *
 * Roda no navegador, sobre o mock. No produto, o cálculo é do back, na
 * criação da tarefa, e não se refaz depois.
 */
import type { CampoDaRegra, ConfiguracaoDePontuacao, MemoriaDaPontuacao, Operador, Parcela, Regra } from './mocksPontos'
import { camposDaTarefa, camposDoFluxo, camposDoItem } from './mocksPontos'

/** Lido na hora, e não na carga do módulo: mocks.ts e este arquivo se importam. */
export function todosOsCampos(): CampoDaRegra[] {
  return [...camposDaTarefa, ...camposDoItem, ...camposDoFluxo]
}

export function campoPorChave(chave: string | null): CampoDaRegra | undefined {
  return chave ? todosOsCampos().find(c => c.chave === chave) : undefined
}

type Valores = Record<string, string | number | null | undefined>

function atende(regra: Regra, campo: CampoDaRegra, valores: Valores): boolean {
  const v = valores[campo.chave]
  const vazio = v === null || v === undefined || v === ''
  switch (regra.operador) {
    case 'vazio': return vazio
    case 'preenchido': return !vazio
    case 'igual': return !vazio && String(v) === String(regra.valor)
    case 'diferente': return !vazio && String(v) !== String(regra.valor)
    case 'entre': return !vazio && Array.isArray(regra.valor) && regra.valor.includes(String(v))
    case 'maior': return !vazio && typeof regra.valor === 'number' && Number(v) > regra.valor
    case 'menor': return !vazio && typeof regra.valor === 'number' && Number(v) < regra.valor
  }
}

/** A regra está completa para entrar no cálculo? */
export function regraCompleta(regra: Regra): boolean {
  const campo = campoPorChave(regra.campo)
  if (!campo) return false
  if (regra.operador === 'vazio' || regra.operador === 'preenchido') return true
  if (regra.operador === 'entre') return Array.isArray(regra.valor) && regra.valor.length > 0
  return regra.valor !== null && regra.valor !== ''
}

export interface Resultado {
  total: number
  memoria: Omit<MemoriaDaPontuacao, 'origem' | 'fluxo'>
  /** Regras que não entraram por estarem inválidas (campo removido ou incompletas). */
  ignoradas: number
}

export function calcular(config: ConfiguracaoDePontuacao, valores: Valores): Resultado {
  const parcelas: Parcela[] = []
  let ignoradas = 0
  for (const regra of config.regras) {
    const campo = campoPorChave(regra.campo)
    if (!campo || !regraCompleta(regra)) {
      ignoradas++
      continue
    }
    if (regra.peso !== 0 && atende(regra, campo, valores))
      parcelas.push({ caminho: campo.caminho, opcoes: campo.opcoes, operador: regra.operador, valor: regra.valor, peso: regra.peso })
  }
  const bruto = Math.trunc(config.base) + parcelas.reduce((s, p) => s + p.peso, 0)
  let total = bruto
  let ajuste: MemoriaDaPontuacao['ajuste']
  if (config.teto !== null && total > config.teto) {
    total = config.teto
    ajuste = { tipo: 'teto', de: bruto }
  }
  if (config.piso !== null && total < config.piso) {
    total = config.piso
    ajuste = { tipo: 'piso', de: bruto }
  }
  if (total < 0) {
    total = 0
    ajuste = { tipo: 'zero', de: bruto }
  }
  return { total, memoria: { base: Math.trunc(config.base), parcelas, ajuste }, ignoradas }
}

/** O que a regra precisa para ser completada, pelo operador. */
export function precisaDeValor(op: Operador) {
  return op !== 'vazio' && op !== 'preenchido'
}
