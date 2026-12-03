<script setup lang="ts">
/**
 * NOVO. Aba Funcionalidades da tela do workspace (RF112): as flags em que o workspace está na
 * lista e o estado de cada uma.
 *
 * Segue a aba Members de hoje, que reusa a tabela da lista com o filtro fixo do workspace. Além do
 * valor na lista, mostra quem pode mudar a flag, o valor no ambiente e o que vale para os membros
 * pela regra de resolução (sem o valor forçado de cada usuário): na flag que não muda por
 * workspace, a linha diz que a lista não vale; na que o usuário escolhe, diz com que valor começa.
 */
import type { TableColumn } from '@nuxt/ui'
import type { Textos } from './textos'
import { ajudaDaColuna, cabecalho, iconesDosNiveis, opcoesDeAmbiente } from './apoio'
import { niveisDe, useFlags, valeParaOsMembros } from './estado'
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
  const ambientes = opcoesDeAmbiente(t)
  return [
    {
      id: 'flag', accessorFn: l => l.flag.name, size: 230,
      header: ({ column }) => cabecalho(column, t.funcionalidades.col.flag, { ajuda: t.ajudas.funcionalidades.flag }),
      cell: ({ row }) => h('div', { class: 'flex min-w-0 items-center gap-2' }, [
        h(UIcon, { name: row.original.flag.icon, class: 'size-4 shrink-0 text-primary' }),
        h('div', { class: 'min-w-0' }, [
          h('p', { class: 'truncate font-medium text-highlighted' }, row.original.flag.name),
          h('p', { class: 'truncate font-mono text-xs text-muted' }, row.original.flag.key),
        ]),
      ]),
    },
    {
      id: 'niveis', accessorFn: l => niveisDe(l.flag), size: 150,
      header: ({ column }) => cabecalho(column, t.funcionalidades.col.niveis, { ajuda: t.ajudas.funcionalidades.niveis }),
      cell: ({ row }) => {
        const nv = niveisDe(row.original.flag)
        return h(UTooltip, { text: t.niveis[nv] }, () => h('span', { 'class': 'inline-flex', 'aria-label': t.niveis[nv] }, [iconesDosNiveis(t, nv)]))
      },
    },
    {
      id: 'noWorkspace', accessorFn: l => l.ligada, size: 140,
      header: ({ column }) => cabecalho(column, t.funcionalidades.col.noWorkspace, { ajuda: t.ajudas.funcionalidades.noWorkspace }),
      cell: ({ row }) => h(UBadge, {
        color: row.original.ligada ? 'success' : 'neutral', variant: 'subtle', size: 'sm',
        icon: row.original.ligada ? 'i-lucide-toggle-right' : 'i-lucide-toggle-left',
        label: row.original.ligada ? t.abaWs.ligada : t.abaWs.desligada,
      }),
    },
    {
      id: 'ambiente', accessorFn: l => l.flag.ambiente, size: 150,
      header: ({ column }) => cabecalho(column, t.funcionalidades.col.ambiente, { ajuda: t.ajudas.funcionalidades.ambiente }),
      cell: ({ row }) => {
        const o = ambientes.find(x => x.value === (row.original.flag.ambiente ? 'on' : 'off'))!
        return h(UBadge, { color: o.color, variant: 'subtle', size: 'sm', icon: o.icon, label: o.label })
      },
    },
    {
      id: 'vale', size: 260,
      header: () => h('span', { class: 'flex items-center gap-1' }, [
        t.funcionalidades.col.vale,
        ajudaDaColuna(t.funcionalidades.valeAjuda),
      ]),
      cell: ({ row }) => {
        const { valor, listaNaoVale } = valeParaOsMembros(row.original.flag, row.original.ligada)
        const icone = { on: 'i-lucide-circle-check', off: 'i-lucide-circle-minus', usuarioOn: 'i-lucide-user-check', usuarioOff: 'i-lucide-user' }[valor]
        return h('div', { class: 'flex flex-col items-start gap-0.5' }, [
          h('span', { class: ['flex items-center gap-1.5 text-sm', valor === 'off' ? 'text-muted' : 'text-success'] }, [
            h(UIcon, { name: icone, class: 'size-4 shrink-0' }),
            t.funcionalidades.vale[valor],
          ]),
          valor === 'usuarioOn' || valor === 'usuarioOff'
            ? h('span', { class: 'pl-5.5 text-xs text-muted' }, valor === 'usuarioOn' ? t.inicial.on : t.inicial.off)
            : null,
          listaNaoVale
            ? h('span', { class: 'flex items-center gap-1 text-xs text-warning' }, [
                h(UIcon, { name: 'i-lucide-triangle-alert', class: 'size-3.5 shrink-0' }),
                t.funcionalidades.listaNaoVale,
              ])
            : null,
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
