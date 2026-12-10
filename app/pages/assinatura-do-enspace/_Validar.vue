<script setup lang="ts">
/**
 * A página pública de validação. PROPOSTA: qualquer pessoa confere um documento assinado pelo código do rodapé ou pelo
 * PDF. O ENSPACE compara o SHA-256 do arquivo com o que selou. Mesmo padrão do validador da Clicksign e do ZapSign.
 */
import { estado } from './estado'
import { dataHora } from './formato'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos }>()
const v = computed(() => props.t.validar)

const codigo = ref('K7QM-28XD-41PL')
const conferindo = ref(false)
const resultado = ref<'ok' | 'nao' | null>(null)
const achado = computed(() => estado.envelopes.find(e => e.assinado?.codigo === codigo.value.trim().toUpperCase()))

function validar() {
  conferindo.value = true
  resultado.value = null
  setTimeout(() => {
    conferindo.value = false
    resultado.value = achado.value ? 'ok' : 'nao'
  }, 800)
}
</script>

<template>
  <div class="w-full space-y-4">
    <section class="rounded-xl border border-default bg-default/90 p-6 shadow-lg backdrop-blur">
      <header class="text-center">
        <span class="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary"><UIcon name="i-lucide-badge-check" class="size-6" /></span>
        <h1 class="mt-3 text-2xl font-bold text-highlighted">{{ v.titulo }}</h1>
        <p class="mt-1 text-sm text-toned">{{ v.texto }}</p>
      </header>
      <form class="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end" @submit.prevent="validar">
        <UFormField :label="v.codigo" class="flex-1">
          <UInput v-model="codigo" class="w-full font-mono uppercase" placeholder="XXXX-XXXX-XXXX" />
        </UFormField>
        <UButton type="submit" :label="v.botao" icon="i-lucide-search-check" :loading="conferindo" :disabled="!codigo.trim()" />
      </form>
      <button type="button" class="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-accented px-4 py-5 text-sm text-muted transition-colors hover:border-primary/60 hover:bg-primary/5" @click="validar">
        <UIcon name="i-lucide-upload" class="size-4" />{{ v.arraste }}
      </button>
    </section>

    <Transition enter-active-class="transition-[opacity,transform] duration-300 ease-out" enter-from-class="opacity-0 translate-y-2">
      <section v-if="resultado === 'ok' && achado" class="rounded-xl border border-success/40 bg-default p-6 shadow-lg">
        <div class="flex items-start gap-3">
          <UIcon name="i-lucide-shield-check" class="size-7 shrink-0 text-success" />
          <div>
            <h2 class="text-lg font-semibold text-highlighted">{{ v.ok }}</h2>
            <p class="text-sm text-muted">{{ v.okTexto }}</p>
          </div>
        </div>
        <dl class="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div><dt class="text-xs text-muted">{{ v.envelope }}</dt><dd class="text-highlighted">{{ achado.title }} · <span class="font-mono">{{ achado.reference }}</span></dd></div>
          <div><dt class="text-xs text-muted">{{ v.concluido }}</dt><dd class="tabular-nums text-highlighted">{{ dataHora(achado.completed_at!, t.locale) }}</dd></div>
        </dl>
        <p class="mt-4 text-xs text-muted">{{ v.assinaturas }}</p>
        <ul class="mt-1 divide-y divide-default rounded-lg border border-default">
          <li v-for="p in achado.participantes" :key="p.id" class="flex items-center justify-between gap-3 px-3 py-2 text-sm">
            <span><span class="font-medium text-highlighted">{{ p.nome }}</span> <span class="text-muted">· {{ t.papeis[p.papel] }}</span></span>
            <span class="text-xs tabular-nums text-muted">{{ p.em ? dataHora(p.em, t.locale) : '' }}</span>
          </li>
        </ul>
      </section>
      <UAlert v-else-if="resultado === 'nao'" color="error" variant="subtle" icon="i-lucide-shield-x" :title="v.naoAchou" :description="v.naoAchouTexto" />
    </Transition>
  </div>
</template>
