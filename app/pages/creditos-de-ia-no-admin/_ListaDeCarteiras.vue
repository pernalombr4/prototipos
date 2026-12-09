<script setup lang="ts">
/**
 * Lista de carteiras do admin (/a/financial/wallets, entity/wallets/view/many/Table.vue, develop,
 * 2026-12-09): colunas ID, User, Reference, Workspaces, Balance e Created, como hoje.
 *
 * O que muda: na coluna Balance, a carteira em uso ilimitado mostra o símbolo de infinito e "Ilimitado"
 * no lugar do número.
 */
import type { TableColumn } from '@nuxt/ui'
import type { Textos } from './textos'
import type { Carteira } from './mocks'
import { workspaces } from './mocks'
import { useCreditos } from './estado'
import { cabecalho, data } from './apoio'
import TabelaDoAdmin from './_TabelaDoAdmin.vue'

const props = defineProps<{ t: Textos }>()
const emit = defineEmits<{ abrir: [id: number] }>()
const { carteiras } = useCreditos()

const busca = ref('')
const ordem = ref([{ id: 'id', desc: true }])
const filtradas = computed(() => {
  const q = busca.value.trim().toLowerCase()
  if (!q) return carteiras.value
  return carteiras.value.filter(c => `${c.dono.nome} ${c.dono.email} ${c.reference}`.toLowerCase().includes(q))
})

const iniciais = (nome: string) => nome.split(' ').filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase()

const columns = computed<TableColumn<Carteira>[]>(() => {
  const c = props.t.carteira.col
  return [
    { accessorKey: 'id', header: ({ column }) => cabecalho(column, c.id), meta: { rotulo: c.id }, cell: ({ row }) => h('span', { class: 'text-muted' }, `#${row.original.id}`) },
    {
      id: 'user', header: ({ column }) => cabecalho(column, c.user), meta: { rotulo: c.user },
      cell: ({ row }) => h('div', { class: 'flex items-center gap-2' }, [
        h('span', { class: 'flex size-7 shrink-0 items-center justify-center rounded-full bg-success/10 text-xs font-medium text-success' }, iniciais(row.original.dono.nome)),
        h('div', { class: 'min-w-0' }, [
          h('p', { class: 'truncate text-sm text-highlighted' }, row.original.dono.nome),
          h('p', { class: 'truncate text-xs text-muted' }, row.original.dono.email),
        ]),
      ]),
    },
    { accessorKey: 'reference', header: ({ column }) => cabecalho(column, c.reference), meta: { rotulo: c.reference }, cell: ({ row }) => h('span', { class: 'truncate text-sm text-toned' }, row.original.reference) },
    {
      id: 'workspaces', header: c.workspaces, meta: { rotulo: c.workspaces },
      cell: ({ row }) => row.original.workspaces.length
        ? h('div', { class: 'flex -space-x-1' }, row.original.workspaces.map(id => h('span', { class: 'flex size-6 items-center justify-center rounded-full bg-elevated text-[10px] font-medium text-toned ring-1 ring-default', title: workspaces.find(w => w.id === id)?.name }, workspaces.find(w => w.id === id)?.name[0])))
        : h('span', { class: 'text-muted' }, '-'),
    },
    {
      accessorKey: 'balance', header: ({ column }) => cabecalho(column, c.balance), meta: { rotulo: c.balance },
      cell: ({ row }) => row.original.modo === 'ilimitado'
        ? h('span', { class: 'flex items-center gap-1.5 font-medium text-primary-700 dark:text-primary-400', title: props.t.modo.ilimitado }, [
            h('span', { 'class': 'text-lg leading-none', 'aria-hidden': 'true' }, '∞'),
            h('span', props.t.modo.selo),
          ])
        : h('span', { class: 'font-medium' }, Number(row.original.balance ?? 0).toFixed(2)),
    },
    { accessorKey: 'created_at', header: ({ column }) => cabecalho(column, c.created), meta: { rotulo: c.created }, cell: ({ row }) => h('span', { class: 'text-sm text-toned' }, data(row.original.created_at, props.t.locale)) },
  ]
})
</script>

<template>
  <TabelaDoAdmin
    v-model:busca="busca"
    v-model:ordem="ordem"
    :t="t"
    :columns="columns"
    :data="filtradas"
    :busca-ph="t.carteira.buscar"
    :mostrar-data="false"
    @select="(row) => emit('abrir', row.id)"
  >
    <template #barra-esquerda>
      <UButton :label="t.tabela.periodo" icon="i-lucide-arrow-right-left" size="xs" color="neutral" variant="ghost" />
    </template>
  </TabelaDoAdmin>
</template>
