/**
 * Peças de apoio: o cabeçalho de coluna do en-admin (useTableHeaders: ordenar e rótulo), o formato de
 * data e de número e a entrada das linhas em cascata. Cópia do admin-feature-flags.
 */
import type { Column } from '@tanstack/vue-table'
import type { VNode } from 'vue'
import { UIcon } from '#components'

export function cabecalho<T>(column: Column<T, unknown>, rotulo: string) {
  const ordem = column.getIsSorted()
  const partes: VNode[] = []
  if (column.getCanSort()) {
    partes.push(h(UIcon, {
      name: ordem ? (ordem === 'asc' ? 'i-lucide-arrow-up-narrow-wide' : 'i-lucide-arrow-down-wide-narrow') : 'i-lucide-arrow-up-down',
      class: ['size-3.5 shrink-0 cursor-pointer transition', ordem ? 'text-primary' : 'text-dimmed hover:text-primary'],
      onClick: () => column.toggleSorting(ordem === 'asc'),
    }))
  }
  partes.push(h('span', { class: 'whitespace-nowrap' }, rotulo))
  return h('div', { class: 'flex w-full items-center justify-start gap-1' }, partes)
}

export function data(iso: string, locale: string, comHora = false) {
  return new Date(iso).toLocaleString(locale, {
    day: '2-digit', month: '2-digit', year: 'numeric',
    ...(comHora ? { hour: '2-digit', minute: '2-digit' } : {}),
    timeZone: 'America/Sao_Paulo',
  })
}

export const num = (v: number, locale: string) => v.toLocaleString(locale)

/** Entrada das linhas em cascata (main.css, @keyframes entrada), nas 14 primeiras linhas. */
export const cascata = [
  '[&>tr]:animate-[entrada_.3s_ease-out_both]',
  ...Array.from({ length: 14 }, (_, i) => `[&>tr:nth-child(${i + 2})]:[animation-delay:${(i + 1) * 25}ms]`),
].join(' ')
