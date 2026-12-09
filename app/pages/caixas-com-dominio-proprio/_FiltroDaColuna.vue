<script setup lang="ts">
/**
 * NADA AQUI É PROPOSTA. Cópia do filtro por coluna das listas do develop (en-space, develop, 2026-12-09): o funil ao
 * lado do rótulo da coluna, com o ponto colorido quando há filtro aplicado, e o balão "Filtrar <coluna>".
 *  - texto: operador (contém, não contém, é igual a) e valor, com o botão de aplicar e o de remover;
 *  - opções: busca, Todos, Limpar e a lista para marcar;
 *  - data: a partir de e até.
 */
import type { Textos } from './textos'

export type FiltroDeTexto = { op: 'contem' | 'naoContem' | 'igual', valor: string, aplicado: boolean }
export type FiltroDeData = { de: string, ate: string, aplicado: boolean }
export type ValorDoFiltro = FiltroDeTexto | FiltroDeData | string[]

const props = defineProps<{
  t: Textos
  rotulo: string
  tipo: 'texto' | 'opcoes' | 'data'
  opcoes?: { valor: string, rotulo: string }[]
}>()
const valor = defineModel<ValorDoFiltro | undefined>()
const aberto = ref(false)
const f = computed(() => props.t.filtro)

const texto = reactive<FiltroDeTexto>({ op: 'contem', valor: '', aplicado: false })
const data = reactive<FiltroDeData>({ de: '', ate: '', aplicado: false })
const busca = ref('')

watch(valor, (v) => {
  if (!v) {
    Object.assign(texto, { op: 'contem', valor: '', aplicado: false })
    Object.assign(data, { de: '', ate: '', aplicado: false })
  }
})

const operadores = computed(() => [
  { label: f.value.contem, value: 'contem' },
  { label: f.value.naoContem, value: 'naoContem' },
  { label: f.value.igual, value: 'igual' },
])

const marcadas = computed(() => Array.isArray(valor.value) ? valor.value : [])
const opcoesVisiveis = computed(() => (props.opcoes ?? []).filter(o => o.rotulo.toLowerCase().includes(busca.value.trim().toLowerCase())))
function marcar(v: string, sim: boolean | 'indeterminate') {
  const atual = new Set(marcadas.value)
  if (sim === true) atual.add(v)
  else atual.delete(v)
  valor.value = atual.size ? [...atual] : undefined
}

const ativo = computed(() => Array.isArray(valor.value) ? valor.value.length > 0 : !!valor.value?.aplicado)

function alternarTexto() {
  if (texto.aplicado) valor.value = undefined
  else if (texto.valor.trim()) {
    texto.aplicado = true
    valor.value = { ...texto }
  }
}
function alternarData() {
  if (data.aplicado) valor.value = undefined
  else if (data.de || data.ate) {
    data.aplicado = true
    valor.value = { ...data }
  }
}
</script>

<template>
  <UPopover v-model:open="aberto" mode="click">
    <button type="button" class="flex items-center" :aria-label="`${f.filtrar} ${rotulo}`">
      <UChip :show="ativo" color="primary" size="sm">
        <UIcon name="i-lucide-funnel" class="size-3.5 cursor-pointer transition" :class="ativo ? 'text-primary' : 'text-dimmed hover:text-primary'" />
      </UChip>
    </button>

    <template #content>
      <div class="flex min-w-52 flex-col gap-3 p-4">
        <span class="text-sm">{{ f.filtrar }} <b class="text-primary">{{ rotulo }}</b></span>
        <USeparator class="my-1" />

        <div v-if="tipo === 'texto'" class="flex items-center justify-between gap-2 text-xs">
          <span class="flex items-center gap-1">
            <span>-</span>
            <USelectMenu
              v-model="texto.op"
              :items="operadores"
              value-key="value"
              :search-input="false"
              variant="none"
              :trailing-icon="false"
              :disabled="texto.aplicado"
              class="w-auto cursor-pointer font-bold text-primary"
              :ui="{ content: 'w-36' }"
            />
            <UInput v-model="texto.valor" variant="none" autofocus :disabled="texto.aplicado" :placeholder="f.digite" class="w-56 font-bold" :ui="{ base: 'text-primary' }" @keydown.enter="alternarTexto" />
          </span>
          <UTooltip :text="texto.aplicado ? f.remover : f.aplicar" arrow>
            <UButton
              size="xs"
              variant="soft"
              :color="texto.aplicado ? 'error' : 'info'"
              :icon="texto.aplicado ? 'i-lucide-trash-2' : 'i-lucide-check'"
              :class="{ 'animate-pulse': !texto.aplicado && texto.valor.trim() }"
              :aria-label="texto.aplicado ? f.remover : f.aplicar"
              @click="alternarTexto"
            />
          </UTooltip>
        </div>

        <div v-else-if="tipo === 'opcoes'" class="flex flex-col gap-2">
          <UInput v-model="busca" :placeholder="f.buscar" icon="i-lucide-search" size="xs" autofocus />
          <div class="flex items-center justify-between">
            <div class="flex gap-1">
              <UButton size="xs" variant="ghost" color="neutral" :label="f.todos" @click="valor = (opcoes ?? []).map(o => o.valor)" />
              <UButton v-if="marcadas.length" size="xs" variant="ghost" color="error" icon="i-lucide-x" :label="f.limpar" @click="valor = undefined" />
            </div>
            <span v-if="marcadas.length" class="text-xs text-muted">{{ f.marcadas(marcadas.length) }}</span>
          </div>
          <ul class="flex flex-col gap-1.5">
            <li v-for="o in opcoesVisiveis" :key="o.valor">
              <UCheckbox :model-value="marcadas.includes(o.valor)" :label="o.rotulo" size="sm" @update:model-value="v => marcar(o.valor, v)" />
            </li>
          </ul>
        </div>

        <div v-else class="flex items-end justify-between gap-2 text-xs">
          <div class="flex flex-col gap-2">
            <label class="flex items-center gap-2">
              <span class="w-16 text-muted">{{ f.aPartirDe }}</span>
              <UInput v-model="data.de" type="date" size="xs" :disabled="data.aplicado" />
            </label>
            <label class="flex items-center gap-2">
              <span class="w-16 text-muted">{{ f.ate }}</span>
              <UInput v-model="data.ate" type="date" size="xs" :disabled="data.aplicado" />
            </label>
          </div>
          <UTooltip :text="data.aplicado ? f.remover : f.aplicar" arrow>
            <UButton
              size="xs"
              variant="soft"
              :color="data.aplicado ? 'error' : 'info'"
              :icon="data.aplicado ? 'i-lucide-trash-2' : 'i-lucide-check'"
              :aria-label="data.aplicado ? f.remover : f.aplicar"
              @click="alternarData"
            />
          </UTooltip>
        </div>
      </div>
    </template>
  </UPopover>
</template>
