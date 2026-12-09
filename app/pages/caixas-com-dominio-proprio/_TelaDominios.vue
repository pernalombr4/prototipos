<script setup lang="ts">
/**
 * PROPOSTA. Configurações › E-mails › Domínios: a lista.
 *
 * Usa a lista padrão das telas novas de Configurações (Integrações › Credenciais cadastradas no develop): título com
 * a descrição e "Como funciona" (o tour), a barra com a busca e "Adicionar domínio", a tabela padrão com a coluna
 * Ações em 1º, o menu ⋮ e o filtro em cada coluna (`_TabelaPadrao.vue`), e o rodapé com a paginação. Clicar no domínio abre a página dele (`_PaginaDoDominio.vue`).
 *
 * A coluna Configuração repete o contador da página do domínio ("2 de 4 etapas"), para quem administra ver, sem
 * abrir, o que falta em cada domínio.
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { Dominio, EstadoDoDominio } from './mocks'
import { caixas, etapasDo } from './mocks'
import type { Textos } from './textos'
import ComoFunciona from './_ComoFunciona.vue'
import BarraDaLista from './_BarraDaLista.vue'
import RodapeDaLista from './_RodapeDaLista.vue'
import TabelaPadrao from './_TabelaPadrao.vue'
import type { ColunaPadrao } from './_TabelaPadrao.vue'

const props = defineProps<{
  t: Textos
  dominios: Dominio[]
  estado: 'cheio' | 'vazio' | 'carregando' | 'erro'
  verificando: number | null
}>()

const emit = defineEmits<{
  adicionar: []
  abrir: [dominio: Dominio]
  verificar: [dominio: Dominio]
  copiar: [dominio: Dominio]
  excluir: [dominio: Dominio]
  recarregar: []
}>()

const busca = ref('')
const tourAberto = ref(false)

const lista = computed(() => {
  if (props.estado !== 'cheio') return []
  const q = busca.value.trim().toLowerCase()
  return props.dominios.filter(d => !q || d.dominio.includes(q))
})
const filtradas = ref(0)
const quando = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(d)
const caixasDo = (d: Dominio) => caixas.value.filter(c => c.dominioId === d.id).length
const dom = (row: Dominio) => row

const corDo: Record<EstadoDoDominio, 'success' | 'warning' | 'error'> = { verificado: 'success', pendente: 'warning', falhou: 'error' }
const iconeDo: Record<EstadoDoDominio, string> = { verificado: 'i-lucide-circle-check', pendente: 'i-lucide-clock', falhou: 'i-lucide-circle-alert' }

const colunas = computed<ColunaPadrao[]>(() => {
  const c = props.t.dominios.colunas
  const estados: EstadoDoDominio[] = ['verificado', 'pendente', 'falhou']
  const contagens = [...new Set(props.dominios.map(caixasDo))].sort((a, b) => a - b)
  return [
    { key: 'acoes', label: c.acoes },
    { key: 'dominio', label: c.dominio, ordenavel: true, filtro: 'texto' },
    { key: 'estado', label: c.estado, ordenavel: true, filtro: 'opcoes', opcoes: estados.map(e => ({ valor: e, rotulo: props.t.dominios.estado[e] })) },
    { key: 'etapas', label: props.t.dominiosR3.etapas, ordenavel: true, filtro: 'opcoes', opcoes: [1, 2, 3, 4].map(n => ({ valor: String(n), rotulo: props.t.dominiosR3.etapasN(n, 4) })) },
    { key: 'caixas', label: c.caixas, ordenavel: true, filtro: 'opcoes', opcoes: contagens.map(n => ({ valor: String(n), rotulo: props.t.dominios.caixasN(n) })) },
    { key: 'conferidoEm', label: c.conferidoEm, ordenavel: true, filtro: 'data' },
  ]
})

function valorDa(d: Dominio, key: string) {
  if (key === 'etapas') return String(etapasDo(d).feitas)
  if (key === 'caixas') return String(caixasDo(d))
  if (key === 'conferidoEm') return d.conferidoEm
  return String(d[key as keyof Dominio] ?? '')
}

const depois = (f: () => void) => () => { setTimeout(f, 160) }

function menuDo(d: Dominio): DropdownMenuItem[][] {
  const r = props.t.dominiosR3
  return [
    [
      { label: r.abrir, icon: 'i-lucide-panel-top-open', onSelect: depois(() => emit('abrir', d)) },
      { label: props.t.dominios.verificar, icon: 'i-lucide-refresh-cw', disabled: props.verificando === d.id, onSelect: () => emit('verificar', d) },
      { label: r.copiarRegistros, icon: 'i-lucide-copy', onSelect: () => emit('copiar', d) },
    ],
    [{ label: props.t.dominios.excluir, icon: 'i-lucide-trash-2', color: 'error', onSelect: depois(() => emit('excluir', d)) }],
  ]
}

const passosDoTour = computed(() => {
  const l = props.t.tour.lista
  return [
    { alvo: 'cabecalho', ...l[0]! },
    { alvo: 'criar', ...l[1]! },
    { alvo: 'tabela', ...l[2]! },
  ]
})
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4 pb-20">
    <header class="flex flex-wrap items-start gap-3" data-tour="cabecalho">
      <div class="min-w-0 flex-1">
        <h1 class="text-lg font-semibold text-highlighted">{{ t.dominios.titulo }}</h1>
        <p class="max-w-3xl text-sm text-muted">{{ t.dominiosR3.descricao }}</p>
      </div>
      <UButton :label="t.dominiosR3.comoFunciona" icon="i-lucide-circle-help" color="neutral" variant="ghost" size="sm" @click="tourAberto = true" />
    </header>

    <BarraDaLista v-model:busca="busca" :t="t" :placeholder="t.dominiosR3.buscar" :rotulo-criar="t.dominios.adicionar" @criar="emit('adicionar')" />

    <div data-tour="tabela">
      <div v-if="estado === 'erro'" class="flex flex-col items-center gap-2 rounded-md border border-default py-10 text-sm text-muted">
        <UIcon name="i-lucide-cloud-off" class="size-6 text-error" />
        {{ t.dominios.erro }}
        <UButton :label="t.dominios.tentarDeNovo" icon="i-lucide-rotate-cw" color="neutral" variant="outline" size="xs" @click="emit('recarregar')" />
      </div>
      <div v-else-if="estado === 'vazio'" class="mx-auto flex max-w-md flex-col items-center gap-2 rounded-md border border-dashed border-default py-10 text-center">
        <UIcon name="i-lucide-globe" class="size-8 text-info" />
        <p class="text-sm font-semibold text-highlighted">{{ t.dominios.vazioTitulo }}</p>
        <p class="px-6 text-sm text-muted">{{ t.dominiosR3.vazioTexto }}</p>
        <UButton class="mt-2" :label="t.dominios.adicionar" icon="i-lucide-plus" size="sm" @click="emit('adicionar')" />
      </div>
      <TabelaPadrao
        v-else
        :t="t"
        :colunas="colunas"
        :linhas="lista"
        :valor="valorDa"
        :carregando="estado === 'carregando'"
        :vazio="t.lista.nenhumResultado"
        @filtradas="n => filtradas = n"
      >
        <template #cell-acoes="{ row }">
          <UDropdownMenu :items="menuDo(dom(row))" :content="{ align: 'start' }">
            <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="`${t.dominios.colunas.acoes}: ${dom(row).dominio}`" />
          </UDropdownMenu>
        </template>
        <template #cell-dominio="{ row }">
          <button type="button" class="flex items-center gap-2 py-0.5 text-left" @click="emit('abrir', dom(row))">
            <UIcon name="i-lucide-globe" class="size-4 shrink-0 text-muted" />
            <span class="font-medium text-highlighted hover:underline">{{ dom(row).dominio }}</span>
          </button>
        </template>
        <template #cell-estado="{ row }">
          <UBadge
            :color="corDo[dom(row).estado]"
            variant="subtle"
            size="sm"
            :icon="verificando === dom(row).id ? 'i-lucide-loader-circle' : iconeDo[dom(row).estado]"
            :ui="{ leadingIcon: verificando === dom(row).id ? 'animate-spin' : '' }"
          >
            {{ t.dominios.estado[dom(row).estado] }}
          </UBadge>
        </template>
        <template #cell-etapas="{ row }">
          <span class="flex items-center gap-2">
            <UProgress :model-value="etapasDo(dom(row)).feitas" :max="etapasDo(dom(row)).total" size="xs" class="w-16" :color="etapasDo(dom(row)).feitas === etapasDo(dom(row)).total ? 'success' : 'warning'" />
            <span class="text-xs text-muted">{{ t.dominiosR3.etapasN(etapasDo(dom(row)).feitas, etapasDo(dom(row)).total) }}</span>
          </span>
        </template>
        <template #cell-caixas="{ row }">{{ t.dominios.caixasN(caixasDo(dom(row))) }}</template>
        <template #cell-conferidoEm="{ row }">{{ quando(dom(row).conferidoEm) }}</template>
      </TabelaPadrao>
    </div>

    <RodapeDaLista :t="t" :total="filtradas" />

    <ComoFunciona v-model:open="tourAberto" :t="t" :passos="passosDoTour" />
  </div>
</template>
