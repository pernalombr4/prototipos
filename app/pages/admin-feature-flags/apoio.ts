/**
 * Peças de apoio das tabelas: o cabeçalho de coluna do en-admin (useTableHeaders: ordenar, rótulo,
 * filtro) e o formato de data. O cabeçalho é cópia; o selo "Novo" é andaime (liga e desliga na
 * barra de baixo) e não vai para o produto.
 */
import type { Column } from '@tanstack/vue-table'
import type { VNode } from 'vue'
import type { Textos } from './textos'
import type { Flag, Niveis } from './mocks'
import { UBadge, UIcon, UTooltip } from '#components'

export function cabecalho<T>(column: Column<T, unknown>, rotulo: string, extra: { filtro?: VNode, novo?: string | false, ajuda?: string } = {}) {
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
  /* NOVO: o "i" com a ajuda da coluna, ao lado do rótulo. */
  if (extra.ajuda) partes.push(ajudaDaColuna(extra.ajuda))
  if (extra.novo) partes.push(h(UBadge, { label: extra.novo, size: 'sm', variant: 'soft', class: 'ml-1' }))
  if (extra.filtro) partes.push(extra.filtro)
  return h('div', { class: 'flex w-full items-center justify-start gap-1' }, partes)
}

/** NOVO: o "i" ao lado do rótulo da coluna; a ajuda abre no tooltip, com o mouse ou o foco do teclado. */
export function ajudaDaColuna(texto: string) {
  return h(UTooltip, { text: texto, content: { side: 'top' }, ui: { content: 'max-w-72 h-auto whitespace-normal', text: 'whitespace-normal' } }, () =>
    h('button', { 'type': 'button', 'class': 'inline-flex shrink-0 rounded-sm text-dimmed transition hover:text-primary focus-visible:outline-2 focus-visible:outline-primary', 'aria-label': texto, 'onClick': (e: Event) => e.stopPropagation() },
      [h(UIcon, { name: 'i-lucide-info', class: 'size-3.5' })]))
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

/** NOVO: o valor no ambiente, no formato das opções de escolha do en-admin. */
export function opcoesDeAmbiente(t: Textos): OpcaoDeEscolha[] {
  return [
    { value: 'on', label: t.ambiente.on, color: 'success', icon: 'i-lucide-toggle-right' },
    { value: 'off', label: t.ambiente.off, color: 'neutral', icon: 'i-lucide-power-off' },
  ]
}

/** NOVO: os níveis que podem mudar a flag (quem pode mudar). */
export function opcoesDeNiveis(t: Textos): OpcaoDeEscolha[] {
  return [
    { value: 'nenhum', label: t.niveis.nenhum, color: 'neutral', icon: 'i-lucide-lock' },
    { value: 'workspace', label: t.niveis.workspace, color: 'info', icon: 'i-lucide-building-2' },
    { value: 'usuario', label: t.niveis.usuario, color: 'warning', icon: 'i-lucide-user' },
    { value: 'ambos', label: t.niveis.ambos, color: 'primary', icon: 'i-lucide-layers' },
  ]
}

export const ICONES_DOS_NIVEIS = { ambiente: 'i-lucide-globe', workspace: 'i-lucide-building-2', usuario: 'i-lucide-user' } as const

/**
 * Os 3 níveis em ícones, na ordem da resolução; o nível que não muda a flag fica apagado. Cada ícone
 * diz no `aria-label` se muda ou não, para não depender da cor.
 */
export function iconesDosNiveis(t: Textos, niveis: Niveis) {
  const usa = { ambiente: true, workspace: niveis === 'workspace' || niveis === 'ambos', usuario: niveis === 'usuario' || niveis === 'ambos' }
  return h('span', { class: 'flex shrink-0 items-center gap-0.5' }, (['ambiente', 'workspace', 'usuario'] as const).flatMap((k, i) => [
    i ? h(UIcon, { 'name': 'i-lucide-chevron-right', 'class': 'size-3 text-dimmed', 'aria-hidden': 'true' }) : null,
    h(UIcon, {
      'name': ICONES_DOS_NIVEIS[k],
      'class': ['size-4', usa[k] ? 'text-primary' : 'text-dimmed opacity-50'],
      'aria-label': `${t.niveis.curto[k]}: ${usa[k] ? t.niveis.usa : t.niveis.naoUsa}`,
      'role': 'img',
    }),
  ]))
}

/** A frase do resultado das regras: o que o ambiente e a lista fazem e se o usuário escolhe. */
export function resumoDaRegra(t: Textos, f: Pick<Flag, 'ambiente' | 'porWorkspace' | 'porUsuario' | 'default_value'>, ligados: number, desligados: number) {
  const r = t.regras.resumo
  let base: string
  if (!f.porWorkspace) base = f.ambiente ? r.todosOn : r.todosOff
  else if (f.ambiente) base = desligados ? r.onMenos(desligados) : r.onSemDesligado
  else base = ligados ? r.soLigados(ligados) : r.offSemLigado
  const algumLigado = f.porWorkspace ? f.ambiente || ligados > 0 : f.ambiente
  if (!f.porUsuario) return `${base} ${f.porWorkspace ? r.usuarioNaoMuda : r.ninguemMuda}`
  if (!algumLigado) return `${base} ${r.usuarioSoOndeLigada}`
  return `${base} ${r.usuarioEscolhe} ${f.default_value ? r.inicioOn : r.inicioOff}`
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
