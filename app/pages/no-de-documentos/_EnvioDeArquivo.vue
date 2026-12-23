<script setup lang="ts">
/**
 * O campo de arquivo do ENSPACE, como o "Anexos padrão" do nó E-mail no develop: a área de clicar ou arrastar em cima e, embaixo,
 * 1 linha por arquivo com ver, baixar e remover. Ao chegar ao máximo, a área some.
 */
import type { ArquivoEnviado } from './nos'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, max: number, accept?: string, descricao?: string, recusada?: string, limiteEmMb?: number, invalido?: boolean }>()
const arquivos = defineModel<ArquivoEnviado[]>({ required: true })

const e = computed(() => props.t.r13.envio)
const toast = useToast()
const restam = computed(() => props.max - arquivos.value.length)
const pendente = shallowRef<any>(null)

watch(pendente, (p) => {
  if (!p) return
  const novos: File[] = [p].flat()
  const aceitos = novos.filter(f => (!props.accept || props.accept.split(',').includes(f.type)) && (!props.limiteEmMb || f.size <= props.limiteEmMb * 1024 * 1024))
  if (aceitos.length < novos.length && props.recusada) toast.add({ title: props.recusada, color: 'error', icon: 'i-lucide-circle-alert' })
  arquivos.value = [...arquivos.value, ...aceitos.slice(0, restam.value).map(f => ({ nome: f.name, url: URL.createObjectURL(f), tamanho: f.size, imagem: f.type.startsWith('image/') }))]
  nextTick(() => { pendente.value = null })
})

function tamanho(n: number) {
  const mb = n >= 1024 * 1024
  return `${new Intl.NumberFormat(props.t.locale, { maximumFractionDigits: 1 }).format(n / (mb ? 1024 * 1024 : 1024))} ${mb ? 'MB' : 'KB'}`
}
</script>

<template>
  <div data-envio-de-arquivo>
    <UFileUpload
      v-if="restam > 0"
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
    />
    <ul v-if="arquivos.length" class="space-y-2" :class="restam > 0 && 'mt-4'">
      <li v-for="(a, i) in arquivos" :key="a.url + a.nome" class="flex items-center gap-3 rounded-lg border border-default bg-elevated/50 p-2.5 transition-colors hover:bg-accented/40">
        <img v-if="a.imagem" :src="a.url" alt="" class="size-10 shrink-0 rounded-md border border-default bg-white object-cover">
        <div v-else class="flex size-10 shrink-0 items-center justify-center rounded-md border border-default bg-accented text-muted">
          <UIcon name="i-lucide-file-text" class="size-5" />
        </div>
        <div class="min-w-0 flex-1">
          <a :href="a.url" target="_blank" rel="noopener noreferrer" class="line-clamp-1 text-sm font-medium hover:underline" :title="a.nome">{{ a.nome }}</a>
          <p class="text-xs text-muted">{{ tamanho(a.tamanho) }}</p>
        </div>
        <div class="flex shrink-0 items-center gap-1">
          <UButton icon="i-lucide-eye" size="xs" color="neutral" variant="ghost" :to="a.url" target="_blank" external :aria-label="`${e.ver}: ${a.nome}`" />
          <UButton icon="i-lucide-download" size="xs" color="neutral" variant="ghost" :to="a.url" :download="a.nome" external :aria-label="`${e.baixar}: ${a.nome}`" />
          <UButton icon="i-lucide-x" size="xs" color="error" variant="ghost" :aria-label="`${e.remover}: ${a.nome}`" @click="arquivos = arquivos.filter((_, j) => j !== i)" />
        </div>
      </li>
    </ul>
  </div>
</template>
