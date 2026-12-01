<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): o funil no cabeçalho da coluna, copiado da tabela de
 * itens e da de tarefas do develop (pedido da redatora em 2026-12-01).
 * - Ícone de funil cinza, que fica primário no hover, com o ponto quando há
 *   filtro aplicado.
 * - Popover com "Filtrar <coluna>" no topo e, embaixo, o controle do tipo:
 *   lista de opções com busca, Todos e Limpar; frase "contém <valor>" para
 *   texto; "É maior que <n>" para número; De e Até para data.
 * O produto usa o funil cheio do Solar; o protótipo só tem Lucide e Simple
 * Icons, então o funil é o do Lucide.
 */
import type { Textos } from './textos'
import { filtroAtivo, type DefDeFiltro, type OperadorDeNumero, type OperadorDeTexto, type ValorDoFiltro } from './filtroDaColuna'

const props = defineProps<{ t: Textos, def: DefDeFiltro<never> }>()
const valor = defineModel<ValorDoFiltro | undefined>()
const f = computed(() => props.t.tabela.filtro)
const aberto = ref(false)
const ativo = computed(() => filtroAtivo(valor.value))

/* Lista de opções */
const busca = ref('')
watch(aberto, (v) => { if (!v) busca.value = '' })
const normal = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
const opcoes = computed(() => (props.def.opcoes ?? []).filter(o => !busca.value.trim() || normal(o.rotulo).includes(normal(busca.value.trim()))))
const marcadas = computed(() => valor.value?.opcoes ?? [])
function alternar(v: string) {
  const l = marcadas.value.includes(v) ? marcadas.value.filter(x => x !== v) : [...marcadas.value, v]
  valor.value = { opcoes: l }
}
const todas = () => { valor.value = { opcoes: (props.def.opcoes ?? []).map(o => o.valor) } }
const limpar = () => { valor.value = undefined }

/* Texto e número: operador e valor */
const opsDeTexto = computed(() => (['contem', 'naoContem', 'igual'] as const).map(o => ({ value: o, label: f.value.operadores[o] })))
const opsDeNumero = computed(() => (['igual', 'maior', 'menor'] as const).map(o => ({ value: o, label: f.value.operadores[o] })))
const operador = computed(() => valor.value?.operador ?? (props.def.tipo === 'numero' ? 'igual' : 'contem'))
const opDeTexto = computed<OperadorDeTexto>({
  get: () => operador.value as OperadorDeTexto,
  set: (o) => { valor.value = { ...valor.value, operador: o } },
})
const opDeNumero = computed<OperadorDeNumero>({
  get: () => operador.value as OperadorDeNumero,
  set: (o) => { valor.value = { ...valor.value, operador: o } },
})
const texto = computed({
  get: () => valor.value?.texto ?? '',
  set: (x: string) => { valor.value = { operador: operador.value, texto: x } },
})
const numero = computed({
  get: () => valor.value?.numero ?? undefined,
  set: (n: number | null | undefined) => { valor.value = { operador: operador.value, numero: n ?? null } },
})

/* Data */
const de = computed({ get: () => valor.value?.de ?? '', set: (x: string) => { valor.value = { ...valor.value, de: x } } })
const ate = computed({ get: () => valor.value?.ate ?? '', set: (x: string) => { valor.value = { ...valor.value, ate: x } } })
</script>

<template>
  <UPopover v-model:open="aberto" mode="click" :content="{ align: 'start' }">
    <button
      type="button"
      class="ml-1 inline-flex items-center rounded-xs focus-visible:outline-2 focus-visible:outline-primary"
      :aria-label="f.abrir(def.label)"
      :aria-pressed="ativo"
      @click.stop
    >
      <UChip :show="ativo" color="primary" size="sm">
        <UIcon name="i-lucide-funnel" class="size-3.5 cursor-pointer transition hover:text-primary" :class="ativo ? 'text-primary' : 'text-muted'" />
      </UChip>
    </button>

    <template #content>
      <div class="min-w-52 space-y-3 p-4 text-xs font-normal">
        <p class="text-sm">{{ f.filtrar }} <b class="text-primary">{{ def.label }}</b></p>
        <USeparator class="my-1" />

        <!-- Lista de opções -->
        <template v-if="def.tipo === 'opcoes'">
          <UInput v-model="busca" size="xs" icon="i-lucide-search" variant="outline" autofocus :placeholder="f.buscarOpcoes" class="w-full" />
          <div class="flex items-center gap-1">
            <UButton :label="f.todos" color="neutral" variant="ghost" size="xs" @click="todas" />
            <UButton :label="f.limpar" icon="i-lucide-x" color="error" variant="ghost" size="xs" @click="limpar" />
            <span class="ml-auto text-muted">{{ f.selecionados(marcadas.length) }}</span>
          </div>
          <USeparator />
          <div class="max-h-56 space-y-0.5 overflow-y-auto">
            <button
              v-for="o in opcoes"
              :key="o.valor"
              type="button"
              class="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs transition-colors hover:bg-elevated"
              :class="marcadas.includes(o.valor) ? 'bg-primary/10 font-medium text-primary' : 'text-default'"
              @click="alternar(o.valor)"
            >
              <UIcon :name="marcadas.includes(o.valor) ? 'i-lucide-square-check' : 'i-lucide-square'" class="size-4 shrink-0" />
              <UIcon v-if="o.icone" :name="o.icone" class="size-3.5 shrink-0 text-muted" />
              <span class="truncate">{{ o.rotulo }}</span>
            </button>
            <p v-if="!opcoes.length" class="px-2 py-1.5 text-muted">{{ f.nenhum }}</p>
          </div>
        </template>

        <!-- Texto -->
        <div v-else-if="def.tipo === 'texto'" class="flex w-80 items-center gap-1">
          <span>-</span>
          <USelect v-model="opDeTexto" :items="opsDeTexto" value-key="value" variant="none" size="xs" :trailing-icon="undefined" class="font-bold text-primary" :ui="{ content: 'w-36' }" />
          <UInput v-model="texto" variant="none" size="xs" autofocus :placeholder="f.digite" class="flex-1 font-bold" :ui="{ base: 'text-primary' }" />
          <UButton v-if="ativo" icon="i-lucide-trash-2" color="error" variant="soft" size="xs" :aria-label="f.limpar" @click="limpar" />
        </div>

        <!-- Número -->
        <div v-else-if="def.tipo === 'numero'" class="flex items-center gap-1">
          <span>{{ f.e }}</span>
          <USelect v-model="opDeNumero" :items="opsDeNumero" value-key="value" variant="none" size="xs" class="font-bold text-primary" :ui="{ content: 'w-40' }" />
          <UInputNumber v-model="numero" variant="none" size="xs" :increment="false" :decrement="false" :min="0" class="w-24 font-bold" :ui="{ base: 'text-primary' }" />
          <UButton v-if="ativo" icon="i-lucide-trash-2" color="error" variant="soft" size="xs" :aria-label="f.limpar" @click="limpar" />
        </div>

        <!-- Data -->
        <div v-else class="flex flex-wrap items-center gap-2">
          <span>{{ f.de }}</span>
          <UInput v-model="de" type="date" size="xs" icon="i-lucide-calendar" />
          <span>{{ f.ate }}</span>
          <UInput v-model="ate" type="date" size="xs" icon="i-lucide-calendar" />
          <UButton v-if="ativo" icon="i-lucide-trash-2" color="error" variant="soft" size="xs" :aria-label="f.limpar" @click="limpar" />
        </div>
      </div>
    </template>
  </UPopover>
</template>
