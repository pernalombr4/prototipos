<script setup lang="ts">
/**
 * As colunas da planilha montada no nó. Cada uma tem nome e valor, e o valor recebe a variável arrastada, como os outros
 * campos dos nós. A área do fim cria a coluna a partir da variável, como o Construtor de Relatórios.
 */
import type { ColunaDaPlanilha, Planilha } from './nos'
import type { ListaRecusada, Variavel } from './variaveis'
import { useVariaveis } from './variaveis'
import { camposDeContratos } from './mocks'
import { campoDoItem, comColuna } from './planilha'
import type { Textos } from './textos'
import AreaDeSoltar from './_AreaDeSoltar.vue'
import CampoDeVariavel from './_CampoDeVariavel.vue'

const props = defineProps<{ t: Textos, planilha: Planilha, listaRecusada: ListaRecusada, conferir?: boolean }>()
const colunas = defineModel<ColunaDaPlanilha[]>({ required: true })

const tx = computed(() => props.t.r20.colunas)
const { achar } = useVariaveis()
const lacos = () => props.planilha.rows === 'list' ? [props.planilha.list.trim()] : []
const nomeDoCampo = (slug: string) => camposDeContratos.find(c => c.slug === slug)?.nome ?? slug

function criar(v: Variavel) {
  colunas.value = comColuna(colunas.value, v.nome, v.chave)
}
function mover(i: number, para: number) {
  const nova = [...colunas.value]
  nova.splice(para, 0, ...nova.splice(i, 1))
  colunas.value = nova
}
function mudarValor(coluna: ColunaDaPlanilha, valor: string) {
  coluna.value = valor
  if (!coluna.name.trim()) coluna.name = achar(valor)?.variavel.nome ?? ''
}
const acoes = (i: number) => [
  [
    { label: tx.value.subir, icon: 'i-lucide-arrow-up', disabled: i === 0, onSelect: () => mover(i, i - 1) },
    { label: tx.value.descer, icon: 'i-lucide-arrow-down', disabled: i === colunas.value.length - 1, onSelect: () => mover(i, i + 1) },
  ],
  [{ label: tx.value.remover, icon: 'i-lucide-trash-2', color: 'error' as const, onSelect: () => { colunas.value = colunas.value.filter((_, j) => j !== i) } }],
]
</script>

<template>
  <div class="space-y-2" data-colunas>
    <div v-if="colunas.length" class="hidden grid-cols-[2rem_minmax(0,1fr)_minmax(0,1.4fr)] gap-2 text-xs font-medium text-muted sm:grid">
      <span /><span>{{ tx.nome }}</span><span>{{ tx.valor }}</span>
    </div>
    <TransitionGroup
      tag="div"
      class="space-y-2"
      move-class="transition-transform duration-200"
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      leave-active-class="transition duration-150"
      leave-to-class="opacity-0"
    >
      <div v-for="(coluna, i) in colunas" :key="coluna.id" class="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-2 sm:grid-cols-[2rem_minmax(0,1fr)_minmax(0,1.4fr)]" data-coluna>
        <UDropdownMenu :items="acoes(i)">
          <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" :aria-label="`${tx.acoes}: ${coluna.name || i + 1}`" />
        </UDropdownMenu>
        <UInput v-model="coluna.name" :placeholder="tx.nome" :aria-label="`${tx.nome} ${i + 1}`" :color="conferir && !coluna.name.trim() ? 'error' : undefined" :highlight="conferir && !coluna.name.trim()" class="w-full" />
        <div v-if="campoDoItem(coluna.value)" class="col-start-2 min-w-0 sm:col-start-3">
          <UInput :model-value="nomeDoCampo(campoDoItem(coluna.value)!)" icon="i-lucide-database" readonly :aria-label="`${tx.valor} ${i + 1}`" class="w-full" />
          <p class="mt-1 truncate text-xs text-muted">{{ tx.campoDe(t.categoria) }}</p>
        </div>
        <CampoDeVariavel
          v-else
          class="col-start-2 sm:col-start-3"
          :model-value="coluna.value"
          :t="t"
          aceita="texto"
          origem
          :rotulo="`${tx.valor} ${i + 1}`"
          :lacos="lacos"
          :lista-recusada="listaRecusada"
          :invalido="conferir && !coluna.value.trim()"
          @update:model-value="(v: string) => mudarValor(coluna, v)"
        />
      </div>
    </TransitionGroup>

    <AreaDeSoltar v-slot="{ destaque }" :t="t" aceita="texto" :lacos="lacos" :lista-recusada="listaRecusada" data-nova-coluna @soltar="criar">
      <div class="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-md border border-dashed px-3 transition-colors duration-150" :class="[destaque ? 'border-primary' : 'border-accented', colunas.length ? 'py-2' : 'py-6']">
        <span class="hidden items-center gap-1.5 text-xs text-muted sm:flex"><UIcon name="i-lucide-between-vertical-start" class="size-3.5" />{{ tx.arraste }}</span>
        <UButton :label="tx.adicionar" icon="i-lucide-plus" size="sm" color="neutral" variant="outline" @click="colunas = comColuna(colunas)" />
      </div>
    </AreaDeSoltar>
  </div>
</template>
