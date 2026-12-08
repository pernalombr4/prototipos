/** Formatação e cores compartilhadas pelas telas do protótipo. */
import type { Idioma } from '~/composables/useIdioma'
import { HOJE, membros, type Tarefa } from './mocks'

export function formatarData(d: Date | null | undefined, idioma: Idioma, comHora = false) {
  if (!d) return ''
  return new Intl.DateTimeFormat(idioma, comHora
    ? { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }
    : { day: '2-digit', month: '2-digit', year: 'numeric' }).format(d)
}

export const pessoa = (id: number | null | undefined) => membros.find(m => m.id === id)
export const atrasada = (x: Tarefa) => x.status !== 'completed' && !!x.due_date && x.due_date < HOJE
export const corDaPrioridade = { low: 'info', normal: 'neutral', high: 'warning', urgent: 'error' } as const
export const corDaSituacao = { pending: 'info', working: 'warning', blocked: 'error', completed: 'success' } as const
export const semDono = (x: Tarefa) => x.status === 'pending' && !x.assigned_to
