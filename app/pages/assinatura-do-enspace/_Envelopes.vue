<script setup lang="ts">
/**
 * Módulos › Assinaturas, a lista de envelopes. Cópia da tela do develop (busca, filtros Status, Provedor e Origem,
 * Novo envelope, colunas) com a lista do protótipo do módulo.
 *
 * PROPOSTA: a Assinatura ENSPACE entra como mais um valor de Provedor; a origem ganha "Formulário".
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { Envelope } from './mocks'
import { provedores } from './mocks'
import { assinados, estado } from './estado'
import { corDoStatus } from './cores'
import { dataHora } from './formato'
import type { Textos } from './textos'
import LogoDoProvedor from './_LogoDoProvedor.vue'

const props = defineProps<{ t: Textos }>()
const emit = defineEmits<{ abrir: [number], novo: [] }>()
const idioma = useIdioma()
const toast = useToast()
const l = computed(() => props.t.envelopes)
const loc = computed(() => props.t.locale)

const busca = ref('')
const status = ref<string[]>([])
const provedor = ref<string[]>([])
const origem = ref<string[]>([])
const temFiltro = computed(() => !!(busca.value || status.value.length || provedor.value.length || origem.value.length))
function limpar() { busca.value = ''; status.value = []; provedor.value = []; origem.value = [] }

const itensStatus = computed(() => ['pending', 'completed', 'rejected', 'canceled'].map(v => ({ label: props.t.status[v]!, value: v })))
const itensProvedor = computed(() => provedores.map(p => ({ label: p.id === 'enspace' ? props.t.provedor.titulo : p.nome, value: p.id })))
const itensOrigem = computed(() => ['standalone', 'form', 'workflow', 'categoria'].map(v => ({ label: props.t.origens[v]!, value: v })))

const linhas = computed(() => estado.envelopes.filter((e) => {
  const q = busca.value.trim().toLowerCase()
  if (q && !`${e.title} ${e.reference} ${e.participantes.map(p => `${p.nome} ${p.email}`).join(' ')}`.toLowerCase().includes(q)) return false
  if (status.value.length && !status.value.includes(e.status)) return false
  if (provedor.value.length && !provedor.value.includes(e.provider)) return false
  if (origem.value.length && !origem.value.includes(e.origem.tipo)) return false
  return true
}).map(e => ({ ...e })))

const largura = ref<Record<string, number>>({ acoes: 64, titulo: 360, provedor: 200, status: 190, origem: 200, assinados: 110, criado: 130, concluido: 130 })
const colunas = computed<EnTableColumn[]>(() => [
  { key: 'acoes', label: l.value.colunas.acoes },
  { key: 'titulo', label: l.value.colunas.titulo },
  { key: 'provedor', label: l.value.colunas.provedor },
  { key: 'status', label: l.value.colunas.status },
  { key: 'origem', label: l.value.colunas.origem },
  { key: 'assinados', label: l.value.colunas.assinados },
  { key: 'criado', label: l.value.colunas.criado },
  { key: 'concluido', label: l.value.colunas.concluido },
])
const iconeDaOrigem: Record<string, string> = { standalone: 'i-lucide-file-signature', form: 'i-lucide-text-cursor-input', workflow: 'i-lucide-workflow', categoria: 'i-lucide-list-checks' }
const textoDaOrigem = (e: Envelope) => e.origem.tipo === 'form' ? e.origem.formulario : e.origem.tipo === 'workflow' ? e.origem.fluxo : e.origem.tipo === 'categoria' ? e.origem.categoria : ''

function menuDo(e: Envelope) {
  return [[
    { label: l.value.abrir, icon: 'i-lucide-eye', onSelect: () => emit('abrir', e.id) },
    ...(e.status === 'completed' ? [{ label: l.value.baixarAssinado, icon: 'i-lucide-download', onSelect: () => toast.add({ title: e.assinado?.nome ?? e.documento.nome, icon: 'i-lucide-download', color: 'neutral' as const }) }] : []),
  ]]
}
</script>

<template>
  <div class="min-h-0 flex-1 overflow-y-auto">
    <div class="space-y-4 px-6 py-5">
      <h1 class="text-xl font-semibold text-highlighted">{{ t.trilha.assinaturas }}</h1>

      <div class="flex flex-wrap items-center gap-2">
        <UInput v-model="busca" icon="i-lucide-search" :placeholder="l.buscar" class="w-80" :aria-label="l.buscar" />
        <USelect v-model="status" :items="itensStatus" value-key="value" multiple :placeholder="l.filtros.status" class="w-40" :aria-label="l.filtros.status" />
        <USelect v-model="provedor" :items="itensProvedor" value-key="value" multiple :placeholder="l.filtros.provedor" class="w-44" :aria-label="l.filtros.provedor" />
        <USelect v-model="origem" :items="itensOrigem" value-key="value" multiple :placeholder="l.filtros.origem" class="w-40" :aria-label="l.filtros.origem" />
        <UButton v-if="temFiltro" :label="l.limpar" icon="i-lucide-x" color="neutral" variant="ghost" size="sm" @click="limpar" />
        <UButton :label="l.novo" icon="i-lucide-plus" class="ml-auto" @click="emit('novo')" />
      </div>

      <EnTable
        :columns="colunas"
        :rows="linhas"
        :locale="idioma"
        :empty-state="{ icon: 'i-lucide-search-x', title: l.vazio }"
        resizable
        :column-sizing="largura"
        class="animate-[entrada_.3s_ease-out_both]"
        @update:column-sizing="(x) => (largura = x)"
        @row-click="(row) => emit('abrir', (row as Envelope).id)"
      >
        <template #cell-acoes="{ row }">
          <span @click.stop>
            <UDropdownMenu :items="menuDo(row as Envelope)" :content="{ align: 'start' }">
              <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.geral.maisAcoes" />
            </UDropdownMenu>
          </span>
        </template>
        <template #cell-titulo="{ row }">
          <span class="flex min-w-0 flex-col py-1">
            <span class="truncate text-sm font-medium text-highlighted">{{ (row as Envelope).title }}</span>
            <span class="font-mono text-xs text-dimmed">{{ (row as Envelope).reference }}</span>
          </span>
        </template>
        <template #cell-provedor="{ row }">
          <LogoDoProvedor :id="(row as Envelope).provider" tamanho="sm" />
        </template>
        <template #cell-status="{ row }">
          <UBadge :label="t.status[(row as Envelope).status]" :color="corDoStatus[(row as Envelope).status]" variant="soft" class="whitespace-nowrap" />
        </template>
        <template #cell-origem="{ row }">
          <span class="flex items-center gap-1.5 text-sm">
            <UIcon :name="iconeDaOrigem[(row as Envelope).origem.tipo]!" class="size-4 shrink-0 text-muted" />
            <span class="flex min-w-0 flex-col">
              <span class="whitespace-nowrap text-toned">{{ t.origens[(row as Envelope).origem.tipo] }}</span>
              <span v-if="textoDaOrigem(row as Envelope)" class="max-w-44 truncate text-xs text-muted">{{ textoDaOrigem(row as Envelope) }}</span>
            </span>
          </span>
        </template>
        <template #cell-assinados="{ row }">
          <span class="flex items-center gap-2">
            <UProgress :model-value="assinados(row as Envelope)" :max="(row as Envelope).participantes.length" size="xs" class="w-14" :color="(row as Envelope).status === 'completed' ? 'success' : 'primary'" />
            <span class="text-xs tabular-nums text-muted">{{ assinados(row as Envelope) }}/{{ (row as Envelope).participantes.length }}</span>
          </span>
        </template>
        <template #cell-criado="{ row }">
          <span class="whitespace-nowrap text-xs tabular-nums text-muted">{{ dataHora((row as Envelope).created_at, loc) }}</span>
        </template>
        <template #cell-concluido="{ row }">
          <span class="whitespace-nowrap text-xs tabular-nums text-muted">{{ (row as Envelope).completed_at ? dataHora((row as Envelope).completed_at!, loc) : '' }}</span>
        </template>
      </EnTable>
    </div>
  </div>
</template>
