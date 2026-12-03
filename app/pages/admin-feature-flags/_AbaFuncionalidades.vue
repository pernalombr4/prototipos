<script setup lang="ts">
/**
 * NOVO. Aba Funcionalidades da tela do workspace (RF112): as flags em que o workspace está na
 * lista e o estado de cada uma.
 *
 * Segue a aba Members de hoje, que reusa a tabela da lista com o filtro fixo do workspace. Além do
 * estado no workspace, mostra o estado no ambiente e o que vale para os membros pela RN903 (sem o
 * valor forçado de cada usuário): com a flag desligada no ambiente, a linha diz "Desligada pelo
 * ambiente", mesmo que o workspace esteja ligado na lista.
 */
import type { TableColumn } from '@nuxt/ui'
import type { Textos } from './textos'
import { cabecalho, opcoesDeEstado, opcoesDePorte } from './apoio'
import { useFlags, valeParaOsMembros } from './estado'
import TabelaDoAdmin from './_TabelaDoAdmin.vue'

const props = defineProps<{ t: Textos, workspaceId: number, marcarNovo: boolean }>()
const emit = defineEmits<{ abrirFlag: [id: number] }>()

const { flagsDoWorkspace } = useFlags()
type Linha = ReturnType<typeof flagsDoWorkspace>[number]
const linhas = computed(() => flagsDoWorkspace(props.workspaceId))
const ordem = ref([{ id: 'flag', desc: false }])

const UBadge = resolveComponent('UBadge')
const UIcon = resolveComponent('UIcon')
const UTooltip = resolveComponent('UTooltip')

const columns = computed<TableColumn<Linha>[]>(() => {
  const t = props.t
  const estados = opcoesDeEstado(t)
  const portes = opcoesDePorte(t)
  return [
    {
      id: 'flag', accessorFn: l => l.flag.name, size: 300,
      header: ({ column }) => cabecalho(column, t.funcionalidades.col.flag),
      cell: ({ row }) => h('div', { class: 'flex min-w-0 items-center gap-2' }, [
        h(UIcon, { name: row.original.flag.icon, class: 'size-4 shrink-0 text-primary' }),
        h('div', { class: 'min-w-0' }, [
          h('p', { class: 'truncate font-medium text-highlighted' }, row.original.flag.name),
          h('p', { class: 'truncate font-mono text-xs text-muted' }, row.original.flag.key),
        ]),
      ]),
    },
    {
      id: 'porte', accessorFn: l => l.flag.porte, size: 110,
      header: ({ column }) => cabecalho(column, t.funcionalidades.col.porte),
      cell: ({ row }) => {
        const o = portes.find(x => x.value === row.original.flag.porte)!
        return h(UBadge, { color: o.color, variant: 'subtle', size: 'sm', label: o.label })
      },
    },
    {
      id: 'noWorkspace', accessorFn: l => l.ligada, size: 140,
      header: ({ column }) => cabecalho(column, t.funcionalidades.col.noWorkspace),
      cell: ({ row }) => h(UBadge, {
        color: row.original.ligada ? 'success' : 'neutral', variant: 'subtle', size: 'sm',
        icon: row.original.ligada ? 'i-lucide-toggle-right' : 'i-lucide-toggle-left',
        label: row.original.ligada ? t.abaWs.ligada : t.abaWs.desligada,
      }),
    },
    {
      id: 'ambiente', accessorFn: l => l.flag.estado, size: 190,
      header: ({ column }) => cabecalho(column, t.funcionalidades.col.ambiente),
      cell: ({ row }) => {
        const o = estados.find(x => x.value === row.original.flag.estado)!
        return h(UBadge, { color: o.color, variant: 'subtle', size: 'sm', icon: o.icon, label: o.label })
      },
    },
    {
      id: 'vale', size: 220,
      header: () => h('span', { class: 'flex items-center gap-1' }, [
        t.funcionalidades.col.vale,
        h(UTooltip, { text: t.funcionalidades.valeAjuda }, () => h(UIcon, { 'name': 'i-lucide-info', 'class': 'size-3.5 text-muted', 'aria-label': t.funcionalidades.valeAjuda })),
      ]),
      cell: ({ row }) => {
        const v = valeParaOsMembros(row.original.flag.estado, row.original.ligada)
        return h('span', {
          class: ['flex items-center gap-1.5 text-sm', v === 'on' ? 'text-success' : 'text-muted'],
        }, [
          h(UIcon, { name: v === 'on' ? 'i-lucide-circle-check' : 'i-lucide-circle-minus', class: 'size-4 shrink-0' }),
          t.funcionalidades.vale[v],
        ])
      },
    },
  ]
})
</script>

<template>
  <div class="space-y-4">
    <div>
      <h3 class="flex items-center gap-2 text-lg font-semibold text-highlighted">
        {{ t.funcionalidades.titulo }}
        <UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" />
      </h3>
      <p class="text-sm text-muted">
        {{ t.funcionalidades.explica }}
      </p>
    </div>
    <UEmpty
      v-if="!linhas.length"
      icon="i-lucide-toggle-left"
      :title="t.funcionalidades.vazioTitulo"
      :description="t.funcionalidades.vazioTexto"
      variant="naked"
      class="py-12"
    />
    <TabelaDoAdmin
      v-else
      v-model:ordem="ordem"
      :t="t"
      :columns="columns"
      :data="linhas"
      :mostrar-busca="false"
      :mostrar-data="false"
      :mostrar-rodape="false"
      dentro-de-aba
      @select="(l: Linha) => emit('abrirFlag', l.flagId)"
    />
  </div>
</template>
