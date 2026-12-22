<script setup lang="ts">
/**
 * PROPOSTA (rodada 13): o campo que recebe 1 variável do fluxo. Substitui, nos nós de documento, a caixa de texto com a
 * chave `{{nodes...}}` crua.
 *
 * A pessoa arrasta do painel Variáveis de Entrada ou escolhe na lista, que tem busca e mostra o nó de origem e um valor
 * de exemplo. Ligado, o campo mostra o nome da variável, o nó e o exemplo; a chave fica no título. Durante o arrasto, os
 * campos que aceitam a variável se destacam.
 */
import type { TipoDeVariavel, Variavel } from './variaveis'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  aceita: 'arquivo' | 'lista' | 'texto' | 'imagem'
  /** Dentro de uma lista do mapa: só os campos dela. */
  campos?: Variavel[]
  textoLivre?: boolean
  placeholder?: string
  disabled?: boolean
  invalido?: boolean
  rotulo: string
}>()
const valor = defineModel<string>({ required: true })

const { grupos, achar, arrastando } = useVariaveis()
const tv = computed(() => props.t.r13.variavel)

const tipos: Record<typeof props.aceita, TipoDeVariavel[]> = {
  arquivo: ['File'],
  lista: ['List'],
  texto: ['String', 'Number', 'Date', 'Member'],
  imagem: ['File', 'String', 'Member'],
}
const serve = (v: Variavel) => tipos[props.aceita].includes(v.tipo)
const cabe = computed(() => {
  const v = arrastando.value
  return !!v && !props.disabled && !props.campos && serve(v)
})

const opcoes = computed(() => {
  if (props.campos) return [props.campos.map(paraOpcao(''))]
  return grupos.value
    .map(g => ({ g, lista: g.variaveis.filter(serve) }))
    .filter(x => x.lista.length)
    .map(x => [{ type: 'label' as const, label: x.g.nome }, ...x.lista.map(paraOpcao(x.g.nome))])
})
function paraOpcao(no: string) {
  return (v: Variavel) => ({ value: v.chave, label: v.nome, icon: v.icone, description: v.exemplo || undefined, no })
}

const ligada = computed(() => {
  const chave = valor.value
  if (!chave) return null
  if (props.campos) {
    const v = props.campos.find(x => x.chave === chave)
    return v ? { icone: v.icone, nome: v.nome, no: '', exemplo: v.exemplo, existe: true } : null
  }
  const a = achar(chave)
  if (a) return { icone: a.variavel.icone, nome: a.variavel.nome, no: a.grupo.nome, exemplo: a.variavel.exemplo, existe: true }
  if (/\{\{/.test(chave)) return { icone: 'i-lucide-triangle-alert', nome: chave, no: '', exemplo: tv.value.naoExiste, existe: false }
  return { icone: 'i-lucide-text-cursor-input', nome: chave, no: '', exemplo: tv.value.ehTextoFixo, existe: true }
})

const recusa = ref('')
let espera: ReturnType<typeof setTimeout> | undefined
const sobre = ref(false)
function soltar() {
  sobre.value = false
  const v = arrastando.value
  arrastando.value = null
  if (!v || props.disabled || props.campos) return
  if (serve(v)) {
    valor.value = v.chave
    return
  }
  recusa.value = props.aceita === 'arquivo' ? tv.value.recusaArquivo : props.aceita === 'lista' ? tv.value.recusaLista : tv.value.recusaTexto
  clearTimeout(espera)
  espera = setTimeout(() => { recusa.value = '' }, 3500)
}
</script>

<template>
  <div class="min-w-0" @dragover.prevent="sobre = true" @dragleave="sobre = false" @drop.prevent.stop="soltar">
    <div class="relative">
      <USelectMenu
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
            ligada ? 'bg-default ring ring-inset ring-accented hover:bg-elevated/60' : 'bg-transparent outline-1 -outline-offset-1 outline-dashed outline-(--ui-border-accented) hover:bg-elevated/60',
            cabe && (sobre ? 'bg-primary/15 ring-2 ring-primary outline-none' : 'bg-primary/5 ring ring-primary/50 outline-none'),
            invalido && 'ring ring-error outline-none',
          ].filter(Boolean).join(' '),
          content: 'min-w-80 max-h-80',
          trailing: ligada && !disabled ? 'hidden' : 'pe-2.5',
        }"
        class="w-full"
        @update:model-value="(v: any) => valor = v ?? ''"
        @create="(x: string) => valor = x"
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
      <UButton
        v-if="ligada && !disabled"
        icon="i-lucide-x"
        size="xs"
        color="neutral"
        variant="ghost"
        class="absolute right-1.5 top-1/2 -translate-y-1/2"
        :aria-label="`${tv.tirar}: ${ligada.nome}`"
        @click.stop="valor = ''"
      />
    </div>
    <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
      <p v-if="recusa" class="mt-1 text-xs text-error" role="alert">{{ recusa }}</p>
    </Transition>
  </div>
</template>
