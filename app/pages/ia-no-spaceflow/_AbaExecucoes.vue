<script setup lang="ts">
/**
 * A aba Execuções do editor e a execução aberta.
 *
 * Da lista, é cópia do develop (protótipo `nos-de-dados-do-spaceflow`, rodada 6, 2026-12-05): busca, tabela com
 * Ações, Referência, Status, Vers e Iniciado em, e o rodapé com 25 por página. As colunas Item e Duração e a tela da
 * execução são resumo do que o develop mostra por nó (entrada e saída), sem reproduzir tudo.
 *
 * PROPOSTA: na execução que falhou, o aviso no nó do erro com "Corrigir com o Beni", que abre o chat com a execução
 * anexada e o diagnóstico.
 */
import type { Execucao, Grafo } from './mocks'
import type { EstadoDoBeni } from './conversa'
import type { Textos } from './textos'
import { chaveDoNo } from './mocks'

const props = defineProps<{ t: Textos, execucoes: Execucao[], grafo: Grafo, versao: string, estado: EstadoDoBeni }>()
const emit = defineEmits<{ corrigir: [id: number] }>()
const aberta = defineModel<number | null>('aberta', { default: null })

const x = computed(() => props.t.execucoes)
const busca = ref('')
const visiveis = computed(() => props.execucoes.filter(e => !busca.value.trim() || `${e.id} ${e.item}`.toLowerCase().includes(busca.value.trim().toLowerCase())))
const execucao = computed(() => props.execucoes.find(e => e.id === aberta.value) ?? null)
const menu = (id: number) => [[{ label: x.value.verDetalhes, icon: 'i-lucide-eye', onSelect: () => { aberta.value = id } }]]

const corDoStatus = { completed: 'success', failed: 'error', running: 'info' } as const
const iconeDoStatus = { completed: 'i-lucide-circle-check', failed: 'i-lucide-circle-x', running: 'i-lucide-loader' } as const

const nomeDe = (id: string) => {
  const n = props.grafo.nodes.find(y => y.id === id)
  return n ? props.t.nos.nomes[chaveDoNo(n)]?.t ?? id : id
}

/* O caminho de cada execução: por onde o item passou e onde parou. */
const caminho = computed(() => {
  const e = execucao.value
  if (!e) return []
  if (e.status === 'failed') {
    return [
      { no: 'inicio', r: 'ok' as const }, { no: 'valor', r: 'ok' as const }, { no: 'financeiro', r: 'ok' as const },
      { no: 'aprovada', r: 'erro' as const }, { no: 'avisoAprovada', r: 'naoRodou' as const }, { no: 'fim', r: 'naoRodou' as const },
    ]
  }
  if (e.status === 'running') return [{ no: 'inicio', r: 'ok' as const }, { no: 'valor', r: 'ok' as const }, { no: 'financeiro', r: 'naoRodou' as const }]
  return [{ no: 'inicio', r: 'ok' as const }, { no: 'valor', r: 'ok' as const }, { no: 'direto', r: 'ok' as const }, { no: 'fim', r: 'ok' as const }]
})
</script>

<template>
  <!-- A execução aberta -->
  <div v-if="execucao" class="min-h-0 flex-1 overflow-y-auto bg-default px-6 py-5">
    <UButton :label="x.voltar" icon="i-lucide-arrow-left" color="neutral" variant="ghost" size="xs" class="-ml-2 mb-3" @click="aberta = null" />
    <div class="flex flex-wrap items-center gap-3">
      <h2 class="text-lg font-semibold text-highlighted">{{ x.titulo(execucao.id) }}</h2>
      <UBadge :color="corDoStatus[execucao.status]" variant="outline" size="sm" :icon="iconeDoStatus[execucao.status]">{{ x.status[execucao.status] }}</UBadge>
      <span class="font-mono text-xs text-toned">{{ execucao.item }} · {{ versao }} · {{ execucao.quando }}</span>
    </div>

    <p class="mb-2 mt-6 text-xs font-semibold uppercase tracking-wider text-muted">{{ x.caminho }}</p>
    <ol class="max-w-2xl space-y-2">
      <li
        v-for="(p, i) in caminho"
        :key="p.no"
        class="rounded-lg border px-3 py-2.5"
        :class="p.r === 'erro' ? 'border-error/50 bg-error/5' : 'border-default'"
        :style="{ animation: `entrada .3s ease-out ${i * 50}ms backwards` }"
      >
        <div class="flex items-center gap-2">
          <UIcon
            :name="p.r === 'ok' ? 'i-lucide-circle-check' : p.r === 'erro' ? 'i-lucide-circle-x' : 'i-lucide-circle-dashed'"
            class="size-4 shrink-0"
            :class="p.r === 'ok' ? 'text-success' : p.r === 'erro' ? 'text-error' : 'text-muted'"
          />
          <span class="flex-1 text-sm font-medium" :class="p.r === 'naoRodou' ? 'text-muted' : 'text-highlighted'">{{ nomeDe(p.no) }}</span>
          <span class="text-xs text-muted">{{ x.resultados[p.r] }}</span>
        </div>
        <template v-if="p.r === 'erro' && execucao.falha">
          <p class="mt-2 text-xs font-medium text-muted">{{ x.erroNoNo }}</p>
          <pre class="mt-1 whitespace-pre-wrap rounded-md bg-elevated px-2.5 py-2 font-mono text-xs text-highlighted">{{ execucao.falha.mensagem }}</pre>
          <!-- PROPOSTA: corrigir com o Beni a partir do erro -->
          <div class="mt-3 flex flex-wrap items-center gap-3 rounded-md border border-primary/30 bg-primary/5 px-3 py-2">
            <UButton
              :label="x.corrigir"
              icon="i-lucide-sparkles"
              size="sm"
              :disabled="estado === 'semCredito'"
              class="transition-transform hover:-translate-y-0.5"
              @click="emit('corrigir', execucao.id)"
            />
            <span class="min-w-0 flex-1 text-xs text-default">{{ x.corrigirAjuda }}</span>
          </div>
        </template>
      </li>
    </ol>
  </div>

  <!-- A lista (cópia do develop) -->
  <div v-else class="flex min-h-0 min-w-0 flex-1 flex-col bg-default">
    <div class="flex items-center gap-2 border-b border-default px-4 py-3">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="x.buscar" size="sm" variant="ghost" class="w-72" :aria-label="x.buscar" />
    </div>
    <div class="min-h-0 flex-1 overflow-auto">
      <table class="w-full text-left text-sm">
        <thead class="border-b border-default bg-elevated/40 text-xs font-semibold text-highlighted">
          <tr>
            <th class="w-20 px-4 py-3">{{ x.colunas.acoes }}</th>
            <th class="px-4 py-3">{{ x.colunas.referencia }}</th>
            <th class="px-4 py-3">{{ x.colunas.item }}</th>
            <th class="px-4 py-3">{{ x.colunas.status }}</th>
            <th class="px-4 py-3">{{ x.colunas.versao }}</th>
            <th class="px-4 py-3">{{ x.colunas.iniciadoEm }}</th>
            <th class="px-4 py-3">{{ x.colunas.duracao }}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-(--ui-border)">
          <tr
            v-for="(e, i) in visiveis"
            :key="e.id"
            class="cursor-pointer transition-colors hover:bg-elevated/50"
            :style="{ animation: `entrada .3s ease-out ${i * 50}ms backwards` }"
            @click="aberta = e.id"
          >
            <td class="px-4 py-2.5" @click.stop>
              <UDropdownMenu :items="menu(e.id)">
                <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="`${x.colunas.acoes}: ${e.id}`" />
              </UDropdownMenu>
            </td>
            <td class="px-4 py-2.5 font-mono text-xs text-toned">{{ e.id }}</td>
            <td class="px-4 py-2.5 font-mono text-xs text-toned">{{ e.item }}</td>
            <td class="px-4 py-2.5">
              <UBadge :color="corDoStatus[e.status]" variant="outline" size="sm" :icon="iconeDoStatus[e.status]">{{ x.status[e.status] }}</UBadge>
            </td>
            <td class="px-4 py-2.5 font-mono text-xs text-toned">{{ versao }}</td>
            <td class="px-4 py-2.5 text-sm font-semibold text-highlighted">{{ e.quando }}</td>
            <td class="px-4 py-2.5 text-sm text-toned">{{ e.duracao }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="flex items-center gap-3 border-t border-default px-4 py-3 text-sm text-muted">
      <span>{{ x.mostrando(visiveis.length ? 1 : 0, visiveis.length, visiveis.length) }}</span>
      <USelect :model-value="'25'" :items="[{ value: '25', label: x.porPagina }]" size="sm" class="ml-auto w-40" :aria-label="x.porPagina" />
    </div>
  </div>
</template>
