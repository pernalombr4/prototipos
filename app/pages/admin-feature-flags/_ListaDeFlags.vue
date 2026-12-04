<script setup lang="ts">
/**
 * Lista de flags (Product › Features).
 *
 * Igual a hoje: barra da tabela, colunas ID, Nome (ícone, nome e chave), Status, Risco e Criado em,
 * clique na linha abrindo a gaveta da flag e clique direito com "Ir para a Feature" e "Detalhes da
 * Feature" (entity/features/view/many/Table.vue, develop, 2026-12-02).
 *
 * O que muda:
 * - saem as colunas Habilitada e Oculta, porque os 2 campos saem da flag (RF101);
 * - entram Porte (badge de escolha e filtro de coluna, como as outras escolhas do admin), Valor no
 *   ambiente (badge e filtro, RF404), Quem pode mudar (os 3 níveis em
 *   ícones, com o nome, e filtro) e Workspaces (rodada 6: os ícones dos workspaces da lista, com "+N"
 *   e o popover da lista inteira; apagados com alerta quando a flag não muda por workspace);
 * - rodada 5: "Sai do código" (o prazo; em amarelo quando venceu; "Fora do código" quando a chave já
 *   saiu), com filtro que começa escondendo as flags fora do código;
 * - rodada 9: o Tipo sai de baixo do prazo e ganha coluna própria, com filtro; a data de virada sai de
 *   baixo do selo do ambiente e vai para o tooltip dele, com o relógio no selo como sinal.
 */
import type { TableColumn, ContextMenuItem } from '@nuxt/ui'
import type { Textos } from './textos'
import type { Flag } from './mocks'
import TabelaDoAdmin from './_TabelaDoAdmin.vue'
import FiltroDeColuna from './_FiltroDeColuna.vue'
import WorkspacesDaFlag from './_WorkspacesDaFlag.vue'
import { cabecalho, data, iconesDosNiveis, opcoesDeAmbiente, opcoesDeNiveis, opcoesDePorte } from './apoio'
import { hoje, niveisDe, situacaoNoCodigo, useFlags } from './estado'
import type { SituacaoNoCodigo } from './estado'

const props = defineProps<{ t: Textos, marcarNovo: boolean, estadoLista: 'normal' | 'carregando' | 'vazio' | 'erro' }>()
const emit = defineEmits<{ abrir: [id: number], irPara: [id: number] }>()

const { flags, lista } = useFlags()

const busca = ref('')
const filtroPorte = ref<string[]>()
const filtroAmbiente = ref<string>()
const filtroNiveis = ref<string[]>()
const filtroTipo = ref<string[]>()
/* As flags fora do código começam escondidas: o filtro abre marcado em "No código" e "Prazo vencido". */
const dia = hoje()
const filtroCodigo = ref<string[] | undefined>(['noCodigo', 'vencida'])
const grupoNoCodigo: Record<SituacaoNoCodigo, string> = { fora: 'fora', vencida: 'vencida', prazo: 'noCodigo', semPrazo: 'noCodigo', operacao: 'noCodigo' }
const ordem = ref([{ id: 'created_at', desc: true }])

type Linha = Flag & { qtdWs: number, niveis: string, codigo: SituacaoNoCodigo }

const linhas = computed<Linha[]>(() => {
  if (props.estadoLista !== 'normal') return []
  const q = busca.value.trim().toLowerCase()
  return flags.value
    .map(f => ({ ...f, qtdWs: lista.value.filter(l => l.flagId === f.id).length, niveis: niveisDe(f), codigo: situacaoNoCodigo(f, dia) }))
    .filter(f => !q || f.name.toLowerCase().includes(q) || f.key.includes(q))
    .filter(f => !filtroPorte.value?.length || filtroPorte.value.includes(f.porte))
    .filter(f => !filtroAmbiente.value || (f.ambiente ? 'on' : 'off') === filtroAmbiente.value)
    .filter(f => !filtroNiveis.value?.length || filtroNiveis.value.includes(f.niveis))
    .filter(f => !filtroTipo.value?.length || filtroTipo.value.includes(f.tipo))
    .filter(f => !filtroCodigo.value?.length || filtroCodigo.value.includes(grupoNoCodigo[f.codigo]))
})

const UBadge = resolveComponent('UBadge')
const UIcon = resolveComponent('UIcon')
const UTooltip = resolveComponent('UTooltip')

function badge(opcoes: { value: string, label: string, color: any, icon?: string }[], valor: string) {
  const o = opcoes.find(x => x.value === valor)
  return h(UBadge, { color: o?.color ?? 'neutral', variant: 'subtle', size: 'sm', icon: o?.icon, label: o?.label ?? '-' })
}

const novo = computed(() => props.marcarNovo ? props.t.casca.novo : false)

const columns = computed<TableColumn<Linha>[]>(() => {
  const t = props.t
  const ambientes = opcoesDeAmbiente(t)
  const niveis = opcoesDeNiveis(t)
  const portes = opcoesDePorte(t)
  const codigos = [
    { value: 'noCodigo', label: t.codigo.filtro.noCodigo, color: 'neutral' as const, icon: 'i-lucide-code' },
    { value: 'vencida', label: t.codigo.filtro.vencida, color: 'warning' as const, icon: 'i-lucide-triangle-alert' },
    { value: 'fora', label: t.codigo.filtro.fora, color: 'neutral' as const, icon: 'i-lucide-archive' },
  ]
  const tipos = (['lancamento', 'exigeAcao', 'beta', 'operacao'] as const).map(v => ({ value: v, label: t.tipo.opcoes[v].label, color: 'neutral' as const }))
  const dataCurta = (d: string) => data(`${d}T12:00`, t.locale)
  return [
    {
      accessorKey: 'id', meta: { rotulo: 'ID' }, size: 80,
      header: ({ column }) => cabecalho(column, 'ID', { ajuda: t.ajudas.lista.id }),
      cell: ({ row }) => h('span', { class: 'font-mono text-xs text-muted' }, `#${row.original.id}`),
    },
    {
      accessorKey: 'name', meta: { rotulo: t.feature.attr.nome }, size: 330,
      header: ({ column }) => cabecalho(column, t.feature.attr.nome, { ajuda: t.ajudas.lista.nome }),
      cell: ({ row }) => h('div', { class: 'flex items-center gap-2 min-w-0' }, [
        h(UIcon, { name: row.original.icon, class: 'size-4 shrink-0 text-primary' }),
        h('div', { class: 'min-w-0 truncate' }, [
          h('span', { class: 'font-medium text-highlighted' }, row.original.name),
          h('span', { class: 'ml-2 font-mono text-xs text-muted' }, row.original.key),
        ]),
      ]),
    },
    {
      accessorKey: 'porte', meta: { rotulo: t.porte.titulo }, size: 120,
      header: ({ column }) => cabecalho(column, t.porte.titulo, {
        ajuda: t.ajudas.lista.porte,
        novo: novo.value,
        filtro: h(FiltroDeColuna, { 'opcoes': portes, 'todos': t.tabela.todos, 'rotulo': t.porte.titulo, 'multiplo': true, 'modelValue': filtroPorte.value, 'onUpdate:modelValue': (v: string | string[] | undefined) => { filtroPorte.value = v as string[] | undefined } }),
      }),
      sortingFn: (a, b) => ['small', 'medium', 'large'].indexOf(a.original.porte) - ['small', 'medium', 'large'].indexOf(b.original.porte),
      cell: ({ row }) => badge(portes, row.original.porte),
    },
    {
      accessorKey: 'status', meta: { rotulo: t.feature.attr.status }, size: 110,
      header: ({ column }) => cabecalho(column, t.feature.attr.status, { ajuda: t.ajudas.lista.status }),
      cell: ({ row }) => h(UBadge, { color: ({ alpha: 'warning', beta: 'info', experimental: 'error', stable: 'success' } as const)[row.original.status], variant: 'subtle', size: 'sm', label: t.feature.status[row.original.status] }),
    },
    {
      accessorKey: 'risk', meta: { rotulo: t.feature.attr.risco }, size: 100,
      header: ({ column }) => cabecalho(column, t.feature.attr.risco, { ajuda: t.ajudas.lista.risco }),
      cell: ({ row }) => h(UBadge, { color: ({ low: 'success', medium: 'warning', high: 'error' } as const)[row.original.risk], variant: 'subtle', size: 'sm', label: t.feature.risco[row.original.risk] }),
    },
    {
      accessorKey: 'ambiente', meta: { rotulo: t.lista.col.ambiente }, size: 170,
      header: ({ column }) => cabecalho(column, t.lista.col.ambiente, {
        ajuda: t.ajudas.lista.ambiente,
        novo: novo.value,
        filtro: h(FiltroDeColuna, { 'opcoes': ambientes, 'todos': t.tabela.todos, 'rotulo': t.lista.col.ambiente, 'modelValue': filtroAmbiente.value, 'onUpdate:modelValue': (v: string | string[] | undefined) => { filtroAmbiente.value = v as string | undefined } }),
      }),
      /* Rodada 9: a data de virada vai para o tooltip do selo; o relógio no selo avisa que ela existe. */
      cell: ({ row }) => {
        const f = row.original
        if (!f.virada || f.ambiente) return badge(ambientes, f.ambiente ? 'on' : 'off')
        const o = ambientes.find(x => x.value === 'off')!
        const quando = t.virada.naLinha(data(f.virada, t.locale, true))
        return h(UTooltip, { text: quando }, () => h('span', { 'tabindex': 0, 'class': 'inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-primary', 'aria-label': `${o.label}. ${quando}` }, [
          h(UBadge, { color: o.color, variant: 'subtle', size: 'sm', icon: o.icon, trailingIcon: 'i-lucide-calendar-clock', label: o.label }),
        ]))
      },
    },
    {
      accessorKey: 'niveis', meta: { rotulo: t.lista.col.niveis }, size: 260,
      header: ({ column }) => cabecalho(column, t.lista.col.niveis, {
        ajuda: t.ajudas.lista.niveis,
        novo: novo.value,
        filtro: h(FiltroDeColuna, { 'opcoes': niveis, 'todos': t.tabela.todos, 'rotulo': t.lista.col.niveis, 'multiplo': true, 'modelValue': filtroNiveis.value, 'onUpdate:modelValue': (v: string | string[] | undefined) => { filtroNiveis.value = v as string[] | undefined } }),
      }),
      sortingFn: (a, b) => ['nenhum', 'workspace', 'usuario', 'ambos'].indexOf(a.original.niveis) - ['nenhum', 'workspace', 'usuario', 'ambos'].indexOf(b.original.niveis),
      cell: ({ row }) => h('div', { class: 'flex items-center gap-2' }, [
        iconesDosNiveis(t, row.original.niveis as any),
        h('span', { class: 'truncate text-sm text-toned' }, t.niveis[row.original.niveis as 'nenhum']),
      ]),
    },
    {
      accessorKey: 'qtdWs', meta: { rotulo: t.abaWs.titulo }, size: 190,
      header: ({ column }) => cabecalho(column, t.abaWs.titulo, { novo: novo.value, ajuda: t.ajudas.lista.workspaces }),
      cell: ({ row }) => h(WorkspacesDaFlag, { t, flagId: row.original.id, vale: row.original.porWorkspace }),
    },
    {
      accessorKey: 'tipo', meta: { rotulo: t.tipo.titulo }, size: 200,
      header: ({ column }) => cabecalho(column, t.tipo.titulo, {
        ajuda: t.ajudas.lista.tipo,
        novo: novo.value,
        filtro: h(FiltroDeColuna, { 'opcoes': tipos, 'todos': t.tabela.todos, 'rotulo': t.tipo.titulo, 'multiplo': true, 'modelValue': filtroTipo.value, 'onUpdate:modelValue': (v: string | string[] | undefined) => { filtroTipo.value = v as string[] | undefined } }),
      }),
      cell: ({ row }) => h('span', { class: 'text-sm text-toned' }, t.tipo.opcoes[row.original.tipo].label),
    },
    {
      accessorKey: 'codigo', meta: { rotulo: t.codigo.col }, size: 210,
      header: ({ column }) => cabecalho(column, t.codigo.col, {
        ajuda: t.ajudas.lista.codigo,
        novo: novo.value,
        filtro: h(FiltroDeColuna, { 'opcoes': codigos, 'todos': t.tabela.todos, 'rotulo': t.codigo.col, 'multiplo': true, 'modelValue': filtroCodigo.value, 'onUpdate:modelValue': (v: string | string[] | undefined) => { filtroCodigo.value = v as string[] | undefined } }),
      }),
      sortingFn: (a, b) => (a.original.foraDoCodigoEm ?? a.original.sairDoCodigoAte ?? '9999').localeCompare(b.original.foraDoCodigoEm ?? b.original.sairDoCodigoAte ?? '9999'),
      cell: ({ row }) => {
        const f = row.original
        const linha = (icone: string, classe: string, texto: string) => h('span', { class: ['flex items-center gap-1 text-sm', classe] }, [h(UIcon, { name: icone, class: 'size-3.5 shrink-0' }), texto])
        const principal = {
          fora: () => linha('i-lucide-archive', 'text-muted', t.codigo.fora(dataCurta(f.foraDoCodigoEm!))),
          vencida: () => linha('i-lucide-triangle-alert', 'text-warning', t.codigo.vencida(dataCurta(f.sairDoCodigoAte!))),
          prazo: () => h('span', { class: 'text-sm text-toned' }, t.codigo.prazo(dataCurta(f.sairDoCodigoAte!))),
          semPrazo: () => h('span', { class: 'text-sm text-dimmed' }, t.codigo.semPrazo),
          operacao: () => h('span', { class: 'text-sm text-dimmed' }, t.codigo.operacao),
        }[f.codigo]()
        return principal
      },
    },
    {
      accessorKey: 'created_at', meta: { rotulo: t.feature.attr.criadoEm }, size: 140,
      header: ({ column }) => cabecalho(column, t.feature.attr.criadoEm, { ajuda: t.ajudas.lista.criadoEm }),
      cell: ({ row }) => h(UTooltip, { text: data(row.original.created_at, t.locale, true) }, () => h('span', { class: 'flex items-center gap-1 text-sm text-muted' }, [
        data(row.original.created_at, t.locale),
        h(UIcon, { name: 'i-lucide-info', class: 'size-3.5' }),
      ])),
    },
  ]
})

const alvo = ref<number>()
const menu = computed<ContextMenuItem[][]>(() => alvo.value === undefined
  ? [[]]
  : [[
      { label: props.t.tabela.irPara, icon: 'i-lucide-external-link', onSelect: () => emit('irPara', alvo.value!) },
      { label: props.t.tabela.detalhes, icon: 'i-lucide-eye', onSelect: () => emit('abrir', alvo.value!) },
    ]])
</script>

<template>
  <div>
    <UAlert
      v-if="estadoLista === 'erro'"
      class="m-4"
      color="error"
      variant="subtle"
      icon="i-lucide-circle-alert"
      :title="t.tabela.erroTitulo"
      :description="t.tabela.erroTexto"
      :actions="[{ label: t.tabela.tentarDeNovo, color: 'error', variant: 'outline', icon: 'i-lucide-rotate-ccw' }]"
    />
    <UContextMenu :items="menu">
      <TabelaDoAdmin
        v-model:busca="busca"
        v-model:ordem="ordem"
        :t="t"
        :columns="columns"
        :data="linhas"
        :loading="estadoLista === 'carregando'"
        :busca-ph="t.tabela.buscarFeatures"
        :vazio="t.feature.vazio"
        @select="(f: Linha) => emit('abrir', f.id)"
        @contexto="(f: Linha) => alvo = f.id"
      />
    </UContextMenu>
  </div>
</template>
