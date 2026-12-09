<script setup lang="ts">
/**
 * PROPOSTA. Configurações › E-mails › Domínios: a tela nova.
 *
 * Usa a mesma lista das outras telas de Configurações › E-mails (Caixas de E-mail, E-mails Enviados): ação do topo à
 * direita, cartão com ícone e título, colunas com Ações primeiro e o botão ▾, paginação embaixo. Assim o dev
 * reaproveita a lista que já existe, e quem administra encontra os controles no lugar de sempre.
 *
 * Colunas: Ações, Domínio, Estado, Caixas e Conferido em. Clicar no domínio abre o painel com os registros de DNS.
 * O vazio explica o que o domínio libera e tem o botão para adicionar o primeiro.
 */
import type { DropdownMenuItem, TableColumn } from '@nuxt/ui'
import type { Dominio, EstadoDoDominio } from './mocks'
import { caixas } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  dominios: Dominio[]
  estado: 'cheio' | 'vazio' | 'carregando' | 'erro'
  /** O id do domínio que está sendo verificado agora. */
  verificando: number | null
}>()

const emit = defineEmits<{
  adicionar: []
  abrir: [dominio: Dominio]
  verificar: [dominio: Dominio]
  excluir: [dominio: Dominio]
  recarregar: []
}>()

const lista = computed(() => props.estado === 'cheio' ? props.dominios : [])
const quando = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(d)
const caixasDo = (d: Dominio) => caixas.value.filter(c => c.dominioId === d.id).length

const corDo: Record<EstadoDoDominio, 'success' | 'warning' | 'error'> = { verificado: 'success', pendente: 'warning', falhou: 'error' }
const iconeDo: Record<EstadoDoDominio, string> = { verificado: 'i-lucide-circle-check', pendente: 'i-lucide-clock', falhou: 'i-lucide-circle-alert' }

const colunas = computed<TableColumn<Dominio>[]>(() => {
  const c = props.t.dominios.colunas
  return [
    { id: 'acoes', header: c.acoes },
    { accessorKey: 'dominio', header: c.dominio },
    { accessorKey: 'estado', header: c.estado },
    { id: 'caixas', header: c.caixas },
    { accessorKey: 'conferidoEm', header: c.conferidoEm },
  ]
})

const depois = (f: () => void) => () => { setTimeout(f, 160) }

function menuDo(d: Dominio): DropdownMenuItem[][] {
  const t = props.t.dominios
  return [
    [
      { label: t.verRegistros, icon: 'i-lucide-list', onSelect: depois(() => emit('abrir', d)) },
      { label: t.verificar, icon: 'i-lucide-refresh-cw', disabled: props.verificando === d.id, onSelect: () => emit('verificar', d) },
    ],
    [{ label: t.excluir, icon: 'i-lucide-trash-2', color: 'error', onSelect: depois(() => emit('excluir', d)) }],
  ]
}
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4 pb-20">
    <div class="flex justify-end">
      <UButton :label="t.dominios.adicionar" icon="i-lucide-plus" size="sm" class="transition-transform hover:-translate-y-0.5" @click="emit('adicionar')" />
    </div>

    <div class="rounded-md border border-default bg-default">
      <div class="flex items-center gap-2 border-b border-default px-2 py-2">
        <span class="flex size-7 items-center justify-center rounded bg-info/80 text-inverted"><UIcon name="i-lucide-globe" class="size-4" /></span>
        <div class="min-w-0 flex-1">
          <h1 class="text-sm font-semibold text-highlighted">{{ t.dominios.titulo }}</h1>
          <p class="text-xs text-muted">{{ t.dominios.descricao }}</p>
        </div>
      </div>
      <div class="flex items-center gap-1 px-1 py-2">
        <UButton icon="i-lucide-search" color="primary" variant="soft" size="xs" :aria-label="t.caixas.buscar" />
        <UButton icon="i-lucide-filter" color="primary" variant="soft" size="xs" :aria-label="t.caixas.filtrar" />
        <UButton class="ml-auto" icon="i-lucide-refresh-cw" color="primary" variant="soft" size="xs" :aria-label="t.caixas.atualizar" @click="emit('recarregar')" />
      </div>
    </div>

    <div class="rounded-md border border-default bg-default">
      <UTable
        :data="lista"
        :columns="colunas"
        :loading="estado === 'carregando'"
        :ui="{ th: 'py-2 text-xs font-medium text-highlighted', td: 'py-2 text-xs', tr: 'transition-colors hover:bg-elevated/30' }"
      >
        <template #acoes-cell="{ row }">
          <UDropdownMenu :items="menuDo(row.original)" :content="{ align: 'start' }">
            <UButton icon="i-lucide-chevron-down" color="neutral" variant="soft" size="xs" :aria-label="`${t.dominios.colunas.acoes}: ${row.original.dominio}`" />
          </UDropdownMenu>
        </template>
        <template #dominio-cell="{ row }">
          <UButton
            :label="row.original.dominio"
            icon="i-lucide-globe"
            color="neutral"
            variant="outline"
            size="xs"
            trailing-icon="i-lucide-panel-right-open"
            class="font-medium"
            @click="emit('abrir', row.original)"
          />
        </template>
        <template #estado-cell="{ row }">
          <UBadge
            :color="corDo[row.original.estado]"
            variant="subtle"
            size="sm"
            :icon="verificando === row.original.id ? 'i-lucide-loader-circle' : iconeDo[row.original.estado]"
            :ui="{ leadingIcon: verificando === row.original.id ? 'animate-spin' : '' }"
          >
            {{ t.dominios.estado[row.original.estado] }}
          </UBadge>
        </template>
        <template #caixas-cell="{ row }">{{ t.dominios.caixasN(caixasDo(row.original)) }}</template>
        <template #conferidoEm-cell="{ row }">{{ quando(row.original.conferidoEm) }}</template>
        <template #empty>
          <div v-if="estado === 'erro'" class="flex flex-col items-center gap-2 py-8 text-sm text-muted">
            <UIcon name="i-lucide-cloud-off" class="size-6 text-error" />
            {{ t.dominios.erro }}
            <UButton :label="t.dominios.tentarDeNovo" icon="i-lucide-rotate-cw" color="neutral" variant="outline" size="xs" @click="emit('recarregar')" />
          </div>
          <div v-else class="mx-auto flex max-w-md flex-col items-center gap-2 py-10 text-center">
            <UIcon name="i-lucide-globe" class="size-8 text-info" />
            <p class="text-sm font-semibold text-highlighted">{{ t.dominios.vazioTitulo }}</p>
            <p class="text-sm text-muted">{{ t.dominios.vazioTexto }}</p>
            <UButton class="mt-2" :label="t.dominios.adicionar" icon="i-lucide-plus" size="sm" @click="emit('adicionar')" />
          </div>
        </template>
      </UTable>
    </div>
  </div>
</template>
