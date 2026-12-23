<script setup lang="ts">
/**
 * O campo de arquivo do ENSPACE, como o "Anexos padrão" do nó E-mail no develop: a área de clicar ou arrastar em cima e, embaixo,
 * 1 linha por arquivo com ver, baixar e remover. Ao chegar ao máximo, a área some.
 *
 * PROPOSTA (`comVariaveis`): a mesma área recebe uma variável de arquivo do painel. Ela entra na lista, na ordem em que chegou.
 */
import type { ArquivoEnviado } from './nos'
import type { Variavel } from './variaveis'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import AreaDeSoltar from './_AreaDeSoltar.vue'

const props = defineProps<{ t: Textos, max: number, /** Extensões separadas por vírgula. Com tipo MIME, o navegador barra o arraste da variável. */ accept?: string, descricao?: string, recusada?: string, limiteEmMb?: number, invalido?: boolean, comVariaveis?: boolean }>()
const arquivos = defineModel<(ArquivoEnviado | string)[]>({ required: true })

const e = computed(() => props.t.r13.envio)
const toast = useToast()
const restam = computed(() => props.max - arquivos.value.length)
const pendente = shallowRef<any>(null)

watch(pendente, (p) => {
  if (!p) return
  const novos: File[] = [p].flat()
  const aceitos = novos.filter(f => (!props.accept || props.accept.split(',').some(x => f.name.toLowerCase().endsWith(x))) && (!props.limiteEmMb || f.size <= props.limiteEmMb * 1024 * 1024))
  if (aceitos.length < novos.length && props.recusada) toast.add({ title: props.recusada, color: 'error', icon: 'i-lucide-circle-alert' })
  arquivos.value = [...arquivos.value, ...aceitos.slice(0, restam.value).map(f => ({ nome: f.name, url: URL.createObjectURL(f), tamanho: f.size, imagem: f.type.startsWith('image/') }))]
  nextTick(() => { pendente.value = null })
})

const { achar, arrastando } = useVariaveis()
/** O upload não vê o fim do arraste da variável e ficaria marcado; montar de novo limpa a marca. */
const montagem = ref(0)
watch(arrastando, (v) => { if (!v && props.comVariaveis) montagem.value++ })
const linhas = computed(() => arquivos.value.map((x) => {
  if (typeof x !== 'string') return { chave: x.url + x.nome, arquivo: x }
  const a = achar(x)
  return { chave: x, variavel: x, existe: !!a, origem: a ? [a.variavel.nome, a.grupo.nome, a.variavel.exemplo].filter(Boolean).join(' · ') : props.t.r13.variavel.naoExiste }
}))
function receber(v: Variavel) {
  if (!arquivos.value.includes(v.chave)) arquivos.value = [...arquivos.value, v.chave]
}
const remover = (i: number) => { arquivos.value = arquivos.value.filter((_, j) => j !== i) }

function tamanho(n: number) {
  const mb = n >= 1024 * 1024
  return `${new Intl.NumberFormat(props.t.locale, { maximumFractionDigits: 1 }).format(n / (mb ? 1024 * 1024 : 1024))} ${mb ? 'MB' : 'KB'}`
}
</script>

<template>
  <div data-envio-de-arquivo>
    <component :is="comVariaveis ? AreaDeSoltar : 'div'" v-if="restam > 0" v-bind="comVariaveis ? { t, aceita: 'arquivo', onSoltar: receber } : {}">
      <UFileUpload
        :key="montagem"
        v-model="pendente"
        :multiple="max > 1"
        :accept="accept"
        :preview="false"
        icon="i-lucide-cloud-upload"
        :label="e.instrucao"
        :description="descricao ?? e.suporte"
        :color="invalido ? 'error' : 'primary'"
        :highlight="invalido"
        variant="area"
        layout="list"
        class="w-full"
        :ui="comVariaveis ? { base: 'bg-transparent' } : undefined"
      />
    </component>
    <ul v-if="linhas.length" class="space-y-2" :class="restam > 0 && 'mt-4'">
      <li v-for="(l, i) in linhas" :key="l.chave" class="flex items-center gap-3 rounded-lg border border-default bg-elevated/50 p-2.5 transition-colors hover:bg-accented/40">
        <template v-if="l.arquivo">
          <img v-if="l.arquivo.imagem" :src="l.arquivo.url" alt="" class="size-10 shrink-0 rounded-md border border-default bg-white object-cover">
          <div v-else class="flex size-10 shrink-0 items-center justify-center rounded-md border border-default bg-accented text-muted">
            <UIcon name="i-lucide-file-text" class="size-5" />
          </div>
          <div class="min-w-0 flex-1">
            <a :href="l.arquivo.url" target="_blank" rel="noopener noreferrer" class="line-clamp-1 text-sm font-medium hover:underline" :title="l.arquivo.nome">{{ l.arquivo.nome }}</a>
            <p class="text-xs text-muted">{{ tamanho(l.arquivo.tamanho) }}</p>
          </div>
          <div class="flex shrink-0 items-center gap-1">
            <UButton icon="i-lucide-eye" size="xs" color="neutral" variant="ghost" :to="l.arquivo.url" target="_blank" external :aria-label="`${e.ver}: ${l.arquivo.nome}`" />
            <UButton icon="i-lucide-download" size="xs" color="neutral" variant="ghost" :to="l.arquivo.url" :download="l.arquivo.nome" external :aria-label="`${e.baixar}: ${l.arquivo.nome}`" />
            <UButton icon="i-lucide-x" size="xs" color="error" variant="ghost" :aria-label="`${e.remover}: ${l.arquivo.nome}`" @click="remover(i)" />
          </div>
        </template>
        <template v-else>
          <div class="flex size-10 shrink-0 items-center justify-center rounded-md border border-default bg-accented text-muted">
            <UIcon name="i-lucide-braces" class="size-5" />
          </div>
          <div class="min-w-0 flex-1" data-variavel>
            <p class="truncate text-sm font-medium" :title="l.variavel">{{ l.variavel }}</p>
            <p class="truncate text-xs" :class="l.existe ? 'text-muted' : 'text-error'" :title="l.origem">{{ l.origem }}</p>
          </div>
          <UButton icon="i-lucide-x" size="xs" color="error" variant="ghost" class="shrink-0" :aria-label="`${e.removerVariavel}: ${l.variavel}`" @click="remover(i)" />
        </template>
      </li>
    </ul>
  </div>
</template>
