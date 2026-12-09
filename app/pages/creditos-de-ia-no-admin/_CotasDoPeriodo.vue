<script setup lang="ts">
/**
 * NOVO. As cotas do período do workspace, com o que o back já calcula (en-plans, quotas por workspace:
 * incluído, usado, restante e o que acontece ao passar). Créditos de IA vem primeiro. O texto de cima diz
 * quando as cotas medidas voltam ao valor incluído: é a renovação da assinatura.
 *
 * Aparece na aba Plano do workspace e nos Detalhes da Assinatura.
 */
import type { TableColumn } from '@nuxt/ui'
import type { Textos } from './textos'
import type { LinhaDeCota } from './estado'
import { useCreditos } from './estado'
import { data, num } from './apoio'

const props = defineProps<{ t: Textos, workspaceId: number, estado: 'normal' | 'carregando' | 'erro' }>()
const emit = defineEmits<{ tentarDeNovo: [] }>()
const { cotas, assinaturaDoWorkspace } = useCreditos()

const tp = computed(() => props.t.plano)
const a = computed(() => assinaturaDoWorkspace(props.workspaceId))
const linhas = computed(() => cotas(props.workspaceId))
const vencida = computed(() => a.value ? a.value.current_period_end < new Date().toISOString() : false)

const n = (v: number) => num(v, props.t.locale)

const columns = computed<TableColumn<LinhaDeCota>[]>(() => [
  {
    accessorKey: 'nome', header: tp.value.col.produto,
    cell: ({ row }) => h('div', { class: 'min-w-0' }, [
      h('p', { class: ['text-sm', row.original.produto === 'ai_credits' ? 'font-semibold text-highlighted' : 'text-highlighted'] }, row.original.nome),
      h('code', { class: 'text-[11px] text-muted' }, row.original.produto),
    ]),
  },
  {
    id: 'uso', header: tp.value.col.uso,
    cell: ({ row }) => {
      const l = row.original
      const pct = Math.min(100, Math.round((l.usado / Math.max(l.incluido, 1)) * 100))
      const cor = l.excedente > 0 ? (l.comoAcaba === 'bloqueia' ? 'error' : 'warning') : pct >= 80 ? 'warning' : 'primary'
      return h('div', { class: 'w-56 space-y-1' }, [
        h('p', { class: 'text-sm text-toned' }, tp.value.de(n(l.usado), n(l.incluido))),
        h(resolveComponent('UProgress'), { 'modelValue': pct, 'color': cor, 'size': 'sm', 'aria-label': `${l.nome}: ${pct}%` }),
        l.recorrente ? h('p', { class: 'text-xs text-muted' }, tp.value.agora) : null,
      ])
    },
  },
  {
    id: 'restante', header: tp.value.col.restante,
    cell: ({ row }) => row.original.excedente > 0
      ? h('span', { class: 'text-sm font-medium text-warning-700 dark:text-warning-300' }, tp.value.excedente(n(row.original.excedente)))
      : h('span', { class: 'text-sm text-toned' }, n(row.original.restante)),
  },
  {
    id: 'acaba', header: tp.value.col.aoAcabar,
    cell: ({ row }) => row.original.comoAcaba === 'bloqueia'
      ? h('span', { class: 'flex items-center gap-1.5 text-sm text-toned' }, [h(resolveComponent('UIcon'), { name: 'i-lucide-octagon-x', class: 'size-4 text-error' }), tp.value.bloqueia])
      : h('span', { class: 'flex items-center gap-1.5 whitespace-normal text-sm text-toned' }, [h(resolveComponent('UIcon'), { name: 'i-lucide-wallet', class: 'size-4 shrink-0 text-muted' }), tp.value.cobra(n(row.original.precoExcedente ?? 0), (row.original.precoExcedente ?? 0) === 1)]),
  },
])
</script>

<template>
  <section v-if="a" class="space-y-3">
    <div>
      <h3 class="text-sm font-semibold text-highlighted">
        {{ tp.cotas }}
      </h3>
      <p v-if="!vencida" class="text-sm text-muted">
        {{ tp.cotasTexto(data(a.current_period_end, t.locale)) }}
      </p>
    </div>
    <UAlert
      v-if="vencida"
      color="warning"
      variant="subtle"
      icon="i-lucide-triangle-alert"
      :description="tp.cotasTextoVencida(data(a.current_period_end, t.locale))"
    />
    <UAlert
      v-if="estado === 'erro'"
      color="error"
      variant="subtle"
      icon="i-lucide-triangle-alert"
      :title="tp.erroTitulo"
      :description="tp.erroTexto"
      :actions="[{ label: t.tabela.tentarDeNovo, color: 'error', variant: 'outline', onClick: () => emit('tentarDeNovo') }]"
    />
    <UTable
      v-else
      :columns="columns"
      :data="estado === 'carregando' ? [] : linhas"
      :loading="estado === 'carregando'"
      :ui="{
        base: 'border-separate border-spacing-0',
        thead: '[&>tr]:bg-elevated/30 [&>tr]:after:content-none',
        th: 'py-2 first:rounded-l-lg last:rounded-r-lg border-y border-default first:border-l last:border-r',
        td: 'border-b border-default align-top',
        tbody: '[&>tr]:last:[&>td]:border-b-0',
      }"
    >
      <template v-if="estado === 'carregando'" #loading>
        <div class="space-y-3 p-4">
          <USkeleton v-for="i in 5" :key="i" class="h-8 w-full" />
        </div>
      </template>
    </UTable>
  </section>
</template>
