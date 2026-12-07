/**
 * Monta, no idioma da tela, os rótulos que vêm de dado: o caminho do campo,
 * a opção escolhida, a parcela da explicação e a frase do tooltip.
 *
 * Segmento ou opção que começa com "@" é texto da interface; o resto é nome
 * que o cliente deu à categoria, ao campo ou à opção, e fica como está.
 */
import type { Idioma } from '~/composables/useIdioma'
import type { MemoriaDaPontuacao, Opcao, Parcela, Regra, TarefaRapida } from './mocksPontos'
import type { Textos } from './textosPontos'

export function segmento(s: string, t: Textos): string {
  if (!s.startsWith('@')) return s
  const chave = s.slice(1)
  if (chave.startsWith('prioridade.')) return t.prioridades[chave.split('.')[1] as keyof Textos['prioridades']]
  if (chave.startsWith('campo.')) return t.camposDaTarefa[chave.split('.')[1] as keyof Textos['camposDaTarefa']]
  return t.segmentos[chave as keyof Textos['segmentos']] ?? chave
}

export function caminho(c: string[], t: Textos): string {
  return c.map(s => segmento(s, t)).join(' › ')
}

export function rotuloDaOpcao(valor: string, opcoes: Opcao[] | undefined, t: Textos): string {
  const o = opcoes?.find(x => x.valor === valor)
  return o ? segmento(o.rotulo, t) : valor
}

/** "Tier: VIP 3", "Prioridade validada: Urgente ou Crítica", "Horas estimadas: mais de 10". */
export function rotuloDaParcela(p: Pick<Parcela, 'caminho' | 'opcoes' | 'operador' | 'valor'>, t: Textos): string {
  const campo = segmento(p.caminho[p.caminho.length - 1]!, t)
  const v = p.valor
  switch (p.operador) {
    case 'igual': return `${campo}: ${rotuloDaOpcao(String(v), p.opcoes, t)}`
    case 'diferente': return `${campo}: ${t.op.naoE} ${rotuloDaOpcao(String(v), p.opcoes, t)}`
    case 'entre': return `${campo}: ${(Array.isArray(v) ? v : []).map(x => rotuloDaOpcao(x, p.opcoes, t)).join(` ${t.op.ou} `)}`
    case 'maior': return `${campo}: ${t.op.maisDe} ${v}`
    case 'menor': return `${campo}: ${t.op.menosDe} ${v}`
    case 'vazio': return `${campo}: ${t.op.vazioCurto}`
    case 'preenchido': return `${campo}: ${t.op.preenchidoCurto}`
  }
}

export const comSinal = (n: number) => (n > 0 ? `+${n}` : `${n}`)

/** A frase do tooltip: "11 pontos: base 1, Tier: VIP 3 +3, Bug +5." */
export function explicacao(tarefa: Pick<TarefaRapida, 'points' | 'pontuacao'>, t: Textos): string {
  const m = tarefa.pontuacao
  const total = t.pontos(tarefa.points)
  if (!m) return t.explica.antes(total)
  if (m.origem === 'manual') return t.explica.manual(total)
  if (m.origem === 'numero-do-fluxo') return t.explica.numeroDoFluxo(total, m.fluxo ?? '')
  const partes = [`${t.explica.base} ${m.base}`, ...m.parcelas.map(p => `${rotuloDaParcela(p, t)} ${comSinal(p.peso)}`)]
  return `${total}: ${partes.join(', ')}.${ajuste(m, t)}`
}

export function ajuste(m: MemoriaDaPontuacao, t: Textos): string {
  if (!m.ajuste) return ''
  if (m.ajuste.tipo === 'teto') return ` ${t.explica.teto(m.ajuste.de)}`
  if (m.ajuste.tipo === 'piso') return ` ${t.explica.piso(m.ajuste.de)}`
  return ` ${t.explica.zero(m.ajuste.de)}`
}

export function origemDaPontuacao(m: MemoriaDaPontuacao | null, t: Textos): string {
  if (!m) return t.origens.antes
  if (m.origem === 'regras-do-fluxo') return t.origens.regrasDoFluxo(m.fluxo ?? '')
  if (m.origem === 'numero-do-fluxo') return t.origens.numeroDoFluxo(m.fluxo ?? '')
  return t.origens[m.origem]
}

export function formatarData(d: string | null, idioma: Idioma, comHora = false): string {
  if (!d) return ''
  const data = new Date(d.length === 10 ? `${d}T12:00:00` : d)
  return data.toLocaleString(idioma, comHora
    ? { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }
    : { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export type { Regra }
