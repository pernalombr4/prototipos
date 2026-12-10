/** Datas no idioma da tela, com a hora, no fuso de São Paulo, para o print sair igual em qualquer máquina. */
import { HOJE } from './mocks'

const FUSO = 'America/Sao_Paulo'

export function dataHora(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: FUSO }).format(new Date(iso))
}
export function dataHoraSeg(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: FUSO }).format(new Date(iso))
}
export function data(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: FUSO }).format(new Date(iso))
}
export function relativo(iso: string, locale: string) {
  const min = Math.round((new Date(iso).getTime() - new Date(HOJE).getTime()) / 60000)
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  if (Math.abs(min) < 60) return rtf.format(min, 'minute')
  if (Math.abs(min) < 1440) return rtf.format(Math.round(min / 60), 'hour')
  return rtf.format(Math.round(min / 1440), 'day')
}
/** O hash em blocos de 8, para caber e para a pessoa conseguir comparar a olho. */
export const hashEmBlocos = (h: string) => h.match(/.{1,8}/g)?.join(' ') ?? ''
