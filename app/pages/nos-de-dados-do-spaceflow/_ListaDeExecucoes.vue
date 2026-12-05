<script setup lang="ts">
/**
 * A aba Execuções do editor (rodada 6). nada aqui é proposta, menos o selo de alerta.
 *
 * Cópia do develop em 2026-12-05 (editor do fluxo, aba Execuções, workspace de exploração): busca "Buscar
 * execuções...", tabela com Ações (menu Ver Detalhes e Abrir Execução), Referência, Status ("Completo"), Vers e
 * Iniciado em, e o rodapé "Mostrando 1 a 1 de 1 resultados" com 25 por página e a paginação. Abrir Execução leva à
 * tela da execução (tela 8).
 *
 * PROPOSTA: o selo "1 alerta" ao lado do status, na execução em que um nó terminou sem gravar tudo.
 */
import type { ChaveDoFluxo } from './mocks'
import type { Textos } from './textos'
import { alertasDa, execucoes } from './mocks'

const props = defineProps<{ t: Textos, fluxo: ChaveDoFluxo }>()
const emit = defineEmits<{ abrir: [id: number] }>()

const x = computed(() => props.t.execucao)
const lista = computed(() => execucoes[props.fluxo])
const data = computed(() => new Intl.DateTimeFormat(props.t.locale, { day: '2-digit', month: '2-digit', year: 'numeric' }))
const busca = ref('')
const visiveis = computed(() => lista.value.filter(e => !busca.value.trim() || e.referencia.toLowerCase().includes(busca.value.trim().toLowerCase())))
const menu = (id: number) => [[
  { label: x.value.verDetalhes, icon: 'i-lucide-eye', onSelect: () => emit('abrir', id) },
  { label: x.value.abrirExecucao, icon: 'i-lucide-external-link', onSelect: () => emit('abrir', id) },
]]
</script>

<template>
  <div class="flex min-h-0 min-w-0 flex-1 flex-col bg-default">
    <div class="flex items-center gap-2 border-b border-default px-4 py-3">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="x.buscarExecucoes" size="sm" variant="ghost" class="w-72" :aria-label="x.buscarExecucoes" />
      <UButton icon="i-lucide-columns-2" color="neutral" variant="ghost" size="xs" class="ml-auto" :aria-label="x.colunas.acoes" />
      <UButton icon="i-lucide-chevron-up" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.recolherPainel" />
    </div>
    <div class="min-h-0 flex-1 overflow-auto">
      <table class="w-full text-left text-sm">
        <thead class="border-b border-default bg-elevated/40 text-xs font-semibold text-highlighted">
          <tr>
            <th class="w-24 px-4 py-3">{{ x.colunas.acoes }}</th>
            <th class="px-4 py-3">{{ x.colunas.referencia }}</th>
            <th class="px-4 py-3"><span class="flex items-center gap-1"><UIcon name="i-lucide-arrow-down-up" class="size-3" />{{ x.colunas.status }}</span></th>
            <th class="px-4 py-3">{{ x.colunas.versao }}</th>
            <th class="px-4 py-3"><span class="flex items-center gap-1"><UIcon name="i-lucide-arrow-down-wide-narrow" class="size-3" />{{ x.colunas.iniciadoEm }}</span></th>
          </tr>
        </thead>
        <tbody class="divide-y divide-(--ui-border)">
          <tr
            v-for="(e, i) in visiveis"
            :key="e.id"
            class="cursor-pointer transition-colors hover:bg-elevated/50"
            :style="{ animation: `entrada .3s ease-out ${i * 50}ms backwards` }"
            @click="emit('abrir', e.id)"
          >
            <td class="px-4 py-2.5" @click.stop>
              <UDropdownMenu :items="menu(e.id)">
                <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="`${x.colunas.acoes} ${e.referencia}`" />
              </UDropdownMenu>
            </td>
            <td class="px-4 py-2.5 font-mono text-xs text-toned">{{ e.referencia }}</td>
            <td class="px-4 py-2.5">
              <span class="flex flex-wrap items-center gap-1.5">
                <UBadge color="success" variant="outline" size="sm" icon="i-lucide-circle-check">{{ x.completo }}</UBadge>
                <!-- PROPOSTA -->
                <UBadge v-if="alertasDa(e)" color="warning" variant="subtle" size="sm" icon="i-lucide-triangle-alert">{{ x.alertas(alertasDa(e)) }}</UBadge>
              </span>
            </td>
            <td class="px-4 py-2.5 font-mono text-xs text-toned">{{ e.versao }}</td>
            <td class="px-4 py-2.5"><span class="flex items-center gap-1.5 font-semibold text-highlighted">{{ data.format(e.inicio) }}<UIcon name="i-lucide-calendar" class="size-3.5 text-muted" /></span></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="flex items-center gap-3 border-t border-default px-4 py-3 text-sm text-muted">
      <span>{{ x.mostrando(visiveis.length ? 1 : 0, visiveis.length, visiveis.length) }}</span>
      <USelect :model-value="'25'" :items="[{ value: '25', label: x.porPagina }]" size="sm" class="ml-auto w-40" :aria-label="x.porPagina" />
      <UPagination :total="visiveis.length" :items-per-page="25" :page="1" size="sm" show-edges />
    </div>
  </div>
</template>
