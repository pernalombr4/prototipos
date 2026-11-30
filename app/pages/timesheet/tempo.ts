/**
 * As contas de tempo do timesheet. Duração em minutos.
 *
 * A leitura da duração copia o ClickUp (explorado em 30/11/2026):
 * "1h 30m", "1.5h", "1,5h" e "1:30" valem 1h 30m; "45m" vale 45 minutos;
 * "2:10:30" vale 2h 10m 30s; número solto vale horas ("90" = 90h).
 * O acréscimo do ENSPACE: a leitura aparece embaixo do campo antes de salvar,
 * e acima de 24h o campo avisa.
 */

/** Devolve minutos (com fração para os segundos), ou null se não entende. */
export function lerDuracao(texto: string): number | null {
  const s = texto.trim().toLowerCase().replace(/,/g, '.').replace(/\s+/g, ' ')
  if (!s) return null
  // número solto: horas, como no ClickUp
  if (/^\d+(\.\d+)?$/.test(s)) return Number.parseFloat(s) * 60 || null
  // relógio: h:mm ou h:mm:ss
  const relogioRe = /^(\d+):([0-5]?\d)(?::([0-5]?\d))?$/
  const r = s.match(relogioRe)
  if (r) return (Number(r[1]) * 60 + Number(r[2]) + Number(r[3] ?? 0) / 60) || null
  // unidades: 1h 30m, 1.5h, 45m, 30s, 1 hora e 20 minutos
  const re = /(\d+(?:\.\d+)?)\s*(horas?|hours?|h|minutos?|minutes?|min|m|segundos?|seconds?|s)\b/g
  let total = 0
  for (const [, n, u] of s.matchAll(re)) {
    const v = Number.parseFloat(n!)
    total += u!.startsWith('h') ? v * 60 : u!.startsWith('s') ? v / 60 : v
  }
  const sobra = s.replace(re, '').replace(/\b(e|and|y)\b/g, '').replace(/[\s,]/g, '')
  if (sobra) return null
  return total || null
}

/** 150 vira "2h 30m"; 45 vira "45m"; 0 vira "0m". */
export function duracao(min: number) {
  const total = Math.round(min)
  const h = Math.floor(total / 60)
  const m = total % 60
  if (!h) return `${m}m`
  return m ? `${h}h ${m}m` : `${h}h`
}

/** O cronômetro: 0:12:05. */
export function relogio(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  const p = (n: number) => String(n).padStart(2, '0')
  return `${Math.floor(s / 3600)}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`
}

export const minutosEntre = (a: Date, b: Date) => (b.getTime() - a.getTime()) / 60000

/* ---------- datas ---------- */

export const mesmoDia = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

export function inicioDoDia(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

export function somarDias(d: Date, n: number) {
  const r = new Date(d)
  r.setDate(r.getDate() + n)
  return r
}

/** Segunda-feira da semana de `d`. A semana do timesheet vai de segunda a domingo. */
export function inicioDaSemana(d: Date) {
  const r = inicioDoDia(d)
  const dow = (r.getDay() + 6) % 7
  return somarDias(r, -dow)
}

export const diasDaSemana = (segunda: Date) => Array.from({ length: 7 }, (_, i) => somarDias(segunda, i))

/** "2026-12-03" para o input de data. */
export function paraInputData(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

/** "09:05" para o input de hora. */
export function paraInputHora(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${p(d.getHours())}:${p(d.getMinutes())}`
}

/** Junta "2026-12-03" e "09:05" numa data local. */
export function dataDe(data: string, hora: string) {
  const [a, m, d] = data.split('-').map(Number)
  const [h, mi] = hora.split(':').map(Number)
  return new Date(a!, (m ?? 1) - 1, d ?? 1, h ?? 0, mi ?? 0, 0)
}

/* ---------- períodos (rodada 5) ---------- */

export const inicioDoMes = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1)
export const somarMeses = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, 1)

/** Os dias de `inicio` até `fim` (fim fora). */
export function diasEntre(inicio: Date, fim: Date) {
  const r: Date[] = []
  for (let d = inicioDoDia(inicio); d < fim; d = somarDias(d, 1)) r.push(d)
  return r
}

export type Granularidade = 'dia' | 'semana' | 'mes'
/** Uma coluna da grade: um dia, uma semana ou um mês (fim fora). */
export interface Coluna { inicio: Date, fim: Date, tipo: Granularidade }

/**
 * As colunas do período. Até 14 dias: 1 coluna por dia (a única forma em que a
 * célula aceita digitação). Até 93 dias: 1 por semana. Acima disso: 1 por mês.
 */
export function colunasDoPeriodo(inicio: Date, fim: Date, ocultarFds: boolean): Coluna[] {
  const dias = Math.round((fim.getTime() - inicio.getTime()) / 864e5)
  if (dias <= 14) {
    return diasEntre(inicio, fim)
      .filter(d => !ocultarFds || ![0, 6].includes(d.getDay()))
      .map(d => ({ inicio: d, fim: somarDias(d, 1), tipo: 'dia' as const }))
  }
  const r: Coluna[] = []
  if (dias <= 93) {
    for (let s = inicioDaSemana(inicio); s < fim; s = somarDias(s, 7))
      r.push({ inicio: s < inicio ? inicio : s, fim: somarDias(s, 7) > fim ? fim : somarDias(s, 7), tipo: 'semana' })
    return r
  }
  for (let m = inicioDoMes(inicio); m < fim; m = somarMeses(m, 1))
    r.push({ inicio: m < inicio ? inicio : m, fim: somarMeses(m, 1) > fim ? fim : somarMeses(m, 1), tipo: 'mes' })
  return r
}

export const naColuna = (d: Date, c: Coluna) => d >= c.inicio && d < c.fim

/** O cabeçalho da coluna em 2 linhas: "QUI" e "3"; "SEM. 2" e "07-13/12"; "DEZ." e "2026". */
export function rotuloDaColuna(c: Coluna, indice: number, locale: string, dias: string[], semanaCurta: string) {
  const p = (n: number) => String(n).padStart(2, '0')
  if (c.tipo === 'dia') return { cima: dias[(c.inicio.getDay() + 6) % 7]!, baixo: String(c.inicio.getDate()) }
  if (c.tipo === 'semana') {
    const u = somarDias(c.fim, -1)
    const baixo = c.inicio.getMonth() === u.getMonth()
      ? `${p(c.inicio.getDate())}-${p(u.getDate())}/${p(u.getMonth() + 1)}`
      : `${p(c.inicio.getDate())}/${p(c.inicio.getMonth() + 1)}-${p(u.getDate())}/${p(u.getMonth() + 1)}`
    return { cima: `${semanaCurta} ${indice + 1}`, baixo }
  }
  return { cima: new Intl.DateTimeFormat(locale, { month: 'short' }).format(c.inicio), baixo: String(c.inicio.getFullYear()) }
}
