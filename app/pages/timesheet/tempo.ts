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
