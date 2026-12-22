<script setup lang="ts">
/**
 * PROPOSTA (rodada 13): o mapa que liga as variáveis do modelo às do fluxo.
 *
 * Da ferramenta atual (o mapa do nó Operações CRUD) fica só a lógica: 1 linha por campo, variável arrastada, e lista
 * com os campos dela. O desenho é outro: 2 colunas com título, o nome do campo por extenso, o valor de exemplo em cada
 * linha, a lista com busca para quem não quer arrastar, o contador do que falta e o filtro "Sem ligação".
 */
import type { LinhaDoMapa } from './documento'
import { camposDaLista } from './documento'
import type { Mapa } from './nos'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import CampoDeVariavel from './_CampoDeVariavel.vue'
import AjudaDoCampo from './_AjudaDoCampo.vue'

const props = defineProps<{
  t: Textos
  linhas: LinhaDoMapa[]
  /** Quantos modelos a execução pode usar (mais de 1 com o modelo por variável). */
  modelos: number
}>()
const mapa = defineModel<Mapa>({ required: true })

const m = computed(() => props.t.r13.mapa)
const { grupos } = useVariaveis()

const ligada = (l: LinhaDoMapa) => !!mapa.value[l.chave]?.trim()
const total = computed(() => props.linhas.length)
const ligadas = computed(() => props.linhas.filter(ligada).length)
const faltam = computed(() => total.value - ligadas.value)

const filtro = ref<'todas' | 'faltam'>('todas')
const busca = ref('')
/** As que estavam sem ligação ao abrir o filtro: a linha não some no momento em que a pessoa a liga. */
const presas = ref<string[]>([])
function filtrar(f: 'todas' | 'faltam') {
  filtro.value = f
  presas.value = props.linhas.filter(l => !ligada(l)).map(l => l.chave)
}
watch(() => props.linhas.map(l => l.chave).join(), () => {
  filtro.value = 'todas'
  busca.value = ''
})

const visiveis = computed(() => {
  const b = busca.value.trim().toLowerCase()
  return props.linhas.filter((l) => {
    if (filtro.value === 'faltam' && !presas.value.includes(l.chave)) return false
    return !b || l.nome.toLowerCase().includes(b) || l.chave.toLowerCase().includes(b)
  })
})

function ligar(l: LinhaDoMapa, valor: string) {
  const novo = { ...mapa.value, [l.chave]: valor }
  if (l.lista) props.linhas.filter(f => f.dentroDe === l.chave).forEach((f) => { delete novo[f.chave] })
  mapa.value = novo
}
const curta = (l: LinhaDoMapa) => l.dentroDe ? l.chave.slice(l.dentroDe.length + 1) : l.chave
</script>

<template>
  <section class="overflow-hidden rounded-lg border border-default" data-mapa :aria-label="m.titulo">
    <header class="space-y-2.5 border-b border-default bg-elevated/40 px-4 py-3">
      <div class="flex items-center gap-2">
        <h4 class="text-sm font-semibold text-highlighted">{{ m.titulo }}</h4>
        <AjudaDoCampo :texto="m.ajuda" />
        <span class="ml-auto flex items-center gap-1.5 text-xs font-medium tabular-nums" :class="faltam ? 'text-toned' : 'text-success'" data-contador>
          <UIcon v-if="!faltam" name="i-lucide-circle-check" class="size-3.5" />{{ m.ligadas(ligadas, total) }}
        </span>
      </div>
      <UProgress :model-value="ligadas" :max="total" size="xs" :color="faltam ? 'primary' : 'success'" :aria-label="m.ligadas(ligadas, total)" />
      <p class="text-xs text-muted">{{ m.explicacao }}</p>
      <div class="flex flex-wrap items-center gap-2">
        <UFieldGroup size="xs">
          <UButton :label="`${m.todas} (${total})`" color="neutral" :variant="filtro === 'todas' ? 'solid' : 'outline'" :aria-pressed="filtro === 'todas'" @click="filtrar('todas')" />
          <UButton :label="`${m.faltam} (${faltam})`" color="neutral" :variant="filtro === 'faltam' ? 'solid' : 'outline'" :aria-pressed="filtro === 'faltam'" @click="filtrar('faltam')" />
        </UFieldGroup>
        <UInput v-if="total > 5" v-model="busca" icon="i-lucide-search" :placeholder="m.buscar" size="xs" class="ml-auto w-48" />
      </div>
    </header>

    <div class="grid grid-cols-[minmax(0,2fr)_1rem_minmax(0,3fr)] gap-x-3 border-b border-default px-4 py-1.5 text-xs font-medium text-muted">
      <span>{{ m.noModelo }}</span><span /><span>{{ m.noFluxo }}</span>
    </div>

    <ul class="divide-y divide-default" :class="visiveis.length > 14 && 'max-h-[44rem] overflow-y-auto'">
      <li
        v-for="l in visiveis"
        :key="l.chave"
        class="grid grid-cols-[minmax(0,2fr)_1rem_minmax(0,3fr)] items-center gap-x-3 px-4 py-2"
        :class="l.dentroDe && 'bg-elevated/25'"
        :data-linha="l.chave"
      >
        <div class="min-w-0" :class="l.dentroDe && 'border-l-2 border-accented pl-3'">
          <p class="flex items-center gap-1.5 text-sm font-medium text-highlighted">
            <span class="truncate" :title="l.nome">{{ l.nome }}</span>
            <UTooltip v-if="l.lista" :text="m.listaAjuda"><UBadge :label="m.lista" color="neutral" variant="subtle" size="sm" /></UTooltip>
          </p>
          <p class="flex min-w-0 items-center gap-1.5 text-xs text-muted">
            <code class="truncate" :title="l.chave">{{ curta(l) }}</code>
          </p>
          <UTooltip v-if="modelos > 1 && !l.dentroDe" :text="l.modelos.join(', ')" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
            <span class="text-xs text-dimmed">{{ m.emModelos(l.modelos.length, modelos) }}</span>
          </UTooltip>
        </div>
        <UIcon name="i-lucide-arrow-left" class="size-4 transition-colors duration-200" :class="ligada(l) ? 'text-primary' : 'text-dimmed'" />
        <CampoDeVariavel
          :model-value="mapa[l.chave] ?? ''"
          :t="t"
          :aceita="l.lista ? 'lista' : 'texto'"
          :campos="l.dentroDe ? camposDaLista(l, mapa, grupos) : undefined"
          :disabled="!!l.dentroDe && !mapa[l.dentroDe]"
          :placeholder="l.dentroDe ? (mapa[l.dentroDe] ? m.campoDaLista : m.ligueALista) : undefined"
          :texto-livre="!l.lista && !l.dentroDe"
          :rotulo="`${l.nome}: ${m.noFluxo}`"
          @update:model-value="v => ligar(l, v)"
        />
      </li>
      <li v-if="!visiveis.length" class="px-4 py-6 text-center text-sm text-muted">{{ busca ? m.nenhuma : m.tudoLigado }}</li>
    </ul>

    <p v-if="faltam" class="flex items-start gap-2 border-t border-default px-4 py-2.5 text-xs text-warning" data-aviso-do-mapa>
      <UIcon name="i-lucide-triangle-alert" class="mt-px size-3.5 shrink-0" />{{ m.aviso(faltam) }}
    </p>
  </section>
</template>
