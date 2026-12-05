<script setup lang="ts">
/**
 * A lista de Spaceflows (Configurações › Dados › Spaceflows), sobre o `EnTable`.
 *
 * ⚠️ NADA AQUI É PROPOSTA. Cópia do develop (print dev-01, 2026-12-05): "Configurações do Spaceflows", "Buscar
 * workflows...", colunas, "+ Novo Workflow", a tabela e o rodapé "Mostrando 1 a N de N resultados" com 25 por página.
 * O que muda vem depois do clique em "Novo Workflow" (o modal) e no selo Desligado do fluxo que nasce sem ativar.
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { Textos } from './textos'
import type { fluxosDoWorkspace } from './mocks'

const props = defineProps<{ t: Textos, fluxos: typeof fluxosDoWorkspace }>()
const emit = defineEmits<{ novo: [], abrir: [id: number] }>()
const idioma = useIdioma()

const l = computed(() => props.t.lista)
const colunas = computed<EnTableColumn[]>(() => [
  { key: 'acoes', label: l.value.colunas.acoes, align: 'center' },
  { key: 'nome', label: l.value.colunas.nome, sortable: true },
  { key: 'descricao', label: l.value.colunas.descricao, sortable: true },
  { key: 'status', label: l.value.colunas.status, sortable: true },
  { key: 'versao', label: l.value.colunas.versao },
  { key: 'gatilho', label: l.value.colunas.gatilho },
  { key: 'criado', label: l.value.colunas.criadoEm, sortable: true },
])
const busca = ref('')
const linhas = computed(() => props.fluxos
  .filter(f => !busca.value.trim() || f.nome.toLowerCase().includes(busca.value.trim().toLowerCase()))
  .map(f => ({ ...f })))
const menu = (id: number) => [[
  { label: l.value.editar, icon: 'i-lucide-pencil', onSelect: () => emit('abrir', id) },
  { label: l.value.duplicar, icon: 'i-lucide-copy' },
  { label: l.value.excluir, icon: 'i-lucide-trash-2', color: 'error' as const },
]]
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <h1 class="flex items-center gap-2 px-5 pb-3 pt-4 text-xl font-semibold text-highlighted">
      <UIcon name="i-lucide-settings" class="size-5" />{{ l.titulo }}
    </h1>
    <div class="flex items-center gap-2 border-y border-default px-4 py-2.5">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="l.buscar" variant="none" size="sm" class="w-72" :aria-label="l.buscar" />
      <UButton icon="i-lucide-columns-2" color="neutral" variant="ghost" size="sm" class="ml-auto" :aria-label="l.mostrarColunas" />
      <UButton icon="i-lucide-plus" :label="l.novo" size="sm" class="transition-transform hover:-translate-y-0.5" @click="emit('novo')" />
      <UButton icon="i-lucide-chevron-up" color="neutral" variant="ghost" size="sm" :aria-label="l.recolher" />
    </div>

    <div class="min-h-0 flex-1 overflow-auto">
      <EnTable :columns="colunas" :rows="linhas" selectable :locale="idioma" @row-click="(r) => emit('abrir', (r as { id: number }).id)">
        <template #cell-acoes="{ row }">
          <span @click.stop>
            <UDropdownMenu :items="menu((row as { id: number }).id)">
              <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="`${l.colunas.acoes}: ${(row as { nome: string }).nome}`" />
            </UDropdownMenu>
          </span>
        </template>
        <template #cell-nome="{ row }">
          <span class="text-sm text-default">{{ (row as { nome: string }).nome }}</span>
        </template>
        <template #cell-descricao="{ row }">
          <span class="block max-w-64 truncate text-sm text-muted">{{ (row as { descricao: string }).descricao }}</span>
        </template>
        <template #cell-status="{ row }">
          <UBadge
            v-if="(row as { status: string }).status === 'active'"
            color="success" variant="outline" size="sm" icon="i-lucide-circle-check"
          >{{ t.fluxo.ativo }}</UBadge>
          <UBadge v-else color="neutral" variant="outline" size="sm" icon="i-lucide-circle-pause">{{ t.fluxo.desligado }}</UBadge>
        </template>
        <template #cell-versao="{ row }">
          <span class="font-mono text-xs text-toned">{{ (row as { versao: string }).versao }}</span>
        </template>
        <template #cell-gatilho="{ row }">
          <span class="font-mono text-xs text-toned">{{ (row as { gatilho: string }).gatilho }}</span>
        </template>
        <template #cell-criado="{ row }">
          <span class="flex items-center gap-1.5 text-sm font-semibold text-highlighted">{{ (row as { criado: string }).criado }}<UIcon name="i-lucide-calendar" class="size-3.5 text-muted" /></span>
        </template>
      </EnTable>
    </div>

    <div class="flex items-center gap-3 border-t border-default px-4 py-3 text-sm text-muted">
      <span>{{ l.mostrando(linhas.length ? 1 : 0, linhas.length, linhas.length) }}</span>
      <USelect :model-value="'25'" :items="[{ value: '25', label: l.porPagina }]" size="sm" class="ml-auto w-40" :aria-label="l.porPagina" />
      <UPagination :total="linhas.length" :items-per-page="25" :page="1" size="sm" show-edges />
    </div>
  </div>
</template>
