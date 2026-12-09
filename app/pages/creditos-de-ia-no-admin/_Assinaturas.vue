<script setup lang="ts">
/**
 * Assinaturas (/a/subscriptions; entity/subscriptions, develop, 2026-12-09): colunas ID, Workspace,
 * Plano, Status, Próx. renovação, Plano pendente e Criado, como hoje.
 *
 * O que muda: o botão "Renovar vencidas agora", que roda a renovação que o sistema já faz uma vez por dia
 * (o back tem a rota; o admin tem a função, sem tela).
 */
import type { TableColumn } from '@nuxt/ui'
import type { Textos } from './textos'
import type { Assinatura } from './mocks'
import { useCreditos } from './estado'
import { cabecalho, data } from './apoio'
import TabelaDoAdmin from './_TabelaDoAdmin.vue'
import Confirmacao from './_Confirmacao.vue'

const props = defineProps<{ t: Textos }>()
const emit = defineEmits<{ abrir: [id: number] }>()
const { assinaturas, workspace, plano, vencidasSemStripe, renovarVencidas } = useCreditos()
const toast = useToast()
const ta = computed(() => props.t.assinatura)

const busca = ref('')
const ordem = ref([{ id: 'id', desc: true }])
const filtradas = computed(() => {
  const q = busca.value.trim().toLowerCase()
  return assinaturas.value.filter(a => !q || (workspace(a.workspace)?.name ?? '').toLowerCase().includes(q))
})

const corDoStatus = { active: 'success', past_due: 'warning', canceled: 'neutral', terminated: 'neutral' } as const

const columns = computed<TableColumn<Assinatura>[]>(() => {
  const c = ta.value.col
  const UBadge = resolveComponent('UBadge')
  return [
    { accessorKey: 'id', header: ({ column }) => cabecalho(column, c.id), meta: { rotulo: c.id }, cell: ({ row }) => h('span', { class: 'text-muted' }, `#${row.original.id}`) },
    { id: 'workspace', header: c.workspace, meta: { rotulo: c.workspace }, cell: ({ row }) => h('span', { class: 'text-sm text-highlighted' }, workspace(row.original.workspace)?.name) },
    { id: 'plano', header: c.plano, meta: { rotulo: c.plano }, cell: ({ row }) => h(UBadge, { label: plano(row.original.plano)!.name, variant: 'subtle', size: 'sm' }) },
    { accessorKey: 'status', header: ({ column }) => cabecalho(column, c.status), meta: { rotulo: c.status }, cell: ({ row }) => h(UBadge, { label: props.t.plano.statusOpcoes[row.original.status], color: corDoStatus[row.original.status], variant: 'subtle', size: 'sm' }) },
    {
      accessorKey: 'current_period_end', header: ({ column }) => cabecalho(column, c.renovacao), meta: { rotulo: c.renovacao },
      cell: ({ row }) => h('span', { class: row.original.current_period_end < new Date().toISOString() ? 'text-sm text-warning-700 dark:text-warning-300' : 'text-sm text-toned' }, data(row.original.current_period_end, props.t.locale)),
    },
    { id: 'pendente', header: c.pendente, meta: { rotulo: c.pendente }, cell: ({ row }) => row.original.planoPendente ? h(UBadge, { label: plano(row.original.planoPendente)!.name, color: 'warning', variant: 'subtle', size: 'sm' }) : h('span', { class: 'text-muted' }, '-') },
    { accessorKey: 'created_at', header: ({ column }) => cabecalho(column, c.criado), meta: { rotulo: c.criado }, cell: ({ row }) => h('span', { class: 'text-sm text-toned' }, data(row.original.created_at, props.t.locale)) },
  ]
})

const confirmar = ref(false)
const vencidas = computed(() => vencidasSemStripe())
function renovar() {
  const n = renovarVencidas()
  toast.add({ title: ta.value.renovadas(n), color: 'success', icon: 'i-lucide-refresh-cw' })
}
</script>

<template>
  <div>
    <TabelaDoAdmin
      v-model:busca="busca"
      v-model:ordem="ordem"
      :t="t"
      :columns="columns"
      :data="filtradas"
      :busca-ph="ta.buscar"
      :mostrar-data="false"
      @select="(row) => emit('abrir', row.id)"
    >
      <template #barra-direita>
        <UButton :label="ta.renovar" icon="i-lucide-refresh-cw" size="sm" color="neutral" variant="outline" @click="confirmar = true" />
      </template>
    </TabelaDoAdmin>

    <Confirmacao
      v-model:open="confirmar"
      :titulo="ta.renovarTitulo"
      :texto="vencidas.length ? ta.renovarTexto(vencidas.length) : ta.renovarNenhuma"
      :itens="vencidas.map(a => `${workspace(a.workspace)?.name} · ${plano(a.planoPendente ?? a.plano)!.name}`)"
      :detalhe="ta.renovarDetalhe"
      :confirmar="ta.renovarConfirmar"
      :cancelar="t.tabela.cancelar"
      @confirmado="renovar"
    />
  </div>
</template>
