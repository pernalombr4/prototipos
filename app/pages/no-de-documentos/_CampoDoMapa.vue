<script setup lang="ts">
/**
 * PROPOSTA: a caixa do mapa de variáveis. É o único campo dos nós que não copia o campo de texto do Spaceflow (decisão da
 * redatora, rodada 21): ligada, mostra o nome da variável, o nó e o valor de exemplo; a chave fica no título.
 *
 * A pessoa arrasta do painel Variáveis de Entrada ou seleciona na lista, que tem busca e aceita um texto fixo.
 */
import type { TipoDeVariavel, Variavel } from './variaveis'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import AreaDeSoltar from './_AreaDeSoltar.vue'

const props = defineProps<{
  t: Textos
  aceita: 'lista' | 'texto'
  /** Só aceita os campos desta lista. */
  daLista?: string
  placeholder?: string
  disabled?: boolean
  rotulo: string
}>()
const valor = defineModel<string>({ required: true })

const { grupos, achar, arrastando } = useVariaveis()
const tv = computed(() => props.t.r13.variavel)

const tipos: Record<typeof props.aceita, TipoDeVariavel[]> = { lista: ['List'], texto: ['String', 'Number', 'Date', 'Member'] }
const serve = (v: Variavel) => props.daLista ? v.lista === props.daLista : !v.lista && tipos[props.aceita].includes(v.tipo)
const cabe = computed(() => !!arrastando.value && !props.disabled && serve(arrastando.value))
const textoLivre = computed(() => props.aceita === 'texto' && !props.daLista)

const aberto = ref(false)
const busca = ref('')
function usarTexto(x: string) {
  valor.value = x
  aberto.value = false
  busca.value = ''
}

const opcoes = computed(() => grupos.value
  .map(g => ({ no: g.nome, lista: g.variaveis.flatMap(v => [v, ...(v.campos ?? [])]).filter(serve) }))
  .filter(x => x.lista.length)
  .map(x => [{ type: 'label' as const, label: x.no }, ...x.lista.map(v => ({ value: v.chave, label: v.nome, icon: v.icone, description: v.exemplo || undefined, no: x.no }))]))

const ligada = computed(() => {
  const chave = valor.value.trim()
  if (!chave) return null
  const a = achar(chave)
  if (a) return { icone: a.variavel.icone, nome: a.variavel.nome, no: a.grupo.nome, exemplo: a.variavel.exemplo, existe: true }
  if (chave.includes('{{')) return { icone: 'i-lucide-triangle-alert', nome: chave, no: '', exemplo: tv.value.naoExiste, existe: false }
  return { icone: 'i-lucide-text-cursor-input', nome: chave, no: '', exemplo: tv.value.ehTextoFixo, existe: true }
})
</script>

<template>
  <AreaDeSoltar v-slot="{ destaque }" class="relative min-w-0" :t="t" :aceita="aceita" :da-lista="daLista" :disabled="disabled" data-campo-do-mapa @soltar="v => valor = v.chave">
    <USelectMenu
      v-model:open="aberto"
      v-model:search-term="busca"
      :model-value="(valor || undefined) as any"
      :items="opcoes as any"
      value-key="value"
      :filter-fields="['label', 'description', 'no']"
      :search-input="{ placeholder: tv.buscar }"
      :create-item="textoLivre ? 'always' : false"
      :disabled="disabled"
      :aria-label="rotulo"
      :title="valor || undefined"
      variant="none"
      :ui="{
        base: [
          'w-full min-h-11 rounded-md px-2.5 py-1.5 text-left transition-[background-color,box-shadow] duration-150',
          ligada ? 'ring ring-inset ring-accented hover:bg-elevated/60' : 'outline-1 -outline-offset-1 outline-dashed outline-(--ui-border-accented) hover:bg-elevated/60',
          cabe && (destaque ? 'ring-2 ring-primary outline-none' : 'bg-primary/5 ring ring-primary/50 outline-none'),
        ].filter(Boolean).join(' '),
        content: 'min-w-80 max-h-80',
        trailing: ligada && !disabled ? 'hidden' : 'pe-2.5',
      }"
      class="w-full"
      @update:model-value="(v: any) => valor = v ?? ''"
      @create="usarTexto"
    >
      <span v-if="ligada" class="flex min-w-0 flex-1 items-center gap-2.5 pe-7">
        <UIcon :name="ligada.icone" class="size-4 shrink-0" :class="ligada.existe ? 'text-primary' : 'text-warning'" />
        <span class="min-w-0 flex-1">
          <span class="flex min-w-0 items-baseline gap-1.5 text-sm">
            <span class="truncate font-medium text-highlighted">{{ ligada.nome }}</span>
            <span v-if="ligada.no" class="shrink truncate text-xs text-muted">{{ ligada.no }}</span>
          </span>
          <span v-if="ligada.exemplo" class="block truncate text-xs" :class="ligada.existe ? 'text-muted' : 'text-warning'">{{ ligada.exemplo }}</span>
        </span>
      </span>
      <span v-else class="flex min-w-0 flex-1 items-center gap-2.5 pe-5 text-sm text-muted">
        <UIcon :name="cabe ? 'i-lucide-arrow-down-to-line' : 'i-lucide-braces'" class="size-4 shrink-0" :class="cabe && 'text-primary'" />
        <span class="truncate" :class="cabe && 'font-medium text-primary'">{{ cabe ? tv.solte : placeholder ?? tv.selecionar }}</span>
      </span>
      <template #create-item-label="{ item }">{{ tv.textoFixo(item) }}</template>
      <template #empty>{{ tv.nenhuma }}</template>
    </USelectMenu>
    <UButton v-if="ligada && !disabled" icon="i-lucide-x" size="xs" color="neutral" variant="ghost" class="absolute right-1.5 top-1/2 -translate-y-1/2" :aria-label="`${tv.limpar}: ${rotulo}`" @click.stop="valor = ''" />
  </AreaDeSoltar>
</template>
