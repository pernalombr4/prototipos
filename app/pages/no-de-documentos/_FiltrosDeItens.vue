<script setup lang="ts">
/**
 * Os filtros de "Alguns itens" (rodada 6), como os "Filtros por campo" da tela de itens da categoria:
 * cada filtro é campo, operador e valor, e o item precisa atender a todos (a tela de itens não tem grupo nem "Ou").
 * Os operadores e os rótulos são os da tela de itens e das visualizações. O valor aceita variável arrastada do painel
 * Variáveis de Entrada, como os parâmetros do nó CRUD.
 */
import type { FiltroDeItem, Operador } from './mocks'
import { camposDeContratos, opcoesDaLista, pessoas } from './mocks'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import { camposFiltraveis, ehVariavel, itensQueAtendem, operadoresDe } from './documento'
import { itens } from './mocks'

const props = defineProps<{
  textos: Textos['proposta']['filtros']
  invalido?: boolean
}>()
const filtros = defineModel<FiltroDeItem[]>({ required: true })

const { achar } = useVariaveis()
const nomeDaVariavel = (chave: string) => achar(chave)?.variavel.nome ?? null

const campos = computed(() => camposFiltraveis.map(c => ({ value: c.slug, label: c.nome, icon: c.icone })))
const tipoDe = (field: string) => camposDeContratos.find(c => c.slug === field)?.tipo
const operadores = (field: string) => operadoresDe(field).map(op => ({ value: op, label: props.textos.operadores[op] }))
const opcoesDe = (field: string) => tipoDe(field) === 'member' ? pessoas.map(p => p.nome) : opcoesDaLista(field)

function adicionar() {
  filtros.value = [...filtros.value, { field: '', op: null, value: '' }]
}
function remover(i: number) {
  filtros.value = filtros.value.filter((_, j) => j !== i)
}
/** Trocou o campo: o operador volta ao 1º do tipo, e o valor fica vazio. */
function trocarCampo(i: number, field: string) {
  const f = filtros.value[i]!
  f.field = field
  f.op = (operadoresDe(field)[0] ?? null) as Operador | null
  f.value = ['list', 'member'].includes(tipoDe(field) ?? '') ? [] : ''
}
function soltar(e: DragEvent, i: number) {
  const chave = e.dataTransfer?.getData('text/plain') ?? ''
  if (chave) filtros.value[i]!.value = chave
}

const atendem = computed(() => itensQueAtendem(filtros.value))
</script>

<template>
  <div class="space-y-2 rounded-lg border border-default p-3" :class="invalido && 'border-error'">
    <p class="flex items-center gap-1.5 text-xs font-medium text-toned">
      <UIcon name="i-lucide-sliders-horizontal" class="size-3.5" />
      {{ textos.titulo }}
    </p>

    <p v-if="!filtros.length" class="py-1 text-xs text-muted">{{ textos.vazio }}</p>

    <TransitionGroup
      tag="div"
      class="space-y-2"
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      leave-active-class="transition duration-150"
      leave-to-class="opacity-0"
    >
      <div v-for="(f, i) in filtros" :key="i" class="flex items-start gap-2">
        <span class="w-6 shrink-0 pt-2 text-center text-xs text-muted">{{ i === 0 ? '' : textos.e }}</span>
        <div class="grid min-w-0 flex-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,9rem)_minmax(0,1.2fr)]">
          <USelectMenu
            :model-value="f.field || undefined"
            :items="campos"
            value-key="value"
            :placeholder="textos.campo"
            :search-input="{ placeholder: textos.buscarCampo }"
            :aria-label="textos.campo"
            class="w-full"
            @update:model-value="(v: string) => trocarCampo(i, v)"
          />
          <USelect
            v-model="f.op as any"
            :items="operadores(f.field)"
            :placeholder="textos.operador"
            :aria-label="textos.operador"
            :disabled="!f.field"
            class="w-full"
          />
          <!-- Valor: variável arrastada, lista de opções ou texto -->
          <div class="min-w-0" @drop.prevent="soltar($event, i)" @dragover.prevent>
            <UInput
              v-if="typeof f.value === 'string' && ehVariavel(f.value)"
              :model-value="f.value"
              icon="i-lucide-braces"
              readonly
              class="w-full font-mono"
              :ui="{ base: 'text-xs' }"
            >
              <template #trailing>
                <UBadge v-if="nomeDaVariavel(f.value)" color="primary" variant="subtle" size="sm" class="max-w-24 truncate">{{ nomeDaVariavel(f.value) }}</UBadge>
                <UButton icon="i-lucide-x" size="xs" color="neutral" variant="link" :aria-label="textos.tirarVariavel" @click="f.value = ''" />
              </template>
            </UInput>
            <USelectMenu
              v-else-if="['list', 'member'].includes(tipoDe(f.field) ?? '')"
              v-model="f.value as string[]"
              :items="opcoesDe(f.field)"
              multiple
              :placeholder="textos.opcoes"
              :aria-label="textos.valor"
              class="w-full"
            />
            <UInput
              v-else
              v-model="f.value as string"
              :type="tipoDe(f.field) === 'date' ? 'date' : ['number', 'money'].includes(tipoDe(f.field) ?? '') ? 'number' : 'text'"
              :placeholder="textos.valorPlaceholder"
              :aria-label="textos.valor"
              :disabled="!f.field"
              class="w-full"
            />
          </div>
        </div>
        <UTooltip :text="textos.remover">
          <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" size="sm" class="mt-0.5" :aria-label="textos.remover" @click="remover(i)" />
        </UTooltip>
      </div>
    </TransitionGroup>

    <div class="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
      <UButton :label="textos.adicionar" icon="i-lucide-plus" size="sm" color="neutral" variant="outline" @click="adicionar" />
      <span v-if="filtros.length" class="flex items-center gap-1.5 text-xs text-muted">
        <UIcon :name="atendem ? 'i-lucide-list-checks' : 'i-lucide-braces'" class="size-3.5" />
        {{ atendem ? textos.contagem(atendem.length, itens.length) : textos.contagemVariavel }}
      </span>
    </div>
  </div>
</template>
