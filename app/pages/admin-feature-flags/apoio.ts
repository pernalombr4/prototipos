/**
 * Peças de apoio das tabelas: o cabeçalho de coluna do en-admin (useTableHeaders: ordenar, rótulo,
 * filtro) e o formato de data. O cabeçalho é cópia; o selo "Novo" é andaime (liga e desliga na
 * barra de baixo) e não vai para o produto.
 */
import type { Column } from '@tanstack/vue-table'
import type { VNode } from 'vue'
import type { Textos } from './textos'
import { UBadge, UIcon } from '#components'

export function cabecalho<T>(column: Column<T, unknown>, rotulo: string, extra: { filtro?: VNode, novo?: string | false } = {}) {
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
  if (extra.novo) partes.push(h(UBadge, { label: extra.novo, size: 'sm', variant: 'soft', class: 'ml-1' }))
  if (extra.filtro) partes.push(extra.filtro)
  return h('div', { class: 'flex w-full items-center justify-start gap-1' }, partes)
}

export function data(iso: string, locale: string, comHora = false) {
  const d = new Date(iso.length === 16 ? `${iso}:00-03:00` : iso)
  return d.toLocaleString(locale, {
    day: '2-digit', month: '2-digit', year: 'numeric',
    ...(comHora ? { hour: '2-digit', minute: '2-digit' } : {}),
    timeZone: 'America/Sao_Paulo',
  })
}

type Cor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral'
export interface OpcaoDeEscolha { value: string, label: string, color: Cor, icon?: string }

/** NOVO: as 4 opções do estado no ambiente, no formato das opções de escolha do en-admin. */
export function opcoesDeEstado(t: Textos): OpcaoDeEscolha[] {
  return [
    { value: 'off', label: t.estado.off, color: 'neutral', icon: 'i-lucide-power-off' },
    { value: 'workspace', label: t.estado.workspace, color: 'info', icon: 'i-lucide-building-2' },
    { value: 'beta', label: t.estado.beta, color: 'warning', icon: 'i-lucide-flask-conical' },
    { value: 'on', label: t.estado.on, color: 'success', icon: 'i-lucide-globe' },
  ]
}

/** NOVO: as 3 opções de porte. Cor sem leitura de bom ou ruim, para não brigar com o Risco. */
export function opcoesDePorte(t: Textos): OpcaoDeEscolha[] {
  return [
    { value: 'large', label: t.porte.large, color: 'primary' },
    { value: 'medium', label: t.porte.medium, color: 'secondary' },
    { value: 'small', label: t.porte.small, color: 'neutral' },
  ]
}

/** Entrada das linhas em cascata (main.css, @keyframes entrada), nas 14 primeiras linhas. */
export const cascata = [
  '[&>tr]:animate-[entrada_.3s_ease-out_both]',
  ...Array.from({ length: 14 }, (_, i) => `[&>tr:nth-child(${i + 2})]:[animation-delay:${(i + 1) * 25}ms]`),
].join(' ')
